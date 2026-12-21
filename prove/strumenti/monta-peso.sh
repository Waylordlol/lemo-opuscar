#!/bin/sh
# monta-peso.sh MUTO.mp4 VOCE.mp3 USCITA.mp4
# Unisce video muto e voce ElevenLabs. REGOLA di Gianluca (21/12/2026): ogni video
# deve restare sotto il limite del connettore Drive (~7,5 MB per file), così si
# archivia sempre da solo. Tetto qui: 7.000.000 byte (margine di sicurezza).
# L'audio NON si tocca mai: è sempre copiato (-c:a copy) con ritardo 0,25 s,
# e alla fine si controlla che l'md5 dell'audio sia identico all'MP3.
# Se il montaggio per copia supera il tetto, si ricodifica SOLO il video
# (x264, CRF 23 → 26 → 29, poi bitrate calcolato in due passate).
set -e
muto=$(realpath "$1"); voce=$(realpath "$2"); out=$(realpath -m "$3")
TETTO=${TETTO:-7000000}
[ -f "$muto" ] && [ -f "$voce" ] && [ -n "$out" ] || { echo "uso: monta-peso.sh muto.mp4 voce.mp3 uscita.mp4"; exit 2; }
tmp=$(mktemp -d)
peso() { stat -c %s "$1"; }
unisci() { # $1 = video sorgente, resto = opzioni video
  src=$1; shift
  ffmpeg -v error -y -i "$src" -itsoffset 0.25 -i "$voce" -map 0:v -map 1:a "$@" -c:a copy -movflags +faststart "$out"
}
unisci "$muto" -c:v copy
modo="copia"
if [ "$(peso "$out")" -gt $TETTO ]; then
  for crf in 23 26 29; do
    unisci "$muto" -c:v libx264 -preset slow -crf $crf -pix_fmt yuv420p
    modo="x264 crf $crf"
    [ "$(peso "$out")" -le $TETTO ] && break
  done
fi
if [ "$(peso "$out")" -gt $TETTO ]; then
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out")
  abits=$(( $(peso "$voce") * 8 ))
  vk=$(python3 -c "print(int(($TETTO*0.95*8 - $abits) / $dur / 1000))")
  ( cd "$tmp" && ffmpeg -v error -y -i "$muto" -c:v libx264 -preset slow -b:v ${vk}k -pass 1 -an -f mp4 /dev/null )
  ( cd "$tmp" && ffmpeg -v error -y -i "$muto" -c:v libx264 -preset slow -b:v ${vk}k -pass 2 -pix_fmt yuv420p "$tmp/v.mp4" )
  unisci "$tmp/v.mp4" -c:v copy
  modo="x264 ${vk}k due passate"
fi
rm -rf "$tmp"
a=$(ffmpeg -v error -i "$out" -map 0:a -c copy -f data - | md5sum | cut -c1-32)
b=$(ffmpeg -v error -i "$voce" -map 0:a -c copy -f data - | md5sum | cut -c1-32)
p=$(peso "$out")
[ "$a" = "$b" ] || { echo "ERRORE: md5 audio diverso ($out)"; exit 1; }
[ "$p" -le $TETTO ] || { echo "ERRORE: $out pesa $p byte, oltre il tetto $TETTO"; exit 1; }
echo "ok $out: $p byte ($modo), md5 audio identico"
