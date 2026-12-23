#!/bin/bash
# Trae los tramos ya subidos por las hijas a partes-render/ (sin checkout): ./traer.sh 4 6 7 ...
cd "$(dirname "$0")"; mkdir -p partes-render
for n in "$@"; do timeout 100 git fetch -q --depth 1 origin claude/riese-render-$n || { echo "$n aún no"; continue; }
for f in $(git ls-tree --name-only FETCH_HEAD partes-render/); do git show FETCH_HEAD:./$f > $f; echo "$n $f $(ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $f)"; done; done
