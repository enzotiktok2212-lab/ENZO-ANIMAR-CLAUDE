# mix.py <music dB> <sfx dB>: ducks music/effects under the voice (extra on words an effect would cover), writes renders/premix.wav, prints the real balance
import sys, json, wave, numpy as np
def rd(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; return x.reshape(-1, w.getnchannels())
N = int(48000 * 89.2); st = lambda x: np.pad(np.repeat(x, 2, 1) if x.shape[1] == 1 else x, ((0, max(0, N - len(x))), (0, 0)))[:N]
v, m, s = st(rd('voice/vo48.wav')), st(rd('renders/stem-music.wav')) * 10 ** (float(sys.argv[1]) / 20), st(rd('renders/stem-sfx-c.wav')) * 10 ** (float(sys.argv[2]) / 20)
W = json.load(open('voice/words_asr.json')); db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
def smooth(g, a, r):   # g sampled every 5 ms: fast down, slow up
    o = g.copy()
    for i in range(1, len(o)): k = a if g[i] < o[i - 1] else r; o[i] = o[i - 1] + (g[i] - o[i - 1]) * k
    return o
# quiet word endings: lift the voice there (up to +7 dB, never above -24 dB per word) so nothing is lost on a phone speaker
gv = np.zeros(N // 240)
for w in W: a, b = int(w['s'] * 48000), int(w['e'] * 48000); l = -24 - db(v[a:b]); gv[max(0, a // 240 - 2):b // 240 + 4] = np.maximum(gv[max(0, a // 240 - 2):b // 240 + 4], np.clip(l, 0, 7))
gv = np.convolve(gv, np.hanning(17) / np.hanning(17).sum(), 'same'); v = v * np.interp(np.arange(N), np.arange(len(gv)) * 240 + 120, 10 ** (gv / 20))[:, None]
H = 240; n = N // H; env = np.sqrt((v[:n * H].reshape(n, H, 2) ** 2).mean((1, 2))); talk = np.array([env[max(0, i - 12):i + 12].max() > 0.02 for i in range(n)])
gm = np.where(talk, -4.0, 0.0); gs = np.zeros(n)
for w in W:
    a, b = int(w['s'] * 48000), int(w['e'] * 48000); d = db(v[a:b]) - db(s[a:b]); need = 9 - d
    if need > 0: i, j = max(0, a // H - 3), min(n, b // H + 2); gs[i:j] = np.minimum(gs[i:j], -min(need, 16))
    needm = 10 - (db(v[a:b]) - db(m[a:b]) + 4)
    if needm > 0: i, j = max(0, a // H - 6), min(n, b // H + 4); gm[i:j] = np.minimum(gm[i:j], -4 - min(needm, 9))
up = lambda g: np.interp(np.arange(N), np.arange(n) * H + H / 2, 10 ** (g / 20))[:, None]
m *= up(smooth(gm, 0.3, 0.03)); s *= up(smooth(gs, 0.6, 0.12))
R = [(db(v[int(w['s'] * 48000):int(w['e'] * 48000)]) - db((m + s)[int(w['s'] * 48000):int(w['e'] * 48000)]), w['w'], round(w['s'], 1)) for w in W]; r = np.array([x[0] for x in R])
print('voice over everything: median %.1f, 10%% %.1f, min %.1f dB' % (np.median(r), np.percentile(r, 10), r.min()), sorted(R)[:8])
q = np.repeat(~talk, H); print('gaps: music %.1f, sfx %.1f, voice %.1f dB' % (db(m[:n * H][q]), db(s[:n * H][q]), db(v)))
x = v + m + s; pk = np.abs(x).max(); x = x / max(1, pk / 0.98); w = wave.open('renders/premix.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(48000); w.writeframes((x * 32767).astype(np.int16).tobytes()); print('peak before', round(float(pk), 2))
