# Final audio mix for the Haymitch short:
#   voice (clear, on top) + the user's music (from 20 s, ducked under the voice)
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

# ---- every cut: a real whoosh whose peak lands on the cut (variety, alternating pan)
W = ['WHSH_WhooshMedium_OS_01', 'SWSH_Swoosh_OS_01', 'whoosh-transition', 'WHSH_WhooshMedium_OS_02', 'SWSH_Swoosh_OS_03', 'swipe-whip', 'WHSH_WhooshMedium_OS_03', 'SWSH_Swoosh_OS_02', 'SWSH_Swoosh_OS_04']
for k, t in enumerate(TL['cuts']):
    kind = tr.get(k + 1)
    if kind == 'dip': put('whoosh-trailer-slide', t, -12, 'peak'); put('sub-bass-hit', t + 0.02, -10)
    elif kind == 'flash': put('whoosh-hit-short', t, -14, 'peak')
    else: put(W[k % len(W)], t, -15, 'peak', pan=0.35 if k % 2 else -0.35)

# ---- crystal hit on the force field: a ringing anvil pitched up (glass-like), a designed impact, sub, shimmer
def crystal(t, v=0):
    put('METLImpt_HammerAnvilAmbient_OS_01', t, -9 + v, pitch=1.6)
    put('DSGNImpt_ImpactCreepyReverb_OS_01', t, -7 + v)
    put('sub-bass-hit', t, -6 + v)
    put('MAGSpel_MagicSpell_OS_01', t + 0.05, -14 + v, pitch=1.2)
crystal(cu['fieldFlash'], -4)
# Hook ambience: wind under the opening
bed('WINDVege_LightWindTreesBirds_LOOP_01', 0, 9.0, -26)
# ---- the arena: birds and wind in paradise, footsteps
bed('WINDVege_LightWindTreesBirds_LOOP_01', shot('paradies'), shot('giftWiese'), -20)
bed('WINDVege_LightWindTreesBirds_LOOP_01', shot('giftWiese'), shot('gesicht'), -27)
put('DSGNDron_DroneCreepy_OS_01', shot('giftWiese'), -18, 'start')
put('FEETHmn_ShoeGrassWalk_OS_01', shot('duo') + 0.1, -16, 'start', dur=1.9)
put('FEETHmn_ShoeGrassWalk_OS_01', shot('wiesenEnde') + 0.1, -16, 'start', dur=1.9)
# ---- the stone
kick = shot('kick') + 1.12
put('CLOTHMvmt_ClothingMovement_OS_01', kick - 0.3, -16)
put('FGHTImpt_Kick_OS_01', kick, -9)
put('WHSH_WhooshSmall_OS_01', shot('steinFaellt') + 0.1, -16, 'peak', pan=0.3)
put('MUSCStr_StringsCreepy_OS_01', shot('steinStill') - 0.2, -13, 'start')
crystal(cu['stoneBack'] + 0.06, -1)
put('WHSH_WhooshSmall_OS_02', cu['stoneBack'] + 0.35, -14, 'peak', pan=-0.4)
put('CLOTHMvmt_ClothingMovement_OS_01', shot('grosserStein') + 0.6, -14)
put('WHSH_WhooshMedium_OS_01', shot('grosserStein') + 1.05, -12, 'peak', pan=0.3)
crystal(cu['bigBack'] + 0.05, 1)
put('MAGSpel_MagicSpell_OS_02', cu['dome'], -10)
put('DSGNDron_DroneCreepy_OS_02', shot('gesicht'), -16, 'start')
# ---- the loss: the scream, the mutant birds, the first cannon
put('CREAMnstr_CreatureCreepyReverb_OS_01', cu['scream'], -10, pitch=1.5)
for k, (dt, p) in enumerate([(0.15, -0.6), (0.7, 0.5), (1.3, -0.2), (1.9, 0.6), (2.4, -0.5), (2.9, 0.2)]):
    put(['CREAMnstr_CreatureCreepy_OS_01', 'CREAMnstr_CreatureCreepy_OS_02'][k % 2], shot('voegel') + dt, -13, pitch=1.9 + 0.15 * (k % 3), pan=p)
for dt in [0.0, 0.25, 0.5, 0.8]: put('SWSH_Swoosh_OS_02', shot('vogelNah') + dt, -16, 'peak', pitch=1.3, pan=0.5 - dt)
def cannon(t, v=0):
    put('sub-bass-hit', t, -3 + v); put('DSGNImpt_ImpactCreepyReverb_OS_02', t, -4 + v, pitch=0.6); put('FGHTImpt_PunchHardest_OS_01', t, -9 + v, pitch=0.45)
cannon(cu['cannon1'], -2)
# ---- the final: night, breathing, the chase, the axe
bed('AMBForst_Night_LOOP_01', shot('zwei'), shot('kanone'), -21)
put('HMNBrth_MaleBreathing_OS_01', shot('verletzt'), -11, 'start', dur=3.4, fade=0.6)
put('WEAPSwrd_Sword_OS_02', shot('axtKlinge') + 0.1, -12, 'peak')
put('FEETHmn_ShoeDirtRun_OS_01', shot('flucht'), -11, 'start', dur=1.9)
put('FEETHmn_ShoeGrassRun_OS_01', shot('flucht') + 0.12, -16, 'start', dur=1.8, pan=-0.4)
put('MUSCStr_StringsCreepy_OS_02', cu['axeThrow'] - 3.5, -12, 'start')
put('WEAPSwrd_Sword_OS_01', cu['axeThrow'], -7, 'peak')
for k in range(6): put('WHSH_WhooshSmall_OS_01' if k % 2 else 'WHSH_WhooshSmall_OS_02', shot('ueberRand') + 0.3 + k * 0.42, -15 - k, 'peak', pitch=1.2, pan=-0.5 + k * 0.2)
put('riser-long', cu['axeHit'] - 0.02, -11, 'end')
crystal(cu['axeHit'], 3); put('WEAPSwrd_SwordClash_OS_01', cu['axeHit'], -6)
put('WEAPSwrd_Sword_OS_02', cu['axeBack'] + 0.2, -8, 'peak', pan=-0.3)
put('WEAPAxe_WoodCutAxe_OS_01', cu['axeBack'] + 0.95, -12)
cannon(cu['cannon2'], 1)
# ---- the price: the creepy clock, the family cracks like glass
put('CLOCKTick_ClockCreepyReverb_OS_01', shot('snow'), -15, 'start')
put('DSGNDron_DroneCreepy_OS_01', shot('snow'), -17, 'start')
put('GLASBrk_WindowPaneSmallBreak_OS_01', cu['crack1'], -9, pitch=1.15, pan=-0.3)
put('GLASBrk_WindowPaneSmallBreak_OS_01', cu['crack2'], -9, pitch=0.95, pan=0.3)
put('GLASBrk_GlassBottleBreak_OS_01', cu['crack3'], -7)
put('GLASBrk_WindowPaneSmallBreak_OS_01', cu['crack3'] + 0.45, -6, pitch=0.8)
put('sub-bass-hit', cu['crack3'], -10)
# ---- the callback: night, the arrow, the dome breaks
bed('AMBForst_Night_LOOP_01', shot('nachtKuppel'), DUR, -21)
put('riser-long', cu['arrow'] + 0.6, -12, 'end')
put('WHSH_WhooshSmall_OS_02', cu['arrow'] + 0.3, -8, 'peak', pitch=1.3)
crystal(cu['arrow'] + 0.6, 4)
put('GLASBrk_GlassBottleBreak_OS_01', cu['arrow'] + 0.65, -6, pitch=0.7)
put('GLASBrk_WindowPaneSmallBreak_OS_01', cu['arrow'] + 0.9, -7, pitch=0.6)

# ---- the stems
def rd(p):
    a, sr = sf.read(p, dtype='float32'); assert sr == SR, (p, sr)
    if a.ndim == 1: a = np.stack([a, a], 1)
    b = np.zeros((N, 2), 'float32'); n = min(N, len(a)); b[:n] = a[:n]; return b
voice = rd('voice/voice.wav')
synth = rd('renders/stem-sfx.wav')
m, sr = sf.read('audio/music.wav', dtype='float32', start=20 * SR, frames=N)
music = np.zeros((N, 2), 'float32'); music[:len(m)] = m
fo = int(1.5 * SR); music[int(DUR * SR) - fo:int(DUR * SR)] *= np.linspace(1, 0, fo)[:, None]; music[int(DUR * SR):] = 0
fi = int(0.4 * SR); music[:fi] *= np.linspace(0, 1, fi)[:, None]
rms = lambda a: np.sqrt(np.mean(a[np.abs(a).max(1) > 1e-4] ** 2) + 1e-12)
voice *= 0.1 / rms(voice)                       # voice reference level
music *= (0.1 / rms(music)) * 10 ** (-9 / 20)   # music 9 dB under the voice (was ~15)
# ducking: the music dips another 4 dB while the voice speaks, sfx 2 dB (smooth envelope)
ve = np.abs(voice).max(1); k = int(0.05 * SR); ve = np.convolve(ve, np.ones(k) / k, 'same')
act = (ve > 0.01).astype('float32'); k2 = int(0.25 * SR); act = np.convolve(act, np.ones(k2) / k2, 'same').clip(0, 1)
music *= (1 - act * (1 - 10 ** (-4 / 20)))[:, None]
sfx_all = (sfx * 0.1 / 0.35 + synth * 0.55) * (1 - act * (1 - 10 ** (-2 / 20)))[:, None]
out = voice + music + sfx_all
out = out[:int(DUR * SR)]
print('peak', np.abs(out).max(), 'rms voice/music/sfx', rms(voice), rms(music), rms(sfx_all))
sf.write('renders/mix.wav', out / max(1, np.abs(out).max() / 0.98), SR)
