"""Geliştirme aracı: ses dosyalarını Whisper ile Almanca olarak yazıya döker (netlik denetimi).
Kullanım: python tools/asr.py <whisper klasörü> <dosya>...   -> her satır: dosya <TAB> metin
"""
import sys
from pathlib import Path

import numpy as np
import sherpa_onnx
import soundfile as sf

d = Path(sys.argv[1])
enc = next(d.glob("*encoder.int8.onnx"))
dec = next(d.glob("*decoder.int8.onnx"))
tok = next(d.glob("*tokens.txt"))
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=str(enc), decoder=str(dec), tokens=str(tok),
                                                 language="de", task="transcribe", num_threads=6)
for path in sys.argv[2:]:
    x, sr = sf.read(path, dtype="float32", always_2d=True)
    x = x.mean(axis=1)
    s = rec.create_stream()
    s.accept_waveform(sr, np.ascontiguousarray(x))
    rec.decode_stream(s)
    print(Path(path).name + "\t" + s.result.text.strip(), flush=True)
