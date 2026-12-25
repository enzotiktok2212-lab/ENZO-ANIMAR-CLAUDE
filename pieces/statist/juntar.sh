#!/bin/bash
# Saca los fotogramas de los trozos MP4 (pNNNNN.mp4, BT.709) a renders/frames para poder revisarlos: ./juntar.sh trozo.mp4 [trozo.mp4 …]
cd "$(dirname "$0")"; mkdir -p renders/frames
for f in "$@"; do s=$((10#$(basename $f .mp4 | tr -d p))); ffmpeg -nostdin -loglevel error -y -i "$f" -vf "scale=in_color_matrix=bt709:in_range=tv:out_color_matrix=bt601:out_range=pc:flags=bicubic+accurate_rnd+full_chroma_int,format=yuvj420p" -q:v 2 -start_number $s renders/frames/f%05d.jpg || exit 1; done
