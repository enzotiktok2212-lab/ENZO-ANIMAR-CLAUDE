#!/bin/bash
# render de la prueba: 4 procesos y montaje
cd "$(dirname "$0")"; mkdir -p renders/f5
for r in 0-19,76-95 19-38,95-114 38-57,114-132 57-76,132-150; do node render2.mjs 'http://pieza/probe.html?ss=1.5' renders/f5 $r & done; wait
ffmpeg -v error -y -framerate 30 -i renders/f5/f%05d.jpg -i renders/ton.wav -af loudnorm=I=-15:TP=-1.5 -vf scale=1080:1920:flags=lanczos -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -t 5 -movflags +faststart renders/blockwelt-5s.mp4; ls renders/f5 | wc -l
