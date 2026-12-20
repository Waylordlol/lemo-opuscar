#!/bin/sh
# monta.sh N slug : unisce video muto e voce SENZA ricodifica, controlla md5 dell'audio e fermi
set -e
n=$1; s=$2; o=/home/user/l14/out
ffmpeg -v error -y -i $o/${n}_muto.mp4 -itsoffset 0.25 -i /home/user/l14/voce/${n}_voce.mp3 -map 0:v -map 1:a -c copy $o/${n}_ABACO_$s.mp4
a=$(ffmpeg -v error -i $o/${n}_ABACO_$s.mp4 -map 0:a -c copy -f data - | md5sum | cut -c1-32)
b=$(ffmpeg -v error -i /home/user/l14/voce/${n}_voce.mp3 -map 0:a -c copy -f data - | md5sum | cut -c1-32)
[ "$a" = "$b" ] && echo "$n md5 audio identico" || echo "$n MD5 DIVERSO"
python3 /home/user/lemo-opuscar/prove/lotto14/fermi.py $o/${n}_ABACO_$s.mp4
