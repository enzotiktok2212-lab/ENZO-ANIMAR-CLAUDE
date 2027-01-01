# python3 musica.py : TEMPOREX – Numbers (pedida por el usuario), a velocidad original y seguida → audio/musica-fondo.mp3
# Solo se mueve el volumen: baja en la silla vacía y antes de cada «feijão», y vuelve en el golpe. (segundo, volumen)
import subprocess, numpy as np
from pieza import DUR
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-numbers.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
V = [(0, 1), (27.7, 1), (27.85, .35), (28.4, .9), (33.4, .9), (33.7, .75), (35.6, .75), (35.75, 1), (46.7, .9), (47.1, .18), (47.95, .12), (48.0, 1), (48.9, .9), (50.9, .7), (54.5, .7), (54.6, 1), (56.8, .9), (57.3, .16), (61.2, .14), (61.85, .95), (63.3, .9), (63.45, .15), (63.62, .9), (78.4, 1), (78.7, .55), (80.1, .55), (80.4, .15), (81.38, .15), (81.45, .8), (82.45, .5), (82.6, .9), (88.8, .85), (89.2, .6), (90.3, .55), (90.5, .12), (90.94, .10), (90.98, 1), (DUR, 1)]
N = int(DUR * SR); out = a[:N] * np.interp(np.arange(N) / SR, *zip(*V))[:, None]; f = int(1.0 * SR); out[-f:] *= np.linspace(1, 0, f)[:, None]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-i', '-', '-b:a', '224k', 'audio/musica-fondo.mp3'], input=(np.clip(out * .5, -1, 1) * 32767).astype('<i2').tobytes(), check=True); print('ok', len(out) / SR)
