# python3 montar.py dir salida.jpg ancho columnas f1 f2 ... : mosaico de fotogramas para revisar
import sys; from PIL import Image
d,o,w,c=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); f=sys.argv[5:]; h=w*16//9
S=Image.new('RGB',(w*c,h*((len(f)+c-1)//c)))
for i,n in enumerate(f): S.paste(Image.open(f'{d}/s{int(n):03d}.png').convert('RGB').resize((w,h)),(i%c*w,i//c*h))
S.save(o,quality=88)
