# Synthesised emotional lo-fi score for «Devaneio excessivo» → voice/music.wav (44.1 kHz stereo)
# 80 BPM, Fmaj7 – G6 – Em7 – Am9. Sections follow the story (see LOG.md).
import numpy as np, soundfile as sf, os
from scipy.signal import lfilter, butter, fftconvolve
SR = 44100; DUR = 89.4; N = int(SR * DUR)
L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(3)
BPM = 80; BEAT = 60 / BPM; BAR = 4 * BEAT
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def lp(x, fc, o=2): b, a = butter(o, min(0.99, fc / (SR / 2))); return lfilter(b, a, x)
def hp(x, fc, o=2): b, a = butter(o, fc / (SR / 2), 'high'); return lfilter(b, a, x)
def put(x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    if i >= N: return
    j = min(N, i + len(x)); x = x[: j - i] * g
    L[i:j] += x * np.sqrt(0.5 * (1 - pan)); R[i:j] += x * np.sqrt(0.5 * (1 + pan))
def piano(m, dur=1.6, vel=0.5):
    n = int((dur + 0.6) * SR); t = np.arange(n) / SR; f = mtof(m); x = np.zeros(n)
    for k, a in [(1, 1), (2, 0.45), (3, 0.22), (4, 0.12), (5, 0.06)]:
        x += a * np.sin(2 * np.pi * f * k * t * (1 + 0.0004 * k)) * np.exp(-t * (1.6 + 0.9 * k))
    x *= np.minimum(1, t / 0.004); x[int(dur * SR):] *= np.linspace(1, 0, n - int(dur * SR))
    return x * vel
def bell(m, vel=0.3):
    n = int(2.5 * SR); t = np.arange(n) / SR; f = mtof(m)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t * 2.2) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 4) + 0.2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 7)
    return x * np.minimum(1, t / 0.002) * vel
def pad(notes, t0, t1, g=0.05, fc=1400):
    n = int((t1 - t0 + 1.5) * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for m in notes:
        for d in (-0.08, 0, 0.07): x += 2 * ((mtof(m) * 2 ** (d / 12) * t + rng.random()) % 1) - 1
    x = lp(x, fc, 2); e = np.minimum(1, t / 1.0) * np.minimum(1, np.maximum(0, (t1 - t0 + 1.5 - t)) / 1.5)
    return x * e * g
def kick(v=0.8):
    n = int(0.45 * SR); t = np.arange(n) / SR; f = 50 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8) * v
def snare(v=0.35):
    n = int(0.3 * SR); t = np.arange(n) / SR; x = hp(rng.standard_normal(n), 1500) * np.exp(-t * 16) + 0.5 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 20)
    return lp(x, 6000) * v
def hat(v=0.08):
    n = int(0.08 * SR); t = np.arange(n) / SR; return hp(rng.standard_normal(n), 7000) * np.exp(-t * 60) * v
CH = [  # (bass, chord tones)
    (41, [53, 57, 60, 64]),  # Fmaj7
    (43, [55, 59, 62, 64]),  # G6
    (40, [52, 55, 59, 62]),  # Em7
    (45, [57, 60, 64, 71]),  # Am9
]
MEL = [76, 74, 72, 71, 72, 74, 76, 79, 77, 76, 74, 72, 71, 72, 69, 71]
def section(t0, t1):
    return lambda t: t0 <= t < t1
drums_on = [(11.7, 29.5), (36.0, 72.36)]
sparse = [(29.5, 36.0), (72.36, 82.3)]
bells_on = [(47.7, 64.2), (82.3, 89)]
fast_arp = [(64.2, 72.36)]
inany = lambda t, ss: any(a <= t < b for a, b in ss)
b = 0; t = 0.0
while t < 88.8:
    bass, ch = CH[b % 4]
    sp = inany(t + 0.01, sparse)
    # pad
    put(pad(ch, t, t + BAR, g=0.035 if sp else 0.045, fc=900 if sp else 1500), t, 1, 0)
    # bass
    if not sp or t > 78.9: put(lp(piano(bass - 12, BAR * 0.9, 0.5), 400), t, 1.0)
    # piano arpeggio
    step = BEAT / 4 if inany(t + 0.01, fast_arp) else BEAT / 2
    k = 0; tt = t
    while tt < t + BAR - 1e-6:
        if sp and k % 2: tt += step; k += 1; continue
        m = ch[[0, 1, 2, 3, 2, 1][k % 6]] + (12 if k % 7 == 5 else 0)
        put(piano(m, 1.4, 0.18 if sp else 0.22), tt + rng.normal(0, 0.006), 1, (k % 3 - 1) * 0.35); tt += step; k += 1
    # drums
    if inany(t + 0.01, drums_on):
        for q in range(4):
            bt = t + q * BEAT
            if q in (0, 2): put(kick(0.55), bt)
            if q == 2 and b % 2 == 1: put(kick(0.35), bt + BEAT * 0.75)
            if q in (1, 3): put(snare(0.22), bt + 0.012)
            for h in range(2): put(hat(0.05 if h else 0.07), bt + h * BEAT / 2 + 0.01, 1, 0.3)
    # bells melody
    if inany(t + 0.01, bells_on):
        for q in range(4): put(bell(MEL[(b * 4 + q) % 16] + 12, 0.13), t + q * BEAT, 1, -0.3 + 0.2 * q)
    t += BAR; b += 1
# title swell and final swell (reverse-ish noise risers)
def riser(t0, d, g=0.12):
    n = int(d * SR); tt = np.arange(n) / SR; x = (0.5 * lp(rng.standard_normal(n), 1500) + 0.5 * hp(lp(rng.standard_normal(n), 7000), 2500) * (tt / d)) * (tt / d) ** 2 * g; put(x, t0, 1, 0)
riser(8.2, 1.5); riser(63.0, 1.2, 0.08); riser(81.0, 1.4, 0.1); riser(70.9, 1.45, 0.1)
# vinyl crackle
cr = np.zeros(N); idx = rng.integers(0, N, 2600); cr[idx] = rng.standard_normal(len(idx)) * 0.25; cr = hp(cr, 2000)
L += cr * 0.5; R += cr * 0.5
# reverb (simple convolution with decaying noise)
ir_n = int(2.2 * SR); ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR * 2.6); ir = lp(ir, 5000); ir /= np.abs(ir).sum() / 8
Lw = fftconvolve(L, ir)[:N]; Rw = fftconvolve(R, ir[::-1].copy() * 0 + np.roll(ir, 300))[:N]
L = 0.75 * L + 0.35 * Lw; R = 0.75 * R + 0.35 * Rw
# lo-fi tone + end fade
L = lp(L, 9000); R = lp(R, 9000)
fade = np.ones(N); k0 = int(87.6 * SR); fade[k0:] = np.linspace(1, 0, N - k0); L *= fade; R *= fade
m = max(np.abs(L).max(), np.abs(R).max()); L /= m * 1.12; R /= m * 1.12
here = os.path.dirname(os.path.abspath(__file__))
sf.write(os.path.join(here, '..', 'voice', 'music.wav'), np.stack([L, R], 1), SR)
print('music', DUR, 's')
