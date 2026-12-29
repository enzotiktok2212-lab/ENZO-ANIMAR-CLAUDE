#!/bin/bash
# ./fotos.sh : fotografa os planos de src/t/2_fotos.js e recorta arte/*.webp (depois volta a montar a peça)
cd "$(dirname "$0")"; python3 armar.py test && cp src/index_t.js src/index.js; d=$(mktemp -d); AO=1 LIM=170 node zeig.mjs $d/f.jpg 200.5,201.5,202.5,203.5,204.5 5 "test=1" 1080 | grep -v "listo\|hecho"
python3 - $d/f.jpg <<'P'
import sys; from PIL import Image
I=Image.open(sys.argv[1])
for i,(n,a,cy) in enumerate([('foto',.846,.46),('davi',.833,.46),('bale',.77,.5),('dois',1.09,.5),('praia',1.29,.5)]):
    w=1040; h=int(w/a); y=int(1920*cy-h/2); x=i*1080+20; I.crop((x,y,x+w,y+h)).resize((768,int(768/a)),Image.LANCZOS).save(f'arte/{n}.webp',quality=88)
P
rm -r $d; python3 armar.py
