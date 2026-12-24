#!/bin/bash
# Espera los trozos de las sesiones hijas (ramas claude/verstecken-render-1…7), los junta con lo renderizado aquí, comprueba y monta el vídeo.
cd "$(dirname "$0")"; mkdir -p renders/recogido; T=5993
for m in $(seq 1 110); do
  for n in 1 2 3 4 5 6 7; do [ -f renders/recogido/$n ] && continue
    git ls-remote --exit-code origin refs/heads/claude/verstecken-render-$n >/dev/null 2>&1 || continue
    git fetch -q --depth 1 origin claude/verstecken-render-$n || continue; L=$(git ls-tree --name-only FETCH_HEAD partes-render/ | grep '\.mp4$') || continue
    rm -rf renders/r$n; mkdir -p renders/r$n; for f in $L; do git show FETCH_HEAD:./$f > renders/r$n/$(basename $f); done
    ./juntar.sh renders/r$n && touch renders/recogido/$n && echo "$(date +%T) tramo $n recogido"; done
  [ $(ls renders/recogido | wc -l) = 7 ] && ! pgrep -f rango.sh >/dev/null && break; sleep 45; done
echo "fotogramas: $(ls renders/frames | wc -l) de $T"; [ "$(ls renders/frames | wc -l)" = $T ] || exit 1
python3 fallos.py > renders/fallos.txt & ./finish.sh; wait; cat renders/fallos.txt; ffprobe -v error -count_packets -show_entries stream=codec_type,nb_read_packets,duration -of csv renders/verstecken.mp4
