from pathlib import Path
FONT_DIR=Path(__file__).resolve().parents[1]/'fuentes'
import skia as sk, numpy as np,sys,random,math,subprocess
from math import sin,cos,pi,exp,sqrt,atan2,hypot
from scipy.interpolate import PchipInterpolator
from functools import lru_cache
R=2 if 'small' not in sys.argv else 1
W,H=540*R,960*R
def clamp(x):return min(1,max(0,x))
def e(t,a,b):
 u=clamp((t-a)/(b-a));return u*u*(3-2*u)
def bump(t,c,w):return exp(-((t-c)/w)**2)
def pop(t):
 return 0 if t<=0 else 1-exp(-t*13)*cos(t*18)
@lru_cache(None)
def kf(k):return PchipInterpolator(*np.asarray(k).T)
def K(t,*k):return float(kf(k)(min(k[-1][0],max(k[0][0],t))))
def blend(a,b,k):return a+(b-a)*k
def color(c,a=1):return (int(clamp(a)*255)<<24)|int(c,16)
def paint(c,a=1,w=0):
 p=sk.Paint(AntiAlias=True)
 if isinstance(c,str):p.setColor(color(c,a))
 else:p.setShader(c);p.setAlphaf(clamp(a))
 if w:p.setStyle(sk.Paint.kStroke_Style);p.setStrokeWidth(w);p.setStrokeCap(sk.Paint.kRound_Cap);p.setStrokeJoin(sk.Paint.kRound_Join)
 return p
def grad(y1,y2,*c):return sk.GradientShader.MakeLinear([(0,y1),(0,y2)],[color(i) if type(i)==str else color(*i) for i in c])
def oval(x,y,rx,ry,c,a=1,w=0):
 if rx>0 and ry>0:C.drawOval(sk.Rect.MakeXYWH(x-rx,y-ry,2*rx,2*ry),paint(c,a,w))
def rect(x,y,w,h,c,a=1,r=0):
 C.drawRoundRect(sk.Rect.MakeXYWH(x,y,w,h),r,r,paint(c,a))
def path(p,c,a=1,w=0):C.drawPath(p,paint(c,a,w))
def line(x,y,X,Y,c,w=1,a=1):C.drawLine(x,y,X,Y,paint(c,a,w))
def glow(x,y,r,c,a=1,sy=1):
 if r<0.2 or a<=0:return
 C.save();C.translate(x,y);C.scale(1,sy)
 g=sk.GradientShader.MakeRadial((0,0),r,[color(c,i*a) for i in (1,.62,.22,.055,0)],[0,.2,.48,.75,1])
 oval(0,0,r,r,g);C.restore()
def start(x,y,s=1,rot=0,v=None):
 C.save();C.translate(float(x),float(y));C.rotate(float(rot));C.scale(float(s),float(s if v==None else v))
def star(x,y,r,c='fff4d8',a=1,rot=0):
 start(x,y,r,rot)
 path(sk.Path().moveTo(0,-1).quadTo(.1,-.1,.72,0).quadTo(.1,.1,0,1).quadTo(-.1,.1,-.72,0).quadTo(-.1,-.1,0,-1),c,a)
 C.restore()
ink='090d1d';white='fffcfa';red='ff3059';pink='ff669b'
def drawheart(x,y,r,col=red,ang=0,ratio=1,wing=0,t=0,shine=True):
 if r<.2:return
 start(x,y,r/30,ang,r*ratio/30)
 if wing:
  for d in (-1,1):
   start(d*23,-3,d*wing,-d*(22+30*sin(t*24)),wing)
   p=sk.Path().moveTo(-1,-5).quadTo(11,-4,28,-13).cubicTo(35,-16,32,-5,21,0).quadTo(31,4,15,9).quadTo(20,16,0,13).close()
   path(p,'5a3862',1,2.6);path(p,grad(-10,16,'ffffff','ffdae8'))
   C.restore()
 glow(0,0,78,col,.52)
 p=sk.Path().moveTo(0,27).cubicTo(-10,20,-31,6,-30,-10).cubicTo(-29,-27,-10,-32,0,-18).cubicTo(11,-32,30,-26,30,-10).cubicTo(31,5,11,21,0,27).close()
 path(p,grad(-25,25,'ff6276' if col==red else 'ffafd4',col,'e91248' if col==red else 'fd3983'))
 path(p,grad(-25,27,'ffb8a8',col),1,1.2)
 if shine:
  path(sk.Path().moveTo(-22,-9).quadTo(-21,-16,-14,-17),'fff6e8',.92,3.6)
  oval(-21,-3,1.4,1.4,white,.75)
 C.restore()
P=sk.Path
font=sk.Typeface.MakeFromFile(str(FONT_DIR/'OpenSans-ExtraBold.ttf'))
cream='fff4d9'; gold='ffb554'; blue='68e5eb'; red='ff3456'
def txt(x,y,st,sz,col=white,a=1,outline=0):
 f=sk.Font(font,sz);f.setSubpixel(True)
 x-=f.measureText(st)/2
 if outline:C.drawString(st,x,y+1,f,paint('0a0d20',a*.91,outline))
 C.drawString(st,x,y,f,paint(col,a))
def fill(p,col,w=3):path(p,ink,1,w);path(p,col)
def box(x,y,w,h,col,r=7,b=3):
 rect(x-b,y-b,w+b*2,h+b*2,ink,1,r+b);rect(x,y,w,h,col,1,r)
def dot(x,y,r,c,a=1):oval(x,y,r,r,c,a)
def seg(x,y,X,Y,w,c=white):
 line(x,y,X,Y,ink,w+5);line(x,y,X,Y,c,w)
def arm(x,y,m,n,X,Y,w=20,c=white):
 p=P().moveTo(x,y).quadTo(m,n,X,Y)
 path(p,ink,1,w+5);path(p,c,1,w)
ink='050608';red='ff2845';white='f8f8fa';gray='a7abb4'
plain=sk.Typeface.MakeFromFile(str(FONT_DIR/'OpenSans-Semibold.ttf'))
def label(x,y,st,sz,col=white,a=1):
 f=sk.Font(plain,sz);f.setSubpixel(True)
 C.drawString(st,x-f.measureText(st)/2,y,f,paint(col,a))
def panel(x,y,w,h,c='161a21',bd='373940',r=14):
 rect(x-1,y-1,w+2,h+2,bd,1,r+1);rect(x,y,w,h,c,1,r)
def pulse(x,y,u,r):
 for k in (0,.42):
  q=clamp((u-k)/.9)
  if 0<q<1:oval(x,y,r*(.6+q),r*(.6+q),red,(1-q)**2*.86,2)
def hearts(x,y,u):
 for j in range(3):
  q=clamp((u-.26*j)/1.21)
  if 0<q<1:drawheart(x+24*sin(j*5+q*3),y-q*104,(9-j)*sin(pi*q)**.6,red,16*sin(j+q*3),shine=False)
def phone(x,y,rot=0,s=1,on=1):
 start(x,y,s,rot)
 glow(0,0,59,'538df8',.54*on)
 panel(-13,-24,26,47,'090b14','747989',4)
 rect(-11,-21,22,40,grad(-21,20,'9ac5ff','3c60af'),on,3);line(-4,-20,4,-20,ink,1.7)
 C.restore()
def lightbeam(x,y,r,h,c,alpha):
 p=P().moveTo(x-r*.16,y).lineTo(x+r*.16,y).lineTo(x+r,y+h).lineTo(x-r,y+h).close()
 a=paint(grad(y,y+h,(c,alpha),(c,alpha*.46),(c,.005)))
 a.setMaskFilter(sk.MaskFilter.MakeBlur(sk.BlurStyle.kNormal_BlurStyle,22))
 C.drawPath(p,a)
def window(x,y,s,morn=False):
 start(x,y,s)
 rect(-71,-97,142,194,grad(-96,96,*(['6f5360','eebe83'] if morn else ['090f1f','15223e'])))
 if morn:glow(21,-36,84,'ffcf71',.87);dot(21,-36,19,'fff5c8')
 else:glow(28,-48,36,'b6ceff',.24);dot(28,-48,10,'e7ecf7')
 for j in range(8):
  yy=38+22*sin(j*24)
  rect(-71+j*18,yy,18,97-yy,'0b1020' if not morn else '574550')
  for k in range(6):
   if sin(k*8+j*34)>.19 and yy+10+k*11<94:rect(-66+j*18,yy+5+k*11,3,5,'ffd284',.65)
 line(0,-98,0,98,ink,6);line(-73,-8,73,-8,ink,6);rect(-81,97,162,7,'252731')
 C.restore()
# All action is drawn in world coordinates, with the feet on y=700.
def lerp(a,b,q):return tuple(blend(x,y,q) for x,y in zip(a,b))
def V(t,*k):
 return tuple(K(t,*[(row[0],row[j]) for row in k]) for j in range(1,len(k[0])))
def sparks(x,y,u,r=60,col=cream):
 if not 0<u<.61:return
 q=u/.61
 for j in range(7):
  a=j*2*pi/7+.17
  d=r*(.6+.85*q)
  line(x+d*cos(a),y+d*sin(a),x+(d+9)*cos(a),y+(d+9)*sin(a),col,2.5*(1-q),1-q)
def splash(x,y,u,r=1):
 if not 0<u<.72:return
 q=u/.72
 oval(x,y,72*q*r,10*q*r,'c8e7ff',.87*(1-q),1.8)
 for j in range(12):
  a=(j%2*2-1)
  xx=x+a*r*(10+q*(33+39*sin(7*j)**2))
  yy=y-r*4*q*(1-q)*(10+23*sin(87*j)**2)
  oval(xx,yy,2.5*r*(1-q),4.7*r*(1-q),'d0eaff')
def head(x,y,s,t,g,f,a,m,eye=0,tear=0,dad=False,back=0):
 start(x,y,s,a)
 if g and back<.84:
  start(-32*f,-23,f, f*(23+13*sin(t*7)-a*.39),1)
  p=P().moveTo(2,1).cubicTo(-36,-3,-5,48,-27,65).cubicTo(13,63,20,23,10,3)
  fill(p,grad(0,64,'b5533c','7d2f2a'),4)
  C.restore()
 if not g and back<.5:
  dot(-37*f,4,9.5,ink);dot(-37*f,4,7.2,'e3e9f6');dot(-37*f,4,3.6,'b9c5dd')
 dot(0,0,40,ink);dot(0,0,37.6,grad(-10,40,'ffffff','eff3fc','cdd8eb'))
 C.save();C.clipPath(P().addCircle(0,0,37.6),doAntiAlias=True);dot(-20*f,14,40,'8fa3cf',.20);dot(10*f,-6,41,white,.55);C.restore()
 if g and back<.84:
  dot(-30*f,-23,8,red)
  start(-32*f,-26,f,10*sin(t*9),1)
  path(P().moveTo(0,0).quadTo(-28,-22,-17,5).lineTo(1,-2).quadTo(12,-25,0,-17).close(),red)
  C.restore()
 if back>.85:
  fill(P().moveTo(-7,-6).quadTo(-21,33,-9,63).quadTo(19,39,6,-5),grad(-6,60,white,'a7b7cd'),3);dot(0,-8,9,red)
  C.restore();return
 v=1-back
 start((9*f+eye)*v+30*back*f,0,v,0,1)
 blink=bump((t+.39*g)%1.87,1.02,.057)
 for d in [-1,1]:
  ex=12*d;ey=-3
  if m in ('love','laugh','shy'):oval(ex+3*d,9,6.3,3.5,'ff6476',.7)
  if m in ('love','laugh','cry','close') or blink>.76:
   path(P().moveTo(ex-6,ey).quadTo(ex,ey+(8 if m in ('cry','close') else -8),ex+6,ey),ink,1,3.2)
  else:
   big=m in ('shock','wow','sad');rx=7 if big else 5.7;ry=(9.4 if big else 7.8)*(1-blink)*(.72 if m in ('smug','firm') else 1)
   oval(ex,ey,rx,ry,ink);oval(ex+.6,ey+ry*.42,rx*.62,ry*.4,'5a3a4c' if g else '34508f')
   dot(ex+2,ey-ry*.36,rx*.36,white);dot(ex-1.8,ey+ry*.36,rx*.18,white)
   if g:
    line(ex+4*d,ey-ry*.6,ex+9*d,ey-ry*.95,ink,2.2);line(ex+5*d,ey-ry*.2,ex+10*d,ey-ry*.35,ink,1.8)
  if g and m not in ('love','laugh','shy'):oval(ex+4*d,9,5.6,3,'ff7f8c',.38)
  brow= -17-(5 if m in ('shock','wow') else 0)
  sl=5 if m in ('sad','cry','shy') else -6 if m in ('smug','firm') else 1
  path(P().moveTo(ex-5*d,brow-sl/2).quadTo(ex,brow-3,ex+5*d,brow+sl/2),ink,1,2.5)
  if dad:oval(ex,ey,10,10,'524148',1,1.9)
 if dad:line(-2,-4,2,-4,ink,2)
 if m in ('shock','wow'):oval(0,11,4,5,ink)
 elif m in ('laugh','talk'):
  ry=9 if m=='laugh' else 3+5*abs(sin(t*14))
  path(P().moveTo(-8,9).quadTo(0,12,8,9).cubicTo(6,10+ry*1.25,-6,10+ry*1.25,-8,9),ink)
  oval(0,10+ry*.74,4.4,ry*.26,'fe6b80')
  if ry>5:rect(-5.5,10.4,11,2.8,white,1,1.2)
 else:path(P().moveTo(-7,12).quadTo(0,5 if m in ('sad','cry') else 12 if m in ('think','firm') else 21,7,12),ink,1,3)
 if dad:
  for d in (-1,1):path(P().moveTo(0,8).quadTo(7*d,5,12*d,10),ink,1,3)
 if tear>0:
  yy=3+24*tear
  oval(-12,yy,2.9,4.4,'57b7ff',.93);dot(-13,yy-1,1,white)
  line(-12,3,-12,yy,'89ccff',1.8,.75)
 C.restore();C.restore()
def limb(A,B,d,w,bend,sz,c=white,leg=False):
 x,y=A;X,Y=B;dist=max(.1,hypot(X-x,Y-y))
 h=min(bend*sz,sqrt(max(0,(sz*(45 if leg else 39))**2-(dist*.49)**2)))
 dx=(Y-y)/dist;dy=(x-X)/dist
 if (leg and dx<0) or (not leg and dy*d<0):dx=-dx;dy=-dy
 mid=((x+X)/2+d*h*dx,(y+Y)/2+d*h*dy)
 p=P().moveTo(x,y).lineTo(*mid).lineTo(X,Y)
 path(p,ink,1,w+4.7*sz);path(p,c,1,w)
def actor(x,t,g=0,face='smile',lean=0,crouch=0,ang=0,near=None,far=None,feet=None,s=1,y=700,f=None,sit=False,dad=False,kid=False,back=0,tear=0,eye=0,scarf=False):
 f=f if f!=None else (1 if g else -1)
 dx=sin(math.radians(lean));dy=cos(math.radians(lean))
 hip=(x,y+s*(-94+crouch))
 sh=(x+s*dx*63,hip[1]-s*(63*dy+1.6*sin(t*3.44)))
 hx=sh[0]+s*dx*44;hy=sh[1]-s*dy*44
 if feet==None:feet=[(x+s*i*18,y-s*10) for i in (-1,1)]
 for j,d in enumerate([-1,1]):
  X,Y=feet[j]
  if sit:
   X=x+f*(45+13*d)*s
   p=P().moveTo(x,hip[1]).lineTo(X,hip[1]+3*d).lineTo(X+f*d*7,Y)
   path(p,ink,1,21*s);path(p,'dbe2ef' if j==0 else white,1,16*s)
  else:
   limb((x+d*4*s,hip[1]),(X,Y),f,17*s,28,s,white,True)
   if kid:seg(X,Y-13*s,X,Y,17*s,red)
   line(X,Y,X+f*7*s,Y,ink,21*s);line(X,Y,X+f*7*s,Y,red if kid else white,16.5*s)
 def hand(pt,d,front):
  ax,ay=sh
  if pt==None:pt=(ax+d*29*s,ay+57*s)
  limb((ax+d*9*s,ay+2*s),pt,d,14*s,21,s,white if front else 'e0e4ee')
  dot(*pt,7*s,white if front else 'e0e4ee')
 hand(far,-f,False)
 line(*hip,*sh,ink,31*s);line(*hip,*sh,white,26*s)
 if g:
  start(*hip,s,lean*.51+7*sin(t*6))
  fill(P().moveTo(-12,-24).lineTo(-29,13).quadTo(0,19,29,13).lineTo(12,-24).close(),grad(-24,14,'ffffff','dce3f3'),4)
  C.restore()
 hand(near,f,True)
 if scarf:
  start(*sh,-f*s,lean,s)
  path(P().moveTo(13,-4).quadTo(29,-5,46,11+6*sin(t*6)).lineTo(40,19+7*sin(t*6)).quadTo(27,9,9,5),red)
  line(-15,-3,15,-3,red,9);C.restore()
 head(hx,hy,s,t,g,f,ang+lean*.7+1.65*sin(4*t),face,eye,tear,dad,back)
 return hx,hy
def walkfeet(x,u):
 out=[]
 for j in [0,1]:
  f=(u*1.55+j*.5)%1
  a=1-4*f if f<.5 else -1+2*e(f,.5,1)
  out.append((x+31*a,690-24*max(0,-sin(f*2*pi))))
 return out
def feetpair(x,b=0,y=690):return [(x-22,y+b),(x+18,y)]
sm=sk.SamplingOptions(sk.FilterMode.kLinear)
def lamp(x,h,w):
 line(x,0,x,h,'424148',2)
 path(P().moveTo(x-41,h).lineTo(x-15,h-19).lineTo(x+15,h-19).lineTo(x+41,h).close(),grad(h-19,h,'191924','615647'))
 glow(x,h,102,'ffcb87',.61)
 oval(x,h,36,4,'fff7d7')
 lightbeam(x,h,w,706-h,'ffc475',.31)
 glow(x,686,w*1.13,'ffc389',.2,.19)
def platform():
 for j in range(-3,6):
  x=j*182
  rect(x,155,19,500,'11151f');rect(x+3,156,2,477,'20232f')
  for l in range(3):
   line(x+20,477+54*l,x+180,477+54*l,'131a26',3)
 for h in [194,255,269]:line(-200,h,800,h,'262c36',4)
 for xx in range(-240,830,34):line(xx,194,xx,255,'252731',2)
 rect(-240,258,1100,24,grad(258,282,'282e3a','10111a'))
 for x in [61,633]:
  panel(x-94,294,188,42,'0d111a','414658',5)
  rect(x-86,300,29,29,'b97738',1,4);txt(x-71,322,'2',21,ink)
  txt(x+16,322,'GLEIS',21,'babcc6')
 for x in (267,-225,756):
  rect(x-42,278,84,10,'2f2f36',1,5)
  glow(x,289,104,'ffbe73',.44)
  oval(x,288,33,3.5,'ffeac7')
 rect(-240,649,1090,70,grad(649,719,'222332','0b0c18'))
 line(-240,667,830,667,'efb973',4,.51)
 for j in range(-10,28):
  x=27*j;line(x,676,x+13,676,'cda269',3,.43)
def carriage():
 rect(-276,362,552,293,grad(362,655,'475063','202535','191d2a','222636'),1,8)
 for y,c,w in [(368,'131a26',8),(377,'67626a',2),(393,'181e2a',6),(576,'48465a',3),(583,'121522',6),(595,'bb3c46',6),(640,'080d18',13)]:
  line(-276,y,276,y,c,w)
 for d in [-1,1]:
  x=218*d
  panel(x-49,397,98,231,'181b26','30394a',5)
  line(x,398,x,628,'080c14',3)
  for a in [-23,23]:rect(x+a-17,417,34,126,grad(417,543,'745b44','ad8154','634f43'),.65,6)
  glow(x,387,25,red,.5);dot(x,387,4,red)
 panel(-143,409,286,149,'181b24','495164',16)
 rect(-137,415,274,137,grad(415,552,'70513a','bf9365','73513b'),.92,11)
 for v in [-115,-55,85]:
  line(v,415,v,453,'39251b',2,.55);oval(v,465,8,12,'39251b',.52,3)
 line(-125,421,125,421,cream,3,.54)
 for x in [-123,118]:
  path(P().moveTo(x-8,416).lineTo(x+16,416).lineTo(x-22,551).lineTo(x-40,551).close(),cream,.06)
@lru_cache(6)
def cached(mode):
 global C
 old=C;sf=sk.Surface(1020*R,H);C=sf.getCanvas();C.scale(R,R);C.translate(240,0)
 if mode=='train':C.clear(0);carriage()
 elif mode=='spots':
  C.clear(0)
  for x in [267, -225,756]:
   lightbeam(x,289,195,439,'ffc381',.39);glow(x,441,201,'ffc887',.12)
   glow(x,696,257,'ffc581',.48,.085)
 else:
  C.clear(color('05070e'));glow(267,464,476,'313b58',.44)
  if mode=='platform':platform()
  else:
   rect(-240,647,1020,18,'121523');rect(-240,665,1020,330,grad(665,902,'171a29','060912'))
   if mode=='chess':
    window(511,407,1.27);lamp(254,270,200)
    rect(10,548,192,108,'232634',1,21)
    rect(-11,591,205,80,'191b27',1,18)
   else:
    window(108,347,1.35)
    glow(256,472,340,'456adb',.18)
    panel(383,579,133,84,'232432','282838',6)
    line(447,492,447,574,'6c5d51',6)
    oval(447,575,30,4,'9b805e')
    path(P().moveTo(405,508).lineTo(420,460).lineTo(473,460).lineTo(488,508).close(),grad(460,508,'6e503b','ffdc9d'))
    glow(447,511,151,'ffbd67',.39);lightbeam(447,511,114,157,'f9ba75',.27)
    rect(-110,408,136,255,'272b39',1,17)
    rect(-110,606,388,57,'242733',1,5)
    rect(-110,593,400,32,grad(593,625,'4e5775','303750'),1,14)
    rect(2,564,105,30,'5b6482',1,14)
    rect(-110,583,266,56,grad(583,639,'3f455e','202332'),1,12)
    glow(274,697,282,'6082ff',.24,.135)
 C=old;return sf.makeImageSnapshot()
def layer(mode,x=0,y=0,alpha=1):
 C.drawImageRect(cached(mode),sk.Rect.MakeXYWH(-240+x,y,1020,960),sm,sk.Paint(Alphaf=alpha))
def station(i,u):
 layer('platform')
 x=287
 if i==0:x+=270*(1-u/2)**3
 if i==4:x-=310*u*u
 if i==14:x=349+545*clamp((u-.64)/1.36)**2
 for k in range(-3,4):
  xx=x-552*k
  if xx>839 or xx<-300:continue
  layer('train',xx,0,1 if i==14 else .66)
  if i==14 and k==0:
   C.save();C.clipRect(sk.Rect.MakeXYWH(xx-135,415,270,136))
   a=sin(11*u)
   actor(xx-59,u,1,'laugh',7*sin(4*u),ang=-7,near=(xx-11,521),far=(xx-109+10*a,444-10*a),s=.76,y=607,f=-1)
   actor(xx+58,u,0,'smile',-9,ang=-3,near=(xx-10,522),s=.8,y=608,scarf=True)
   drawheart(xx-3,471-23*u,12*pop(u-.1))
   rect(xx-137,415,274,137,'ffd6a5',.09)
   C.restore();glow(xx,470,170,'ffca71',.13)
 layer('spots',0,0,.68 if i==14 else 1)
def cord(A,B,t,sag=20,w=1):
 x,y=A;X,Y=B;d=X-x
 p=P().moveTo(x,y).cubicTo(x+d*.31,y*.69+Y*.31+sag+3*sin(t*7),x+d*.72,y*.28+Y*.72+sag-4*sin(t*7),X,Y)
 for W,a,c in [(21,.07,red),(12,.15,red),(6,.5,red),(3.4,1,red),(1.25,1,'ffc3bc')]:path(p,c,a,W*w)
 for a,b in (A,B):
  glow(a,b,34,red,.64);dot(a,b,4,'ffe1c0')
def signal(x,y,st,pointer,u,sz=20):
 if u<=0:return
 start(x,y,pop(u),-2*exp(-u*3))
 w=sk.Font(font,sz).measureText(st)/2+17
 p=P().moveTo(pointer-10,17).lineTo(pointer,40).lineTo(pointer+11,17)
 path(p,ink,1,5);box(-w,-26,w*2,53,white,19,2.5);path(p,white)
 txt(0,8,st,sz,'111420');C.restore()
def card(x,y,u,who,words,size=1):
 if u<=0:return
 start(x,y,pop(u)*size)
 glow(0,0,227,'508cff',.33,.52)
 panel(-148,-56,296,112,grad(-56,56,'262e42','11131f'),'4a546d',17)
 dot(-116,-28,16,'57627d');dot(-116,-33,5,white);oval(-116,-21,9,4,white)
 dot(-104,-40,4.7,red)
 txt(-68,-22,who,17);label(94,-22,'02:13',15,'bac1d6')
 rect(-131,-2,262,45,'363f58',1,14)
 txt(0,28,words,21)
 C.restore()
def queen(x,y,s=1,angle=0):
 start(x,y,s,angle)
 glow(0,-35,63,'ffd279',.35)
 fill(P().moveTo(-19,-2).quadTo(-20,-8,-13,-13).quadTo(-5,-23,-9,-40).lineTo(-16,-55).lineTo(-6,-50).lineTo(0,-63).lineTo(6,-50).lineTo(16,-55).lineTo(9,-40).quadTo(5,-23,13,-13).quadTo(20,-8,19,-2).close(),grad(-60,0,'ffb343','fff3cb','e08427'),2.7)
 line(-10,-39,10,-39,ink,6);line(-10,-39,10,-39,'ffd575',4)
 dot(0,-64,4,red);glow(0,-65,25,red,.61);C.restore()
def crown(x,y,s):
 if s<=0:return
 start(x,y,s)
 p=P().moveTo(-32,0).lineTo(-42,-35).lineTo(-18,-20).lineTo(0,-47).lineTo(18,-20).lineTo(42,-35).lineTo(32,0).close()
 for w,a in [(17,.1),(9,.28),(4,1),(1.7,1)]:path(p,red if w>2 else 'ffc8c0',a,w)
 glow(0,-17,98,red,.25);C.restore()
def particle(x,y,u,col=red):
 if 0<u<1:
  for j in range(22):
   a=j*2.4;r=(26+97*(j%7)/6)*u**.68
   xx=x+cos(a)*r;yy=y+sin(a)*r+59*u*u
   glow(xx,yy,15,col,(1-u)*.64);star(xx,yy,(1-u)*7,'ffd9a0' if col!=red else 'ff896a',1-u,85*u)
