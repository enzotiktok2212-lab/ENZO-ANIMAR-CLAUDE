# hoja de portadas: grande, miniatura de 120 px y recorte 3:4 → python3 covmini.py salida.jpg
import sys
from PIL import Image
im=Image.new('RGB',(1500,900))
for i in (1,2):
  a=Image.open(f'renders/portada-{i}.png').convert('RGB'); w,h=a.size; im.paste(a.resize((506,900)),((i-1)*520,0)); im.paste(a.resize((120,213)),(1100+(i-1)*150,50)); im.paste(a.crop((0,(h-w*4//3)//2,w,(h+w*4//3)//2)).resize((150,200)),(1100+(i-1)*170,350))
im.save(sys.argv[1])
