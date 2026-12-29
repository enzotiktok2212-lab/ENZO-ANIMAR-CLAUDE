# python3 musica.py : monta «MONTAGEM SETHRON» (la de schach, pedida por el usuario) sobre la historia → audio/musica-fondo.wav (la usa ton.sh)
# Bajadas de la canción: 20.93 · B · D (se miden solas). Cada una cae en un golpe del vídeo; las partes sin graves (0–10 y 88–98) van en lo triste y lo tenso.
import json, subprocess, numpy as np, wave
SR = 44100; a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/musica-sethron.mp3', '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.int16).reshape(-1, 2).astype(np.float32) / 32768
W = json.load(open('audio/words.json')); wt = lambda q, ab=0: next(w[0] for w in W if w[0] >= ab - .01 and w[2].strip('„“".,:!?').lower() == q.lower())
from scipy.signal import butter, sosfiltfilt
g = np.abs(sosfiltfilt(butter(4, 120, 'low', fs=SR, output='sos'), a.mean(1))); H = 441; g = g[:len(g) // H * H].reshape(-1, H).max(1)
def bajada(x0, x1): i0, i1 = int(x0 * 100), int(x1 * 100); s = g[i0:i1]; return (i0 + int(np.argmax(s > .55 * s.max()))) / 100
A, B, D = bajada(19, 23), bajada(43, 46.5), bajada(97, 101); print('bajadas', A, B, D)
DUR = json.load(open('pieza.json'))['dur']
rut, jetzt, tor, nacht, feuer = wt('brach', 17), wt('Jetzt', 107), wt('auf', 127.4), wt('Nacht', 165), wt('Feuer', 183)
P = [(0, B), (10.90, A - (rut - 10.90)),            # gancho con fuerza · el tobogán se parte = bajada
     (54.00, .0), (65.70, 88.0), (72.70, .0),       # olvida la voz de Opa · rey · abraza a la gallina
     (96.70, D - (jetzt - 96.70)),                  # «Jetzt!»: la gorra
     (123.25, B - (tor - 123.25)),                  # el silencio de la canción cae justo antes del portón
     (143.70, .0), (154.40, A - (nacht - 154.40)),  # el caballero deja la espada · se hace de noche
     (175.10, D - (feuer - 175.10)),                # se queda quieto · fuego de Manfred
     (187.20, .0), (201.70, .0), (211.90, .0)]      # perdón · final con Opa (sin graves)
X = int(.06 * SR); out = np.zeros((int(DUR * SR) + X, 2), np.float32)
for i, (t, s) in enumerate(P):
    e = P[i + 1][0] if i + 1 < len(P) else DUR; n = int((e - t) * SR) + X; assert s >= 0 and s + n / SR <= 136, (t, s, n / SR); seg = a[int(s * SR):int(s * SR) + n].copy(); r = np.linspace(0, 1, X)[:, None]
    if i: seg[:X] *= r
    if i + 1 < len(P): seg[-X:] *= 1 - r
    k = int(t * SR); m = min(len(seg), len(out) - k); out[k:k + m] += seg[:m]
f = int(1.6 * SR); e = int(DUR * SR); out[e - f:e] *= np.linspace(1, 0, f)[:, None]; out = np.clip(out[:e] * .5, -1, 1)
w = wave.open('audio/musica-fondo.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes()); w.close()
print('ok', round(len(out) / SR, 2), 's', [(round(t, 2), round(s, 2)) for t, s in P])
