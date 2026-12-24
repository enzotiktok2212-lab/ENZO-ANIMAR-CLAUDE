"""Voz y tiempos.
  voz.py sintetiza modelo.onnx [tempo]  -> audio/voz.wav + audio/frases.json (Piper, una toma por frase)
  voz.py propia toma.mp3                -> usa una voz grabada o de ElevenLabs
  voz.py mide                           -> audio/palabras.json: [palabra, inicio, fin] del guion"""
import sys,json,wave,subprocess,re,difflib
from pathlib import Path
import numpy as np
from scipy.io.wavfile import read,write
R=Path(__file__).resolve().parents[1];A=R/'audio';SR=48000
L=[l for l in R.joinpath('skript.txt').read_text().split('\n') if l.strip()]
def ff(f,af):
    b=subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-af',af,'-ac','1','-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(b,'<f4').astype(float)
def trim(y,m=.03):
    v=np.flatnonzero(abs(y)>.012);return y[max(0,v[0]-int(m*SR)):v[-1]+int((m+.05)*SR)]
def guarda(y,fr):
    write(A/'voz.wav',SR,np.int16(np.clip(y,-1,1)*32000));(A/'frases.json').write_text(json.dumps(fr))
    print('duración',round(len(y)/SR,2))
norm=lambda w:re.sub(r'\W','',w.lower())
if sys.argv[1]=='sintetiza':
    from piper_tts import PiperVoice,SynthesisConfig
    v=PiperVoice.load(sys.argv[2]);vel=float(sys.argv[3]) if len(sys.argv)>3 else 1.02
    out=[np.zeros(int(.05*SR))];n=len(out[0]);fr=[]
    for l in L:
        with wave.open('/tmp/_v.wav','wb') as w:
            v.synthesize_wav(l,w,SynthesisConfig(length_scale=1.0,noise_scale=.55,noise_w_scale=.6,sentence_silence=.1))
        y=trim(ff('/tmp/_v.wav',f'highpass=f=75,atempo={vel},acompressor=threshold=0.12:ratio=2.2:attack=5:release=90'))
        y=y*.13/np.sqrt(np.mean(y**2));fr.append([n/SR,(n+len(y))/SR])
        z=np.zeros(int(.08*SR));out+=[y,z];n+=len(y)+len(z)
    guarda(np.concatenate(out+[np.zeros(int(.75*SR))]),fr)
if sys.argv[1]=='propia':guarda(np.r_[trim(ff(sys.argv[2],'highpass=f=70')),np.zeros(int(.75*SR))],None)
if sys.argv[1]=='mide':
    from faster_whisper import WhisperModel
    m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
    y=read(A/'voz.wav')[1]/32768;fr=json.loads((A/'frases.json').read_text());res=[]
    bloques=[(l,*f) for l,f in zip(L,fr)] if fr else [(' '.join(L),0,len(y)/SR)]
    for l,a,b in bloques:
        x=y[int(a*SR):int(b*SR)];x=np.r_[np.zeros(9600),x,np.zeros(14400)]
        x=np.interp(np.arange(0,len(x),3),np.arange(len(x)),x).astype('float32')
        h=[(w.word.strip(),w.start-.2+a,w.end-.2+a) for s in m.transcribe(x,language='de',word_timestamps=True,condition_on_previous_text=False,beam_size=2)[0] for w in s.words]
        g=l.split();t=[None]*len(g)
        for i,j,k in difflib.SequenceMatcher(None,[norm(w) for w in g],[norm(w[0]) for w in h],autojunk=False).get_matching_blocks():
            for q in range(k):t[i+q]=[max(a,h[j+q][1]),min(b,h[j+q][2])]
        mal=[w for w,z in zip(g,t) if not z]
        if mal:print('REVISAR',mal,'| oído:',' '.join(w[0] for w in h))
        i=0
        while i<len(g):  # huecos: reparte según letras
            if t[i]:i+=1;continue
            j=i
            while j<len(g) and not t[j]:j+=1
            p=t[i-1][1] if i else a;q=t[j][0] if j<len(g) else b
            c=np.cumsum([0]+[len(w)+1 for w in g[i:j]]);c=p+(q-p)*c/c[-1]
            for k in range(i,j):t[k]=[c[k-i],c[k-i+1]]
            i=j
        res+=[[w,round(float(z[0]),3),round(float(z[1]),3)] for w,z in zip(g,t)]
    (A/'palabras.json').write_text(json.dumps({'dur':len(y)/SR,'w':res},ensure_ascii=False))
    print(' '.join(f'{w}@{p:.2f}' for w,p,_ in res))
