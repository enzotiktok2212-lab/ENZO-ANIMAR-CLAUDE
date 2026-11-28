import soundfile as sf, numpy as np, sys
x,sr=sf.read('raw.wav'); dur=len(x)/sr
sil=[tuple(map(float,l.split())) for l in open('sil.txt') if len(l.split())==2]
KEEP=0.085; keep=[]; cur=0.0; cuts=[]
for s,e in sil:
    if s<0.01: cur=max(0,e-0.04); continue
    if e>dur-0.05: keep.append((cur,s+0.25)); cur=None; break
    a,b=s+KEEP,e-KEEP
    if b-a>0.02: keep.append((cur,a)); cuts.append((a,b)); cur=b
if cur is not None: keep.append((cur,dur))
fade=int(0.008*sr); out=[]
for a,b in keep:
    seg=x[int(a*sr):int(b*sr)].copy(); seg[:fade]*=np.linspace(0,1,fade); seg[-fade:]*=np.linspace(1,0,fade); out.append(seg)
y=np.concatenate(out); sf.write('voice.wav',y,sr)
print('in',round(dur,2),'out',round(len(y)/sr,2),'cuts',len(cuts))
import json; json.dump(keep,open('keep.json','w'))
