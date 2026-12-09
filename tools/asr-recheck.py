"""Geliştirme aracı: asr-check.py'nin düşük puan verdiği kayıtları ikinci kez sınar.
Whisper çok kısa kayıtlarda (tek kelime) ve "Ja." gibi kısa bir girişle başlayan cümlelerde uydurur; bu yüzden
kayıt bir taşıyıcı cümlenin ("Das Wort heißt: …") ardına eklenip yeniden yazıya dökülür.
Kullanım: python tools/asr-recheck.py <whisper klasörü> <work klasörü> <audio/de klasörü> <taşıyıcı.wav> [eşik=0.8]
Çıktı: work/asr-recheck.tsv : ilk puan <TAB> yeni puan <TAB> anahtar <TAB> metin <TAB> ilk duyulan <TAB> yeni duyulan
"""
import difflib
import re
import sys
from pathlib import Path

import numpy as np
import sherpa_onnx
import soundfile as sf
from num2words import num2words

model, work, audio, carrier = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3]), Path(sys.argv[4])
thr = float(sys.argv[5]) if len(sys.argv) > 5 else 0.8
CARRIER = "daswortheisst"


def norm(t):
    t = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="de") + " ", t.lower())
    t = t.replace("ß", "ss").replace("€", " euro ").replace("%", " prozent ")
    return re.sub(r"[^a-zäöü]", "", t)


def sim(a, b):
    return difflib.SequenceMatcher(None, a, b, autojunk=False).ratio()


def strip_carrier(h):
    n = len(CARRIER)
    best, cut = 0.0, 0
    for i in range(max(0, n - 4), min(len(h), n + 4) + 1):
        s = sim(h[:i], CARRIER)
        if s > best:
            best, cut = s, i
    return h[cut:] if best >= 0.7 else h


spoken = {}
for line in (work / "list.tsv").read_text(encoding="utf-8").splitlines():
    k, _, t = line.partition("\t")
    spoken[k] = t

rows = []
for f in sorted(work.glob("asr-[0-9].tsv")):
    for line in f.read_text(encoding="utf-8").splitlines():
        p = line.split("\t")
        if len(p) >= 4 and float(p[0]) < thr:
            rows.append(p)

rec = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=str(next(model.glob("*encoder.int8.onnx"))), decoder=str(next(model.glob("*decoder.int8.onnx"))),
    tokens=str(next(model.glob("*tokens.txt"))), language="de", task="transcribe", num_threads=6)

c, csr = sf.read(str(carrier), dtype="float32", always_2d=True)
c = c.mean(axis=1)
with (work / "asr-recheck.tsv").open("w", encoding="utf-8") as fh:
    for p in rows:
        score, k, text, heard = float(p[0]), p[1], p[2], p[3]
        f = audio / k[:2] / f"{k}.mp3"
        if not f.exists():
            continue
        x, sr = sf.read(str(f), dtype="float32", always_2d=True)
        x = x.mean(axis=1)
        if sr != csr:
            raise SystemExit(f"örnekleme hızı farklı: {sr} / {csr}")
        y = np.concatenate([c, np.zeros(int(sr * 0.25), dtype="float32"), x])
        s = rec.create_stream()
        s.accept_waveform(sr, np.ascontiguousarray(y))
        rec.decode_stream(s)
        heard2 = s.result.text.strip().replace("\t", " ")
        h = strip_carrier(norm(heard2))
        new = max(sim(norm(text), h), sim(norm(spoken.get(k, text)), h))
        fh.write(f"{score:.2f}\t{new:.2f}\t{k}\t{text}\t{heard}\t{heard2}\n")
        fh.flush()
print("bitti", len(rows))
