# python3 musica_numbers.py : versión con «Numbers» (TEMPOREX), seguida desde el segundo 0, con dos silencios → audio/musica-fondo.mp3
import subprocess, numpy as np
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-numbers.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
P = [(0, .95), (21.5, .75), (25.41, .12), (26.7, 1), (33.93, .35), (36.26, .8), (44.88, .25), (46.44, .95), (50.1, 0), (52.27, .7), (55.07, .95), (60.76, 1.1), (64.53, .65), (65.76, 0), (67.43, 1.05)]  # (segundo, volumen)
N = int(DUR * SR); g = np.zeros(N, np.float32)
for i, (t, v) in enumerate(P): g[int(t * SR):] = v
k = int(.12 * SR); g = np.convolve(np.pad(g, k, 'edge'), np.ones(k) / k, 'same')[k:k + N]
o = a[:N] * g[:, None] * 1.4; f = SR; o[-f:] *= np.linspace(1, 0, f)[:, None]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(np.clip(o, -1, 1) * 32767).astype('<i2').tobytes(), check=True); print('ok', N / SR)
