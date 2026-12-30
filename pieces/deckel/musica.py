# python3 musica.py : MONTAGEM SETHRON (pedida por el usuario) montada sobre el vídeo de la piedra (deckel) → audio/musica-fondo.mp3
# Bajadas de la canción: A 20,93 · B 44,4 · D 99,25 (se miden solas). (t del vídeo, s de la canción o None = silencio, volumen)
import subprocess, numpy as np
from scipy.signal import butter, sosfiltfilt
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
g = np.abs(sosfiltfilt(butter(4, 120, 'low', fs=SR, output='sos'), a.mean(1))); H = 441; g = g[:len(g) // H * H].reshape(-1, H).max(1)
def baj(x0, x1): i0, i1 = int(x0 * 100), int(x1 * 100); s = g[i0:i1]; return (i0 + int(np.argmax(s > .55 * s.max()))) / 100
A, B, D = baj(19, 23), baj(43, 46.5), baj(97, 101); print('bajadas', A, B, D)
P = [(0, B - .2, .85),                      # gancho
     (24.83, 0, .75),                    # la noche: tock, tock, tock
     (30.56, A - 7.74, .9),              # Oskar dibuja; la bajada cae en «riesigen Dackel» (38,30)
     (43.38, 1, .75),                    # Opa, la gorra
     (48.64, B + 6, .9),                 # los agujeros encogen
     (53.59, 3, .8),                     # «HÖR AUF!»
     (56.10, None),                      # la noche sin golpes
     (59.03, D - 1.43, .95),             # la bajada cae en «Ohne Loch» (60,46)
     (63.30, None),                      # a oscuras
     (66.68, A - 2.72, .95),             # martillazos; la bajada cae en «krachte» (69,40)
     (72.76, None),                      # «Da begriff ich es»
     (73.55, 0, .75),
     (84.33, D - 2.16, .95),             # salta a la piedra; bajada al subir por las nubes (86,49)
     (87.40, None),                      # una lámpara, un martillo, un viejo
     (91.17, 1, .75),                    # Opa
     (102.32, None),                     # las manos
     (105.49, 2, .75),
     (108.49, A - 6.01, .95),            # coge el martillo; la bajada cae en «ein Hammer» (114,50)
     (121.84, B + 10, .9),               # el agujero enorme
     (127.30, None),                     # tres golpes en la pared
     (129.55, B - .04)]                  # siete mil contestan
X = int(.05 * SR); N = int(DUR * SR); out = np.zeros((N + X, 2), np.float32)
for i, (t, s, *v) in enumerate(P):
    if s is None: continue
    e = P[i + 1][0] if i + 1 < len(P) else DUR; k = int(t * SR); seg = a[int(s * SR):int(s * SR) + int((e - t) * SR) + X] * (v[0] if v else 1); r = np.linspace(0, 1, X)[:, None]; assert s >= 0 and len(seg) >= int((e - t) * SR), (t, s)
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(1.0 * SR); out = out[:N]; out[-f:] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out * .5, -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(out * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
