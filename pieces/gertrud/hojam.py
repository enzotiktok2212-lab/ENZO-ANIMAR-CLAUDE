import sys
from PIL import Image
a,b,o=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; import os
F=[f'mv/m{i:03d}.jpg' for i in range(a,b+1) if os.path.exists(f'mv/m{i:03d}.jpg')]; I=[Image.open(f) for f in F]; w,h=I[0].size; W=640; H=round(h*W/w); C=3
S=Image.new('RGB',(W*C,H*((len(I)+C-1)//C)))
for k,i in enumerate(I): S.paste(i.resize((W,H)),(k%C*W,k//C*H))
S.save(o,quality=86); print(S.size)
