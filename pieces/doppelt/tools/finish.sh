#!/usr/bin/env bash
# Final mix + 1440p90 encode, after tools/render90.mjs wrote frames/ and tools/stems.mjs wrote renders/stem-*.wav
#   finish.sh mix | seg <k> <n> (encode part k of n) | mux
# voice on top, effects under it (lightly ducked), music low; loudness -14 LUFS / -1.5 dBTP; H.264 High 1440x2560 @ 90 fps
set -euo pipefail
cd "$(dirname "$0")/.."
R=renders; N=8028
mix() { ffmpeg -y -hide_banner -loglevel error -i $R/stem-sfx.wav -filter_complex '[0]asplit[a][b];[a]acompressor=threshold=0.012:ratio=2.6:attack=3:release=140:knee=6:makeup=1[c];[b]volume=-11dB[d];[c][d]amix=inputs=2:normalize=0' $R/stem-sfx-c.wav   # small effects up, big hits kept
  python3 tools/mix.py ${MUS:-9} ${SFX:-14}
  LN="loudnorm=I=-13.6:TP=-1.5:LRA=11"
  M=$(ffmpeg -hide_banner -i $R/premix.wav -af "$LN:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
  g(){ echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
  ffmpeg -y -hide_banner -loglevel error -i $R/premix.wav -af "$LN:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset)" -ar 48000 $R/final-mix.wav; }
seg() { local a=$(( N * $1 / $2 )) b=$(( N * ($1 + 1) / $2 )); range $a $b seg$(printf %02d $1).mp4; }
range() { local a=$1 b=$2   # frames a..b-1 -> renders/$3
  ffmpeg -y -hide_banner -loglevel error -framerate 90 -start_number $a -i frames/f%05d.jpg -frames:v $((b - a)) \
    -vf "scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,eq=saturation=1.08:contrast=1.03,unsharp=5:5:0.5:5:5:0.0,format=yuv420p" \
    -c:v libx264 -preset medium -crf ${CRF:-18} -profile:v high -level 5.2 -g 180 -bf 2 -threads ${TH:-1} -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv $R/$3; }
mux() { for f in $(ls $R/seg??.mp4 | sort); do echo "file '$(basename $f)'"; done > $R/segs.txt
  ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i $R/segs.txt -i $R/final-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t 89.2 -movflags +faststart $R/doppelt-1440p90.mp4
  ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames:format=duration,size,bit_rate -of compact $R/doppelt-1440p90.mp4; }
"$@"
