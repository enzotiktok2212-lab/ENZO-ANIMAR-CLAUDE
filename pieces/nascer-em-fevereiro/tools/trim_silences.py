# Shortens the pauses of voice/raw.wav into voice/voice.wav (run from voice/): every silence longer than 0.18 s
# becomes 0.14–0.28 s (longer pauses keep a little more, so the sentences breathe without sounding rushed).
import soundfile as sf, numpy as np, json
x,sr=sf.read('raw.wav'); dur=len(x)/sr
sil=[tuple(map(float,l.split())) for l in open('sil.txt') if len(l.split())==2]
keep=[]; cur=0.0; cuts=0
for s,e in sil:
    if s<0.01: cur=max(0,e-0.05); continue
    if e>dur-0.05: keep.append((cur,min(dur,s+0.3))); cur=None; break
    d=e-s
    if d<=0.18: continue
    tgt=0.14+min(0.14,0.2*(d-0.18))
    a=s+tgt/2; b=e-tgt/2
    keep.append((cur,a)); cur=b; cuts+=1
if cur is not None: keep.append((cur,dur))
fade=int(0.006*sr); out=[]
for a,b in keep:
    seg=x[int(a*sr):int(b*sr)].copy(); seg[:fade]*=np.linspace(0,1,fade); seg[-fade:]*=np.linspace(1,0,fade); out.append(seg)
y=np.concatenate(out); sf.write('voice_cut.wav',y,sr)
# then 7% faster, pitch and formants kept (rubberband): the gestures stay, the pace gets lively
import subprocess; TEMPO=1.07
subprocess.run(['ffmpeg','-v','error','-y','-i','voice_cut.wav','-af',f'rubberband=tempo={TEMPO}:pitchq=quality:formant=preserved','voice.wav'],check=True)
print('in',round(dur,2),'cut',round(len(y)/sr,2),'out',round(len(y)/sr/TEMPO,2),'cuts',cuts)
json.dump({'keep':keep,'tempo':TEMPO},open('keep.json','w'))
