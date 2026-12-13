#!/bin/bash
# build + stills of shots $1..$2 (n per shot) + contact sheets in review/
cd "$(dirname "$0")/.." && node ../../plugins/animate/skills/animate/tools/build.mjs . | tail -1 && rm -rf review/st review/sheet_* && node tools/stills.mjs $1 $2 ${3:-3} && python3 - <<'PY'
from PIL import Image; import glob
fs=sorted(glob.glob('review/st/*.jpg'))
for g in range(0,len(fs),15):
    ims=[Image.open(f).resize((270,480)) for f in fs[g:g+15]]
    sheet=Image.new('RGB',(270*3,480*((len(ims)+2)//3)),'white')
    for i,im in enumerate(ims): sheet.paste(im,((i%3)*270,(i//3)*480))
    sheet.save(f'review/sheet_{g//15}.jpg',quality=85)
print(len(fs),'stills')
PY
