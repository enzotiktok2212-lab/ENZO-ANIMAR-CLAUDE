# python3 hoja2.py dir a b salida : 5x2 a 380 px con número
import sys,os
from PIL import Image,ImageDraw,ImageFont
d,a,b,o=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; F=[i for i in range(a,b+1) if os.path.exists(f'{d}/s{i:03d}.png')]; C=6; w,h=330,587
im=Image.new('RGB',(C*w,((len(F)+C-1)//C)*h)); D=ImageDraw.Draw(im); f=ImageFont.load_default(size=30)
for j,i in enumerate(F):
    im.paste(Image.open(f'{d}/s{i:03d}.png').convert('RGB').resize((w,h),Image.LANCZOS),((j%C)*w,(j//C)*h)); D.rectangle(((j%C)*w,(j//C)*h,(j%C)*w+52,(j//C)*h+36),fill=0); D.text(((j%C)*w+5,(j//C)*h),str(i),fill=(255,255,0),font=f)
im.save(o,quality=86)
