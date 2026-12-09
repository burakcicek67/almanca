"""Geliştirme aracı: KISA metinlerin kayıtlarını düzeltir (make-audio.sh'den SONRA çalıştırılır).

Neden: Pavoque sesi tam cümlelerle eğitilmiş; tek başına verilen çok kısa bir söz ("will", "Ja.", "am")
bozuk çıkıyor (konuşma tanıma ölçümü: 13+ harf ≈ 0,98, 7 harf ve altı ≈ 0,4–0,7). Bağlam içinde aynı söz düzgün.
Yöntem:
  A) Metnin tamamı kısaysa: bir taşıyıcı cümlenin ardına eklenip TEK seferde seslendirilir
     ("Und jetzt kommt das Wort, will."), modelin hizalama çıktısıyla taşıyıcı kesilip atılır.
     Birkaç aday üretilir (eski kayıt + farklı taşıyıcılar); Whisper'ın en iyi anladığı seçilir.
  B) Uzun metnin içinde kısa bir cümle varsa ("Ja. Die Besitzerin kam …", "Hallo! Wie geht's?"):
     kısa cümle komşusuyla birlikte tek seferde seslendirilir, cümle arasına yine durak konur.
  C) asr-check.py'nin düşük puan verdiği uzun metinler (work/asr-*.tsv, puan < 0,93): ses her üretimde biraz
     farklı çıkar; birkaç kez yeniden üretilir, Whisper'ın belirgin biçimde daha iyi anladığı olursa o alınır.
     (Sıra: make-audio.sh -> make-short.py -> asr-check.py -> yeniden make-short.py)

Kullanım:
  python tools/make-short.py <ses modeli .onnx> <whisper klasörü> <work klasörü> <audio/de klasörü> <ffmpeg> [parça/toplam]
    work/list.tsv : anahtar <TAB> okunuş      work/raw.tsv : anahtar <TAB> ekrandaki metin
Çıktı: audio/de/<xx>/<anahtar>.mp3 (yerinde değişir) ve work/short-<parça>.tsv
  (anahtar, okunuş, mp3 boyutu, sınıf, seçilen aday, puanlar). Kaldığı yerden devam eder; make-audio.sh bir
  kaydı yeniden üretirse (boyutu değişir) o kayıt burada yeniden ele alınır.
Gerekenler (tools/tts-bin/py): piper-tts, onnx, sherpa-onnx, soundfile, numpy, num2words.
"""
import difflib
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import sherpa_onnx
import soundfile as sf
from num2words import num2words
from piper_tts import PiperVoice
from piper_tts.config import SynthesisConfig

voice_path, whisper, work, audio, ffmpeg = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3]), Path(sys.argv[4]), sys.argv[5]
part, parts = (int(x) for x in (sys.argv[6] if len(sys.argv) > 6 else "0/1").split("/"))

SHORT_ALL = 11      # A: metnin tamamı en çok bu kadar ses birimi
SHORT_SENT = 8      # B: cümle en çok bu kadar ses birimi
CHUNK_MIN = 14      # B: birleştirilen parça en az bu kadar ses birimi olsun
PAUSE = 0.35        # cümle arası durak (make-audio.sh ile aynı)
GOOD = 0.9          # bu puana ulaşan aday hemen kabul edilir
RETRY = 0.93        # C: asr-check puanı bunun altındaysa yeniden denenir
CARRIERS = ["Und jetzt kommt das Wort", "Das Wort heißt", "Ich sage es so"]
ASR_CARRIER_TEXT, ASR_CARRIER = "Das Wort heißt:", "daswortheisst"
SKIP = set(" .,;:!?ˈˌ-—–\"'()")   # ses birimi sayılmayanlar

voice = PiperVoice.load(voice_path, include_alignments=True)
cfg = SynthesisConfig(length_scale=1.15)
SR = voice.config.sample_rate
IDMAP = voice.config.phoneme_id_map
rec = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=str(next(whisper.glob("*encoder.int8.onnx"))), decoder=str(next(whisper.glob("*decoder.int8.onnx"))),
    tokens=str(next(whisper.glob("*tokens.txt"))), language="de", task="transcribe", num_threads=4)


def read(name):
    out = {}
    for line in (work / name).read_text(encoding="utf-8").splitlines():
        k, _, t = line.partition("\t")
        if k:
            out[k] = t
    return out


def phonemize(text):
    """Cümle cümle ses birimleri. Modelin tanımadığı birleşen işaretler (ör. "ç" = c + U+0327'deki işaret) ATILIR:
    model eğitilirken de böyle atılmış, "ich" sesi "c" simgesiyle öğrenilmiştir. Bunları "ç" olarak birleştirmek
    sesi bozar (ölçüldü: 0,98 -> 0,83); piper.exe de aynı biçimde atar."""
    out = []
    for s in voice.phonemize(text):
        o = [x for x in s if x in IDMAP]
        if any(x not in SKIP for x in o):
            out.append(o)
    return out


def count(ph):
    return sum(1 for x in ph if x not in SKIP)


def quietest(x, lo, hi):
    """[lo, hi] aralığında enerjinin en düşük olduğu nokta (örnek numarası)."""
    lo, hi = max(0, lo), min(len(x) - 1, hi)
    win, step = int(0.012 * SR), int(0.002 * SR)
    best, at = None, (lo + hi) // 2
    for t in range(lo, max(lo + 1, hi - win), step):
        e = float(np.mean(x[t:t + win] ** 2))
        if best is None or e < best:
            best, at = e, t + win // 2
    return at


def fade(x, head=True, ms=8):
    n = min(len(x), int(ms / 1000 * SR))
    if n:
        ramp = np.linspace(0, 1, n, dtype="float32")
        if head:
            x[:n] *= ramp
        else:
            x[-n:] *= ramp[::-1]
    return x


def synth(sents, carrier=None):
    """Cümleleri TEK model geçişinde seslendirir; taşıyıcıyı keser, cümle aralarına durak koyar."""
    ph, marks = [], []                      # marks: (noktalama konumu, sonraki cümlenin ilk birimi) – ph dizinleri
    head = None
    if carrier:
        ph = list(carrier) + [",", " "]
        head = (len(carrier), len(ph))
    for i, s in enumerate(sents):
        if i:
            marks.append((len(ph) - 1, len(ph) + 1))
            ph.append(" ")
        ph.extend(s)
    ids = voice.phonemes_to_ids(ph)
    x, per = voice.phoneme_ids_to_audio(ids, cfg, include_alignments=True)
    x = np.asarray(x, dtype="float32").reshape(-1).copy()
    cum = np.concatenate([[0], np.cumsum(np.asarray(per).reshape(-1))]).astype(int)
    if len(ids) != 2 * len(ph) + 3 or abs(cum[-1] - len(x)) > SR * 0.05:
        raise RuntimeError("hizalama tutmadı")
    at = lambda j: int(cum[2 + 2 * j])      # ph[j] biriminin başladığı örnek  (kimlik dizisi: ^ _ p0 _ p1 _ … $)
    cuts = [quietest(x, at(a), at(b)) for a, b in marks]
    start = quietest(x, at(head[0]) - int(0.02 * SR), at(head[1]) + int(0.01 * SR)) if head else 0
    pieces, prev = [], start
    for c in cuts + [len(x)]:
        seg = x[prev:c].copy()
        if prev:
            fade(seg, True)
        if c != len(x):
            fade(seg, False)
        pieces.append(seg)
        prev = c
    gap = np.zeros(int(PAUSE * SR), dtype="float32")
    out = [np.zeros(int(0.03 * SR), dtype="float32")] if head else []
    for i, seg in enumerate(pieces):
        if i:
            out.append(gap)
        out.append(seg)
    y = np.concatenate(out)
    peak = float(np.abs(y).max())
    return y / peak * 0.95 if peak > 0 else y


def norm(t):
    t = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="de") + " ", t.lower())
    t = t.replace("ß", "ss").replace("€", " euro ").replace("%", " prozent ")
    return re.sub(r"[^a-zäöü]", "", t)


def sim(a, b):
    return difflib.SequenceMatcher(None, a, b, autojunk=False).ratio()


def hear(x):
    s = rec.create_stream()
    s.accept_waveform(SR, np.ascontiguousarray(x))
    rec.decode_stream(s)
    return s.result.text.strip().replace("\t", " ")


def strip_carrier(h):
    n, best, cut = len(ASR_CARRIER), 0.0, 0
    for i in range(max(0, n - 4), min(len(h), n + 4) + 1):
        r = sim(h[:i], ASR_CARRIER)
        if r > best:
            best, cut = r, i
    return h[cut:] if best >= 0.7 else h


def score(x, targets, with_carrier):
    """Kayıt ne kadar doğru anlaşılıyor? Kısa kayıtta iki ölçüm: tek başına ve bir tanıtım cümlesinin ardında."""
    h1 = hear(x)
    a = max(sim(t, norm(h1)) for t in targets)
    if not with_carrier:
        return a, h1
    h2 = hear(np.concatenate([asr_carrier, np.zeros(int(0.25 * SR), dtype="float32"), x]))
    b = max(sim(t, strip_carrier(norm(h2))) for t in targets)
    return (a + b) / 2, h1 + " / " + h2


def load_mp3(f):
    x, sr = sf.read(str(f), dtype="float32", always_2d=True)
    if sr != SR:
        raise RuntimeError(f"örnekleme hızı {sr}")
    return x.mean(axis=1)


def save_mp3(x, f):
    with tempfile.TemporaryDirectory() as d:
        w = Path(d) / "a.wav"
        sf.write(str(w), x, SR, subtype="PCM_16")
        subprocess.run([ffmpeg, "-y", "-loglevel", "error", "-i", str(w), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "40k", str(f)],
                       check=True, stdin=subprocess.DEVNULL)


def chunks(sents):
    """B: kısa cümleyi komşusuyla aynı parçaya koyar; diğer cümleler tek başına kalır."""
    out = []
    for s in sents:
        if out and (count(s) <= SHORT_SENT or sum(count(z) for z in out[-1]) < CHUNK_MIN and any(count(z) <= SHORT_SENT for z in out[-1])):
            out[-1].append(s)
        else:
            out.append([s])
    if len(out) > 1 and len(out[0]) == 1 and count(out[0][0]) <= SHORT_SENT:
        out[1] = out[0] + out[1]
        out.pop(0)
    return out


raw, spoken = read("raw.tsv"), read("list.tsv")
log_path = work / f"short-{part}.tsv"
done = {}
if log_path.exists():
    for line in log_path.read_text(encoding="utf-8").splitlines():
        p = line.split("\t")
        if len(p) >= 4:
            done[p[0]] = (p[1], p[2])
carriers = [phonemize(c)[0] for c in CARRIERS]
for c in carriers:
    while c and c[-1] in SKIP:
        c.pop()
asr_carrier = synth(phonemize(ASR_CARRIER_TEXT))

retry = set()
for f in work.glob("asr-[0-9]*.tsv"):
    for line in f.read_text(encoding="utf-8").splitlines():
        p = line.split("	")
        try:
            if len(p) >= 2 and float(p[0]) < RETRY:
                retry.add(p[1])
        except ValueError:
            pass
keys = [k for i, k in enumerate(sorted(spoken)) if i % parts == part]
n_a = n_b = n_new = 0
with log_path.open("a", encoding="utf-8") as fh:
    for k in keys:
        f = audio / k[:2] / f"{k}.mp3"
        if not f.exists():
            continue
        if done.get(k) == (spoken[k], str(f.stat().st_size)):
            continue
        sents = phonemize(spoken[k])
        if not sents:
            continue
        total = sum(count(s) for s in sents)
        kind = "A" if total <= SHORT_ALL else "B" if any(count(s) <= SHORT_SENT for s in sents) and len(sents) > 1 else "C" if k in retry else ""
        if not kind:
            continue
        targets = {norm(raw.get(k, spoken[k])), norm(spoken[k])}
        try:
            old = load_mp3(f)
            cands = [("eski", old) + score(old, targets, kind == "A")]
            if kind == "A":
                n_a += 1
                for name, car in zip(CARRIERS, carriers):
                    if cands[-1][2] >= GOOD:
                        break
                    x = synth(sents, car)
                    cands.append((name, x) + score(x, targets, True))
                best = max(cands, key=lambda c: c[2])
                if best[2] < GOOD:              # hiçbiri yeterince iyi değilse en iyi YENİ adayı eskisine yeğle (eski bilinen biçimde bozuk)
                    new = [c for c in cands[1:] if c[2] >= cands[0][2] - 0.05]
                    best = max(new, key=lambda c: c[2]) if new else best
            else:
                n_b += 1
                def build():
                    segs = [synth(c) for c in chunks(sents)]
                    gap = np.zeros(int(PAUSE * SR), dtype="float32")
                    y = np.concatenate([z for s in segs for z in (s, gap)][:-1])
                    return y / float(np.abs(y).max()) * 0.95
                if kind == "B":                 # eski kayıtta kısa cümle bilinen biçimde bozuk: yenisi en az onun kadar iyiyse yenisi
                    for _ in range(2):
                        x = build()
                        cands.append(("birleşik", x) + score(x, targets, False))
                        if cands[-1][2] >= cands[0][2] - 0.03:
                            break
                    new = [c for c in cands[1:] if c[2] >= cands[0][2] - 0.03]
                else:                           # C: yalnızca belirgin biçimde daha iyi anlaşılan alınır
                    n_b -= 1
                    for _ in range(4):
                        x = build()
                        cands.append(("yeniden", x) + score(x, targets, False))
                        if cands[-1][2] >= 0.97:
                            break
                    new = [c for c in cands[1:] if c[2] >= cands[0][2] + 0.03]
                best = max(new, key=lambda c: c[2]) if new else cands[0]
            if best[0] != "eski":
                save_mp3(best[1], f)
                n_new += 1
            fh.write("\t".join([k, spoken[k], str(f.stat().st_size), kind, best[0], f"{best[2]:.2f}",
                                " | ".join(f"{c[0]}={c[2]:.2f}" for c in cands), best[3]]) + "\n")
        except Exception as e:  # noqa: BLE001 – bir kayıt bozulursa diğerleri sürsün
            fh.write("\t".join([k, spoken[k], "0", kind, "HATA", "0.00", str(e), ""]) + "\n")
        fh.flush()
print(f"bitti parça {part}: A={n_a} B={n_b} yenilenen={n_new}")
