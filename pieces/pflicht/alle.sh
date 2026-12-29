#!/bin/bash
# ./alle.sh salida.jpg "t1 t2 t3…" [columnas] [ancho] : reparte los instantes entre 4 navegadores y une la hoja. SEITE, Q, AO por entorno
cd "$(dirname "$0")"; O=$1; T=($2); C=${3:-4}; B=${4:-360}; N=${NP:-4}; D=$(mktemp -d); n=${#T[@]}
for k in $(seq 0 $((N-1))); do L=""; for ((i=k;i<n;i+=N)); do L="$L,${T[$i]}"; done; [ -n "$L" ] && B=$B timeout ${TO:-280} node probe.mjs $D/$k.jpg "${L:1}" 1 ${SS:-1} & done; wait
python3 - "$O" $D $N $n $C $B <<'P'
import sys; from PIL import Image
O,D,N,n,C,B=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:]); H=B*16//9
S=Image.new('RGB',(B*min(C,n),H*((n+C-1)//C)))
for k in range(N):
    try: im=Image.open(f'{D}/{k}.jpg')
    except Exception: continue
    for j,i in enumerate(range(k,n,N)): S.paste(im.crop((0,j*H,B,(j+1)*H)),((i%C)*B,(i//C)*H))
S.save(O,quality=88)
P
rm -rf $D
