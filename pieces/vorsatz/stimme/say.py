import sys,time,numpy as np,onnxruntime as ort,soundfile as sf,librosa
from tokenizers import Tokenizer
O=ort.SessionOptions(); O.intra_op_num_threads=4
S={k:ort.InferenceSession(f'cb/onnx/{k}.onnx',O,providers=['CPUExecutionProvider']) for k in('speech_encoder','embed_tokens','language_model','conditional_decoder')}
T=Tokenizer.from_file('cb/tokenizer.json')
_ref={}
def ref(p):
    if p not in _ref:
        a,_=librosa.load(p,sr=24000); a=a[:24000*10]
        _ref[p]=S['speech_encoder'].run(None,{'audio_values':a[None].astype(np.float32)})
    return _ref[p]
import os
def say(text,voice,out,ex=.5,temp=.7,seed=0,rep=1.3,minp=.05,mx=330):
    if os.path.exists(out): return
    rng=np.random.default_rng(seed); t0=time.time()
    ids=np.array([T.encode('[de]'+text.lower() if False else '[de]'+text).ids],dtype=np.int64)
    pos=np.where(ids>=6561,0,np.arange(ids.shape[1])[None]-1).astype(np.int64)
    cond,ptok,xv,pf=ref(voice)
    exa=np.array([ex],dtype=np.float32)
    emb=S['embed_tokens'].run(None,{'input_ids':ids,'position_ids':pos,'exaggeration':exa})[0]
    emb=np.concatenate([cond,emb],1); gen=[6561]
    past={f'past_key_values.{l}.{k}':np.zeros([1,16,0,64],dtype=np.float32) for l in range(30) for k in('key','value')}
    n=emb.shape[1]
    for i in range(mx):
        r=S['language_model'].run(None,{'inputs_embeds':emb,'attention_mask':np.ones((1,n),dtype=np.int64),**past})
        lg=r[0][0,-1].astype(np.float64); u=np.array(sorted(set(gen))); s=lg[u]; lg[u]=np.where(s<0,s*rep,s/rep)
        lg/=temp; p=np.exp(lg-lg.max()); p/=p.sum(); p[p<minp*p.max()]=0; p/=p.sum()
        k=int(rng.choice(len(p),p=p)); gen.append(k)
        if k==6562: break
        for kk,v in zip(past,r[1:]): past[kk]=v
        emb=S['embed_tokens'].run(None,{'input_ids':np.array([[k]]),'position_ids':np.array([[i+1]]),'exaggeration':exa})[0]; n+=1
    st=np.array([gen[1:-1]],dtype=np.int64)
    w=S['conditional_decoder'].run(None,{'speech_tokens':np.concatenate([ptok,st],1),'speaker_embeddings':xv,'speaker_features':pf})[0].squeeze()
    sf.write(out,w,24000); print(out,round(len(w)/24000,2),'s voz',round(time.time()-t0),'s calc',flush=True)
