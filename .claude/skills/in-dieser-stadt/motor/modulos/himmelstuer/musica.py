# python3 musica.py [sethron|numbers] : la canción SEGUIDA desde su segundo 0, sin cortes ni silencios (pedido por el usuario) → audio/musica-fondo.mp3
# SETHRON coincide sola con la historia: bajada 20,9 (papá), pausa 42–44,4 y bajada en «alle rannten», pausa 66–68 («Dein Papa») y bajada con el portón. Si el vídeo dura más que la canción, se repite en bucle con fundido.
import subprocess, sys, numpy as np
from pieza import DUR
Q = sys.argv[1] if len(sys.argv) > 1 else 'sethron'; SR = 44100
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'audio/musica-{Q}.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
# huecos propios de la canción (sonarían a corte): se rellenan repitiendo el compás anterior, a tempo
if Q == 'sethron':
    m = a.mean(1); X_ = int(.03 * SR)
    for t0, t1 in [(41.75, 44.40), (65.75, 68.00)]:
        i, j = int(t0 * SR), int(t1 * SR); q = m[i - 2 * SR:i]; best = max(range(int(5.0 * SR), int(5.45 * SR), 8), key=lambda d: float(q[::8] @ m[i - 2 * SR - d:i - d][::8])); best = max(range(best - 8, best + 9), key=lambda d: float(q @ m[i - 2 * SR - d:i - d])); L = j - i
        neu = a[i - best:j - best + X_].copy(); r = np.linspace(0, 1, X_)[:, None]; neu[:X_] = neu[:X_] * r + a[i:i + X_] * (1 - r); neu[-X_:] = neu[-X_:] * (1 - r) + a[j:j + X_] * r; a = a.copy(); a[i:j + X_] = neu; print('hueco', t0, t1, 'compás', round(best / SR, 3))
N = int(DUR * SR); X = int(.05 * SR); r = np.linspace(0, 1, X)[:, None]
while len(a) < N: a = np.concatenate([a[:-X], a[-X:] * (1 - r) + a[:X] * r, a[X:]])
# solo sube y baja suave (nunca menos de .6): (segundo, volumen)
P = [(0, 1), (21.2, .66), (26.6, .95), (33.8, .75), (36.2, .8), (43, 1), (50.0, .7), (52.2, .85), (55, 1), (64.4, .72), (67.3, 1)] if Q == 'sethron' else [(0, 1), (21.2, .8), (26.6, 1), (64.4, .85), (67.3, 1)]
g = np.zeros(N, np.float32)
for t, v in P: g[int(t * SR):] = v
k = int(.7 * SR); c = np.cumsum(np.concatenate([[0], np.pad(g, (k // 2, k - k // 2), 'edge')])); g = ((c[k:] - c[:-k]) / k)[:N].astype(np.float32)
o = a[:N] * g[:, None] * (.5 if Q == 'sethron' else 1.4); f = SR; o[-f:] *= np.linspace(1, 0, f)[:, None]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(np.clip(o, -1, 1) * 32767).astype('<i2').tobytes(), check=True); print('ok', Q, N / SR)
