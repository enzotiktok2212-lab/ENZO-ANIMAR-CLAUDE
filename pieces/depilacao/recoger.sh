#!/bin/bash
# Recoge los trozos de las 7 sesiones hijas (ramas claude/depilacao-render-1…7) en renders/partes. Termina cuando están los trozos de ESPERO.
cd "$(dirname "$0")"; mkdir -p renders/partes renders/recogido; ESPERO=$1
for m in $(seq 1 700); do git ls-remote origin 'refs/heads/claude/depilacao-render-*' > renders/recogido/ls.txt 2>/dev/null
  while read -r sha ref; do n=${ref##*-}; [ "$(cat renders/recogido/$n 2>/dev/null)" = "$sha" ] && continue; git fetch -q origin ${ref#refs/heads/} 2>/dev/null || continue; ok=1
    while read -r _ _ blob f; do b=$(basename "$f"); [ -s renders/partes/$b ] && continue; git cat-file blob $blob > renders/partes/$b.tmp && mv renders/partes/$b.tmp renders/partes/$b && echo "$(date +%T) hija $n: $b" || ok=; done < <(git ls-tree $sha partes-v1/ | tr '\t' ' ' | grep '\.mp4$')
    [ -n "$ok" ] && echo $sha > renders/recogido/$n; done < renders/recogido/ls.txt
  k=0; for p in $(cat $ESPERO); do [ -s renders/partes/$p ] && k=$((k + 1)); done; [ $k -eq $(wc -w < $ESPERO) ] && { echo "$(date +%T) COMPLETO ($k)"; exit 0; }; sleep 12; done; echo "SIN COMPLETAR $k"; exit 1
