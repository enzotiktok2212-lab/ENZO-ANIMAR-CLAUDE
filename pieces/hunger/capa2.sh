#!/bin/bash
# las dos portadas a la vez, en una hoja. uso: ./capa2.sh carpeta hoja.jpg   (SEM=1 sin texto)
cd "$(dirname "$0")"; python3 armar_cover.py; for i in 0 1; do timeout 110 node cover.mjs $i 1 $1 & done; wait
python3 -c "
from PIL import Image
o=Image.new('RGB',(1630,1440))
for i in (1,2): o.paste(Image.open(f'$1/portada-{i}.png').convert('RGB').resize((810,1440)),((i-1)*820,0))
o.save('$2')"
