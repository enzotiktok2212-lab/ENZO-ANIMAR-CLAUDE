# busca fotogramas con un bloque de color que aparece y desaparece (fallo de dibujo)
from PIL import Image; import numpy as np; from multiprocessing import Pool; import glob,sys
F=sys.argv[1] if len(sys.argv)>1 else '/home/user/ENZO-ANIMAR-CLAUDE/pieces/verstecken/renders/frames'
def l(n):
    im=Image.open(f'{F}/f{n:05d}.jpg'); im.draft('RGB',(135,240)); return np.asarray(im.convert('RGB').resize((36,64),Image.BOX)).astype(np.int16)
if __name__=='__main__':
    with Pool(4) as p: A=np.stack(p.map(l,range(5993),chunksize=60))
    C=np.stack([A[...,0]-A[...,1],A[...,1]-A[...,2]],-1)  # croma
    out=[]
    for n in range(5993):
        for w in (1,2,3,4,6,8,11):
            if n-w<0 or n+w>=5993: continue
            a,b=C[n-w],C[n+w]; same=np.abs(a-b).max(-1)<25; odd=np.minimum(np.abs(C[n]-a),np.abs(C[n]-b)).max(-1)>70
            f=(same&odd).mean()
            if f>.04: out.append((n,w,round(float(f),3))); break
    print(len(out),out)
    bl=[(n,round(float((A[n].min(-1)>245).mean()),2)) for n in range(5993) if (A[n].max(-1)<6).mean()>.97]; print('negros',bl)
