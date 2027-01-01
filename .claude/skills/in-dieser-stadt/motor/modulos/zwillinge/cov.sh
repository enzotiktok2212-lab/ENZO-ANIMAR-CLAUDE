#!/bin/bash
# ./cov.sh [ss] : las dos portadas a la vez + hoja review/cov.jpg con miniaturas
cd "$(dirname "$0")"; python3 armar_cover.py; for v in 0 1; do timeout 110 node cover.mjs $v ${1:-1} 2>&1 | head -8 & done; wait
python3 -c "
from PIL import Image
o=Image.new('RGB',(1600,1100))
for i in (1,2):
  p=Image.open(f'renders/portada-{i}.png').convert('RGB'); o.paste(p.resize((619,1100),3),((i-1)*640,0)); o.paste(p.resize((135,240),3),(1290+(i-1)*150,20))
o.save('review/cov.jpg')"
