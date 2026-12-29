import sys,glob,os
from PIL import Image,ImageChops,ImageStat
d=sys.argv[1]
for f in sorted(glob.glob(d+'/a/*.png')):
    b=f.replace('/a/','/b/')
    if not os.path.exists(b): print(os.path.basename(f),'falta'); continue
    m=sum(ImageStat.Stat(ImageChops.difference(Image.open(f).convert('RGB'),Image.open(b).convert('RGB'))).mean)/3
    if m>.6: print(os.path.basename(f)[:-4],round(m,2))
