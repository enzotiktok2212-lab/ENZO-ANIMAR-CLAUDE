# python3 pfeif.py mezcla.wav salida.wav : pista propia del silbido de El Silbón (melodía inventada que sube nota a nota). Su VOLUMEN sigue la regla: fuerte = lejos, flojo = cerca.
import json, sys, subprocess, numpy as np, wave
SR = 44100; mix, out = sys.argv[1:3]; cues = json.load(open('audio/cues.json')); shots = json.load(open('audio/shots.json')); DUR = 105.3
rng = np.random.default_rng(4)
def pfiff(d, vib=.012, breath=.05, stop=None, trans=0):
    n = int(d * SR); t = np.arange(n) / SR; notes = np.array([0, 2, 3, 5, 7, 8, 11, 12]) + trans; k = np.minimum(t / d * 1.35, .9999) * len(notes); i = np.minimum(k.astype(int), len(notes) - 1); f0 = 880 * 2 ** (notes[i] / 12)
    a = np.exp(-1 / (.022 * SR)); f = np.empty(n); y = f0[0] * .94
    for j in range(n): y = a * y + (1 - a) * f0[j]; f[j] = y
    v = np.clip((t / d - .55) * 3, 0, 1); f *= 1 + vib * (.3 + v) * np.sin(2 * np.pi * 5.6 * t); f *= 1 - .05 * np.clip((t / d - .86) / .14, 0, 1)
    ph = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(ph) + .1 * np.sin(2 * ph) + .03 * np.sin(3 * ph); fr = k - i; x *= .72 + .28 * np.minimum(1, fr * 7) * (1 - .25 * fr)
    nz = rng.normal(0, 1, n); nz = np.diff(np.concatenate([[0], nz])); x = x + breath * nz * (.6 + .4 * np.sin(ph)); e = np.minimum(1, t / .05) * np.minimum(1, (d - t) / (.02 if stop else .22)); return x * e
def hall(x, wet, tail=2.6):
    n = int(tail * SR); ir = rng.normal(0, 1, n) * np.exp(-np.arange(n) / SR * 2.6); ir = np.convolve(ir, np.ones(5) / 5, 'same'); N = len(x) + n; y = np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(ir, N), N); y *= np.abs(x).max() / (np.abs(y).max() + 1e-9); z = np.zeros(N); z[:len(x)] = x; return z * (1 - wet * .5) + y * wet
# nombre: (nivel dB pico, duración máx, eco, aliento, transporte)
K = {'pf_laut': (-17.5, 1.9, .5, .03, 0), 'pf_fern': (-21, 1.6, .75, .02, 0), 'pf_mittel': (-19, 1.4, .5, .03, 0), 'pf_leise': (-26, 1.5, .55, .05, 0), 'pf_nah': (-24, 1.3, .12, .16, -5), 'pf_stopp': (-18, .92, .0, .06, 0)}
tr = np.zeros((int((DUR + 4) * SR), 2)); last = -9
for c in cues:
    if c['s'] not in K: continue
    db, d, wet, br, tp = K[c['s']]
    if c['t'] - last < .5 and c['s'] == lasts: continue
    s1 = next(b for a, b, *_ in shots if a - .001 <= c['t'] < b); nx = [q['t'] for q in cues if q['s'] in K and q['t'] > c['t'] + .3]; d = min(d, (nx[0] - c['t'] + .05) if nx else 9); d = max(.6, d)
    x = hall(pfiff(d, breath=br, trans=tp, stop=c['s'] == 'pf_stopp'), wet) if wet else pfiff(d, breath=br, stop=True); x *= 10 ** (db / 20) / np.abs(x).max(); i = int(c['t'] * SR); p = .5 + .18 * np.sin(c['t'] * 3); m = min(len(x), len(tr) - i); tr[i:i + m, 0] += x[:m] * np.sqrt(1 - p) * 1.3; tr[i:i + m, 1] += x[:m] * np.sqrt(p) * 1.3; last, lasts = c['t'], c['s']
i = int(96.94 * SR); tr[i:int(97.7 * SR)] = 0   # el silencio es de verdad
tr = tr[:int(DUR * SR)]; w = wave.open('/tmp/_pf.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(tr, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mix, '-i', '/tmp/_pf.wav', '-i', 'audio/voz-sin-silencios.wav', '-filter_complex', '[2:a]aresample=44100,aformat=channel_layouts=stereo,apad[k];[1:a][k]sidechaincompress=threshold=0.05:ratio=1.8:attack=20:release=200[p];[0:a][p]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.82[o]', '-map', '[o]', '-ar', '44100', out], check=True); print('silbidos listos')
