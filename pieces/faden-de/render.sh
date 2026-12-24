#!/bin/bash
# render.sh [python]  -> salida/faden-de.mp4 (1080x1920, 60 fps, 4 procesos)
cd "$(dirname "$0")"; PY=${1:-python3}; N=3621; K=4
for i in 0 1 2 3; do a=$((N*i/K)); b=$((N*(i+1)/K))
 $PY src/film.py movie $a $b 60 2>/dev/null | ffmpeg -v error -y -f rawvideo -pix_fmt bgra -s 1080x1920 -r 60 -i - -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset veryfast -threads 2 -crf 17 -g 120 salida/p$i.mp4 & done; wait
for i in 0 1 2 3; do echo "file p$i.mp4"; done > salida/l.txt
ffmpeg -v error -y -f concat -safe 0 -i salida/l.txt -i audio/mezcla.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart salida/faden-de.mp4 && rm salida/p?.mp4 salida/l.txt
