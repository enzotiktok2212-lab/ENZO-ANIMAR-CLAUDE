#!/usr/bin/env bash
# review/s_*.jpg -> review/T0.jpg… (8x2 per sheet)
cd "$(dirname "$0")/../review"; rm -f T*.jpg; ffmpeg -y -v error -pattern_type glob -i 's_*.jpg' -vf "scale=360:-1,tile=8x2" T%d.jpg; ls T*.jpg | wc -l
