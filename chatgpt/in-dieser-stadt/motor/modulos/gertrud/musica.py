# python3 musica.py : MONTAGEM SETHRON (la de `schach`, velocidad original) montada sobre Gertrud → audio/musica-fondo.mp3
# Cada corte cae en un golpe de la historia. (t del vídeo, s de la canción o None = silencio, volumen de la parte suave)
import subprocess, numpy as np
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
P = [(0, 15.43),       # base; la bajada (20,93) cae en «Sie nennt sich Gertrud» (5,5)
     (59.2, 0, .8),        # de noche ante el espejo: parte suave
     (71.5, 87.55),    # feria; la bajada (99,25) cae en «Und Gertrud stand auf» (83,2)
     (88.3, None),     # «Die Musik blieb stehen»: se para de verdad
     (91.8, 0, .8),        # se inclina despacio: suave
     (100.9, None),    # «Stille»
     (101.4, 19.23),   # la bajada (20,93) cae en «Dann dreihundert Leute auf einmal» (103,1)
     (108.9, .6, .8),      # «Komisch war nur»: suave
     (117.3, 44.44),   # «Und ich hatte alle gerettet!»
     (120.1, .1, .8),      # «Nur mich holt nie jemand ab»: suave
     (130.8, 20.90)]   # giro final: «Von links nach rechts»
X = int(.05 * SR); N = int(DUR * SR); out = np.zeros((N + X, 2), np.float32)
for i, (t, s, *g) in enumerate(P):
    if s is None: continue
    e = P[i + 1][0] if i + 1 < len(P) else DUR; k = int(t * SR); seg = a[int(s * SR):int(s * SR) + int((e - t) * SR) + X] * (g[0] if g else 1); r = np.linspace(0, 1, X)[:, None]
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(.9 * SR); out = out[:N]; out[-f:] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out * .5, -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(out * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
