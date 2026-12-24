"""Los planos. Cada función dibuja u segundos dentro del plano (d = duración, t = tiempo global)."""
from math import sin,cos,pi,exp,radians
import prim as s
from prim import P as Path,rect,line,dot,oval,glow,grad,path,fill,txt,start,box,e,K,V,blend,bump,pop,phone,drawheart,cord,sparks,particle,splash
from mundo import *
from rig import fig
L=[]
def plano(t,fondo,cam,refl=0):
    def g(f):L.append(dict(t=t,bg=fondo,cam=cam,f=f,refl=refl,n=f.__name__));return f
    return g
def tel(m,rot=0,on=1,k=1.05):phone(m[0],m[1]-13,rot,k,on)
def hoja(st,n,u,col='e2435a',X=270,Y=330):
    if u<=0:return
    start(X,Y,pop(u)*1.05,-4*exp(-u*4));box(-46,-40,92,86,'fffaf0',8,4);rect(-46,-40,92,26,col,1,6);txt(0,-20,st,16);txt(0,33,n,42,'22253a')
    for x in (-24,24):line(x,-48,x,-34,s.ink,6)
    s.C.restore()
# --- GANCHO
@plano(0,'calle',[(0,262,500,1.4),(.35,286,520,1.22),(1,286,515,1.32)],.2)
def empujon(u,d,t):
    x=268+118*e(u,.02,.62)
    a=fig(168+16*e(u,0,.2),u,[(0,'empuja','firm'),(.5,'rechaza','smug'),(.95,'cruza','smug')],t,1,'er')
    b=fig(x,u,[(0,'caeatras','shock'),(.62,'duda','sad')],t,-1,'sie',near=(x-62,520+14*sin(u*9)) if u<.6 else None)
    cord(a.far,b.far,t,46);impacto(262,540,u+.05,34);polvo(x+4,694,u,9,-1)
    q=e(u,.05,1);start(292-24*q,520-120*sin(pi*q*.85)+165*q*q,1,140*q);drawheart(0,0,17);s.C.restore()
@plano(1.25,'calle',[(0,280,520,1.2),(.34,272,520,1.13),(.52,240,515,1.2),(1,212,500,1.75)],.2)
def tiron(u,d,t):
    q=e(u,.78,1.18);x=300+130*u/.78 if u<.78 else 430-155*q;h=-95*sin(pi*q) if u<1.18 else 0
    y0=(128,560+8*sin(u*30)*(1-q))
    a=fig(134,u,[(0,'recibe','wow'),(.42,'alcanza','firm'),(.7,'tira','firm'),(1.3,'abraza','smug')],t,1,'er',feet=[[-34,-9,0],[24,-9,0]] if .6<u<1.3 else None)
    if u<.78:b=fig(x,u,[(0,'corre','firm'),(9,'corre','firm')],t,1,'sie',dist=x*1.0,paso=33)
    elif u<1.2:b=fig(x,u,[(.7,'caeatras','shock'),(9,'reposo','wow')],t,1,'sie',y=h,air=1,rot=-22*sin(pi*q))
    else:b=fig(x,u,[(1.18,'agacha','shock'),(1.42,'encoge','sad')],t,-1,'sie')
    cord(a.near,b.pel if u<1.2 else b.near,t,40*(1-e(u,.5,.8)) if u<1.2 else 24,1.25)
    polvo(275,694,u-1.16,8,1);impacto(*a.near,u-.74,26,'ff8a7a')
    if u<.78:lineas(t,1,.2)
@plano(3.42,'hilos',[(0,270,520,1.25),(.45,270,495,1.55),(1,270,455,2.35)])
def tesuena(u,d,t):
    for i,(x,y) in enumerate(((112,400),(430,380),(90,560),(452,545))):
        start(x,y+10*sin(t*3+i),1.25*pop(u-.05*i),(-12,10,8,-9)[i]+4*sin(t*4+i));phone(0,0,0,1.3);drawheart(0,-3,8*(1+.25*sin(t*9+i)),shine=False);s.C.restore()
    g=360*e(u,0,.55);l=cos(radians(g))
    b=fig(270,u,[(0,'arriba','shock'),(.5,'cabeza','cry'),(.86,'señala','talk')],t,1 if l>0 else -1,'sie')
    for k in range(4):
        y=548+k*13+4*sin(t*6+k);w=24+3*sin(t*8+k)
        path(Path().moveTo(270-w,y).quadTo(270,y+13,270+w,y-4),s.red,.9,3.4);path(Path().moveTo(270-w,y).quadTo(270,y+13,270+w,y-4),'ffc3bc',1,1)
    path(Path().moveTo(270+24,590).cubicTo(400,640,500,480+20*sin(t*5),790,520),s.red,.9,3.4)
# --- CAFÉ
def mesa(x,y=0):
    line(x,612,x,690,s.ink,14);line(x,612,x,690,'6b3f2e',8);oval(x,692,44,8,s.ink);oval(x,602,92,15,s.ink);oval(x,600,88,12,'d28a55');oval(x-10,597,60,6,'f0b27c',.7)
@plano(4.85,'cafe',[(0,270,520,1.25),(.4,272,515,1.35),(1,292,505,1.24)])
def golpemesa(u,d,t):
    q=max(0,u-.36);salto=26*abs(sin(q*14))*exp(-q*7) if u>.36 else 0
    b=fig(150+14*e(u,.1,.36),u,[(0,'arriba','firm'),(.24,'golpe','talk')],t,1,'sie')
    a=fig(410,u,[(0,'teclea','think'),(.38,'retrocede','shock')],t,-1,'er',sit=86);box(388,614,44,12,'8a4f3a',3,3);line(394,630,390,692,s.ink,6);line(426,630,430,692,s.ink,6)
    mesa(278);taza(300,577-salto,10*sin(q*20)*exp(-q*6));taza(246,577-salto*1.3,-12*sin(q*22)*exp(-q*6));impacto(238,590,u-.36,40)
    if u<.45:tel(a.near)
@plano(5.8,'cafe',[(0,200,470,2.0),(.45,280,480,1.35),(1,284,480,1.28)])
def quesomos(u,d,t):
    b=fig(164,u,[(0,'golpe','talk'),(.15,'ofrece','talk'),(.55,'abiertos','sad')],t,1,'sie')
    a=fig(400,u,[(0,'retrocede','shock'),(.5,'cabeza','shock'),(.8,'encoge','shock')],t,-1,'er',sit=86)
    box(378,614,44,12,'8a4f3a',3,3);mesa(284);taza(306,577);globo(262,372+3*sin(t*5),'Was sind wir?',-36,u-.08,24)
    for j in range(3):
        q=(u*1.6+j*.33)%1;oval(424+j*8,430+34*q,3,5,'8fd0ff',1-q)
@plano(6.95,'cafe',[(0,360,480,1.9),(.45,330,515,1.55),(1,372,560,2.1)])
def menu(u,d,t):
    q=e(u,.55,1.2);y=40*q
    b=fig(150,u,[(0,'abiertos','sad'),(.5,'alcanza','think'),(1,'cruza','firm')],t,1,'sie')
    a=fig(400,u,[(0,'recibe','shock'),(.7,'abraza','shy')],t,-1,'er',sit=86-34*q,near=(362,520+y-3*sin(t*22)),far=(428,524+y))
    box(378,628,44,12,'8a4f3a',3,3)
    start(392,502+y+3*sin(t*24),1,4*sin(t*20));k=pop(u);box(-44*k,-50,88*k,92,'b3303f',5,4);rect(-36*k,-42,72*k,76,'ffe9c8',1,3)
    if k>.8:
        txt(0,-18,'MENÜ',17,'b3303f')
        for j in range(4):line(-24,-4+j*10,24,-4+j*10,'c9966a',2.5)
    s.C.restore();mesa(284);taza(300,577)
@plano(8.4,'cafe',[(0,300,490,1.5),(.5,268,460,1.35),(1,272,460,1.28)])
def verwirrt(u,d,t):
    a=fig(336,u,[(0,'encoge','talk'),(.35,'cabeza','shock'),(.7,'encoge','talk'),(1.05,'cabeza','think'),(1.3,'encoge','shy')],t,1 if int(u/.36)%2 else -1,'er',y=-34-14*abs(sin(u*9)),suelo=688,sombra=False)
    box(300,652,72,14,'8a4f3a',4,3);line(308,668,304,696,s.ink,7);line(364,668,368,696,s.ink,7)
    b=fig(172,u,[(0,'cruza','firm'),(.45,'cabeza','close'),(.95,'cabeza','firm')],t,1,'sie')
    globo(318,322,'Ich bin verwirrt…',4,u-.06,20)
    for j in range(5):
        an=t*3.2+j*2*pi/5;x=336+92*cos(an);y=404+13*sin(an);start(x,y,(1+.25*sin(an))*pop(u-.1),14*sin(t*6+j));txt(0,10,'?',34,('ffd166','ff8fa8')[j%2],1,6);s.C.restore()
# --- ESPERA
@plano(9.92,'primavera',[(0,300,540,1.3),(.5,280,540,1.5),(1,270,525,1.7)])
def sienta(u,d,t):
    q=e(u,.32,.62)
    if u<.32:b=fig(150+110*u/.32,u,[(0,'corre','smile'),(9,'corre','smile')],t,1,'sie',dist=350*u,paso=32)
    else:b=fig(262,u,[(.3,'arriba','laugh'),(.62,'teclea','smile'),(1.05,'mira_abajo','think')],t,1,'sie',sit=62+90*sin(pi*q)*(q<1),sombra=False)
    if u>.6:tel(b.near)
    for j in range(16):
        y=(j*61+t*110)%560+140;dot((j*97+30*sin(t*2+j)+t*50)%640-40,y,4,'ffb3cf')
@plano(11.2,'primavera',[(0,262,520,1.9),(1,275,530,1.35)])
def woche(u,d,t):
    b=fig(262,u,[(0,'saluda','smile'),(.3,'teclea','think'),(.62,'cabeza','sad')],t,1 if u<.55 else -1,'sie',sit=62)
    if .2<u<.7:tel(b.near)
    hoja('WOCHE','1',u-.05,'5fb763')
    for j in range(26):dot((j*97+t*160+30*sin(j+t*3))%640-40,(j*61+t*170)%600+120,4.5,('ffb3cf','fff0f6')[j%2])
@plano(12.25,'lluvia',[(0,240,520,1.3),(.5,262,500,1.32),(1,262,500,1.38)])
def monat(u,d,t):
    q=e(u,.3,.5);x=250+50*e(u,.35,.95);k=sin(t*26)*3
    b=fig(x,u,[(0,'agacha','shock'),(.34,'tira','shock')],t,-1,'sie',near=(x-34+20*q,510-18*q+k),far=(x-20+20*q,535-18*q+k),lean=-6*q,feet=[[-26,-9,0],[34,-9,0]])
    paraguas(x-36+22*q,520-18*q+k,-24+70*q+k*2,q,'ffcf4d',1.05)
    gotas(t,110,.65,-.4);polvo(x,694,u-.4,8,-1,'a9c4e6');hoja('MONAT','1',u-.05,'3f6fb8',138,322)
@plano(13.3,'verano',[(0,300,500,1.45),(.5,265,530,1.4),(1,262,530,1.42)])
def sommer(u,d,t):
    for j in range(12):
        a=j*pi/6+t*.5;line(400+58*cos(a),250+58*sin(a),400+(84+8*sin(t*8+j))*cos(a),250+(84+8*sin(t*8+j))*sin(a),'fff2a0',7)
    q=e(u,.75,1.15)
    b=fig(262,u,[(0,'agita','cry'),(.4,'saluda','sad'),(.75,'colgada','close')],t,1,'sie',sit=62,lean=30*q,near=(320+14*sin(t*24),500) if u<.75 else None)
    if u<.75:start(320+14*sin(t*24),492,1,20*sin(t*24));fill(Path().moveTo(0,10).lineTo(-26,-26).quadTo(0,-46,26,-26).close(),'ff8fb0',3);s.C.restore()
    x,y=b.far;fill(Path().moveTo(x-9,y-6).lineTo(x+9,y-6).lineTo(x,y+24).close(),'e6b066',3);dot(x,y-13,13-5*q,s.ink);dot(x,y-13,11-5*q,'ffc2d6')
    for j in range(4):
        z=(u*1.5+j*.27)%1;oval(b.head[0]-26+j*18,b.head[1]-20+70*z,3,5,'8fd0ff',1-z);oval(x+4,y+10+90*z,3,5,'ffc2d6',1-z)
    hoja('SOMMER','92',u-.05,'f08a2c')
# --- SE VA / VUELVE
def tren(x):s.layer('train',x,0,1)
@plano(14.72,'estacion',[(0,200,520,1.45),(1,330,520,1.55)],.24)
def gehst(u,d,t):
    tren(270);x=130+235*u
    b=fig(x,u,[(0,'corre','firm'),(9,'corre','firm')],t,1,'sie',dist=235*u,paso=29,far=(x-44,618));maleta(x-46,690-4*abs(sin(u*22)),-14)
    lineas(t,1,.12);polvo(x-60,694,(u*2.4)%1*.6,5,-1)
    if .15<u:cord((x-10,590),(-260,560),t,30)
@plano(15.8,'estacion',[(0,270,500,1.25),(.3,295,520,1.3),(.6,300,520,1.22),(1,308,490,1.5)],.24)
def wiederda(u,d,t):
    tren(270-60*u);q=e(u,.02,.42);X=800-410*q
    if u<.42:a=fig(X,u,[(0,'arriba','laugh')],t,-1,'er',feet=[[-40,-9,0],[34,-9,-10]],lean=-16)
    else:a=fig(X,u,[(.4,'abiertos','laugh'),(.85,'agacha','love'),(1.1,'abiertos','talk')],t,-1,'er')
    x=190+38*e(u,0,.4)
    b=fig(x,u,[(0,'corre','firm'),(.26,'caeatras','shock'),(.95,'encoge','wow')],t,1,'sie',feet=[[-20,-9,0],[30,-9,-14]] if .2<u<.9 else None)
    v=e(u,.4,.75);maleta(x-52-26*v,690-70*sin(pi*v),-90*v);polvo(X-20,694,u-.18,10,-1);impacto(X-20,560,u-.42,56)
    if u>.55:globo(X-8,396,'Warte!',-4,u-.55,24)
    lineas(t,-1,.4*(1-q))
# --- TEATRO
@plano(17.3,'teatro',[(0,270,490,1.35),(.38,275,520,1.6),(.52,270,470,1.3),(1,275,450,1.55)],.12)
def zufall(u,d,t):
    x=120+100*u if u<.78 else 198
    a=fig(x,u,[(0,'agacha','smug'),(.4,'mira_abajo','smug'),(.8,'arriba','shock')],t,1,'er',dist=100*u if u<.78 else None,paso=16)
    for i,(X,n) in enumerate(((330,5),(400,6))):
        z=min(1,u/.62);y=678-190*abs(cos(z*pi*2.5))*(1-z);start(X-60*(1-z),y,1,500*(1-z)+(8,-9)[i]);box(-24,-24,48,48,'fffaf0',10,4)
        for a_,b_ in ((-11,-11),(11,11),(-11,11),(11,-11))+(((0,0),) if n==5 else ((-11,0),(11,0))):dot(a_,b_,4.4,'c9283f')
        s.C.restore()
    if u>=.78:lightbeam(x,170,120,530,'fff6d8',.5)
    if u<.78:cartel(270,318,'ZUFALL?',44,u-.02,'3f5fc4',-3)
    else:
        cartel(270,318,'NEIN!',66,u-.78,'c9283f',-7);impacto(270,318,u-.78,110)
@plano(18.87,'teatro',[(0,235,520,1.3),(1,300,510,1.45)],.12)
def telon(u,d,t):
    q=e(u,.35,1.05);x=196+230*q
    rect(120,250,330,430,'12060f',1,6);glow(290,520,200,'ffd27a',.9*q)
    for j in range(5):
        k=1.0-.0*j;dot(230+j*32,560-18*abs(sin(t*5+j)),4,'fff1b8',q)
    w=334*(1-q)+36
    for j in range(9):
        X=450-w+j*w/9;rect(X,250,w/9+1,430,grad(250,680,'d8455a','7c1c38'),1,3);line(X+2,252,X+2,680,'5e1230',2.4,.8)
    line(108,248,462,248,s.ink,14);line(108,248,462,248,'e8b557',8)
    b=fig(x-26,u,[(0,'escucha','think'),(.22,'tira','firm'),(1,'alcanza','wow')],t,1 if u<.3 else -1,'sie',near=(max(140,455-w),520) if u>.2 else None,dist=230*q if .3<u<1.05 else None,paso=24)
@plano(20.0,'teatro',[(0,270,470,1.2),(.35,270,480,1.3),(.75,270,450,1.25),(1,270,440,1.32)],.12)
def besitz(u,d,t):
    for j,(x,y,c) in enumerate(((150,672,'f0a93d'),(206,676,'6fc79a'),(332,676,'ff8fb0'),(392,672,'5b7fd8'),(178,638,'e25a50'),(364,638,'ffd166'),(238,644,'c77ad0'),(306,644,'8fd6f7'))):
        z=abs(sin(u*11+j))*8*exp(-u*2);box(x-24,y-20-z,48,40,c,5,4);line(x,y-20-z,x,y+20-z,'ffffff',4,.5)
    a=fig(270,u,[(0,'arriba','laugh'),(.35,'abraza','smug'),(.75,'cruza','firm'),(1.1,'abraza','smug')],t,1 if u<.7 else -1,'er',suelo=640,y=-46*sin(pi*e(u,0,.35)) if u<.35 else -3*abs(sin(u*12)),sombra=False)
    taza(a.near[0]+4,a.near[1]-14);
    for j in range(8):
        z=(u*.9+j*.125)%1;s.star(120+j*43,640-190*z,9*sin(pi*z),'ffe6a0',.9,t*90)
    cartel(270,246,'BESITZTUMS-',34,u-.12,'c9283f',-2);cartel(270,324,'EFFEKT',42,u-.42,'22253a',2,'ffd166')
# --- LA TAZA
@plano(21.55,'salon',[(0,275,510,1.3),(1,276,505,1.32)])
def oferta(u,d,t):
    x=440-60*e(u,0,.45)
    a=fig(172,u,[(0,'recibe','love'),(.45,'escucha','think'),(.8,'retrocede','firm')],t,1,'er');taza(a.near[0]+3,a.near[1]-14,6*sin(t*6))
    b=fig(x,u,[(0,'corre','smile'),(.42,'ofrece','talk'),(.8,'alcanza','laugh')],t,-1,'otro',dist=(440-x) if u<.45 else None,paso=26)
    for j in range(4):billete(b.near[0]-8+j*3,b.near[1]-14-j*7,-24+j*14+6*sin(t*12+j))
    for j in range(5):z=(u+j*.2)%1;billete(300+j*46,300+260*z,j*50+200*z,.6)
@plano(22.62,'salon',[(0,255,500,1.35),(.4,280,520,1.22),(1,250,500,1.5)])
def meins(u,d,t):
    q=e(u,.3,.5)*(1-e(u,.72,.95));v=e(u,.46,.85)
    b=fig(330+115*v,u,[(0,'alcanza','laugh'),(.44,'caeatras','shock')],t,-1,'otro',y=-50*sin(pi*v) if v<1 else 0,rot=-60*sin(pi*v*.5) if u<1.1 else -60,air=.6 if u>.45 else 0)
    a=fig(196,u,[(0,'abraza','firm'),(.26,'tira','firm'),(.8,'abraza','smug')],t,1,'er',patada=q,far=None);taza(a.near[0]+2,a.near[1]-14)
    impacto(290,600,u-.45,46)
    for j in range(6):
        if v>0:billete(330+(j-2)*50*v,520-150*sin(pi*v*.8)+60*v+j*8,j*60+300*v,.8)
    if u>.55:globo(200,404,'Meins!',2,u-.55,24)
@plano(23.97,'salon',[(0,240,480,1.5),(.3,280,440,1.25),(.6,300,520,1.3),(1,290,520,1.4)])
def nunca(u,d,t):
    for j in range(13):
        x=350+(j%5)*30-(j//5)*-14;y=684-(j//5)*30-(j==12)*4;b_=4*sin(u*30+j)*exp(-abs(u-.95)*7)*(u>.9)
        taza(x+b_,y,(j*37)%50-25,.85)
    q=e(u,.32,.95)
    a=fig(170,u,[(0,'recibe','think'),(.18,'zas','smug'),(.34,'lanza','smile'),(.85,'cruza','smug'),(1.3,'reposo','smug')],t,1,'er')
    if u<.34:taza(a.near[0]+3,a.near[1]-14)
    else:taza(250+172*q,500+92*q-210*sin(pi*q),720*q,.9 if q<1 else .85)
    polvo(410,600,u-.95,10,-1);impacto(420,596,u-.95,34)
    if u>1.05:line(500,560,500,560,'fff',1)
# --- EL ARMARIO
def puertas(q):
    for d in (-1,1):
        x=270+d*186;w=186*(1-q)
        if q<.97:
            X=x-(0 if d<0 else w);rect(X-2,232,w+4,424,s.ink);rect(X,234,w,420,grad(234,654,'b87a50','7d4b34'))
            if w>40:rect(X+w*.14,262,w*.72,160,'8f5b3d',1,5);rect(X+w*.14,446,w*.72,180,'8f5b3d',1,5);dot(270+d*(16 if q<.03 else 0)+(d*(186*q)),450,7,s.ink);dot(270+d*16+d*186*q,450,5,'ffd58e')
        if q>.03:
            z=34*q+6;X=270+d*204;path(Path().moveTo(X-d*6,228).lineTo(X+d*z,206).lineTo(X+d*z,684).lineTo(X-d*6,660).close(),s.ink,1,5);path(Path().moveTo(X-d*6,228).lineTo(X+d*z,206).lineTo(X+d*z,684).lineTo(X-d*6,660).close(),'b87a50')
AB=(('5b7fd8','33498f'),('6fc79a','2f7a5a'),('f0b04c','a8682a'),('c77ad0','74407f'),('8a93b0','4b5270'),('5b7fd8','33498f'),('d98a6a','8a4a3c'),('6fc79a','2f7a5a'))
def ella(x,u,t,cara='sad',k=.8,keys=None,rot=0,y=-52,near=None):
    b=fig(x-150*sin(radians(rot)),u,keys or [(0,'colgada',cara)],t,1,'sie',y=y,s_=k,air=.8,rot=rot,sombra=False,suelo=664,near=near)
    ella.b=b;a,c=b.head[0],b.head[1]+44*k;
    for d_ in (-1,1):
        X=a+d_*50*k;line(X,276,X,c+16,s.ink,7);line(X,276,X,c+16,'ff9fb0',3.6);oval(X,276,6,8,s.ink,1,5);oval(X,276,6,8,'ffd58e',1,2.6)
        line(X,c+16,a,c-2,s.ink,8);line(X,c+16,a,c-2,'ffd58e',4.6)
    return b
@plano(25.65,'armario',[(0,250,490,1.2),(.45,236,480,1.22),(1,236,465,1.3)])
def jacke(u,d,t):
    q=e(u,.1,.42);sw=9*sin(u*8)*exp(-max(0,u-.35)*1.1)*(u>.2)
    s.C.save();s.C.clipRect(s.sk.Rect.MakeXYWH(84,236,372,418))
    for j,x in enumerate((112,150,186,356,392,430)):abrigo(x,*AB[j],rot=sw*.8,h=190 if j%2 else 160)
    ella(270,u,t,'sad' if u<.9 else 'talk',.86,[(0,'colgada','close'),(.5,'colgada','wow'),(.95,'saluda','sad')],rot=sw)
    s.C.restore();puertas(q)
    a=fig(86,u,[(0,'alcanza','think'),(.12,'abiertos','firm'),(.6,'señala','smug')],t,1,'er',suelo=716)
@plano(27.32,'armario',[(0,270,450,2.0),(.5,275,455,1.9),(1,270,450,1.55)])
def hinten(u,d,t):
    q=e(u,.1,.95);sw=5*sin(t*7)
    ella(270,u,t,k=.86-.16*q,keys=[(0,'agita','talk'),(.3,'saluda','talk'),(.6,'arriba','shock')],rot=sw,y=-60)
    for j in range(8):
        d_=-1 if j%2 else 1;abrigo(270+d_*(blend(200,26+20*(j//2),e(u,.05+j*.07,.5+j*.07))),*AB[j],w=52,h=230,rot=sw*.6*d_)
    puertas(.97)
@plano(28.4,'armario',[(0,270,480,1.7),(.25,270,490,1.35),(1,300,490,1.5)])
def nietraegt(u,d,t):
    q=1-e(u,.0,.16);puertas(q);k=6*sin(u*50)*exp(-u*9)
    x=150+190*max(0,u-.55)/.9
    a=fig(x,u,[(0,'empuja','firm'),(.3,'zas','smug'),(.55,'corre','smug')],t,1,'er',dist=(x-150) if u>.55 else None,paso=22,suelo=716)
    impacto(270,450,u-.13,80)
    v=e(u,.4,1.2);line(420,236,420,250+110*v,'e8e8ff',1.6,.8)
    for j in range(4):
        for w in (-1,1):line(420,256+110*v,420+w*(16+j*2),246+110*v+j*8,s.ink,2.6)
    dot(420,256+110*v,9,s.ink);dot(417,254+110*v,2.4,'ffffff');dot(423,254+110*v,2.4,'ffffff')
    for r in (18,34,50):path(Path().moveTo(84+r,236).quadTo(84+r*.6,236+r*.6,84,236+r),'ffffff',.6*e(u,.4,.9),1.7)
    polvo(270,440,u-.14,9,1);polvo(270,440,u-.14,9,-1)
@plano(29.9,'armario',[(0,310,480,1.35),(.5,320,470,1.45),(.68,270,480,1.18),(1,262,480,1.25)])
def wehe(u,d,t):
    q=e(u,.05,.3);puertas(q)
    s.C.save();s.C.clipRect(s.sk.Rect.MakeXYWH(84,236,372,418))
    for j,x in enumerate((112,150,392,430)):abrigo(x,*AB[j],rot=6*sin(t*8))
    b=ella(268,u,t,k=.86,keys=[(0,'colgada','close'),(.3,'ofrece','wow'),(.7,'alcanza','love')],rot=0 if u>.62 else 4*sin(t*6),near=(326,520+3*sin(t*9)) if u>.62 else None);s.C.restore()
    a=fig(480-46*e(u,0,.3),u,[(0,'corre','smile'),(.28,'abiertos','wow'),(.55,'escucha','love')],t,-1,'neu',near=(338,520+3*sin(t*9)) if u>.62 else None,suelo=716)
    x=-60+150*e(u,.6,.85);fig(x,u,[(0,'alcanza','shock'),(.9,'alcanza','firm')],t,1,'er',lean=14,suelo=716)
    if u>.62:drawheart(330,400-30*(u-.6),13*pop(u-.62))
@plano(30.9,'armario',[(0,274,520,1.0),(.5,274,515,1.02),(1,274,510,1.0)])
def zieht(u,d,t):
    k=18*sin(u*13)+3*sin(t*50);x=270+k
    b=fig(x,u,[(0,'abiertos','shock'),(.7,'abiertos','firm')],t,1,'sie',y=-46+8*sin(u*17),air=1.2,near=(x+76,530),far=(x-76,530),suelo=706)
    fig(120+k*.8,u,[(0,'tira','firm')],t,1,'er',near=(x-78,532),far=(x-86,540),feet=[[-20,-9,0],[42,-9,-12]],lean=-10+k*.4,suelo=716)
    fig(420+k*.8,u,[(0,'tira','shock')],t,-1,'neu',near=(x+78,532),far=(x+86,540),feet=[[-20,-9,0],[42,-9,-12]],lean=-10-k*.4,suelo=716)
    polvo(120,708,(u*2)%1*.7,6,-1);polvo(420,708,(u*2+.5)%1*.7,6,1)
    abrigo(140+260*u,*AB[2],rot=300*u,y=330-60*sin(pi*u/1.3),h=120)
    for j in range(5):an=t*9+j*1.3;line(270+100*cos(an),420+40*sin(an),270+118*cos(an),420+50*sin(an),'fff2b0',4,.8)
# --- DOS DE LA MAÑANA
@plano(32.25,'cuarto_er',[(0,262,430,1.3),(.45,240,470,1.4),(1,215,480,2.0)])
def nachts(u,d,t):
    a=fig(190,u,[(0,'mira_abajo','think'),(.4,'teclea','smug'),(1.1,'teclea','laugh')],t,1,'er',sit=108,feet=[[56+16*sin(t*11),-44-12*sin(t*11),-10],[64-16*sin(t*11),-44+12*sin(t*11),-10]],sombra=False)
    tel(a.near,-8+3*sin(t*30));glow(a.near[0],a.near[1]-14,120,'8fb8ff',.55)
    z=.5+.5*(sin(t*8)>0);box(236,262,150,62,'11152e',10,4);txt(311,307,'02:00' if z else '02 00',44,'ff5a62')
    for j in range(5):
        q=(u*1.3+j*.2)%1;start(a.near[0]+20+90*q,a.near[1]-30-120*q,sin(pi*q),20*sin(j+t));txt(0,0,('♥','…','♥','…','♥')[j] if 0 else '',10);drawheart(0,0,7,shine=False);s.C.restore()
@plano(34.12,'cuarto_sie',[(0,250,500,1.4),(.3,262,420,1.2),(1,256,400,1.42)])
def vermisse(u,d,t):
    q=e(u,.18,.42);z=abs(sin(u*12))*exp(-u*2)*20
    if u<.2:
        start(394,556,1,-90);s.head(0,-10,1,t,True,1,0,'close');s.C.restore();box(140,560,240,56,'8fb0ff',20,4)
        phone(150,540-6*abs(sin(u*60)),20*sin(u*70),1.2)
    else:
        start(260,598,1,0);box(-120,-20,230,40+z*.4,'8fb0ff',18,4);s.C.restore()
        b=fig(236,u,[(.1,'arriba','shock'),(.5,'recibe','wow'),(.9,'abraza','love')],t,1,'sie',suelo=590,y=-60*sin(pi*e(u,.18,.6))-7*abs(sin(u*9)),sombra=False)
        tel(b.near,6*sin(t*30)*exp(-u*2),1,1.15)
    glow(250,480,170,'8fb8ff',.4)
    if u>.3:
        start(262,238,pop(u-.3)*1.05,2*sin(u*20)*exp(-u*3));s.panel(-140,-42,280,84,grad(-42,42,'2f3a5c','171c34'),'7488c0',18);dot(-106,-2,21,'4a6fd0');txt(-106,7,'E',24);txt(24,-10,'Er · 02:00',15,'b8c4ea');txt(26,20,'Ich vermisse dich',20);s.C.restore()
    for j in range(5):
        q=(u*.8+j*.2)%1
        if u>.8:drawheart(170+j*50,470-150*q,11*sin(pi*q),shine=False)
@plano(35.5,'vacio',[(0,270,450,1.35),(.5,270,460,1.45),(1,270,470,1.12)])
def faellst(u,d,t):
    for j in range(9):
        q=((j/9-u*.75)%1);r=60+360*(1-q)**1.4;y=480+520*(q-.5)
        s.C.save();s.C.translate(270,y);s.C.scale(1,.34);drawheart(0,0,.1);p=Path().moveTo(0,27).cubicTo(-10,20,-31,6,-30,-10).cubicTo(-29,-27,-10,-32,0,-18).cubicTo(11,-32,30,-26,30,-10).cubicTo(31,5,11,21,0,27).close();s.C.scale(r/30,r/30);path(p,'ff5a7a',.15+.6*sin(pi*q),.9);s.C.restore()
    for j,w in enumerate(('Hey du…','Bist du wach?','Du fehlst mir','Nur kurz reden?','Ich denk an dich')):
        y=1050-(u*620+j*190)%1100;chat((178,364,186,352,200)[j]+8*sin(t*3+j),y,w,1,16,('3f6fe0','5a4fc0')[j%2],rot=(-9,7,5,-8,9)[j])
    b=fig(270+34*sin(u*3),u,[(0,'arriba','shock'),(.5,'abiertos','cry'),(1,'arriba','shock'),(1.5,'abiertos','shock'),(2,'arriba','cry')],t,1,'sie',y=-120+30*sin(u*4),rot=-30+u*165,air=1.5,sombra=False)
    tel((270+150*cos(t*4),520+150*sin(t*4)),t*300)
    for j in range(22):x=(j*97)%620-40;y=900-(j*131+t*1500)%900;line(x,y,x,y+70,'ffb3d0',2.4,.4)
# --- SALIDA
def puertaluz(x,q):
    glow(x,520,330,'fff0b0',q);rect(x-62,404,124,266,s.ink,1,6);rect(x-55,411,110,259,grad(411,670,'fffdf0','ffdf8a'),1,3)
    path(Path().moveTo(x-55,670).lineTo(x+55,670).lineTo(x+130,900).lineTo(x-170,900).close(),'fff0b0',.4*q)
    if q<1:rect(x-55+110*q,411,110*(1-q),259,'3b2a6e')
    box(x-58,350,116,40,'1f9a5f',6,4);txt(x,379,'AUSWEG',24)
@plano(37.8,'vacio',[(0,220,520,1.45),(.4,280,520,1.25),(1,350,520,1.6)],.2)
def ausweg(u,d,t):
    rect(-240,690,1020,270,grad(690,900,'3b1b66','120a2a'));puertaluz(390,e(u,.35,.8))
    q=min(1,u/.24);x=130 if u<.8 else 130+225*(u-.8)
    if u<.8:b=fig(130,u,[(0,'arriba','shock'),(.22,'agacha','close'),(.5,'escucha','wow'),(.66,'alcanza','laugh')],t,1,'sie',y=-330*(1-q*q),air=1 if u<.22 else 0)
    else:b=fig(x,u,[(0,'corre','laugh'),(9,'corre','laugh')],t,1,'sie',dist=x-130,paso=34);lineas(t,1,.2)
    polvo(130,690,u-.22,9,1);polvo(130,690,u-.22,9,-1);impacto(130,690,u-.22,40)
@plano(39.46,'campo',[(0,220,500,1.3),(.4,300,470,1.35),(.62,270,480,1.45),(1,270,455,1.6)])
def frage(u,d,t):
    q=min(1,u/.72);j_=e(u,.72,1.3)
    if u<.72:b=fig(70+200*q,u,[(0,'corre','firm'),(9,'corre','firm')],t,1,'sie',dist=200*q,paso=34)
    elif u<1.3:b=fig(270,u,[(.7,'agacha','firm'),(.8,'triunfo','laugh')],t,1,'sie',y=-88*sin(pi*(u-.72)/.58),air=.7)
    else:b=fig(270,u,[(1.28,'agacha','smile'),(1.5,'arriba','laugh'),(2.1,'arriba','wow')],t,1,'sie',y=-10*abs(sin(u*8)))
    g=max(0,u-1.0);by=350-22*bump(u,1.02,.07)
    if g<.6:start(270,by,1-.0*g,0);box(-34,-34,68,68,'ffc83d' if g<=0 else 'c98a3a',8,5);txt(0,18,'?' if g<=0 else '',50,'8a4a14');s.C.restore() if 1 else 0
    if g>0:
        y=350-170*sin(pi*min(1,g/.75)*.5)*(1-e(g,.35,.75))+(75*e(g,.35,.75) if g<9 else 0);y=blend(y,b.near[1]-88,e(g,.45,.75));start(270,y,1.0*pop(g)*1.35,10*sin(t*5));glow(0,0,110,'fff0a0',.9);txt(0,42,'?',120,'ffcf3d',1,12);s.C.restore()
    impacto(270,384,u-1.02,60)
    for j in range(12):
        if g>0:s.star(270+(60+110*g)*cos(j*.52),330+(60+110*g)*sin(j*.52),10*exp(-g*1.6),'fff2b0',1,90*g)
@plano(42.05,'campo',[(0,276,480,1.14),(.45,284,470,1.2),(.6,290,460,1.4),(1,262,480,1.6)])
def nichtdas(u,d,t):
    q=e(u,.95,1.6);h=e(u,.62,1.35)
    x=130+70*e(u,.3,.9);y=-115*sin(pi*h) if u>.62 else 0
    if u<.62:b=fig(130+30*e(u,.2,.6),u,[(0,'cruza','think'),(.2,'rechaza','firm'),(.42,'agacha','firm')],t,1,'sie')
    elif u<1.35:b=fig(150+90*h,u,[(.6,'zas','firm'),(.9,'triunfo','talk')],t,1,'sie',y=y,patada=bump(h,.5,.32),air=0,rot=-16*sin(pi*h))
    else:b=fig(240,u,[(1.35,'agacha','smile'),(1.5,'triunfo','laugh')],t,1,'sie')
    start(368+360*q,440-120*q,1+.05*sin(t*9),90*q+(-5+3*sin(t*6)));box(-118,-40,236,80,'e8ecf8',26,5);txt(0,10,'Vermisst er mich?',24,'3a4263');s.C.restore()
    if u<.95:line(262,470,474,410,s.red,9*e(u,.12,.3));
    impacto(300,470,u-.95,80)
@plano(43.82,'campo',[(0,270,400,1.3),(.35,270,460,1.5),(1,270,455,1.38)])
def wastut(u,d,t):
    q=min(1,u/.42);y=100+300*q*q if u<.42 else 400+16*exp(-(u-.42)*6)*cos((u-.42)*24)
    if u>.8:y+=26*sin((u-.8)*9)*e(u,.8,.95)
    b=fig(270,u,[(0,'cabeza','wow'),(.2,'arriba','wow'),(.42,'carga','firm'),(.75,'arriba','laugh'),(1.3,'arriba','talk')],t,1,'sie',near=(318,y+54) if u>.35 else None,far=(222,y+54) if u>.35 else None,y=0)
    glow(270,y,260,'fff0a0',.7);start(270,y,1+.03*sin(t*8),2*sin(t*5));box(-150,-50,300,100,'ffcf3d',28,6);line(-122,-34,122,-34,'fff6cf',5,.8);txt(0,2,'Was TUT er',34,'3a2410');txt(0,36,'dafür?',34,'c9283f');s.C.restore()
    impacto(270,690,u-.42,60);polvo(270,694,u-.42,9,1);polvo(270,694,u-.42,9,-1)
@plano(45.93,'cuarto_er',[(0,230,500,1.7),(1,270,460,1.35)])
def nurnachts(u,d,t):
    a=fig(200,u,[(0,'teclea','smug'),(.4,'agita','laugh'),(.62,'teclea','smug')],t,1,'er',sit=108,feet=[[56+16*sin(t*12),-44,-10],[64-16*sin(t*12),-44,-10]],sombra=False);tel(a.near,4*sin(t*40))
    for j,w in enumerate(('Hey','Na?','Wach?','Vermiss dich','Hallo??')):chat((330,400,300,372,330)[j],(520,470,420,372,322)[j]-10*u,w,u-.1*j-.03,19,('3f6fe0','5a4fc0')[j%2],rot=(-4,4,-3,3,-5)[j])
@plano(46.95,'frente',[(0,270,540,1.5),(.35,270,540,1.35),(1,275,520,1.7)])
def tuer(u,d,t):
    q=e(u,.0,.22);x=271;sy=666+44*e(u,.2,.5)
    glow(271,560,110,'ffcf85',.8)
    b=fig(x,u,[(0,'agacha','laugh'),(.2,'abiertos','laugh'),(.62,'escucha','wow'),(1.0,'señala','think'),(1.4,'encoge','sad'),(1.75,'cruza','firm')],t,(1 if u<.95 else -1 if u<1.4 else 1),'sie',suelo=sy,y=-26*sin(pi*e(u,.2,.5)))
    z=214+0;path(Path().moveTo(z,436).lineTo(z-60*q-2,420).lineTo(z-60*q-2,690).lineTo(z,666).close(),s.ink,1,5);path(Path().moveTo(z,436).lineTo(z-60*q-2,420).lineTo(z-60*q-2,690).lineTo(z,666).close(),'c9485a')
    if u>.55:
        X=500-330*(u-.55);Y=702-22*abs(sin(u*8));start(X,Y,1,-u*420)
        for j in range(7):path(Path().moveTo(-20,3*j-9).quadTo(0,22*sin(j*1.7),20,9-3*j),'a8783f',1,3);oval(0,0,20-j*2,18-j,'8a5f30',1,2)
        s.C.restore()
    if u>1.1:globo(330,352,'Niemand…',-30,u-1.1,20)
# --- SOLO PALABRAS
@plano(48.98,'cuarto_sie',[(0,270,450,1.3),(1,262,500,1.55)])
def worte(u,d,t):
    x=250+12*sin(t*5);b=fig(x,u,[(0,'arriba','shock'),(.3,'agacha','close'),(.7,'recibe','firm')],t,1,'sie',near=(x+52,552+4*sin(t*40)))
    paraguas(x+52,552+4*sin(t*40),4*sin(t*20),0,'ff6d72',1.35)
    for j,w in enumerate(('Bald!','Sorry…','Morgen','Vielleicht','Echt jetzt','Irgendwann','Bald!','Sorry…')):
        q=(u*1.35+j*.125)%1.15;X=80+(j*97)%390
        if abs(X-300)<105 and q>.42:k=(q-.42);y=390-150*k+520*k*k;X+=(1 if X>270 else -1)*190*k
        else:y=100+690*q
        chat(X,y,w,1,18,('3f6fe0','5a4fc0','4a6fa8')[j%3],rot=20*sin(j+q*6))
@plano(50.22,'cuarto_sie',[(0,240,480,1.45),(.4,300,440,1.2),(1,296,500,1.16)])
def weg(u,d,t):
    q=e(u,.3,.8)
    fill(Path().moveTo(404,600).lineTo(476,600).lineTo(466,690).lineTo(414,690).close(),grad(600,690,'f0b04c','a8682a'),4)
    b=fig(170,u,[(0,'recibe','firm'),(.14,'carga','firm'),(.3,'lanza','talk'),(.8,'triunfo','laugh')],t,1,'sie',y=-34*sin(pi*e(u,.28,.62))-22*abs(sin(max(0,u-.8)*8)))
    if u<.31:tel(b.near)
    elif q<1:phone(240+200*q,470+130*q-230*sin(pi*q),900*q,1.1)
    for j in range(4):line(408+j*20,606,414+j*16,686,'8a5424',3)
    oval(440,600,38,8,s.ink,1,4);impacto(440,596,u-.8,50);sparks(440,580,u-.8,40)
# --- EL QUE VIENE
@plano(51.45,'lluviadia',[(0,190,530,1.45),(1,395,530,1.4)])
def rennt(u,d,t):
    x=90+235*u
    b=fig(x,u,[(0,'corre','firm'),(9,'corre','firm')],t,1,'neu',dist=320*u,paso=38,near=(x+74,584+7*sin(u*20)),lean=6);flores(b.near[0]+4,b.near[1]-2,34+8*sin(t*18))
    gotas(t,70,.6,-.7,'eaf4ff');lineas(t,1,.3)
    for z in (.2,.62,1.05):splash(90+235*z,712,u-z,1.5)
@plano(52.92,'lluviadia',[(0,190,520,1.4),(.5,270,470,1.28),(1,395,520,1.45)])
def springt(u,d,t):
    q=min(1,max(0,(u-.2)/.62));x=90+270*u
    for j in range(6):rect(236+j*17-2,604,14,96,s.ink,1,5);rect(236+j*17,606,10,92,'f4e2c0',1,4)
    rect(228,626,112,9,'d9b98a');rect(228,666,112,9,'d9b98a')
    if u<.2 or u>.82:b=fig(x,u,[(0,'corre','firm'),(9,'corre','firm')],t,1,'neu',dist=300*u,paso=36,near=(x+72,584))
    else:b=fig(x,u,[(.1,'agacha','firm'),(.2,'triunfo','laugh')],t,1,'neu',y=-150*sin(pi*q),feet=[[-48,-44,30],[46,-34,-16]],rot=10-20*(1-q))
    flores(b.near[0]+4,b.near[1]-6,10);gotas(t,60,.55,-.5,'eaf4ff');polvo(330,696,u-.82,8,-1)
@plano(54.15,'frente',[(0,300,530,1.3),(.4,290,530,1.4),(1,290,500,1.55)])
def kommt(u,d,t):
    q=e(u,0,.34);x=560-212*q
    glow(271,560,110,'ffcf85',.8)
    b=fig(206,u,[(0,'cruza','sad'),(.3,'cabeza','wow'),(.6,'escucha','love')],t,1,'sie',suelo=694)
    a=fig(x+34,u,[(0,'corre','smile'),(.3,'agacha','smile'),(.48,'ofrece','love')],t,-1,'neu',near=(x+34-78,596-14*e(u,.4,.6)),feet=[[-34,-9,0],[34,-9,-12]] if u<.36 else None,suelo=706)
    flores(a.near[0]-2,a.near[1]-4,-14,1.05);polvo(x-10,702,u-.1,10,-1)
    if u>.5:
        for j in range(4):z=(u*1.4+j*.25)%1;drawheart(230+j*34,430-80*z,10*sin(pi*z),shine=False)
# --- SOLTAR
@plano(55.02,'puente',[(0,258,530,1.12),(.5,300,520,1.35),(.6,216,520,1.08),(1,216,515,1.08)],.2)
def lasslos(u,d,t):
    c=.9;v=max(0,u-c);k=5*sin(t*40)*(u<c)
    if u<c:a=fig(110+k,u,[(0,'tira','firm')],t,1,'er',feet=[[-24,-9,0],[42,-9,-12]],lean=-10)
    elif v<.3:a=fig(110-10*v/.3,u,[(.8,'caeatras','shock')],t,1,'er',y=-60*sin(pi*v/.3),rot=-34*sin(pi*v/.3),air=1.4)
    else:
        a=fig(100,u,[(1.1,'caeatras','shock'),(1.32,'cabeza','cry')],t,1,'er',sit=26,feet=[[62,-9,-30],[74,-10,-30]]);polvo(100,696,v-.3,9,-1);polvo(110,696,v-.3,9,1)
        for j in range(4):s.star(a.head[0]+46*cos(t*6+j*pi/2),a.head[1]-46+9*sin(t*6+j*pi/2),9,'ffe06a')
    b=fig(392-k*.6,u,[(0,'tira','firm'),(.55,'saluda','firm'),(c-.08,'empuja','talk'),(1.2,'triunfo','laugh')],t,-1,'sie',far=(330,556+k) if u<c else None)
    if u<c:cord(a.near,(330,556+k),t,4*sin(t*30),1.3)
    else:
        cord(a.near,(262-130*min(1,v*2.5),570+110*min(1,v*1.6)),t,60*v,1);particle(262,570,v);impacto(262,570,v+.001,56)
    x,y=b.near;ab=26*(1-e(u,c-.12,c)) if u<c else 8+10*sin(t*9)
    start(x-10,y,1.15,180)
    for d_ in (-1,1):start(0,0,1,d_*ab);line(0,0,38,0,s.ink,9);line(0,0,38,0,'e6ebf8',5);dot(-12,d_*-2,9,s.ink);dot(-12,d_*-2,6.5,'ff5c78');dot(-12,d_*-2,3,'2b1b4d');s.C.restore()
    s.C.restore()
@plano(56.58,'puente',[(0,280,520,1.45),(.5,300,490,1.8),(1,312,478,2.0)],.2)
def handfrei(u,d,t):
    b=fig(264,u,[(0,'arriba','laugh'),(.35,'abiertos','smile'),(.72,'ofrece','wow'),(1.5,'ofrece','love')],t,1 if u>.55 else (1 if int(u/.14)%2 else -1),'sie',near=(352,562-12*e(u,.7,1.4)) if u>.8 else None)
    if u>.6:
        x,y=b.near;glow(x+6,y-12,90*pop(u-.6),'fff0a0',1)
        for j in range(9):z=(u*.8+j*.11)%1;s.star(x+6+44*sin(j*2.4+z*3),y-10-110*z,8*sin(pi*z),'fff2b0',1,t*120)
    for j in range(8):
        z=(u*.7+j*.125)%1;path(Path().moveTo(150+j*44,420+260*z).quadTo(160+j*44,432+260*z,172+j*44,418+260*z+8*sin(t*6+j)),s.red,1-z,3)
@plano(58.42,'azotea',[(0,280,500,1.7),(.35,270,490,1.45),(.7,270,480,1.35),(1,270,500,1.5)],.12)
def bleibt(u,d,t):
    q=e(u,0,.3);x=440-72*q
    if u<.95:
        b=fig(184,u,[(0,'ofrece','wow'),(.4,'escucha','love')],t,1,'sie',near=(276,548));a=fig(x,u,[(0,'corre','smile'),(.3,'escucha','love')],t,-1,'neu',near=(276+140*(1-q),548),dist=(440-x) if u<.3 else None)
        impacto(276,548,u-.3,40,'ffd0dc')
    else:
        h=-58*abs(sin((u-.95)*pi/.52)) if u<1.47 else 0
        b=fig(202,u,[(.95,'agacha','laugh'),(1.02,'triunfo','laugh'),(1.5,'saluda','laugh')],t,1,'sie',near=(270,560+h),y=h,air=.8 if h<-6 else 0,far=(150,500+h) if u<1.45 else None)
        a=fig(338,u,[(.95,'agacha','laugh'),(1.02,'triunfo','laugh'),(1.5,'saluda','laugh')],t,-1,'neu',near=(270,560+h),y=h,air=.8 if h<-6 else 0,far=(392,500+h) if u<1.45 else None)
    if u>.3:drawheart(270,392-8*sin(t*5),30*pop(u-.35)*(1+.06*sin(t*12)))
    for j in range(16):
        z=(u*.55+j*.0625)%1;start(60+j*29,280+400*z,1,j*40+200*z);rect(-4,-3,8,6,('ff5c78','ffd166','8fd6f7','ffffff')[j%4],1-z*.5);s.C.restore()
FIN=60.36

# golpe de cámara: plano -> [(segundo, zoom extra, sacudida)]
GOLPE={'empujon':[(.05,.05,5),(.62,.10,0)],'tiron':[(.76,.04,7),(1.18,.12,6)],'tesuena':[(.86,.12,3)],'golpemesa':[(.36,.10,8)],'quesomos':[(.5,.08,2)],'menu':[(.12,.10,3),(.7,.1,0)],'verwirrt':[(.7,.12,2)],
'sienta':[(.62,.1,3)],'woche':[(.55,.12,0)],'monat':[(.4,.08,6)],'sommer':[(.78,.12,2)],'gehst':[(.55,.1,2)],'wiederda':[(.42,.08,9),(.95,.12,0)],'zufall':[(.78,.12,9)],'telon':[(.95,.12,3)],'besitz':[(.42,.08,6),(1.05,.08,0)],
'oferta':[(.45,.1,2)],'meins':[(.45,.1,9)],'nunca':[(.95,.1,4)],'jacke':[(.4,.06,3),(.95,.12,0)],'hinten':[(.5,-.05,2)],'nietraegt':[(.13,.08,9),(.7,.1,0)],'wehe':[(.3,.06,3),(.75,.05,6)],'zieht':[(.05,.05,4),(.7,.07,6)],
'nachts':[(1.1,.08,0)],'vermisse':[(.2,.07,6)],'faellst':[(1.1,.1,3)],'ausweg':[(.22,.05,9),(.8,.08,0)],'frage':[(1.02,.06,7),(1.75,.1,2)],'nichtdas':[(.95,.05,9)],'wastut':[(.42,.08,9),(1.1,.09,0)],'nurnachts':[(.45,.1,0)],
'tuer':[(.95,.1,0),(1.75,.09,2)],'worte':[(.6,.08,5)],'weg':[(.8,.08,6)],'rennt':[(.62,.08,3)],'springt':[(.82,.06,5)],'kommt':[(.34,.08,4)],'lasslos':[(.55,.06,3),(.9,.04,11)],'handfrei':[(.8,.08,0)],'bleibt':[(.3,.08,3),(1.47,.08,3)]}
