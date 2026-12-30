# python3 musica.py : MONTAGEM SETHRON (pedida por el usuario; la de `schach`, velocidad original) montada sobre Hunger → audio/musica-fondo.mp3
# Bajadas de la canción: A 20,93 · B 44,4 · D 99,25 (se miden solas). Cada una cae en un golpe; las partes sin graves (0–20 y 88–99) van en lo triste y lo tenso. (t del vídeo, s de la canción o None = silencio, volumen)
import subprocess, numpy as np
from scipy.signal import butter, sosfiltfilt
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
g = np.abs(sosfiltfilt(butter(4, 120, 'low', fs=SR, output='sos'), a.mean(1))); H = 441; g = g[:len(g) // H * H].reshape(-1, H).max(1)
def baj(x0, x1): i0, i1 = int(x0 * 100), int(x1 * 100); s = g[i0:i1]; return (i0 + int(np.argmax(s > .55 * s.max()))) / 100
A, B, D = baj(19, 23), baj(43, 46.5), baj(97, 101); print('bajadas', A, B, D)
P = [(0, B - .2),                        # el rayo del gancho (0,2)
     (26.27, A - 20.53, .85),            # cumpleaños y plato de mamá: suave; la bajada cae en «Dann kam der Ausflug» (46,8)
     (58.34, D - 10.22, .95),            # plato vacío, manos y cara pegadas: tensión; la bajada cae cuando vuela el techo (68,56)
     (83.09, None),                      # «Aber … ich bin doch hier»: silencio
     (84.20, 0, .8),                     # lo oyeron y se fueron
     (86.15, A),                         # tres rayos
     (91.20, A - 12.37, .95),            # el estómago habla; la bajada cae en el mordisco (103,57)
     (105.21, None),                     # «ganz still in mir»: silencio de verdad
     (107.73, 0, .8),                    # llora · GIRO 1: Marie Sommer
     (112.89, D - 7.82, .95),            # abre los ojos; la bajada cae al encenderse la ciudad (120,71)
     (128.66, None),                     # «Äh … Bio … Björn»
     (130.0, B),                         # «Ich heiße Piet»
     (136.70, A - 5.45, .95),            # la amenaza; la bajada cae con los pelos de punta (142,15)
     (155.82, 0, .8),                    # la cena con mamá · GIRO 2
     (168.54, 0, .8)]                    # «Da verstand ich es» → final
X = int(.05 * SR); N = int(DUR * SR); out = np.zeros((N + X, 2), np.float32)
for i, (t, s, *v) in enumerate(P):
    if s is None: continue
    e = P[i + 1][0] if i + 1 < len(P) else DUR; k = int(t * SR); seg = a[int(s * SR):int(s * SR) + int((e - t) * SR) + X] * (v[0] if v else 1); r = np.linspace(0, 1, X)[:, None]; assert s >= 0 and len(seg) >= int((e - t) * SR), (t, s)
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
# huecos de −3 dB en las frases más bajas de la voz
T = np.arange(N + X) / SR; h = np.ones(N + X, np.float32)
for u, v in [(9.5, 10.85), (25.4, 26.2), (71.8, 72.6), (130.85, 131.45), (144.6, 145.35)]: h -= .3 * np.clip(np.minimum((T - u + .1) / .1, (v + .1 - T) / .1), 0, 1).astype(np.float32)
out *= h[:, None]
f = int(1.6 * SR); out = out[:N]; out[-f:] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out * .5, -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(out * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
