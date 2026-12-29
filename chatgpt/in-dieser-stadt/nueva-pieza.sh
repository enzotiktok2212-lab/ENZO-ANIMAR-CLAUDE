#!/bin/bash
# Crea pieces/<nombre> en la carpeta actual, con el motor y un gancho de muestra que ya funciona. uso: bash $K/nueva-pieza.sh <nombre> [--ejemplo]
# «--ejemplo»: trae el vídeo «kreis» entero (152 planos, voz y tiempos) para verlo en marcha y copiar planos.
set -e; K="$(cd "$(dirname "$0")" && pwd)"; N=$1; [[ "$N" =~ ^[a-z0-9-]+$ ]] || { echo "nombre en minúsculas, sin espacios ni acentos"; exit 1; }; EJ=; [ "$2" = --ejemplo ] && EJ=1
[ -f "$K/motor/actual/node_modules/three/build/three.module.js" ] || { echo "antes: bash $K/preparar.sh"; exit 1; }
D=$PWD/pieces/$N; [ -e "$D" ] && { echo "ya existe $D"; exit 1; }; mkdir -p "$D"; (cd "$K/motor/actual" && tar c --exclude=node_modules --exclude=renders .) | tar x -C "$D"; cd "$D"
ln -sfn "$K/recursos" recursos; ln -sfn "$K/motor/actual/node_modules" node_modules; cp "$K/guion.py" .; mkdir -p renders
if [ -z "$EJ" ]; then mkdir -p src/p_ejemplo; mv src/p/[1-9]_*.js src/p_ejemplo/; mv drama.py src/p_ejemplo/drama_ejemplo.py; cp "$K/motor/arranque/1_gancho.js" src/p/; cp "$K/motor/arranque/drama.py" .
  rm -f skript*.txt tiempos.txt audio/{voz-original.m4a,raw_words.json,segs.json,cues.json,shots.json}
  python3 - "$N" <<'P'
import json, sys
json.dump({'nombre': sys.argv[1], 'dur': 6.0, 'clave': []}, open('pieza.json', 'w'), ensure_ascii=False)
W = [[i * .5, i * .5 + .45, w, 1] for i, w in enumerate('In dieser Stadt gilt eine Regel und nur ich kenne sie jetzt'.split())]; json.dump(W, open('audio/words.json', 'w')); json.dump([.6] * 600, open('audio/huelle.json', 'w'))
P
  printf '# %s — LOG\n\n- [ ] Análisis [ ] Guion [ ] Aprobación y voz [ ] Mundo y reparto [ ] Planos [ ] pulso APRUEBA [ ] Tiras miradas [ ] Mezcla [ ] Portadas y descripción [ ] Render [ ] Entrega\n\n## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)\n1. \n\n## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)\n' "$N" > LOG.md
else sed -i "s/\"nombre\": \"kreis\"/\"nombre\": \"$N\"/" pieza.json; fi
python3 armar.py; python3 armar_cover.py; ./musica.sh canal; echo "pieza lista en $D"; echo "prueba: cd pieces/$N && node pulso.mjs"
