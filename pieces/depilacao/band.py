# Franja de los subtítulos (58-84 % de alto) de cada plano en 3 momentos, para ver si algún personaje queda debajo del texto. uso: python3 band.py salida.jpg plano_ini plano_fin
import re, glob, sys, os
from PIL import Image, ImageDraw, ImageFont
P=os.path.dirname(os.path.abspath(__file__))+'/'; A=sorted({float(m) for f in glob.glob(P+'src/p/[1-7]_*.js') for m in re.findall(r'^shot\(([\d.]+)', open(f).read(), re.M)}); E=A[1:]+[179.85]
a,b=int(sys.argv[2]),int(sys.argv[3]); w,h=280,130; C=9; f=ImageFont.load_default(size=16)
T=[(i,k) for i in range(a,b+1) for k in (.3,.62,.88)]; im=Image.new('RGB',(C*w,((len(T)+C-1)//C)*h)); d=ImageDraw.Draw(im)
for j,(i,k) in enumerate(T):
    n=int((A[i-1]+(E[i-1]-A[i-1])*k)*30); p=P+f'renders/neu/f{n:05d}.jpg'
    if not os.path.exists(p): p=P+f'renders/frames/f{n:05d}.jpg'
    q=Image.open(p); q.draft('RGB',(540,960)); q=q.convert('RGB').resize((w,498)); x,y=(j%C)*w,(j//C)*h; im.paste(q.crop((0,289,w,289+h)),(x,y)); d.rectangle((x,y,x+62,y+18),fill=0); d.text((x+2,y),f'{i} {n}',fill=(255,255,0),font=f); d.line((x,y,x+w,y),fill=(255,0,255)); d.line((x,y,x,y+h),fill=(255,0,255))
im.save(sys.argv[1],quality=88); print(im.size)
