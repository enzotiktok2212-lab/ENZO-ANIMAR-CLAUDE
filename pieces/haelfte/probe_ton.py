# sonido de la prueba de 5 s: efectos grabados CC0 (recursos/sfx) + sintetizados + música del canal de fondo
import numpy as np, subprocess, wave
SR=48000; N=SR*5; R='../../recursos/sfx/'
def lade(f): 
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').astype(float); a=np.nonzero(np.abs(x)>.02*np.abs(x).max())[0][0]; return x[a:]/np.abs(x).max()
mix=np.zeros(N); rg=np.random.default_rng(3)
def zu(t,x,g,d=None):
    if d: x=x[:int(d*SR)].copy(); f=min(len(x)//2,int(.06*SR)); x[-f:]*=np.linspace(1,0,f)
    i=int(t*SR); n=min(len(x),N-i); mix[i:i+n]+=x[:n]*g
def tief(x,fc):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(f/fc)**4),len(x))
def wusch(d,hi=2600,lo=300):
    n=int(d*SR); x=rg.standard_normal(n); a=tief(x,hi)-tief(x,lo); e=np.sin(np.linspace(0,np.pi,n))**2; a*=e; return a/np.abs(a).max()
def ton(f0,f1,d,k=6):
    n=int(d*SR); t=np.arange(n)/SR; f=f0+(f1-f0)*np.minimum(1,t/d*2); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k*t/d)*np.minimum(1,t/.003)
gl=lambda f: ton(f,f,.5)*.7+ton(f*2.01,f*2.01,.5,9)*.25
zu(0,lade('../wachstag/audio/campanita-recortada.wav'),.30); zu(0,wusch(.34),.35)
st=[lade(R+f'kenney_rpg/k_footstep0{i}.opus') for i in range(4)]
for i,t in enumerate([.03,.17,.28]): zu(t,st[i],.45,.2)
zu(.3,wusch(.36,3800,500),.4); zu(.54,ton(260,980,.16,4),.42); zu(.56,lade(R+'roturas/rock_falling_02.opus'),.32,.5)
for i in range(7): zu(.6+i*.045,ton(1500-i*90,900-i*60,.05,5),.10)
zu(.82,lade(R+'roturas/hit_03.opus'),.5,.3); zu(.82,ton(120,55,.22,5),.6); zu(1.38,wusch(.26,5000,700),.42)
hz=[lade(R+f'roturas/wood_hit_0{i}.opus') for i in (1,2,3)]
for i,t in enumerate(np.arange(1.56,2.5,.085)): zu(t,hz[i%3],.26+.1*(i%3==0),.18)
zu(1.8,wusch(.3,3500,500),.35); zu(2.45,lade(R+'roturas/wood_hit_02.opus'),.6,.4); zu(2.45,ton(130,60,.25,5),.6); zu(2.56,wusch(.28,2200,200),.42)
zu(2.72,lade(R+'foley/wind.opus'),.12,1.1)
for i in range(10): zu(2.78+i*.085,gl([523,587,659,784,880,1047,1175,1319,1568,1760][i]),.15)
zu(3.72,wusch(.18,7000,1500),.35); zu(3.84,wusch(.34,3200,400),.42)
zu(4.17,lade(R+'tela/blanket_movement_2.opus'),.5,.4); zu(4.17,ton(110,50,.24,5),.65); zu(4.2,tief(wusch(.4,6000,900),5000),.3)
for i in range(7): zu(4.28+i*.075,ton(700+i*110,1000+i*130,.12,4),.2)
mu=lade('../wachstag/audio/musica-fondo.mp3')[:N]; mix=mix*.8; rms=lambda x: np.sqrt(np.mean(x**2)); mu=mu*(rms(mix)*.42/rms(mu)); mix+=mu
mix[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR)); mix=np.tanh(mix*1.1); mix*=.89/np.abs(mix).max()
w=wave.open('renders/ton.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes()); w.close()
