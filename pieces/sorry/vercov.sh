#!/bin/bash
# Borrador de las dos portadas en una hoja, con miniatura de 120 px: ./vercov.sh salida.jpg
cd "$(dirname "$0")"; python3 armar_cover.py; for v in 0 1; do timeout 100 node cover.mjs $v 1 > /dev/null 2>&1 & done; wait
python3 - "$1" <<'P'
import sys; from PIL import Image
S=Image.new('RGB',(1380,1067),'white')
for i in (0,1):
    im=Image.open(f'renders/portada-{i+1}.png').convert('RGB'); S.paste(im.resize((600,1067)),(610*i,0)); w,h=im.size; S.paste(im.crop((0,(h-w*4//3)//2,w,(h+w*4//3)//2)).resize((120,160)),(1240,20+180*i))
S.save(sys.argv[1],quality=88)
P
