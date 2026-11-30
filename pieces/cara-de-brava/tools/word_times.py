import sherpa_onnx, soundfile as sf, numpy as np, json
d='asr/'
import glob; d=glob.glob('asr/sherpa*')[0]+'/' if glob.glob('asr/sherpa*') else 'asr/'
rec=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',joiner=d+'joiner.int8.onnx',tokens=d+'tokens.txt',model_type='nemo_transducer',num_threads=4)


x16,sr=sf.read("v16.wav",dtype="float32")
keep=json.load(open('keep.json')); b=[];t=0
for a,e in keep: t+=e-a; b.append(t)
chunks=[];start=0
for t in b:
    if t-start>15 or t==b[-1]: chunks.append((start,t)); start=t
out=[]
for a,e in chunks:
    s=rec.create_stream(); s.accept_waveform(sr,x16[int(a*sr):int(e*sr)]); rec.decode_stream(s); r=s.result
    for tok,ts in zip(r.tokens,r.timestamps): out.append((tok,round(a+ts,3)))
    print(f'{a:6.2f}',r.text)
json.dump(out,open('tokens.json','w'),ensure_ascii=False)
