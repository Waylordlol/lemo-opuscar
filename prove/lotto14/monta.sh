#!/bin/sh
# monta.sh N slug : unisce video muto e voce con prove/strumenti/monta-peso.sh
# (audio copiato intatto, md5 controllato, peso sotto il tetto Drive di 7.000.000 byte), poi fermi
set -e
n=$1; s=$2; o=/home/user/l14/out
sh /home/user/lemo-opuscar/prove/strumenti/monta-peso.sh $o/${n}_muto.mp4 /home/user/l14/voce/${n}_voce.mp3 $o/${n}_ABACO_$s.mp4
python3 /home/user/lemo-opuscar/prove/lotto14/fermi.py $o/${n}_ABACO_$s.mp4
