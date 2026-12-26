# huelle.py : volumen de la voz a 100 Hz (0–1) → audio/huelle.json
import json, subprocess, numpy as np
x = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/voz-sin-silencios.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout, np.float32)
n = len(x)//160; r = np.sqrt((x[:n*160].reshape(n,160)**2).mean(1)); r = np.convolve(r, np.ones(5)/5, 'same'); r = np.clip(r/np.percentile(r,97),0,1)
json.dump([round(float(v),3) for v in r], open('audio/huelle.json','w')); print(n, r.mean().round(3))
