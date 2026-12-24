"""Portada 1080x1920. Lo importante queda entre y=280 y y=1480 px (zona que TikTok no tapa)."""
import sys
from pathlib import Path
import prim as s
import planos as p
from mundo import *
from rig import fig
R=Path(__file__).resolve().parents[1]
F=s.sk.Typeface.MakeFromFile(str(R/'fuentes/PassionOne-Black.ttf'))
def tit(st,y,sz,c1,c2,rot=-3):
    f=s.sk.Font(F,sz);w=f.measureText(st)/2;start(270,y,1,rot)
    for d in range(9,0,-1):s.C.drawString(st,-w,d,f,s.paint('3a0a1c',1,13))
    s.C.drawString(st,-w,0,f,s.paint('0a0612',1,13));s.C.drawString(st,-w,0,f,s.paint(grad(-sz*.62,0,c1,c2)));s.C.restore()
sf=s.sk.Surface(s.W,s.H);C=s.C=sf.getCanvas();C.scale(s.R,s.R)
# fondo: armario desenfocado
b=s.sk.Surface(s.W,s.H);s.C=b.getCanvas();s.C.scale(s.R,s.R);s.C.translate(270,480);s.C.scale(1.5,1.5);s.C.translate(-270,-500);pon('armario')
for j,x in enumerate((112,150,392,430)):abrigo(x,*p.AB[j],h=180)
s.C=C;q=s.sk.Paint();q.setImageFilter(s.sk.ImageFilters.Blur(9,9,s.sk.TileMode.kClamp));C.save();C.scale(1/s.R,1/s.R);C.drawImage(b.makeImageSnapshot(),0,0,s.sm,q);C.restore()
glow(300,520,330,'ffb36b',.75)
# ella colgada, grande; él la sujeta del hilo
C.save();C.translate(366,560);C.scale(1.5,1.5);C.translate(-270,-530)
e_=fig(270,1,[(0,'colgada','sad')],.35,1,'sie',y=-26,air=.7,near=(338,560),far=(202,560),sombra=False,suelo=690)
a,c=e_.head[0],e_.head[1]+46
for d_ in (-1,1):line(a+d_*56,200,a+d_*56,c+18,s.ink,8);line(a+d_*56,200,a+d_*56,c+18,'ff9fb0',4)
line(a-56,c+18,a,c-2,s.ink,10);line(a+56,c+18,a,c-2,s.ink,10);line(a-56,c+18,a,c-2,'ffd58e',5.5);line(a+56,c+18,a,c-2,'ffd58e',5.5)
C.restore()
C.save();C.translate(186,632);C.scale(1.5,1.5);C.translate(-120,-600)
o=fig(98,1,[(0,'tira','smug')],.9,1,'er',near=(158,574),far=(146,590),lean=8,sombra=False,suelo=720);C.restore()
m=lambda P,k,X,Y,x,y:(X+k*(P[0]-x),Y+k*(P[1]-y))
s.cord(m(o.near,1.5,186,632,120,600),m(e_.pel,1.5,366,560,270,530),1.2,26,1.9)
rect(0,0,540,330,grad(0,330,('07030f',.88),('07030f',.55),('07030f',0)));rect(0,700,540,260,grad(700,960,('07030f',0),('07030f',.85)))
tit('ER WILL DICH NICHT',192,56,'ffffff','d9def0');tit('ABER ER LÄSST',254,69,'ffffff','d9def0');tit('NICHT LOS!',332,96,'ffe45c','ff8a1f')
sf.makeImageSnapshot().save(str(R/'portada.png'),s.sk.kPNG)
