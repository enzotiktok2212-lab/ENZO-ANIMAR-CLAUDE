# python3 musica.py : MONTAGEM SETHRON (pedida por el usuario) montada sobre Porquinho → audio/musica-fondo.mp3
# Bajadas de la canción: A 20,93 · B 44,4 · D 99,25 (se miden solas). (t del vídeo, s de la canción o None = silencio, volumen)
import subprocess, numpy as np
from scipy.signal import butter, sosfiltfilt
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
g = np.abs(sosfiltfilt(butter(4, 120, 'low', fs=SR, output='sos'), a.mean(1))); H = 441; g = g[:len(g) // H * H].reshape(-1, H).max(1)
def baj(x0, x1): i0, i1 = int(x0 * 100), int(x1 * 100); s = g[i0:i1]; return (i0 + int(np.argmax(s > .55 * s.max()))) / 100
A, B, D = baj(19, 23), baj(43, 46.5), baj(97, 101); print('bajadas', A, B, D)
P = [(0, B - .2),                       # gancho
     (12.09, 0, .75),                   # el cerdito glotón
     (18.02, A - 1.27, .9),             # la moneda gigante; bajada en «curte» (19,3)
     (25.33, 4, .7),                    # él solo con el bicho
     (27.39, None),                     # portazo
     (28.25, 6, .7),                    # nadie más lo ve
     (32.17, B, .8),                    # la chancla
     (33.51, 2, .6),                    # Duda
     (35.73, D - 1.54, .9),             # llega el novio; bajada con la suegra (37,27)
     (41.80, 0, .7),                    # Caio
     (46.84, None),                     # la tapa sube: silencio
     (48.00, B, .85),                   # feijão
     (48.95, 5, .55),                   # la abuela
     (56.90, None),                     # la silla vacía: sin música
     (61.80, B, .75),                   # la abuela en la puerta
     (63.40, None),                     # feijão otra vez
     (64.28, 3, .8),                    # 2027
     (69.47, A - 5.40, .9),             # rebobina; bajada cuando baja el 2027 (74,87)
     (78.50, A + 4.62, .45),            # cuenta atrás
     (80.24, None),                     # cae la última moneda
     (82.60, 0, .7),                    # portazo
     (84.62, D - 1.45, .85),            # la madre; bajada al girarse (86,07)
     (88.90, 2, .5),                    # el helado
     (90.27, None),                     # la tapa
     (90.96, B, .9)]                    # feijão
X = int(.05 * SR); N = int(DUR * SR); out = np.zeros((N + X, 2), np.float32)
for i, (t, s, *v) in enumerate(P):
    if s is None: continue
    e = P[i + 1][0] if i + 1 < len(P) else DUR; k = int(t * SR); seg = a[int(s * SR):int(s * SR) + int((e - t) * SR) + X] * (v[0] if v else 1); r = np.linspace(0, 1, X)[:, None]; assert s >= 0 and len(seg) >= int((e - t) * SR), (t, s)
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(1.0 * SR); out = out[:N]; out[-f:] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out * .5, -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(out * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
