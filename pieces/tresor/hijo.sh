#!/bin/bash
# sesión hija del render repartido: ./hijo.sh N  → tramo N (0–8) de 219 fotogramas, trozos MP4 a la rama claude/tresor-render-N
cd "$(dirname "$0")"; N=$1; A=$((N * 219)); B=$((A + 219)); set -e
[ -d ../pfeifer/node_modules/three ] || (cd ../pfeifer && npm install --no-audit --no-fund >/dev/null 2>&1); ln -sfn ../pfeifer/node_modules node_modules
./rango.sh $A $B 4; ./trozos.sh $A $B; mkdir -p partes-render; cp renders/partes/p*.mp4 partes-render/
git checkout -q -B claude/tresor-render-$N; git add -f partes-render; git -c user.name=render -c user.email=noreply@anthropic.com commit -qm "tresor: render $A-$B"; for i in 1 2 3 4; do git push -f origin claude/tresor-render-$N && break; sleep $((i * 4)); done; echo "HIJO $N LISTO"
