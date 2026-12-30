# python3 musica.py : MONTAGEM SETHRON (pedida por el usuario) montada sobre Schneekugel → audio/musica-fondo.mp3
# Bajadas de la canción: A 20,93 · B 44,4 · D 99,25 (se miden solas). (t del vídeo, s de la canción o None = silencio, volumen)
import subprocess, numpy as np
from scipy.signal import butter, sosfiltfilt
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
g = np.abs(sosfiltfilt(butter(4, 120, 'low', fs=SR, output='sos'), a.mean(1))); H = 441; g = g[:len(g) // H * H].reshape(-1, H).max(1)
def baj(x0, x1): i0, i1 = int(x0 * 100), int(x1 * 100); s = g[i0:i1]; return (i0 + int(np.argmax(s > .55 * s.max()))) / 100
A, B, D = baj(19, 23), baj(43, 46.5), baj(97, 101); print('bajadas', A, B, D)
P = [(0, B - .2),                       # gancho: el 2027 en la montaña
     (13.35, 0, .7),                    # la ciudad y la bola
     (21.54, A - 3.86, .85),            # like y copo; la bajada cae cuando la puerta se abre en 2027 (25,40)
     (30.08, A - 5.27, .75),            # Finn; bajada cuando la pizza abre los ojos (35,35)
     (36.62, 2, .65),                   # Lena
     (40.60, D - 2.75, .85),            # góndola; bajada en «Dieselbe» (43,35)
     (44.12, 0, .55),                   # la abuela
     (49.02, B, .7),                    # la mesa llena
     (50.14, 4, .65),                   # a quién se lo mandas
     (55.33, A - 3.50, .95),            # contador; bajada cuando llega el 2027 (58,83)
     (63.45, A + 4.62, .45),            # cuenta atrás: la música se aparta
     (64.75, None),                     # cae el último copo
     (66.36, 0, .6),                    # encerrados
     (67.70, 5, .7),                    # quien mira, en 2027
     (70.56, B, .85),                   # sacudida
     (71.12, 3, .65),                   # Hallo 2027
     (74.45, None),                     # «Ach ja»
     (75.60, D - 1.75, .9)]             # Mamá; bajada en el desorden (77,35)
X = int(.05 * SR); N = int(DUR * SR); out = np.zeros((N + X, 2), np.float32)
for i, (t, s, *v) in enumerate(P):
    if s is None: continue
    e = P[i + 1][0] if i + 1 < len(P) else DUR; k = int(t * SR); seg = a[int(s * SR):int(s * SR) + int((e - t) * SR) + X] * (v[0] if v else 1); r = np.linspace(0, 1, X)[:, None]; assert s >= 0 and len(seg) >= int((e - t) * SR), (t, s)
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(1.0 * SR); out = out[:N]; out[-f:] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out * .5, -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(out * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
