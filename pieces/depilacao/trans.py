# python3 trans.py entrada.wav raw_words.json : palabras con tiempo (Whisper small, pt)
import sys,wave,json,numpy as np
from faster_whisper import WhisperModel
w=wave.open(sys.argv[1]);a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
m=WhisperModel('/home/user/whisper-small/model',compute_type='int8',cpu_threads=4)
s,_=m.transcribe(a,language='pt',beam_size=5,word_timestamps=True,condition_on_previous_text=False);R=[]
for x in s:
    print(f'{x.start:.1f} {x.text}',flush=True); R+=[[round(float(q.start),3),round(float(q.end),3),q.word.strip()] for q in x.words]
json.dump(R,open(sys.argv[2],'w'),ensure_ascii=False)
