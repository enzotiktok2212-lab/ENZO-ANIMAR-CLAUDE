"""Narración con Piper. Uso: python voz.py modelo.onnx carpeta"""
import wave,sys,numpy as np
from piper import PiperVoice, SynthesisConfig
v=PiperVoice.load(sys.argv[1])
F=["¿Y si vieras cuántos días le quedan a cada persona contigo?","Tu mejor amigo, nueve mil.","Tu perro, cuatrocientos.","Tu mamá...","Uno."]
for i,x in enumerate(F):
  for k in range(3):
    a=b''.join(b.audio_int16_bytes for b in v.synthesize(x,SynthesisConfig(length_scale=.97,noise_scale=.55,noise_w_scale=.5)))
    n=np.frombuffer(a,np.int16); l=np.where(abs(n)>400)[0]; n=n[max(0,l[0]-300):l[-1]+1500]
    w=wave.open(f'{sys.argv[2]}/{i}_{k}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(n.tobytes());w.close()
    print(i,k,round(len(n)/22050,2))
