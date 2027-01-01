# tiempos de palabra frase a frase (sabemos dónde empieza cada toma): python3 ausricht.py voz.wav seg.json skript.txt words.json
import sys,json,re,subprocess,numpy as np,difflib
from faster_whisper import WhisperModel
v,sg,sk,out=sys.argv[1:5]; S=json.load(open(sg)); m=WhisperModel('/home/user/whisper-small/model',device='cpu',compute_type='int8',cpu_threads=4)
y=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',v,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
L=[];t=''
for w in open(sk).read().split():
    L.append(w)
F=[];c=[]
for w in L:
    c.append(w)
    if re.search(r'[.?!:]["“]?$',w): F.append(c);c=[]
assert len(F)==len(S),(len(F),len(S)); N=lambda w:re.sub(r'[^a-zäöüß0-9]','',w.lower()); W=[]
for n,(f,(a,d)) in enumerate(zip(F,S)):
    x=np.concatenate([np.zeros(3200,np.float32),y[int(a*16000):int((a+d)*16000)],np.zeros(4800,np.float32)]); s,_=m.transcribe(x,language='de',word_timestamps=True,beam_size=5,initial_prompt=' '.join(f)); R=[q for z in s for q in z.words]
    T=[None]*len(f)
    for b in difflib.SequenceMatcher(None,[N(q) for q in f],[N(q.word) for q in R],autojunk=False).get_matching_blocks():
        for k in range(b.size): T[b.a+k]=(R[b.b+k].start-.2,R[b.b+k].end-.2)
    if None in T: print('sin pareja',n+1,f,[q.word for q in R])
    i=0
    while i<len(f):
        if T[i] is None:
            j=i
            while j<len(f) and T[j] is None: j+=1
            p=T[i-1][1] if i else 0; q=T[j][0] if j<len(f) else d; z=[len(N(k)) for k in f[i:j]]; u=p
            for k in range(i,j): e=u+(q-p)*len(N(f[k]))/sum(z); T[k]=(u,e); u=e
            i=j
        else: i+=1
    for w,(p,q) in zip(f,T): W.append([round(a+max(0,p),3),round(a+min(d,max(p+.05,q)),3),w,n+1])
json.dump(W,open(out,'w'),ensure_ascii=False); print(' '.join(f'{w[2]}{w[0]:.2f}' for w in W))
