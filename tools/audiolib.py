"""Ses araçlarının ortak parçaları (make-short.py, asr-verify.py): ses birimlerine çevirme, düzeltme tablosu,
taşıyıcı cümleyle seslendirip kesme, mp3 okuma/yazma, metin karşılaştırma.

Düzeltme tablosu tools/audio-ipa.tsv: ses motorunun (espeak-ng) yanlış okuduğu kelimeler ve doğru ses birimleri
(ör. Blume: blˈʊmə -> blˈuːmə, Büro: bˈyːroː -> byːrˈoː, wovon: vˈoːvoːn -> voːfˈɔn). Tablo tools/g2p-check.py ile
bir telaffuz sözlüğünden üretilir; burada cümle motorla ses birimlerine çevrildikten SONRA o kelimenin ses
birimleri tablodakiyle değiştirilir.
"""
import difflib
import hashlib
import re
import subprocess
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf
from num2words import num2words
from piper_tts import PiperVoice
from piper_tts.config import SynthesisConfig

SKIP = set(" .,;:!?ˈˌ-—–\"'()")          # ses birimi sayılmayanlar
PUNCT = ".,;:!?"
EDGE = ".,;:!?\"'()[]„“”‚‘’«»…–—"
LETTERS = "A-Za-zÄÖÜäöüß"
PAUSE = 0.35                              # cümle arası durak (make-audio.sh ile aynı)

voice = cfg = SR = IDMAP = None
TABLE = {}


def load(voice_path):
    global voice, cfg, SR, IDMAP
    voice = PiperVoice.load(str(voice_path), include_alignments=True)
    cfg = SynthesisConfig(length_scale=1.15)
    SR = voice.config.sample_rate
    IDMAP = voice.config.phoneme_id_map
    f = Path(__file__).with_name("audio-ipa.tsv")
    if f.exists():
        for line in f.read_text(encoding="utf-8").splitlines():
            w, _, p = line.partition("\t")
            if p and not line.startswith("#"):
                TABLE[w] = p
    return voice


def _clean(sents):
    """Modelin tanımadığı simgeler atılır. Özellikle "ç" = c + birleşen işaret: model eğitilirken de işaret atılmış,
    "ich" sesi "c" simgesiyle öğrenilmiştir; "ç" olarak birleştirmek sesi bozar (ölçüldü: 0,98 -> 0,83)."""
    out = []
    for s in sents:
        o = [x for x in s if x in IDMAP]
        if any(x not in SKIP for x in o):
            out.append(o)
    return out


def phonemize_plain(text):
    """Motorun kendi okuyuşu (düzeltme tablosu uygulanmadan)."""
    return _clean(voice.phonemize(text))


_NW = {}


def _split(sent):
    return "".join(sent).split(" ")


def _nwords(tok):
    """Metindeki bir parça (kelime, sayı, saat, kısaltma) motorda kaç kelimeye dönüşüyor?"""
    if tok not in _NW:
        _NW[tok] = sum(1 for s in voice.phonemize(tok) for w in _split(s) if any(ch not in SKIP for ch in w))
    return _NW[tok]


def _plain_word(word):
    return "".join(x for s in phonemize_plain(word) for x in s if x not in PUNCT + " ")


def _swap(old, new):
    """Cümledeki kelimenin ses birimlerini tablodakiyle değiştirir; cümle vurgusu ve noktalama korunur."""
    if "ˈ" not in old:                                           # cümle içinde vurgusuz okunan söz vurgusuz kalsın
        new = new.replace("ˈ", "ˌ" if "ˌ" in old else "")
    tail = ""
    while old and old[-1] in PUNCT:
        tail, old = old[-1] + tail, old[:-1]
    return new + tail


PATH = {"düz": 0, "kelime": 0, "blok": 0}                        # hangi yoldan kaç metin geçti (denetim için)


# Sese (Pavoque) özgü düzeltmeler. Hepsi tools/asr-verify.py'deki iki yazıya dökücüyle (P = Parakeet, T = Whisper), tek tek
# kelimeler üzerinde ölçüldü; oranlar "kelime aynen duyuldu" oranıdır (ö/ü içermeyen denetim kelimelerinde ~%92).
#   ʏ (kısa ü): "müssen" -> "messen", "Küche" -> "Köche", "Brücke" -> "Bracke" duyuluyor (P %24, T %34).
#       Yerine kısa y verilince P %92, T %92; ünlü kısa kalıyor (Hütte ~90 ms, Hüte ~160 ms; ikisi de doğru ayırt ediliyor).
#   ʊɐ ("ur" + ünsüz): "Geburt" -> "Gebot", "Durst" -> "Dost", "Turm" -> "Tum" (P %65, T %62). r ünsüz olarak (ʊɾ) verilince
#       P %82, T %82. Kısa ünlüden sonra ünsüz r ölçünlü Almancada da doğrudur.
#   Vurgusuz cümle: tek başına verilen işlev sözleri ("ihr", "will", "wollen") motorda vurgusuz kalıyor, ses yutuyor.
#       Tek başına söylenen her söz vurgu taşır: ikincil vurgu varsa birincile çevrilir, yoksa son kelimeye vurgu konur (P %70 -> %83).
#   Soru işareti: soru cümlesinin son kelimesine bazen fazladan bir ünlü ekleniyor ("Sprichst du Deutsch?" -> "Deutsche",
#       "Und am Sonntag?" -> "Sonntago"). Soru sonu kelimelerinin %11,6'sı doğrulanamadı (nokta sonunda %1,3). Bozuk çıkan sorular
#       nokta ile üretilince son kelime P %36 -> %88, T %25 -> %71 doğru duyuldu; yalnızca sonu kesmek yetmedi (P %54).
#       Bu yüzden asr-verify.py, denetimi geçemeyen soru/ünlem cümlesini nokta tonlamasıyla yeniden dener (flat_end).
VOICE_SUBST = {"ʏ": "y"}
VOWELS = set("aeiouyøœɛɪɔʊʏəɜɑɐ")


def _stress(s):
    if "ˈ" in s or not any(x in VOWELS for x in s):
        return s
    if "ˌ" in s:
        return ["ˈ" if x == "ˌ" else x for x in s]
    k = max((i for i, x in enumerate(s) if x == " "), default=-1) + 1
    j = next((i for i in range(k, len(s)) if s[i] in VOWELS), None)
    return s if j is None else s[:j] + ["ˈ"] + s[j:]


def _voice_fix(sents):
    out = []
    for s in sents:
        s = [VOICE_SUBST.get(x, x) for x in s]
        s = ["ɾ" if x == "ɐ" and i and s[i - 1] == "ʊ" else x for i, x in enumerate(s)]
        out.append(_stress(s))
    return out


def phonemize(text):
    """Seslendirmede kullanılan ses birimleri: motorun okuyuşu + kelime düzeltme tablosu + sese özgü birim değişimleri."""
    return _voice_fix(_phonemize_table(text))


def _phonemize_table(text):
    """Cümle cümle ses birimleri; düzeltme tablosundaki kelimelerin ses birimleri tablodakiyle değiştirilir."""
    toks = text.split()
    cores = [t.strip(EDGE) for t in toks]
    parts = [[p for p in re.split("[-/]", c) if p] for c in cores]
    hit = [c in TABLE or (len(p) > 1 and any(x in TABLE for x in p)) for c, p in zip(cores, parts)]
    if not any(hit):
        PATH["düz"] += 1
        return phonemize_plain(text)
    sents = [_split(s) for s in voice.phonemize(text)]
    flat = [(i, j) for i, s in enumerate(sents) for j, w in enumerate(s) if any(ch not in SKIP for ch in w)]
    n = [_nwords(t) for t in toks]
    merged = set()
    if sum(n) != len(flat):                                      # motor bazı ikilileri tek kelime yapar ("es ist" -> ɛsɪst)
        for q in range(len(toks) - 1):
            both = _nwords(toks[q] + " " + toks[q + 1])
            if n[q] and n[q + 1] and both < n[q] + n[q + 1]:
                n[q], n[q + 1] = both, 0
                merged.update((q, q + 1))
    ok = sum(n) == len(flat) and not any(hit[q] for q in merged)
    at = 0
    for t, c, p, h, k in zip(toks, cores, parts, hit, n):
        if ok and h:
            if c in TABLE and k == 1:
                i, j = flat[at]
                sents[i][j] = _swap(sents[i][j], TABLE[c])
            elif c not in TABLE and k == len(p):                 # "Hals-Nasen-Ohren": parçalar ayrı kelime olarak okunuyor
                for d, x in enumerate(p):
                    if x in TABLE:
                        i, j = flat[at + d]
                        sents[i][j] = _swap(sents[i][j], TABLE[x])
            elif c not in TABLE and k == 1:                      # "Steuer-ID": tek kelime olarak okunuyor
                i, j = flat[at]
                sents[i][j] = _swap(sents[i][j], "".join(TABLE.get(x) or _plain_word(x) for x in p))
            else:
                ok = False
        at += k
    if ok:
        PATH["kelime"] += 1
        return _clean([list(" ".join(s)) for s in sents])
    # kelimeler bire bir eşleşmedi: kelimeyi metnin içinde [[ses birimleri]] olarak ver (cümle vurgusu biraz değişebilir)
    PATH["blok"] += 1
    pat = re.compile("(?<![" + LETTERS + "])(" + "|".join(sorted(map(re.escape, TABLE), key=len, reverse=True)) + ")(?![" + LETTERS + "])")
    return _clean(voice.phonemize(pat.sub(lambda m: "[[" + TABLE[m.group(1)] + "]]", text)))


def phon_hash(sents):
    return hashlib.md5("|".join("".join(s) for s in sents).encode("utf-8")).hexdigest()[:10]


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


def synth(sents, carrier=None, trim=False):
    """Cümleleri TEK model geçişinde seslendirir; varsa taşıyıcıyı hizalama çıktısıyla keser, cümle aralarına durak koyar.
    trim=True: ses, son noktalama simgesinin başladığı yerde kesilir (o simgenin süresinde bazen fazladan bir ses duyuluyor)."""
    ph, marks, head = [], [], None            # marks: (noktalama konumu, sonraki cümlenin ilk birimi) – ph dizinleri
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
    at = lambda j: int(cum[2 + 2 * j])        # ph[j] biriminin başladığı örnek  (kimlik dizisi: ^ _ p0 _ p1 _ … $)
    cuts = [quietest(x, at(a), at(b)) for a, b in marks]
    if trim and ph[-1] in PUNCT and at(len(ph) - 1) > 0.5 * len(x):
        x = fade(x[:at(len(ph) - 1)].copy(), False, 12)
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


def chunks(sents, short_sent=8, chunk_min=14):
    """Kısa cümleyi komşusuyla aynı parçaya koyar; diğer cümleler tek başına kalır."""
    out = []
    for s in sents:
        if out and (count(s) <= short_sent or sum(count(z) for z in out[-1]) < chunk_min and any(count(z) <= short_sent for z in out[-1])):
            out[-1].append(s)
        else:
            out.append([s])
    if len(out) > 1 and len(out[0]) == 1 and count(out[0][0]) <= short_sent:
        out[1] = out[0] + out[1]
        out.pop(0)
    return out


def synth_text(sents, trim=False):
    """Uzun metin: kısa cümleler komşusuyla birlikte, diğerleri ayrı ayrı seslendirilir; aralarına durak konur."""
    segs = [synth(c, trim=trim) for c in chunks(sents)]
    gap = np.zeros(int(PAUSE * SR), dtype="float32")
    y = np.concatenate([z for s in segs for z in (s, gap)][:-1])
    return y / float(np.abs(y).max()) * 0.95


def carrier_phonemes(text):
    p = phonemize(text)[0]
    while p and p[-1] in SKIP:
        p.pop()
    return p


def norm(t):
    t = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="de") + " ", t.lower())
    t = t.replace("ß", "ss").replace("€", " euro ").replace("%", " prozent ")
    return re.sub(r"[^a-zäöü]", "", t)


def sim(a, b):
    return difflib.SequenceMatcher(None, a, b, autojunk=False).ratio() if a or b else 0.0


def load_mp3(f):
    x, sr = sf.read(str(f), dtype="float32", always_2d=True)
    if sr != SR:
        raise RuntimeError(f"örnekleme hızı {sr}")
    return x.mean(axis=1)


def save_mp3(x, f, ffmpeg):
    with tempfile.TemporaryDirectory() as d:
        w = Path(d) / "a.wav"
        sf.write(str(w), x, SR, subtype="PCM_16")
        subprocess.run([ffmpeg, "-y", "-loglevel", "error", "-i", str(w), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "40k", str(f)],
                       check=True, stdin=subprocess.DEVNULL)


def read_tsv(path):
    out = {}
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        k, _, t = line.partition("\t")
        if k:
            out[k] = t
    return out
