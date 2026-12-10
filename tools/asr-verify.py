"""Geliştirme aracı: bir kaydı BİRBİRİNDEN BAĞIMSIZ üç yöntemle denetler; geçemeyeni yeniden üretip en iyisini seçer.

Neden: asr-check.py / make-short.py tek bir tanıyıcıya (Whisper small) dayanır; kısa sözlerde o da yanılır.
Yöntemler (üç ayrı model ailesi):
  T) Whisper large-v3-turbo  – yazıya döker (tek başına + "Das Wort heißt: …" tanıtım cümlesinin ardında)
  P) NVIDIA Parakeet TDT v3  – farklı mimaride ikinci bir yazıya dökücü (aynı iki biçimde)
  F) wav2vec2 fonem tanıyıcı – sözlük ve dil modeli YOK; duyduğu ses birimlerini verir, beklenen ses birimleriyle karşılaştırılır
Yazıya dökülen metin, hedefle hem yazı olarak hem de ses birimi olarak karşılaştırılır (eşsesliler: "Seid" = "seit",
rakamla yazılanlar: "3,50 €" = "drei Euro fünfzig" yanlış sayılmasın diye).
Karar: kayıt ancak şu iki koşul birlikte sağlanırsa GEÇER; geçenler work/verified.tsv'ye yazılır.
  1) üç yöntemden en az İKİSİ "doğru" der (benzerlik eşiği),
  2) metindeki HER kelimeyi iki yazıya dökücüden (T, P) en az biri aynen (ya da eşsesli olarak) duymuştur.
     Benzerlik eşiği tek ünlü yanlışını kaçırır ("die Mütze" yerine "die Metze" 0,88 alıyordu); 2. koşul bunu yakalar.

Kullanım:
  python tools/asr-verify.py measure <tts-bin> <audio/de> <anahtar listesi> <çıktı.jsonl> [parça/toplam]
  python tools/asr-verify.py fix     <tts-bin> <audio/de> <anahtar listesi> <çıktı.jsonl> <ffmpeg> [parça/toplam]
  python tools/asr-verify.py renew   <tts-bin> <audio/de> <anahtar listesi> <çıktı.jsonl> <ffmpeg> [parça/toplam]
    <tts-bin>: voice/, asr/sherpa-onnx-whisper-turbo, asr/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8, hf/w2v, work/ (list.tsv, raw.tsv)
    anahtar listesi: her satırın ilk sütunu kayıt anahtarı
  fix: geçemeyen kayıt için farklı taşıyıcı cümlelerle adaylar üretir (make-short.py ile aynı yöntem: audiolib.py), her adayı üç
       yöntemle ölçer, geçen ilk adayı kaydeder. Hiçbiri geçmezse kayda dokunmaz ve "KALDI" yazar.
  renew: fix gibi, ama eldeki kaydı ölçmeden yeniler (okunuşu değişen metinler: eski kayıt eski okunuşla üretilmiştir).
  "KALDI" kalan kayıtlar yayımlanmaz: dosyası silinir, metin tools/audio-skip.tsv'ye yazılır (uygulama o metni cihazın sesiyle okur).

İki tuzak (ölçüldü):
  - Aday, mp3'e çevrildikten SONRA ölçülür. Ham sesle ölçülüp geçen 370 kaydın 47'si mp3 hâliyle kaldı (40 kbit/s
    sıkıştırma sınırdaki kelimeleri değiştiriyor: "wir" -> "Sie", "Freitag" -> "freitags").
  - Kısa sözlerde tanıtım cümlesi her çalıştırmada yeniden üretilir; aynı dosya bir ölçümde geçip ötekinde kalabilir
    (yalnızca tanıtım cümlesiyle geçen 265 kaydın 29'u ikinci ölçümde kaldı). Bu yüzden kısa kayıtlar ikinci kez,
    ASR_FRESH=1 ile (üretimdeki eski döküm kullanılmadan) ölçülür; iki ölçümden birinde kalan kayıt geçmiş sayılmaz.
"""
import difflib
import json
import os
import re
import sys
import unicodedata
from pathlib import Path

import numpy as np
import sherpa_onnx
from num2words import num2words
import torch
from transformers import Wav2Vec2ForCTC

sys.path.insert(0, str(Path(__file__).parent))
import audiolib as A  # noqa: E402
from audiolib import SKIP, count, norm, sim  # noqa: E402

THREADS = 4
PASS_ASR, PASS_PHON = 0.85, 0.75     # denetim kümesinde (iyi olduğu bilinen kayıtlar) ayarlandı
CARRIERS = ["Und jetzt kommt das Wort", "Das Wort heißt", "Ich sage es so", "Wir sagen heute", "Hier steht nun"]
ROUNDS = 3                            # her taşıyıcı için en çok bu kadar deneme (ses her üretimde biraz farklı çıkar)
LONG_TRIES = 6                        # uzun metin için en çok deneme
LETTERS = {"a": "a", "b": "be", "c": "tse", "d": "de", "e": "e", "f": "eff", "g": "ge", "h": "ha", "i": "i", "j": "jott", "k": "ka", "l": "ell",
           "m": "emm", "n": "enn", "o": "o", "p": "pe", "q": "ku", "r": "err", "s": "ess", "t": "te", "u": "u", "v": "vau", "w": "we", "x": "iks",
           "y": "ypsilon", "z": "zett", "ß": "eszett", "ä": "ä", "ö": "ö", "ü": "ü"}
DIGITS = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"]

root = voice = cfg = SR = rec_p = w2v = W2V_TOK = W2V_PAD = None
_rec_t = None


def init(root_dir, models=True):
    """Sesi ve (models=True ise) tanıyıcıları yükler. models=False: yalnızca metin karşılaştırma işlevleri kullanılacak."""
    global root, voice, cfg, SR, rec_p, w2v, W2V_TOK, W2V_PAD
    root = Path(root_dir)
    voice = A.load(root / "voice" / "de_DE-pavoque-low.onnx")
    cfg, SR = A.cfg, A.SR
    if not models:
        return
    pk = root / "asr" / "sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8"
    rec_p = sherpa_onnx.OfflineRecognizer.from_transducer(
        encoder=str(pk / "encoder.int8.onnx"), decoder=str(pk / "decoder.int8.onnx"), joiner=str(pk / "joiner.int8.onnx"),
        tokens=str(pk / "tokens.txt"), model_type="nemo_transducer", num_threads=THREADS)
    torch.set_num_threads(THREADS)
    w2v = Wav2Vec2ForCTC.from_pretrained(str(root / "hf" / "w2v")).eval()
    W2V_TOK = {v: k for k, v in json.loads((root / "hf" / "w2v" / "vocab.json").read_text(encoding="utf-8")).items()}
    W2V_PAD = w2v.config.pad_token_id


def rec_t():
    """Whisper büyük ve yavaştır (kayıt başına ~3 sn): yalnızca gerektiğinde yüklenir."""
    global _rec_t
    if _rec_t is None:
        wt = root / "asr" / "sherpa-onnx-whisper-turbo"
        _rec_t = sherpa_onnx.OfflineRecognizer.from_whisper(
            encoder=str(next(wt.glob("*encoder.int8.onnx"))), decoder=str(next(wt.glob("*decoder.int8.onnx"))),
            tokens=str(next(wt.glob("*tokens.txt"))), language="de", task="transcribe", num_threads=THREADS)
    return _rec_t


# ---------- metin ve ses birimi karşılaştırma ----------
def phonemes(text):
    """Beklenen ses birimleri (cümle cümle): motorun okunuşu + düzeltme tablosu (audiolib.phonemize)."""
    return A.phonemize(text)


SOFT = str.maketrans({"ɜ": "a", "ɐ": "a", "ɑ": "a", "ɾ": "r", "ʁ": "r", "ʀ": "r", "g": "ɡ", "ɪ": "i", "ʊ": "u", "ɛ": "e", "ɔ": "o", "ʏ": "y", "œ": "ø",
                      "ə": "e", "ɒ": "o", "æ": "e", "ʌ": "a", "ɹ": "r", "ɚ": "a", "ɝ": "a", "ᵻ": "i", "θ": "s", "ð": "d", "w": "v", "χ": "x", "c": "ç"})


def phon_key(seq):
    """Ses birimi dizisini karşılaştırma için sadeleştirir: vurgu/uzunluk atılır, yakın ünlüler ve r türleri birleştirilir."""
    s = unicodedata.normalize("NFD", "".join(seq))
    s = "".join(ch for ch in s if not unicodedata.combining(ch) and ch not in SKIP and ch not in "ː‿|ʔ")
    return s.translate(SOFT)


def phon_of_text(text):
    return phon_key([x for s in phonemes(text) for x in s])


def variants(h):
    """Tanıyıcının rakamla / kısaltmayla yazdıklarını söze çevirmenin olası yolları."""
    v = {h}
    v.add(re.sub(r"\d", lambda m: " " + DIGITS[int(m.group())] + " ", h))                                    # telefon numarası: hane hane
    v.add(re.sub(r"(\d+)[,.](\d\d)\s*(€|euro)", lambda m: f"{m.group(1)} Euro {int(m.group(2))}", h, flags=re.I))  # 3,50 € -> drei Euro fünfzig
    v.add(re.sub(r"(€|euro)\s*(\d+)[,.](\d\d)", lambda m: f"{m.group(2)} Euro {int(m.group(3))}", h, flags=re.I))
    v.add(re.sub(r"(\d{1,2})[.:](\d\d)(\s*uhr)?", lambda m: f"{int(m.group(1))} Uhr {int(m.group(2))}", h, flags=re.I))  # 15.30 Uhr -> fünfzehn Uhr dreißig
    v.add(h.replace("bzw.", "beziehungsweise").replace("etc.", "et cetera").replace("ca.", "circa").replace("zzgl.", "zuzüglich"))
    return v


class Target:
    def __init__(self, raw, spoken):
        self.texts = {norm(raw), norm(spoken)} - {""}
        letters = re.sub(r"[^a-zäöüß]", "", raw.lower())
        if len(letters) == 1 and letters in LETTERS:
            self.texts.add(norm(LETTERS[letters]))
        self.phon = phon_of_text(spoken)
        self.words = split_words(spoken)
        self.alt = [split_words(t) for t in ({raw} | ({LETTERS[letters]} if len(letters) == 1 and letters in LETTERS else set())) - {spoken}]
        # Okunuşa göre yazılmış kelimeler ("Mieting" = Meeting, "Scheffin" = Chefin): tanıyıcı asıl yazımı yazar. Asıl metnin
        # kelimeleri okunan metnin kelimeleriyle eşlenir; asıl yazımıyla duyulan kelime de duyulmuş sayılır.
        self.raw_words, self.raw_map = split_words(raw), {}
        if raw != spoken:
            a, b = [norm(w) for w in self.raw_words], [norm(w) for w in self.words]
            for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
                if tag == "equal" or (tag == "replace" and i2 - i1 == j2 - j1):
                    self.raw_map.update(zip(range(i1, i2), range(j1, j2)))

    def heard(self, hyps):
        """Tanıyıcının yazdıklarında (tek başına / tanıtım cümlesinin ardında) aynen duyulan kelimelerin dizinleri."""
        got = set()
        for n, h in enumerate(hyps):
            got |= confirmed(self.words, h, strip=n > 0)
            if self.raw_map:
                got |= {self.raw_map[i] for i in confirmed(self.raw_words, h, strip=n > 0) if i in self.raw_map}
            for alt in self.alt:                                  # yazılışı farklı eşdeğer (ör. "Y" = "Ypsilon"): tümü duyulduysa hepsi sayılır
                if alt and len(confirmed(alt, h, strip=n > 0)) == len(alt):
                    got = set(range(len(self.words)))
        return got

    def match_text(self, hyp, strip=None):
        """Yazıya dökülen metnin hedefe benzerliği: yazı ya da ses birimi olarak, hangisi yüksekse."""
        best = 0.0
        for h in variants(hyp):
            n = norm(h)
            if strip:
                n = strip(n)
            best = max(best, max((sim(t, n) for t in self.texts), default=0.0))
            for t in self.texts:                                 # Whisper kısa kayıtta metni art arda yineleyebilir ("X. X. X"):
                if t and len(n) > 1.4 * len(t) and sim(n, (t * (len(n) // len(t) + 1))[:len(n)]) >= 0.9:   # yineleme ise ilk geçişe bakılır
                    best = max(best, sim(t, n[:len(t)]))         # (kayıt gerçekten yineliyorsa diğer iki yöntem yakalar)
            if n:
                best = max(best, sim(self.phon, phon_of_text(h if not strip else strip_words(h))))
        return best


def strict_key(text):
    """Kelime kelime karşılaştırma için ses birimleri: yalnızca vurgu, boşluk ve noktalama atılır (ünlü niteliği ve uzunluğu kalır)."""
    s = "".join(x for sent in phonemes(text) for x in sent if x not in SKIP)
    return s.replace("ɾ", "r")


def split_words(text):
    return [w for w in text.split() if norm(w)]


# Yazımı farklı, okunuşu aynı özel adlar (tanıyıcı Türkçe adı Almanca yazımıyla yazar)
ALIAS = {"kaya": {"kaja"}, "deniz": {"denis"}, "steuerid": {"steueridee"}, "ohje": {"oje"}}   # ID = "i de" = Idee; "Oh je" = "Oje"
ORD_END = ("e", "en", "er", "es", "em")


def same_sound(tw, cand):
    """Hedef kelimeler (tw) ile tanıyıcının yazdığı kelimeler (cand) aynı söz mü? Yalnızca yazım farkları kabul edilir:
    kelime sınırı ("Lebenslauf, Zeugnisse" = "Lebenslaufzeugnisse"), harf adı ("Ypsilon" = "Y"), rakam ("dritten" = "3.",
    "neunzehnhundertfünfundsechzig" = "1965"), bilinen ad yazımı (Kaya = Kaja) ve eşsesliler (ses birimleri bire bir aynı)."""
    a = "".join(norm(w) for w in tw)
    forms = [[norm(w) for w in cand]]
    bare = [re.sub(r"[^a-zäöüß]", "", w.lower()) for w in cand]
    forms.append([norm(LETTERS[b]) if len(b) == 1 and b in LETTERS else norm(w) for w, b in zip(cand, bare)])
    if any(a == "".join(f) for f in forms):
        return True
    inv = {v: k for k, vs in ALIAS.items() for v in vs}
    if a == "".join(inv.get(c, c) for c in forms[0]):
        return True
    if len(tw) == 1 and len(cand) == 1:
        d = re.sub(r"\D", "", cand[0])
        if d and re.fullmatch(r"\d+\.?", cand[0].strip(",;:!?\"'()")):
            n = int(d)
            stem = norm(num2words(n, lang="de", to="ordinal"))[:-1]
            if a in {stem + e for e in ORD_END}:
                return True
            if 1100 <= n <= 1999 and a == norm(num2words(n, lang="de", to="year")):
                return True
    return strict_key(" ".join(tw)) == strict_key(" ".join(cand))


def confirmed(tw, hyp, strip=False):
    """Hedef kelimelerden (tw) tanıyıcının yazdığı metinde yerinde ve aynen geçenlerin dizinleri.
    Yazımı farklı ama okunuşu aynı olanlar (seid/seit, 5/fünf, das/dass) ses birimleri karşılaştırılarak kabul edilir."""
    best = set()
    tk = [norm(w) for w in tw]
    T = "".join(tk)
    tspan, p = [], 0
    for k in tk:
        tspan.append((p, p + len(k)))
        p += len(k)
    for h in variants(strip_words(hyp) if strip else hyp):
        hw = split_words(h)
        hk = [norm(w) for w in hw]
        H = "".join(hk)
        if T and len(H) > 1.4 * len(T) and sim(H, (T * (len(H) // len(T) + 1))[:len(H)]) >= 0.9:   # Whisper yinelemesi: ilk geçiş
            n = 0
            for q, k in enumerate(hk):
                n += len(k)
                if n >= len(T):
                    hw, hk = hw[:q + 1], hk[:q + 1]
                    break
            H = "".join(hk)
        hspan, p = [], 0
        for k in hk:
            hspan.append((p, p + len(k)))
            p += len(k)
        ops = difflib.SequenceMatcher(None, T, H, autojunk=False).get_opcodes()
        eq = [(i1, i2, j1) for tag, i1, i2, j1, _ in ops if tag == "equal"]
        starts, ends = {x for x, _ in hspan}, {y for _, y in hspan}
        ok = {i for i, (a, b) in enumerate(tspan)                 # kelime, karşıda da kelime sınırlarında başlayıp bitmeli ("ein" ≠ "einen")
              if any(i1 <= a and b <= i2 and j1 + a - i1 in starts and j1 + b - i1 in ends for i1, i2, j1 in eq)}

        def to_h(pos, end):
            for tag, i1, i2, j1, j2 in ops:
                if i1 <= pos <= i2 and (i1 != i2 or pos == i1):
                    if tag == "equal":
                        return j1 + pos - i1
                    if pos == i1 and not end:
                        return j1
                    if pos == i2 and end:
                        return j2
                    if i1 < pos < i2:
                        return j2 if end else j1
            return len(H) if end else 0

        i = 0
        while i < len(tw):                                        # aynen geçmeyen komşu kelimeler: karşılarındaki yazıyla okunuş karşılaştırması
            if i in ok:
                i += 1
                continue
            j = i
            while j + 1 < len(tw) and j + 1 not in ok:
                j += 1
            a, b = to_h(tspan[i][0], False), to_h(tspan[j][1], True)
            cand = [w for w, (x, y) in zip(hw, hspan) if x < b and y > a]
            if cand and len(cand) <= 2 * (j - i + 1) + 2 and same_sound(tw[i:j + 1], cand):
                ok.update(range(i, j + 1))
            i = j + 1
        if len(ok) > len(best):
            best = ok
    return best


CARRIER_TEXT, CARRIER_NORM, CARRIER_WORDS = "Das Wort heißt:", "daswortheisst", 3


def strip_norm(h):
    n, best, cut = len(CARRIER_NORM), 0.0, 0
    for i in range(max(0, n - 4), min(len(h), n + 4) + 1):
        r = sim(h[:i], CARRIER_NORM)
        if r > best:
            best, cut = r, i
    return h[cut:] if best >= 0.7 else h


def strip_words(h):
    w = h.split()
    return " ".join(w[CARRIER_WORDS:]) if len(w) > CARRIER_WORDS and sim(norm(" ".join(w[:CARRIER_WORDS])), CARRIER_NORM) >= 0.7 else h


# ---------- tanıyıcılar ----------
def hear(rec, x):
    s = rec.create_stream()
    if rec is _rec_t:                      # Whisper'ın saniye başına simge sınırı (6) kısa kayıtlarda dökümü yarıda kesiyordu
        s.set_option("max_tokens_per_second", "14")
    pad = np.zeros(int(0.3 * SR), dtype="float32")
    s.accept_waveform(SR, np.ascontiguousarray(np.concatenate([pad, x, pad]), dtype="float32"))
    rec.decode_stream(s)
    return s.result.text.strip().replace("\t", " ")


def hear_phon(x):
    pad = np.zeros(int(0.25 * SR), dtype="float32")
    y = np.concatenate([pad, x, pad])
    y = (y - y.mean()) / (y.std() + 1e-7)
    with torch.no_grad():
        ids = w2v(torch.from_numpy(y).unsqueeze(0)).logits[0].argmax(-1).tolist()
    out, prev = [], None
    for i in ids:
        if i != prev and i != W2V_PAD:
            out.append(W2V_TOK.get(i, ""))
        prev = i
    return [t for t in out if not t.startswith("<")]


def synth_plain(ph):
    return np.asarray(voice.phoneme_ids_to_audio(voice.phonemes_to_ids(ph), cfg), dtype="float32").reshape(-1)


ASR_CARRIER = None


def listen(rec, x, tgt, short):
    global ASR_CARRIER
    h1 = hear(rec, x)
    s, hs = tgt.match_text(h1), [h1]
    if short and s < 0.999:
        if ASR_CARRIER is None:
            ASR_CARRIER = np.concatenate([synth_plain(phonemes(CARRIER_TEXT)[0]), np.zeros(int(0.25 * SR), dtype="float32")])
        h2 = hear(rec, np.concatenate([ASR_CARRIER, x]))
        s = max(s, tgt.match_text(h2, strip_norm))
        hs.append(h2)
    return round(s, 3), " / ".join(hs), hs


def measure(x, tgt, short, t_known=None):
    """Bir kaydın üç yöntemle ölçümü. short=True ise yazıya dökücüler tanıtım cümlesinin ardında da dinler.
    Whisper (T) yavaştır: P bütün kelimeleri duymuş ve F de onaylıyorsa sorulmaz; üretim sırasında ölçülmüş dökümü
    (t_known) varsa önce o kullanılır."""
    need = set(range(len(tgt.words)))
    sp, tp, hp = listen(rec_p, x, tgt, short)
    res = {"P": (sp, tp)}
    got = tgt.heard(hp)
    ph = hear_phon(x)
    res["F"] = (round(sim(tgt.phon, phon_key(ph)), 3), "".join(ph))
    ok_p, ok_f = sp >= PASS_ASR, res["F"][0] >= PASS_PHON
    res["T"] = None
    if not (ok_p and ok_f and got >= need):
        if t_known is not None and t_known[0] >= PASS_ASR and (got | tgt.heard([t_known[1]])) >= need:
            res["T"] = (t_known[0], "(üretimde ölçüldü) " + t_known[1])
            got |= tgt.heard([t_known[1]])
        else:
            st, tt, ht = listen(rec_t(), x, tgt, short)
            res["T"] = (st, tt)
            got |= tgt.heard(ht)
    res["ok"] = [res["T"][0] >= PASS_ASR if res["T"] else None, ok_p, ok_f]
    res["miss"] = [tgt.words[i] for i in sorted(need - got)]      # hiçbir yazıya dökücünün aynen duymadığı kelimeler
    res["pass"] = sum(bool(o) for o in res["ok"]) >= 2 and not res["miss"]
    return res


def flat_end(sents):
    """Soru / ünlem sonu nokta yapılır: ses, soru işaretinde son kelimeye fazladan ünlü ekleyebiliyor (bkz. audiolib.py)."""
    return [s[:-1] + ["."] if s and s[-1] in "?!" else s for s in sents]


def plans(sents):
    """Yeniden üretim biçimleri, sırayla: olduğu gibi; soru/ünlem sonu nokta (yoksa sonu kesilmiş); nokta + sonu kesilmiş."""
    alt = flat_end(sents)
    return [("", sents, False), ("+nokta", alt, False) if alt != sents else ("+kes", sents, True), ("+nokta+kes" if alt != sents else "+kes", alt, True)]


def total(m):
    return sum(m[n][0] for n in "TPF" if m[n])


def main():
    mode, audio, key_file, out_path = sys.argv[1], Path(sys.argv[3]), Path(sys.argv[4]), Path(sys.argv[5])
    rest = sys.argv[6:]
    ffmpeg = rest.pop(0) if mode in ("fix", "renew") else None
    part, parts = (int(x) for x in (rest[0] if rest else "0/1").split("/"))
    init(sys.argv[2])
    raw, spoken = A.read_tsv(root / "work" / "raw.tsv"), A.read_tsv(root / "work" / "list.tsv")
    keys = [line.split("\t")[0] for line in key_file.read_text(encoding="utf-8").splitlines() if line.strip()]
    keys = [k for i, k in enumerate(keys) if i % parts == part and k in spoken]
    done = set()
    if out_path.exists():
        done = {json.loads(line)["k"] for line in out_path.read_text(encoding="utf-8").splitlines() if line.strip()}
    carriers = [A.carrier_phonemes(c) for c in CARRIERS]
    t_cache = {}                              # make-short.py'nin Whisper ölçümü: (mp3 boyutu, ses birimi özeti) aynıysa yeniden ölçülmez
    for f in (root / "work").glob("short-[0-9]*.tsv"):
        for line in f.read_text(encoding="utf-8").splitlines():
            p = line.split("\t")
            if len(p) > 8 and p[4] != "HATA":
                t_cache[p[0]] = (p[2], p[8], float(p[5]), p[7])
    tmp = root / "work" / f"aday-{part}.mp3"    # onarım adayı: önce mp3'e çevrilir, ölçülen odur
    ver_path = root / "work" / "verified.tsv"   # denetimden geçen kayıtlar: make-short.py bunlara bir daha dokunmaz

    with out_path.open("a", encoding="utf-8") as fh, ver_path.open("a", encoding="utf-8") as vh:
        for k in keys:
            if k in done:
                continue
            f = audio / k[:2] / f"{k}.mp3"
            row = {"k": k, "raw": raw.get(k, ""), "spoken": spoken[k]}
            try:
                tgt = Target(raw.get(k, spoken[k]), spoken[k])
                sents = phonemes(spoken[k])
                h = A.phon_hash(sents)
                short = sum(count(s) for s in sents) <= 14
                c = t_cache.get(k)
                known = (c[2], c[3]) if c and c[:2] == (str(f.stat().st_size), h) and c[2] >= 0.9 else None
                if os.environ.get("ASR_FRESH"):      # bağımsız ikinci ölçüm: üretimdeki döküm kullanılmaz
                    known = None
                if mode == "renew":               # okunuşu değişen metin: eldeki kayıt eski okunuşla üretilmiş, ölçülmeden yenilenir
                    cur = {"pass": False, "eski": True}
                else:
                    cur = measure(A.load_mp3(f), tgt, short, known)
                row.update(cur=cur, action="GEÇTİ" if cur["pass"] else "KALDI")
                if mode != "measure" and not cur["pass"]:
                    best, tried, plan = None, 0, plans(sents)
                    for rnd in range(ROUNDS):
                        for name, car in zip(CARRIERS, carriers):
                            tag, ph, trim = plan[rnd if short else min(tried // 2, 2)]
                            x = A.synth(ph, car, trim) if short else A.synth_text(ph, trim)
                            A.save_mp3(x, tmp, ffmpeg)            # ölçülen şey yayımlanacak mp3'ün kendisi: 40 kbit/s
                            x = tmp.read_bytes()                  # kodlama, sınırdaki kelimeleri değiştirebiliyor
                            m = measure(A.load_mp3(tmp), tgt, short)
                            tried += 1
                            sc = (m["pass"], total(m))
                            if best is None or sc > best[0]:
                                best = (sc, (name if short else "yeniden") + tag, x, m)
                            if m["pass"] or (not short and tried >= LONG_TRIES):
                                break
                        if best[3]["pass"] or (not short and tried >= LONG_TRIES):
                            break
                    row.update(tried=tried, new=best[3], carrier=best[1])
                    if best[3]["pass"]:
                        f.write_bytes(best[2])
                        row["action"] = "YENİLENDİ"
                if row["action"] != "KALDI":
                    vh.write("\t".join([k, spoken[k], str(f.stat().st_size), h]) + "\n")
                    vh.flush()
            except Exception as e:  # noqa: BLE001 – bir kayıt bozulursa diğerleri sürsün
                row.update(action="HATA", error=str(e))
            fh.write(json.dumps(row, ensure_ascii=False) + "\n")
            fh.flush()
    print(f"bitti parça {part}")


if __name__ == "__main__":
    main()
