"""Geliştirme aracı: üretilen kayıtları Whisper ile yazıya döküp metinle karşılaştırır (okunuş denetimi).
Kullanım: python tools/asr-check.py <whisper klasörü> <work klasörü> <audio/de klasörü> [parça/toplam]
  work/raw.tsv  : anahtar <TAB> ekrandaki metin      work/list.tsv : anahtar <TAB> motora verilen okunuş
Çıktı: work/asr-<parça>.tsv : benzerlik <TAB> anahtar <TAB> metin <TAB> duyulan   (kaldığı yerden devam eder)
make-short.py'nin ele aldığı kısa metinler atlanır (onların puanı work/short-*.tsv içindedir).
"""
import difflib
import re
import sys
from pathlib import Path

import numpy as np
import sherpa_onnx
import soundfile as sf
from num2words import num2words

model, work, audio = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
part, parts = (int(x) for x in (sys.argv[4] if len(sys.argv) > 4 else "0/1").split("/"))


def read(name):
    out = {}
    for line in (work / name).read_text(encoding="utf-8").splitlines():
        k, _, t = line.partition("\t")
        if k:
            out[k] = t
    return out


def norm(t):
    t = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="de") + " ", t.lower())
    t = t.replace("ß", "ss").replace("€", " euro ").replace("%", " prozent ")
    return re.sub(r"[^a-zäöü]", "", t)


def sim(a, b):
    return difflib.SequenceMatcher(None, norm(a), norm(b), autojunk=False).ratio()


raw, spoken = read("raw.tsv"), read("list.tsv")
out_path = work / f"asr-{part}.tsv"
done = set()
if out_path.exists():
    done = {line.split("\t")[1] for line in out_path.read_text(encoding="utf-8").splitlines() if line.count("\t") >= 3}
for f in work.glob("short-[0-9]*.tsv"):   # make-short.py'nin zaten ölçtüğü kısa metinler atlanır
    done |= {line.split("	")[0] for line in f.read_text(encoding="utf-8").splitlines() if line.count("	") >= 4}
keys = [k for i, k in enumerate(sorted(spoken)) if i % parts == part and k not in done]

rec = sherpa_onnx.OfflineRecognizer.from_whisper(
    encoder=str(next(model.glob("*encoder.int8.onnx"))), decoder=str(next(model.glob("*decoder.int8.onnx"))),
    tokens=str(next(model.glob("*tokens.txt"))), language="de", task="transcribe", num_threads=4)

with out_path.open("a", encoding="utf-8") as fh:
    for n, k in enumerate(keys):
        f = audio / k[:2] / f"{k}.mp3"
        if not f.exists():
            continue
        x, sr = sf.read(str(f), dtype="float32", always_2d=True)
        s = rec.create_stream()
        s.accept_waveform(sr, np.ascontiguousarray(x.mean(axis=1)))
        rec.decode_stream(s)
        heard = s.result.text.strip().replace("\t", " ")
        score = max(sim(raw.get(k, ""), heard), sim(spoken[k], heard))
        fh.write(f"{score:.2f}\t{k}\t{raw.get(k, spoken[k])}\t{heard}\n")
        if n % 20 == 0:
            fh.flush()
print("bitti", part, len(keys))
