# python3 lista.py salida "1,2,3" : hojas de 16 con los planos de rv_c
import sys
from PIL import Image, ImageDraw, ImageFont
F=ImageFont.load_default(30); L=[int(x) for x in sys.argv[2].split(',')]
for k in range(0,len(L),16):
    S=Image.new('RGB',(270*8,960))
    for j,n in enumerate(L[k:k+16]):
        S.paste(Image.open(f'rv_c/s{n:03d}.png').convert('RGB').resize((270,480)),((j%8)*270,(j//8)*480)); ImageDraw.Draw(S).text(((j%8)*270+6,(j//8)*480+4),str(n),fill='#fff',stroke_width=3,stroke_fill='#000',font=F)
    S.save(f'{sys.argv[1]}{k//16}.jpg',quality=86)
