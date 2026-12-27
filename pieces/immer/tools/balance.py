# how far the music + effects sit under the voice, per phrase (dB): python3 tools/balance.py <music dB> <sfx dB>
import sys, wave, numpy as np
from scipy.signal import resample_poly
def rd(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; x = x.reshape(-1, w.getnchannels()).mean(1); return x, w.getframerate()
v, sv = rd('voice/vo.wav'); v = resample_poly(v, 160, 147); m, _ = rd('renders/stem-music.wav'); s, _ = rd('renders/stem-sfx.wav')
n = int(48000 * 81.6); pad = lambda x: np.pad(x, (0, max(0, n - len(x))))[:n]; v, m, s = pad(v), pad(m) * 10 ** (float(sys.argv[1]) / 20), pad(s) * 10 ** (float(sys.argv[2]) / 20)
import json; W = json.load(open('voice/words_asr.json')); db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
R = []
for w in W: a, b = int(w['s'] * 48000), int(w['e'] * 48000); R.append((db(v[a:b]) - db(m[a:b] + s[a:b]), db(v[a:b]) - db(m[a:b]), w['w'], w['s']))
r = np.array([x[0] for x in R]); print('voice over everything: median %.1f dB, 10%% %.1f, min %.1f' % (np.median(r), np.percentile(r, 10), r.min())); print('voice over music: median %.1f dB' % np.median([x[1] for x in R]))
print('tightest:', ', '.join(f'{w}@{t:.1f} {d:.0f}' for d, _, w, t in sorted(R)[:16]))
