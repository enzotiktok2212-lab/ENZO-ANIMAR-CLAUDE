"""Decorados fijos (se dibujan una vez) y utilería. Mundo 540x960, suelo en y=700, ancho útil -240..780."""
from math import sin,cos,pi,exp
from functools import lru_cache
import prim as s
from prim import P,rect,line,dot,oval,glow,grad,path,fill,txt,label,lightbeam,start,box,window,lamp
BG={}
def bg(f):BG[f.__name__]=f;return f
@lru_cache(40)
def capa(n):
    old=s.C;sf=s.sk.Surface(1020*s.R,1080*s.R);s.C=sf.getCanvas();s.C.scale(s.R,s.R);s.C.translate(240,0);s.C.clear(0)
    BG[n]();s.C=old;return sf.makeImageSnapshot()
def pon(n,x=0,a=1):s.C.drawImageRect(capa(n),s.sk.Rect.MakeXYWH(-240+x,0,1020,1080),s.sm,s.sk.Paint(Alphaf=a))
def cielo(*c):rect(-240,0,1020,1080,grad(0,700,*c))
def piso(a,b,y=664):rect(-240,y,1020,1080-y,grad(y,900,a,b));line(-240,y,780,y,'ffffff',2,.12)
def casa(x,w,h,c1,c2,luz='ffd88a',dia=False,n=2):
    y=664-h;fill(P().moveTo(x-12,y).lineTo(x+w*.5,y-w*.42).lineTo(x+w+12,y).close(),grad(y-60,y,c2,'14152a' if not dia else c2),3)
    rect(x-2,y-1,w+4,h+2,s.ink);rect(x,y,w,h,grad(y,664,c1,c2))
    for j in range(n):
        for i in range(2):
            X=x+w*(.17+.4*i);Y=y+22+j*66
            if Y>600:continue
            on=dia or sin(X*7+Y)>-.3
            rect(X-3,Y-3,w*.26+6,42,s.ink,1,3);rect(X,Y,w*.26,36,grad(Y,Y+36,*(('d5f1ff','8cc8ea') if dia else ('ffe6a8',luz) if on else ('26304e','1a2138'))),1,2)
            line(X+w*.13,Y,X+w*.13,Y+36,s.ink,2);line(X,Y+17,X+w*.26,Y+17,s.ink,2)
            if on and not dia:glow(X+w*.13,Y+18,46,luz,.4)
def farola(x,noche=True):
    line(x,664,x,350,s.ink,11);line(x,664,x,350,'3a4263',6);line(x,352,x+34,340,s.ink,9);line(x,352,x+34,340,'3a4263',5)
    if noche:glow(x+36,352,90,'ffcf85',.8);lightbeam(x+36,352,104,320,'ffc475',.42);glow(x+36,684,120,'ffcf85',.35,.2)
    oval(x+36,349,17,8,s.ink);oval(x+36,350,14,5.5,'fff2cc')
def arbol(x,h,col,col2,r=70):
    path(P().moveTo(x-11,668).quadTo(x-4,600,x-6,668-h).lineTo(x+6,668-h).quadTo(x+5,600,x+13,668).close(),s.ink,1,4);path(P().moveTo(x-11,668).quadTo(x-4,600,x-6,668-h).lineTo(x+6,668-h).quadTo(x+5,600,x+13,668).close(),grad(560,668,'7a5642','4b3230'))
    B=((-.6,.1,.62),(.6,.05,.65),(0,-.35,.85),(-.3,-.75,.55),(.35,-.7,.55))
    for w,c in ((3,s.ink),(0,col2)):
        for a,b,k in B:dot(x+a*r,668-h+b*r,k*r+w,c)
    for a,b,k in B:dot(x+a*r-5,668-h+b*r-7,k*r*.8,col)
    for a,b,k in B:dot(x+a*r-14,668-h+b*r-18,k*r*.36,'ffffff',.1)
def banco(x):
    for d in (-62,62):line(x+d,646,x+d,694,s.ink,12);line(x+d,646,x+d,694,'4a4f63',7)
    for y in (560,584,608):box(x-84,y,168,14,'b9794c',4,3);line(x-80,y+4,x+80,y+4,'e6ab75',2,.7)
    box(x-90,636,180,16,'c98a58',4,3);line(x-86,640,x+86,640,'f0bd88',2.5,.8)
def parque(cols,hoja,hoja2,p1,p2,sol=None):
    cielo(*cols)
    if sol:glow(400,250,260,sol,.8);dot(400,250,46,'fff6d2')
    for j in range(7):
        x=-240+j*160;path(P().moveTo(x-140,664).quadTo(x,480-24*(j%3),x+150,664).close(),hoja2,.55)
    arbol(66,215,hoja,hoja2,86);arbol(462,235,hoja,hoja2,94);arbol(-190,160,hoja,hoja2,70);arbol(690,170,hoja,hoja2,70)
    piso(p1,p2)
    for j in range(60):
        x=-230+j*17.3;line(x,668+j%5*6,x+3,660+j%5*6,hoja,2.4,.6)
@bg
def calle():
    cielo('0b1030','1f2a5e','51427f','8a5a86')
    for j in range(60):dot((j*137)%1020-240,(j*89)%380,.7+j%3*.5,'ffffff',.7)
    glow(420,190,110,'cfdcff',.5);dot(420,190,34,'f3f3ff');dot(431,183,28,'dfe4fb',.5)
    for x,w,h,a,b in ((-225,130,220,'4b4b86','2d2c56'),(-80,120,270,'7a4d75','452e55'),(56,140,210,'3f5a92','26315f'),(214,118,290,'8b5266','4f3150'),(348,140,235,'4b5a9a','2a3163'),(506,120,275,'775087','412d5c'),(640,130,220,'3f5a92','26315f')):casa(x,w,h,a,b,n=3)
    piso('4a4470','15132c');rect(-240,664,1020,10,'6d6494');farola(10);farola(510)
    for j in range(9):rect(-220+j*120,726,64,6,'b7a9d8',.25,3)
@bg
def hilos():
    cielo('2a0f3a','6d1f4e','b23a55','52183f')
    glow(270,430,420,'ff8a7a',.45)
    for j in range(16):
        y=120+j*37;p=P().moveTo(-240,y).cubicTo(60,y+90*sin(j*2),420,y-110*cos(j*3),780,y+60*sin(j));path(p,'ff4a63',.12,9);path(p,'ff7383',.5,1.8)
    piso('6a2348','1c0a20')
@bg
def cafe():
    cielo('5a3340','7a4a48','8f5b4b')
    for i in range(3):
        x=-190+i*330;rect(x-6,230,232,270,s.ink,1,14);rect(x,236,220,258,grad(236,494,'20325f','4a5fa0','d98d73'),1,10)
        for j in range(12):glow(x+15+(j*53)%195,300+(j*37)%170,17,('ffd27a','ff8f7d','9fd0ff')[j%3],.75)
        line(x+110,236,x+110,494,s.ink,7);line(x,350,x+220,350,s.ink,7)
    rect(-240,500,1020,170,grad(500,670,'8a4f3f','5b3230'));line(-240,502,780,502,'e2a06c',6)
    for j in range(16):line(-230+j*66,510,-230+j*66,664,'4a2829',3,.6)
    piso('9a6248','2f1a20')
    for x in (30,270,510):line(x,0,x,262,s.ink,4);path(P().moveTo(x-36,286).quadTo(x-30,254,x,252).quadTo(x+30,254,x+36,286).close(),s.ink,1,6);path(P().moveTo(x-36,286).quadTo(x-30,254,x,252).quadTo(x+30,254,x+36,286).close(),'e25a50');glow(x,292,120,'ffd58e',.8);oval(x,287,28,5,'fff5d6');lightbeam(x,288,120,380,'ffce87',.25)
@bg
def primavera():parque(('8fd6f7','c8efff','ffe6ef'),'ff9fc0','e56f9b','8ed06f','3f7d4a','fff0b0');banco(270)
@bg
def lluvia():parque(('3b4a66','62748f','8c9ab0'),'5f9a72','36664f','5c7f69','25403c');banco(270)
@bg
def verano():parque(('ff9d4d','ffc45e','ffe99a'),'6cc24e','3d8d3c','d9c25a','8a7a33','fff2a0');banco(270)
@bg
def estacion():
    s.C.clear(s.color('0a0f22'));glow(267,464,476,'4a5a94',.6);s.platform();rect(-240,719,1020,361,grad(719,900,'1b1c30','07080f'))
@bg
def teatro():
    s.C.clear(s.color('180a1c'));rect(-240,0,1020,664,grad(0,664,'3a1230','6e1d3c','3a1028'))
    for j in range(26):
        x=-240+j*40;rect(x,0,22,664,grad(0,664,'a82a45','6a1531'),.75,10);line(x+6,0,x+6,664,'ff8b88',2,.25)
    rect(-240,120,1020,46,grad(120,166,'e8b557','9a6325'));
    for j in range(17):
        x=-240+j*62;path(P().moveTo(x,166).quadTo(x+31,226,x+62,166).close(),s.ink,1,5);path(P().moveTo(x,166).quadTo(x+31,226,x+62,166).close(),grad(166,206,'d73d52','8f1f3a'))
    piso('c98a52','4a2a26')
    for j in range(14):line(-240+j*80,664,-300+j*90,960,'5c3527',2.5,.6)
    for x in (110,430):lightbeam(x,170,170,520,'ffe2a8',.3)
    glow(270,694,280,'ffe0a0',.55,.16)
@bg
def salon():
    cielo('27606e','2f7c80','3f8f86')
    for j in range(18):line(-240+j*58,0,-240+j*58,664,'ffffff',14,.035)
    window(70,360,1.1,True)
    rect(330,250,190,14,s.ink,1,3);rect(332,250,186,10,'c98a58')
    for j,c in enumerate(('e25a50','f0b04c','6fc79a','f4f0e0','5b7fd8','e25a50','c77ad0')):box(338+j*25,190+j%3*8,18,60-j%3*8,c,2,2.5)
    box(560,420,150,244,'a56a48',8,4);
    for y in (440,520,600):box(572,y,126,56,'7d4b38',3,2);dot(635,y+28,5,'f0c878')
    rect(-240,648,1020,18,'17383f');piso('d2a06c','6d4632',666);oval(270,712,250,34,'b33f52',.9);oval(270,712,225,28,'e0697a',.9);oval(270,712,195,22,'b33f52',.9)
@bg
def armario():
    cielo('3a3568','55508e','6f62a0')
    for j in range(40):dot((j*97)%1020-240,(j*61)%640,4,'ffffff',.07)
    rect(-240,648,1020,18,'25214a');piso('b48762','54382f',666)
    rect(66,214,408,460,s.ink,1,12);rect(72,220,396,448,grad(220,668,'9c6040','6b3c2e'),1,9);rect(84,236,372,420,grad(236,656,'2a1722','160b14'))
    line(88,276,452,276,s.ink,9);line(88,276,452,276,'cfd3e0',5)
    rect(84,640,372,16,'8a5238');box(-150,520,120,146,'8a5a86',8,4);box(-138,534,96,52,'6d4470',4,2);box(-138,596,96,52,'6d4470',4,2);dot(-90,560,5,'f0c878');dot(-90,622,5,'f0c878');lamp(-90,430,60)
@bg
def cuarto_er():
    cielo('101a44','1f2d6a','2c3a7c');window(420,330,1.15)
    box(70,190,110,140,'c44f5b',3,4);txt(125,250,'ROCK',30,'ffe0a0');s.star(125,290,22,'ffe0a0')
    rect(-240,648,1020,18,'0b1130');piso('3d3a68','14132c',666)
    glow(60,480,230,'ff7f5a',.28);s.line(500,660,500,560,s.ink,8);s.line(500,660,500,560,'8791b8',4);glow(500,540,130,'ffb46a',.7);path(P().moveTo(466,560).lineTo(480,520).lineTo(520,520).lineTo(534,560).close(),grad(520,560,'ff9a5a','ffe0a0'))
    box(20,560,330,90,'33427f',14,4);box(8,500,30,170,'5b3b56',8,4);box(26,574,320,46,grad(574,620,'7c94e0','4a5cb0'),16,3);box(36,546,90,36,'eef1ff',14,3)
@bg
def cuarto_sie():
    cielo('2a1c50','4a2f73','6a4488');window(90,320,1.1)
    for j in range(15):
        x=-230+j*72;y=170+20*sin(j*1.7);glow(x,y,20,('ffd27a','ff9fb8')[j%2],.9);dot(x,y,3.5,'fff6dd')
    for i,(x,y) in enumerate(((330,270),(400,250),(470,275))):box(x-26,y,52,62,'fff6ea',2,3);rect(x-20,y+6,40,38,('8fd6f7','ffb3c5','b9e08a')[i]);s.drawheart(x,y+25,8,shine=False)
    rect(-240,648,1020,18,'1d1238');piso('8d5f86','33203f',666)
    box(120,566,330,90,'8c5674',14,4);box(440,480,30,190,'a5688a',8,4);box(124,578,320,46,grad(578,624,'ffb3c5','d9678f'),16,3);box(346,548,90,38,'ffffff',14,3)
@bg
def vacio():
    cielo('0d0a2e','2a1458','57206e','8f2f6d')
    for j in range(80):dot((j*173)%1020-240,(j*101)%960,.8+j%3*.6,'ffffff',.6)
@bg
def campo():
    cielo('2f7fd8','6db9f2','bfe8ff')
    for x,y,k in ((20,200,1),(330,150,1.3),(560,260,1),(-160,290,.9)):
        for a,b,r in ((-34,6,22),(0,-6,32),(34,6,24),(14,12,24),(-14,12,24)):dot(x+a*k,y+b*k,r*k,'ffffff',.92)
    for j in range(6):
        x=-200+j*190;path(P().moveTo(x-190,664).quadTo(x,470-26*(j%2),x+190,664).close(),('67b861','4f9f5a')[j%2])
    piso('8bd45f','2f7440');
    for j in range(60):x=-235+j*17;line(x,672+j%6*7,x+3,662+j%6*7,'c5f088',2.4,.7)
@bg
def frente():
    cielo('5fb4ee','a5daf8','ffe9c9');glow(440,190,200,'fff0b0',.8);dot(440,190,34,'fff8dc')
    casa(-220,150,230,'f2c27a','d9925a',dia=True);casa(560,160,250,'a9d08c','6fa86a',dia=True)
    fill(P().moveTo(60,300).lineTo(270,176).lineTo(480,300).close(),grad(176,300,'d9584e','9c3339'),4)
    rect(82,298,376,370,s.ink);rect(86,300,368,364,grad(300,664,'fff2dc','ecc9a4'))
    for y in range(330,660,30):line(88,y,452,y,'c79c78',1.5,.45)
    for x in (110,370):
        rect(x-4,356,70,92,s.ink,1,4);rect(x,360,62,84,grad(360,444,'d5f1ff','7fbfe6'));line(x+31,360,x+31,444,s.ink,3);line(x,402,x+62,402,s.ink,3);box(x-6,450,74,18,'a5603f',3,3)
        for k in range(6):dot(x+k*12,446-3*(k%2),7,('ff6f7f','ffd166')[k%2])
    rect(208,430,126,236,s.ink,1,6);rect(214,436,114,230,'2a1722')
    piso('8bcf6b','3a7a48');path(P().moveTo(212,664).lineTo(330,664).lineTo(461,1080).lineTo(69,1080).close(),grad(664,900,'e6d3b8','a58f7a'));box(196,664,150,14,'c9b59c',3,3)
    for x in (20,520):
        for a,b in ((-24,0),(24,0),(0,-20)):dot(x+a,650+b,26,'3f8f4f');dot(x+a-5,644+b,18,'5fb763')
@bg
def lluviadia():
    cielo('54709a','8aa6c4','c3d3dd')
    for x,w,h,a,b in ((-225,140,240,'d98a6a','a85c50'),(-70,130,290,'e6c27c','b98a54'),(74,140,230,'7fb3b0','4f8288'),(230,126,300,'d9857f','a4545e'),(370,136,240,'8f9fd0','5d6ba4'),(520,130,285,'e6c27c','b98a54'),(664,130,230,'7fb3b0','4f8288')):casa(x,w,h,a,b,dia=True,n=3)
    piso('7f8ba0','39435c');rect(-240,664,1020,10,'aab4c6')
    for x in (60,290,530):oval(x,716,70,11,'c4dcf0',.75);oval(x-8,713,46,5,'eef8ff',.6)
@bg
def puente():
    cielo('140f3c','3a1f6a','a23f6e','ff9a62');glow(270,600,330,'ffb56a',.65)
    for j in range(17):
        x=-240+j*62;h=90+70*abs(sin(j*2.3));rect(x,640-h,56,h+30,'2b1b4d')
        for k in range(8):
            if sin(j*5+k*3)>0:rect(x+8+k%4*11,650-h+k//4*22,5,8,'ffcf85',.85)
    piso('6d4a78','1c1230');
    for j in range(15):line(-240+j*72,600,-240+j*72,664,s.ink,8);line(-240+j*72,600,-240+j*72,664,'8b6a9c',4)
    line(-240,600,780,600,s.ink,11);line(-240,600,780,600,'b58abf',6)
@bg
def azotea():
    cielo('5b5fc0','c77ab8','ff9d7a','ffd98f');glow(270,560,420,'fff0b0',.95);dot(270,560,92,'fff6cf')
    for x,y,k in ((60,250,1),(420,300,1.2),(-130,340,1),(640,230,1)):
        for a,b,r in ((-34,6,18),(0,-4,26),(34,6,20)):oval(x+a*k,y+b*k,r*k*1.5,r*k*.7,'ffe3d2',.8)
    for j in range(17):
        x=-240+j*62;h=50+60*abs(sin(j*1.9));rect(x,650-h,56,h+30,'a5567f',.9)
    piso('b5688a','4a2a55');rect(-240,650,1020,22,s.ink);rect(-240,652,1020,16,'e39aa0')
    for j in range(14):
        x=-235+j*80;y=330+26*sin(pi*((j%3)/2));glow(x,y,26,'fff0b0',.9);dot(x,y,5,'fffbe6')
# ---- utilería
def cartel(x,y,st,sz,u,col='c9283f',rot=0,tc=None):
    if u<=0:return
    w=s.sk.Font(s.font,sz).measureText(st)/2+sz*.55;k=s.pop(u)
    start(x,y,k,rot+6*exp(-u*5)*sin(u*20));rect(-w-4,-sz*.92-4,2*w+8,sz*1.84+8,s.ink,1,14);rect(-w,-sz*.92,2*w,sz*1.84,col,1,11)
    line(-w+12,-sz*.72,w-12,-sz*.72,'ffffff',2.5,.3);txt(0,sz*.36,st,sz,tc or s.white);s.C.restore()
def globo(x,y,st,punta,u,sz=22):s.signal(x,y,st,punta,u,sz)
def chat(x,y,st,u,sz=17,col='3f6fe0',tc='ffffff',rot=0):
    if u<=0:return
    w=s.sk.Font(s.font,sz).measureText(st)/2+14;start(x,y,s.pop(u),rot);rect(-w-3,-21,2*w+6,42,s.ink,1,17);rect(-w,-18,2*w,36,col,1,15);txt(0,sz*.36,st,sz,tc);s.C.restore()
def taza(x,y,rot=0,k=1):
    start(x,y,k,rot);s.C.drawOval(s.sk.Rect.MakeXYWH(8,-12,20,22),s.paint(s.ink,1,9));s.C.drawOval(s.sk.Rect.MakeXYWH(8,-12,20,22),s.paint('ff8f6a',1,4.5))
    rect(-19,-23,38,44,s.ink,1,8);rect(-16,-20,32,38,grad(-20,18,'ffb07a','e2604a'),1,6);s.drawheart(0,-2,8,'ffffff' if 0 else s.red,shine=False);s.C.restore()
def billete(x,y,rot=0,k=1):
    start(x,y,k,rot);box(-29,-15,58,30,'7fd08a',4,3);rect(-24,-10,48,20,'4fa566',1,3);dot(0,0,9,'c8f2b8');txt(0,6,'€',16,'2f7440');s.C.restore()
def abrigo(x,c,c2,w=40,h=150,rot=0,y=276):
    start(x,y,1,rot);s.C.drawArc(s.sk.Rect.MakeXYWH(-7,-14,14,16),150,240,False,s.paint('cfd3e0',1,3));line(0,2,0,12,'cfd3e0',3)
    fill(P().moveTo(-6,12).lineTo(-w*.62,30).lineTo(-w*.8,h*.72).lineTo(-w*.55,h*.74).lineTo(-w*.5,h).lineTo(w*.5,h).lineTo(w*.55,h*.74).lineTo(w*.8,h*.72).lineTo(w*.62,30).lineTo(6,12).close(),grad(12,h,c,c2),4)
    line(0,18,0,h-3,s.ink,2,.6)
    for k in range(3):dot(5,45+k*28,2.6,'ffe6b0')
    s.C.restore()
def maleta(x,y,rot=0):
    start(x,y,1,rot);line(-10,-64,-10,-44,s.ink,7);line(10,-64,10,-44,s.ink,7);line(-10,-64,10,-64,s.ink,9);line(-10,-64,10,-64,'ffd58e',4)
    box(-28,-46,56,42,'f0a93d',8,4);line(-14,-46,-14,-5,'a8682a',4);line(14,-46,14,-5,'a8682a',4)
    for d in (-18,18):dot(d,1,6,s.ink);dot(d,1,3,'cfd3e0')
    s.C.restore()
def paraguas(x,y,rot=0,vuelto=0,c='ffcf4d',k=1):
    start(x,y,k,rot);line(0,10,0,-88,s.ink,7);line(0,10,0,-88,'cfd3e0',3.5);h=-46*(1-2.1*vuelto)
    if vuelto>.5:
        for w,c_ in ((8,s.ink),(3.5,'cfd3e0')):
            for X in (-62,-22,22,62):line(0,-74,X,-128-abs(X)*.3,c_,w)
        fill(P().moveTo(-70,-146).quadTo(-46,-92,0,-86).quadTo(46,-92,70,-146).quadTo(54,-128,36,-132).quadTo(18,-116,0,-120).quadTo(-18,-116,-36,-132).quadTo(-54,-128,-70,-146).close(),c,5);s.C.restore();return
    p=P().moveTo(-72,-88+(-34*vuelto)).quadTo(-50,-88+h*1.25,0,-88+h*(1-vuelto)-0).quadTo(50,-88+h*1.25,72,-88-34*vuelto).quadTo(54,-100,36,-88).quadTo(18,-100,0,-88).quadTo(-18,-100,-36,-88).quadTo(-54,-100,-72,-88).close()
    fill(p,c,5);s.C.restore()
def gotas(t,n=70,a=.6,viento=.25,c='cfe4ff'):
    for j in range(n):
        y=(j*83.7+t*980)%900-60;x=(j*131+y*viento)%720-90;line(x,y,x+viento*26,y+26,c,2,a)
def polvo(x,y,u,n=8,d=1,c='ffffff',r=9):
    if 0<u<.6:
        for j in range(n):
            q=u/.6;oval(x+d*(10+j*9)*q**.6+6*sin(j*5),y-(6+34*abs(sin(j*2.1)))*q,1.5*r*(1-q)*(0.6+.6*abs(sin(j))),1.3*r*(1-q)*(.6+.5*abs(sin(j*3))),c,.8*(1-q)**2)
def lineas(t,d=1,a=.35,y0=380,y1=690,c='ffffff'):
    for j in range(16):
        y=y0+(j*71)%(y1-y0);x=(j*211-d*t*1700)%1000-230;line(x,y,x+90+j%4*30,y,c,2.6,a*(.4+.6*(j%3)/2))
def impacto(x,y,u,r=60,c='fff4d8'):
    if 0<u<.32:
        q=u/.32
        for j in range(12):
            a=j*pi/6+.2;d=r*(.5+q);line(x+d*cos(a),y+d*sin(a),x+(d+24*(1-q))*cos(a),y+(d+24*(1-q))*sin(a),c,5*(1-q))
        oval(x,y,r*q*1.3,r*q*1.3,c,.7*(1-q),4)
def flores(x,y,rot=0,k=1):
    start(x,y,k,rot)
    for a in (-24,-8,8,24):start(0,0,1,a);line(0,0,0,-42,'3f9a55',4);s.C.restore()
    fill(P().moveTo(-22,-26).lineTo(22,-26).lineTo(4,12).lineTo(-4,12).close(),'fff0dc',3)
    for j,(X,Y) in enumerate(((-21,-42),(-7,-52),(9,-50),(23,-40),(0,-36))):dot(X,Y,11.5,s.ink);dot(X,Y,9.5,('ff5c78','ffd166','ff8fb0')[j%3]);dot(X,Y,3.5,'fff6d0')
    s.C.restore()
