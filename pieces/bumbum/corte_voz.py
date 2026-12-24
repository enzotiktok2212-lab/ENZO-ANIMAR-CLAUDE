# quita «a escova de banho» (28,84–29,82 s) de la voz ya recortada y de los tiempos de palabra (petición del usuario: palo normal)
import wave, json, numpy as np
A, B = 28.84, 29.82
w = wave.open('audio/voz-sin-silencios.wav'); p = w.getparams(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, p.nchannels).astype(np.float32); w.close(); assert abs(len(x) / p.framerate - 180.69) < .05, 'ya está cortada'
a, b, f = int(A * p.framerate), int(B * p.framerate), int(.008 * p.framerate); k = np.linspace(0, 1, f)[:, None]; y = np.concatenate([x[:a - f], x[a - f:a] * (1 - k) + x[b - f:b] * k, x[b:]])
o = wave.open('audio/voz-sin-silencios.wav', 'wb'); o.setparams(p); o.writeframes(y.astype(np.int16).tobytes()); o.close()
W = json.load(open('audio/words.json')); N = [q for q in W if not (A - .02 <= q[0] < B)]; assert [q[2] for q in W if q not in N] == ['a', 'escova', 'de', 'banho,'], [q[2] for q in W if q not in N]
for q in N:
    if q[0] >= B: q[0] = round(q[0] - (B - A), 3); q[1] = round(q[1] - (B - A), 3)
    elif q[1] > A: q[1] = A
json.dump(N, open('audio/words.json', 'w'), ensure_ascii=False); print(len(y) / p.framerate, len(N), [q for q in N if 27 < q[0] < 31])
