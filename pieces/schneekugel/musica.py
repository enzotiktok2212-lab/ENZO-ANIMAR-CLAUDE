# python3 musica.py : TEMPOREX – Numbers (pedida por el usuario el 31-12-2026, a velocidad original) sobre Schneekugel → audio/musica-fondo.mp3
# La canción suena seguida y sin saltos; solo cambia el volumen: (t del vídeo, volumen, segundos que tarda en llegar). 0 = silencio dramático.
import subprocess, numpy as np
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-numbers.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
P = [(0, 1, 0),            # gancho
     (13.35, .8, .4),      # la ciudad y la bola
     (21.54, .95, .3),     # like y copo
     (30.08, .85, .3),     # Finn y la pizza
     (36.62, .75, .4),     # Lena
     (40.60, .95, .3),     # góndola
     (44.12, .6, .6),      # la abuela
     (49.02, .9, .2),      # la mesa llena
     (55.33, 1, .3),       # contador
     (63.45, .45, .3),     # cuenta atrás: la música se aparta
     (64.75, 0, .08),      # cae el último copo
     (66.36, .75, .25),    # encerrados
     (70.56, .95, .1),     # sacudida
     (71.12, .75, .4),     # Hallo 2027
     (74.45, 0, .08),      # «Ach ja»
     (75.60, 1, .05)]      # Mamá
N = int(DUR * SR); T = np.arange(N) / SR; x, y = [0], [P[0][1]]
for (t, v, d), (_, w, _) in zip(P[1:], P): x += [t, t + max(d, .01)]; y += [w, v]
f = int(1.0 * SR); out = a[:N] * np.interp(T, x, y)[:, None]; out[-f:] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out * .8, -1, 1)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(out * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
