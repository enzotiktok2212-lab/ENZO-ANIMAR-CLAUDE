#!/bin/bash
# ./beweg.sh dir A B [N] : tiras de movimiento (N fotogramas por plano) en 4 procesos + hojas de 16 planos
cd "$(dirname "$0")"; mkdir -p $1; for k in 0 1 2 3; do node bewegung.mjs $1 $2 $3 $k/4 ${4:-6} & done; wait
python3 - $1 $2 $3 ${4:-6} <<'P'
import sys,os
from PIL import Image
d,a,b,n=sys.argv[1],*map(int,sys.argv[2:]); F=[f'{d}/m{i:03d}.jpg' for i in range(a,b+1) if os.path.exists(f'{d}/m{i:03d}.jpg')]
for p in range(0,len(F),12):
    G=F[p:p+12]; w=180*n; im=Image.new('RGB',(w*2,320*((len(G)+1)//2)))
    for i,f in enumerate(G): im.paste(Image.open(f),((i%2)*w,(i//2)*320))
    im.save(f'{d}/hoja{a+p:03d}.jpg',quality=82); print(f'{d}/hoja{a+p:03d}.jpg')
P
