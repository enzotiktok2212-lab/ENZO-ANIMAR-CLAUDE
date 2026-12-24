"""Banda sonora sintetizada: voz + música por tramos + un efecto por acción. -> audio/mezcla.wav"""
import json,sys
from pathlib import Path
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io.wavfile import read,write
sys.argv.append('small');import planos as p
A=Path(__file__).resolve().parents[1]/'audio';sr=48000;N=int(sr*p.FIN);rng=np.random.default_rng(7)
mus=np.zeros((N,2));fx=np.zeros((N,2))
tt=lambda d:np.arange(int(d*sr))/sr
def add(b,at,y,g,pan=0):
    i=int(at*sr)
    if i<0:y=y[-i:];i=0
    k=min(N-i,len(y))
    if k>0:
        y=y.copy();f=min(len(y),int(.01*sr));y[-f:]*=np.linspace(1,0,f);b[i:i+k]+=g*y[:k,None]*np.sqrt([1-pan,1+pan])
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],fs=sr,btype='bandpass',output='sos'),x)
def ruido(d,lo,hi):x=bp(rng.normal(size=int(d*sr)),lo,hi);return x/np.std(x)
hz=lambda n:440*2**((n-69)/12)
# --- efectos
def swish(a,g=.05,d=.3,lo=300,hi=3800,pan=.2):t=tt(d);add(fx,a,ruido(d,lo,hi)*np.sin(np.pi*(t/d)**.7)**2,g,pan)
def boom(a,g=.5,f=46,d=.9):t=tt(d);add(fx,a,np.sin(2*np.pi*(f*t+5*(1-np.exp(-22*t))))*np.exp(-4.4*t)+.25*ruido(d,60,900)*np.exp(-26*t),g)
def golpe(a,g=.3):t=tt(.22);add(fx,a,np.sin(2*np.pi*(80*t+4*(1-np.exp(-40*t))))*np.exp(-18*t)+.35*ruido(.22,300,4200)*np.exp(-45*t),g)
def braam(a,g=.16,n=33,d=1.3):
    t=tt(d);y=sum(np.tanh(2.2*np.sin(2*np.pi*hz(n+k)*(1+s)*t)) for k in (0,7,12) for s in (-.004,.003));y=sosfilt(butter(2,900,fs=sr,output='sos'),y);add(fx,a,y*np.minimum(1,t/.03)*np.exp(-2.4*t),g/2)
def sube(a,d=1.1,g=.09):
    t=tt(d);u=t/d;y=ruido(d,500,7000)*u**3*.6+np.sin(2*np.pi*np.cumsum(180*(6**u))/sr)*u**2*.5;add(fx,a-d,y,g)
def baja(a,d=1.6,f1=900,f2=90,g=.1):t=tt(d);u=t/d;add(fx,a,np.sin(2*np.pi*np.cumsum(f1*(f2/f1)**u)/sr+2*np.sin(2*np.pi*7*t))*np.sin(np.pi*u)**.5,g)
def camp(a,n,g=.06,d=1.2,pan=0):t=tt(d);w=2*np.pi*hz(n)*t;add(fx,a,(np.sin(w)+.35*np.sin(2.01*w)*np.exp(-4*t)+.15*np.sin(4.2*w)*np.exp(-11*t))*np.exp(-4.5*t/d),g,pan)
def brillo(a,b=79,g=.05):
    for j,n in enumerate((0,4,7,12,16)):camp(a+.055*j,b+n,g,1.1,.4*(-1)**j)
def latido(a,g=.32):
    for d,k in ((0,1),(.2,.65)):t=tt(.2);add(fx,a+d,np.sin(2*np.pi*(52*t+2*(1-np.exp(-30*t))))*np.exp(-19*t),g*k)
def pasos(a,b,cad=.15,g=.07):
    x=a
    while x<b:t=tt(.07);add(fx,x,ruido(.07,150,1500)*np.exp(-55*t),g,.25*(-1)**int(x*9));x+=cad
def pop_(a,g=.12,f=420):t=tt(.09);add(fx,a,np.sin(2*np.pi*np.cumsum(f*(1+2.4*t/.09))/sr)*np.exp(-24*t),g)
def vibra(a,n=2,g=.11):
    for k in range(n):t=tt(.17);add(fx,a+k*.23,(np.sin(2*np.pi*155*t)+.5*np.sign(np.sin(2*np.pi*155*t))+.2*ruido(.17,200,900))*np.sin(np.pi*t/.17)**.4,g*.7)
def tic(a,g=.06,f=2200):t=tt(.03);add(fx,a,np.sin(2*np.pi*f*t)*np.exp(-150*t)+.4*ruido(.03,2000,7000)*np.exp(-170*t),g)
def cuerda(a,g=.14,f=140):t=tt(.5);add(fx,a,np.sin(2*np.pi*f*t+3*np.exp(-6*t)*np.sin(2*np.pi*f*2.01*t))*np.exp(-8*t),g)
def estira(a,d=.5,g=.05):t=tt(d);u=t/d;add(fx,a,np.sin(2*np.pi*np.cumsum(240+420*u+40*np.sin(2*np.pi*23*t))/sr)*np.sin(np.pi*u)**.6,g)
def caja(a,g=.08):camp(a,93,g,.5);camp(a+.09,98,g,.9);tic(a,.06)
def corta(a):
    for d in (0,.07):t=tt(.09);add(fx,a+d,ruido(.09,3000,11000)*np.exp(-40*t),.13)
    camp(a+.02,100,.03,.5)
def agua(a,g=.1):t=tt(.35);add(fx,a,ruido(.35,700,6000)*np.exp(-13*t)*(1-np.exp(-90*t)),g)
def lluvia(a,b,g=.02):d=b-a;t=tt(d);add(fx,a,ruido(d,900,7500)*np.minimum(1,np.minimum(t/.15,(d-t)/.15)),g)
def crash(a,g=.07):t=tt(1.6);add(fx,a,ruido(1.6,3500,14000)*np.exp(-3.2*t),g)
T={x['n']:x['t'] for x in p.L}
o=lambda n,u=0:T[n]+u
# transición: barrido corto y distinto en cada corte
for j,x in enumerate(p.L[1:]):swish(x['t']-.1,.022+.008*(j%3),.24,(250,500,900)[j%3],(2600,4200,6500)[j%3],.4*(-1)**j)
boom(0,.5);golpe(.04,.3);swish(.05,.07,.45);latido(.72)
a=o('tiron');pasos(a,a+.7,.13);sube(a+.76,.7,.08);cuerda(a+.76,.2,120);swish(a+.78,.09,.4);golpe(a+1.18,.3);braam(a+1.2,.12)
a=o('tesuena');estira(a,.5);[pop_(a+.05*k,.06,380+60*k) for k in range(4)];boom(a+.86,.35);latido(a+1.1)
a=o('golpemesa');swish(a+.2,.05);boom(a+.36,.42,60,.5);golpe(a+.36,.34);[camp(a+.4+.07*k,88+k%2*3,.035,.3) for k in range(4)]
a=o('quesomos');pop_(a+.08);boom(a+.5,.25);tic(a+.8);tic(a+1.0)
a=o('menu');swish(a+.02,.07,.2);golpe(a+.12,.14);baja(a+.55,.6,700,260,.05);tic(a+1.25,.05,900)
a=o('verwirrt');[pop_(a+.1+.13*k,.06,300+70*k) for k in range(5)];estira(a+.35,.3,.03);estira(a+.7,.35,.03);baja(a+1.05,.4,600,240,.05)
a=o('sienta');pasos(a,a+.3,.11);golpe(a+.62,.16)
for n in ('woche','monat','sommer'):golpe(o(n,.05),.16);swish(o(n),.05,.15,1500,8000)
for k in range(10):tic(o('sienta',.75)+.4*k,.045,2500 if k%2 else 1900)
a=o('monat');lluvia(a,a+1.05,.03);swish(a+.25,.09,.6,200,1500);cuerda(a+.4,.1,210)
a=o('sommer');baja(a+.75,.6,520,150,.06);golpe(a+1.15,.14)
a=o('gehst');pasos(a,a+1.05,.12,.09);sube(a+1.05,1,.07)
a=o('wiederda');swish(a,.1,.45,400,6000);golpe(a+.42,.34);boom(a+.42,.5);braam(a+.45,.17,31);golpe(a+.62,.1);pop_(a+.55)
a=o('zufall');[tic(a+x,.12,700) for x in (.12,.36,.5,.6)];sube(a+.78,.5,.05);boom(a+.78,.6);braam(a+.78,.16,30);golpe(a+.78,.3)
a=o('telon');swish(a+.35,.08,.75,200,2000);sube(a+1.1,1.0,.08)
a=o('besitz');crash(a,.05);boom(a+.12,.4);boom(a+.42,.5);brillo(a+.45,77,.04)
a=o('oferta');[swish(a+.1+.11*k,.03,.1,2500,9000) for k in range(5)];caja(a+.45)
a=o('meins');sube(a+.45,.4,.05);golpe(a+.45,.42);boom(a+.45,.45);baja(a+.5,.6,900,200,.05);pop_(a+.55)
a=o('nunca');swish(a+.32,.06,.5);[camp(a+.95+.05*k,84+(k*5)%9,.04,.35) for k in range(6)];golpe(a+.95,.18)
a=o('jacke');estira(a+.05,.35,.05);golpe(a+.42,.2);brillo(a+.55,72,.03);baja(a+1.0,.5,500,300,.04)
a=o('hinten');[swish(a+.05+.09*k,.035,.14,900,5000) for k in range(7)]
a=o('nietraegt');boom(a+.13,.6,52);golpe(a+.13,.42);pasos(a+.6,a+1.4,.19,.08);[tic(a+.5+.12*k,.025,3300) for k in range(6)]
a=o('wehe');estira(a+.05,.25,.05);brillo(a+.35,76,.04);boom(a+.75,.4);braam(a+.75,.14,34)
a=o('zieht');[cuerda(a+.24*k,.1,130+25*k) for k in range(5)];sube(a+1.3,1.25,.09);pasos(a,a+1.2,.17,.06)
a=o('nachts');boom(a,.4,40,1.4);[tic(a+.4+.09*k,.025,1500+300*(k%3)) for k in range(12)];
a=o('vermisse');vibra(a-.2,1,.08);swish(a+.2,.04);camp(a-.08,81,.05,.6);camp(a+.04,86,.05,.7);latido(a+1.0,.2)
a=o('faellst');baja(a,2.1,1100,70,.13);swish(a,.07,2.2,200,1600);[vibra(a+.3+.5*k,1,.05) for k in range(4)];sube(a+2.28,1.2,.08)
a=o('ausweg');boom(a+.22,.6);golpe(a+.22,.35);brillo(a+.5,72,.055);crash(a+.55,.035);pasos(a+.8,a+1.6,.12)
a=o('frage');pasos(a,a+.7,.11,.09);sube(a+1.0,.5,.05);golpe(a+1.02,.3);brillo(a+1.05,76,.06);boom(a+1.75,.35)
a=o('nichtdas');swish(a+.12,.08,.2,1500,8000);swish(a+.62,.06);golpe(a+.95,.45);boom(a+.95,.5);baja(a+.98,.6,800,200,.05)
a=o('wastut');swish(a,.06,.42);boom(a+.42,.6);golpe(a+.42,.3);brillo(a+.5,77,.045);boom(a+1.1,.3)
a=o('nurnachts');[(pop_(a+.03+.1*k,.09,400+50*k),tic(a+.03+.1*k,.05)) for k in range(5)]
a=o('tuer');estira(a,.2,.04);golpe(a+.2,.16);swish(a+.7,.03,1.2,300,1200);baja(a+1.4,.5,480,260,.05);golpe(a+1.75,.1)
a=o('worte');[golpe(a+.1+.14*k,.1) for k in range(8)]
a=o('weg');swish(a+.28,.09,.5);golpe(a+.8,.32);camp(a+.82,88,.05);brillo(a+.88,79,.035)
a=o('rennt');lluvia(a,a+2.7,.022);pasos(a,a+1.45,.12,.1);[agua(a+x) for x in (.2,.62,1.05)]
a=o('springt');swish(a+.2,.09,.55);golpe(a+.82,.22);agua(a+.82,.08);pasos(a+.9,a+1.2,.12,.09)
a=o('kommt');swish(a,.08,.35);golpe(a+.3,.14);brillo(a+.42,74,.06);latido(a+.6,.2)
a=o('lasslos');estira(a,.85,.07);sube(a+.9,.85,.1);latido(a+.1);latido(a+.5);corta(a+.86);boom(a+.92,.75,42,1.4);crash(a+.92,.07)
a=o('handfrei');brillo(a+.65,72,.05);brillo(a+1.3,76,.03);swish(a,.03,.8,1500,6000)
a=o('bleibt');boom(a+.3,.4);brillo(a+.32,77,.07);crash(a+.3,.05);swish(a+.95,.04,.3);golpe(a+1.47,.2);brillo(a+1.5,81,.05)
# --- música, 126 bpm
B=60/126
def voz_(a,n,d,g,tipo,pan=0):
    t=tt(d);w=2*np.pi*hz(n)*t
    if tipo=='pad':y=(np.sin(w*.997)+np.sin(w*1.003)+.3*np.sin(2*w))*np.minimum(1,np.minimum(t/.12,(d-t)/.12))
    if tipo=='bajo':y=np.tanh(1.7*np.sin(w)+.4*np.sin(2*w))*np.exp(-3.2*t/d)
    if tipo=='pluck':y=(np.sin(w+1.3*np.exp(-14*t)*np.sin(2*w))+.3*np.sin(3*w)*np.exp(-9*t))*np.exp(-5*t/d)
    add(mus,a,y,g,pan)
def kick(a,g):t=tt(.2);add(mus,a,np.sin(2*np.pi*(48*t+3.2*(1-np.exp(-34*t))))*np.exp(-15*t),g)
def hat(a,g):t=tt(.05);add(mus,a,ruido(.05,7000,15000)*np.exp(-75*t),g,.3)
def clap(a,g):t=tt(.14);add(mus,a,ruido(.14,900,5200)*np.exp(-28*t),g,-.15)
MEN=[(38,62,65,69),(34,62,65,70),(31,58,62,67),(33,61,64,69)];MAY=[(41,60,65,69),(36,60,64,67),(38,62,65,69),(34,58,62,65)]
i=0;x=0.
while x<p.FIN-.1:
    may=x>=37.8;ch=(MAY if may else MEN)[(i//8)%4];caida=35.5<x<37.8;tenso=(x<20 or 32.2<x<35.5) and not may;lento=9.9<x<14.7 or 55<x<55.9
    if i%8==0 and not caida:[voz_(x,n,B*4.1,.011 if not may else .014,'pad',.4*(-1)**k) for k,n in enumerate(ch[1:])]
    if not caida and not lento:
        if i%2==0 or may:voz_(x,ch[0]+(12 if i%8==6 else 0),B*.5,.055,'bajo')
        if i%4==0 or (i%8==5):kick(x,.17)
        if i%8==4:clap(x,.035)
        hat(x,.012 if i%2 else .006)
    if not caida:voz_(x,ch[1+(0,2,1,2,0,1,2,1)[i%8]]+(12 if may or not tenso else 0),B*1.1,.03 if not lento else .022,'pluck',.35*(-1)**i)
    if may and i%16 in (0,3,6,10,12):voz_(x,ch[1+(i//3)%3]+24,B*2,.018,'pluck',.1)
    x+=B/2;i+=1
for a,b in ((0,37.8),):# fondo de tensión
    t=tt(b-a);y=np.sin(2*np.pi*36.7*t)*(.6+.4*np.sin(2*np.pi*.35*t));add(mus,a,y,.03)
for bus,g in ((mus,.22),(fx,.16)):
    for c in (0,1):
        t=tt(1.5);h=rng.normal(size=len(t))*np.exp(-4.2*t)*(t>.02);h/=np.linalg.norm(h);bus[:,c]+=g*fftconvolve(bus[:,c],h)[:N]
v=read(A/'voz.wav')[1][:N]/32768.;v=np.r_[v,np.zeros(N-len(v))];v=sosfilt(butter(2,75,fs=sr,btype='high',output='sos'),v);v*=.15/np.sqrt(np.mean(v[abs(v)>.02]**2))
env=np.convolve(abs(v),np.ones(4800)/4800,'same');env=np.clip(env/.07,0,1)
m=v[:,None]*1.0+mus*(1.35-.5*env)[:,None]+fx*(1.0-.52*env)[:,None]
m[-int(.35*sr):]*=np.linspace(1,0,int(.35*sr))[:,None]**.7
m=np.tanh(m*1.25)*.9
write(A/'mezcla.wav',sr,np.int16(m*32000))
r=lambda z:20*np.log10(np.sqrt(np.mean(z**2))+1e-9);print('rms voz/mus/fx',r(v),r(mus),r(fx))
