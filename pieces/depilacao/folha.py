# python3 folha.py salida.jpg [patrón] : 1 fotograma de cada ~50 de los trozos y de renders/frames
import glob,subprocess,sys,io
from PIL import Image,ImageDraw
L=[]
for p in sorted(glob.glob('renders/partes/p*.mp4')):
    s=int(p[-9:-4])
    for k in (25,75): 
        r=subprocess.run(['ffmpeg','-v','error','-ss',f'{k/30:.3f}','-i',p,'-frames:v','1','-vf','scale=153:272','-f','image2pipe','-c:v','mjpeg','-'],capture_output=True).stdout
        if r: L.append((s+k,Image.open(io.BytesIO(r))))
C=12; S=Image.new('RGB',(C*153,-(-len(L)//C)*272))
for i,(n,im) in enumerate(L): ImageDraw.Draw(im).text((4,3),str(n),fill='white',stroke_width=2,stroke_fill='black'); S.paste(im,((i%C)*153,(i//C)*272))
S.save(sys.argv[1],quality=86); print(len(L))
