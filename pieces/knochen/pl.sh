#!/bin/bash
# ./pl.sh salida.jpg SETS "t1,t2,…" [columnas] [ancho] [nb] : hoja de revisión a calidad final (AO), 3 navegadores en paralelo
cd "$(dirname "$0")"; O=$1; C=${4:-5}; B=${5:-400}; python3 armar.py; D=$(mktemp -d); IFS=, read -ra T <<< "$3"; n=${#T[@]}; P=${P:-3}; q=$(((n+P-1)/P))
for ((k=0;k<P;k++)); do s=$(IFS=,; echo "${T[*]:k*q:q}"); [ -n "$s" ] && AO=${AO:-1} SS=${SS:-1} LIM=100 timeout 300 node zeig.mjs $D/$k.jpg $s 20 "sets=$2&nb=${6:-0}" $B 2>&1 | grep -v "^listo\|^hecho\|Canvas2D" | cut -c1-420 | head -5 & done; wait
python3 - "$O" $D $C $B $P <<'P'
import sys,os; from PIL import Image
O,D,C,B,P=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:]); L=[]
for k in range(P):
    f=f'{D}/{k}.jpg'
    if os.path.exists(f):
        i=Image.open(f); L+=[i.crop((j*B,0,j*B+B,i.height)) for j in range(i.width//B)]
if L:
    h=L[0].height; S=Image.new('RGB',(B*min(C,len(L)),h*((len(L)+C-1)//C)))
    for j,i in enumerate(L): S.paste(i,(j%C*B,j//C*h))
    S.save(O,quality=90)
P
