#!/bin/bash
# revisión de planos sueltos: ./rvl.sh "1,5,9" [frac] -> rv/all.jpg
cd "$(dirname "$0")"; F=${2:-.5}; rm -rf rv; mkdir -p rv; IFS=, read -ra A <<< "$1"
for p in 0 1 2 3; do L=""; for ((i=p;i<${#A[@]};i+=4)); do L="$L,${A[$i]}"; done; L=${L#,}; [ -n "$L" ] && node mids.mjs "http://pieza/index.html?ss=1" rv $L $F > rv/log$p.txt 2>&1 & done; wait; grep -h "error\|Error" rv/log*.txt | head
python3 - <<'PY'
from PIL import Image, ImageDraw; import glob, re
fs=sorted(glob.glob('rv/s*.png')); ims=[Image.open(f).convert('RGB').resize((216,384)) for f in fs]
rows=(len(ims)+8)//9; W=Image.new('RGB',(216*9,384*rows))
for i,(im,f) in enumerate(zip(ims,fs)): ImageDraw.Draw(im).text((6,6),re.findall(r'\d+',f)[-1],fill=(255,0,0)); W.paste(im,((i%9)*216,(i//9)*384))
W.save('rv/all.jpg',quality=82)
PY
