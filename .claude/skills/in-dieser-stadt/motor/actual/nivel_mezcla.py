# nivel_mezcla.py mezcla.wav voz.wav : por frase, cuánto queda la voz por encima de música + efectos
import json, subprocess, sys, numpy as np
SR = 16000; W = json.load(open('audio/words.json')); r = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
m, v = r(sys.argv[1]), r(sys.argv[2]); n = min(len(m), len(v)); R = []
for f in sorted({w[3] for w in W}):
    q = [w for w in W if w[3] == f]; a, b = int(q[0][0] * SR), min(n, int(q[-1][1] * SR)); x = v[a:b]; J = range(-260, 261); c = [x @ m[a + j:b + j] if a + j >= 0 and b + j <= len(m) else 0 for j in J]; j = J[int(np.argmax(c))]; y = m[a + j:b + j]; g = x @ y / (x @ x); d = lambda z: 10 * np.log10(np.mean(z ** 2) + 1e-12); R.append((d(g * x) - d(y - g * x), d(g * x), ' '.join(w[2] for w in q)[:60]))
print('voz sobre el fondo: mediana', round(np.median([r[0] for r in R]), 1), 'dB; nivel de voz', round(min(r[1] for r in R), 1), 'a', round(max(r[1] for r in R), 1))
for r_ in sorted(R)[:7]: print(f'  {r_[0]:+5.1f} dB  voz {r_[1]:.1f}  {r_[2]}')
