# Synthesised cinematic score for «Se você fosse o Doutor Destino» → voice/music.wav (44.1 kHz stereo)
# Sections follow the story: hook, childhood, tragedy in the snow, youth/student pulse, explosion, forge, king march,
# hell duel, baby (tender), god emperor (grand), war & death (sad piano), rise and finale.
import numpy as np, soundfile as sf, json, os
from scipy.signal import lfilter, butter, fftconvolve
SR = 44100; DUR = 214.5; N = int(SR * DUR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def env(n, a, r, sus=1.0):
    e = np.ones(n) * sus; na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] = np.linspace(0, sus, na) if na < n else np.linspace(0, sus, n)[:n]
    if nr < n: e[-nr:] *= np.linspace(1, 0, nr)
    return e
def lp(x, fc, order=2): b, a = butter(order, min(0.99, fc / (SR / 2))); return lfilter(b, a, x)
def hp(x, fc, order=2): b, a = butter(order, fc / (SR / 2), 'high'); return lfilter(b, a, x)
def put(x, t, g=1.0, pan=0.0):
    i = int(t * SR); j = min(N, i + len(x)); x = x[: j - i] * g
    L[i:j] += x * np.sqrt(0.5 * (1 - pan)); R[i:j] += x * np.sqrt(0.5 * (1 + pan))
def saw(f, n, ph=0): t = np.arange(n) / SR; return 2 * ((f * t + ph) % 1) - 1
def pad(notes, t0, t1, g=0.12, bright=1200, a=1.2, r=1.5):
    n = int((t1 - t0 + r) * SR); x = np.zeros(n)
    for m in notes:
        for d in (-0.11, -0.05, 0, 0.06, 0.12): x += saw(mtof(m) * 2 ** (d / 12), n, rng.random())
    x = lp(x, bright, 2) / (len(notes) * 5); x *= env(n, a, r)
    put(x, t0, g, -0.3); put(np.roll(x, 400), t0, g, 0.3)
def choir(notes, t0, t1, g=0.1, a=1.5, r=2.0):
    n = int((t1 - t0 + r) * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for m in notes:
        f = mtof(m); vib = 1 + 0.006 * np.sin(2 * np.pi * 5.2 * t + rng.random() * 6)
        for h in range(1, 14):
            fh = f * h; amp = np.exp(-((fh - 700) / 300) ** 2) + 0.7 * np.exp(-((fh - 1150) / 350) ** 2) + 0.25 * np.exp(-((fh - 2600) / 500) ** 2) + 0.05
            x += amp * np.sin(2 * np.pi * fh * np.cumsum(vib) / SR + rng.random() * 6) / h ** 0.3
    x = x / (len(notes) * 4) * env(n, a, r); put(x, t0, g, -0.4); put(np.roll(x, 700), t0, g, 0.4)
def piano(m, t, g=0.18, dur=2.5, pan=0):
    n = int(dur * SR); tt = np.arange(n) / SR; f = mtof(m); x = np.zeros(n)
    for h in range(1, 9): x += np.sin(2 * np.pi * f * h * (1 + 0.0004 * h * h) * tt) * np.exp(-tt * (1.2 + h * 0.8)) / h ** 1.1
    x[: 60] *= np.linspace(0, 1, 60); put(x * 0.5, t, g, pan)
def pluck(m, t, g=0.08, dur=0.35, bright=2500, pan=0):
    n = int(dur * SR); x = saw(mtof(m), n) * np.exp(-np.arange(n) / SR * 9); x = lp(x, bright); put(x, t, g, pan)
def sub(m, t0, t1, g=0.18):
    n = int((t1 - t0) * SR); x = np.sin(2 * np.pi * mtof(m) * np.arange(n) / SR) * env(n, 0.05, 0.3); put(x, t0, g)
def taiko(t, g=0.5, f0=90, pan=0):
    n = int(0.9 * SR); tt = np.arange(n) / SR; f = f0 * np.exp(-tt * 6) + 42
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 5) + lp(rng.standard_normal(n), 900) * np.exp(-tt * 30) * 0.6
    put(x, t, g, pan)
def snare(t, g=0.15): n = int(0.25 * SR); tt = np.arange(n) / SR; x = hp(rng.standard_normal(n), 1500) * np.exp(-tt * 22); put(x, t, g)
def brass(notes, t, dur=0.8, g=0.12):
    n = int(dur * SR); x = np.zeros(n)
    for m in notes:
        for d in (-0.06, 0, 0.07): x += saw(mtof(m) * 2 ** (d / 12), n)
    e = env(n, 0.04, 0.35); x = x / (len(notes) * 3)
    # opening filter: blockwise
    y = np.zeros(n); B = 2048
    for i in range(0, n, B): fc = 600 + 2600 * np.exp(-i / SR * 3); y[i:i + B] = lp(x[i:i + B], fc)
    put(y * e, t, g, -0.2); put(np.roll(y * e, 300), t, g, 0.2)
def boom(t, g=0.8):
    n = int(3.5 * SR); tt = np.arange(n) / SR; x = np.sin(2 * np.pi * np.cumsum(55 * np.exp(-tt * 1.5) + 30) / SR) * np.exp(-tt * 1.3)
    x += lp(rng.standard_normal(n), 400) * np.exp(-tt * 3) * 0.7; put(x, t, g)
def riser(t0, t1, g=0.2):
    n = int((t1 - t0) * SR); tt = np.arange(n) / SR; u = tt / tt[-1]
    x = hp(rng.standard_normal(n), 300) * u ** 2; x2 = saw(1, n) * 0
    f = 80 + 700 * u ** 2; x2 = np.sin(2 * np.pi * np.cumsum(f) / SR) * u ** 2 * 0.5
    y = np.zeros(n); B = 4096
    for i in range(0, n, B): y[i:i + B] = lp(x[i:i + B], 400 + 6000 * u[min(i, n - 1)] ** 2)
    put((y * 0.6 + x2), t0, g)
def heartbeat(t, g=0.35): taiko(t, g, 70); taiko(t + 0.22, g * 0.7, 60)

Dm = [50, 53, 57]; Bb = [46, 50, 53]; F = [45, 48, 53]; C = [48, 52, 55]; Gm = [43, 50, 55]; A = [45, 49, 52]
PROG = [Dm, Bb, F, C]; PROG2 = [Dm, Gm, Bb, A]
# ---- A: hook 0–8.1 ----
boom(0.0, 0.7); pad([38, 45, 50], 0, 8.1, 0.14, 700); choir([62, 65, 69], 0.4, 8.0, 0.09); sub(38, 0, 8.1, 0.12)
for k in range(5): heartbeat(1.2 + k * 1.3, 0.25)
boom(5.1, 0.5)
# ---- B: childhood 8.1–30.5 (gentle arpeggio, darker from 23 s) ----
beat = 60 / 76; t = 8.1; i = 0
while t < 30.4:
    ch = PROG[(i // 8) % 4]; notes = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 24]
    piano(notes[i % 4], t, 0.13, 2.0, (-0.3, 0.3)[i % 2]); t += beat / 2; i += 1
for k, ch in enumerate(PROG * 2):
    t0 = 8.1 + k * beat * 4
    if t0 < 30.4: pad([c - 12 for c in ch] + ch[:1], t0, min(30.5, t0 + beat * 4 + 0.2), 0.09, 900, 0.6, 0.8)
pad([38, 41, 44], 23.2, 30.5, 0.1, 500); choir([50, 53, 56], 23.2, 30.5, 0.06); boom(25.3, 0.4); boom(28.8, 0.5)
# ---- C: tragedy in the snow 30.5–55.7 ----
for k, ch in enumerate([Dm, Bb, Gm, A, Dm, Bb, Gm, A]):
    t0 = 30.5 + k * 3.15; pad([c for c in ch] + [ch[0] - 12], t0, t0 + 3.3, 0.12, 1000, 0.8, 1.0)
for k in range(10): heartbeat(32.7 + k * 0.9, 0.2)
for k in range(8): piano([69, 65, 62, 64, 65, 64, 62, 61][k], 38.4 + k * 1.3, 0.12, 2.4)
riser(46.8, 50.0, 0.15); boom(50.05, 0.6); taiko(50.05, 0.6); brass([50, 57, 62], 50.05, 2.0, 0.12)
for k in range(8): taiko(52.6 + k * 0.38, 0.35 + 0.04 * k)
# ---- D: youth & student pulse 55.7–88.0 ----
bpm = 104; b = 60 / bpm; t = 55.7; i = 0
while t < 87.4:
    ch = PROG[(i // 16) % 4]; pluck(ch[i % 3] + 24 + (12 if i % 8 == 7 else 0), t, 0.07, 0.3, 2200 + 1500 * ((t - 55.7) / 32), (-0.4, 0.4)[i % 2])
    if i % 4 == 0: sub(ch[0] - 12, t, t + b * 2, 0.1)
    if t > 66 and i % 8 == 4: snare(t, 0.08)
    if t > 74 and i % 4 == 0: taiko(t, 0.25)
    t += b / 2; i += 1
for k in range(8): t0 = 55.7 + k * b * 8; pad(PROG[k % 4], t0, t0 + b * 8, 0.07, 1400, 0.4, 0.6) if t0 < 87 else None
riser(84.2, 87.6, 0.2)
boom(88.05, 1.0); taiko(88.05, 0.8); brass([38, 45, 50], 88.05, 2.5, 0.14)
# ---- E: exile, forge 88–110 ----
pad([38, 45, 48], 89.0, 107.6, 0.1, 600, 2.0, 1.0); choir([57, 60, 64], 92.4, 102.6, 0.05)
for k in range(10): piano([62, 60, 57, 55, 57, 60, 62, 64][k % 8], 92.4 + k * 0.9, 0.09, 2.0)
riser(104.0, 107.55, 0.25); boom(107.62, 1.0); brass([50, 57, 62, 65], 107.62, 2.4, 0.18); taiko(107.62, 0.9)
# ---- F: the king's march 110–137 ----
b = 60 / 92; t = 110.1; i = 0
while t < 136.7:
    if i % 4 in (0, 3) or (i % 8 == 6): taiko(t, 0.42, 85, -0.2 if i % 2 else 0.2)
    if i % 2 == 1: snare(t, 0.06)
    ch = PROG2[(i // 8) % 4]; pluck(ch[i % 3] + 12, t, 0.05, 0.25, 1500)
    if i % 8 == 0: brass([c + 12 for c in ch], t, b * 1.6, 0.1); sub(ch[0] - 12, t, t + b * 8, 0.12)
    t += b; i += 1
for k in range(8): t0 = 110.1 + k * b * 8; pad(PROG2[k % 4], t0, t0 + b * 8, 0.08, 1100, 0.4, 0.6) if t0 < 136 else None
choir([62, 65, 69], 126.8, 136.6, 0.08); boom(130.3, 0.5); boom(132.0, 0.6); brass([50, 57, 62], 134.9, 2.0, 0.14)
# ---- G: hunger for power, Valeria, the baby 137–152.4 ----
pad([38, 44, 50], 136.8, 143.9, 0.12, 500); choir([56, 59, 62], 138.8, 143.9, 0.09); boom(138.85, 0.6); for_ = [taiko(138.9 + k * 0.5, 0.3) for k in range(10)]
pad([50, 54, 57], 143.9, 152.4, 0.09, 1300, 1.0, 1.0)
for k, m in enumerate([66, 69, 74, 73, 69, 71, 69, 66, 64, 66, 69, 74]): piano(m, 144.0 + k * 0.7, 0.13, 2.2)
for k in range(5): heartbeat(144.2 + k * 0.85, 0.18)
# ---- H: god emperor, sorcerer supreme, emperor of the world 152.4–171.6 ----
b = 60 / 84; t = 152.4; i = 0
while t < 171.6:
    if i % 4 == 0: taiko(t, 0.5, 80)
    if i % 8 == 6: taiko(t, 0.35, 95)
    if i % 8 == 0: ch = [Dm, F, C, Bb][(i // 8) % 4]; brass([c + 12 for c in ch], t, b * 3, 0.1); sub(ch[0] - 12, t, t + b * 8, 0.13)
    t += b; i += 1
choir([62, 65, 69, 74], 152.4, 171.6, 0.1, 1.0, 1.5); pad([50, 57, 62], 152.4, 171.6, 0.08, 1500)
boom(152.4, 0.7); boom(162.1, 0.7); boom(165.8, 0.6)
# ---- I: final war & death 171.6–193.8 ----
for k in range(12): taiko(171.7 + k * 0.38, 0.45 + 0.02 * k)
brass([50, 56, 62], 171.7, 1.5, 0.14); boom(173.9, 0.8)
pad([50, 53, 57], 176.0, 188.0, 0.1, 900, 1.5, 2.0); choir([62, 65, 69], 178.2, 188.0, 0.07)
for k, m in enumerate([74, 72, 69, 67, 69, 65, 64, 62, 65, 64, 62, 61, 62]): piano(m, 176.1 + k * 0.92, 0.14, 2.6)
piano(62, 189.0, 0.16, 4); piano(57, 189.9, 0.14, 4); piano(65, 190.7, 0.14, 4); piano(62, 192.2, 0.16, 4)
pad([50, 53, 57], 189.0, 193.8, 0.07, 700, 1.0, 1.0)
# ---- J: rise & finale 193.8–214 ----
riser(193.8, 196.9, 0.3); boom(196.95, 1.0); brass([50, 57, 62, 65], 196.95, 2.0, 0.18)
b = 60 / 120; t = 196.95; i = 0
while t < 210.7:
    if i % 2 == 0: taiko(t, 0.45, 90)
    if i % 4 == 2: snare(t, 0.12)
    ch = PROG[(i // 8) % 4]; pluck(ch[i % 3] + 24, t, 0.06, 0.25, 3000)
    if i % 8 == 0: brass([c + 12 for c in ch], t, b * 3, 0.11); sub(ch[0] - 12, t, t + b * 8, 0.13)
    t += b / 1; i += 1
choir([62, 65, 69, 74], 196.95, 210.6, 0.09); pad([50, 57, 62], 196.95, 213.5, 0.08, 1600)
boom(206.05, 0.7); boom(210.72, 0.9); brass([50, 57, 62, 65], 210.72, 3.0, 0.18); taiko(210.72, 0.8)
# ---- reverb & master ----
ir_n = int(2.6 * SR); ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR * 2.2); ir = lp(ir, 5000); ir /= np.sqrt((ir ** 2).sum())
L2 = L + 0.35 * fftconvolve(L, ir)[:N]; R2 = R + 0.35 * fftconvolve(R, np.roll(ir, 900))[:N]
m = np.stack([L2, R2], 1); m = np.tanh(m * 1.3) / 1.3; m /= np.abs(m).max() / 0.89
sf.write(os.path.join(os.path.dirname(__file__), '..', 'voice', 'music.wav'), m.astype(np.float32), SR)
print('music', m.shape[0] / SR, 's')
