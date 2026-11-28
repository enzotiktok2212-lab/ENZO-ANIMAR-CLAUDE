# Recorta silencios largos (max 0.30 s), añade pausas del gancho y re-mapea los tiempos de palabras.
import json, subprocess, re, numpy as np
A=json.load(open('assets/align.json')); words=A['words']
raw=subprocess.run(['ffmpeg','-v','error','-i','assets/voz.mp3','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(raw,dtype=np.float32).copy(); SR=48000
log=subprocess.run(['ffmpeg','-i','assets/voz.mp3','-af','silencedetect=n=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
st=[float(v) for v in re.findall(r'silence_start: ([0-9.]+)',log)]; en=[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',log)]
LEAD=0.30
# gaps: (s,e) silence; decide new length
lastword=words[-1]['end']
# hook pauses: question -> country (globe spin needs ~0.85 s), country/irony -> city (0.40 s)
first_end=max(w['end'] for w in words if w['line']==0); country_end=max(w['end'] for w in words if w['line']==1)
city_start=-99
# pause after question (gap ~1.76-2.02) and before the city (5.99-6.22)
cuts=[]  # list of (orig_t0, orig_t1, new_len)
for s,e in zip(st,en):
    if e>lastword+0.01: continue
    g=e-s; L=min(g,0.30)
    if s>=first_end-0.08 and e<=first_end+1.5 and s<first_end+0.3: L=0.55
    elif abs(e-city_start)<0.12: L=0.40
    cuts.append((s,e,L))
pieces=[('sil',LEAD)]; cur=0.0
for s_,e_,L in cuts:
    g=e_-s_
    if L<=g:
        pieces.append(('aud',cur,s_+L/2)); cur=e_-L/2
    else:
        m=s_+g/2; pieces.append(('aud',cur,m)); pieces.append(('sil',L-g)); cur=m
end=lastword+0.25
pieces.append(('aud',cur,end))
out=[]; tmap=[]; pos=0.0
for pc in pieces:
    if pc[0]=='sil':
        n=int(round(pc[1]*SR)); out.append(np.zeros(n,np.float32)); pos+=n/SR
    else:
        a=int(round(pc[1]*SR)); b=int(round(pc[2]*SR)); tmap.append((a/SR,pos)); out.append(x[a:b]); pos+=(b-a)/SR
y=np.concatenate(out)
fade=int(0.12*SR); y[-fade:]*=np.linspace(1,0,fade)
def M(t):
    k=0
    for i,(o,n) in enumerate(tmap):
        if o<=t+1e-6: k=i
    o,n=tmap[k]; return round(n+(t-o),3)
for w in words: w['t']=M(w['t']); w['end']=M(w['end'])
dur=len(y)/SR
y.astype(np.float32).tofile('out/.voz.f32')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac','1','-i','out/.voz.f32','-c:a','pcm_f32le','assets/voz_edit.wav'])
json.dump(dict(duration=round(dur,3),words=words,lines=A['lines']),open('assets/words.json','w'),ensure_ascii=False)
print('dur',dur)
# words.js: the same timings for the browser (score.js reads it in Node and in Chrome)
open('words.js','w').write('(function(){const W='+json.dumps(json.load(open('assets/words.json')),ensure_ascii=False)+';if(typeof module!=="undefined")module.exports=W;else globalThis.WORDS=W;})();\n')
print('words.js written')
