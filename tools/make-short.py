"""Geliştirme aracı: KISA metinlerin kayıtlarını düzeltir (make-audio.sh'den SONRA çalıştırılır).

Neden: Pavoque sesi tam cümlelerle eğitilmiş; tek başına verilen çok kısa bir söz ("will", "Ja.", "am")
bozuk çıkıyor (konuşma tanıma ölçümü: 13+ harf ≈ 0,98, 7 harf ve altı ≈ 0,4–0,7). Bağlam içinde aynı söz düzgün.
Yöntem:
  A) Metnin tamamı kısaysa: bir taşıyıcı cümlenin ardına eklenip TEK seferde seslendirilir
     ("Und jetzt kommt das Wort, will."), modelin hizalama çıktısıyla taşıyıcı kesilip atılır.
     Birkaç aday üretilir (eski kayıt + farklı taşıyıcılar); Whisper'ın en iyi anladığı seçilir.
  B) Uzun metnin içinde kısa bir cümle varsa ("Ja. Die Besitzerin kam …", "Hallo! Wie geht's?"):
     kısa cümle komşusuyla birlikte tek seferde seslendirilir, cümle arasına yine durak konur.
  D) Düzeltme tablosundaki (tools/audio-ipa.tsv) bir kelimeyi içeren metinler: ses motoru o kelimeyi yanlış
     okuduğu için eski kayıt aday bile olmaz; doğru ses birimleriyle yeniden üretilir (kısa ya da uzun fark etmez).
  C) asr-check.py'nin düşük puan verdiği uzun metinler (work/asr-*.tsv, puan < 0,93): ses her üretimde biraz
     farklı çıkar; birkaç kez yeniden üretilir, Whisper'ın belirgin biçimde daha iyi anladığı olursa o alınır.
     (Sıra: make-audio.sh -> make-short.py -> asr-check.py -> yeniden make-short.py)

Kullanım:
  python tools/make-short.py <ses modeli .onnx> <whisper klasörü> <work klasörü> <audio/de klasörü> <ffmpeg> [parça/toplam]
    work/list.tsv : anahtar <TAB> okunuş      work/raw.tsv : anahtar <TAB> ekrandaki metin
Çıktı: audio/de/<xx>/<anahtar>.mp3 (yerinde değişir) ve work/short-<parça>.tsv
  (anahtar, okunuş, mp3 boyutu, sınıf, seçilen aday, puanlar, duyulan, ses birimi özeti). Kaldığı yerden devam eder; make-audio.sh bir
  kaydı yeniden üretirse (boyutu değişir) o kayıt burada yeniden ele alınır.
Gerekenler (tools/tts-bin/py): piper-tts, onnx, sherpa-onnx, soundfile, numpy, num2words.
"""
import sys
from pathlib import Path

import numpy as np
import sherpa_onnx

sys.path.insert(0, str(Path(__file__).parent))
import audiolib as A  # noqa: E402
from audiolib import count, norm, sim  # noqa: E402

voice_path, whisper, work, audio, ffmpeg = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3]), Path(sys.argv[4]), sys.argv[5]
part, parts = (int(x) for x in (sys.argv[6] if len(sys.argv) > 6 else "0/1").split("/"))

SHORT_ALL = 11      # A: metnin tamamı en çok bu kadar ses birimi
SHORT_SENT = 8      # B: cümle en çok bu kadar ses birimi
GOOD = 0.9          # bu puana ulaşan aday hemen kabul edilir
RETRY = 0.93        # C: asr-check puanı bunun altındaysa yeniden denenir
CARRIERS = ["Und jetzt kommt das Wort", "Das Wort heißt", "Ich sage es so"]
ASR_CARRIER_TEXT, ASR_CARRIER = "Das Wort heißt:", "daswortheisst"

A.load(voice_path)
SR = A.SR
rec = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=str(next(whisper.glob("*encoder.int8.onnx"))), decoder=str(next(whisper.glob("*decoder.int8.onnx"))),
    tokens=str(next(whisper.glob("*tokens.txt"))), language="de", task="transcribe", num_threads=4)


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


raw, spoken = A.read_tsv(work / "raw.tsv"), A.read_tsv(work / "list.tsv")
log_path = work / f"short-{part}.tsv"
done = {}
if log_path.exists():
    for line in log_path.read_text(encoding="utf-8").splitlines():
        p = line.split("\t")
        if len(p) >= 4:
            done[p[0]] = (p[1], p[2], p[8] if len(p) > 8 else None)
carriers = [A.carrier_phonemes(c) for c in CARRIERS]
asr_carrier = A.synth(A.phonemize(ASR_CARRIER_TEXT))
verified = set()                          # asr-verify.py'den geçmiş kayıtlar (anahtar, okunuş, boyut, ses birimi özeti): dokunulmaz
if (work / "verified.tsv").exists():
    verified = {tuple(line.split("\t")) for line in (work / "verified.tsv").read_text(encoding="utf-8").splitlines()}
force = set((work / "force.txt").read_text(encoding="utf-8").split()) if (work / "force.txt").exists() else set()

retry = set()
for f in work.glob("asr-[0-9]*.tsv"):
    for line in f.read_text(encoding="utf-8").splitlines():
        p = line.split("\t")
        try:
            if len(p) >= 2 and float(p[0]) < RETRY:
                retry.add(p[1])
        except ValueError:
            pass
keys = [k for i, k in enumerate(sorted(spoken)) if i % parts == part]
n_a = n_b = n_d = n_new = 0
with log_path.open("a", encoding="utf-8") as fh:
    for k in keys:
        f = audio / k[:2] / f"{k}.mp3"
        if not f.exists():
            continue
        sents = A.phonemize(spoken[k])
        if not sents:
            continue
        h = A.phon_hash(sents)
        fixed = h != A.phon_hash(A.phonemize_plain(spoken[k]))      # düzeltme tablosu bu metnin okunuşunu değiştiriyor
        if (k, spoken[k], str(f.stat().st_size), h) in verified:
            continue
        d = done.get(k)
        if d and d[:2] == (spoken[k], str(f.stat().st_size)) and (d[2] == h or d[2] is None and not fixed and k not in force):
            continue
        fixed = fixed or k in force
        total = sum(count(s) for s in sents)
        kind = "A" if total <= SHORT_ALL else "B" if any(count(s) <= SHORT_SENT for s in sents) and len(sents) > 1 else "C" if k in retry else ""
        if not kind and not fixed:
            continue
        targets = {norm(raw.get(k, spoken[k])), norm(spoken[k])}
        try:
            cands = []
            if not fixed:
                old = A.load_mp3(f)
                cands.append(("eski", old) + score(old, targets, kind == "A"))
            if kind == "A":
                n_a += 1
                for name, car in zip(CARRIERS, carriers):
                    if cands and cands[-1][2] >= GOOD:
                        break
                    x = A.synth(sents, car)
                    cands.append((name, x) + score(x, targets, True))
                best = max(cands, key=lambda c: c[2])
                if not fixed and best[2] < GOOD:   # hiçbiri yeterince iyi değilse en iyi YENİ adayı eskisine yeğle (eski bilinen biçimde bozuk)
                    new = [c for c in cands[1:] if c[2] >= cands[0][2] - 0.05]
                    best = max(new, key=lambda c: c[2]) if new else best
            elif fixed:                         # D: eski kayıt yanlış okunuşlu, aday değil; en iyi anlaşılan yeni üretim alınır
                n_d += 1
                for _ in range(3):
                    x = A.synth_text(sents)
                    cands.append(("tablo", x) + score(x, targets, False))
                    if cands[-1][2] >= 0.95:
                        break
                best = max(cands, key=lambda c: c[2])
            else:
                if kind == "B":                 # eski kayıtta kısa cümle bilinen biçimde bozuk: yenisi en az onun kadar iyiyse yenisi
                    n_b += 1
                    for _ in range(2):
                        x = A.synth_text(sents)
                        cands.append(("birleşik", x) + score(x, targets, False))
                        if cands[-1][2] >= cands[0][2] - 0.03:
                            break
                    new = [c for c in cands[1:] if c[2] >= cands[0][2] - 0.03]
                else:                           # C: yalnızca belirgin biçimde daha iyi anlaşılan alınır
                    for _ in range(4):
                        x = A.synth_text(sents)
                        cands.append(("yeniden", x) + score(x, targets, False))
                        if cands[-1][2] >= 0.97:
                            break
                    new = [c for c in cands[1:] if c[2] >= cands[0][2] + 0.03]
                best = max(new, key=lambda c: c[2]) if new else cands[0]
            if best[0] != "eski":
                A.save_mp3(best[1], f, ffmpeg)
                n_new += 1
            fh.write("\t".join([k, spoken[k], str(f.stat().st_size), ("D" if fixed else "") + kind, best[0], f"{best[2]:.2f}",
                                " | ".join(f"{c[0]}={c[2]:.2f}" for c in cands), best[3], h]) + "\n")
        except Exception as e:  # noqa: BLE001 – bir kayıt bozulursa diğerleri sürsün
            fh.write("\t".join([k, spoken[k], "0", kind, "HATA", "0.00", str(e), "", h]) + "\n")
        fh.flush()
print(f"bitti parça {part}: A={n_a} B={n_b} D={n_d} yenilenen={n_new}")
