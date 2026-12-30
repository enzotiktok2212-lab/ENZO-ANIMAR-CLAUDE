#!/bin/bash
# ./prova.sh saida.jpg t1,t2,… colunas largura [modo] : folha de instantes (3 processos à vez); modo «t» usa src/t/*.js
[ "$5" = t ] && { python3 armar.py test && cp src/index_t.js src/index.js; Q="test=1"; } || { python3 armar.py; Q="x=1"; }
IFS=, read -ra A <<< "$2"; n=${#A[@]}; p=$(( (n+2)/3 )); p=$(( (p+$3-1)/$3*$3 )); d=$(mktemp -d)
for i in 0 1 2; do s=$(IFS=,; echo "${A[*]:i*p:p}"); [ -n "$s" ] && LIM=170 node zeig.mjs $d/$i.jpg $s $3 "$Q" $4 2>&1 | grep -v "^listo\|^hecho\|Canvas2D" & done; wait
python3 - $1 $d/*.jpg <<'P'
import sys
from PIL import Image
I=[Image.open(f) for f in sys.argv[2:]]; w=max(i.width for i in I); o=Image.new('RGB',(w,sum(i.height for i in I))); y=0
for i in I: o.paste(i,(0,y)); y+=i.height
o.save(sys.argv[1],quality=88)
P
rm -r $d
