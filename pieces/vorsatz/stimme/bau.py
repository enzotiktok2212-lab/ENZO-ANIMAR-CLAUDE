# python3 bau.py "1_1 2_1 3_1 4_0 5_0 6_0 7_0" salida.wav [tempo] : recorta, iguala volumen y une
import sys,subprocess,numpy as np,wave
T=sys.argv[1].split(); tp=float(sys.argv[3]) if len(sys.argv)>3 else 1.06; SR=44100
GAP=[.06,.03,.30,.06,.05,.10,.0]
def load(f,af='anull'): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',af,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
SEG=[];O=[];t=0; TT=[tp]*5+[1.06,1.08]
for k,n in enumerate(T):
    y=load(f'tk/{n}.wav',f'highpass=f=75,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3600:t=q:w=1:g=2.5,acompressor=threshold=-22dB:ratio=3:attack=5:release=90:makeup=2,rubberband=tempo={TT[k]}:formant=preserved')
    w=441; R=np.array([np.sqrt((y[i:i+w]**2).mean()) for i in range(0,len(y)-w,w)]); q=np.where(R>R.max()*.075)[0]; a=max(0,q[0]*w-900); b=min(len(y),(q[-1]+1)*w+3200); y=y[a:b]
    f=300; y[:f]*=np.linspace(0,1,f); y[-1800:]*=np.linspace(1,0,1800)
    r=np.sqrt((y[np.abs(y)>.02]**2).mean()); y=np.clip(y*(.14/r),-.95,.95)
    print(n,round(t,2),round(len(y)/SR,2)); SEG.append([t,len(y)/SR]); O+=[y,np.zeros(int(GAP[k]*SR),np.float32)]; t+=len(y)/SR+GAP[k]
import json; json.dump(SEG,open("seg.json","w")); y=np.concatenate(O); W=wave.open(sys.argv[2],'wb'); W.setnchannels(1); W.setsampwidth(2); W.setframerate(SR); W.writeframes((y*32000).astype('<i2').tobytes()); print('total',round(len(y)/SR,2))
