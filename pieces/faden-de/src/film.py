"""film.py stills t1 t2.. | hoja frac | movie desde hasta ("small" = 540x960)"""
import sys,json,bisect
from math import sin,cos,exp
from pathlib import Path
import prim as s
import planos as p
from mundo import pon
R=Path(__file__).resolve().parents[1];W=json.loads((R/'audio/palabras.json').read_text())['w'];T=[x['t'] for x in p.L]
FIN=p.FIN
# subtítulos: grupos de 1 a 3 palabras, la que suena en color
def grupos():
    g=[];c=[]
    for w in W:
        c.append(w);n=sum(len(x[0])+1 for x in c)
        if w[0][-1] in '.?!:,' or n>13 or len(c)==3:g.append(c);c=[]
    if c:g.append(c)
    return g
G=grupos();GT=[g[0][1] for g in G]
def subt(t):
    i=bisect.bisect_right(GT,t+.04)-1
    if i<0:return
    g=G[i];fin=G[i+1][0][1] if i+1<len(G) else FIN
    if t>min(fin,g[-1][2]+.55):return
    u=t+.04-g[0][1];ws=[w[0] for w in g];f=s.sk.Font(s.font,40);sz=min(40,40*430/max(1,f.measureText(' '.join(ws))));f=s.sk.Font(s.font,sz);f.setSubpixel(True)
    tot=f.measureText(' '.join(ws));k=.9+.1*s.pop(u*1.3);s.start(270,748,k);x=-tot/2;act=max(j for j,w in enumerate(g) if w[1]<=t+.04)
    for wd in (12,):s.C.drawString(' '.join(ws),x,3,f,s.paint('05070e',.95,wd))
    for j,w in enumerate(ws):
        s.C.drawString(w,x,0,f,s.paint('ffd23f' if j==act else 'ffffff'));x+=f.measureText(w+' ')
    s.C.restore()
def frame(t):
    t=min(t,FIN-.001);i=bisect.bisect_right(T,t+1e-6)-1;L=p.L[i];u=t-L['t'];d=(T[i+1] if i+1<len(T) else FIN)-L['t']
    sf=s.sk.Surface(s.W,s.H);C=s.C=sf.getCanvas();C.scale(s.R,s.R);C.clear(s.color('05070e'))
    cx,cy,z=s.V(min(1,u/d),*L['cam']);k=exp(-u*15);cx+=(70 if i%2 else -70)*k*(i>0);z*=1+.10*k
    for a,g,q in p.GOLPE.get(L['n'],()):
        if u>a:v=u-a;z*=1+g*(1-exp(-v*16)*cos(v*20));cy-=0;cx+=q*exp(-v*9)*sin(v*70)/z*1.4;cy+=q*exp(-v*9)*cos(v*61)/z*1.4
    cy+=44/max(1,z*.8)
    cx+=2.2*sin(t*1.9);cy+=1.8*cos(t*2.3)
    C.save();C.translate(270,480);C.scale(z,z);C.translate(-cx,-cy);pon(L['bg']);L['f'](u,d,t);C.restore()
    if L['refl']:
        g=480+(700-cy)*z
        if g<955:
            sn=sf.makeImageSnapshot();C.save();C.translate(0,g);C.scale(1,-.8);C.translate(0,-g);C.clipRect(s.sk.Rect.MakeWH(540,g));C.drawImageRect(sn,s.sk.Rect.MakeWH(540,960),s.sm,s.sk.Paint(Alphaf=L['refl']));C.restore()
    s.rect(0,0,540,960,s.sk.GradientShader.MakeRadial((270,450),620,[s.color('05060f',a) for a in (0,0,.28,.6)],[0,.55,.82,1]))
    if i and u<.07:s.rect(0,0,540,960,'ffffff',.22*(1-u/.07))
    subt(t);return sf.makeImageSnapshot()
if __name__=='__main__':
    a=[x for x in sys.argv[1:] if x!='small']
    if a[0]=='stills':
        for x in a[1:]:frame(float(x)).save(f'/tmp/f{x}.png',s.sk.kPNG)
    if a[0]=='hoja':
        n0,n1=int(a[2]),int(a[3]);fr=[float(x) for x in a[1].split(',')];N=T+[FIN];im=[(j,f,frame(N[j]+f*(N[j+1]-N[j]))) for j in range(n0,min(n1,len(T))) for f in fr]
        c=6;w,h=270,480;S=s.sk.Surface(c*w,-(-len(im)//c)*h);q=S.getCanvas()
        for m,(j,f,g) in enumerate(im):
            r=s.sk.Rect.MakeXYWH(m%c*w,m//c*h,w,h);q.drawImageRect(g,r,s.sm);q.drawString(f'{j} {p.L[j]["n"]} {f}',r.left()+6,r.top()+18,s.sk.Font(s.font,14),s.sk.Paint(Color=0xffffff00))
        S.makeImageSnapshot().save(a[4],s.sk.kJPEG)
    if a[0]=='movie':
        fps=int(a[3])
        for j in range(int(a[1]),int(a[2])):sys.stdout.buffer.write(frame(j/fps).tobytes())
