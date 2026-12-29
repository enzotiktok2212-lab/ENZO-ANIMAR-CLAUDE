# nivel_mezcla.py mezcla.wav voz.wav : por frase, cuánto queda la voz por encima de música + efectos (deben ser ≥8 dB)
import json, subprocess, sys, numpy as np
SR = 44100; W = json.load(open('audio/words.json')); r = lambda f: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float)
m, v = r(sys.argv[1]), r(sys.argv[2]); n = min(len(m), len(v)); a = v[SR:21 * SR]   # el desfase es el mismo en toda la mezcla: se mide una vez, con 20 s de voz
L = max(range(-100, 1200), key=lambda k: a @ m[SR + k:SR + k + len(a)]); R = []
for f in sorted({w[3] for w in W}):
    q = [w for w in W if w[3] == f]; i, j = int(q[0][0] * SR), min(n - max(L, 0), int(q[-1][1] * SR)); x, y = v[i:j], m[i + L:j + L]; g = x @ y / (x @ x); d = lambda z: 10 * np.log10(np.mean(z ** 2) + 1e-12); R.append((d(g * x) - d(y - g * x), d(g * x), ' '.join(w[2] for w in q)[:60]))
print('desfase', L, 'muestras; voz sobre el fondo: mediana', round(np.median([q[0] for q in R]), 1), 'dB; nivel de voz de', round(min(q[1] for q in R), 1), 'a', round(max(q[1] for q in R), 1), 'dB')
for q in sorted(R)[:6]: print(f'  {q[0]:+5.1f} dB  voz {q[1]:.1f}  {q[2]}')
