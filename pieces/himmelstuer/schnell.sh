#!/bin/bash
# ./schnell.sh salida.jpg "conjuntos|t1,t2" "conjuntos|t3" … [COL=3] [B=360] : hasta 4 navegadores, cada uno carga solo los mundos que pide (TE, CI, DA, WE, KU). TEST=1 usa src/t
cd "$(dirname "$0")"; O=$1; shift; D=$(mktemp -d); k=0; [ -n "$TEST" ] && S_=index_t Q_="&test=1" || S_=${SEITE:-index}
for a in "$@"; do SEITE=$S_ Q="$Q_&sets=${a%%|*}${NB:+&nb=$NB}$Q" B=${B:-360} timeout 115 node probe.mjs $D/$k.jpg "${a##*|}" 1 ${SS:-1} & k=$((k+1)); done; wait
python3 - "$O" $D $k ${COL:-3} ${B:-360} <<'P'
import sys; from PIL import Image; O,D,k,C,B=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:]); H=B*16//9; T=[]
for i in range(k):
    try: m=Image.open(f'{D}/{i}.jpg')
    except Exception: print('falta',i); continue
    T+=[m.crop((0,j*H,B,(j+1)*H)) for j in range(m.height//H)]
n=len(T); S=Image.new('RGB',(B*min(C,n),H*((n+C-1)//C)))
for i,t in enumerate(T): S.paste(t,((i%C)*B,(i//C)*H))
S.save(O,quality=88)
P
rm -rf $D
