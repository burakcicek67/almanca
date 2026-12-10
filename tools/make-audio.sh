#!/usr/bin/env bash
# Geliştirme aracı: uygulamadaki tüm Almanca metinleri erkek sesle (Piper · Pavoque) seslendirir.
#   1) Tarayıcıda tools/audio-lex.js + tools/audio-collect.js yüklenip AudioCollect.save() çağrılır
#      -> tools/tts-bin/work/list.tsv   (anahtar <TAB> okunuş)
#   2) bash tools/make-audio.sh         -> audio/de/<xx>/<anahtar>.mp3
#   3) python tools/make-short.py …  -> HER ÜRETİMDEN SONRA çalıştırılır. Bu betik kayıtları motorun kendi okuyuşuyla üretir;
#      make-short.py (a) kısa metinleri bağlam içinde yeniden üretir (ses tek başına verilen çok kısa sözlerde bozuluyor),
#      (b) okunuşu düzeltme tablosuyla (tools/audio-ipa.tsv) ya da sese özgü düzeltmelerle (tools/audiolib.py) değişen
#      metinleri doğru ses birimleriyle yeniden üretir. Ayrıntı o dosyaların başında.
#   4) python tools/asr-verify.py … -> her kaydı üç bağımsız tanıyıcıyla, kelime kelime denetler; geçemeyeni yeniden üretir.
#      Hiç geçemeyen kayıt silinir ve tools/audio-skip.tsv'ye yazılır: uygulama o metni cihazın Almanca sesiyle okur.
#   Düzeltme tablosu: python tools/g2p-check.py … (motorun okuyuşunu bir telaffuz sözlüğüyle karşılaştırır).
# Kaldığı yerden devam eder: mp3'ü olan ve okunuşu değişmemiş metinleri atlar.
set -u
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BIN="$ROOT/tools/tts-bin"
FFMPEG="${FFMPEG:-ffmpeg}"
VOICE="voice/de_DE-pavoque-low.onnx"
PACE="--length_scale 1.15 --sentence_silence 0.35"   # başlangıç seviyesi için biraz yavaş ve aralıklı
CHUNK=40
cd "$BIN" || exit 1
mkdir -p work/wav
touch work/done.tsv

# Bitmiş kayıtlardan dosyası duranları tut (aynı anahtar için son satır geçerli)
: > work/done.ok
while IFS=$'\t' read -r k s; do
  [ -n "$k" ] && [ -s "$ROOT/audio/de/${k:0:2}/$k.mp3" ] && printf '%s\t%s\n' "$k" "$s" >> work/done.ok
done < work/done.tsv
SKIP="$ROOT/tools/audio-skip.tsv"                     # denetimden geçemeyen metinler: kayıt üretilmez (cihaz sesi okur)
[ -f "$SKIP" ] || SKIP=/dev/null
awk -F'\t' 'FILENAME == ARGV[1] { if ($1 !~ /^#/) skip[$1] = 1; next }
            FILENAME == ARGV[2] { d[$1] = $2; next }
            !($1 in skip) && (!($1 in d) || d[$1] != $2)' "$SKIP" work/done.ok work/list.tsv > work/todo.tsv
total=$(wc -l < work/todo.tsv)
echo "Seslendirilecek: $total"

n=0
while [ "$n" -lt "$total" ]; do
  sed -n "$((n + 1)),$((n + CHUNK))p" work/todo.tsv > work/chunk.tsv
  awk -F'\t' '{ t = $2; gsub(/\\/, "\\\\", t); gsub(/"/, "\\\"", t);
                printf "{\"text\": \"%s\", \"output_file\": \"work/wav/%s.wav\"}\n", t, $1 }' work/chunk.tsv > work/in.jsonl
  ./piper/piper.exe --model "$VOICE" $PACE --json-input --debug < work/in.jsonl 2>&1 >/dev/null \
    | grep -E "Phonemizing text|to ids:|\[error\]" | sed 's/^.*\[piper\] \[[a-z]*\] //' >> work/phon.log
  while IFS=$'\t' read -r k s; do
    if [ -s "work/wav/$k.wav" ]; then
      d="$ROOT/audio/de/${k:0:2}"
      [ -d "$d" ] || mkdir -p "$d"
      if "$FFMPEG" -y -loglevel error -i "work/wav/$k.wav" -ac 1 -c:a libmp3lame -b:a 40k "$d/$k.mp3" < /dev/null; then
        printf '%s\t%s\n' "$k" "$s" >> work/done.tsv
      else
        printf 'FFMPEG\t%s\t%s\n' "$k" "$s" >> work/errors.log
      fi
      rm -f "work/wav/$k.wav"
    else
      printf 'PIPER\t%s\t%s\n' "$k" "$s" >> work/errors.log
    fi
  done < work/chunk.tsv
  n=$((n + CHUNK))
  echo "$(date +%H:%M:%S) $n/$total" > work/progress.txt
done
echo "Bitti: $(find "$ROOT/audio/de" -name '*.mp3' | wc -l) dosya"
