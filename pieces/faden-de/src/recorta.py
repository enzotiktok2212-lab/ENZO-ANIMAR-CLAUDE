"""Acorta las pausas más largas de voz_original.mp3 hasta dejar OBJETIVO s. Nunca toca la voz."""
import re,subprocess,json,sys
import numpy as np
from pathlib import Path
from scipy.io.wavfile import write
A=Path(__file__).resolve().parents[1]/'audio';SR=48000;OBJ=60.35;F=A/'voz_original.mp3'
y=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(F),'-ac','1','-ar',str(SR),'-f','f32le','-']),'<f4').astype(float)
log=subprocess.run(['ffmpeg','-hide_banner','-i',str(F),'-af','silencedetect=n=-42dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
E=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)];D=[float(x) for x in re.findall(r'silence_duration: ([\d.]+)',log)]
sil=[(e-d,e) for e,d in zip(E,D) if e<len(y)/SR-.01]
falta=len(y)/SR-OBJ;lo,hi=0,1
for _ in range(50):
    c=(lo+hi)/2
    if sum(max(0,b-a-c) for a,b in sil)>falta:lo=c
    else:hi=c
cortes=[((a+b)/2-(b-a-c)/2,(a+b)/2+(b-a-c)/2) for a,b in sil if b-a>c+.01]
f=int(.008*SR);r=np.linspace(0,1,f);out=y[:0];p=0
for a,b in cortes+[(len(y)/SR,None)]:
    z=y[int(p*SR):int(a*SR)].copy()
    if len(out):out[-f:]*=1-r;z[:f]*=r
    out=np.r_[out,z];p=b
write(A/'voz.wav',SR,np.int16(np.clip(out,-1,1)*32000))
(A/'cortes.json').write_text(json.dumps(cortes))
print(f'{len(cortes)} pausas acortadas, tope {c:.3f}s; {len(y)/SR:.2f} -> {len(out)/SR:.2f} s')
