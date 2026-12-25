#!/bin/bash
# ./full.sh "1 36" frac salida.jpg : planos a calidad de render (ss 1.5 + AO), a 540 px de ancho cada uno
cd "$(dirname "$0")"; python3 armar.py; D=rv_q$$; mkdir -p $D; i=0; for n in $1; do A[$((i%4))]+="$n,"; i=$((i+1)); done
for k in 0 1 2 3; do [ -n "${A[$k]}" ] && node mids.mjs "http://pieza/index.html" $D "${A[$k]%,}" ${2:-.6} & done; wait
python3 - $D $3 <<'P'
import sys,glob
from PIL import Image
f=sorted(glob.glob(sys.argv[1]+'/s*.png')); S=Image.new('RGB',(540*len(f),960))
for i,x in enumerate(f): S.paste(Image.open(x).convert('RGB').resize((540,960),Image.LANCZOS),(i*540,0))
S.save(sys.argv[2],quality=90)
P
rm -rf $D
