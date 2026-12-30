#!/bin/bash
# Crea pieces/<nombre> lista para trabajar, copiando el motor de la skill. uso (desde la raíz del repo): .claude/skills/in-dieser-stadt/nueva-pieza.sh <nombre> [actual|clasico]
# «--ejemplo»: conserva los planos del vídeo de ejemplo (para ver el motor funcionando entero).
set -e; K="$(cd "$(dirname "$0")" && pwd)"; N=$1; M=${2:-actual}; [[ "$N" =~ ^[a-z0-9-]+$ ]] || { echo "nombre en minúsculas, sin espacios ni acentos"; exit 1; }
EJ=; [ "$M" = --ejemplo ] && { EJ=1; M=actual; }; [ "$3" = --ejemplo ] && EJ=1; [ -d "$K/motor/$M" ] || { echo "motor desconocido: $M"; exit 1; }
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd); D=$R/pieces/$N; [ -e "$D" ] && { echo "ya existe $D"; exit 1; }; mkdir -p "$D"
(cd "$K/motor/$M" && tar c --exclude=node_modules --exclude=renders .) | tar x -C "$D"; cd "$D"
rel() { python3 -c "import os,sys; print(os.path.relpath(sys.argv[1], sys.argv[2]))" "$1" "$D"; }
ln -sfn "$(rel "$K/recursos")" recursos; ln -sfn "$(rel "$K/motor/actual/node_modules")" node_modules
printf '%s\n' '*.log' 'renders/' 'review*/' 'rv*/' 'node_modules' 'partes-*/' '__pycache__/' 'src/index*.js' 'audio/_f.txt' 'audio/voz-sin-silencios.wav' > .gitignore
if [ -z "$EJ" ] && [ $M = actual ]; then
  mkdir -p src/p_ejemplo; mv src/p/[1-9]_*.js src/p_ejemplo/; mv drama.py src/p_ejemplo/drama_ejemplo.py
  cp "$K/motor/arranque/1_gancho.js" src/p/; cp "$K/motor/arranque/drama.py" .
  rm -f skript*.txt tiempos.txt audio/{voz-original.m4a,raw_words.json,segs.json,cues.json,shots.json}
  python3 - "$N" <<'P'
import json, sys
json.dump({'nombre': sys.argv[1], 'dur': 6.0, 'clave': []}, open('pieza.json', 'w'), ensure_ascii=False)   # voz.sh pone la duración real
W = [[i * .5, i * .5 + .45, w, 1] for i, w in enumerate('In dieser Stadt gilt eine Regel und nur ich kenne sie jetzt'.split())]; json.dump(W, open('audio/words.json', 'w')); json.dump([.6] * 600, open('audio/huelle.json', 'w'))
P
  printf '# %s — LOG\n\n- [ ] Análisis [ ] Guion [ ] Aprobación y voz [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render [ ] Entrega\n\n## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)\n1. \n\n## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)\n' "$N" > LOG.md
elif [ $M = actual ]; then sed -i "s/\"nombre\": \"kreis\"/\"nombre\": \"$N\"/" pieza.json; fi
[ $M = actual ] && { python3 armar.py; python3 armar_cover.py; }; echo "pieza lista en pieces/$N (motor $M)"; [ -d node_modules/three ] || echo "falta three: ejecuta $K/preparar.sh"
