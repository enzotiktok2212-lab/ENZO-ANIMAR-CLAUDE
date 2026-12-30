# python3 musica.py : «Numbers» (pedida por el usuario) montada sobre Doppel → audio/musica-fondo.mp3
# La canción es pareja (sin graves ni bajadas): va seguida y se CALLA justo antes de las revelaciones; el final de la canción cae en el final del vídeo.
import subprocess, numpy as np
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-numbers.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
P = [(0, 0), (23.25, 23.25, .85), (40.95, None), (41.5, 41.5), (54.8, 54.8, .9),
     (63.35, None), (64.70, 64.70, .85),      # «Jemand hatte es ausradiert»
     (79.95, None), (80.85, 80.85),           # T-O-M-M-Y
     (85.2, 85.2, .7), (89.3, 89.3), (94.95, None), (98.45, 98.45, .55),   # «erstarrte … es sind drei»
     (101.5, 101.5, .8), (104.85, None), (105.6, 105.6, .8), (108.15, 108.15),
     (120.45, None), (121.1, 121.1, .8), (123.2, 180.6 - (DUR - 123.2))]
X = int(.05 * SR); N = int(DUR * SR); out = np.zeros((N + X, 2), np.float32)
for i, (t, s, *v) in enumerate(P):
    if s is None: continue
    e = P[i + 1][0] if i + 1 < len(P) else DUR; k = int(t * SR); seg = a[int(s * SR):int(s * SR) + int((e - t) * SR) + X] * (v[0] if v else 1); r = np.linspace(0, 1, X)[:, None]; assert s >= 0 and len(seg) >= int((e - t) * SR), (t, s)
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(.8 * SR); out = out[:N]; out[-f:] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out * .8, -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(out * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
