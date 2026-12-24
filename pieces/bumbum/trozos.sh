#!/bin/bash
# Codifica los fotogramas [A, B) en trozos MP4 casi sin pérdida (CRF 12, 100 fotogramas como mucho), con el color en BT.709: ./trozos.sh A B [carpeta]
cd "$(dirname "$0")"; A=$1; B=$2; D=${3:-renders/partes}; C=100; mkdir -p $D
V="scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv:flags=bicubic+accurate_rnd+full_chroma_int,format=yuv420p"
for ((s = A; s < B; s += C)); do n=$((s + C < B ? C : B - s)); o=$D/p$(printf %05d $s).mp4; [ -s $o ] && continue
  ffmpeg -nostdin -loglevel error -y -framerate 30 -start_number $s -i renders/frames/f%05d.jpg -frames:v $n -vf "$V" -c:v libx264 -preset medium -crf 12 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -f mp4 $o.tmp && mv $o.tmp $o || exit 1; done
