"""Muñecos con ropa. Las poses se encadenan con arranque rápido, rebote y pequeñas demoras entre cabeza y manos."""
from math import sin,cos,pi,hypot,sqrt,radians,exp
import prim as s
# cadera x, flexión, inclinación, cabeza, mirada, palma próxima x,y, palma lejana x,y, ángulo de mano
P={
'reposo':(0,1,2,0,0,23,-93,-24,-78,65),'escucha':(4,4,7,6,4,32,-98,-24,-82,50),'duda':(-4,5,-5,-12,2,14,-168,-22,-121,-38),
'retrocede':(-10,10,-14,-5,6,40,-160,-61,-139,-15),'mira_abajo':(5,7,9,15,3,43,-106,-9,-78,53),'ofrece':(9,4,14,-7,4,106,-146,-23,-80,-12),
'alcanza':(12,8,20,-6,6,114,-150,60,-130,6),'recibe':(7,4,9,3,5,87,-145,57,-134,-10),'abraza':(-3,4,-4,13,0,26,-136,30,-126,-37),
'saluda':(0,2,-3,-6,4,63,-191,-32,-83,-74),'agita':(-2,1,-7,-8,4,40,-220,-32,-85,-110),'rechaza':(-7,3,-8,-10,5,60,-168,-34,-83,-74),
'señala':(6,2,8,-3,5,95,-163,-30,-111,-4),'tira':(-16,18,-22,4,5,52,-138,40,-124,10),'empuja':(14,8,22,-4,6,116,-156,104,-140,0),
'arriba':(0,-2,-4,-10,4,42,-232,-44,-228,-90),'abiertos':(0,2,-5,0,4,92,-178,-92,-178,-20),'cabeza':(0,6,-2,6,0,38,-204,-36,-204,-100),
'teclea':(3,4,10,17,4,50,-130,42,-122,-20),'agacha':(0,38,26,-10,5,58,-86,-24,-80,20),'cruza':(0,2,-6,-5,-3,30,-128,24,-120,-20),
'encoge':(0,-2,-3,-14,0,62,-150,-62,-150,-30),'golpe':(16,16,30,-14,5,84,-118,76,-112,30),'caeatras':(-20,16,-34,14,0,46,-196,-60,-176,-50),
'lanza':(10,4,20,-10,6,96,-206,-50,-120,-50),'carga':(-8,4,-12,-8,6,-40,-214,50,-150,-120),'corre':(6,6,18,-8,6,40,-120,-30,-110,10),
'zas':(-6,10,-10,-4,5,-30,-120,-60,-130,30),'triunfo':(0,-4,-8,-14,2,46,-228,-40,-104,-90),'colgada':(0,0,0,8,0,66,-150,-66,-150,40)}
ROPA={'sie':dict(top=('ff7a78','e2435a'),manga='f0606a',lejos='b93f50',pierna='f4f5fa',plejos='c9d2e2',pie='c92f47',pelo=None),
'er':dict(top=('4a6fd0','27408c'),manga='3f61bd',lejos='2a4388',pierna='39415c',plejos='272d43',pie='eceef5',pelo='23263a'),
'neu':dict(top=('ffc65a','dd8b2a'),manga='f0a93d',lejos='b9782a',pierna='4d6b66',plejos='334a47',pie='fff1dc',pelo='8a4f2c'),
'otro':dict(top=('6fc79a','2f8562'),manga='4fae80',lejos='2e7355',pierna='6a5a4c',plejos='4b3f36',pie='2f2a2a',pelo='c9ccd6')}
def back(q):
    if q<=0:return 0
    return 1-exp(-6.2*q)*cos(7.5*q) if q<1.6 else 1
def pose(keys,u,tr=.2):
    p=P[keys[0][1]]
    for k in keys[1:]:
        q=back((u-k[0])/tr)
        if q:p=tuple(a+(b-a)*q for a,b in zip(p,P[k[1]]))
    return p
def ik(a,b,l1,l2,lado):
    x,y=a;dx,dy=b[0]-x,b[1]-y;d=max(.0001,hypot(dx,dy));ux,uy=dx/d,dy/d
    g=min(l1+l2-.01,max(abs(l1-l2)+.01,d));p=(l1*l1-l2*l2+g*g)/(2*g);h=lado*sqrt(max(0,l1*l1-p*p))
    return (x+p*ux-h*uy,y+p*uy+h*ux),(x+ux*g,y+uy*g)
def miembro(a,m,b,w1,w2,c):
    # una sola forma continua: codo y rodilla redondeados
    k=.34;p1=(m[0]+(a[0]-m[0])*k,m[1]+(a[1]-m[1])*k);p2=(m[0]+(b[0]-m[0])*k,m[1]+(b[1]-m[1])*k)
    q=s.P().moveTo(*a).lineTo(*p1).quadTo(*m,*p2).lineTo(*b)
    s.path(q,s.ink,1,w1+4.4);s.path(q,c,1,w1)
    s.path(s.P().moveTo(a[0]-2,a[1]-3).lineTo(p1[0]-2,p1[1]-3),'ffffff',.16,3)
def mano(b,ang,c):
    s.start(*b,1,ang)
    s.oval(3,0,11.4,8.8,s.ink);s.line(0,-3,5,-9,s.ink,8.4)
    for j in (-1,0,1):s.line(6,j*4,14,j*4.6,s.ink,8)
    s.oval(3,0,9.2,6.8,c);s.line(0,-3,5,-9,c,4.6)
    for j in (-1,0,1):s.line(6,j*4,14,j*4.6,c,4.4)
    s.C.restore()
def pelo(who):
    c=ROPA[who]['pelo']
    if who=='sie':
        p=s.P().moveTo(-37,-4).cubicTo(-42,-44,38,-54,38,-10).cubicTo(30,-26,18,-28,6,-24).quadTo(-6,-32,-16,-20).quadTo(-28,-22,-37,-4).close()
        s.fill(p,s.grad(-42,0,'c9654a','8f3a30'),4)
    elif who=='er':
        p=s.P().moveTo(-38,0).cubicTo(-46,-40,-20,-52,2,-46).quadTo(20,-58,34,-42).quadTo(44,-28,38,-10).lineTo(30,-24).lineTo(20,-19).lineTo(10,-27).lineTo(-4,-20).lineTo(-16,-28).lineTo(-27,-14).close()
        s.fill(p,s.grad(-52,0,'454b6e',c),4)
    elif who=='neu':
        for w,k in ((3,s.ink),(0,c)):
            for x,y,r in ((-34,-14,9),(-29,-29,12),(-14,-39,13),(4,-42,13),(21,-36,12),(33,-22,9)):s.dot(x,y,r+w,k)
        for x,y in ((-25,-34),(-9,-45),(10,-47)):s.dot(x,y,3,'b9743f')
    else:
        p=s.P().moveTo(-42,-18).quadTo(0,-32,44,-18).lineTo(30,-24).quadTo(28,-56,0,-54).quadTo(-28,-56,-30,-24).close()
        s.fill(p,s.grad(-54,-18,'8a5f3e','5a3b27'),4);s.line(-28,-28,28,-28,'e8c069',5)
class F:pass
def fig(x,u,keys,t=0,lado=1,who='sie',dist=None,paso=30,y=0,s_=1,near=None,far=None,sit=None,feet=None,rot=0,air=0,tear=0,sombra=True,suelo=700,cara=None,lean=0,patada=None):
    """keys [(segundo, pose, cara)]. dist = recorrido en px (anda sin patinar). near/far fijan las manos en el mundo."""
    ch=x*.013
    dx,flex,ln,_,_,_,_,bx,by,_=pose(keys,u);_,_,_,hang,eye,*_=pose(keys,u+.05)
    ax,ay,_,_,ang=pose(keys,u-.035)[5:]
    face=cara or next(k for k in reversed(keys) if k[0]<=max(u,keys[0][0]))[2];ln+=lean
    ln+=3*sin(t*4.1+ch);dx+=3*sin(t*4.1+ch);flex+=2.6*abs(sin(t*4.1+ch));hang+=3.5*sin(t*5.3+ch);ay+=5*sin(t*6.7+ch);ax+=3.5*cos(t*5.9+ch);by+=5*sin(t*6.7+ch+1.4)
    ft=[[-15,-9,0],[15,-9,0]]
    if dist is not None:
        for j in (0,1):
            f=((dist/(4*paso))+j*.5)%1
            if f<.5:ft[j]=[paso-4*paso*f,-9,0]
            else:
                q=(f-.5)*2;ft[j]=[-paso+2*paso*s.e(q,0,1),-9-(.95*paso)*sin(pi*q),-34*sin(pi*q*1.3+.4)]
        w=sin(2*pi*dist/(4*paso));flex+=5*abs(w)-3
        if near is None and keys[-1][1]=='corre':ax,ay=26+46*w,-120-16*w;ang=-20
        if far is None and keys[-1][1]=='corre':bx,by=10-46*w,-118+16*w
    if air:
        k=sin(t*15)*air
        ft=[[-18-9*k,-24-6*k,24],[20+9*k,-32+6*k,-12]]
    if patada is not None:ft[1]=[s.blend(15,88,patada),s.blend(-9,-92,patada),-40*patada]
    if feet:ft=feet
    pel=(dx,-94+flex)
    if sit is not None:
        pel=(dx,-sit)
        if not feet:ft=[[46+5*sin(t*6),-9-max(0,sit-62)*.8,0],[60-5*sin(t*6),-9-max(0,sit-62)*.8+5*sin(t*6),0]]
    if sombra:s.glow(x,suelo-2,84*s_*(1-min(.6,-y/300)),'01020a',.9*(1-min(.75,-y/240)),.1)
    c0=s.C;c0.save();c0.translate(x,suelo+y);c0.scale(lado*s_,s_)
    if rot:c0.translate(0,-105);c0.rotate(rot);c0.translate(0,105)
    M=c0.getTotalMatrix()
    def loc(p):
        return ((p[0]-x)/(lado*s_),(p[1]-suelo-y)/s_)
    r=radians(ln);br=1.3*sin(3.7*t+ch)
    sh=(dx+62*sin(r),pel[1]-62*cos(r)-br);hx=sh[0]+43*sin(r*.8);hy=sh[1]-43*cos(r*.8)
    R=ROPA[who]
    for j,(px,py,a) in enumerate(ft):
        A=(dx+(-6 if j==0 else 6),pel[1]);m,b=ik(A,(px,py),46,45,-1)
        miembro(A,m,b,16 if who=='sie' else 19,14,R['pierna' if j else 'plejos'])
        s.start(*b,1,a);s.fill(s.P().moveTo(-8,-5).quadTo(-11,1,-9,7).quadTo(1,10,19,7).quadTo(22,-2,8,-4).lineTo(6,-7).close(),R['pie'],4)
        s.line(-7,6,17,6,'ffffff',2.2,.5);s.C.restore()
    def brazo(a,b,cerca,an):
        m,b=ik(a,b,41,39,1);col=R['manga' if cerca else 'lejos']
        miembro(a,m,b,15 if who!='sie' else 13.5,13,col if who!='sie' else ('f4f5fa' if cerca else 'c9d2e2'))
        if who=='sie':
            q=(a[0]+(m[0]-a[0])*.45,a[1]+(m[1]-a[1])*.45);s.line(*a,*q,s.ink,20);s.line(*a,*q,col,16)
        else:
            d=max(.1,hypot(b[0]-m[0],b[1]-m[1]));q=(b[0]-(b[0]-m[0])/d*9,b[1]-(b[1]-m[1])/d*9);s.line(*q,*q,R['lejos'],16)
        mano(b,an,s.white if cerca else 'd5deee');return b
    fb=brazo((sh[0]-8,sh[1]+3),loc(far) if far else (bx,by),False,60 if far is None else -10)
    s.start(*pel,1,ln)
    T=s.P().moveTo(-14,3).quadTo(-10,-24,-18,-49).quadTo(-22,-69,0,-70).quadTo(21,-69,18,-51).quadTo(11,-25,15,2).quadTo(0,11,-14,3).close()
    s.fill(T,s.grad(-66,4,*R['top']),4.4)
    s.C.save();s.C.clipPath(T,doAntiAlias=True);s.path(s.P().moveTo(-24,-72).quadTo(-6,-40,-12,8).lineTo(-30,8).close(),'0a0d28',.2);s.path(s.P().moveTo(13,-60).quadTo(7,-30,10,-4),'ffffff',.32,3.4);s.C.restore()
    if who=='sie':
        v=9*sin(t*7+ch)
        s.fill(s.P().moveTo(-13,-23).quadTo(-24,-6,-32-v*.4,15).quadTo(-14,22,0,17).quadTo(16,22,31-v*.4,14).quadTo(22,-8,13,-23).close(),s.grad(-24,16,'ff6d72','c9314c'),4)
        s.line(-12,-23,12,-23,'ffe0b8',4)
    elif who=='er':s.path(s.P().moveTo(-17,-60).quadTo(0,-48,17,-60).quadTo(12,-70,0,-70).quadTo(-14,-70,-17,-60).close(),'233a86');s.line(4,-56,5,-44,'e9edff',2);s.line(-3,-56,-4,-46,'e9edff',2);s.path(s.P().moveTo(-9,-16).quadTo(2,-12,12,-16),'1b2c63',1,2.4)
    elif who=='neu':
        for k in (-44,-34,-24):s.line(-13,k,14,k,'fff0cf',3,.75)
    s.C.restore()
    s.head(hx,hy,1,t+ch,who=='sie',1,hang+ln*.6+br,face,eye=eye,tear=tear)
    s.start(hx,hy,1,hang+ln*.6+br);pelo(who);s.C.restore()
    if who=='neu':
        s.line(sh[0]-11,sh[1]-2,sh[0]+12,sh[1]-2,s.red,9);s.path(s.P().moveTo(sh[0]-10,sh[1]-2).quadTo(sh[0]-32,sh[1]-8,sh[0]-54,sh[1]+10*sin(8*t)),s.red,1,9)
    nb=brazo((sh[0]+8,sh[1]+2),loc(near) if near else (ax,ay),True,ang)
    def mundo(p):
        p=list(p)
        if rot:
            a=radians(rot);X,Y=p[0],p[1]+105;p=[X*cos(a)-Y*sin(a),X*sin(a)+Y*cos(a)-105]
        return (x+lado*s_*p[0],suelo+y+s_*p[1])
    c0.restore()
    o=F();o.near=mundo(nb);o.far=mundo(fb);o.head=mundo((hx,hy));o.pel=mundo(pel);return o
