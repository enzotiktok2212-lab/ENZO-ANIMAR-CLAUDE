#!/bin/bash
# ./capas.sh saida.jpg [ss] : monta e desenha as duas capas + miniaturas e corte 3:4
cd "$(dirname "$0")"; python3 armar_cover.py; for v in 0 1; do timeout 170 node cover.mjs $v ${2:-1} & done; wait
python3 - $1 <<'P'
import sys; from PIL import Image
o=Image.new('RGB',(1480,960))
for i in (1,2):
    im=Image.open(f'renders/portada-{i}.png').convert('RGB'); o.paste(im.resize((540,960)),((i-1)*550,0)); o.paste(im.resize((120,213)),(1120,(i-1)*230)); o.paste(im.crop((0,int(im.height*.125),im.width,int(im.height*.875))).resize((160,213)),(1260,(i-1)*230))
o.save(sys.argv[1])
P
