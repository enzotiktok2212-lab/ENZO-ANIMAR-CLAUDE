#!/bin/bash
# ./lug.sh salida.jpg "SETS:t1,t2|SETS:t3" ancho : prueba cada lugar en su navegador, cargando solo su decorado (rápido)
cd "$(dirname "$0")"; python3 armar.py; D=$(mktemp -d); IFS='|' read -ra G <<< "$2"; i=0
for g in "${G[@]}"; do s=${g%%:*}; t=${g#*:}; LIM=${LIM:-75} timeout 110 node zeig.mjs $D/$(printf %02d $i).jpg $t 20 "sets=$s&nb=${NB:-0}${Q:-}" ${3:-400} > $D/$i.log 2>&1 & i=$((i+1)); [ $((i%4)) = 0 ] && wait; done; wait
for l in $D/*.log; do grep -v "^listo\|^hecho\|Canvas2D" $l | cut -c1-420 | head -6; done
python3 - "$1" $D <<'P'
import sys,glob; from PIL import Image
L=[Image.open(f) for f in sorted(glob.glob(sys.argv[2]+'/*.jpg'))]
if L:
    S=Image.new('RGB',(sum(i.width for i in L),max(i.height for i in L))); x=0
    for i in L: S.paste(i,(x,0)); x+=i.width
    S.save(sys.argv[1],quality=90); print(S.size)
P
