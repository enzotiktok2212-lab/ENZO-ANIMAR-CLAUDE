#!/bin/bash
# revisión de una lista de planos: ./rvl.sh "14,16,21" [frac] -> rv/all.jpg
cd "$(dirname "$0")"; F=${2:-.5}; rm -rf rv; mkdir -p rv; IFS=, read -ra A <<< "$1"; n=${#A[@]}
for p in 0 1 2 3; do L=$(for ((i=p;i<n;i+=4)); do echo ${A[$i]}; done | paste -sd,); [ -n "$L" ] && node mids.mjs "http://pieza/index.html?ss=1" rv $L $F > rv/log$p.txt 2>&1 & done; wait; grep -h "error\|Error" rv/log*.txt | head
python3 - <<'PY'
from PIL import Image; import glob
fs=sorted(glob.glob('rv/s*.png')); ims=[Image.open(f).convert('RGB').resize((216,384)) for f in fs]
rows=(len(ims)+7)//8; W=Image.new('RGB',(216*8,384*rows))
for i,im in enumerate(ims): W.paste(im,((i%8)*216,(i//8)*384))
W.save('rv/all.jpg',quality=82)
PY
