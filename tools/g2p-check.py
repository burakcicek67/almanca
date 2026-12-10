"""Geliştirme aracı: ses motorunun (espeak-ng) her kelimeyi NASIL okuduğunu bir telaffuz sözlüğüyle karşılaştırır
ve uyuşmayanlar için doğru ses birimlerini içeren bir düzeltme tablosu üretir.

Neden: konuşma tanıma yanlış ünlü uzunluğunu ya da yanlış vurguyu çoğu zaman fark etmez ("Blume" kısa u ile de
"Blume" diye yazıya dökülür). Bu denetim sesi dinlemez; motora verilen ses birimlerini sözlükteki okunuşla
karşılaştırır: ünsüzler, ünlü niteliği, vurgulu ünlünün yeri ve uzunluğu.

Sözlük: open-dict-data/ipa-dict  data/de.txt  (kelime <TAB> /IPA/, /IPA/ …; Vikisözlük kaynaklı). Yalnızca denetim
için kullanılır, depoya eklenmez.

Kullanım:
  python tools/g2p-check.py <ses modeli .onnx> <de.txt> <work/list.tsv> <çıktı.tsv>
Çıktılar:
  <çıktı.tsv>          kelime, fark türü, motorun okunuşu, sözlük, geçtiği metin sayısı   (yalnızca uyuşmayanlar)
  <çıktı.tsv>.table    kelime <TAB> motora verilecek ses birimleri  -> gözden geçirilip tools/audio-ipa.tsv'ye alınır
  <çıktı.tsv>.unknown  sözlükte bulunmayan kelimeler ve motorun okunuşu (elle bakılır)
"""
import difflib
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path

from piper_tts import PiperVoice

voice = PiperVoice.load(sys.argv[1])
IDMAP = voice.config.phoneme_id_map
dict_path, list_path, out_path = Path(sys.argv[2]), Path(sys.argv[3]), Path(sys.argv[4])

# motorun okunuşu kabul edilenler: zayıf biçimli işlev sözcükleri, yabancı sözler, sözlükte başka anlamı olanlar
KEEP = set("""der er die dies am seine ß is ne se na baby job mails online okay party server software sorry teams intercity hallo servus
training restaurant omg gmbh deshalb entweder perfekt womit vorher kaffees schört""".split())
VOWELS = {"i": "I", "ɪ": "I", "e": "E", "ɛ": "E", "æ": "E", "a": "A", "ɑ": "A", "o": "O", "ɔ": "O", "u": "U", "ʊ": "U", "y": "Y", "ʏ": "Y",
          "ø": "Ø", "œ": "Ø", "ə": "ə", "ɐ": "ɐ"}
DIPH = [("aɪ", "1"), ("aʊ", "2"), ("ɔɪ", "3"), ("ɔʏ", "3"), ("ɔø", "3"), ("ɔy", "3")]
NUCLEI = set("IEAOUYØəɐ123")
TIE, NONSYL, SYL1, SYL2, RING = "͡", "̯", "̩", "̍", "̥"


def canon(ipa, espeak_form):
    """IPA -> (bölütler, vurgulu ünlü sırası, vurgulu ünlü uzun mu, ünlü sayısı). İki kaynağın yazım farkları giderilir."""
    s = unicodedata.normalize("NFD", ipa)
    for x in (TIE, "͜", "ʔ", ".", "‿", "ˌ", "|", RING):
        s = s.replace(x, "")
    s = s.replace("ç", "ç").replace("ɪʲ", "j").replace("i" + NONSYL, "j")
    if espeak_form:
        s = s.replace("ɐ", "r").replace("ɜ", "ɐ")              # espeak: ʊɐ = "ur", ɜ = "-er"
    else:
        s = s.replace("ɐ" + NONSYL, "r")                         # sözlük: ɐ̯ = ünlüleşmiş r
        s = re.sub("[nŋ][" + SYL1 + SYL2 + "]", "ən", s)         # hecelik n̩ l̩ m̩ = ən əl əm
        s = re.sub("([lm])[" + SYL1 + SYL2 + "]", r"ə\1", s)
    s = re.sub(r"[̀-ͯ]", "", s)                        # kalan işaretler
    for a, b in DIPH:
        s = s.replace(a, b)
    for a, b in (("ʁ", "r"), ("ɾ", "r"), ("ʀ", "r"), ("g", "ɡ"), ("ɹ", "r")):
        s = s.replace(a, b)
    segs, stress, long_, pending, vi = [], None, None, False, 0
    for ch in s:
        if ch == "ˈ":
            pending = True
        elif ch == "ː":
            if segs and segs[-1] in NUCLEI and stress == vi - 1:
                long_ = True
        elif ch in VOWELS or ch in "123":
            if pending and stress is None:
                stress, long_, pending = vi, ch in "123", False
            segs.append(VOWELS.get(ch, ch))
            vi += 1
        elif ch.isalpha() or ch in "çŋʃʒ":
            if not (segs and segs[-1] == ch):                    # çift ünsüz tek sayılır
                segs.append(ch)
    if vi == 0:
        raise ValueError("ünlü yok")
    if vi == 1:                                                  # tek heceli: vurgu yeri önemsiz, uzunluk önemli
        m = re.search("[" + "".join(VOWELS) + "123](ː?)", s)
        stress, long_ = 0, bool(m and (m.group(1) or m.group(0)[0] in "123"))
    return "".join(segs), stress, long_, vi


def compare(a, b):
    """İki okunuş uyuşuyor mu? Uyuşmuyorsa farkın türü."""
    sa, ta, la, na = a
    sb, tb, lb, nb = b
    if sa != sb:
        ca, cb = re.sub("[IEAOUYØəɐ123]", "", sa), re.sub("[IEAOUYØəɐ123]", "", sb)
        return "ünsüz" if ca != cb else "ünlü"
    if na > 1 and ta is not None and tb is not None and ta != tb:
        return "vurgu"
    if (na == 1 or (ta is not None and tb is not None)) and la != lb:
        return "uzunluk"
    return ""


def to_engine(ipa):
    """Sözlük IPA'sını ses modelinin eğitildiği yazım biçimine (espeak-ng Almanca çıktısı) çevirir."""
    s = unicodedata.normalize("NFD", ipa)
    for x in (TIE, "͜", "ʔ", ".", "‿", RING):
        s = s.replace(x, "")
    s = s.replace("ç", "ç").replace("ɐ" + NONSYL, "R").replace("i" + NONSYL, "j")
    s = re.sub("[nŋ][" + SYL1 + SYL2 + "]", "ən", s)
    s = re.sub("([lm])[" + SYL1 + SYL2 + "]", r"ə\1", s)
    s = re.sub("[aɑ]̃ː?", "aŋ", s)
    s = re.sub("ɔ̃ː?", "ɔŋ", s)
    s = re.sub("ɛ̃ː?", "ɛŋ", s)
    s = re.sub("œ̃ː?", "œŋ", s)
    s = re.sub(r"[̀-ͯ]", "", s)
    s = s.replace("ɔɪ", "ɔø").replace("ɔʏ", "ɔø").replace("g", "ɡ").replace("ʁ", "r").replace("ç", "c")   # "ich" sesi modelde "c" simgesidir
    V = "aɑeɛiɪoɔuʊyʏøœəɐ"
    out, mark, i = [], "", 0
    while i < len(s):
        ch = s[i]
        if ch in "ˈˌ":
            mark = ch                                             # vurgu işareti hecenin değil ünlünün önüne yazılır
        elif ch in V:
            if s[i:i + 2] in ("aɪ", "aʊ", "ɔø", "ɛɪ"):
                out.append(mark + s[i:i + 2])
                mark = ""
                i += 2
                continue
            long_ = s[i + 1:i + 2] == "ː"
            v = ch
            if v == "a" and long_:
                v = "ɑ"
            if v in "ieouyø" and not long_:
                long_ = True                                      # kısa gergin ünlü (hoˈtɛl): motor bunları uzun yazar
            if v == "ɐ":
                v, long_ = "ɜ", False
            out.append(mark + v + ("ː" if long_ else ""))
            mark = ""
            i += 2 if s[i + 1:i + 2] == "ː" else 1
            continue
        elif ch != "ː":
            out.append(ch)
        i += 1
    isv = lambda x: x.lstrip("ˈˌ")[:1] in V + "ɜ"
    for j, x in enumerate(out):
        if x in ("r", "R"):
            nxt = out[j + 1] if j + 1 < len(out) else ""
            prev = out[j - 1].lstrip("ˈˌ") if j else ""
            if x == "r" and isv(nxt):
                continue
            out[j] = "ɐ" if prev == "ʊ" else "ɾ"                  # hece sonu r: motor "ʊɐ" ve "Vɾ" yazar
    if out and out[-1] == "a":
        out[-1] = "ɑː"
    if not any(x.startswith("ˈ") for x in out):                  # tek heceli sözlerde sözlük vurgu yazmaz; motor yazar
        for j, x in enumerate(out):
            if isv(x):
                out[j] = "ˈ" + x.lstrip("ˌ")
                break
    res = "".join(out)
    return res, [c for c in res if c not in IDMAP]


def espeak(word):
    return "".join(x for s in voice.phonemize(word) for x in s)


entries = {}
with dict_path.open(encoding="utf-8") as fh:
    for line in fh:
        w, _, p = line.rstrip("\n").partition("\t")
        if p:
            entries[w] = [x.strip().strip("/") for x in p.split(", ")]


def lookup(w):
    for k in (w, w.lower(), w.capitalize()):
        if k in entries:
            return entries[k]
    return None


def check(word):
    """-> (fark türü ya da "", motorun okunuşu, sözlük okunuşları, motora en yakın sözlük okunuşu) | None"""
    ref = lookup(word)
    if not ref:
        return None
    e = espeak(word)
    try:
        ce = canon(e, True)
        cr = [canon(r, False) for r in ref]
    except ValueError:
        return None
    kinds = [compare(ce, c) for c in cr]
    if "" in kinds:
        return "", e, ref, None
    best = max(range(len(ref)), key=lambda i: difflib.SequenceMatcher(None, cr[i][0], ce[0]).ratio())
    return kinds[best], e, ref, ref[best]


count = Counter()
for line in list_path.read_text(encoding="utf-8").splitlines():
    _, _, text = line.partition("\t")
    for w in set(re.findall("[A-Za-zÄÖÜäöüß]+", text)):
        count[w] += 1
rows, unknown, agree = [], [], []
for w in sorted(count):
    r = check(w)
    if r is None:
        unknown.append(w)
    elif not r[0]:
        agree.append((w, r[1], r[2]))
    elif w.lower() not in KEEP:
        rows.append((w, r[0], r[1], ", ".join(r[2]), count[w], to_engine(r[3])))
out_path.write_text("".join("\t".join(map(str, r[:5])) + "\n" for r in rows), encoding="utf-8")
Path(str(out_path) + ".table").write_text("".join(f"{r[0]}\t{r[5][0]}\n" for r in rows), encoding="utf-8")
Path(str(out_path) + ".unknown").write_text("".join(f"{w}\t{espeak(w)}\t{count[w]}\n" for w in unknown), encoding="utf-8")
print(f"kelime {len(count)}, sözlükte {len(count) - len(unknown)}, uyuşmayan {len(rows)}, sözlükte olmayan {len(unknown)}")
print(Counter(r[1] for r in rows))
for r in rows:
    if r[5][1]:
        print("TANINMAYAN SİMGE", r[0], r[5])

# çeviricinin sınanması: motorla sözlüğün UYUŞTUĞU kelimelerde çeviri, motorun kendi yazımıyla aynı çıkmalı
strip = lambda x: x.replace("ˌ", "").replace("ˈ", "")
same, diffs = 0, Counter()
for w, e, ref in agree:
    e = strip("".join(c for c in e if c in IDMAP))
    cands = [strip(to_engine(x)[0]) for x in ref]
    if e in cands:
        same += 1
        continue
    c = max(cands, key=lambda c: difflib.SequenceMatcher(None, c, e).ratio())
    for tag, a1, a2, b1, b2 in difflib.SequenceMatcher(None, c, e).get_opcodes():
        if tag != "equal":
            diffs[(c[a1:a2], e[b1:b2])] += 1
print(f"çevirici sınaması: {same}/{len(agree)} kelimede motorun yazımıyla birebir aynı")
print("en sık farklar (çeviri -> motor):", diffs.most_common(45))
