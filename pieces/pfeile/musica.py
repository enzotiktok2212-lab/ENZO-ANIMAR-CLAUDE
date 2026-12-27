# python3 musica.py : monta la música elegida por el usuario («MONTAGEM SETHRON», la de schach) → audio/musica-fondo.wav (la usa ton.sh)
# Golpes: arranque en la bajada · 71,07 Krall lo agarra · 73,07 la flecha se para (vuelve la intro) · 94,03 suben las 10.000 · 99,5 «Stille» · 102,1 brillan las estrellas
import subprocess, numpy as np, wave
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
DUR = 135.367; P = [(0, 45.0), (11.55, 0), (32.45, 88.0), (43.35, 10.3), (53.80, 0), (60.17, 88.0), (73.07, 0), (99.50, 42.4)]; X = int(.05 * SR); out = np.zeros((int(DUR * SR) + X, 2), np.float32)
for i, (t, s) in enumerate(P):
    e = P[i + 1][0] if i + 1 < len(P) else DUR; n = int((e - t) * SR) + X; seg = a[int(s * SR):int(s * SR) + n].copy(); r = np.linspace(0, 1, X)[:, None]
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    k = int(t * SR); m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(.9 * SR); e = int(DUR * SR); out[e - f:e] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out[:e] * .5, -1, 1)
w = wave.open('audio/musica-fondo.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes()); w.close(); print('ok', len(out) / SR)
