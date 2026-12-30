# python3 musica.py : MONTAGEM SETHRON (pedida por el usuario) montada sobre Fangen → audio/musica-fondo.mp3
# Bajadas de la canción: A 20,93 · B 44,4 · D 99,25 (se miden solas). (t del vídeo, s de la canción o None = silencio, volumen)
import subprocess, numpy as np
from scipy.signal import butter, sosfiltfilt
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
g = np.abs(sosfiltfilt(butter(4, 120, 'low', fs=SR, output='sos'), a.mean(1))); H = 441; g = g[:len(g) // H * H].reshape(-1, H).max(1)
def baj(x0, x1): i0, i1 = int(x0 * 100), int(x1 * 100); s = g[i0:i1]; return (i0 + int(np.argmax(s > .55 * s.max()))) / 100
A, B, D = baj(19, 23), baj(43, 46.5), baj(97, 101); print('bajadas', A, B, D)
P = [(0, B - .2),                        # gancho
     (26.03, A - 4.35, .9),              # el tren; la bajada cae en «Viermal» (30,38)
     (44.40, None),
     (65.58 - A, 0, .8),                 # Mamá: solo la parte sin graves; la bajada cae en el colegio (65,58)
     (72.70, D - 2.50, .95),             # el espejo; bajada en «nur vier Fingern» (75,20)
     (79.10, None),                      # suena el teléfono
     (80.30, 0, .7),                     # la llamada
     (84.67, A - 6.43, .9),              # el columpio; bajada en «Justin» (91,10)
     (97.60, None),                      # «Noch ein Schritt»
     (98.41, 2, .7),                     # «für meine Oma»
     (102.09, D - 2.16, .9),             # el sombrero; bajada en las puertas cerradas (104,25)
     (107.40, 3, .75),                   # Frau Krüger
     (116.19, B),                        # 23:38
     (124.60, None),                     # «seine Hand zitterte»
     (126.77, 0, .8),                    # Mamá entendida
     (129.60, B),                        # corre
     (137.50, A - 2.13, .95),            # 23:57; bajada en la puerta (139,63)
     (142.45, None),                     # «Papa. Warum ich?»
     (143.62, 1, .75),                   # escalera, «Bitte, Jule», risa y llanto
     (152.20, None),
     (152.60, 5, .8),                    # guante amarillo y nota
     (163.55, None),
     (163.99, 0, .85),                   # GIRO: Papá estaba «dran»
     (172.40, None),                     # «Nichts»
     (173.13, A - 9.34, .8)]             # final; la bajada cae en Mamá (182,47)
X = int(.05 * SR); N = int(DUR * SR); out = np.zeros((N + X, 2), np.float32)
for i, (t, s, *v) in enumerate(P):
    if s is None: continue
    e = P[i + 1][0] if i + 1 < len(P) else DUR; k = int(t * SR); seg = a[int(s * SR):int(s * SR) + int((e - t) * SR) + X] * (v[0] if v else 1); r = np.linspace(0, 1, X)[:, None]; assert s >= 0 and len(seg) >= int((e - t) * SR), (t, s)
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(1.0 * SR); out = out[:N]; out[-f:] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out * .5, -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(out * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
