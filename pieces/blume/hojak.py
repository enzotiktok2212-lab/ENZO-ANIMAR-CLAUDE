# python3 hojak.py <dir con NNN.png (270x480)> <salida> [columnas] [por hoja] : hojas rápidas con línea del subtítulo
import sys,glob,os
from PIL import Image,ImageDraw
d,o=sys.argv[1:3]; C=int(sys.argv[3]) if len(sys.argv)>3 else 12; N=int(sys.argv[4]) if len(sys.argv)>4 else 48; F=sorted(glob.glob(d+'/*.png'))
for k in range(0,len(F),N):
    P=F[k:k+N]; im=Image.new('RGB',(C*272,-(-len(P)//C)*482)); D=ImageDraw.Draw(im)
    for i,f in enumerate(P):
        x,y=i%C*272,i//C*482; im.paste(Image.open(f).convert('RGB'),(x,y)); D.rectangle((x,y,x+44,y+14),fill=0); D.text((x+3,y+1),os.path.basename(f)[:-4],fill=(255,255,0))
    im.save(f'{o}{k//N+1}.jpg',quality=88); print(f'{o}{k//N+1}.jpg')
