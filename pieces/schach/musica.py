# python3 musica.py : monta la música elegida por el usuario (MONTAGEM SETHRON, velocidad original) sobre el vídeo → audio/musica-fondo.wav
# Cortes colocados en golpes del vídeo: la bajada cae en «Domain Expansion!» (88,9), vuelve en «zersprang!» (128,7), calma en la despedida y subida con el trofeo (153,75).
import subprocess, numpy as np, wave
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
DUR = 156.4; P = [(0, 10.3), (128.70, 20.93), (139.55, 6.73), (153.75, 20.93)]; X = int(.05 * SR); out = np.zeros((int(DUR * SR) + X, 2), np.float32)
for i, (t, s) in enumerate(P):
    e = P[i + 1][0] if i + 1 < len(P) else DUR; n = int((e - t) * SR) + X; seg = a[int(s * SR):int(s * SR) + n].copy(); r = np.linspace(0, 1, X)[:, None]
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    k = int(t * SR); m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(.9 * SR); e = int(DUR * SR); out[e - f:e] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out[:e] * .5, -1, 1)
w = wave.open('audio/musica-fondo.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes()); w.close(); print('ok', len(out) / SR)
