# python3 musica.py : MONTAGEM SETHRON (pedida por el usuario) montada sobre «himmelstuer» → audio/musica-fondo.mp3
# Bajadas de la canción: A 20,93 · B 44,4 · D 99,25 (se miden solas). (t del vídeo, s de la canción o None = silencio, volumen)
import subprocess, numpy as np
from scipy.signal import butter, sosfiltfilt
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
g = np.abs(sosfiltfilt(butter(4, 120, 'low', fs=SR, output='sos'), a.mean(1))); H = 441; g = g[:len(g) // H * H].reshape(-1, H).max(1)
def baj(x0, x1): i0, i1 = int(x0 * 100), int(x1 * 100); s = g[i0:i1]; return (i0 + int(np.argmax(s > .55 * s.max()))) / 100
A, B, D = baj(19, 23), baj(43, 46.5), baj(97, 101); print('bajadas', A, B, D)
P = [(0, B - .1, .8),                       # gancho: el portón se abre
     (8.38, B + 8.4, .82),               # los cazadores
     (21.50, 0, .7),                     # papá se despide: suave
     (25.41, None),                      # el plato vacío: solo el reloj
     (26.70, A - 1.0, .95),              # la bajada cae en el tajo (27,70)
     (32.77, A + 5.1, .85),              # el portón se cierra
     (33.93, None),                      # el dedo; «Einer bleibt»
     (36.26, 1, .7),                     # Hanna
     (43.19, B - .55, .72),              # el empujón y la carrera
     (44.88, None),                      # «Sechzig Schwerter», solo
     (46.44, D - 3.7, .85),              # el puño baja, sube la tensión
     (50.10, None),                      # el puño se para: silencio
     (52.27, 0, .72),                    # el trozo tiembla
     (55.07, D - 5.69, .85),             # la espada; la bajada cae cuando encaja (60,76)
     (60.76, D, .98),
     (64.53, 2, .68),                    # el rey habla
     (65.76, None),                      # «Dein Papa»
     (67.43, B - .05, .95)]              # papá contra el portón, hasta el final
X = int(.05 * SR); N = int(DUR * SR); out = np.zeros((N + X, 2), np.float32)
for i, (t, s, *v) in enumerate(P):
    if s is None: continue
    e = P[i + 1][0] if i + 1 < len(P) else DUR; k = int(t * SR); seg = a[int(s * SR):int(s * SR) + int((e - t) * SR) + X] * (v[0] if v else 1); r = np.linspace(0, 1, X)[:, None]; assert s >= 0 and len(seg) >= int((e - t) * SR), (t, s)
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(1.0 * SR); out = out[:N]; out[-f:] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out * .5, -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(out * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
