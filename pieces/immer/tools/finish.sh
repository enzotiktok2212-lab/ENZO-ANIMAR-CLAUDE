#!/usr/bin/env bash
# Final mix + 1440p encode, after `tools/export.mjs . --no-mux` wrote frames/ and renders/stem-*.wav
#   voice on top (0 dB), sound effects under it (lightly ducked), music bed low and ducked by the voice,
#   loudness -14 LUFS / -1.5 dBTP; video H.264 High, 1440x2560, 30 fps, CRF 15.
set -euo pipefail
cd "$(dirname "$0")/.."
R=renders
python3 tools/mix.py ${MUS:-9.5} ${SFX:-4.5}   # voice + ducked music + ducked effects -> premix.wav
LN="loudnorm=I=-13.4:TP=-1.5:LRA=11"
M=$(ffmpeg -hide_banner -i $R/premix.wav -af "$LN:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -y -hide_banner -loglevel error -i $R/premix.wav -af "$LN:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset)" -ar 48000 $R/final-mix.wav
[ "${1:-}" = mix ] && exit 0
# picture first (slow), then the mix is muxed in: a new mix only needs the last command
[ "${1:-}" = mux ] || ffmpeg -y -hide_banner -loglevel error -framerate 30 -i frames/f%04d.png \
  -vf "eq=saturation=1.08:contrast=1.03,unsharp=5:5:0.55:5:5:0.0" -c:v libx264 -preset medium -crf 17 -profile:v high -pix_fmt yuv420p -r 30 -frames:v 2334 $R/picture.mp4
ffmpeg -y -hide_banner -loglevel error -i $R/picture.mp4 -i $R/final-mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t 77.8 -movflags +faststart $R/immer-1440p.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate:format=duration,size,bit_rate -of compact $R/immer-1440p.mp4
