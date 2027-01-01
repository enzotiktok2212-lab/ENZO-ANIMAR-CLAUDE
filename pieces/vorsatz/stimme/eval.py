import glob,sys,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('/home/user/whisper-small/model',device='cpu',compute_type='int8',cpu_threads=4)
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
def f0(y):
    o=[];R=np.array([np.sqrt((y[i:i+640]**2).mean()) for i in range(0,len(y)-640,160)]);
    for k,i in enumerate(range(0,len(y)-640,160)):
        if R[k]<R.max()*.15: continue
        x=y[i:i+640]-y[i:i+640].mean(); a=np.correlate(x,x,'full')[639:]; a=a/(a[0]+1e-9); l=36+np.argmax(a[36:230]); 
        if a[l]>.5:o.append(16000/l)
    return np.array(o or [1])
P=sys.argv[1] if len(sys.argv)>1 else '*'
for f in sorted(glob.glob(f'tk/{P}.wav')):
    y=load(f); s,_=m.transcribe(f,language='de',word_timestamps=True,beam_size=5); s=list(s); g=f0(y); w=[x for q in s for x in q.words]; md=np.median(g)
    print(f[3:-4],round(len(y)/16000,2),'f0',int(md),'var',round(float(np.percentile(12*np.log2(g/md),90)-np.percentile(12*np.log2(g/md),10)),1),'p',round(float(np.mean([x.probability for x in w])) if w else 0,2),'|',''.join(q.text for q in s),'|',round(w[0].start,2) if w else '',round(w[-1].end,2) if w else '')
