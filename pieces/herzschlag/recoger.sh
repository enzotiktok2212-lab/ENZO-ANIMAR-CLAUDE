#!/bin/bash
# Recoge los trozos de las 10 sesiones hijas (ramas claude/herzschlag-render-1…10) según llegan, los deja en renders/partes y saca sus fotogramas a renders/frames para revisarlos.
# Termina cuando están los T fotogramas. Una línea por novedad. uso: nohup ./recoger.sh > renders/recoger.log 2>&1 &
cd "$(dirname "$0")"; mkdir -p renders/partes renders/recogido renders/frames; T=3027; P=$(git rev-parse --show-prefix)
for m in $(seq 1 600); do
  git ls-remote origin 'refs/heads/claude/herzschlag-render-*' > renders/recogido/ls.txt 2>/dev/null
  for n in 1 2 3 4 5 6 7 8 9 10; do r=claude/herzschlag-render-$n; sha=$(awk -v r=refs/heads/$r '$2 == r { print $1 }' renders/recogido/ls.txt); [ -z "$sha" ] && continue
    [ "$(cat renders/recogido/$n 2>/dev/null)" = "$sha" ] && continue; git fetch -q origin $r 2>/dev/null || continue; ok=1
    while read -r _ _ blob f; do b=$(basename "$f"); [ "$(cat renders/recogido/$b 2>/dev/null)" = "$blob" ] && continue
      git cat-file blob $blob > renders/partes/$b.tmp && mv renders/partes/$b.tmp renders/partes/$b || { ok=; continue; }
      ./juntar.sh renders/partes/$b && echo $blob > renders/recogido/$b && echo "$(date +%T) tramo $n: $b ($(ls renders/frames | grep -c 'jpg$')/$T)"
    done < <(git ls-tree $sha partes-v2/ | tr '\t' ' ' | grep '\.mp4$'); [ -n "$ok" ] && echo $sha > renders/recogido/$n; done
  [ "$(ls renders/frames | grep -c 'jpg$')" -ge $T ] && python3 partes.py $T && { echo "$(date +%T) COMPLETO"; exit 0; }; sleep 20; done; echo "$(date +%T) SIN COMPLETAR"; exit 1
