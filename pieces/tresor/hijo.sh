#!/bin/bash
# sesión hija del render repartido: ./hijo.sh N  → tramo N (0–7) de 240 fotogramas, trozos MP4 a la rama NUEVA claude/tresor-v2-N (sin forzar)
cd "$(dirname "$0")"; N=$1; A=$((N * 240)); B=$((A + 240)); set -e
[ -d ../pfeifer/node_modules/three ] || (cd ../pfeifer && npm install --no-audit --no-fund >/dev/null 2>&1); ln -sfn ../pfeifer/node_modules node_modules
rm -rf renders/partes partes-render; mkdir -p partes-render; ./rango.sh $A $B 4; ./trozos.sh $A $B; cp renders/partes/p*.mp4 partes-render/
git checkout -q -b claude/tresor-v2-$N; git add -f -A partes-render; git -c user.name=render -c user.email=noreply@anthropic.com commit -qm "tresor: render v2 $A-$B"; for i in 1 2 3 4; do git push origin claude/tresor-v2-$N && break; sleep $((i * 4)); done; echo "HIJO $N LISTO"
