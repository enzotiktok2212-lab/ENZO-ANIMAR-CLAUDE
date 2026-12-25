#!/bin/bash
# Sesión hija del render repartido: ./hijo.sh N A B [A2 B2] → renderiza los fotogramas [A, B) (y [A2, B2)) y sube los trozos MP4 a la rama claude/depilacao-render-N (sin forzar). Idempotente.
cd "$(dirname "$0")"; N=$1; shift; R=claude/depilacao-render-$N; mkdir -p renders partes-v1
[ -f node_modules/three/build/three.module.js ] || npm ci --no-audit --no-fund --silent || npm install --no-audit --no-fund --silent
[ -f node_modules/three/build/three.module.js ] || { echo "HIJO $N ERROR: falta three (npm)"; exit 1; }
[ "$(git branch --show-current)" = $R ] || git checkout -q -B $R; git config user.email >/dev/null || { git config user.name Claude; git config user.email noreply@anthropic.com; }
while [ $# -ge 2 ]; do A=$1; B=$2; shift 2; ./rango.sh $A $B 4 > renders/rango.log 2>&1; f=0; for i in $(seq $A $((B - 1))); do [ -s renders/frames/f$(printf %05d $i).jpg ] || f=$((f + 1)); done
  [ $f -eq 0 ] || { echo "HIJO $N ERROR: faltan $f fotogramas en $A-$B"; tail -3 renders/rlog*.txt; exit 1; }
  ./trozos.sh $A $B partes-v1 || { echo "HIJO $N ERROR: ffmpeg"; exit 1; }; git add -f partes-v1/*.mp4; git diff --cached --quiet || git commit -qm "depilacao: render $A-$B

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01URfvwYvKC3PKey3ir3Fohq"
  for i in 1 2 3 4 5; do git push -q origin $R 2> renders/push.log && break; sleep $((i * 5)); done; echo "$(date +%T) $A-$B subido"; done
[ "$(git ls-remote origin refs/heads/$R | cut -f1)" = "$(git rev-parse HEAD)" ] && { echo "HIJO $N LISTO"; exit 0; }; echo "HIJO $N ERROR: sin subir"; tail -3 renders/push.log; exit 1
