# Efectos de sonido sintetizados + mezcla final.
# python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.mp3 renders/mezcla.wav
import json, sys, subprocess, numpy as np, wave, hashlib

SR = 44100
def T(d): return np.arange(int(d * SR)) / SR
def env(d, a=0.005, r=0.2, hold=0.0):
    t = T(d); e = np.minimum(1, t / max(a, 1e-4)); dec = np.clip((t - a - hold) / max(r, 1e-4), 0, None)
    return e * np.exp(-dec * 4.6) if r > 0 else e
def adsr(d, a, s_end):
    t = T(d); e = np.minimum(1, t / a); return e * np.clip((d - t) / max(s_end, 1e-3), 0, 1)
def noise(d, seed=0): return np.random.default_rng(seed).normal(0, 1, int(d * SR))
try:   # filtros rápidos (mismo resultado); sin scipy/numba usa el bucle de siempre
    from scipy.signal import lfilter as _lf
except Exception: _lf = None
try:
    from numba import njit as _nj
except Exception: _nj = lambda f: f
@_nj
def _lpv(x, a):
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s = (1 - a[i]) * x[i] + a[i] * s; y[i] = s
    return y
@_nj
def _svf(x, g, q):
    y = np.empty_like(x); lo = 0.0; band = 0.0
    for i in range(len(x)): f = g[i]; hi = x[i] - lo - band / q; band += f * hi; lo += f * band; y[i] = band
    return y
def lp(x, fc):   # paso bajo de 1 polo (fc puede ser array)
    x = np.asarray(x, float)
    if np.ndim(fc) == 0 and _lf is not None: a = float(np.exp(-2 * np.pi * float(fc) / SR)); return _lf([1 - a], [1, -a], x)
    return _lpv(x, np.exp(-2 * np.pi * np.array(np.broadcast_to(np.asarray(fc, float), x.shape)) / SR))
def hp(x, fc): return x - lp(x, fc)
def bp(x, lo, hi): return hp(lp(x, hi), lo)
def svf_bp(x, fc, q=4.0):   # paso banda resonante (filtro de estado variable)
    fc = np.broadcast_to(np.asarray(fc, float), x.shape); return _svf(np.asarray(x, float), 2 * np.sin(np.pi * np.minimum(fc, SR / 6) / SR), float(q))
def sine(f, d, ph=0):
    f = np.broadcast_to(np.asarray(f, float), (int(d * SR),)); return np.sin(2 * np.pi * np.cumsum(f) / SR + ph)
def saw(f, d):
    f = np.broadcast_to(np.asarray(f, float), (int(d * SR),)); p = (np.cumsum(f) / SR) % 1; return 2 * p - 1
def norm(x, p=1.0): m = np.max(np.abs(x)) + 1e-9; return x / m * p
def cat(*xs): return np.concatenate(xs)
def pad(x, d): n = int(d * SR); return np.pad(x, (0, max(0, n - len(x))))[:max(n, len(x))]
def at(dst, x, t):
    i = int(t * SR); j = min(len(dst), i + len(x))
    if i < len(dst) and j > i: dst[i:j] += x[:j - i]
def glide(f0, f1, d, curve=1.0): k = T(d) / d; return f0 + (f1 - f0) * k ** curve

# ---------- familias ----------
def whoosh(d=0.45, up=False, lo=300, hi=3000, seed=1):
    n = noise(d, seed); k = T(d) / d; fc = lo + (hi - lo) * (k if up else (1 - k) ** 0.7 * 0 + np.sin(np.pi * k)) ; return norm(svf_bp(n, fc, 1.2) * np.sin(np.pi * k) ** 1.5)
def impact(d=0.6, f0=110, f1=38, click=0.6, seed=2):
    t = T(d); body = sine(glide(f0, f1, d, 0.4), d) * np.exp(-t * 7); n = lp(noise(d, seed), 1800) * np.exp(-t * 30) * click
    return norm(np.tanh((body + n) * 2.2))
def braam(d=1.6, seed=3):
    t = T(d); f = 55; x = sum(saw(f * m * (1 + 0.003 * i), d) for i, m in enumerate([1, 1.5, 2, 3]))
    x = lp(x, 900 + 1500 * np.exp(-t * 2)) * adsr(d, 0.02, 0.9); sub = sine(glide(60, 40, d), d) * np.exp(-t * 2.5)
    return norm(np.tanh((x * 0.6 + sub) * 2.5) + impact(0.5) * 0.5 * np.pad(np.ones(1), (0, 0))[0])
def riser(d=2.0, seed=4):
    k = T(d) / d; n = svf_bp(noise(d, seed), 400 + 6000 * k ** 2, 2.0) * k ** 2
    tone = sum(sine(glide(180 * m, 720 * m, d, 2), d) for m in (1, 1.5, 2.01)) * k ** 2.2 * 0.4
    trem = 1 + 0.3 * np.sin(2 * np.pi * (4 + 14 * k) * T(d))
    return norm((n + tone) * trem)
def bell(f=880, d=1.6, inh=(1, 2.76, 5.4, 8.93), dec=2.5):
    t = T(d); return norm(sum(sine(f * r, d) * np.exp(-t * dec * (1 + i * 0.6)) / (1 + i) for i, r in enumerate(inh)))
def ding(f=1568, d=0.9): return norm(bell(f, d, (1, 2.0, 3.01, 4.2), 3.5))
def click(d=0.03, f=3000, seed=5): t = T(d); return norm(bp(noise(d, seed), f * 0.5, f * 1.5) * np.exp(-t * 300))
def tick(f=2500, seed=6): return norm(cat(click(0.025, f, seed), np.zeros(int(0.02 * SR))) + 0)
def coins(n=7, d=0.9, seed=7):
    r = np.random.default_rng(seed); out = np.zeros(int(d * SR))
    for i in range(n): at(out, bell(r.uniform(2500, 5200), 0.25, (1, 2.4, 3.9), 14) * r.uniform(.4, 1), r.uniform(0, d - 0.3))
    return norm(out)
def cash(seed=8): out = np.zeros(int(1.0 * SR)); at(out, click(0.05, 1500, seed) * 0.8, 0); at(out, click(0.04, 900, seed + 1) * 0.7, 0.07); at(out, ding(2093, 0.8), 0.12); at(out, coins(5, 0.6, seed) * 0.5, 0.18); return norm(out)
def steps(n=4, gap=0.32, d=None, heavy=False, seed=9, hoof=False):
    d = d or n * gap + 0.3; out = np.zeros(int(d * SR)); r = np.random.default_rng(seed)
    for i in range(n):
        s = impact(0.18, 160 if heavy else 260, 80, 1.2, seed + i) if not hoof else click(0.06, 1800, seed + i)
        at(out, s * r.uniform(.6, 1), i * gap + r.uniform(0, 0.03))
    return norm(out)
def creak(d=0.8, f=420, seed=10):
    t = T(d); f_ = f * (1 + 0.15 * np.sin(2 * np.pi * 3 * t)) * (1 + 0.04 * noise(d, seed)[:len(t)] * 0)
    x = saw(f_, d) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 37 * t))) ; return norm(svf_bp(x, 1200, 3) * adsr(d, 0.05, 0.2))
def voice(f0s, vowels, d, breath=0.15, seed=11, vib=0.0):
    # síntesis por formantes: f0 (curva) + vocales [(F1,F2,F3)] interpoladas
    t = T(d); f0 = np.interp(t, np.linspace(0, d, len(f0s)), f0s) * (1 + vib * np.sin(2 * np.pi * 5.5 * t))
    src = saw(f0, d) * 0.7 + noise(d, seed) * breath
    F = np.array(vowels, float); idx = np.linspace(0, d, len(F))
    out = sum(svf_bp(src, np.interp(t, idx, F[:, j]), 6 + j * 2) / (1 + j) for j in range(3))
    return norm(out * adsr(d, 0.06, 0.25))
A, O, E, I_, U, M = (800, 1200, 2500), (500, 850, 2500), (550, 1850, 2500), (300, 2200, 2900), (320, 800, 2400), (250, 900, 2200)
def yawn(f=180, d=1.4, seed=12): return voice([f * 1.3, f * 1.2, f, f * 0.8, f * 0.6], [E, A, A, O, U], d, 0.3, seed)
def laugh(f=130, n=5, d=None, seed=13):
    d = d or n * 0.18 + 0.2; out = np.zeros(int(d * SR))
    for i in range(n): at(out, voice([f * (1.1 - i * 0.03), f * (0.95 - i * 0.03)], [A, A], 0.14, 0.5, seed + i), i * 0.18)
    return norm(out)
def snore(d=1.6, seed=14):
    t = T(d); inh = lp(noise(d, seed), 700) * np.sin(np.pi * np.clip(t / (d * 0.55), 0, 1)) * (t < d * 0.55)
    rattle = saw(55 + 10 * np.sin(2 * np.pi * 0.5 * t), d) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 28 * t))) * (t < d * 0.55)
    exh = lp(noise(d, seed + 1), 1500) * np.sin(np.pi * np.clip((t - d * 0.6) / (d * 0.4), 0, 1)) * (t >= d * 0.6) * 0.5
    return norm(lp(rattle, 600) * 0.8 + inh + exh)
def music_box(notes, step=0.28, d=None, f0=523.25):
    d = d or len(notes) * step + 1.2; out = np.zeros(int(d * SR))
    for i, n in enumerate(notes):
        if n is None: continue
        at(out, bell(f0 * 2 ** (n / 12), 1.2, (1, 3.0, 5.9, 9.1), 3.2), i * step)
    return norm(out)
BRAHMS = [4, 4, 7, None, 4, 4, 7, None, 4, 7, 12, 11, 9, 9, 7, None, 2, 4, 5, 2, 2, 4, 5, None]   # "Guten Abend, gut' Nacht"
def chord_pad(fs, d, a=0.4, r=0.6, bright=2500):
    x = sum(saw(f * (1 + 0.004 * (i % 3 - 1)), d) for i, f in enumerate(fs)); return norm(lp(x, bright) * adsr(d, a, r))
def chirps(n=5, d=1.2, seed=15):
    r = np.random.default_rng(seed); out = np.zeros(int(d * SR))
    for i in range(n): dd = r.uniform(.06, .12); at(out, sine(glide(r.uniform(3000, 4000), r.uniform(4500, 6500), dd), dd) * np.sin(np.pi * T(dd) / dd), r.uniform(0, d - .15))
    return norm(out)
def crowd(d=1.5, seed=16, f=200, n=8, excited=False):
    r = np.random.default_rng(seed); out = np.zeros(int(d * SR))
    for i in range(n):
        ff = f * r.uniform(.7, 1.6); dd = r.uniform(.4, d)
        v = voice([ff, ff * (1.3 if excited else 1.0), ff * 0.9], [A, E, O] if i % 2 else [O, A, E], dd, 0.4, seed + i, 0.02); at(out, v * r.uniform(.4, 1), r.uniform(0, d - dd))
    return norm(out + lp(noise(d, seed), 2000) * 0.15)

def R(seed, a=0.92, b=1.08): return np.random.default_rng(seed).uniform(a, b)
def shift(x, k):   # cambio de tono por remuestreo (variación entre repeticiones)
    if abs(k - 1) < 1e-3: return x
    n = int(len(x) / k); return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x)

# nombre -> (generador(seed, cue), nivel base)
LIB = {
 'whoosh': (lambda s, c: whoosh(0.35, False, 300, 3500, s), .45), 'whoosh_soft': (lambda s, c: whoosh(0.5, False, 200, 1500, s), .22),
 'whoosh_up': (lambda s, c: whoosh(0.5, True, 300, 5000, s), .4), 'swoosh_up': (lambda s, c: whoosh(0.4, True, 500, 6000, s), .42),
 'swipe': (lambda s, c: whoosh(0.22, True, 1500, 7000, s), .38), 'whirl': (lambda s, c: norm(whoosh(0.6, False, 400, 3000, s) * (1 + .6 * np.sin(2 * np.pi * 14 * T(0.6)))), .42),
 'zoom_in': (lambda s, c: whoosh(0.3, True, 800, 4000, s), .2), 'zoom_out': (lambda s, c: whoosh(0.3, False, 600, 3000, s), .2),
 'flash': (lambda s, c: norm(cat(click(0.02, 4000, s), np.zeros(800)) + 0) * 0.6 + 0 if False else norm(np.pad(click(0.02, 4000, s), (0, 4000)) + np.pad(lp(noise(0.12, s), 6000) * np.exp(-T(0.12) * 25), (1500, 0))[:4882]), .45),
 'iris_pop': (lambda s, c: norm(sine(glide(300, 90, 0.25), 0.25) * np.exp(-T(0.25) * 12)), .5), 'thump': (lambda s, c: impact(0.4, 120, 45, 0.8, s), .55),
 'impact': (lambda s, c: impact(0.7, 120, 35, 1.0, s), .7), 'impact_soft': (lambda s, c: impact(0.5, 90, 40, 0.3, s), .45), 'boom': (lambda s, c: impact(1.6, 70, 25, 1.0, s), .85),
 'braam': (lambda s, c: braam(1.6, s), .75), 'riser': (lambda s, c: riser(max(0.4, c.get('d', 2.0)), s), .45),
 'slam': (lambda s, c: impact(0.6, 160, 50, 1.6, s), .7), 'door_slam': (lambda s, c: impact(0.8, 140, 40, 1.8, s), .8), 'table_bang': (lambda s, c: impact(0.5, 200, 70, 1.5, s), .6),
 'land': (lambda s, c: impact(0.4, 150, 60, 1.2, s), .55), 'stamp': (lambda s, c: impact(0.35, 220, 90, 1.3, s), .55), 'fist': (lambda s, c: impact(0.25, 260, 120, 0.5, s), .3),
 'clack': (lambda s, c: norm(click(0.06, 1500, s) + impact(0.5, 180, 60, 1.2, s)), .8), 'slap': (lambda s, c: norm(hp(noise(0.12, s), 1500) * np.exp(-T(0.12) * 45)), .7),
 'trash_hit': (lambda s, c: norm(bell(310, 1.0, (1, 2.3, 3.7, 5.1), 6) + impact(0.4, 140, 60, 1.5, s)), .7), 'metal_hit': (lambda s, c: bell(620, 1.2, (1, 2.7, 4.3), 4), .55),
 'ding_soft': (lambda s, c: ding(1318), .35), 'ding_reveal': (lambda s, c: norm(ding(1568) + ding(2093) * 0.6 + ding(2637) * 0.4), .55), 'pling': (lambda s, c: ding(2637, 0.6), .45),
 'sparkle': (lambda s, c: music_box([12, 16, 19, 24, 28], 0.05, 0.8, 1046.5), .3), 'sunrise_shine': (lambda s, c: norm(chord_pad([261.6, 329.6, 392, 523.3, 659.3], 2.0, 0.5, 0.8, 5000) + music_box([24, 28, 31, 36], 0.12, 2.0)), .55),
 'bell_far': (lambda s, c: lp(bell(392, 2.5, (1, 2.4, 3.9, 5.6), 1.2), 1500), .3), 'bell_big': (lambda s, c: bell(196, 3.0, (1, 2.0, 2.4, 3.0, 4.2), 1.0), .8),
 'bells': (lambda s, c: bell(261.6 * R(s, .9, 1.2), 2.5, (1, 2.0, 2.4, 3.0), 1.1), .55),
 'bells7': (lambda s, c: norm(sum(np.pad(bell(330, 1.5, (1, 2, 2.4, 3), 2.5), (int(i * 0.2 * SR), 0)) [:int(3 * SR)] if True else 0 for i in range(7))), .5),
 'cash': (lambda s, c: cash(s), .55), 'coins': (lambda s, c: coins(8, 0.9, s), .45),
 'tick': (lambda s, c: tick(2500, s), .6), 'tick_hollow': (lambda s, c: norm(np.pad(tick(1200, s), (0, int(.5 * SR))) + np.pad(tick(900, s + 1), (int(.5 * SR), 0))[:int(.5 * SR) + len(tick(1200, s))]), .4),
 'ticks': (lambda s, c: norm(sum(np.pad(tick(1800 + 600 * (i % 3), s + i), (int(i * 0.17 * SR), 0))[:int(2 * SR)] if True else 0 for i in range(10))), .4),
 'silence_tick': (lambda s, c: tick(1500, s) * 0.4, .3), 'watch_click': (lambda s, c: norm(click(0.03, 3500, s) + np.pad(click(0.02, 2000, s + 1), (600, 0))[:1323]), .6),
 'click_metal': (lambda s, c: norm(click(0.05, 2500, s) + bell(1800, 0.3, (1, 2.7), 12) * 0.5), .6), 'click_set': (lambda s, c: norm(click(0.04, 3000, s) + click(0.04, 1500, s + 2)), .6),
 'lid_click': (lambda s, c: click(0.05, 2200, s), .5), 'ratchet': (lambda s, c: norm(sum(np.pad(click(0.02, 2800, s + i), (int(i * 0.06 * SR), 0))[:int(0.8 * SR)] for i in range(12))), .45),
 'gears': (lambda s, c: norm(sum(np.pad(click(0.03, 1400 + 400 * (i % 2), s + i), (int(i * 0.11 * SR), 0))[:int(1.4 * SR)] for i in range(12)) + lp(noise(1.4, s), 300) * 0.3), .45),
 'whistle': (lambda s, c: norm(sine(2600 + 120 * np.sign(np.sin(2 * np.pi * 28 * T(0.7))), 0.7) * adsr(0.7, 0.02, 0.1) + bp(noise(0.7, s), 2000, 4000) * 0.15), .45),
 'whistle_inno': (lambda s, c: norm(sine(np.repeat([1318, 1568, 1318, 1046], int(0.15 * SR)), 0.6) * adsr(0.6, 0.02, 0.1)), .3),
 'alarm': (lambda s, c: norm(sum(bell(2200 * r, 0.06, (1, 2.4), 30) for r in (1, 1.06)) if False else np.tile(norm(bell(2200, 0.05, (1, 2.4, 3.9), 20) + bell(2330, 0.05, (1, 2.4), 20)), 22)), .5),
 'mobile': (lambda s, c: music_box([0, 4, 7, 12, 7, 4], 0.22), .3), 'musicbox2': (lambda s, c: music_box([7, 12], 0.3, 1.2), .45),
 'lullaby': (lambda s, c: music_box(BRAHMS[:12], 0.24), .45), 'lullaby2': (lambda s, c: music_box(BRAHMS[12:], 0.24), .42),
 'piano_note': (lambda s, c: norm(sum(sine(220 * m, 2.0) * np.exp(-T(2.0) * (1.5 + m)) / m for m in (1, 2, 3, 4))), .4),
 'strings': (lambda s, c: chord_pad([196, 246.9, 293.7, 392], 2.0, 0.6, 0.6, 1800), .35), 'tension_str': (lambda s, c: norm(chord_pad([110, 116.5, 164.8], 1.6, 0.3, 0.3, 1400) * (1 + .5 * np.sin(2 * np.pi * 12 * T(1.6)))), .4),
 'choir': (lambda s, c: norm(sum(voice([f, f], [A, O], 2.0, 0.05, s + i, 0.015) for i, f in enumerate([261.6, 329.6, 392]))), .35), 'aah': (lambda s, c: voice([392, 392], [A, A], 1.2, .05, s, .02), .3),
 'heartbeat': (lambda s, c: norm(np.pad(impact(0.25, 60, 40, 0, s), (0, int(.2 * SR))) + np.pad(impact(0.25, 55, 38, 0, s), (int(.2 * SR), 0))), .6),
 'boing_metal': (lambda s, c: norm(sine(900 * (1 + 0.25 * np.sin(2 * np.pi * 9 * T(0.6)) * np.exp(-T(0.6) * 4)), 0.6) * np.exp(-T(0.6) * 5)), .35),
 'spring': (lambda s, c: norm(sine(500 * (1 + 0.4 * np.sin(2 * np.pi * 14 * T(0.4)) * np.exp(-T(0.4) * 8)), 0.4) * np.exp(-T(0.4) * 7)), .4),
 'pop': (lambda s, c: norm(sine(glide(500, 1400, 0.08), 0.08) * np.exp(-T(0.08) * 20)), .4),
 'paper': (lambda s, c: norm(bp(noise(0.25, s), 2000, 8000) * np.abs(np.sin(2 * np.pi * 12 * T(0.25))) * np.exp(-T(0.25) * 6)), .35),
 'pages': (lambda s, c: norm(sum(np.pad(bp(noise(0.12, s + i), 2000, 8000) * np.exp(-T(0.12) * 20), (int(i * 0.14 * SR), 0))[:int(1.8 * SR)] for i in range(12))), .4),
 'cloth': (lambda s, c: norm(bp(noise(0.4, s), 800, 4000) * np.sin(np.pi * T(0.4) / 0.4)), .3), 'blanket': (lambda s, c: norm(lp(noise(0.6, s), 1500) * np.sin(np.pi * T(0.6) / 0.6)), .35),
 'zip': (lambda s, c: norm(sum(np.pad(click(0.01, 3000, s + i), (int(i * 0.012 * SR), 0))[:int(0.5 * SR)] for i in range(35))), .35),
 'rip': (lambda s, c: norm(bp(noise(0.5, s), 1000, 6000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 60 * T(0.5)))) * adsr(0.5, 0.01, 0.15)), .7),
 'metal_rip': (lambda s, c: norm(creak(0.8, 300, s) + bp(noise(0.8, s), 800, 5000) * adsr(0.8, 0.02, 0.3)), .6), 'tape': (lambda s, c: norm(bp(noise(0.35, s), 1500, 7000) * (0.4 + 0.6 * np.sign(np.sin(2 * np.pi * 90 * T(0.35))))), .45),
 'sparks': (lambda s, c: norm(hp(noise(0.6, s), 3000) * (np.random.default_rng(s).random(int(.6 * SR)) > .97)), .3),
 'sprinkle': (lambda s, c: norm(sum(np.pad(click(0.015, 5000, s + i), (int(i * 0.05 * SR), 0))[:int(0.8 * SR)] for i in range(14))), .3),
 'feathers': (lambda s, c: norm(bp(noise(0.8, s), 2000, 6000) * np.sin(np.pi * T(0.8) / 0.8) ** 2), .25),
 'film_roll': (lambda s, c: norm(sum(np.pad(click(0.01, 2000, s + i), (int(i * 0.042 * SR), 0))[:int(1.0 * SR)] for i in range(24)) + lp(noise(1.0, s), 400) * 0.2), .3),
 'pencil': (lambda s, c: norm(bp(noise(0.9, s), 2500, 7000) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * T(0.9))) ** 2), .3),
 'rummage': (lambda s, c: norm(sum(np.pad(impact(0.12, 300, 120, 1.0, s + i) * .5 + click(0.05, 1200, s + i), (int(i * 0.09 * SR), 0))[:int(1.0 * SR)] for i in range(9))), .4),
 'steam': (lambda s, c: norm(hp(noise(1.0, s), 2500) * adsr(1.0, 0.1, 0.4)), .25), 'neon_buzz': (lambda s, c: norm(lp(saw(120, 1.5), 1500) * 0.3 + hp(noise(1.5, s), 4000) * 0.05), .15),
 'door_bell': (lambda s, c: norm(sum(np.pad(bell(2600 + 300 * (i % 2), 0.6, (1, 2.4, 3.9), 6), (int(i * 0.06 * SR), 0))[:int(1.0 * SR)] for i in range(6))), .35),
 'cup_marble': (lambda s, c: norm(bell(3100, 0.3, (1, 2.2, 3.5), 18) + click(0.03, 1800, s)), .4), 'porcelain': (lambda s, c: bell(3500 * R(s), 0.35, (1, 2.1, 3.3), 14), .3),
 'cup_rattle': (lambda s, c: norm(sum(np.pad(bell(3300 + 200 * (i % 3), 0.15, (1, 2.1), 25), (int(i * 0.05 * SR), 0))[:int(0.6 * SR)] for i in range(8))), .35),
 'porcelain_break': (lambda s, c: norm(sum(np.pad(bell(np.random.default_rng(s + i).uniform(2500, 5000), 0.3, (1, 2.3, 3.7), 12), (int(np.random.default_rng(s + i).uniform(0, .4) * SR), 0))[:int(.8 * SR)] for i in range(14)) + impact(0.3, 400, 200, 2, s)), .6),
 'spoon': (lambda s, c: norm(sum(np.pad(bell(4200, 0.12, (1, 2.4), 30), (int(i * 0.09 * SR), 0))[:int(.6 * SR)] for i in range(5))), .3),
 'sip': (lambda s, c: voice([120, 110], [U, U], 0.3, 1.5, s), .3), 'gulp': (lambda s, c: norm(sine(glide(300, 120, 0.15), 0.15) * np.exp(-T(0.15) * 12) + lp(noise(0.15, s), 800) * .3), .45),
 'steps': (lambda s, c: steps(4, 0.35, seed=s), .35), 'steps_heavy': (lambda s, c: steps(5, 0.38, heavy=True, seed=s), .45), 'steps_run': (lambda s, c: steps(6, 0.15, seed=s), .45),
 'run_cobble': (lambda s, c: steps(9, 0.14, seed=s), .5), 'hooves': (lambda s, c: steps(6, 0.18, hoof=True, seed=s), .35),
 'crowd_run': (lambda s, c: norm(sum(steps(10, 0.13 + 0.01 * i, seed=s + i) for i in range(5)) + crowd(1.5, s, 200, 6, True) * 0.4), .6),
 'wheels': (lambda s, c: norm(lp(noise(2.0, s), 250) * (1 + .5 * np.sin(2 * np.pi * 6 * T(2.0))) + creak(2.0, 700, s) * 0.15), .35),
 'wood_creak': (lambda s, c: creak(0.7, 380, s), .25), 'bed_creak': (lambda s, c: creak(0.6, 300, s), .3), 'door_creak': (lambda s, c: creak(1.0, 260, s), .45),
 'metal_creak': (lambda s, c: creak(1.0, 520, s), .45), 'stretch_creak': (lambda s, c: creak(0.6, 340, s), .3), 'stretch': (lambda s, c: creak(0.8, 180, s), .4),
 'back_crack': (lambda s, c: norm(sum(np.pad(click(0.02, 1500, s + i), (int(i * 0.07 * SR), 0))[:int(.4 * SR)] for i in range(4))), .45),
 'wind': (lambda s, c: norm(svf_bp(noise(2.5, s), 300 + 200 * np.sin(2 * np.pi * 0.4 * T(2.5)), 1.5) * adsr(2.5, 0.6, 0.8)), .25),
 'crickets': (lambda s, c: norm(sine(4800, 1.6) * (np.sin(2 * np.pi * 30 * T(1.6)) > .3) * (np.sin(2 * np.pi * 1.6 * T(1.6)) > 0)), .15),
 'birds': (lambda s, c: chirps(7, 1.4, s), .3), 'owl': (lambda s, c: norm(np.pad(voice([380, 360], [U, U], 0.35, .1, s), (0, int(.45 * SR))) + np.pad(voice([370, 340], [U, U], 0.5, .1, s + 1), (int(.45 * SR), 0))), .3),
 'rooster': (lambda s, c: voice([500, 700, 900, 880, 700, 500], [E, I_, A, A, O, U], 1.2, .2, s, .03), .5),
 'baa': (lambda s, c: voice([300, 310, 290], [E, E, A], 0.8, .2, s, .08), .4), 'meow': (lambda s, c: voice([500, 700, 450], [I_, A, U], 0.6, .15, s), .35),
 'cuckoo': (lambda s, c: norm(np.pad(voice([740, 740], [U, U], 0.25, .05, s), (0, int(.3 * SR))) + np.pad(voice([587, 587], [U, U], 0.35, .05, s), (int(.3 * SR), 0))), .35),
 'cuckoo_big': (lambda s, c: norm(sum(np.pad(voice([740 if j % 2 == 0 else 587] * 2, [U, U], 0.25, .05, s + j), (int(j * 0.32 * SR), 0))[:int(1.4 * SR)] for j in range(4))), .6),
 'yawn_f': (lambda s, c: yawn(240, 1.3, s), .55), 'yawn_f2': (lambda s, c: yawn(260, 1.0, s), .55), 'yawn_m': (lambda s, c: yawn(140, 1.1, s), .55), 'yawn_low': (lambda s, c: yawn(110, 0.9, s), .6),
 'yawn_big': (lambda s, c: yawn(130, 1.6, s), .6), 'yawn_epic': (lambda s, c: yawn(120, 2.0, s), .7), 'yawn_old': (lambda s, c: yawn(150, 1.2, s), .45),
 'sigh': (lambda s, c: voice([200, 150], [A, U], 0.9, 1.0, s), .35), 'sigh_kid': (lambda s, c: voice([320, 240], [A, U], 0.8, 1.0, s), .35),
 'snore': (lambda s, c: snore(1.6, s), .45), 'snore_chorus': (lambda s, c: norm(sum(np.pad(snore(1.4, s + i), (int(i * 0.25 * SR), 0))[:int(2.2 * SR)] for i in range(3))), .45),
 'zzz': (lambda s, c: norm(hp(noise(0.5, s), 3000) * adsr(0.5, .05, .1)), .15),
 'laugh_deep': (lambda s, c: laugh(110, 6, seed=s), .55), 'laugh_m': (lambda s, c: laugh(150, 4, seed=s), .45), 'laugh_old': (lambda s, c: laugh(170, 4, seed=s), .45),
 'evil_laugh': (lambda s, c: laugh(95, 5, seed=s), .5), 'kids_laugh': (lambda s, c: norm(laugh(330, 5, seed=s) + np.pad(laugh(380, 4, seed=s + 9), (int(.1 * SR), 0))[:len(laugh(330, 5, seed=s))]), .45),
 'growl': (lambda s, c: voice([110, 100], [O, U], 0.6, .6, s), .35), 'hmm': (lambda s, c: voice([140, 160, 130], [M, M, M], 0.6, .05, s), .4),
 'shout_m': (lambda s, c: voice([180, 220, 160], [A, E, O], 0.6, .2, s), .35), 'shout_crowd': (lambda s, c: crowd(1.0, s, 220, 6, True), .3),
 'cheer': (lambda s, c: crowd(1.6, s, 260, 10, True), .5), 'murmur': (lambda s, c: crowd(1.8, s, 150, 8), .25), 'strain': (lambda s, c: voice([150, 170, 160], [E, E, A], 0.9, .5, s, .05), .4),
 'baby_gasp': (lambda s, c: voice([420, 520], [A, O], 0.35, .4, s), .4), 'hug': (lambda s, c: norm(bp(noise(0.4, s), 500, 3000) * np.sin(np.pi * T(0.4) / 0.4) + voice([200, 180], [M, M], 0.4, .05, s) * .5), .35),
 'count': (lambda s, c: norm(np.pad(voice([180, 170], [A, I_], 0.25, .3, s), (0, int(.35 * SR))) + np.pad(voice([190, 175], [U, A], 0.25, .3, s + 1), (int(.35 * SR), 0))), .3),
 'anticip': (lambda s, c: whoosh(0.25, True, 300, 2000, s), .3), 'jump': (lambda s, c: norm(whoosh(0.35, True, 400, 4000, s) + np.pad(impact(0.2, 200, 90, 1, s), (0, int(.15 * SR)))), .45),
 'jump_small': (lambda s, c: norm(sine(glide(300, 800, 0.15), 0.15) * np.exp(-T(0.15) * 8)), .3), 'throw': (lambda s, c: whoosh(0.4, False, 600, 4000, s), .45),
 'blink': (lambda s, c: click(0.02, 3000, s), .15),
}

def seq(pairs, d):
    out = np.zeros(int(d * SR))
    for x, t in pairs: at(out, x, t)
    return norm(out)
def _braam(d, s):
    t = T(d); x = sum(saw(55 * m * (1 + 0.003 * i), d) for i, m in enumerate([1, 1.5, 2, 3]))
    x = lp(x, 900 + 1500 * np.exp(-t * 2)) * adsr(d, 0.02, 0.9); sub = sine(glide(60, 40, d), d) * np.exp(-t * 2.5)
    out = np.tanh((x * 0.6 + sub) * 2.5); at(out, impact(0.5, 100, 35, 1.0, s) * 0.6, 0); return norm(out)
def mx(*xs):
    n = max(len(x) for x in xs); o = np.zeros(n)
    for x in xs: o[:len(x)] += x
    return o
LIB.update({
 'braam': (lambda s, c: _braam(1.6, s), .75),
 'flash': (lambda s, c: seq([(click(0.02, 4000, s), 0), (lp(noise(0.12, s), 6000) * np.exp(-T(0.12) * 25), 0.03)], 0.2), .45),
 'bells7': (lambda s, c: seq([(bell(330, 1.5, (1, 2, 2.4, 3), 2.5), i * 0.2) for i in range(7)], 3.0), .5),
 'ticks': (lambda s, c: seq([(tick(1800 + 600 * (i % 3), s + i), i * 0.17) for i in range(10)], 2.0), .4),
 'tick_hollow': (lambda s, c: seq([(tick(1200, s), 0), (tick(900, s + 1), 0.5)], 0.7), .4),
 'watch_click': (lambda s, c: seq([(click(0.03, 3500, s), 0), (click(0.02, 2000, s + 1), 0.015)], 0.1), .6),
 'ratchet': (lambda s, c: seq([(click(0.02, 2800, s + i), i * 0.06) for i in range(12)], 0.8), .45),
 'gears': (lambda s, c: norm(seq([(click(0.03, 1400 + 400 * (i % 2), s + i), i * 0.11) for i in range(12)], 1.4) + lp(noise(1.4, s), 300) * 0.3), .45),
 'door_bell': (lambda s, c: seq([(bell(2600 + 300 * (i % 2), 0.6, (1, 2.4, 3.9), 6), i * 0.06) for i in range(6)], 1.0), .35),
 'cup_rattle': (lambda s, c: seq([(bell(3300 + 200 * (i % 3), 0.15, (1, 2.1), 25), i * 0.05) for i in range(8)], 0.6), .35),
 'porcelain_break': (lambda s, c: seq([(bell(np.random.default_rng(s + i).uniform(2500, 5000), 0.3, (1, 2.3, 3.7), 12), np.random.default_rng(s + i).uniform(0, .4)) for i in range(14)] + [(impact(0.3, 400, 200, 2, s), 0)], 0.8), .6),
 'spoon': (lambda s, c: seq([(bell(4200, 0.12, (1, 2.4), 30), i * 0.09) for i in range(5)], 0.6), .3),
 'zip': (lambda s, c: seq([(click(0.01, 3000, s + i), i * 0.012) for i in range(35)], 0.5), .35),
 'sprinkle': (lambda s, c: seq([(click(0.015, 5000, s + i), i * 0.05) for i in range(14)], 0.8), .3),
 'film_roll': (lambda s, c: norm(seq([(click(0.01, 2000, s + i), i * 0.042) for i in range(24)], 1.0) + lp(noise(1.0, s), 400) * 0.2), .3),
 'rummage': (lambda s, c: seq([(impact(0.12, 300, 120, 1.0, s + i) * .5, i * 0.09) for i in range(9)] + [(click(0.05, 1200, s + i), i * 0.09 + .02) for i in range(9)], 1.0), .4),
 'pages': (lambda s, c: seq([(bp(noise(0.12, s + i), 2000, 8000) * np.exp(-T(0.12) * 20), i * 0.14) for i in range(12)], 1.8), .4),
 'back_crack': (lambda s, c: seq([(click(0.02, 1500, s + i), i * 0.07) for i in range(4)], 0.4), .45),
 'owl': (lambda s, c: seq([(voice([380, 360], [U, U], 0.35, .1, s), 0), (voice([370, 340], [U, U], 0.5, .1, s + 1), 0.45)], 1.0), .3),
 'cuckoo': (lambda s, c: seq([(voice([740, 740], [U, U], 0.25, .05, s), 0), (voice([587, 587], [U, U], 0.35, .05, s), 0.3)], 0.7), .35),
 'cuckoo_big': (lambda s, c: seq([(voice([740 if j % 2 == 0 else 587] * 2, [U, U], 0.25, .05, s + j), j * 0.32) for j in range(4)], 1.4), .6),
 'snore_chorus': (lambda s, c: seq([(snore(1.4, s + i), i * 0.25) for i in range(3)], 2.2), .45),
 'kids_laugh': (lambda s, c: seq([(laugh(330, 5, seed=s), 0), (laugh(380, 4, seed=s + 9), 0.1)], 1.3), .45),
 'heartbeat': (lambda s, c: seq([(impact(0.25, 60, 40, 0, s), 0), (impact(0.25, 55, 38, 0, s), 0.2)], 0.6), .6),
 'count': (lambda s, c: seq([(voice([180, 170], [A, I_], 0.25, .3, s), 0), (voice([190, 175], [U, A], 0.25, .3, s + 1), 0.35)], 0.7), .3),
 'jump': (lambda s, c: seq([(whoosh(0.35, True, 400, 4000, s), 0), (impact(0.2, 200, 90, 1, s), 0)], 0.4), .45),
 'alarm': (lambda s, c: norm(np.tile(seq([(bell(2200, 0.05, (1, 2.4, 3.9), 20), 0), (bell(2330, 0.05, (1, 2.4), 20), 0)], 0.05), 26)), .5),
 'hug': (lambda s, c: seq([(bp(noise(0.4, s), 500, 3000) * np.sin(np.pi * T(0.4) / 0.4), 0), (voice([200, 180], [M, M], 0.4, .05, s) * .5, 0)], 0.5), .35),
 'clack': (lambda s, c: seq([(click(0.06, 1500, s), 0), (impact(0.5, 180, 60, 1.2, s), 0)], 0.6), .8),
 'click_metal': (lambda s, c: seq([(click(0.05, 2500, s), 0), (bell(1800, 0.3, (1, 2.7), 12) * 0.5, 0)], 0.35), .6),
 'crowd_run': (lambda s, c: seq([(steps(10, 0.13 + 0.01 * i, seed=s + i), 0) for i in range(5)] + [(crowd(1.5, s, 200, 6, True) * 0.4, 0)], 1.9), .6),
 'cup_marble': (lambda s, c: seq([(bell(3100, 0.3, (1, 2.2, 3.5), 18), 0), (click(0.03, 1800, s), 0)], 0.35), .4),
 'trash_hit': (lambda s, c: seq([(bell(310, 1.0, (1, 2.3, 3.7, 5.1), 6), 0), (impact(0.4, 140, 60, 1.5, s), 0)], 1.0), .7),
})

LIB.update({
 'alarm_soft': (lambda s, c: norm(np.tile(sine(880, .25) * adsr(.25, .01, .05), 3)), .25),
 'bark': (lambda s, c: seq([(voice([420, 520, 300], [A, A, O], .18, .6, s), 0), (voice([400, 500, 280], [A, A, O], .16, .6, s + 1), .22)], .5), .6),
 'braam_short': (lambda s, c: _braam(.8, s), .6),
 'briefcase': (lambda s, c: seq([(click(.04, 1800, s), 0), (click(.05, 1200, s + 1), .03), (impact(.3, 200, 90, 1.2, s), .02)], .4), .8),
 'chew': (lambda s, c: seq([(lp(noise(.08, s + i), 1200) * np.exp(-T(.08) * 30), i * .14) for i in range(5)], .8), .4),
 'clock_tick': (lambda s, c: seq([(tick(2200, s), 0), (tick(1700, s + 1), .5)], .6), .35),
 'coin_flip': (lambda s, c: seq([(bell(3800, .3, (1, 2.4, 3.9), 10), 0), (bell(4100, .2, (1, 2.4), 14), .12), (coins(3, .4, s), .25)], .8), .5),
 'cough': (lambda s, c: seq([(norm(bp(noise(.12, s), 300, 2000) * np.exp(-T(.12) * 20)), 0), (norm(bp(noise(.1, s + 1), 300, 2000) * np.exp(-T(.1) * 25)), .18)], .4), .35),
 'creepy_ting': (lambda s, c: norm(bell(1244, 1.5, (1, 2.76, 5.4), 1.6) + bell(1318, 1.5, (1, 2.76), 1.6) * .7), .35),
 'door_open': (lambda s, c: seq([(click(.05, 1500, s), 0), (creak(.7, 330, s), .05)], .8), .5),
 'firework': (lambda s, c: seq([(whoosh(.6, True, 800, 6000, s) * .5, 0), (impact(.6, 90, 40, 1.2, s), .6), (bp(noise(.8, s), 2000, 8000) * np.exp(-T(.8) * 4) * .4, .62)], 1.5), .45),
 'gasp_f': (lambda s, c: voice([400, 480], [A, O], .3, 1.2, s), .45),
 'glitch': (lambda s, c: norm(saw(np.repeat([300, 900, 450, 1200, 200], int(.04 * SR)), .2) * .5), .3),
 'house_pop': (lambda s, c: seq([(sine(glide(180, 700, .12), .12) * np.exp(-T(.12) * 10), 0), (impact(.35, 140, 60, 1.0, s), .08), (bell(1568, .4, (1, 2, 3), 8) * .4, .1)], .6), .55),
 'knock': (lambda s, c: impact(.18, 240, 110, 1.4, s), .7),
 'plate_slide': (lambda s, c: norm(bp(noise(.4, s), 1500, 5000) * adsr(.4, .02, .1)), .35),
 'riser_short': (lambda s, c: riser(.8, s), .4),
 'sad_tone': (lambda s, c: norm(sum(sine(glide(f, f * .94, 1.2), 1.2) * np.exp(-T(1.2) * 2) for f in (440, 523.3, 659.3))), .3),
 'shiver': (lambda s, c: norm(voice([140, 150, 140, 150], [U, U, U, U], .7, .8, s) * (1 + .6 * np.sign(np.sin(2 * np.pi * 18 * T(.7))))), .3),
 'shovel': (lambda s, c: seq([(bp(noise(.3, s), 400, 3000) * np.exp(-T(.3) * 8), 0), (click(.05, 1200, s), .02)], .4), .45),
 'splash': (lambda s, c: norm(bp(noise(.6, s), 500, 6000) * np.exp(-T(.6) * 6)), .4),
 'steps_snow': (lambda s, c: seq([(lp(noise(.12, s + i), 900) * np.exp(-T(.12) * 18), i * .4) for i in range(4)], 1.8), .45),
 'tick_down': (lambda s, c: seq([(click(.03, 2600, s), 0), (sine(glide(900, 500, .12), .12) * np.exp(-T(.12) * 18) * .6, .01)], .2), .55),
 'tug': (lambda s, c: seq([(bp(noise(.12, s + i), 600, 3000) * np.exp(-T(.12) * 20), i * .16) for i in range(3)], .5), .3),
 'whisper': (lambda s, c: norm(bp(noise(.6, s), 1500, 6000) * adsr(.6, .1, .2)), .3),
 'whoosh_down': (lambda s, c: norm(whoosh(.7, False, 200, 2500, s) + sine(glide(300, 60, .7), .7) * np.exp(-T(.7) * 2) * .5), .5),
})

def _crackle(d, s, dens=.985):
    r = np.random.default_rng(s); x = hp(noise(d, s), 1500) * (r.random(int(d * SR)) > dens) * 3
    return norm(x + lp(noise(d, s + 1), 500) * .5 * adsr(d, .1, .3))
LIB.update({
 'breath': (lambda s, c: seq([(bp(noise(.3, s + i), 300, 2000) * np.sin(np.pi * T(.3) / .3), i * .38) for i in range(3)], 1.2), .35),
 'brush': (lambda s, c: norm(bp(noise(1.2, s), 2500, 8000) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 7 * T(1.2))))), .3),
 'car_hit': (lambda s, c: seq([(impact(.8, 140, 40, 1.8, s), 0), (seq([(bell(np.random.default_rng(s + i).uniform(1500, 4000), .3, (1, 2.3), 12), i * .04) for i in range(10)], .6) * .5, .02)], 1.0), .8),
 'car_pass': (lambda s, c: norm(lp(noise(1.2, s), 400 + 600 * np.sin(np.pi * T(1.2) / 1.2)) * np.sin(np.pi * T(1.2) / 1.2) + saw(glide(90, 70, 1.2), 1.2) * .2 * np.sin(np.pi * T(1.2) / 1.2)), .5),
 'chain_rattle': (lambda s, c: seq([(bell(np.random.default_rng(s + i).uniform(2500, 4500), .1, (1, 2.4), 30), i * .045) for i in range(10)], .6), .5),
 'chalk': (lambda s, c: seq([(bp(noise(.12, s + i), 2000, 6000) * np.exp(-T(.12) * 10), i * .16) for i in range(5)], .9), .35),
 'city_amb': (lambda s, c: norm(lp(noise(2, s), 600) + chirps(3, 2, s) * .3), .3),
 'classroom': (lambda s, c: norm(crowd(1.6, s, 260, 8) * .7), .3),
 'clock_spin': (lambda s, c: seq([(click(.02, 2500 + 400 * (i % 2), s + i), i * .05) for i in range(36)], 2.0), .45),
 'collapse': (lambda s, c: norm(impact(2.2, 60, 25, 1.5, s) + lp(noise(2.2, s), 900) * adsr(2.2, .1, 1.2)), .9),
 'crawl': (lambda s, c: seq([(bp(noise(.15, s + i), 400, 2500) * np.exp(-T(.15) * 15), i * .25) for i in range(5)], 1.4), .4),
 'cry_girl': (lambda s, c: voice([520, 600, 480, 560], [A, E, A, U], 1.0, .4, s, .06), .4),
 'dial': (lambda s, c: seq([(sine(f, .09) * adsr(.09, .005, .02), i * .13) for i, f in enumerate([697, 770, 852])], .5), .4),
 'door_crash': (lambda s, c: seq([(impact(.7, 160, 45, 2, s), 0), (bell(420, 1.0, (1, 2.4, 3.9), 4) * .5, .02)], 1.0), .85),
 'drip': (lambda s, c: seq([(sine(glide(1400, 700, .06), .06) * np.exp(-T(.06) * 40), i * .5) for i in range(3)], 1.4), .35),
 'explosion': (lambda s, c: norm(impact(1.4, 70, 25, 2, s) + lp(noise(1.4, s), 2500) * np.exp(-T(1.4) * 3)), .85),
 'fire_crackle': (lambda s, c: _crackle(1.4, s), .35), 'fire_roar': (lambda s, c: norm(_crackle(1.8, s, .97) + lp(noise(1.8, s + 2), 300) * 2 * adsr(1.8, .2, .5)), .55),
 'freeze': (lambda s, c: norm(sine(glide(1200, 300, .8), .8) * np.exp(-T(.8) * 3) + bell(2400, .8, (1, 2.7), 4) * .3), .4),
 'gasp_old': (lambda s, c: voice([220, 260], [A, O], .35, 1.2, s), .45),
 'glass_break': (lambda s, c: seq([(bell(np.random.default_rng(s + i).uniform(2500, 6000), .35, (1, 2.4, 3.9), 10), np.random.default_rng(s + i).uniform(0, .35)) for i in range(18)] + [(impact(.3, 400, 200, 2, s), 0), (hp(noise(.5, s), 3000) * np.exp(-T(.5) * 8), 0)], 1.0), .75),
 'glass_crack': (lambda s, c: seq([(click(.03, 3500, s + i), i * .035 + np.random.default_rng(s + i).uniform(0, .02)) for i in range(12)] + [(bell(3200, .5, (1, 2.4), 8) * .4, .05)], .8), .7),
 'glass_rattle': (lambda s, c: seq([(bell(3000 + 300 * (i % 3), .12, (1, 2.2), 28), i * .05) for i in range(8)], .6), .4),
 'hand_glass': (lambda s, c: seq([(impact(.2, 300, 150, .8, s), 0), (bp(noise(.4, s), 1500, 5000) * np.exp(-T(.4) * 8) * .4, .05)], .5), .6),
 'hum_low': (lambda s, c: norm(sine(55, 1.5) + sine(110, 1.5) * .4 * adsr(1.5, .3, .5)), .35),
 'keys': (lambda s, c: seq([(bell(np.random.default_rng(s + i).uniform(3000, 5000), .15, (1, 2.6), 22), i * .07) for i in range(6)], .6), .4),
 'kick': (lambda s, c: impact(.4, 180, 60, 1.6, s), .8),
 'machine_hum': (lambda s, c: norm(saw(60, 2) * .3 + sine(120, 2) * .5 + sine(glide(240, 260, 2), 2) * .2) * adsr(2, .3, .5), .4),
 'machine_shake': (lambda s, c: norm((saw(48, 2) * .5 + lp(noise(2, s), 300)) * (1 + .6 * np.sin(2 * np.pi * 9 * T(2)))), .65),
 'phone_ring': (lambda s, c: norm(np.tile(sine(440, .4) * (np.sin(2 * np.pi * 20 * T(.4)) > 0), 2)), .3),
 'radio': (lambda s, c: norm(bp(noise(.6, s), 800, 3000) * (np.random.default_rng(s).random(int(.6 * SR)) > .3) * adsr(.6, .02, .1)), .3),
 'rubble': (lambda s, c: seq([(impact(.25, 160, 60, 1.2, s + i), i * .12) for i in range(8)], 1.3), .55),
 'run_grass': (lambda s, c: seq([(lp(noise(.1, s + i), 1200) * np.exp(-T(.1) * 25), i * .16) for i in range(12)], 2.0), .5),
 'scream_girl': (lambda s, c: voice([700, 900, 850], [E, I_, E], .8, .3, s, .05), .55),
 'siren': (lambda s, c: norm(sine(np.where((T(1.6) % .8) < .4, 650, 520), 1.6) * adsr(1.6, .1, .3)), .3),
 'stomach': (lambda s, c: norm(lp(saw(glide(80, 50, .8), .8), 300) * (1 + .5 * np.sin(2 * np.pi * 6 * T(.8))) * adsr(.8, .1, .3)), .45),
 'thud': (lambda s, c: impact(.6, 90, 40, 1.2, s), .8),
 'toy': (lambda s, c: music_box([12, 16, 19], .12, .8, 1046.5), .35),
 'tv_static': (lambda s, c: norm(hp(noise(1, s), 1000) * adsr(1, .05, .2)), .2),
 'zoom_fast': (lambda s, c: norm(whoosh(.35, True, 400, 8000, s) + sine(glide(200, 1600, .35), .35) * .3 * np.sin(np.pi * T(.35) / .35)), .7),
})

LIB.update({
 'cricket': (lambda s, c: norm(sine(4800, 1.2) * (np.sin(2 * np.pi * 30 * T(1.2)) > .3) * (np.sin(2 * np.pi * 2 * T(1.2)) > 0)), .25),
 'magic_hit': (lambda s, c: norm(seq([(impact(.6, 120, 50, .6, s), 0), (music_box([12, 16, 19, 24], .04, .8, 1046.5), 0), (whoosh(.5, True, 800, 8000, s) * .5, 0)], 1.0)), .75),
 'money_rain': (lambda s, c: norm(bp(noise(1.6, s), 1500, 7000) * (.5 + .5 * np.abs(np.sin(2 * np.pi * 9 * T(1.6)))) * adsr(1.6, .1, .4) + coins(6, 1.6, s) * .5), .4),
 'pan_sizzle': (lambda s, c: norm(hp(noise(1.6, s), 3000) * (.6 + .4 * np.random.default_rng(s).random(int(1.6 * SR))) * adsr(1.6, .2, .4)), .25),
 'party_horn': (lambda s, c: norm(saw(glide(500, 700, .8), .8) * adsr(.8, .02, .2) + bp(noise(.8, s), 400, 2000) * .2), .4),
 'sniff': (lambda s, c: seq([(bp(noise(.15, s + i), 800, 4000) * np.sin(np.pi * T(.15) / .15), i * .25) for i in range(2)], .5), .4),
 'switch': (lambda s, c: seq([(click(.03, 1600, s), 0), (click(.02, 900, s + 1), .03)], .1), .55),
 'water_bloop': (lambda s, c: norm(sine(glide(300, 900, .25), .25) * np.exp(-T(.25) * 8) + lp(noise(.25, s), 1500) * .3 * np.exp(-T(.25) * 12)), .55),
 'whinny': (lambda s, c: voice([700, 900, 600, 800, 500], [E, I_, E, A, U], .9, .3, s, .12), .4),
})


# ---------- Bodensteuer: efectos nuevos ----------
LIB.update({
 'jet': (lambda s, c: norm(bp(noise(1.4, s), 300, 5000) * adsr(1.4, .05, .6) * (1 + .3 * np.sin(2 * np.pi * 31 * T(1.4))) + lp(noise(1.4, s + 1), 120) * adsr(1.4, .02, .5) * 2), .5),
 'ignite': (lambda s, c: seq([(click(0.05, 2000, s), 0), (norm(bp(noise(.9, s), 500, 6000) * adsr(.9, .01, .5)), .05), (impact(.5, 90, 40, .4, s), .05)], 1.1), .55),
 'drone': (lambda s, c: norm(saw(glide(180, 196, 2.2), 2.2) * .25 + saw(glide(240, 252, 2.2), 2.2) * .2 + bp(noise(2.2, s), 600, 3000) * .3) * adsr(2.2, .3, .6) * .9, .3),
 'heli': (lambda s, c: norm(lp(noise(2.0, s), 400) * (.4 + .6 * (np.sin(2 * np.pi * 11 * T(2.0)) > .6)) ) * adsr(2.0, .2, .5), .45),
 'splash': (lambda s, c: norm(mx(bp(noise(1.1, s), 400, 6000) * env(1.1, .005, .5), impact(.4, 140, 60, .3, s) * .6)), .55),
 'leaves': (lambda s, c: norm(bp(noise(.9, s), 1500, 8000) * env(.9, .01, .6) * (1 + .7 * np.sin(2 * np.pi * 23 * T(.9)))), .4),
 'crash_wood': (lambda s, c: norm(mx(impact(.7, 120, 45, .9, s), creak(.7, 500, s) * .4, bp(noise(.7, s), 1000, 6000) * env(.7, .003, .2) * .6)), .6),
 'vibrate': (lambda s, c: norm(saw(160, 1.2) * ((T(1.2) % .4) < .25) * .8 + lp(noise(1.2, s), 300) * ((T(1.2) % .4) < .25) * .5), .5),
 'notif': (lambda s, c: seq([(bell(1568, .4, (1, 2.4), 9), 0), (bell(2093, .5, (1, 2.4), 8), .12)], .7), .5),
 'car': (lambda s, c: norm(lp(saw(glide(55, 75, 2.0), 2.0), 400) + lp(noise(2.0, s), 200) * .5) * adsr(2.0, .3, .6), .45),
 'hum': (lambda s, c: norm(sine(60, 2.0) + sine(120, 2.0) * .5 + saw(180, 2.0) * .08) * adsr(2.0, .4, .6), .35),
 'power_on': (lambda s, c: norm(sine(glide(80, 900, 1.0, 2), 1.0) * adsr(1.0, .05, .3) + bp(noise(1.0, s), 2000, 8000) * adsr(1.0, .3, .3) * .3), .5),
 'button': (lambda s, c: seq([(click(0.04, 1800, s), 0), (impact(.4, 160, 70, .6, s) * .7, 0.02)], .5), .7),
 'confetti': (lambda s, c: norm(mx(seq([(click(.03, 3000 + 300 * k, s + k), .05 * k) for k in range(10)], .8), bp(noise(.8, s), 3000, 9000) * env(.8, .01, .5) * .4)), .45),
 'cash_reg': (lambda s, c: seq([(bell(2637, .5, (1, 2.7), 7), 0), (coins(4, .5, s), .08)], .7), .55),
 'chair_roll': (lambda s, c: norm(lp(noise(1.6, s), 300) * (1 + .4 * np.sin(2 * np.pi * 8 * T(1.6))) + creak(1.6, 900, s) * .1) * adsr(1.6, .1, .4), .4),
 'hammer': (lambda s, c: seq([(norm(mx(bell(3200, .2, (1, 2.3), 25), click(.03, 1500, s))), .14 * k) for k in range(4)], .8), .5),
 'weld': (lambda s, c: norm(hp(noise(1.0, s), 3000) * (np.random.default_rng(s).random(int(SR)) > .7) * adsr(1.0, .02, .2)), .3),
 'gasp': (lambda s, c: norm(bp(noise(.4, s), 800, 3500) * adsr(.4, .05, .25)), .35),
})

LIB['locker'] = LIB['metal_hit']

# --- DAMPF: sonidos del vape ---
def vape_in(s=1, d=1.1):   # calada: aire que entra por la boquilla (soplido agudo y estrecho) + crepitar suave de la resistencia
    t = T(d); rng = np.random.default_rng(s); e = np.clip(t / .08, 0, 1) * np.clip((d - t) / .12, 0, 1)
    air = svf_bp(noise(d, s), 1800 + 400 * np.sin(t * 3), 3.0) * .7 + bp(noise(d, s + 1), 600, 1400) * .3
    cr = np.zeros(len(t)); n = int(d * 140)
    for i in range(n):
        p = int(rng.uniform(.05, d - .05) * SR); k = rng.uniform(.2, 1); L = int(.004 * SR)
        if p + L < len(cr): cr[p:p + L] += k * np.exp(-np.arange(L) / (L * .25)) * rng.choice([-1, 1])
    cr = hp(cr, 2500)
    return norm(air * e * .8 + cr * e * .35)
def vape_out(s=2, d=1.5):  # exhalación: soplido grave y aireado que se abre y se apaga (sin tono, como un «fffhhh»)
    t = T(d); a = np.clip(t / .06, 0, 1) * np.exp(-np.maximum(0, t - .25) * 2.2)
    x = lp(noise(d, s), 1400 - 700 * t / d) * .8 + bp(noise(d, s + 3), 200, 700) * .5
    return norm(x * a)
LIB['vape_in'] = (lambda s, c: vape_in(s), .55)
LIB['vape_out'] = (lambda s, c: vape_out(s), .6)
for _a, _b in [('rain', 'money_rain'), ('freeze', 'glass_crack'), ('rumble', 'boom'), ('roar', 'growl'), ('breath', 'sigh')]:
    LIB.setdefault(_a, LIB[_b])
LIB['fire_whoosh'] = (lambda s, c: norm(mx(bp(noise(1.0, s), 200, 3000) * adsr(1.0, .03, .5), lp(noise(1.0, s + 1), 120) * adsr(1.0, .01, .4) * 1.5)), .55)
LIB['zap'] = (lambda s, c: norm(saw(glide(900, 200, .35), .35) * env(.35, .002, .2) + hp(noise(.35, s), 3000)[:int(.35 * SR)] * env(.35, .002, .1) * .6), .45)
LIB['spit'] = (lambda s, c: norm(bp(noise(.22, s), 1500, 6000) * env(.22, .003, .08) + bp(noise(.22, s + 3), 300, 900) * env(.22, .02, .1) * .5), .5)
# Sonidos grabados (plugins/.../blocky-3d/sfx-reales) que se mezclan con los sintetizados para más realismo
import os as _os
_RD = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'recursos/sfx-reales')
REC = {'steps': 'footsteps', 'steps_heavy': 'stomp', 'door_open': 'door', 'wind': 'wind', 'gasp': 'gasp', 'thud': 'thud', 'crickets': 'crickets', 'cash_reg': 'cashier',
       'coin_flip': 'coin', 'click_metal': 'click', 'switch': 'click', 'paper': 'paper', 'pages': 'paper', 'plate_slide': 'place', 'knock': 'thud', 'birds': 'pigeon', 'ratchet': 'hammer'}
_RC = {}
def rec(name):
    if name not in _RC:
        w = wave.open(_os.path.join(_RD, name + '.wav')); sr = w.getframerate(); ch = w.getnchannels()
        x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768
        if ch > 1: x = x.reshape(-1, ch).mean(1)
        x = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x); _RC[name] = x / (np.abs(x).max() + 1e-9)
    return _RC[name]

def water_bloop_f(s): return norm(sine(glide(300, 900, .12), .12) * np.exp(-T(.12) * 18))

# ---------- Hände: efectos nuevos (alias de los existentes + arroyo) ----------
LIB['creek'] = (lambda s, c: norm(bp(noise(2.0, s), 300, 3000) * (0.6 + 0.4 * np.sin(2 * np.pi * 3.1 * T(2.0)) * np.sin(2 * np.pi * 0.7 * T(2.0))) + seq([(water_bloop_f(s + k), k * 0.23) for k in range(8)], 2.0) * 0.4) * adsr(2.0, .2, .6), .45)
for _a, _b in [('church_bell', 'bell_far'), ('snow_steps', 'steps_snow'), ('door_close', 'door_slam'), ('truck', 'car'), ('cardboard', 'rummage'), ('truck_door', 'slam'),
               ('fire', 'fire_crackle'), ('chair_creak', 'wood_creak'), ('cafeteria', 'classroom'), ('tray', 'plate_slide'), ('chairs_scrape', 'chair_roll'), ('gym_echo', 'classroom'),
               ('ball_bounce', 'thump'), ('ball_roll', 'wheels'), ('bus_engine', 'car'), ('snow_crunch', 'steps_snow'), ('brakes_squeak', 'metal_creak'), ('bus_pass', 'car_pass'),
               ('snow_splash', 'leaves'), ('crow', 'birds'), ('wind_trees', 'wind'), ('thud_snow', 'thud'), ('stone_step', 'clack'), ('wood_knock', 'knock'), ('pen', 'pencil'),
               ('kids_chatter', 'murmur'), ('ice_crack', 'glass_crack'), ('camera_click', 'flash'), ('wind_rise', 'wind'), ('blizzard', 'wind'), ('wind_howl', 'wind'),
               ('teeth_chatter', 'ticks'), ('phone_off', 'button'), ('breath_heavy', 'breath'), ('kid_cry', 'cry_girl'), ('shout', 'shout_m'), ('glove_grab', 'cloth'),
               ('slip', 'thud'), ('scream_kid', 'scream_girl'), ('water_cold', 'splash'), ('cheer_small', 'cheer'), ('dog_bark', 'bark'), ('lamp_hum', 'neon_buzz'),
               ('kids_cheer', 'cheer'), ('seat_pat', 'thump'), ('bus_door', 'steam'), ('snowball_hit', 'thud')]:
    if _a not in LIB: LIB[_a] = LIB[_b]
REC.update({'snow_steps': 'footsteps', 'snow_crunch': 'footsteps', 'wind_trees': 'wind', 'blizzard': 'wind', 'wind_howl': 'wind', 'wind_rise': 'wind', 'door_close': 'door', 'snowball_hit': 'thud', 'thud_snow': 'thud', 'crow': 'pigeon', 'kids_chatter': 'crowd', 'cafeteria': 'crowd'})

# ---------- Gänse: graznidos y efectos nuevos ----------
def honk_f(s, f0=470, d=.34):
    r = np.random.default_rng(s); f0 *= r.uniform(.85, 1.15); t = T(d)
    f = glide(f0 * 1.08, f0 * .86, d, .7) * (1 + .025 * np.sin(2 * np.pi * 31 * t)); x = saw(f, d) + .4 * saw(f * 2.01, d)
    y = svf_bp(x, 950, 3.0) + .7 * svf_bp(x, 2300, 4.0) + .25 * svf_bp(x, 3400, 5.0)
    h = bp(noise(.05, s), 1200, 5000) * np.exp(-T(.05) * 40) * .4
    return norm(cat(h, y * env(d, .012, .16, .1)))
def honk2_f(s): return norm(seq([(honk_f(s, 500, .16), 0), (honk_f(s + 1, 440, .3), .17)], .55))
def honk_crowd_f(s, d=1.6):
    r = np.random.default_rng(s); out = np.zeros(int(d * SR))
    for k in range(14): at(out, (honk2_f(s + k) if k % 3 == 0 else honk_f(s + k, r.uniform(380, 560), r.uniform(.2, .36))) * r.uniform(.4, 1), r.uniform(0, d - .5))
    return norm(out)
LIB['honk'] = (lambda s, c: honk2_f(s), .55)
LIB['honk_crowd'] = (lambda s, c: honk_crowd_f(s), .5)
LIB['lock'] = (lambda s, c: norm(seq([(click(.03, 3200, s), 0), (click(.05, 1400, s + 1), .07), (norm(sine(2600, .08) * np.exp(-T(.08) * 50)) * .5, .08)], .3)), .5)
LIB['beep'] = (lambda s, c: norm(seq([(sine(1900, .1) * env(.1, .005, .05, .05), 0), (sine(1900, .1) * env(.1, .005, .05, .05), .16)], .3)), .3)
LIB['buzzer'] = (lambda s, c: norm(lp(np.sign(sine(118, .45)), 2200) * adsr(.45, .01, .08)), .3)
LIB['brakes'] = (lambda s, c: norm(sine(glide(2400, 1900, 1.0), 1.0) * adsr(1.0, .05, .3) * .35 + hp(noise(1.0, s), 3000) * adsr(1.0, .4, .5) * .5 + lp(noise(1.0, s + 1), 200) * adsr(1.0, .05, .6) * .4), .35)
LIB['curtain'] = (lambda s, c: norm(seq([(click(.02, 3500, s + i) * .6, i * .045) for i in range(10)], .7) + bp(noise(.7, s), 1500, 6000) * adsr(.7, .1, .3) * .5), .45)
LIB['shake'] = (lambda s, c: norm(bp(noise(.5, s), 600, 4000) * (.5 + .5 * np.sin(2 * np.pi * 24 * T(.5))) * adsr(.5, .03, .15)), .4)
LIB['sob'] = (lambda s, c: norm(seq([(voice([190, 170, 150], [A, U, U], .45, .5, s), 0), (bp(noise(.2, s + 3), 600, 3000) * np.sin(np.pi * T(.2) / .2) * .5, .55)], .9)), .35)
LIB['tractor'] = (lambda s, c: norm(lp(saw(32 + 4 * np.sin(2 * np.pi * .7 * T(1.6)), 1.6) * (1 + .5 * np.sin(2 * np.pi * 16 * T(1.6))), 500) + lp(noise(1.6, s), 300) * .3) * adsr(1.6, .15, .4), .45)

# ---------- HUSS: efectos nuevos ----------
LIB['blow'] = (lambda s, c: norm(bp(noise(.6, s), 500, 2800) * adsr(.6, .06, .3)), .45)
LIB['chime'] = (lambda s, c: norm(sum(sine(f, 1.4) * np.exp(-T(1.4) * (3 + i)) for i, f in enumerate([1318, 1976, 2637]))), .35)
LIB['clap'] = (lambda s, c: norm(sum(np.pad(bp(noise(.06, s + k), 800, 4000) * env(.06, .001, .04), (int(k * .11 * SR), 0)) for k in range(6)[:1]) if False else seq([(bp(noise(.07, s + k), 800, 4000) * env(.07, .001, .05), k * .12 + (k % 2) * .02) for k in range(7)], 1.0)), .5)
LIB['guitar'] = (lambda s, c: norm(np.tanh(6 * sum(saw(f * (1 + .003 * i), 1.0) for i, f in enumerate([82.4, 123.5, 164.8, 110]))) * env(1.0, .005, .7)), .4)
LIB['net'] = (lambda s, c: norm(hp(noise(.5, s), 1800) * adsr(.5, .02, .35) + lp(noise(.5, s + 1), 200) * env(.5, .002, .12) * 1.5), .5)
LIB['record_scratch'] = (lambda s, c: norm(svf_bp(noise(.5, s), glide(2400, 300, .5, .6), 3) * adsr(.5, .01, .15)), .55)

for _a, _b in [('bass_hit','boom'),('drum_roll','ticks'),('power_down','hum_low'),('tsk','click_metal'),('ambience_low','wind'),('boing','spring'),('box_drop','thud'),('camera_beep','pling'),('creak','wood_creak'),('cuffs','click_metal'),('dough','slap'),('engine','wheels'),('fake_sneeze','cough'),('inhale','sigh'),('scan','zap'),('shout_f','shout_m'),('siren_short','alarm_soft'),('train_bell','bell_far'),('typing','ticks'),('water','splash')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

def render(cues, dur):
    out = np.zeros(int((dur + 3) * SR))
    for i, c in enumerate(cues):
        name = c['s']
        if name not in LIB: print('falta', name); continue
        seed = int(hashlib.md5(f"{name}{i}".encode()).hexdigest()[:8], 16) % 100000
        gen, lvl = LIB[name]
        x = gen(seed, c)
        if name not in ('riser', 'lullaby', 'lullaby2', 'bells7', 'braam', 'monitor_beep', 'flatline') and name not in FEST: x = shift(x, R(seed, 0.9, 1.1))   # variación
        at(out, x * lvl * c.get('g', 1), max(0, c['t']))
        if name in REC: at(out, rec(REC[name]) * lvl * .8 * c.get('g', 1), max(0, c['t']))
    return out[:int(dur * SR)]

def fill_gaps(cues, dur, maxgap=1.1):
    ts = sorted(c['t'] for c in cues); extra = []; fill = ['cloth', 'steps', 'breath', 'paper', 'steps_heavy', 'wind', 'drip', 'wood_creak']
    prev = 0.0
    for t in ts + [dur]:
        while t - prev > maxgap: prev += maxgap * 0.75; extra.append({'t': round(prev, 3), 's': fill[len(extra) % len(fill)], 'g': 0.6})
        prev = t
    return cues + extra

# --- FLASCHEN: alias ---
for _a, _b in [('angel_choir', 'choir'), ('bottle_roll', 'wheels'), ('brake', 'metal_creak'), ('bubbles', 'steam'), ('cafe', 'murmur'), ('catch', 'land'), ('cave_drip', 'tick_hollow'), ('click', 'click_set'), ('cork_pop', 'pop'), ('cup', 'cup_marble'), ('cushion', 'blanket'), ('doorbell', 'door_bell'), ('drill', 'neon_buzz'), ('dust_puff', 'feathers'), ('glass_clink', 'porcelain'), ('glass_creak', 'stretch_creak'), ('glass_thud', 'thump'), ('grunt', 'strain'), ('happy_hum', 'ding_soft'), ('knit', 'tick'), ('ouch', 'sigh'), ('pat', 'slap'), ('run_steps', 'run_cobble'), ('school_bell', 'bell_far'), ('shimmer', 'sparkle'), ('slowmo', 'whoosh'), ('squeak', 'spring'), ('tape_rip', 'rip'), ('tension_hit', 'braam'), ('tram_bell', 'bell_far'), ('city_amb', 'murmur'), ('creepy_ting', 'piano_note'), ('shout_f', 'shout_m'), ('hum_low', 'tension_str'), ('magic_hit', 'sparks'), ('party_horn', 'cheer'), ('cricket', 'crickets'), ('record_scratch', 'film_roll'), ('gasp', 'baby_gasp'), ('clock_tick', 'tick'), ('typing', 'ticks'), ('creak', 'wood_creak'), ('knock', 'table_bang'), ('box_drop', 'thump'), ('tsk', 'click_metal')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# --- KNOPF: efectos propios (monitor cardíaco, botón) y alias ---
LIB['monitor_beep'] = (lambda s, c: norm(sine(1000, .16) * adsr(.16, .004, .04)) * .7, .55)
LIB['flatline'] = (lambda s, c: norm(sine(1000, 2.6) * adsr(2.6, .004, .6)) * .7, .55)
LIB['button_click'] = (lambda s, c: norm(cat(lp(noise(.02, s), 6000) * np.exp(-T(.02) * 300), np.zeros(int(.03 * SR)), sine(glide(1800, 900, .12), .12) * np.exp(-T(.12) * 30) * .6 + lp(noise(.12, s + 1), 4000) * np.exp(-T(.12) * 60) * .5)), .7)
LIB['hum_glow'] = (lambda s, c: norm((sine(220, 1.2) + .5 * sine(330, 1.2) + .3 * sine(440 * (1 + .003 * np.sin(T(1.2) * 30)), 1.2)) * adsr(1.2, .2, .5)) * .6, .35)
LIB['whoosh_magic'] = (lambda s, c: norm(whoosh(.8, True, 400, 5000, s) * .7 + sine(glide(600, 2400, .8), .8) * adsr(.8, .05, .5) * .4), .6)
for _a, _b in [('alarm_beep', 'alarm'), ('alarm_ring', 'alarm'), ('argue', 'shout_m'), ('baby_coo', 'baby_gasp'), ('bench_creak', 'wood_creak'), ('birds_evening', 'birds'), ('birds_morning', 'birds'),
    ('breath_run', 'breath'), ('breath_shaky', 'breath'), ('breath_slow', 'breath'), ('can_kick', 'metal_hit'), ('can_roll', 'wheels'), ('cane_tap', 'knock'), ('chime_soft', 'ding_soft'), ('chuckle', 'laugh_old'),
    ('church_bells', 'bells'), ('clock_fast', 'ticks'), ('clock_rewind', 'clock_spin'), ('confetti_pop', 'confetti'), ('crowd_cheer_small', 'cheer'), ('crowd_ohh', 'shout_crowd'), ('crowd_tense', 'murmur'), ('crowd_tv', 'cheer'),
    ('ding_good', 'ding_soft'), ('door_whoosh', 'door_open'), ('gasp_crowd', 'gasp'), ('gasp_small', 'gasp'), ('goal_crowd', 'cheer'), ('groan', 'strain'), ('grumble', 'murmur'), ('hair_ruffle', 'cloth'), ('hand_squeeze', 'cloth'),
    ('heartbeat_soft', 'heartbeat'), ('hit_deep', 'impact'), ('hit_soft', 'impact_soft'), ('kitchen_clatter', 'spoon'), ('knife_down', 'click_metal'), ('laugh_kid', 'kids_laugh'), ('laugh_teen', 'laugh_m'), ('memory_whoosh', 'whoosh_soft'),
    ('mug_tip', 'porcelain'), ('munch', 'chew'), ('murmur_soft', 'murmur'), ('music_swell', 'strings'), ('net_swish', 'whoosh_soft'), ('night_amb', 'crickets'), ('nod', 'cloth'), ('page_turn', 'pages'), ('paper_slap', 'paper'),
    ('pillow', 'blanket'), ('pop_big', 'pop'), ('push', 'thud'), ('rewind', 'clock_spin'), ('room_tone', 'hum_low'), ('sad_hit', 'sad_tone'), ('sad_piano_hit', 'piano_note'), ('sheet_rustle', 'blanket'), ('shout_angry', 'shout_m'),
    ('shout_far', 'shout_m'), ('siren_far', 'siren'), ('sob_old', 'cry_girl'), ('soft_air', 'whoosh_soft'), ('sparkle_down', 'sparkle'), ('splat', 'slap'), ('stadium_crowd', 'shout_crowd'), ('steps_slow', 'steps'), ('steps_soft', 'steps'),
    ('story_hum', 'murmur'), ('tension_low', 'tension_str'), ('tension_tick', 'tick'), ('thunder_far', 'boom'), ('tick_fast', 'ticks'), ('trip', 'thud'), ('whittle', 'brush'), ('whoosh_ball', 'whoosh'), ('whoosh_time', 'whoosh_up'),
    ('wind_soft', 'wind'), ('wink', 'pling'), ('buzz', 'alarm_soft'), ('fanfare', 'bells'), ('punch', 'kick'), ('yawn', 'yawn_m'), ('sob', 'cry_girl'), ('steps_run', 'steps_run')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# --- SCHLUCK: cerveza (tragos, jarras, espuma), dinero, hipo y alias ---
def gulp_f(s, n=1, gap=.28):
    out = np.zeros(int((n * gap + .3) * SR))
    for k in range(n):
        d = .16; t = T(d); f = glide(160 * R(s + k, .9, 1.15), 330 * R(s + k + 7, .9, 1.1), d, .6)
        b = norm(sine(f, d) * np.sin(np.pi * t / d) ** 1.5) * .9 + norm(lp(noise(d, s + k), 600)) * np.exp(-t * 30) * .3
        at(out, b, k * gap)
    return norm(out)
def clink_f(s, f=2600): d = .5; t = T(d); return norm(sum(sine(f * m * R(s + i, .98, 1.02), d) * np.exp(-t * (14 + i * 6)) for i, m in enumerate([1, 1.62, 2.31, 3.1])) + hp(noise(d, s), 3000) * np.exp(-t * 80) * .5)
def glass_down_f(s): out = np.zeros(int(.6 * SR)); at(out, norm(lp(noise(.12, s), 300)) * np.exp(-T(.12) * 30), 0); at(out, clink_f(s, 1900) * .5, .005); return norm(out)
def pour_f(s, d=1.2): t = T(d); x = bp(noise(d, s), 400, 2600) * (.6 + .4 * np.sin(2 * np.pi * 9 * t)); bub = seq([(norm(sine(glide(500 * R(s + k), 1200, .05), .05) * np.exp(-T(.05) * 60)) * .3, k * d / 22) for k in range(22)], d); return norm(x * adsr(d, .05, .3) + bub)
def fizz_f(s, d=1.0): t = T(d); x = hp(noise(d, s), 4000) * (np.random.default_rng(s).random(int(d * SR)) > .985) * 3 + hp(noise(d, s + 1), 6000) * .3; return norm(x * adsr(d, .02, .4))
def pop_cork(s): out = np.zeros(int(.7 * SR)); at(out, norm(sine(glide(900, 300, .05), .05) * np.exp(-T(.05) * 40)), 0); at(out, norm(hp(noise(.6, s), 2500) * adsr(.6, .005, .3)) * .5, .03); return norm(out)
def hic_f(s, f=330): d = .22; t = T(d); v = voice([f, f * 1.5, f * 1.2], [I_, I_, E], d, .25, s); return norm(v[:len(t)] * np.exp(-t * 9) + pad(norm(hp(noise(.05, s), 1500)) * np.exp(-T(.05) * 60), d)[:len(t)] * .4)
def ahh_f(s, f=150): return norm(voice([f * 1.3, f * 1.1, f * .9], [A, A, A], .7, .45, s) * adsr(.7, .04, .3))
def splash_f(s, d=.7): t = T(d); return norm(bp(noise(d, s), 300, 5000) * np.exp(-t * 6) + lp(noise(d, s + 1), 250) * np.exp(-t * 10) * .8)
def river_f(s, d=2.0): t = T(d); return norm(bp(noise(d, s), 200, 2500) * (.7 + .3 * np.sin(2 * np.pi * 1.3 * t)) * adsr(d, .2, .5) + seq([(norm(sine(glide(300 * R(s + k), 700, .08), .08) * np.exp(-T(.08) * 40)) * .25, k * d / 16) for k in range(16)], d))
def trombone_f(s): fs = [233, 220, 207, 185]; out = np.zeros(int(1.6 * SR)); [at(out, norm(lp(saw(glide(f, f * .97, .38), .38), 1600)) * env(.38, .02, .2), i * .36) for i, f in enumerate(fs)]; return norm(out)
def counter_f(s, d=1.0): return norm(seq([(click(.02, 2200 + (k % 3) * 400, s + k), k * .045) for k in range(int(d / .045))], d))
def phone_vib(s, d=1.0): t = T(d); return norm(lp(sine(150, d) * (np.sin(2 * np.pi * 2.2 * t) > 0), 400) * adsr(d, .01, .1))
def ring_f(s, d=1.2): t = T(d); return norm((sine(1320, d) + sine(1650, d)) * (np.sin(2 * np.pi * 12 * t) > 0) * (t % .6 < .4) * .5)
LIB.update({
  'gulp': (lambda s, c: gulp_f(s, 2), .5), 'gulp_long': (lambda s, c: gulp_f(s, 4, .24), .5), 'gulp_nervous': (lambda s, c: gulp_f(s, 1), .5),
  'glass_down': (lambda s, c: glass_down_f(s), .5), 'prost': (lambda s, c: norm(seq([(clink_f(s), 0), (clink_f(s + 3, 2300) * .8, .05), (clink_f(s + 5, 2800) * .6, .11)], .7)), .5),
  'pour': (lambda s, c: pour_f(s), .5), 'fizz': (lambda s, c: fizz_f(s), .4), 'bottle_open': (lambda s, c: pop_cork(s), .5), 'can_open': (lambda s, c: pop_cork(s + 9), .5),
  'hiccup': (lambda s, c: hic_f(s, 300 * R(s, .9, 1.15)), .6), 'ahh': (lambda s, c: ahh_f(s), .45), 'splash': (lambda s, c: splash_f(s), .5), 'river': (lambda s, c: river_f(s), .5),
  'water_slosh': (lambda s, c: river_f(s + 3, 1.2), .45), 'foam_gush': (lambda s, c: norm(river_f(s, 1.5) + fizz_f(s, 1.5)[:int(1.5 * SR)] * .5), .55), 'fountain': (lambda s, c: river_f(s + 7, 1.6), .5),
  'paddle': (lambda s, c: splash_f(s + 2, .4), .45), 'sad_trombone': (lambda s, c: trombone_f(s), .4), 'counter_fast': (lambda s, c: counter_f(s), .45), 'rattle': (lambda s, c: counter_f(s + 4, .8), .45),
  'phone_vibrate': (lambda s, c: phone_vib(s), .5), 'ringtone': (lambda s, c: ring_f(s), .35),
})
for _a, _b in [('cash_reg', 'cash'), ('money_rain', 'coins'), ('money_burst', 'cash'), ('crowd_cheer', 'cheer'), ('crowd_stadium', 'stadium_crowd'), ('ding', 'ding_good'), ('double', 'ding_good'), ('hello_f', 'shout_f'), ('scale_tip', 'metal_creak'), ('wipe', 'brush'), ('notif', 'ding_soft'), ('scan', 'beep'), ('double', 'ding'), ('oompah', 'cheer'), ('accordion', 'murmur'),
  ('hello_f', 'hey'), ('keys', 'click_metal'), ('shh', 'whoosh_soft'), ('laugh_f', 'laugh_m'), ('whistle_half', 'whistle'), ('spit_take', 'spit'), ('chuckle_m', 'laugh_m'), ('pages_flip', 'pages'), ('glass_slide', 'wheels'),
  ('flag_flutter', 'cloth'), ('pen_click', 'click_set'), ('fist', 'table_bang'), ('sneak', 'steps'), ('owl', 'pigeon'), ('scream_m', 'shout_m'), ('gavel', 'table_bang'), ('wallet', 'cloth'), ('moth', 'feathers'),
  ('xray', 'neon_buzz'), ('boing', 'spring'), ('cough', 'sigh'), ('wood_crack', 'wood_creak'), ('rat', 'squeak'), ('warning', 'alarm_soft'), ('tense', 'tension_str'), ('magic_rise', 'riser_short'), ('sizzle', 'steam'),
  ('struggle', 'strain'), ('screams', 'shout_crowd'), ('car_horn', 'honk'), ('phone_dial', 'beep'), ('cry_m', 'cry_girl'), ('sniff', 'sigh'), ('silence', 'wind'), ('echo_drip', 'drip'), ('explosion_gold', 'boom'),
  ('camera_shutter', 'click_set'), ('office_amb', 'murmur'), ('phone_line', 'beep'), ('down_whistle', 'whoosh_down'), ('crash', 'impact'), ('question', 'pling'), ('hmm', 'murmur'), ('reveal', 'ding_reveal'),
  ('drumroll', 'ticks'), ('room_amb', 'hum_low'), ('mystery', 'tension_str'), ('dream', 'sparkle'), ('stamp', 'thud'), ('throw', 'whoosh'), ('street', 'murmur'), ('iris_pop', 'pop'), ('zoom_in', 'whoosh_up'),
  ('confetti_pop', 'pop'), ('clap', 'clap'), ('alarm', 'alarm_soft'), ('hey', 'shout_m'), ('swoosh_up', 'whoosh_up'), ('zoom_fast', 'whoosh_up'), ('flash', 'pling'), ('swipe', 'whoosh_soft'), ('paper', 'paper'),
  ('glass_clink', 'porcelain'), ('crowd_murmur', 'murmur'), ('choir', 'choir'), ('coins', 'coins'), ('ding_soft', 'ding'), ('ding_reveal', 'ding'), ('power_on', 'neon_buzz'), ('wind', 'wind'), ('bells', 'bell_far'),
  ('crickets', 'crickets'), ('steps', 'steps'), ('drip', 'tick_hollow'), ('birds', 'chirps'), ('gong', 'bell_far'), ('steam', 'steam'), ('bubbling', 'steam'), ('shimmer', 'sparkle'), ('slowmo', 'whoosh'), ('heartbeat', 'heartbeat')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# librería de efectos grabados (recursos/sfxlib.py)
import sys as _s, os as _o; _s.path.insert(0, _o.path.join(_o.path.dirname(_o.path.abspath(__file__)), 'recursos'))
import sfxlib; sfxlib.registrar(LIB, SR)
# alias para vergleich
for _a, _b in [('ahem', 'cough'), ('applause', 'clap'), ('barrier_slam', 'metal_hit'), ('bell', 'door_bell'), ('bottle_drop', 'glass_thud'), ('buzzer_no', 'buzzer'),
               ('cafe_ambience', 'cafe'), ('chain', 'chain_rattle'), ('confused', 'question'), ('crowd_angry', 'shout_crowd'), ('crowd_panic', 'screams'), ('crunch', 'munch'),
               ('cup_set', 'cup'), ('engine_rev', 'engine'), ('fist_bump', 'fist'), ('flag_flap', 'flag_flutter'), ('glass_knock', 'hand_glass'), ('glass_ring', 'glass_clink'),
               ('grab', 'glove_grab'), ('hello', 'hey'), ('hmph', 'tsk'), ('ladder', 'metal_creak'), ('laugh', 'laugh_m'), ('lock_click', 'lock'), ('marker', 'pen'),
               ('megaphone', 'shout_m'), ('plastic_bag', 'sheet_rustle'), ('point', 'swipe'), ('robot_voice', 'glitch'), ('rope_creak', 'wood_creak'), ('servo', 'gears'),
               ('sneak_steps', 'steps_soft'), ('speaker_crackle', 'tv_static'), ('spin', 'whirl'), ('stadium_roar', 'goal_crowd'), ('tap_foot', 'stone_step'), ('trash', 'trash_hit'),
               ('wave', 'whoosh_soft'), ('whistle_ref', 'whistle')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# alias para exglas
for _a, _b in [('aww', 'sigh'), ('bike_bell', 'door_bell'), ('breath_in', 'breath'), ('car_door', 'door_slam'), ('chatter', 'kids_chatter'), ('clock_cuckoo', 'cuckoo'),
               ('counter_tick', 'r_tick'), ('crane_up', 'whoosh_up'), ('cutlery', 'dishes'), ('cymbal', 'bass_hit'), ('door_knock', 'knock'), ('fireplace', 'fire_crackle'),
               ('footsteps_snow', 'steps_snow'), ('giggle', 'kids_laugh'), ('hairdryer', 'microwave'), ('hamster_wheel', 'squeak'), ('knife_chop', 'r_k_chop'), ('laugh_girl', 'laugh_f'),
               ('letter', 'paper'), ('mic_feedback', 'ding_soft'), ('mic_tap', 'knock'), ('paper_crumple', 'r_paper'), ('paper_flutter', 'r_paper_sketchbook_page_flips'),
               ('paper_unroll', 'r_paper_02'), ('party_music', 'party_horn'), ('plate_set', 'plate'), ('pop_cork', 'cork_pop'), ('scissors', 'r_k_knifeslice'), ('shout_name', 'shout_f'),
               ('sigh_happy', 'sigh'), ('spotlight', 'bass_hit'), ('squeeze', 'hand_squeeze'), ('squirt', 'r_splash_01'), ('trash_can', 'trash_hit'), ('water_fountain', 'fountain'), ('zipper', 'jacket_zip')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# alias para linie
for _a, _b in [('awww', 'aww'), ('bass_drop', 'bass_hit'), ('cartoon_wave', 'whoosh_soft'), ('crowd_gasp', 'gasp_crowd'), ('flash_pop', 'pop_big'), ('iris_in', 'iris_pop'),
               ('music_box', 'musicbox2'), ('scream', 'scream_m')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# --- HIRTE: alias ---
for _a, _b in [('bone_crack', 'crash_wood'), ('drum', 'kick'), ('grab', 'cloth'), ('music_box', 'lullaby'), ('rumble', 'hum_low'), ('rustle', 'leaves'), ('whoosh_soft', 'whoosh'), ('swoosh_up', 'whoosh_up'), ('impact_soft', 'thud'), ('thump', 'thud'), ('fist', 'kick'), ('soft_air', 'breath'), ('pling', 'ding_soft'), ('tape', 'rip'), ('whirl', 'clock_spin'), ('click_set', 'click_metal')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# --- BALLON: alias ---
for _a, _b in [('baby_laugh', 'baby_coo'), ('bell_shop', 'door_bell'), ('box', 'cardboard'), ('bump', 'hit_soft'), ('chains', 'chain_rattle'), ('crowd', 'crowd_murmur'), ('crowd_laugh', 'crowd_ohh'),
               ('dizzy', 'whirl'), ('drone_low', 'drone'), ('girl_laugh', 'laugh_girl'), ('gong_low', 'r_gong_01'), ('grr', 'growl'), ('hit_dark', 'hit_deep'), ('inflate', 'squeak'), ('measure', 'click_metal'),
               ('metal_shine', 'magic_hit'), ('organ', 'music_box'), ('page', 'page_turn'), ('phone_buzz', 'phone_vibrate'), ('rope_slip', 'rope_creak'), ('rope_tight', 'rope_creak'), ('rope_twist', 'rope_creak'),
               ('saw', 'r_wood_squeak'), ('scissors_open', 'scissors'), ('sheets', 'cloth'), ('snip', 'scissors'), ('step', 'stone_step'), ('step_back', 'steps_soft'), ('tense_hit', 'tense'), ('tie', 'cloth'),
               ('toilet_flush', 'r_toilet_01'), ('tweezers', 'click_metal')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# --- SOMMER: alias ---
for _a, _b in [('pebble_drop', 'r_rpg_item_stone'), ('book_thud', 'r_k_bookplace'), ('calculator', 'r_typing'), ('echo_shout', 'shout_m'), ('horn', 'r_barco_tangtang'), ('metal_step', 'r_metal_hit'),
               ('ow', 'gasp'), ('rubber_squeak', 'squeak'), ('sand_steps', 'r_hand_digging_dirt_leaves_crunch'), ('scratch', 'r_pencil_scratch'), ('shop_bell', 'door_bell'), ('stick', 'r_wood_hit'),
               ('stone_scrape', 'r_scrape'), ('wave_wash', 'r_sea'), ('wonder', 'sparkle')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]


# alias de TIEFSEE (nombres de los planos → efectos existentes)
for _a, _b in {'air_vent': 'r_air', 'alarm_far': 'alarm_soft', 'alarm_short': 'alarm_beep', 'alert_beep': 'alarm_beep', 'ash_fall': 'r_loop_rain', 'bang_big': 'boom', 'basket': 'box', 'binoculars': 'click_metal', 'bonk': 'boing_metal', 'breath_out': 'breath_slow', 'bus_horn': 'horn', 'calm_pad': 'ambience_low', 'car_horn_soft': 'car_horn', 'computer_room': 'r_bleepingcomputer', 'confirm_beep': 'ding_good', 'counter_fall': 'clock_rewind', 'counter_stop': 'freeze', 'counter_up': 'counter_fast', 'crane_motor': 'crane_up', 'crate_drop': 'box_drop', 'current_flow': 'r_loop_water_flowing', 'cut_plant': 'cortar', 'dark_flow': 'r_loop_water', 'deep_hum': 'hum_low', 'deep_rumble': 'earthquake', 'dive_whoosh': 'door_whoosh', 'draw_line': 'pencil', 'drip_echo': 'echo_drip', 'drone_buzz': 'drone', 'dust': 'dust_puff', 'engine_start': 'engine', 'error_beep': 'buzzer_no', 'evening_pad': 'ambience_low', 'fail_buzz': 'buzzer_no', 'fail_sting': 'hit_dark', 'filter_hum': 'machine_hum', 'final_chord': 'music_swell', 'flashback': 'memory_whoosh', 'flee_whoosh': 'door_whoosh', 'footsteps_crowd': 'crowd_run', 'forklift': 'engine', 'gasp_kid': 'baby_gasp', 'gate_slam': 'barrier_slam', 'gate_swing': 'metal_creak', 'geiger': 'buzz', 'glass_tap': 'glass_knock', 'grass_roll': 'ball_roll', 'hatch_hiss': 'r_air', 'heavy_flow': 'r_loop_water', 'helmet_click': 'click_metal', 'high_five': 'clap_solo', 'highlight': 'ding_reveal', 'hope_chime': 'chime', 'hydraulic': 'r_machine', 'impact_big': 'hit_deep', 'intake_hum': 'hum_low', 'keyboard': 'r_mouse_clicks_scrolls', 'keyboard_fast': 'r_mouse_clicks_scrolls', 'life_pad': 'music_swell', 'machine_clunk': 'click_metal', 'machine_stop': 'power_down', 'magic_chime': 'chime', 'manta_swoosh': 'door_whoosh', 'metal_clank': 'metal_hit', 'metal_grip': 'click_metal', 'metal_groan': 'metal_creak', 'metal_strain': 'metal_creak', 'monster_roar': 'growl', 'monster_screech': 'r_lion_growl', 'monster_screech_far': 'growl', 'mud_bubble': 'r_pantano_bubbling', 'mud_gush': 'r_mud', 'muffled_screech': 'growl', 'night_pad': 'night_amb', 'pa_chime': 'bell_shop', 'paper_roll': 'paper_unroll', 'paper_slide': 'paper', 'paper_tap': 'paper', 'power_up': 'power_on', 'probe_beep': 'monitor_beep', 'propeller': 'engine', 'pump_start': 'machine_hum', 'pump_stop': 'power_down', 'radio_click': 'click', 'radio_grab': 'grab', 'radio_voice': 'mic_tap', 'rain_heavy': 'lluvia', 'realize': 'ding_reveal', 'relief_sigh': 'breath_slow', 'reverse_beep': 'beep', 'rip_crash': 'crash_wood', 'rock_drop': 'r_rock_hit', 'rock_grind': 'r_rock_breaking', 'rocks_settle': 'r_rock_falling', 'rockslide': 'r_rock_falling', 'rush_dark': 'r_loop_water', 'rust_burst': 'dust_puff', 'sad_pad': 'ambience_low', 'screen_on': 'power_on', 'silence_tone': 'hum', 'sink_whoosh': 'door_whoosh', 'slow_pour': 'pour', 'soft_pad': 'ambience_low', 'sonar_ping': 'pling', 'squeak_breath': 'gulp', 'squeak_wipe': 'glass_slide', 'squelch': 'r_mud', 'static': 'glitch', 'stomp': 'land', 'strain_grunt': 'grunt', 'sub_engine': 'engine', 'sub_hum': 'hum_low', 'sub_zip': 'car_pass', 'success_chime': 'fanfare', 'swing_creak': 'chair_creak', 'switch_click': 'click', 'tablet_beep': 'beep', 'tablet_tap': 'click', 'tap_chest': 'pat', 'tension_riser': 'r_riser', 'torpedo': 'door_whoosh', 'underwater_ambience': 'ambience_low', 'vacuum': 'hairdryer', 'valve_lock': 'lock_click', 'valve_turn': 'metal_creak', 'volcano_boom': 'explosion', 'warm_pad': 'music_swell', 'water_drink': 'drink', 'water_rush': 'r_loop_water_flowing', 'water_stream': 'r_loop_water_flowing', 'water_suck': 'gulp_long', 'water_whoosh': 'door_whoosh', 'waterfall_roar': 'r_loop_water', 'welding': 'buzz', 'whale_far': 'hum_low', 'wheelchair_roll': 'chair_roll', 'whimper': 'cry_girl', 'window_knock': 'glass_knock', 'wings_flap': 'flag_flap', 'shrug': 'cloth'}.items():
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# alias de WEIHNACHT
for _a, _b in {'bell_tiny': 'bell_shop', 'bells_church': 'church_bells', 'bells_sleigh': 'bells', 'book_hug': 'cloth_rustle', 'book_slide': 'paper_slide', 'box_creak': 'r_wood_squeak', 'branch_creak': 'wood_creak', 'buckle_click': 'helmet_click', 'cash_empty': 'cash', 'cash_register': 'cash_reg', 'ceramic_thud': 'porcelain_break', 'cicadas': 'cicada', 'clock_bell': 'bell_big', 'cloth_pile': 'cloth', 'cloth_whip': 'whoosh_soft', 'coin_ring': 'metal_shine', 'crash_boxes': 'box_drop', 'crowd_boo': 'crowd_angry', 'crowd_groan': 'aww', 'crowd_ooh': 'crowd_ohh', 'crown_shine': 'metal_shine', 'door_rattle': 'r_k_metallatch', 'drag_snow': 'snow_crunch', 'drum_roll_short': 'drum_roll', 'echo_empty': 'gym_echo', 'firework_boom': 'r_fw', 'firework_crackle': 'fireworks', 'firework_far': 'firework', 'firework_launch': 'r_fw_01', 'flashlight_click': 'switch_click', 'footstep_wood': 'r_footstep_wood', 'fuse_hiss': 'sizzle', 'fuse_rope': 'rope_creak', 'gesture': 'cloth', 'glass_bounce': 'glass_clink', 'glass_rain': 'r_glass_falling', 'handshake': 'hand_squeeze', 'helmet_bonk': 'boing_metal', 'ho_ho': 'laugh_deep', 'horse_trot': 'hooves', 'humming': 'happy_hum', 'ice_creak': 'ice_crack', 'ice_cream_bell': 'bell_shop', 'ice_shatter': 'glass_break', 'kid_giggle': 'giggle', 'kid_shout': 'scream_kid', 'kid_yay': 'kids_cheer', 'kids_murmur': 'kids_chatter', 'kids_shout': 'shout_crowd', 'kids_tease': 'kids_laugh', 'knock_helmet': 'knock', 'ladder_climb': 'ladder', 'land_snow': 'thud_snow', 'lock_rattle': 'chain_rattle', 'marker_squeak': 'marker', 'match_strike': 'ignite', 'megaphone_on': 'megaphone', 'metal_ting': 'metal_shine', 'muffled_voices': 'murmur_soft', 'mug_fall': 'cup', 'mug_slam': 'table_bang', 'oof': 'ouch', 'oops': 'hmph', 'page_flip_fast': 'pages_flip', 'pant': 'breath_run', 'paper_flip': 'page_turn', 'paper_rustle': 'papel_arruga', 'paper_tear': 'rip', 'peek': 'sneak', 'phone_hangup': 'phone_off', 'pool_splash': 'splash', 'radio_music': 'music_box', 'reindeer_snort': 'whinny', 'rocket_launch': 'r_fw_02', 'rope': 'rope_tight', 'running_snow': 'run_grass', 'rustle_branch': 'leaves', 'sack_drag': 'scrape', 'salute': 'cloth', 'shake_cloth': 'cloth_rustle', 'shake_head': 'whoosh_soft', 'shuffle': 'steps_soft', 'silence_wind': 'wind_soft', 'sled_creak': 'wood_creak', 'sled_slide': 'snow_splash', 'slide_whoosh': 'whoosh_down', 'slowmo_whoosh': 'slowmo', 'sneaky_pluck': 'sneak', 'snore_soft': 'snore', 'snow_poof': 'snow_splash', 'snow_settle': 'snow_crunch', 'spoon_clink': 'spoon', 'step_ice': 'snow_steps', 'straw_rustle': 'rustle', 'suitcase_close': 'r_k_metallatch', 'suitcase_open': 'briefcase', 'suitcase_roll': 'wheels', 'summer_birds': 'birds_morning', 'suspense_sting': 'tension_hit', 'tension_riser_short': 'riser_short', 'thud_soft': 'impact_soft', 'tin_tap': 'can_kick', 'tiptoe': 'sneak_steps', 'tractor_horn': 'horn', 'traffic_beep': 'beep', 'trombone_fail': 'sad_trombone', 'warm_chime': 'chime_soft', 'watch_tick': 'tick', 'water_hiss': 'steam', 'whip': 'swoosh_up', 'yuck': 'hmph'}.items():
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]


# alias de KLINGE
for _a, _b in {'anvil': 'r_metal_hit_03', 'armor_step': 'r_metal_05', 'campfire': 'fire_crackle', 'cartoon_boing': 'boing_metal', 'cave_echo': 'cave_drip', 'clunk': 'r_metal_falling_02', 'counter': 'drum_roll_short', 'crack_ground': 'r_rock_breaking_01', 'dark_hit': 'hit_dark', 'dark_whoosh': 'whoosh_magic', 'dragon_breath': 'breath_heavy', 'dragon_growl': 'r_rpg_creature_monster_02', 'dragon_roar': 'r_rpg_creature_roar_01', 'dragon_rumble': 'r_rpg_creature_monster_04', 'dragon_step': 'boom_grave', 'dramatic_hit': 'tension_hit', 'drop_wood': 'r_wood_falling_01', 'electric_flicker': 'speaker_crackle', 'eyes_open': 'tense_hit', 'fail_horn': 'error_beep', 'fall_scream': 'scream_m', 'fall_whoosh': 'dive_whoosh', 'fanfare_far': 'fanfare', 'fire_build': 'fire_roar', 'footstep_stone': 'stone_step', 'forest_birds': 'birds_morning', 'golem_roar': 'r_rpg_creature_roar_03', 'hit_heavy': 'hit_deep', 'hit_wood': 'r_wood_hit_02', 'jaw_creak': 'r_wood_squeak_01', 'land_heavy': 'fall_crash', 'laugh_boy': 'laugh_teen', 'level_up': 'success_chime', 'low_drone': 'deep_rumble', 'magic_beam': 'magic_rise', 'magic_hum': 'whoosh_magic', 'metal_drop': 'r_metal_falling_03', 'metal_rattle': 'r_rpg_chain_01', 'metal_ring': 'metal_ting', 'night_forest': 'r_owl_hoot', 'notification': 'notif', 'rock_split': 'r_rock_breaking_02', 'rocks_crash': 'r_rock_breaking', 'rocks_fall': 'r_rock_falling_03', 'rocks_step': 'r_rpg_stones_01', 'rune_glow': 'magic_chime', 'rust_crumble': 'r_rpg_stones_02', 'sad_sting': 'sad_piano_hit', 'shing': 'metal_shine', 'slime_hop': 'squish', 'slime_pop': 'splat', 'slime_squish': 'squish', 'sting_end': 'ding_reveal', 'sword_clang': 'r_metal_hit_01', 'sword_draw': 'metal_rip', 'tension': 'tense_hit', 'tink': 'metal_ting', 'torch_ignite': 'fire_whoosh', 'whoosh_big': 'slowmo_whoosh', 'whoosh_in': 'whoosh_up', 'wind_night': 'wind_howl', 'wings': 'wings_flap', 'wood_break': 'r_wood_breaking_01'}.items():
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# alias de HAARE
for _a, _b in {'argument': 'argue', 'armor_crash': 'r_metal_falling_03', 'armor_rattle': 'r_metal_03', 'army_drums': 'r_djembe2', 'baby_giggle': 'baby_laugh', 'blabla': 'r_murmur', 'body_fall': 'thud', 'boo': 'crowd_boo', 'car_creak': 'metal_creak', 'chest_open': 'suitcase_open', 'clipper': 'buzz', 'clipper_soft': 'hum', 'crowd_scream': 'crowd_panic', 'deflate': 'whoosh_down', 'dun_dun': 'suspense_sting', 'dungeon_boom': 'boom_grave', 'evil_sting': 'tension_hit', 'fail': 'trombone_fail', 'girl_cry': 'cry_girl', 'girl_scream': 'scream_girl', 'glass_squeak': 'rubber_squeak', 'hair_stroke': 'hair_ruffle', 'harp': 'magic_chime', 'heart_pop': 'pop', 'heave': 'strain_grunt', 'heels': 'heel_steps', 'hmpf': 'hmph', 'ice_rattle': 'glass_rattle', 'jingle': 'success_chime', 'kid_laugh': 'laugh_girl', 'kids_playing': 'kids_chatter', 'knees_drop': 'thud_soft', 'knock_soft': 'knock', 'leather': 'r_k_handlesmallleather', 'love': 'warm_chime', 'man_scream': 'scream_m', 'march': 'footsteps_crowd', 'metal_snap': 'r_metal_hit_04', 'mirror_shimmer': 'shimmer', 'romantic': 'warm_pad', 'rope_snap': 'snap', 'scissors_big': 'scissors', 'scratch_fast': 'scratch', 'scribble': 'pencil', 'skid': 'scrape', 'slurp': 'sip', 'splash_big': 'r_splash_01', 'splash_small': 'splash', 'step_heavy': 'steps_heavy', 'stone_crack': 'r_rock_breaking_02', 'stone_grind': 'rock_grind', 'stone_touch': 'stone_scrape', 'twinkle': 'sparkle', 'violin_sad': 'sad_pad', 'water_drip': 'drip_echo', 'whistle_fall': 'down_whistle'}.items():
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# PFEIFER: efectos propios
def _L(n): return LIB[n][0]
def _hu(s, k): return shift(_L('r_wood_hit_0%d' % (1 + (s + k) % 3))(s, {}), 1.35 + .12 * (k % 4))
def _mixs(d, items):
    o = np.zeros(int(d * SR))
    for x, t, g in items: i = int(t * SR); m = min(len(x), len(o) - i); o[i:i + m] += norm(x)[:m] * g if m > 0 else 0
    return norm(o)
LIB['klack'] = (lambda s, c: _mixs(.5, [(_hu(s, 0), 0, 1), (_hu(s, 2), .075, .55), (impact(.3, 90, 50, .2, s), 0, .35)]), .95)
LIB['bones_rattle'] = (lambda s, c: _mixs(.8, [(_hu(s, k), .05 * k + .02 * ((k * 7) % 3), .9 - .08 * k) for k in range(9)]), .6)
LIB['bone_drop'] = LIB['klack']
LIB['giant_step'] = (lambda s, c: _mixs(.8, [(impact(.7, 62, 28, .15, s), 0, 1), (_L('r_mud')(s, {}), .03, .3)]), .85)
LIB['thud_heavy'] = (lambda s, c: _mixs(1.2, [(impact(1.1, 70, 26, .4, s), 0, 1), (_L('cloth')(s, {}), .02, .3), (_hu(s, 1), .1, .3)]), 1.0)
LIB['hiss'] = (lambda s, c: norm(bp(noise(.6, s), 2500, 7000) * env(.6, .04, .4)), .4)
for _a, _b in {'bark_small': 'bark', 'dish_shake': 'coins', 'dog_pant': 'breath', 'flicker_out': 'zap', 'howl': 'bark', 'kid_call': 'shout_m', 'pointer_tap': 'r_wood_hit_02', 'puff': 'whoosh_soft', 'whistle_kid': 'whistle', 'wood_hit_big': 'r_wood_hit_03bb'}.items():
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]
LIB['bark_small'] = (lambda s, c: shift(_L('bark')(s, c), 1.5), LIB['bark'][1]); LIB['kid_call'] = (lambda s, c: shift(_L('shout_m')(s, c), 1.6), .4)
# ---------- HERZSCHLAG: tambor gigante, hipo, garras, transiciones (corazón, nube, tela, agua, contraventana) y capas dramáticas ----------
def _rev(x, d=1.6, mix=.35, s=0, lo=180, hi=5200, pre=.018):   # sala: respuesta de ruido que se apaga (convolución)
    n = int(d * SR); t = np.arange(n) / SR; ir = bp(np.random.default_rng(900 + s % 9).normal(0, 1, n) * np.exp(-t * 6.2 / d), lo, hi); ir = np.pad(ir, (int(pre * SR), 0))
    L = len(x) + len(ir); N = 1 << int(np.ceil(np.log2(L))); y = np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(ir, N), N)[:L]; o = np.zeros(L); o[:len(x)] += x
    return norm(o + y / (np.abs(y).max() + 1e-9) * np.abs(x).max() * mix)
def _tel(x, k=.75):   # armónicos de los graves: que el tambor se oiga también en el altavoz de un móvil
    x = norm(x); g = lp(lp(x, 170), 170); h = norm(np.tanh(g / (np.abs(g).max() + 1e-9) * 5) - .25 * np.tanh(g / (np.abs(g).max() + 1e-9) * 2) + .5 * np.abs(g / (np.abs(g).max() + 1e-9))); h = bp(bp(h, 130, 620), 130, 700); return norm(x - .62 * lp(x, 62) + norm(h) * k)
def taiko_f(s, big=1.0, d=1.5):   # parche enorme: golpe de baqueta, caída de tono, modos de membrana y sala
    r = np.random.default_rng(s); f = 64 * r.uniform(.96, 1.05) / big ** .35; t = T(d)
    body = sine(f * (1 + .9 * np.exp(-t * 34) + .12 * np.exp(-t * 6)), d) * np.exp(-t * 4.4 / big)
    ov = sum(a * sine(f * m * (1 + .35 * np.exp(-t * 40)), d, r.uniform(0, 6)) * np.exp(-t * k) for m, a, k in [(1.59, .5, 8), (2.14, .32, 11), (2.65, .22, 14), (3.16, .14, 18), (4.2, .08, 24)])
    return _rev(norm(np.tanh(norm(body + ov * .95 + lp(noise(d, s), 900) * np.exp(-t * 46) * 1.1 + bp(noise(d, s + 1), 900, 4200) * np.exp(-t * 170) * .55) * 2.2)), 1.4 * big ** .4, .3, s, 90, 2600) if big < .7 else _tel(_rev(norm(np.tanh(norm(body + ov * .95 + lp(noise(d, s), 900) * np.exp(-t * 46) * 1.1 + bp(noise(d, s + 1), 900, 4200) * np.exp(-t * 170) * .55) * 2.2)), 1.4 * big ** .4, .3, s, 90, 2600))
def bumm_f(s):   # EL golpe: el tambor más grande del mundo
    d = 2.6; t = T(d); sub = sine(26 + 30 * np.exp(-t * 7), d) * np.exp(-t * 1.9); o = np.zeros(int(3.4 * SR)); at(o, taiko_f(s, 2.2, 2.4)[:int(3.3 * SR)], 0); at(o, taiko_f(s + 3, 1.2, 1.2) * .5, .012); at(o, sub * .9, 0); at(o, norm(bp(noise(.5, s), 300, 2600) * np.exp(-T(.5) * 14)) * .4, 0)
    return _tel(np.tanh(o * 1.5), .9)
def hic2_f(s, f=430):   # hipo de niño: aspiración corta + «hic» agudo + cierre
    d = .3; o = np.zeros(int(d * SR)); at(o, norm(bp(noise(.05, s), 900, 4200) * env(.05, .02, .03)) * .35, 0); v = voice([f * .9, f * 1.75, f * 1.35], [I_, I_, E], .17, .22, s); at(o, v * np.exp(-T(len(v) / SR)[:len(v)] * 9), .035); at(o, click(.025, 900, s) * .5, .2); return norm(o)
def hic_riese_f(s):   # hipo del gigante: voz enorme, golpe de aire y eco de valle
    d = .8; v = voice([92, 178, 140, 88], [I_, I_, E, E], .42, .3, s); o = np.zeros(int(1.4 * SR)); at(o, v, .02); at(o, impact(1.1, 74, 26, .4, s) * .9, .04); at(o, norm(lp(noise(.7, s), 700) * env(.7, .02, .35)) * .5, .05); return _tel(_rev(norm(o), 2.6, .5, s, 80, 2400), .5)
def claws_f(s, n=9, gap=.062): r = np.random.default_rng(s); return norm(seq([(click(.016, r.uniform(2200, 4200), s + i) * r.uniform(.5, 1) + np.pad(norm(sine(r.uniform(700, 1000), .012) * np.exp(-T(.012) * 260)) * .5, (0, 0))[:int(.016 * SR)] if False else click(.016, r.uniform(2200, 4200), s + i) * r.uniform(.5, 1), i * gap + r.uniform(-.012, .012) + .02) for i in range(n)], n * gap + .1))
def slide_f(s, d=.8, f0=520, f1=1700): t = T(d); f = glide(f0, f1, d, 1.3) * (1 + .012 * np.sin(2 * np.pi * 7 * t)); return norm((sine(f, d) + .22 * sine(f * 2, d) + .08 * sine(f * 3, d)) * adsr(d, .03, .08) + bp(noise(d, s), 1500, 5000) * adsr(d, .03, .1) * .07)
def rubber_f(s, d=.55): r = np.random.default_rng(s); t = T(d); f = 300 + 160 * np.sin(2 * np.pi * 2.6 * t + r.uniform(0, 3)) + 60 * np.sin(2 * np.pi * 11 * t); return norm(svf_bp(saw(f, d) * (.6 + .4 * np.sign(np.sin(2 * np.pi * (26 + 9 * t) * t))), 1500, 5) * adsr(d, .03, .12))
def squirt_f(s, d=.42): t = T(d); return norm(bp(noise(d, s), 350, 2600) * (.55 + .45 * np.sin(2 * np.pi * (38 - 30 * t) * t)) * adsr(d, .03, .1) + sine(glide(240, 120, d), d) * adsr(d, .02, .2) * .25)
def splash_big_f(s, d=1.7): t = T(d); return norm(bp(noise(d, s), 180, 5200) * (np.exp(-t * 2.6) + .5 * np.exp(-((t - .55) / .22) ** 2)) + lp(noise(d, s + 1), 220) * np.exp(-t * 5) * 2.2 + seq([(water_bloop_f(s + k) * (.35 - k * .02), .5 + k * .075) for k in range(12)], d)[:int(d * SR)])
def geyser_f(s, d=2.0): t = T(d); e = np.minimum(1, t / .06) * np.exp(-np.clip(t - 1.0, 0, None) * 3.0); return norm(bp(noise(d, s), glide(260, 900, d), 6500) * e + lp(noise(d, s + 1), 160) * e * 1.5)
for _n, (_f, _g) in {'taiko': (lambda s, c: taiko_f(s), 1.0), 'taiko_klein': (lambda s, c: taiko_f(s, .55, .7), .8), 'bumm': (lambda s, c: bumm_f(s), 1.25), 'hicks': (lambda s, c: hic2_f(s), .8), 'hicks_riese': (lambda s, c: hic_riese_f(s), 1.2), 'claws': (lambda s, c: claws_f(s), .5), 'slide_whistle': (lambda s, c: slide_f(s, c.get('d', .8), *( (1700, 420) if c.get('ab') else (480, 1700))), .32),
    'balloon': (lambda s, c: rubber_f(s), .3), 'squirt': (lambda s, c: squirt_f(s), .5), 'platsch': (lambda s, c: splash_big_f(s), .85), 'geyser': (lambda s, c: geyser_f(s), .85),
    # transiciones propias
    'herz_auf': (lambda s, c: _mixs(.62, [(taiko_f(s, .5, .4), 0, 1), (taiko_f(s + 1, .42, .4), .15, .75), (whoosh(.4, True, 400, 4200, s), .12, .5)]), .75),
    'wolke': (lambda s, c: norm(bp(noise(.55, s), 260, 2400) * np.sin(np.pi * T(.55) / .55) ** 2 + lp(noise(.55, s + 1), 300) * np.sin(np.pi * T(.55) / .55) ** 3), .55),
    'stoff_zug': (lambda s, c: norm(bp(noise(.42, s), glide(700, 2600, .42), 7000) * np.sin(np.pi * T(.42) / .42) ** 1.4 * (.7 + .3 * np.sin(2 * np.pi * 34 * T(.42))) + .5 * np.pad(click(.03, 1500, s), (int(.33 * SR), 0))[:int(.42 * SR)] if False else bp(noise(.42, s), 900, 6500) * np.sin(np.pi * T(.42) / .42) ** 1.4 * (.7 + .3 * np.sin(2 * np.pi * 34 * T(.42)))), .55),
    'wasser_zug': (lambda s, c: _mixs(.7, [(norm(bp(noise(.6, s), 250, 3600) * np.sin(np.pi * T(.6) / .6) ** 1.5), 0, .9), (water_bloop_f(s), .2, .4), (water_bloop_f(s + 1), .34, .5), (water_bloop_f(s + 2), .45, .35)]), .6),
    'laden': (lambda s, c: _mixs(.5, [(_hu(s, k), .032 * k, .55 + .05 * k) for k in range(9)]), .55)}.items(): LIB[_n] = (_f, _g)
LIB['bell_ding'] = LIB['ding']
# --- capas dramáticas y de tensión (van a la pista de tensión; c['d'] = duración) ---
def _ad(d, a, r): t = T(d); return np.minimum(1, t / a) * np.clip((d - t) / r, 0, 1)
def _str(fs, d, s, trem=0, hi=2200, gl=1.0):   # sección de cuerdas: sierras desafinadas filtradas, con trémolo
    r = np.random.default_rng(s); t = T(d); x = np.zeros(int(d * SR)); 
    for f in fs:
        for k in range(4): x += saw(f * r.uniform(.994, 1.006) * glide(1, gl, d, 1.4) * (1 + .003 * np.sin(2 * np.pi * r.uniform(4.6, 6.2) * t + r.uniform(0, 6))), d) * .25
    x = lp(lp(x, hi), hi * 1.6); x = hp(x, 90)
    return norm(x * ((.55 + .45 * np.abs(np.sin(np.pi * trem * t + .4))) if trem else 1))
def d_riser(s, c):   # sube: cuerdas en trémolo que resbalan hacia arriba + aire + latido que se acelera; corta seco
    d = c.get('d', 1.6); t = T(d); k = t / d; x = _str([110, 116.5, 165, 233], d, s, 13, 2600, 1.9) * k ** 1.5 + norm(bp(noise(d, s), 400 + 100, 7000)) * k ** 2.6 * .5 + sine(glide(60, 150, d, 1.5), d) * k ** 1.3 * .5
    tt = 0; i = 0; o = np.zeros(int(d * SR))
    while tt < d - .06: at(o, norm(sine(glide(120, 60, .09), .09) * np.exp(-T(.09) * 30)) * (.25 + .6 * tt / d), tt); tt += max(.07, .36 * (1 - tt / d)); i += 1
    return norm(x + o * .7) * np.clip((d - t) / .012, 0, 1)
def d_hit(s, c):   # golpe de cine: sub + metal + sala larga
    d = 1.6; t = T(d); x = sine(30 + 55 * np.exp(-t * 11), d) * np.exp(-t * 2.4) * 1.2 + sum(sine(f, d, i) * np.exp(-t * (5 + i)) * .14 for i, f in enumerate([147, 155.6, 220, 311, 466])) + bp(noise(d, s), 200, 2400) * np.exp(-t * 22) * .8 + _str([55, 58.3, 82.4], d, s, 0, 900) * np.exp(-t * 2.6) * .7
    return _tel(_rev(norm(np.tanh(x * 1.3)), 2.4, .45, s, 80, 3000), .8)
def d_rueck(s, c):   # soplo al revés que desemboca en el golpe
    d = c.get('d', .9); t = T(d); k = t / d; return norm((bp(noise(d, s), 600, 8000) * k ** 3 + sum(sine(f, d) * k ** 2.4 * .2 for f in [440, 466, 659])) * np.clip((d - t) / .01, 0, 1))
def d_puls(s, c):   # bajo que late: tensión contenida
    d = c.get('d', 2.0); g = c.get('gap', .25); o = np.zeros(int(d * SR)); tt = 0; i = 0
    while tt < d - .12: f = [41.2, 41.2, 43.65, 41.2][i % 4]; at(o, norm((saw(f * 2, .2) * .5 + sine(f * 2, .2) + sine(f, .2)) * np.exp(-T(.2) * 13)) * (1 if i % 4 == 0 else .62), tt); tt += g; i += 1
    return norm(lp(o, 620) * _ad(d, .05, .15))
def d_streicher(s, c): d = c.get('d', 2.0); return norm(_str(c.get('f', [146.8, 155.6, 220]), d, s, 11, 2300, c.get('gl', 1.0)) * _ad(d, d * .55, .16))
def d_traurig(s, c):   # violonchelo solo: melodía que baja
    n = c.get('n', [293.7, 277.2, 220]); L = c.get('d', 1.8) / len(n); o = np.zeros(int((c.get('d', 1.8) + .5) * SR))
    for i, f in enumerate(n): at(o, _str([f, f / 2], L + .3, s, 0, 1700) * _ad(L + .3, .09, .3), i * L)
    return _rev(norm(o), 1.8, .4, s, 160, 3600)
def d_chor(s, c):   # coro «aah» con cuerdas: asombro (mayor) o amenaza (menor)
    d = c.get('d', 2.0); fs = c.get('f', [220, 277.2, 329.6, 440]); x = sum(voice([f, f * 1.002, f], [A, A, A], d, .12, s + i * 3, .012)[:int(d * SR)] for i, f in enumerate(fs)); return _rev(norm(norm(x) + _str([f / 2 for f in fs], d, s, 0, 1500) * .5) * _ad(d, min(.5, d * .35), .35), 2.0, .4, s)
def d_wunder(s, c):   # arpa que sube + brillo
    n = c.get('n', [392, 493.9, 587.3, 784, 987.8, 1174.7]); g = c.get('gap', .085); o = np.zeros(int((len(n) * g + 1.4) * SR))
    for i, f in enumerate(n): at(o, bell(f, 1.2, (1, 2, 3.01, 4.02), 3.2) * (.6 + .07 * i), i * g)
    return _rev(norm(o), 1.8, .35, s, 300, 7000)
def d_herz(s, c):   # latido enorme y sordo (bum-bum)
    return _rev(_mixs(.75, [(taiko_f(s, 1.1, .5), 0, 1), (taiko_f(s + 2, .8, .45), .2, .7)]), 1.6, .3, s, 90, 900)
def d_uhr(s, c):   # reloj + zumbido grave: nadie se mueve
    d = c.get('d', 1.4); g = c.get('gap', .25); o = seq([(click(.03, 2600 if i % 2 else 1900, s + i) * .9, i * g) for i in range(int(d / g))], d + .05)[:int(d * SR)]; return norm(_rev(norm(o), .9, .4, s, 600, 5000)[:int(d * SR)] + (sine(48, d) + .5 * sine(51, d)) * _ad(d, .2, .2) * .5)
def d_blech(s, c):   # metales: acorde corto y épico
    d = c.get('d', .9); fs = c.get('f', [110, 164.8, 220, 277.2, 329.6]); t = T(d); x = sum(lp(saw(f * (1 + .002 * i), d), 500 + 2600 * np.exp(-t * 3.2)) for i, f in enumerate(fs)); return _rev(norm(x) * _ad(d, .02, .3), 1.7, .35, s, 140, 3600)
def d_fall(s, c): d = c.get('d', 1.5); t = T(d); return norm(sine(glide(1500, 210, d, 1.5) * (1 + .01 * np.sin(2 * np.pi * 6 * t)), d) * _ad(d, .08, .03) * (.35 + .65 * t / d) + bp(noise(d, s), 500, 4500) * (t / d) ** 2 * .6)
# --- BLUME: latidos, silbido, flor, recuerdo… y alias ---
def _lub(s, f=62, k=1.0, gap=.17, d=.6): return norm(_mixs(d, [(norm(sine(glide(f * 1.7, f, .16), .16) * np.exp(-T(.16) * 20) + lp(noise(.16, s), 300) * np.exp(-T(.16) * 60) * .4), 0, 1), (norm(sine(glide(f * 2.0, f * 1.2, .13), .13) * np.exp(-T(.13) * 26)), gap, .72 * k)]))
def heart_weak_f(s): return _tel(_rev(_lub(s, 74, .45, .2, .7), 1.0, .2, s, 80, 1200), .5) * .7
def heart_strong_f(s): return _tel(_rev(norm(np.tanh(_lub(s, 56, 1.0, .19, .9) * 1.8)), 1.7, .32, s, 70, 1500), .8)
def heart_fast_f(s): return _tel(seq([(_lub(s + i, 70, .9, .13, .34), i * .33) for i in range(3)], 1.2), .6)
def pfeif_f(s): return _rev(norm(seq([(sine(glide(f * .97, f, .16) + 12 * np.sin(2 * np.pi * 6 * T(.16)), .16) * adsr(.16, .02, .05) + hp(noise(.16, s), 3000) * .03, i * .17) for i, f in enumerate([1318, 1568, 1760, 1568, 2093])], 1.0)), 1.0, .2, s, 500, 8000)
def winsel_f(s): return norm(seq([(sine(glide(900, 1250, .14, .6), .14) * adsr(.14, .03, .06), 0), (sine(glide(1200, 760, .3), .3) * adsr(.3, .02, .16), .15)], .55) + 0)
def bluete_f(s):   # la flor se abre: arpa + aire + brillo
    return _rev(_mixs(1.5, [(norm(bp(noise(.9, s), glide(500, 3800, .9), 7500) * np.sin(np.pi * T(.9) / .9) ** 2), 0, .3)] + [(bell(f, 1.0, (1, 2, 3.01), 3.4), .07 * i, .42 + .05 * i) for i, f in enumerate([523, 659, 784, 988, 1175, 1568])]), 1.8, .38, s, 300, 8000)
def erinner_f(s): d = .9; t = T(d); return _rev(norm(sum(bell(f, d, (1, 2, 3), 3)[::-1] * .4 for f in [784, 988, 1319]) + bp(noise(d, s), 800, 5000) * (t / d) ** 3 * .4), 1.6, .4, s, 300, 7000)
def tropf_f(s): return _rev(norm(sine(glide(700, 1700, .07, .6), .07) * np.exp(-T(.07) * 26)), 1.0, .4, s, 400, 6000)
def wachs_f(s, d=.6): t = T(d); return norm(sine(glide(260, 900, d, 1.4) * (1 + .02 * np.sin(2 * np.pi * 14 * t)), d) * adsr(d, .04, .12) * .6 + bp(noise(d, s), 700, 3500) * (t / d) * .3)
def sum_f(s, d=1.2): t = T(d); return norm(np.tanh(3 * sine(210 + 14 * np.sin(2 * np.pi * 3 * t), d)) * (.6 + .4 * np.sin(2 * np.pi * 23 * t)) * adsr(d, .2, .3))
def roll_f(s, d=1.0): return _mixs(d, [(norm(lp(noise(d, s), 420) * (.6 + .4 * np.sin(2 * np.pi * 11 * T(d)) * np.sin(2 * np.pi * 2.3 * T(d)))) * adsr(d, .08, .25), 0, .7)] + [(_hu(s, k), .11 * k + .03 * ((k * 7) % 3) / 3, .28) for k in range(int(d / .13))] + [(shift(_L('squeak')(s, {}), .8), .3, .18)])
for _n, _f, _g in [('heart_weak', heart_weak_f, .8), ('heart_strong', heart_strong_f, 1.0), ('heart_fast', heart_fast_f, .85), ('whistle_tune', pfeif_f, .4), ('dog_whine', winsel_f, .35), ('magic_open', bluete_f, .6), ('memory', erinner_f, .5), ('drop', tropf_f, .55), ('grow', wachs_f, .4), ('insects', sum_f, .35), ('wagon_roll', roll_f, .6),
                   ('choir_soft', lambda s: _rev(chord_pad([261.6, 329.6, 392, 523.3], 2.2, .5, .9, 1900), 1.6, .3, s), .4), ('dream', lambda s: _rev(norm(sum(bell(f, 1.1, (1, 2, 3), 2.6) * .4 for f in [659, 880, 1108])), 1.6, .4, s, 300, 7000), .4),
                   ('heart_monitor', lambda s: seq([(sine(980, .1) * adsr(.1, .004, .03), 0), (sine(980, .1) * adsr(.1, .004, .03), .52)], .7), .3), ('clock_tick_fast', lambda s: seq([(click(.025, 2400 if i % 2 else 1800, s + i), i * .065) for i in range(12)], .85), .45),
                   ('ice_crack', lambda s: seq([(hp(noise(.05, s + i), 2600) * np.exp(-T(.05) * 90) * (.4 + .6 * ((i * 37) % 10) / 10), .035 * i + .02 * ((i * 13) % 4) / 4) for i in range(14)], .7), .5), ('pop_multi', lambda s: seq([(_L('pop')(s + i, {}), i * .07) for i in range(5)], .7), .5)]:
    LIB[_n] = ((lambda f: lambda s, c: f(s))(_f), _g)
for _a, _b in {'bird_chirp': 'birds', 'boing_soft': 'boing', 'child_oh': 'gasp', 'creep': 'tiptoe', 'crowd_happy': 'crowd_cheer', 'crowd_nervous': 'crowd_murmur', 'curtain_soft': 'curtain', 'drawer': 'laden', 'effort': 'breath', 'giggle_soft': 'kids_laugh', 'grass_step': 'r_grassy_footstep', 'heat_rise': 'whoosh_up', 'leaf_rustle': 'r_grass_footsteps',
               'metal_clang': 'r_metal_falling', 'pad_soft': 'steps_soft', 'pills': 'r_pill_bottle', 'pling_soft': 'pling', 'plop': 'r_plop', 'rubber_stretch': 'squeak', 'running': 'steps_run', 'slap_soft': 'slap', 'snow_step': 'steps_snow', 'squeak_many': 'squeak', 'sweat_drop': 'drop', 'waves_soft': 'r_sea', 'whoosh_low': 'whoosh', 'crickets': 'cricket'}.items():
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]
LIB['rubber_stretch'] = (lambda s, c: rubber_f(s), .45); LIB['teeth_chatter'] = (lambda s, c: seq([(click(.02, 2600, s + i), i * .055) for i in range(12)], .75), .4)
DRAMA_ = {'d_riser': (d_riser, .85), 'd_hit': (d_hit, 1.1), 'd_rueck': (d_rueck, .6), 'd_puls': (d_puls, .6), 'd_streicher': (d_streicher, .55), 'd_traurig': (d_traurig, .6), 'd_chor': (d_chor, .6), 'd_wunder': (d_wunder, .5), 'd_herz': (d_herz, .9), 'd_uhr': (d_uhr, .55), 'd_blech': (d_blech, .7), 'd_fall': (d_fall, .4)}
for _n, _v in DRAMA_.items(): LIB[_n] = _v
FEST = set(DRAMA_) | {'bumm', 'taiko'}   # sin variación de tono
LIB['hiccup'] = LIB['hicks']; LIB['leaf_swirl'] = LIB['leaf_rustle']
def kuss_f(s): return norm(_mixs(.3, [(norm(bp(noise(.12, s), glide(1400, 3600, .12), 6500) * adsr(.12, .05, .02)), 0, .55), (norm(sine(glide(520, 1500, .05, .6), .05) * np.exp(-T(.05) * 30) + hp(noise(.05, s + 1), 2500) * np.exp(-T(.05) * 90) * .5), .115, 1)]))   # besito
LIB['smooch'] = (lambda s, c: kuss_f(s), .6)
# Wachstag: efectos nuevos
_Lx = lambda n, s=1: LIB[n][0](s, {})
def _env(d, a, r): return adsr(d, a, r)
def eis_f(s, d=.75): t = T(d); return norm(bp(noise(d, s), glide(1800, 5200, d), 8200) * (.35 + .65 * np.abs(np.sin(2 * np.pi * 2.4 * t)) ** .6) * _env(d, .04, .25) + .16 * sine(glide(900, 1500, d), d) * _env(d, .1, .3))
def schlauch_f(s, d=1.2): t = T(d); return norm(bp(noise(d, s), 700, 6500) * (.75 + .25 * np.sin(2 * np.pi * 31 * t)) * _env(d, .05, .2) + .4 * lp(noise(d, s + 1), 300) * _env(d, .03, .3))
def abzieh_f(s, d=.7): t = T(d); return norm(hp(noise(d, s), 1500) * (np.sin(2 * np.pi * np.cumsum(glide(24, 70, d)) / SR) > .1) * _env(d, .02, .06) * (.4 + .6 * t / d))
def aufzug_f(s, up=True, d=1.1): f = glide(95, 210, d, .8) if up else glide(210, 88, d, .8); return _mixs(d + .3, [(norm(sine(f, d) + .4 * sine(f * 2.01, d) + .2 * lp(noise(d, s), 500)) * _env(d, .12, .2), 0, .6), (bell(1318, .5, (1, 2, 3), 6), d - .15, .35)])
def welle_f(s, d=1.6): t = T(d); return norm(lp(noise(d, s), 700) * (t / d) ** .8 * _env(d, .3, .3) + .45 * bp(noise(d, s + 3), 900, 6000) * (t / d) ** 1.8 * _env(d, .3, .3) + .5 * sine(glide(46, 34, d), d) * _env(d, .3, .3))
def fall_f(s, d=1.4): return norm(bp(noise(d, s), 350, 6200) * _env(d, .12, .35) + .5 * lp(noise(d, s + 1), 380) * _env(d, .1, .4))
def schrubb_f(s): return seq([(bp(noise(.13, s + i), 1500 + 900 * (i % 2), 6000) * _env(.13, .02, .05), i * .16) for i in range(5)], .85)
def pumpe_f(s): return seq([(norm(bp(noise(.2, s + i), glide(500, 2600, .2), 5000) * _env(.2, .02, .08)), i * .3) for i in range(3)], .95)
def juchz_f(s): return norm(sum(sine(glide(f0, f1, .5, .5) * (1 + .02 * np.sin(2 * np.pi * 7 * T(.5))), .5) * g for f0, f1, g in [(420, 880, 1), (840, 1760, .5), (1260, 2640, .25)]) * _env(.5, .04, .16))
for _n, _f, _g in [('ice_skate', eis_f, .5), ('hose', schlauch_f, .5), ('peel', abzieh_f, .55), ('elevator_up', aufzug_f, .5), ('elevator_down', lambda s: aufzug_f(s, False), .5), ('wave_big', welle_f, .8), ('waterfall', fall_f, .55), ('scrub', schrubb_f, .45), ('pump', pumpe_f, .45), ('yeehaw', juchz_f, .3)]: LIB[_n] = ((lambda f: lambda s, c: f(s))(_f), _g)
for _a, _b in {'bubble': 'r_bubble', 'cloth_big': 'cloth_whip', 'gym_clank': 'metal_clank', 'metal_crash': 'armor_crash', 'panting': 'pant', 'sad_violin': 'violin_sad', 'trombone': 'sad_trombone', 'umbrella': 'cloth_whip', 'whistle_blow': 'whistle_ref'}.items():
    if _a not in LIB: LIB[_a] = LIB[_b]
# --- estéreo: cada efecto tiene su sitio; los barridos cruzan la imagen ---
FEGER = {'whoosh_soft', 'swipe', 'whoosh_down', 'swoosh_up', 'zoom_in', 'whoosh_up', 'tape', 'whirl', 'clock_spin', 'whoosh', 'stoff_zug', 'wasser_zug', 'laden', 'wolke', 'soft_air'}
# ---------- kreis: líneas que arden, conversión de color, pasos arrastrados (todo a partir de grabaciones reales) ----------
def _r(n, s, a=0, d=None, k=1.0):   # trozo de una grabación con cambio de tono
    x = np.asarray(_L(n)(s, {}), float); x = shift(x, k) if k != 1 else x; x = x[int(a * SR):]
    if d: x = pad(x, d)[:int(d * SR)].copy(); f = min(len(x), int(.05 * SR)); x[-f:] *= np.linspace(1, 0, f)
    return norm(x)
def _bett(d, s, lo, hi, a=.05, r=.2): return norm(bp(noise(d, s), lo, hi)) * _env(d, a, r)
def feuer_an_f(s): return _mixs(1.1, [(_bett(.7, s, 250, 2600, .02, .55), 0, .9), (lp(noise(.5, s + 1), 140) * env(.5, .01, .3) * 3, 0, .8), (_r('r_fire', s, .2, 1.0), .05, .7), (_crackle(.8, s, .99), .1, .35)])
def feuer_lauf_f(s):   # la llama pasa corriendo: crepitar real + soplo que sube y baja (doppler)
    d = 1.0; t = T(d); b = np.sin(np.pi * t / d) ** 1.3
    return _mixs(d, [(_r('r_fire', s, .1 + (s % 7) * .1, d, 1.15) * (.35 + .65 * b), 0, .9), (norm(bp(noise(d, s), 500 + 900 * b, 1500 + 3500 * b)) * b, 0, .65), (norm(sine(glide(210, 120, d), d) * (1 + .4 * np.sin(2 * np.pi * 31 * t))) * b, 0, .18)])
def feuer_loop_f(s): return _mixs(1.2, [(_r('r_fire', s, .3, 1.2) * _env(1.2, .1, .4), 0, 1), (_bett(1.2, s, 120, 700, .2, .4), 0, .25)])
def quak_f(s):   # pato: dos graznidos nasales
    def q(k, d=.17): t = T(d); f = glide(330 * k, 235 * k, d, .7); x = np.tanh(4 * saw(f, d)); return norm(svf_bp(x, 1150 * k, 3) + .7 * svf_bp(x, 2300 * k, 4) + .2 * bp(noise(d, s), 900, 3500)) * _env(d, .012, .07)
    return norm(seq([(q(1.0), 0), (q(.94) * .85, .21), (q(.9, .13) * .5, .40)], .62))
def wandel_f(s): d = .95; t = T(d); return _mixs(d + .3, [(_bett(d, s, 300, 3200, .3, .3) * (t / d) ** .5, 0, .5), (norm(sum(sine(glide(f, f * 1.5, d, 1.5), d) for f in (196, 294, 440))) * _env(d, .25, .3), 0, .35), (_r('r_metal_sheet', s, 0, .7), .25, .45), (bell(620, .9, (1, 1.51, 2.27, 3.1), 4), .32, .35)])
def wandel_gold_f(s): return _mixs(1.5, [(wandel_f(s), 0, .7), (_r('r_chime', s, 0, 1.3), .18, .55), (seq([(bell(f, .7, (1, 2.0, 3.0), 5), i * .055) for i, f in enumerate([1047, 1319, 1568, 2093, 2637])], 1.2), .22, .45), (_r('r_rpg_item_coins', s, 0, .6), .3, .25)])
def wandel_lauf_f(s): d = 1.1; t = T(d); b = np.sin(np.pi * np.minimum(1, t / d * 1.15)) ** .8; return _mixs(d + .1, [(norm(bp(noise(d, s), glide(300, 1500, d), 5200)) * b, 0, .6), (seq([(bell(700 * 1.122 ** i, .4, (1, 2.3, 3.7), 9) * (.5 + .05 * i), i * .075) for i in range(12)], d), 0, .4), (_r('r_metal_sheet', s, 0, .8), 0, .3)])
def klopf_f(s): return _r('r_knock', s, 0, .5)
def stampf_f(s): return _mixs(.7, [(_r('r_hard_footstep', s, 0, .4, .8), 0, .9), (impact(.5, 95, 42, .4, s), 0, .8), (_r('r_stones', s, 0, .4), .03, .25)])
def rutsch_f(s): return _mixs(.8, [(_r('r_scrape', s, 0, .6), 0, .9), (_bett(.6, s, 900, 4200, .03, .4), 0, .5), (_r('r_stones', s, 0, .5), .05, .35)])
def aufstieg_f(s): d = 1.3; t = T(d); return _mixs(d + .2, [(_bett(d, s, 200, 2600, .4, .5) * (.4 + .6 * t / d), 0, .7), (_r('r_wind', s, .4, d), 0, .6), (_bett(d, s + 2, 60, 240, .3, .5), 0, .4)])
def schlurf_f(s):   # bota de goma que se arrastra por la hierba
    d = .48; return _mixs(d, [(_r('r_hand_digging_dirt_leaves_crunch', s, .1 + (s % 9) * .12, .42) * _env(.42, .05, .2), 0, .85), (_bett(.4, s, 700, 3800, .12, .2), .02, .4), (impact(.2, 120, 70, .1, s), 0, .35)])
def herz1_f(s): return _tel(_lub(s, 60, 1.0, .18, .7), .7)
def cheer_cut_f(s): x = np.asarray(_L('cheer')(s, {}), float); x = pad(x, .29)[:int(.29 * SR)].copy(); x[-60:] *= np.linspace(1, 0, 60); return _rev(norm(x), .5, .12, s)
def pfeifen_f(s):   # silbido despreocupado
    N_ = [(988, .16), (1175, .14), (1319, .22), (1175, .12), (988, .3)]; o = []; p = 0
    for f, d in N_: t = T(d); o.append((norm(sine(f * (1 + .012 * np.sin(2 * np.pi * 6.5 * t)) * (1 - .05 * np.exp(-t * 60)), d) + .10 * bp(noise(d, s), 900, 2600)) * _env(d, .02, .04), p)); p += d + .015
    return _rev(seq(o, 1.05), .8, .2, s)
def wisch_f(s): return _mixs(.36, [(_r('r_hand_digging_dirt_leaves_crunch', s, .2 + (s % 5) * .15, .3, 1.15) * _env(.3, .06, .14), 0, .8), (_bett(.3, s, 1300, 5200, .1, .14), 0, .5)])
def aus_f(s): d = .9; t = T(d); return _mixs(1.0, [(norm(hp(noise(d, s), 2200)) * np.exp(-t * 4.5), 0, .7), (norm(sine(glide(480, 70, .5, .6), .5)) * _env(.5, .01, .35), 0, .5), (_crackle(.5, s, .992) * .5, 0, .3)])
def zisch_f(s): d = .75; t = T(d); return norm(hp(noise(d, s), 2600) * np.exp(-t * 5.5) * (.8 + .2 * np.sin(2 * np.pi * 43 * t)) + .25 * _crackle(d, s, .992) * np.exp(-t * 3))
def crowd_schreck_f(s): return _mixs(1.2, [(_r('gasp', s, 0, .8), 0, .7), (np.asarray(_L('gasp_f')(s + 1, {}), float), .04, .6), (np.asarray(_L('gasp_old')(s + 2, {}), float), .08, .5), (_r('r_clamour', s, 0, .9), .1, .35)])
def spieluhr_f(s):   # el carrusel viejo: caja de música desafinada que se arrastra
    N_ = [659, 784, 988, 784, 880, 659, 587]; return _rev(norm(seq([(bell(f * (1 + .012 * np.sin(i * 2.1)), .8, (1, 3.01, 5.2), 5), i * (.15 + .012 * i)) for i, f in enumerate(N_)], 1.8)), 1.4, .35, s)
def keuch_f(s): return norm(seq([(_r('r_breath_female', s, 0, .38, 1.1), 0), (_r('r_breath_female', s + 1, 0, .38, 1.02) * .9, .42)], .9))
def flacker_f(s): r = np.random.default_rng(s); d = .8; t = T(d); g = np.repeat(r.random(40) > .45, int(d * SR / 40) + 1)[:len(t)]; return norm(lp(np.sign(sine(100, d)) * .5 + bp(noise(d, s), 1500, 6000), 4200) * lp(g.astype(float), 300))
def klapper_f(s): return norm(seq([(_hu(s, i % 3)[:int(.05 * SR)] * (.7 + .3 * (i % 2)), i * .062) for i in range(8)], .6))
def kuller_f(s): return _mixs(1.0, [(_r('r_loop_rolling', s, .1, .85, .8) * _env(.85, .06, .4), 0, .8), (_hu(s, 0), .02, .35), (_hu(s, 1), .5, .25)])
for _n, _f, _g in [('feuer_an', feuer_an_f, .8), ('feuer_lauf', feuer_lauf_f, .42), ('feuer_loop', feuer_loop_f, .32), ('quak', quak_f, .5), ('wandel', wandel_f, .75), ('wandel_gold', wandel_gold_f, .75), ('wandel_lauf', wandel_lauf_f, .6), ('klopf', klopf_f, .75), ('stampf', stampf_f, .95), ('rutsch', rutsch_f, .75),
                   ('aufstieg', aufstieg_f, .6), ('schlurf', schlurf_f, .7), ('herz1', herz1_f, .85), ('cheer_cut', cheer_cut_f, .8), ('pfeifen', pfeifen_f, .4), ('wisch', wisch_f, .65), ('aus', aus_f, .6), ('zisch', zisch_f, .55), ('crowd_schreck', crowd_schreck_f, .6), ('spieluhr', spieluhr_f, .5), ('keuch', keuch_f, .55),
                   ('flacker', flacker_f, .35), ('klapper', klapper_f, .65), ('kuller', kuller_f, .6), ('erinnerung', erinner_f, .5)]: LIB[_n] = (lambda s, c, f=_f: f(s), _g)

def render2(cues, dur, breite=.3):
    out = np.zeros((2, int((dur + 3) * SR)))
    for i, c in enumerate(cues):
        name = c['s']
        if name not in LIB: print('falta', name); continue
        seed = int(hashlib.md5(f"{name}{i}".encode()).hexdigest()[:8], 16) % 100000; gen, lvl = LIB[name]; x = gen(seed, c)
        if name not in ('riser', 'lullaby', 'lullaby2', 'bells7', 'braam', 'monitor_beep', 'flatline') and name not in FEST: x = shift(x, R(seed, 0.92, 1.09))
        x = np.asarray(x, float) * lvl * c.get('g', 1); n = len(x); r = np.random.default_rng(seed)
        if name in REC: y = rec(REC[name]) * lvl * .8 * c.get('g', 1); m = max(n, len(y)); x = np.pad(x, (0, m - n)); x[:len(y)] += y; n = m
        p = c['p'] if 'p' in c else 0 if name in ('bumm', 'taiko', 'hicks_riese') or name.startswith('d_h') else r.uniform(-breite, breite)
        if name in FEGER: d = r.choice([-1, 1]); p = d * np.linspace(-.75, .75, n)
        a = (np.clip(p, -1, 1) + 1) * np.pi / 4; at(out[0], x * np.cos(a) * 1.414, max(0, c['t'])); at(out[1], x * np.sin(a) * 1.414, max(0, c['t'] + .0006 * (0 if np.ndim(p) else p)))
    return out[:, :int(dur * SR)]
# --- ambientes continuos (muy bajos) ---
def _fb(x, lo, hi, k=4):   # filtro por FFT: rápido en pistas largas
    n = len(x); f = np.fft.rfftfreq(n, 1 / SR); return np.fft.irfft(np.fft.rfft(x) / np.sqrt((1 + (lo / np.maximum(f, 1e-3)) ** k) * (1 + (f / hi) ** k)), n)
def amb(dur, plan):
    N = int(dur * SR); o = np.zeros((2, N)); t = np.arange(N) / SR; rn = lambda s: np.random.default_rng(s).normal(0, 1, N)
    def wind(s, lo, hi): return norm(_fb(rn(s), lo, hi)) * (.6 + .4 * np.sin(2 * np.pi * .11 * t + s) * np.sin(2 * np.pi * .27 * t + s * 2))
    def vogel(s, n):   # pájaros: trinos cortos
        r = np.random.default_rng(s); x = np.zeros(N)
        for _ in range(n):
            t0 = r.uniform(0, dur - 1); f = r.uniform(2600, 4600); k = r.integers(2, 6); g = r.uniform(.25, 1)
            for j in range(k): d = r.uniform(.05, .11); at(x, sine(glide(f * r.uniform(.9, 1.1), f * r.uniform(.95, 1.35), d), d) * np.sin(np.pi * T(d) / d) * g, t0 + j * r.uniform(.09, .15))
        return norm(x)
    def grille(s): return norm(_fb(rn(s), 3900, 4700)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 27 * t))) * np.clip(np.sin(2 * np.pi * .9 * t) * 3, 0, 1)
    def uhr(s):
        x = np.zeros(N)
        for k in range(int(dur / .5)): at(x, click(.02, 1900 if k % 2 else 1500, s + k % 7), k * .5)
        return norm(x)
    W = {'wiese': lambda s: wind(s, 150, 900) + .16 * vogel(s + 5, 70), 'gasse': lambda s: wind(s, 180, 1100) * .55 + .13 * vogel(s + 5, 60) + .5 * norm(_fb(rn(s + 9), 250, 1500)) * (.5 + .5 * np.sin(2 * np.pi * .7 * t + s) ** 2),
         'zimmer': lambda s: norm(_fb(rn(s), 40, 260)) * .5 + .12 * uhr(s), 'pool': lambda s: .8 * norm(_fb(rn(s), 300, 1700)) * (.45 + .55 * np.sin(2 * np.pi * .55 * t + s) ** 2) + .12 * vogel(s + 3, 50),
         'himmel': lambda s: wind(s, 260, 2600) * 1.4, 'abend': lambda s: wind(s, 140, 800) * .8 + .1 * grille(s + 2), 'regen': lambda s: 1.9 * norm(_fb(rn(s), 700, 8500)) + .5 * norm(_fb(rn(s + 1), 60, 500))}
    for k, f in W.items():
        m = np.zeros(N)
        for a, b, n in plan:
            if n == k: m = np.maximum(m, np.clip(np.minimum((t - a) / .18 + .5, (b - t) / .18 + .5), 0, 1))
        if m.max() > 0:
            for ch in (0, 1): o[ch] += f(11 + 40 * ch) * m
    return o / (np.abs(o).max() + 1e-9)
def wav2(fn, arr):
    w = wave.open(fn, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(arr, -1, 1).T * 32767).astype('<i2').tobytes()); w.close()
# --- ACHOU: efectos que faltaban ---
LIB['air_blast'] = (lambda s, c: norm(lp(noise(1.4, s), 900) * np.clip(T(1.4) / .03, 0, 1) * np.exp(-T(1.4) * 2.4) + bp(noise(1.4, s + 1), 900, 5000) * np.exp(-T(1.4) * 5) * .5), .7)
LIB['echo_soft'] = (lambda s, c: norm(seq([(bp(noise(.5, s + k), 300, 1800) * adsr(.5, .04, .35) * .55 ** k, k * .24) for k in range(4)], 1.4)), .3)
LIB['r_brush'] = (lambda s, c: norm(seq([(bp(noise(.22, s + k), 1200, 6000) * np.sin(np.pi * T(.22) / .22), k * .19) for k in range(3)], .7)), .4)
for _a, _b in [('door', 'door_open'), ('magic_shimmer', 'sparkle'), ('plate_clink', 'spoon')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]

# --- JULIA: gases sintetizados (pum_fino = «piiii», pum_grosso = «prrrr»), espirro, cadeira arrastada ---
def _pum(d, f0, f1, tr, ruido, s=1, form=(420, 1500), pulo=.06):
    t = T(d); r = np.random.default_rng(s); n = len(t); u = t / d
    j = np.interp(t, np.linspace(0, d, 26), r.normal(0, pulo, 26)); f = (f0 + (f1 - f0) * u) * (1 + j)
    ph = np.cumsum(f) / SR; x = ph % 1.0; w = np.clip(np.interp(t, np.linspace(0, d, 18), r.uniform(.28, .5, 18)), .15, .6)
    p = np.where(x < w, np.clip(np.sin(np.pi * x / w), 0, 1) ** 1.6, -.22)               # aba que abre e fecha
    if tr: p = p * (.45 + .55 * (np.sin(2 * np.pi * np.cumsum(tr * (1 + 2 * j)) / SR) > -.35))
    y = p + noise(d, s + 3)[:n] * ruido * (p > 0) ; y = bp(y, form[0] * .35, form[1]) + .6 * bp(y, form[0] * .8, form[0] * 1.5)
    return norm(y * np.clip(t / .012, 0, 1) * np.clip((d - t) / .07, 0, 1) * (1 - .35 * u))
def pum_fino(s, c):
    d = .74; t = T(d); r = np.random.default_rng(s + 5); f = 760 + 520 * (t / d) ** .7 + 40 * np.sin(2 * np.pi * 9 * t) + np.interp(t, np.linspace(0, d, 20), r.normal(0, 22, 20))
    ph = np.cumsum(f) / SR; x = ph % 1.0; y = np.where(x < .3, 1.0, -.4) * .55 + np.sin(2 * np.pi * ph) * .7 + noise(d, s)[:len(t)] * .22
    return norm(bp(y, 500, 4200) * np.clip(t / .03, 0, 1) * np.clip((d - t) / .1, 0, 1) * (.75 + .25 * np.sin(2 * np.pi * 17 * t)))
LIB['pum_fino'] = (pum_fino, 1.0)
LIB['pum_grosso'] = (lambda s, c: _pum(.92, 96, 58, 13, .55, s, (300, 1300), .10), 1.25)
def sneeze(s, c):
    a = bp(noise(.30, s), 900, 5200) * np.linspace(0, 1, len(T(.30))) ** 2 * .35; d = .42; t = T(d)
    b = bp(noise(d, s + 1), 700, 7500) * np.exp(-t * 9) * np.clip(t / .006, 0, 1) + .5 * np.sin(2 * np.pi * np.cumsum(330 - 200 * t / d) / SR) * np.exp(-t * 11)
    return norm(seq([(a, 0), (b, .27)], .75))
LIB['sneeze'] = (lambda s, c: sneeze(s, c), 1.1)
for _a, _b in [('chair_drag', 'chairs_scrape'), ('crowd_schreck_f', 'crowd_gasp'), ('feuer_an_f', 'fire_whoosh'), ('kuss_f', 'kiss_cheek'), ('noten', 'sparkle'), ('pfeifen_f', 'whistle_tune'), ('scream_crowd', 'crowd_scream'), ('splash_big_f', 'pool_splash'), ('splash_f', 'r_splash_03'), ('squirt_f', 'squirt'), ('welle_f', 'wave_big'), ('kiss_cheek', 'pop')]:
    if _a not in LIB and _b in LIB: LIB[_a] = LIB[_b]
if 'kuss_f' not in LIB: LIB['kuss_f'] = LIB['pop']

# --- CABO: cada espada con su propio timbre al aparecer (_in), al cortar (_sw) y al golpear (_hit) ---
def _rg(s): return np.random.default_rng(s)
def _sw(d, pk=.45, a=1.6): u = T(d) / d; return np.where(u < pk, (u / pk) ** a, np.clip((1 - u) / (1 - pk), 0, 1) ** 1.3)   # crece, pasa por la cámara y se va
def _crep(d, n, s, lo=900, hi=7000, pico=None):   # chasquidos irregulares de fuego/electricidad
    r = _rg(s); y = np.zeros(int(d * SR))
    for k in range(n):
        q = r.uniform(.004, .022); b = bp(noise(q, s + k), lo, hi) * np.exp(-T(q) / q * 5) * r.uniform(.25, 1) ** 2; at(y, b, (r.beta(*pico) if pico else r.uniform()) * max(.01, d - q))
    return y
def _bol(d, n, s, f0=260, f1=1100, sube=1.9):   # burbujas: senos cortos que suben
    r = _rg(s); y = np.zeros(int(d * SR))
    for k in range(n): q = r.uniform(.03, .09); f = r.uniform(f0, f1); at(y, sine(glide(f, f * sube, q), q) * np.sin(np.pi * T(q) / q) ** .7 * r.uniform(.3, 1), r.uniform() * max(.01, d - q))
    return y
def _cris(d, n, s, f0=2200, f1=7200, dec=9, pico=None):   # cristal: parciales inarmónicos
    r = _rg(s); y = np.zeros(int(d * SR))
    for k in range(n):
        q = min(d, r.uniform(.15, .6)); f = r.uniform(f0, f1); t = T(q); at(y, (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.506 * t) + .3 * np.sin(2 * np.pi * f * 2.31 * t)) * np.exp(-t * dec) * r.uniform(.3, 1), (r.beta(*pico) if pico else r.uniform()) * max(.01, d - q))
    return y
def _rug(d, s, fc, am=17, pr=.5): t = T(d); w = lp(noise(d, s + 9), am) ; w = w / (np.abs(w).max() + 1e-9); return lp(noise(d, s), fc) * (1 - pr + pr * (.5 + w))
def _res(x, d=.5, s=3, k=.28): r = np.exp(-T(d) * 7) * noise(d, s); r = lp(r, 3800); n = len(x) + len(r); m = 1 << int(np.ceil(np.log2(n))); y = np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(r, m), m)[:n]; return norm(pad(norm(x), n / SR)[:n] + k * norm(y))   # cola de sala
def fogo_in(s, c): d = 1.15; t = T(d); e = np.minimum(1, t / .05) * np.exp(-t * 2.6); return norm(_rug(d, s, 260 + 1900 * np.exp(-t * 5), 22, .6) * e * 1.3 + sine(glide(70, 42, d), d) * np.exp(-t * 6) * .5 + _crep(d, 42, s, pico=(1.3, 2.4)) * .5)
def fogo_sw(s, c): d = .62; e = _sw(d); u = T(d) / d; return norm(_rug(d, s, 350 + 2400 * np.sin(np.pi * u) ** 2, 30, .75) * e * 1.5 + svf_bp(noise(d, s + 2), 500 + 1500 * np.sin(np.pi * u), 1.1) * e * .5 + _crep(d, 20, s, pico=(3, 2)) * .45)
def fogo_hit(s, c): d = 1.0; t = T(d); return norm(pad(impact(.5, 130, 42, 1, s), d) * .9 + _rug(d, s, 400 + 3200 * np.exp(-t * 7), 26, .6) * np.exp(-t * 4.5) * 1.2 + _crep(d, 54, s, pico=(1.1, 2.6)) * .6)
def fogo_loop(s, c): d = 1.5; t = T(d); return norm((_rug(d, s, 620, 9, .7) + _crep(d, 34, s) * .5) * np.minimum(1, t / .12) * np.clip((d - t) / .5, 0, 1))
def agua_in(s, c): d = 1.1; t = T(d); u = t / d; return norm(bp(noise(d, s), 500, 5200) * np.minimum(1, t / .03) * np.exp(-t * 4) * .8 + _bol(d, 46, s, 240, 900) * .55 * np.exp(-t * 1.4) + svf_bp(noise(d, s + 1), 300 + 1900 * u ** .6, 3) * np.sin(np.pi * u) * .5)
def agua_sw(s, c): d = .7; e = _sw(d, .42); u = T(d) / d; return norm(svf_bp(noise(d, s), 700 + 1700 * np.sin(np.pi * u), 1.6) * e + _bol(d, 30, s, 380, 1500) * e * .6 + hp(noise(d, s + 2), 4200) * e ** 2 * .18)
def agua_hit(s, c): d = 1.0; t = T(d); return norm(bp(noise(d, s), 350, 6500) * np.exp(-t * 6) + _bol(d, 40, s, 300, 1300) * np.exp(-t * 2.5) * .6 + sine(glide(140, 60, d), d) * np.exp(-t * 12) * .6)
def agua_cae(s, c): d = 1.5; t = T(d); return norm(bp(noise(d, s), 500, 3800) * np.minimum(1, t / .5) * np.clip((d - t) / .8, 0, 1) * .45 + pad(np.pad(agua_hit(s + 4, c), (int(.45 * SR), 0)), d)[:len(t)] * .9 + _bol(d, 30, s, 500, 1700, 1.5) * .3)
def gelo_in(s, c): d = 1.2; t = T(d); return norm(_crep(d, 26, s, 1800, 9000, (1.2, 2.2)) * .9 + _cris(d, 26, s, pico=(1.3, 1.8)) * .5 + hp(noise(d, s), 5200) * np.sin(np.pi * t / d) ** 2 * .22)
def gelo_sw(s, c): d = .6; e = _sw(d); u = T(d) / d; return norm(svf_bp(noise(d, s), 2200 + 3600 * np.sin(np.pi * u), 2.2) * e + _cris(d, 12, s, 3200, 8000, 11) * .35)
def gelo_hit(s, c): d = 1.0; t = T(d); return norm(pad(impact(.25, 220, 90, 1, s), d) * .5 + _cris(d, 40, s, 1800, 8800, 12, (1, 3.6)) * .7 + bp(noise(d, s), 2500, 9000) * np.exp(-t * 14))
def vento_in(s, c): d = 1.2; u = T(d) / d; f = 380 + 900 * u + 120 * np.sin(2 * np.pi * 5 * T(d)); return norm((svf_bp(noise(d, s), f, 7) + .6 * svf_bp(noise(d, s + 1), f * 1.5, 9) + .5 * lp(noise(d, s + 2), 700)) * np.sin(np.pi * u) ** .8)
def vento_sw(s, c): d = .75; e = _sw(d, .4); u = T(d) / d; f = 600 + 1700 * np.sin(np.pi * u); return norm((svf_bp(noise(d, s), f, 5) + .7 * svf_bp(noise(d, s + 1), f * 1.34, 8) + .8 * lp(noise(d, s + 3), 900)) * e)
def neve_in(s, c): d = 1.0; u = T(d) / d; return norm(bp(noise(d, s), 1800, 7000) * np.sin(np.pi * u) ** 1.4 * .6 + _cris(d, 14, s, 2600, 5200, 6) * .28 + _crep(d, 26, s, 700, 2600) * .2)
def neve_sw(s, c): d = .7; e = _sw(d); return norm(bp(noise(d, s), 900, 4200) * e + _crep(d, 40, s, 800, 3000, (3, 3)) * .5 + _cris(d, 8, s, 3000, 6000, 7) * .2)
def feijao_in(s, c): d = .9; t = T(d); return norm(_bol(d, 26, s, 90, 320, 1.7) * 1.1 + _rug(d, s, 420, 24, .9) * np.exp(-t * 4) + _bol(d, 8, s + 2, 300, 600) * .4)
def feijao_mole(s, c): d = .8; t = T(d); f = 260 * np.exp(-t * 1.9) + 30 * np.sin(2 * np.pi * 9 * t); return norm(sine(f, d) * np.clip(t / .03, 0, 1) * np.exp(-t * 2.2) + .5 * sine(f * 2.02, d) * np.exp(-t * 4) + _bol(d, 9, s, 120, 300) * .35)
def feijao_hit(s, c): d = 1.1; t = T(d); return norm(pad(impact(.3, 170, 60, .8, s), d) * .7 + lp(noise(d, s), 1300) * np.exp(-t * 15) * 1.6 + _bol(d, 34, s, 110, 480, 1.5) * np.exp(-t * 2) * .9)
def _arco(d, s, f=96): t = T(d); r = _rg(s); g = np.repeat(r.choice([0, .25, 1, .7], int(d * 46) + 2, p=[.2, .25, .35, .2]), int(SR / 46) + 1)[:len(t)]; return np.tanh(saw(f + 9 * lp(noise(d, s), 20), d) * 2.5) * (.35 + .65 * g)   # arco eléctrico
def raio_in(s, c): d = 1.7; t = T(d); return norm(hp(noise(d, s), 1200) * np.exp(-t * 26) * 1.6 + bp(_arco(d, s), 300, 6500) * np.exp(-t * 2.6) * .55 + lp(noise(d, s + 1), 170 + 900 * np.exp(-t * 6)) * np.exp(-t * 2.0) * 2.2 + sine(glide(64, 30, d), d) * np.exp(-t * 2.4) * .8)
def raio_loop(s, c): d = .95; t = T(d); return norm(bp(_arco(d, s, 110), 400, 7000) * np.sin(np.pi * t / d) ** .6 + _crep(d, 46, s, 2500, 9500) * .6)
def raio_sw(s, c): d = .6; e = _sw(d); u = T(d) / d; return norm(bp(_arco(d, s, 90 + 60 * 1), 250, 7000) * e + svf_bp(noise(d, s), 900 + 3500 * np.sin(np.pi * u), 1.3) * e * .9 + _crep(d, 26, s, 2500, 9500, (3, 2)) * .5)
def raio_hit(s, c): return norm(raio_in(s + 7, c) + pad(impact(.8, 110, 34, 1, s), 1.7) * .8)
def lenda_in(s, c): d = 1.7; t = T(d); y = sum(np.sin(2 * np.pi * f * t + k) * np.clip((t - k * .07) / .12, 0, 1) * np.exp(-t * (1.5 + k * .2)) / (1 + k * .35) for k, f in enumerate([392, 587.3, 784, 987.8, 1174.7, 1568, 2349.3])); return norm(y + _cris(d, 16, s, 3100, 7800, 6, (1.4, 2)) * .25)
def lenda_sw(s, c): d = .75; e = _sw(d, .4); u = T(d) / d; t = T(d); return norm(svf_bp(noise(d, s), 1100 + 2600 * np.sin(np.pi * u), 2) * e + sum(np.sin(2 * np.pi * f * t) for f in (784, 1174.7, 1568)) * e * np.exp(-t * 2) * .22 + _cris(d, 8, s, 3000, 7000, 8) * .2)
def lava_in(s, c): d = 1.7; t = T(d); return norm(sine(46 + 10 * np.exp(-t * 3), d) * np.exp(-t * 1.6) + pad(fogo_in(s, c), d) * .7 + _bol(d, 18, s, 60, 190, 1.6) * .8 + _rug(d, s, 320, 12, .8) * np.exp(-t * 1.3) * .8)
def lava_sw(s, c): d = .85; e = _sw(d, .42); return norm(_rug(d, s, 900, 22, .8) * e * 1.4 + sine(glide(90, 48, d), d) * e * .6 + _bol(d, 12, s, 70, 220) * e * .6 + _crep(d, 16, s) * .3)
def lava(s, c): d = 1.9; t = T(d); return norm((_rug(d, s, 260, 5, .7) + _bol(d, 22, s, 55, 170, 1.5) * .9) * np.minimum(1, t / .2) * np.clip((d - t) / .5, 0, 1))
def aco_puxa(s, c): d = .75; t = T(d); u = t / d; r = svf_bp(noise(d, s), 2600 + 3000 * u, 6) * np.clip(t / .02, 0, 1) * np.clip((.34 - t) / .06, 0, 1); q = np.clip(t - .28, 0, None); g = sum(np.sin(2 * np.pi * f * q) / (1 + k * .5) for k, f in enumerate([2093, 3322, 4870, 6420])) * np.exp(-q * 7) * (t > .28); return norm(r + g * .55)
def lamina(s, c): d = 1.0; t = T(d); g = sum(np.sin(2 * np.pi * f * t) / (1 + k * .5) for k, f in enumerate([1480, 2350, 3770, 5210])) * np.exp(-t * 3.4) * np.clip(t / .05, 0, 1); return norm(g + svf_bp(noise(d, s), 3000 + 2500 * t, 8) * np.sin(np.pi * t / d) ** 2 * .5)
def pedra_range(s, c): d = .8; t = T(d); w = (.5 + .5 * np.sign(np.sin(2 * np.pi * np.cumsum(24 + 10 * lp(noise(d, s + 1), 8)) / SR))); return norm(_rug(d, s, 900, 40, .9) * (.35 + .65 * w) * np.sin(np.pi * t / d) ** .6 + _crep(d, 20, s, 400, 2500) * .4)
def racha(s, c): d = 1.3; t = T(d); return norm(pad(impact(.7, 95, 32, 1, s), d) + _crep(d, 46, s, 250, 3200, (1, 2.4)) * 1.6 + lp(noise(d, s), 380) * np.exp(-t * 3) * 1.3)
def puxa_grave(s, c): d = 1.1; t = T(d); u = t / d; return norm(np.tanh(sine(glide(118, 36, d, .6), d) * 2.2) * np.sin(np.pi * u) ** .5 + _rug(d, s, 300, 30, .7) * u ** 1.5 * np.clip((1 - u) / .1, 0, 1) * 1.2)
def suga(s, c): d = .95; u = T(d) / d; return norm(svf_bp(noise(d, s), 250 + 3600 * u ** 2.2, 2.4) * u ** 1.8 * np.clip((1 - u) / .03, 0, 1) + _bol(d, 30, s, 80, 400, 2.4) * u * .6 + sine(glide(60, 320, d, 2.2), d) * u ** 2 * .4)
def rasga(s, c): d = 1.5; t = T(d); u = t / d; return norm(svf_bp(noise(d, s), 5200 - 4300 * u ** .6, 1.4) * np.exp(-t * 1.5) * (.5 + .5 * np.sign(np.sin(2 * np.pi * np.cumsum(140 - 90 * u) / SR))) + lp(noise(d, s + 1), 200) * np.sin(np.pi * u) * 2.4 + _crep(d, 50, s, 1500, 9000, (1.2, 2)) * .6)
def queda(s, c): d = 1.6; t = T(d); u = t / d; return norm((svf_bp(noise(d, s), 1500 - 800 * u + 260 * np.sin(2 * np.pi * 3.1 * t), 1.6) + .8 * lp(noise(d, s + 1), 420)) * np.sin(np.pi * u) ** .5)
def respira(s, c): d = 2.0; t = T(d); u = t / d; return norm(lp(noise(d, s), 260 + 520 * np.sin(np.pi * u) ** 2) * np.sin(np.pi * u) ** 1.5 * (1 + .25 * np.sin(2 * np.pi * 21 * t)) + sine(41, d) * np.sin(np.pi * u) ** 2 * .3)
def voz_grave(s, c): d = 1.5; t = T(d); return norm(lp(np.tanh(saw(52 + 2.5 * np.sin(2 * np.pi * 5 * t), d) * 1.6), 420) * np.sin(np.pi * t / d) ** .7 * (1 + .3 * np.sin(2 * np.pi * 27 * t)) + lp(noise(d, s), 300) * np.sin(np.pi * t / d))
def ressoa(s, c): d = 1.6; t = T(d); return norm(sum(np.sin(2 * np.pi * f * (1 + .004 * np.sin(2 * np.pi * 5.5 * t)) * t) for f in (220, 331, 523.3, 788)) * np.sin(np.pi * t / d) ** 1.3)
def olhos(s, c): d = 1.3; t = T(d); return norm(pad(pedra_range(s, c), d) * .9 + pad(impact(1.2, 62, 26, .4, s), d) * .9)
def ossos(s, c): d = .95; r = _rg(s); y = np.zeros(int(d * SR)); [at(y, sine(r.uniform(480, 1500), .06) * np.exp(-T(.06) * r.uniform(60, 110)) * r.uniform(.4, 1) + bp(noise(.06, s + k), 900, 4000) * np.exp(-T(.06) * 130) * .5, r.uniform(0, d - .08)) for k in range(20)]; return _res(y, .4, s)
def morcegos(s, c): d = 1.2; r = _rg(s); t = T(d); y = np.zeros(len(t)); [at(y, sine(glide(r.uniform(5200, 7600), r.uniform(3600, 4800), .07), .07) * np.sin(np.pi * T(.07) / .07) * r.uniform(.15, .4), r.uniform(0, d - .1)) for k in range(16)]; [at(y, bp(noise(.055, s + k), 250, 1700) * np.sin(np.pi * T(.055) / .055) * r.uniform(.5, 1), k * .035) for k in range(33)]; return norm(y * np.sin(np.pi * t / d) ** .5)
def gigante(s, c): d = 1.8; t = T(d); f = 62 + 26 * np.sin(np.pi * t / d) + 5 * lp(noise(d, s + 2), 14) * 30; x = np.tanh(saw(f, d) * 2 + saw(f * 1.49, d)); return norm((lp(x, 900) + .6 * svf_bp(x, 520 + 260 * np.sin(np.pi * t / d), 3) + lp(noise(d, s), 600) * .8) * np.clip(t / .12, 0, 1) * np.clip((d - t) / .7, 0, 1))
def trovao(s, c): d = 2.4; t = T(d); w = 1 + .7 * lp(noise(d, s + 5), 7) * 40; return norm(lp(noise(d, s), 150 + 900 * np.exp(-t * 5)) * np.exp(-t * 1.5) * np.clip(t / .01, 0, 1) * np.clip(w, .2, 2.2))
def trovao_p(s, c): d = 2.0; t = T(d); return norm(hp(noise(d, s + 1), 900) * np.exp(-t * 20) * .6 + trovao(s, c)[:len(t)] * np.clip((d - t) / .3, 0, 1))
def chuva(s, c): d = 1.7; t = T(d); return norm((bp(noise(d, s), 1200, 8500) * .5 + bp(noise(d, s + 1), 300, 1100) * .3 + _crep(d, 110, s, 1200, 5000) * .6) * np.clip(t / .2, 0, 1) * np.clip((d - t) / .6, 0, 1))
def chuva_dentro(s, c): return norm(lp(chuva(s, c), 900))
def vela(s, c): d = .7; t = T(d); return norm(bp(noise(d, s), 700, 6000) * np.clip(t / .01, 0, 1) * np.exp(-t * 11) + _rug(d, s, 500, 18, .8) * np.exp(-t * 5) * .6 + _crep(d, 7, s) * .4)
def velas15(s, c): y = np.zeros(int(1.5 * SR)); [at(y, vela(s + k, c) * .6 + _cris(.7, 1, s + k, 900 + 130 * k, 905 + 130 * k, 7) * .35, k * .05) for k in range(15)]; return norm(y)
def sopro(s, c): d = .55; t = T(d); return norm(bp(noise(d, s), 500, 3800) * np.sin(np.pi * t / d) ** .8)
def motor(s, c): d = 1.6; t = T(d); f = 31 + 1.2 * np.sin(2 * np.pi * 3.3 * t); p = (np.cumsum(f) / SR) % 1; y = np.exp(-p * 9) * (1 + .35 * (np.floor(np.cumsum(f) / SR) % 4 == 0)); return norm((lp(y - y.mean(), 900) + bp(noise(d, s), 300, 2600) * np.exp(-p * 7) * .5) * np.clip(t / .1, 0, 1) * np.clip((d - t) / .4, 0, 1))
def samba(s, c):   # surdo, caixa, agogó: un compás de batucada
    y = np.zeros(int(1.9 * SR)); q = .113
    for k in range(16):
        if k % 8 in (4, 7): at(y, sine(glide(92, 58, .32), .32) * np.exp(-T(.32) * 9), k * q)
        at(y, bp(noise(.07, s + k), 1600, 7500) * np.exp(-T(.07) * (34 if k % 4 in (0, 3) else 62)) * (.5 if k % 4 in (0, 3) else .22), k * q)
        if k in (0, 3, 6, 8, 10, 13): f = 880 if k in (0, 3, 10) else 1175; at(y, (sine(f, .14) + .5 * sine(f * 2.7, .14)) * np.exp(-T(.14) * 26) * .32, k * q)
    return norm(y)
def sino_escola(s, c): d = 1.0; t = T(d); return norm(sum(np.sin(2 * np.pi * f * t) for f in (1860, 2790, 4120)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 19 * t))) * np.clip((d - t) / .4, 0, 1))
def microfonia(s, c): d = .6; t = T(d); return norm(np.sin(2 * np.pi * (1650 + 260 * np.clip(t / .3, 0, 1)) * t) * np.sin(np.pi * t / d) ** 2)
def _palma(s): d = .12; return bp(noise(d, s), 700, 3600) * np.exp(-T(d) * 46)
def palma_lenta(s, c): return _res(seq([(_palma(s + k), .05 + k * .42) for k in range(2)], .9), .45, s, .35)
def palmas(s, c): r = _rg(s); y = np.zeros(int(1.3 * SR)); [at(y, _palma(s + k) * r.uniform(.4, 1), (k // 3) * .28 + r.uniform(0, .03)) for k in range(12)]; return _res(y, .4, s)
def moedas(s, c): return norm(_cris(.9, 26, s, 2400, 6400, 16))
def grilos(s, c): d = 1.7; t = T(d); return norm(sum(np.sin(2 * np.pi * f * t) * np.clip(np.sin(2 * np.pi * 27 * t), 0, 1) * (np.sin(2 * np.pi * v * t + v) > .1) for f, v in ((4300, 1.9), (3900, 1.4))) * np.sin(np.pi * t / d) ** .5)
def feixe(s, c): d = 1.4; t = T(d); u = t / d; return norm(sum(np.sin(2 * np.pi * f * t) for f in (196, 293.7, 392, 587.3)) * np.sin(np.pi * u) * .3 + svf_bp(noise(d, s), 700 + 3200 * u, 4) * np.sin(np.pi * u) ** 2 + _cris(d, 12, s, 2800, 6400, 5) * .2)
def steps_cave(s, c): y = np.zeros(int(1.5 * SR)); [at(y, impact(.16, 150, 70, 1.2, s + k) * .9, k * .36) for k in range(4)]; return _res(y, .9, s, .5)
def d_triste(s, c): d = 1.6; t = T(d); return norm(lp(sum(saw(f * (1 + .004 * np.sin(2 * np.pi * 5 * t)), d) for f in (220, 261.6, 329.6)), 1100) * np.sin(np.pi * t / d) ** 1.2)
def coruja(s, c): d = .9; t = T(d); return _res(seq([(sine(glide(420, 380, .16), .16) * np.sin(np.pi * T(.16) / .16), 0), (sine(glide(430, 350, .42), .42) * np.sin(np.pi * T(.42) / .42), .28)], d), .7, s, .4)
for _n, _v in dict(fogo_in=.85, fogo_sw=.8, fogo_hit=.9, fogo_loop=.42, agua_in=.85, agua_sw=.8, agua_hit=.8, agua_cae=.75, gelo_in=.7, gelo_sw=.65, gelo_hit=.75, vento_in=.6, vento_sw=.8, neve_in=.55, neve_sw=.65, feijao_in=.8, feijao_mole=.6, feijao_hit=.95,
                   raio_in=1.0, raio_loop=.45, raio_sw=.85, raio_hit=.95, lenda_in=.6, lenda_sw=.7, lava_in=1.0, lava_sw=.9, lava=.55, aco_puxa=.75, lamina=.55, pedra_range=.55, racha=.95, puxa_grave=.9, suga=.85, rasga=.95, queda=.6, respira=.7, voz_grave=.5, ressoa=.4,
                   olhos=.95, ossos=.65, morcegos=.6, gigante=.85, trovao=.7, trovao_p=.9, chuva=.22, chuva_dentro=.3, vela=.5, velas15=.6, sopro=.5, motor=.6, samba=.6, sino_escola=.3, microfonia=.2, palma_lenta=.6, palmas=.5, moedas=.4, grilos=.12, feixe=.5, steps_cave=.5, d_triste=.4, coruja=.35).items(): LIB[_n] = (globals()[_n], _v)
for _a, _b in [('bell_soft', 'chime_soft'), ('bocejo', 'bostezo'), ('creak_s', 'creak'), ('d_rasp', 'metal_scrape' if 'metal_scrape' in LIB else 'record_scratch'), ('scream_b', 'fall_scream'), ('shout_kid', 'kid_shout'), ('tada', 'fanfare')]:
    LIB[_a] = LIB[_b] if _b in LIB else LIB['whoosh']

# ---------- STIRN: marca del Rey de la Noche, dragón, puerta, coronas, esponja ----------
def _k(n, s=1): return norm(LIB[n][0](s, {}))
def _lg(x, k): return shift(x, 1 / k)   # más grave y más largo
def _drache(s, k=2.1): return _tel(_rev(_mixs(2.3, [(_lg(_k('r_rpg_creature_roar_03', s), k), 0, 1), (_lg(_k('r_lion_growl', s), 1.5), .06, .7), (bp(noise(1.8, s), 140, 900) * adsr(1.8, .15, .9), .05, .35)]), 1.6, .32, s, 80, 2600), .3)
def _st_hatschi(s): return _rev(_mixs(1.7, [(_k('sneeze', s), 0, .8), (_k('fogo_hit', s), .30, .8), (impact(.9, 90, 30, .5, s), .32, .9), (_k('vento_sw', s), .3, .7)]), 1.1, .25, s)
def _st_dunkel(s): return _rev(_mixs(1.5, [(_k('voz_grave', s), 0, .8), (_k('whoosh_magic', s), .05, .5), (_k('ressoa', s), .1, .35), (impact(.8, 70, 30, .2, s), 0, .6)]), 1.2, .3, s)
def _st_chor(s): d = 1.9; t = T(d); return _rev(norm(lp(sum(saw(f * (1 + .004 * np.sin(2 * np.pi * (4.6 + i * .3) * t)), d) for i, f in enumerate((196, 293.7, 392, 493.9))), 1500) * adsr(d, .25, .8)), 1.6, .4, s)
def _st_schrubb(s): return norm(seq([(bp(noise(.13, s + i), 900 + 500 * (i % 2), 5200) * np.sin(np.pi * T(.13) / .13), i * .15) for i in range(3)], .5) + .25 * pad(_k('squeak', s)[:int(.4 * SR)], .5)[:int(.5 * SR)])
def _st_ente(s): return norm(seq([(lp(saw(glide(620, 420, .14), .14), 2600) * env(.14, .01, .06) + hp(noise(.14, s), 3000) * env(.14, .01, .05) * .2, 0), (lp(saw(glide(560, 380, .18), .18), 2400) * env(.18, .01, .08), .17)], .42))
def _st_psst(s): d = .8; return norm(hp(noise(d, s), 3800) * adsr(d, .03, .3) + click(.02, 2200, s)[:int(.02 * SR)].sum() * 0)
def _st_kreide(s): return norm(_k('chalk', s)) if 'chalk' in LIB else _k('r_pencil_scratch', s)
def _st_tor(s, zu): return _rev(_mixs(2.0, [(_lg(_k('door_slam' if zu else 'door_creak', s), 1.5), 0, 1), (impact(1.2, 62, 24, .5, s), .02 if zu else .5, 1 if zu else .3), (_k('chain_rattle', s), .1, .35), (_k('r_rock_falling_03', s), .12, .3 if zu else .1)]), 1.6, .35, s, 90, 3600)
def _st_riss(s): return _rev(_mixs(2.2, [(_k('racha', s), 0, 1), (_k('r_rock_breaking_02', s), .1, .8), (_k('r_rock_falling_05', s), .35, .7), (impact(1.3, 58, 24, .4, s), 0, .9)]), 1.5, .3, s)
def _st_donner(s): return _mixs(2.0, [(_k('trovao_p', s), 0, 1), (_k('r_thunder', s)[:int(2 * SR)], .02, .6), (impact(.9, 60, 25, .5, s), 0, .6)])
_ST = dict(
  auge_auf=(lambda s: _rev(_mixs(1.0, [(_k('ressoa', s), 0, .5), (impact(.7, 90, 40, .3, s), 0, .9), (_k('whoosh_magic', s), 0, .4)]), .9, .3, s), .8),
  baby=(lambda s: _k('baby_coo', s), .6), brot=(lambda s: _mixs(.6, [(_k('rip', s), 0, .5), (_k('cloth', s), .05, .6)]), .55), kau=(lambda s: _k('chew', s), .5),
  chor_gott=(_st_chor, .55), cloth_many=(lambda s: _mixs(1.1, [(_k('cloth_big', s), 0, 1), (_k('cloth', s + 1), .12, .7), (_k('cloth_rustle', s), .25, .6), (_k('r_metal_05', s), .3, .2)]), .6),
  donner_nah=(_st_donner, 1.0), drache_bruell=(lambda s: _drache(s), .95), drache_knurr=(lambda s: _lg(_k('r_lion_growl', s), 1.7), .8), drache_luft=(lambda s: _mixs(1.6, [(_k('suga', s), 0, .8), (_lg(_k('r_lion_growl', s), 1.6), .1, .6), (_k('fogo_in', s), .5, .6)]), .8),
  drache_wimmer=(lambda s: _rev(norm(_lg(_k('r_rpg_creature_monster_02', s), .75) [:int(1.1 * SR)]), .8, .3, s), .6), knurr=(lambda s: _lg(_k('r_lion_growl', s), 1.5), .7), ente=(_st_ente, .5),
  feuer_knister=(lambda s: _k('fire_crackle', s), .45), feuer_laut=(lambda s: _k('fogo_loop', s), .6), funken=(lambda s: _mixs(.9, [(_k('zap', s), 0, .6), (_k('sparks', s), .05, .8)]), .55), glocke_dumpf=(lambda s: _rev(_lg(_k('church_bell', s), 1.25)[:int(2.4 * SR)], 1.0, .2, s), .7),
  hatschi=(_st_hatschi, 1.0), heu=(lambda s: _mixs(1.0, [(_k('straw_rustle', s), 0, 1), (impact(.5, 90, 40, .2, s), 0, .8)]), .7), hmm_f=(lambda s: shift(_k('hmm', s), 1.35), .5), hmm_m=(lambda s: _k('hmm', s), .5),
  holz_rutsch=(lambda s: _mixs(.8, [(_k('pedra_range', s), 0, .5), (_k('wood_creak', s), .05, .7)]), .5), klebeband=(lambda s: _mixs(1.1, [(_k('tape_rip', s), 0, 1), (_k('paper_flutter', s), .4, .5)]), .9), kreide=(_st_kreide, .5), leder_zieh=(lambda s: _mixs(.7, [(_k('leather', s), 0, .9), (_k('cloth', s), .05, .5)]), .6),
  magie_dunkel=(_st_dunkel, .75), magie_hell=(lambda s: _k('magic_rise', s), .55), metal_klein=(lambda s: _k('r_metal_0%d' % (1 + s % 6), s), .45), metal_schwer=(lambda s: _mixs(1.0, [(_lg(_k('r_metal_hit_03', s), 1.3), 0, .7), (impact(.7, 80, 34, .4, s), 0, .9), (_k('r_metal_05', s), .05, .5)]), .7),
  papier=(lambda s: _k('paper', s), .5), peitsche=(lambda s: _mixs(1.0, [(_lg(_k('whip', s), 1.5), 0, 1), (whoosh(.4, False, 120, 1600, s), 0, .8), (impact(.9, 80, 28, .8, s), .14, 1)]), .95), pfeif=(lambda s: _k('whistle_tune', s), .4), plitsch=(lambda s: shift(_k('r_splash_05', s), 1.3), .5), pssst=(_st_psst, .55),
  puff_klein=(lambda s: norm(bp(noise(.35, s), 300, 2600) * env(.35, .01, .25)), .5), quietsch=(lambda s: _k('squeak', s), .45), riese_atem=(lambda s: _k('respira', s), .6), schild=(lambda s: _mixs(.8, [(_lg(_k('r_metal_hit_03', s), 1.1), 0, .8), (_k('r_metal_04', s), .03, .5)]), .7),
  schluessel=(lambda s: _k('keys', s), .4), schnarch=(lambda s: shift(_k('snore_soft', s), 1.25), .5), schnueff=(lambda s: norm(seq([(bp(noise(.16, s + i), 1200, 5200) * env(.16, .03, .06), i * .22) for i in range(2)], .5)), .5), schrei_f=(lambda s: _k('shout_f', s), .5), schritt_schwer=(lambda s: _k('giant_step', s), .8),
  schrubb=(_st_schrubb, .6), schwert_clang=(lambda s: _mixs(1.0, [(_k('r_metal_hit_03', s), 0, .9), (_k('clink', s) if 'clink' in LIB else _k('ding', s), .01, .3)]), .65), stein_klein=(lambda s: _k('r_rock_falling_01', s), .5), stein_knirsch=(lambda s: _mixs(1.2, [(_k('pedra_range', s), 0, .8), (_k('r_rock_falling_04', s), .1, .8)]), .7), stein_riss=(_st_riss, 1.0),
  stempel=(lambda s: _mixs(.5, [(_k('stamp', s), 0, 1), (impact(.35, 120, 60, .5, s), 0, .6)]), .8), ting=(lambda s: norm(bell(1760 * (1 + .12 * (s % 3)), .8, (1, 2.0, 3.01), 4.5)), .35), tor=(lambda s: _st_tor(s, 0), .8), tor_zu=(lambda s: _st_tor(s, 1), 1.0))
LIB.update({n: ((lambda f: lambda s, c: norm(f(s)))(f), g) for n, (f, g) in _ST.items()})

if __name__ == '__main__':
    import os; from drama import DRAMA, AMB
    cues_f, voice_f, music_f, out_f = sys.argv[1:5]; from pieza import DUR; B = out_f.replace('.wav', '')
    cues = [c for c in json.load(open(cues_f)) if not c['s'].startswith('pf_')]
    cues = fill_gaps(cues, DUR); print(len(cues), 'efectos +', len(DRAMA), 'capas dramáticas; hueco máximo', max(np.diff(sorted([0] + [c['t'] for c in cues] + [DUR]))).round(2))
    TEN = {'riser', 'braam', 'riser_short', 'braam_short'} | set(DRAMA_)
    ten = render2([c for c in cues if c['s'] in TEN and c['s'] not in DRAMA_], DUR) * .35 + render2([{'t': t, 's': n, 'g': g, **x} for t, n, g, x in DRAMA], DUR, .15)
    sfx = render2([c for c in cues if c['s'] not in TEN], DUR)
    # compresor suave para que un golpe enorme no hunda el resto
    for a in (ten, sfx):
        e = np.maximum(np.abs(a[0]), np.abs(a[1])); k = max(1, int(.012 * SR)); m = np.maximum.reduceat(e, np.arange(0, len(e), k)); m = np.convolve(np.pad(m, (4, 4), 'edge'), np.ones(9) / 9, 'valid'); g = np.interp(np.arange(len(e)), np.arange(len(m)) * k, m); q = np.percentile(m[m > 1e-4], 82); a *= np.where(g > q, (np.maximum(g, 1e-9) / q) ** -.45, 1); a /= np.abs(a).max() + 1e-9; a *= .9
    wav2(B + '-tension.wav', ten); wav2(B + '-sfx.wav', sfx); wav2(B + '-amb.wav', amb(DUR, AMB) * .9)
    if '--solo' in sys.argv: sys.exit()
    subprocess.run([os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mezclar.sh'), voice_f, music_f, B + '-sfx.wav', out_f], check=True, env={**os.environ, 'TENSION': B + '-tension.wav', 'AMB': B + '-amb.wav'})
    print('ok', out_f)
