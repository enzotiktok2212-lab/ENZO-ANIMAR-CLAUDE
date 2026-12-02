# ASR (sherpa-onnx parakeet v3, multilingual) on voice/voice.wav -> voice/tokens.json [(token, t)]; run from voice/.
# The audio is cut into ~12 s chunks at its pauses so the recogniser keeps good timestamps.
import sherpa_onnx, soundfile as sf, glob, json, subprocess, re
d=glob.glob('asr/sherpa*')[0]+'/'
rec=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',joiner=d+'joiner.int8.onnx',tokens=d+'tokens.txt',model_type='nemo_transducer',num_threads=4)
x,sr=sf.read('v16.wav',dtype='float32'); dur=len(x)/sr
log=subprocess.run(['ffmpeg','-i','v16.wav','-af','silencedetect=noise=-33dB:d=0.1','-f','null','-'],capture_output=True,text=True).stderr
st=[float(v) for v in re.findall(r'silence_start: ([0-9.]+)',log)]; en=[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',log)]
cuts=[0.0]
for s,e in zip(st,en):
    m=(s+e)/2
    if m-cuts[-1]>12: cuts.append(m)
cuts.append(dur)
out=[]
for a,b in zip(cuts,cuts[1:]):
    s=rec.create_stream(); s.accept_waveform(sr,x[int(a*sr):int(b*sr)]); rec.decode_stream(s); r=s.result
    for tok,ts in zip(r.tokens,r.timestamps): out.append((tok,round(a+ts,3)))
    print(f'{a:6.2f}',r.text)
json.dump(out,open('tokens.json','w'),ensure_ascii=False)
