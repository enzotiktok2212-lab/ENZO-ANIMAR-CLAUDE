# python3 hojas.py dir salida n0 n1 : hoja compacta de capturas con número (8 por fila)
import sys,glob,re
from PIL import Image,ImageDraw
d,o,a,b=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
f=[(int(re.search(r's(\d+)\.png',x)[1]),x) for x in sorted(glob.glob(d+'/s*.png'))]; f=[q for q in f if a<=q[0]<=b]
C=8;w,h=230,409;im=Image.new('RGB',(C*w,-(-len(f)//C)*h))
for i,(n,x) in enumerate(f):
    t=Image.open(x).convert('RGB').resize((w,h)); ImageDraw.Draw(t).text((5,3),str(n),fill='white',stroke_width=2,stroke_fill='black'); im.paste(t,(i%C*w,i//C*h))
im.save(o)
