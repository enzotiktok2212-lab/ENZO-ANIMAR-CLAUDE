#!/bin/bash
# ./ver.sh dir "t1,t2,…" [pagina] [ss] [extra] : capturas en 4 procesos + hoja
cd "$(dirname "$0")"; mkdir -p $1; rm -f $1/*.jpg; IFS=, read -ra A <<< "$2"; declare -a P; for i in "${!A[@]}"; do P[$((i%4))]+="${A[$i]},"; done; for k in 0 1 2 3; do [ -n "${P[$k]}" ] && timeout ${T:-110} node ver.mjs $1 "${P[$k]%,}" "${3:-index_t.html}" "${4:-1}" "$5" 2>&1 | grep -v "GL Driver\|^listo" & done; wait
python3 - $1 ${C:-4} ${A_:-540} <<'P'
from PIL import Image; import glob,sys
f=sorted(glob.glob(sys.argv[1]+'/t*.jpg')); c=int(sys.argv[2]); w=int(sys.argv[3]); h=w*16//9; r=-(-len(f)//c); o=Image.new('RGB',(w*min(c,len(f)),h*r))
for i,x in enumerate(f): o.paste(Image.open(x).resize((w,h)),(i%c*w,i//c*h))
o.save(sys.argv[1]+'/hoja.jpg',quality=88)
P
