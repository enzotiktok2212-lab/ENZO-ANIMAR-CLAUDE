#!/bin/bash
# Sesión hija del render: ./tramo.sh N (1..9) → instala three, renderiza su tramo, lo codifica y lo sube a claude/riese-render-N. Idempotente.
cd "$(dirname "$0")"; N=$1; A=$((405 + (N-1)*338)); B=$((A + 338)); [ $B -gt 3441 ] && B=3441
[ -e recursos/roblox/hair/index.json ] || git sparse-checkout add plugins/roblox-shorts/skills/roblox-shorts/template
[ -e node_modules/three ] || npm ci --silent || npm install --silent || exit 1
./rango.sh $A $B 4
n=0; for f in $(seq $A $((B-1))); do [ -f renders/frames/f$(printf %05d $f).jpg ] || n=$((n+1)); done; [ $n -eq 0 ] || { echo "FALTAN $n"; exit 1; }
rm -rf renders/partes; ./trozos.sh $A $B || exit 1; mkdir -p partes-render; cp renders/partes/p*.mp4 partes-render/
git checkout -q -B claude/riese-render-$N; git add -f --sparse partes-render; git commit -qm "riese: render tramo $N [$A,$B)"; for i in 1 2 3 4; do git push -q -f origin claude/riese-render-$N && echo "TRAMO $N LISTO" && exit 0; sleep $((i*4)); done; echo "PUSH FALLO"; exit 1
