# Final audio mix for the Wiress short:
#   voice (clear, on top) + a tension bed (drones + the synthesized score stem)
#   + real recorded sfx placed on the timeline's cuts and cues + the synthesized layer (renders/stem-sfx.wav).
# usage: python3 mix.py timeline.json   (timeline.json = TIMELINE cues/cuts/shots dumped from index.html)
# writes renders/mix.wav (48 kHz stereo, before loudness normalisation)
import json, sys, numpy as np, soundfile as sf
SR = 48000
TL = json.load(open(sys.argv[1]))
DUR = TL['dur']; N = int(DUR * SR) + SR
cu = TL['cues']; shots = TL['shots']; tr = {t['i']: t['kind'] for t in TL['tr']}
shot = lambda key, k=0: [s[0] for s in shots if s[1] == key][k]

_cache = {}
def load(name, pitch=1.0):
    k = (name, pitch)
    if k not in _cache:
        a, sr = sf.read(f'sfx/{name}.wav', dtype='float32')
        if a.ndim == 1: a = np.stack([a, a], 1)
        if pitch != 1.0:   # resample = pitch and speed together (tape style)
            n = int(len(a) / pitch); x = np.arange(n) * pitch
            a = np.stack([np.interp(x, np.arange(len(a)), a[:, c]) for c in range(2)], 1).astype('float32')
        a = a / (np.abs(a).max() + 1e-9)
        _cache[k] = a
    return _cache[k]
def env(a, win=480):
    m = np.abs(a).max(1); return np.convolve(m, np.ones(win) / win, 'same')
def onset(a): e = env(a); return int(np.argmax(e > e.max() * 0.15))
def peak(a): return int(np.argmax(env(a, 2400)))

sfx = np.zeros((N, 2), 'float32')
def put(name, t, db, align='onset', pitch=1.0, pan=0.0, dur=None, fade=0.05):
    a = load(name, pitch).copy()
    if dur: a = a[:int(dur * SR)]; f = int(fade * SR); a[-f:] *= np.linspace(1, 0, f)[:, None]
    off = {'onset': onset(a), 'peak': peak(a), 'start': 0, 'end': len(a)}[align]
    i0 = int(t * SR) - off
    g = 10 ** (db / 20); gl, gr = g * min(1, 1 - pan), g * min(1, 1 + pan)
    s0 = max(0, -i0); i0 = max(0, i0); n = min(len(a) - s0, N - i0)
    if n <= 0: return
    sfx[i0:i0 + n, 0] += a[s0:s0 + n, 0] * gl; sfx[i0:i0 + n, 1] += a[s0:s0 + n, 1] * gr
def bed(name, t0, t1, db, fade=0.8):   # a looped ambience between t0 and t1
    a = load(name); n = int((t1 - t0) * SR); reps = int(np.ceil(n / len(a))); b = np.tile(a, (reps, 1))[:n].copy()
    f = int(fade * SR); b[:f] *= np.linspace(0, 1, f)[:, None]; b[-f:] *= np.linspace(1, 0, f)[:, None]
    i0 = int(t0 * SR); sfx[i0:i0 + n] += b * 10 ** (db / 20)


# ---- every cut: a whoosh whose peak lands on the cut (variety, alternating pan); flashes get a hit
W = ['whoosh_fast_1', 'SWSH_Swoosh_OS_01', 'whoosh_air_1', 'WHSH_WhooshMedium_OS_02', 'whoosh_fast_2', 'swipe-whip', 'whoosh_soft_1', 'SWSH_Swoosh_OS_03', 'whoosh_fast_3', 'WHSH_WhooshMedium_OS_01', 'whoosh_air_2', 'whoosh_fast_4']
for k, t in enumerate(TL['cuts']):
    kind = tr.get(k + 1)
    if kind == 'dip': put('whoosh-trailer-slide', t, -12, 'peak'); put('sub-bass-hit', t + 0.02, -10)
    elif kind == 'flash': put('whoosh_hit_1', t, -12, 'peak'); put('impact_1', t, -14)
    elif kind == 'cut': put('thud_1', t, -20)
    elif kind == 'zoom': put('zoom_in_1' if k % 2 else 'whoosh_flyby_1', t, -15, 'peak')
    else: put(W[k % len(W)], t, -15, 'peak', pan=0.35 if k % 2 else -0.35)
def riser(t, db=-13, name='riser_long_1'): put(name, t, db, 'end')
def braam(t, db=-8, n=1): put(f'braam_{n}', t, db); put('sub-bass-hit', t, db - 2)
def hit(t, db=-8, n=1): put(f'trailer_hit_{n}', t, db); put('boom_sub_1', t, db - 3)
S = lambda k: shot(k)
# ---- tension bed: drones under everything, thicker toward the duel
bed('tension_drone_1', 0, S('titel49'), -24); bed('wind_1', 0, S('titel49'), -27)
bed('tension_drone_2', S('titel49'), S('wiressPortrait'), -26)
bed('tension_drone_1', S('wiressPortrait'), S('zwei'), -25)
bed('tension_drone_2', S('zwei'), S('nullKills'), -21)
bed('tension_drone_1', S('nullKills'), DUR, -25)
# ---- hook: wind, glints, the kills reveal, the tracking glitch, a riser into the title
put('suspense_sting', 0.25, -16)
put('swell_reverse_1', cu['kills'], -14, 'end'); put('hit_cinematic_1', cu['kills'], -12)
put('static_burst_1', cu['track'], -18); put('glitch_short_1', cu['track'] + 0.5, -18); put('glitch_short_2', S('hookNah') + 0.6, -17)
put('static_burst_2', S('kapitolKamera') + 0.1, -18)
riser(cu['title'], -11, 'riser_long_2'); braam(cu['title'], -6, 1)
put('reveal_stinger', S('zeitleiste') + 0.1, -18)
# ---- the mirror arena
put('water_drop_1', S('seenNah') + 0.4, -10); put('water_drop_2', S('seen') + 0.5, -16)
put('FEETHmn_ShoeGrassWalk_OS_01', S('klippen') + 0.1, -18, 'start', dur=1.5)
put('mystery', S('spiegelwald'), -18, 'start')
put('FEETHmn_ShoeDirtRun_OS_01', S('rennt'), -12, 'start', dur=1.4)
put('suspense_hit', S('meter') + 0.9, -14)
put('swell_reverse_2', S('angriff') + 0.7, -14, 'end')
put('punch-impact', S('angriff') + 0.72, -8); put('GLASBrk_WindowPaneSmallBreak_OS_01', S('angriff') + 0.74, -8)
put('GLASBrk_GlassBottleBreak_OS_01', S('angriff2') + 0.3, -12, pan=0.4); put('punch_2', S('angriff2') + 0.9, -14, pan=-0.3)
put('FEETHmn_ShoeDirtRun_OS_01', S('flucht'), -13, 'start', dur=1.7)
riser(cu['beetles'], -13, 'riser_noise_1'); put('static_burst_1', S('spielmacher') + 0.4, -19)
for k in range(8): put(['CREAMnstr_CreatureCreepy_OS_01', 'CREAMnstr_CreatureCreepy_OS_02'][k % 2], S('kaefer') + 0.1 + k * 0.5, -20, pitch=2.6 + 0.2 * (k % 3), pan=-0.6 + k * 0.15)
put('FEETHmn_ShoeGrassRun_OS_01', S('kaeferJagd'), -12, 'start', dur=2.5)
put('dun_dun_dunnn', S('kaeferJagd') + 0.3, -20)
# ---- the puzzle
put('music_box_creepy', S('wiressPortrait'), -20, 'start')
put('glitch_short_3', S('distrikt3') + 0.05, -15); put('zoom_in_2', S('puzzle'), -16, 'peak')
for k, sc in enumerate(['winkel', 'licht', 'sicht', 'entdeckt']): put('static_burst_2' if k % 2 else 'glitch_short_1', S(sc) + 0.05, -20)
riser(cu['blind'], -10, 'riser_tonal_1'); braam(cu['blind'], -6, 2); put('reveal_stinger', cu['blind'] + 0.05, -14)
put('suspense_sting', S('niemandSieht'), -15)
put('CLOTHMvmt_ClothingMovement_OS_01', S('klettert') + 0.2, -13); put('thud_2', S('klettert') + 1.1, -15)
put('whoosh_sweep_up', S('bleibt'), -16, 'start')
put('water_drop_1', S('trinkt') + 0.4, -12); put('stream', S('trinkt'), -22, 'start', dur=2)
bed('crickets', S('schlaeft'), S('vorbei'), -20, fade=0.3)
put('FEETHmn_ShoeGrassWalk_OS_01', S('vorbei') + 0.1, -16, 'start', dur=1.6); put('FEETHmn_ShoeGrassWalk_OS_01', S('vorbeiNah'), -11, 'start', dur=1.3)
# ---- the final
hit(S('zwei'), -6, 1); put('tail_reverb', S('zwei') + 0.2, -16)
put('FEETHmn_ShoeGrassWalk_OS_01', S('junge') + 0.1, -15, 'start', dur=1.5)
bed('heartbeat', S('zug'), cu['stand'], -10, fade=0.2)
put('HMNBrth_MaleBreathing_OS_01', S('zugNah'), -16, 'start', dur=1.8, fade=0.5)
riser(cu['stand'], -10, 'riser_long_1'); braam(cu['stand'], -5, 1)
put('CLOTHMvmt_ClothingMovement_OS_01', cu['stand'] - 0.1, -12)
put('suspense_hit', cu['see'], -12)
bed('heartbeat', cu['see'], cu['jump'], -12, fade=0.2)
put('whoosh_double', S('zehn') + 0.3, -15)
for k in range(9): put('whoosh_soft_2', S('zehn') + 0.15 + k * 0.125, -24, 'peak', pitch=1.5, pan=-0.6 + k * 0.15)
put('FEETHmn_ShoeDirtRun_OS_01', S('sprung'), -11, 'start', dur=cu['jump'] - S('sprung') + 0.1)
riser(cu['head'], -11, 'riser_short_1'); put('whoosh_big_1', cu['jump'] + 0.2, -11, 'peak')
put('impact_hard_1', cu['head'], -4); put('GLASBrk_GlassBottleBreak_OS_01', cu['head'], -7); put('hit_metal_1', cu['head'], -12, pitch=1.4); put('boom_sub_2', cu['head'], -7)
put('wave', cu['splash'], -6); put('bubbles', cu['splash'] + 0.3, -12)
put('slow_motion', S('ringe'), -20, 'start')
put('boom_1', cu['cannon'], -3); put('DSGNImpt_ImpactCreepyReverb_OS_02', cu['cannon'], -6, pitch=0.6); put('sub-bass-hit', cu['cannon'], -4)
# ---- the pay-off
put('swell_reverse_1', S('lieblingsteil'), -14, 'end')
bed('rumble', cu['hover'] - 0.4, S('fuellhorn'), -13, fade=0.6)
put('whoosh_low_1', cu['hover'], -12, 'peak')
put('static_burst_1', S('sucht') + 0.3, -18)
put('FEETHmn_ShoeGrassWalk_OS_01', S('laeuft') + 0.1, -15, 'start', dur=1.8)
riser(cu['kills0'], -10, 'riser_long_2'); hit(cu['kills0'], -4, 2)
put('transition_stinger', S('gefLiebe'), -14)
bed('CLOCKTick_ClockCreepyReverb_OS_01', S('uhr'), S('ende'), -12, fade=0.2)
riser(cu['clock'], -12, 'riser_tonal_2'); braam(cu['clock'], -7, 2)
put('wind_2', S('ende'), -20, 'start')
put('tail_reverb', S('ende') + 1.6, -16)

# ---- the stems
def rd(p):
    a, sr = sf.read(p, dtype='float32'); assert sr == SR, (p, sr)
    if a.ndim == 1: a = np.stack([a, a], 1)
    b = np.zeros((N, 2), 'float32'); n = min(N, len(a)); b[:n] = a[:n]; return b
voice = rd('voice/voice.wav')
import os
synth = rd('renders/stem-sfx.wav') + (rd('renders/stem-music.wav') if os.path.exists('renders/stem-music.wav') else 0)
# the user's song from 0 s of the video, skipping its weak intro: it starts right on its good part (30.24 s of the
# original, the first drop) and then plays on naturally.
SEG = [(30.24, 200.0)]
song, ssr = sf.read('audio/music.wav', dtype='float32'); assert ssr == SR
xf = int(0.08 * SR); parts = []
for a0, a1 in SEG:
    p = song[int(a0 * SR) - xf // 2:int(a1 * SR) + xf // 2].copy(); parts.append(p)
mus = parts[0]
for p in parts[1:]:
    r = np.linspace(0, 1, xf)[:, None]
    mus = np.concatenate([mus[:-xf], mus[-xf:] * (1 - r) + p[:xf] * r, p[xf:]])
music = np.zeros((N, 2), 'float32'); n = min(N, len(mus)); music[:n] = mus[:n]
fo = int(1.5 * SR); music[int(DUR * SR) - fo:int(DUR * SR)] *= np.linspace(1, 0, fo)[:, None]; music[int(DUR * SR):] = 0
fi = int(0.05 * SR); music[:fi] *= np.linspace(0, 1, fi)[:, None]
rms = lambda a: np.sqrt(np.mean(a[np.abs(a).max(1) > 1e-4] ** 2) + 1e-12)
voice *= 0.1 / rms(voice)                       # voice reference level
# ducking: the music dips another 4 dB while the voice speaks, sfx 2 dB (smooth envelope)
music *= (0.1 / rms(music)) * 10 ** (-10 / 20)   # music 10 dB under the voice
ve = np.abs(voice).max(1); k = int(0.05 * SR); ve = np.convolve(ve, np.ones(k) / k, 'same')
act = (ve > 0.01).astype('float32'); k2 = int(0.25 * SR); act = np.convolve(act, np.ones(k2) / k2, 'same').clip(0, 1)
music *= (1 - act * (1 - 10 ** (-4 / 20)))[:, None]
sfx_all = (sfx * 0.1 / 0.38 + synth * 0.3) * (1 - act * (1 - 10 ** (-2 / 20)))[:, None]
out = voice + music + sfx_all
out = out[:int(DUR * SR)]
print('peak', np.abs(out).max(), 'rms voice/music/sfx', rms(voice), rms(music), rms(sfx_all))
sf.write('renders/mix.wav', out / max(1, np.abs(out).max() / 0.98), SR)
