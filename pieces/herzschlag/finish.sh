#!/bin/bash
# Monta el vídeo final con los trozos de renders/partes (una sola recodificación, sin JPG de por medio) y la mezcla: H.264 1080×1920, 30 fps, BT.709, AAC 256k. uso: ./finish.sh [CRF]
cd "$(dirname "$0")"; T=3027; python3 partes.py $T renders/lista.txt || exit 1
while read -r p; do ffmpeg -nostdin -loglevel error -i "$p" -f rawvideo -pix_fmt yuv420p - || exit 1; done < renders/lista.txt | ffmpeg -loglevel error -y -f rawvideo -pix_fmt yuv420p -s 1080x1920 -framerate 30 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -i - -i renders/mezcla-final.wav \
  -map 0:v -map 1:a -c:v libx264 -preset slow -crf ${1:-20} -maxrate 16M -bufsize 32M -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart renders/herzschlag.mp4 && ls -la renders/herzschlag.mp4
