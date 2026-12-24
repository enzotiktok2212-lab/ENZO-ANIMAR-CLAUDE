#!/bin/bash
# sesión hija del render repartido: ./hijo.sh N A B → fotogramas [A, B) en trozos MP4 a la rama NUEVA claude/verstecken-render-N (sin forzar)
cd "$(dirname "$0")"; N=$1; A=$2; B=$3; set -e
[ -d ../pfeifer/node_modules/three ] || (cd ../pfeifer && npm install --no-audit --no-fund >/dev/null 2>&1); [ -e node_modules/three ] || ln -sfn ../pfeifer/node_modules node_modules
mkdir -p partes-render; ./rango.sh $A $B 4
for f in $(seq $A $((B - 1))); do [ -s renders/frames/f$(printf %05d $f).jpg ] || { echo "HIJO $N FALTA $f"; exit 1; }; done
./trozos.sh $A $B; cp renders/partes/p*.mp4 partes-render/
git checkout -q -B claude/verstecken-render-$N; git add -f -A partes-render; git -c user.name=render -c user.email=noreply@anthropic.com commit -qm "verstecken: render $A-$B"
for i in 1 2 3 4; do git push origin claude/verstecken-render-$N && { echo "HIJO $N LISTO"; exit 0; }; sleep $((i * 4)); done; echo "HIJO $N SIN SUBIR"; exit 1
