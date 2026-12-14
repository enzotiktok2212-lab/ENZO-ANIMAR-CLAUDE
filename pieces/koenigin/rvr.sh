#!/bin/bash
# revisión de un tramo de planos: ./rvr.sh <desde> <hasta> [frac] -> rv/all.jpg (hoja 9 columnas)
cd "$(dirname "$0")"; A=$1; B=$2; F=${3:-.5}; rm -rf rv; mkdir -p rv
for p in 0 1 2 3; do L=$(seq $((A+p)) 4 $B | paste -sd,); [ -n "$L" ] && node mids.mjs "http://pieza/index.html?ss=1" rv $L $F > rv/log$p.txt 2>&1 & done; wait; grep -h "error\|Error" rv/log*.txt | head
python3 - <<'PY'
from PIL import Image; import glob
fs=sorted(glob.glob('rv/s*.png')); ims=[Image.open(f).convert('RGB').resize((216,384)) for f in fs]
rows=(len(ims)+8)//9; W=Image.new('RGB',(216*9,384*rows))
for i,im in enumerate(ims): W.paste(im,((i%9)*216,(i//9)*384))
W.save('rv/all.jpg',quality=82)
PY
