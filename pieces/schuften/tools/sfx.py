#!/usr/bin/env python3
"""The SFX stem from REAL recordings (no synth): renders/stem-sfx.wav.

Sounds: CC0 "Free SFX Download" library (BigSoundBank / Kenney / OpenGameArt CC0, github.com/mydevspace2/free-sfx-download)
and a few from "Oculus Audio Pack 01" (CC BY 4.0, credit in descricao.md). The used files are kept in sfx/ (FLAC);
a missing one is converted from the library dirs given by SFX_LIB / META_LIB.

Every cut gets a transition sound chosen by its type, never one used on any of the last 7 cuts, aligned so the
sample's loudest moment lands on the cut. Every scene gets the sounds of what happens in it, placed on the words.
Levels are set here per sound (dB); tools/mix_dynamic.py then keeps all of it under the voice.
usage (from the piece dir, after tools/dump_cuts.mjs): python3 tools/sfx.py
"""
import json, os, subprocess, random
import numpy as np, soundfile as sf

SR = 48000
DUR = 81.4
LIB = os.environ.get('SFX_LIB', '')
META = os.environ.get('META_LIB', '')
os.makedirs('sfx', exist_ok=True)

_cache = {}
def load(name):
    """name = 'category/file' (CC0 lib) or 'meta:File' (Oculus pack); returns float stereo at 48 kHz"""
    if name in _cache: return _cache[name]
    local = 'sfx/' + name.replace('meta:', 'meta-').replace('/', '--') + '.flac'
    if not os.path.exists(local):   # a recording already converted for another piece
        import glob, shutil
        o = [g for g in glob.glob('../*/' + local) if os.path.exists(g)]
        if o: shutil.copy(o[0], local)
    if not os.path.exists(local):
        src = os.path.join(META, name[5:] + '.ogg') if name.startswith('meta:') else os.path.join(LIB, name + '.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ar', str(SR), '-ac', '2', '-sample_fmt', 's16', local], check=True)
    x, sr = sf.read(local, dtype='float64', always_2d=True)
    if x.shape[1] == 1: x = np.repeat(x, 2, axis=1)
    _cache[name] = x
    return x

out = np.zeros((int(DUR * SR) + SR, 2))
USED = []
def place(name, t, db=-12.0, start=0.0, dur=None, fade_in=0.004, fade_out=0.08, pan=0.0, peak_at=False):
    """put a sample at time t (s). start/dur cut a part of it; pan -1..1; peak_at: align the loudest 50 ms to t"""
    try: x = load(name)
    except Exception as e: print('  (missing, skipped):', name); return
    a = int(start * SR); b = len(x) if dur is None else min(len(x), a + int(dur * SR))
    seg = x[a:b].copy()
    if len(seg) < 10: return
    if peak_at:
        env = np.convolve(np.abs(seg).mean(1), np.ones(2400) / 2400, mode='same')
        t = t - np.argmax(env) / SR
    fi, fo = min(len(seg) // 2, max(1, int(fade_in * SR))), min(len(seg) // 2, max(1, int(fade_out * SR)))
    seg[:fi] *= np.linspace(0, 1, fi)[:, None]; seg[-fo:] *= np.linspace(1, 0, fo)[:, None]
    g = 10 ** (db / 20)
    seg = seg * g * np.array([min(1, 1 - pan), min(1, 1 + pan)])
    i = int(t * SR)
    if i < 0: seg = seg[-i:]; i = 0
    j = min(len(out), i + len(seg)); out[i:j] += seg[:j - i]
    USED.append(name)

meta = json.load(open('renders/cuts.json'))
words = json.load(open('voice/words.json'))
BEATS = meta['beats']
import unicodedata
_n = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
def B(sc, k=0): return [b['t'] for b in BEATS if b['sc'] == sc][k]
def END(sc, k=0):
    i = [j for j, b in enumerate(BEATS) if b['sc'] == sc][k]
    return BEATS[i + 1]['t'] if i + 1 < len(BEATS) else DUR
def W(sc, w, nth=0):
    """time of the nth word starting with w (accents/case ignored) at or after the beat of scene sc"""
    t0 = B(sc); k = 0
    for x in words:
        if x['t0'] >= t0 - 0.05 and _n(x['w']).startswith(_n(w)):
            if k == nth: return x['t0']
            k += 1
    raise KeyError(w)

SCENE_T = []   # every scene sound's time: a transition sound is skipped when one is close (never two hits at once)
BOOST = 4.0   # the second cut was judged too quiet: every scene sound +4 dB
def S_(name, t, db=-14.0, **k):
    SCENE_T.append(t); place(name, t, db + BOOST, **k)
def bed(name, t0, t1, db, fade=0.4):
    """a looped ambience between t0 and t1 (6 s takes, crossfaded) — not counted as a hit"""
    t = t0; k = 0
    while t < t1 - 0.2:
        d = min(6.0, t1 - t + 0.3); place(name, t, db, start=0.0 if k % 2 == 0 else 0.5, dur=d, fade_in=fade if k == 0 else 0.3, fade_out=0.3 if t + d < t1 else fade); t += 5.6; k += 1

AN = 'animals/'; C = 'cartoon-funny/'; CS = 'camera-shutters/'; DH = 'doors-household/'; HH = 'horror-suspense/'; H = 'human-reactions/'
I = 'impacts-hits/'; L = 'laughs-applause/'; NA = 'notifications-alerts/'; NW = 'nature-weather/'; P = 'pops/'; R_ = 'risers-sweeps/'; T = 'typing-paper/'; WH = 'whooshes-transitions/'

RG = 'retro-game-8bit/'; RS = 'risers-sweeps/'; SG = 'sports-games/'; BX = 'booms-explosions/'; GW = 'guns-weapons/'; MC = 'money-coins/'; VH = 'vehicles-horns/'; UI = 'ui-clicks/'
def WT(w, near):
    """time of the word starting with w nearest to «near» s (accents/case ignored)"""
    c = [x['t0'] for x in words if _n(x['w']).startswith(_n(w))]
    return min(c, key=lambda t: abs(t - near))

# ---------------------------------------------------------------- scene sounds «Schuften vs Zocken»
# REAL sounds of what happens (truck, pallets, the till, the crowd, chat pings, glass, the mop…), CARTOON accents on
# the jokes and DRAMA (risers into a hit, booms) on the big moments. Each is placed on its word.
def riser(t_hit, d, db=-22, name=RS + 'shepard-tone-tension-rise'):
    """a riser that ENDS on t_hit (its last d seconds), fading in"""
    x = load(name); L = len(x) / SR; st = max(0.0, L - d - 0.05)
    place(name, t_hit - (L - st), db, start=st, fade_in=min(0.6, d * 0.6), fade_out=0.05)
# HOOK — the boxes thud, Kevin's game music bleeps, the 3.000 € deal: register + coin shower, riser into it
S_(WH + 'mega-swoosh', 0.02, -18, dur=0.6)
S_(I + 'soft-thud-impact', W('hook', 'Kisten'), -16)
S_(I + 'wood-knock-hit', W('hook', 'Kisten') + 0.25, -20)
S_(H + 'stomach-growl-hungry', 0.6, -34, dur=0.6)
S_(RG + '8-bit-victory-fanfare', W('hook', 'Fortnite'), -28, dur=0.9, fade_out=0.3)
S_(P + 'pluck-pop', W('hook', 'Bett'), -20)
riser(W('hook', '3.000'), 1.0, -21)
S_(MC + 'cash-register-beep', W('hook', '3.000'), -15)
S_(MC + 'coins-falling', W('hook', '3.000') + 0.1, -18, dur=1.4, fade_out=0.3)
S_(NA + 'notification-ping-2', W('hook', '3.000') - 0.05, -18)
S_(C + 'record-scratch-short', W('hook', 'Sekunden') + 0.05, -22)
for c in meta['cuts']:
    if c['type'] == 'cut' and c['t'] < B('intro') - 0.1: S_(WH + 'quick-game-swish-%d' % (1 + int(c['t'] * 10) % 3), c['t'], -20, dur=0.5, peak_at=True)
# INTRO — the name signs drop
S_(I + 'wood-knock-hit', W('intro', 'Jonas'), -18); S_(NA + 'small-hand-bell', W('intro', 'Jonas') + 0.1, -24)
S_(I + 'wood-knock-hit', W('intro', 'Kevin'), -18); S_(RG + '8-bit-victory-fanfare', W('intro', 'Kevin') + 0.05, -28, dur=0.7, fade_out=0.2)
# 5 UHR — dawn birds and wind at the dock, the truck horn, the pallets
bed(NW + 'forest-birds-ambience', B('dock'), B('kasse'), -34)
S_(AN + 'rooster-crowing', B('dock') + 0.05, -26, dur=1.3, fade_out=0.3)
S_(VH + 'car-horn-short-beep', W('dock', 'LKW'), -20)
S_(I + 'heavy-metal-impact', W('dock', '30'), -19)
S_(NA + 'notification-ping-1', W('sick', 'Mitarbeiter'), -18); S_(NA + 'notification-ping-2', W('sick', 'krank') - 0.1, -18)
S_(C + 'wrong-answer-buzzer', W('sick', 'krank') + 0.2, -24)
S_(I + 'iron-bar-drop-clang', W('unload', 'lädt'), -22); S_(I + 'hammer-drop-concrete', W('unload', 'selbst'), -21)
S_(H + 'surprised-wah-exclamation', W('unload', 'ab') + 0.05, -30, dur=0.6)
S_(C + 'crickets-awkward-silence', B('sleep'), -26, dur=END('sleep') - B('sleep') + 0.2, fade_out=0.2)
# 8 UHR — store chatter, the till errors, the angry queue, «Chef?!»
bed(L + 'busy-room-walla', B('kasse'), B('wake'), -32)
S_(MC + 'cash-register-beep', B('kasse') + 0.1, -20)
S_(NA + 'error-buzz', W('kasse', 'fällt'), -16); S_(NA + 'error-buzz', W('kasse', 'fällt') + 0.35, -20)
S_(L + 'protest-crowd-shouting', W('queue', '40'), -26, dur=1.6, fade_out=0.3)
S_(I + 'deep-tom-drum-hit', W('chef', 'Chef'), -19)
S_(C + 'ba-dum-tss-joke-drum', W('chef', 'Chef', 1) + 0.25, -24)
# 12 UHR — Kevin wakes (birds), the PC boots, chat pings
S_(NW + 'forest-birds-ambience', B('wake'), -30, dur=1.5, fade_out=0.4)
S_(NA + 'success-chime', W('wake', 'startet'), -20)
S_(NA + 'notification-ping-1', W('chat', 'Guten') + 0.1, -21); S_(NA + 'notification-ping-2', W('chat', 'Chat'), -21)
# lunch: a bite and a chew, the clock ticks
S_(H + 'apple-crunch-bite', W('lunch', 'isst'), -18); S_(H + 'chips-crunch-eating', W('lunch', 'Stehen') - 0.1, -24, dur=0.6)
S_(T + 'typewriter-key', W('lunch', 'zwei'), -20); S_(T + 'typewriter-bell', W('lunch', 'Minuten') + 0.2, -22)
# the game: loses, donation, the fake-out, the win, 2.000 viewers
S_(C + 'wrong-answer-buzzer', W('lose', 'verliert'), -18)
S_(MC + 'coin-drop-clink', W('donate', '10'), -16); S_(NA + 'magic-chime-sparkle', W('donate', '10') + 0.05, -22, dur=0.8)
S_(L + 'delirious-laugh', W('donate', 'schlecht'), -30, dur=1.0, fade_out=0.3)
S_(NA + 'confirmation-ding', W('score', '100'), -18); S_(MC + 'coins-falling', W('score', '100') + 0.05, -24, dur=0.8, fade_out=0.2)
S_(C + 'squeaky-toy-squeeze', W('score', '10'), -22)
riser(W('win', 'gewinnt'), 1.1, -21)
S_(RG + '8-bit-victory-fanfare', W('win', 'gewinnt'), -20, dur=1.4, fade_out=0.3)
S_(L + 'teens-cheering-yeah', W('win', 'gewinnt') + 0.1, -26, dur=1.0, fade_out=0.3)
S_(L + 'big-crowd-applause', W('win', '2.000'), -28, dur=1.2, fade_out=0.3)
# the sponsor: a DM ping, the can opens (cork pop), cash, the 30 s countdown ticks
S_(NA + 'doorbell-ding-dong', W('sponsor', 'schreibt'), -20)
riser(W('sponsor', '3.000'), 1.0, -21)
S_(MC + 'cash-register-beep', W('sponsor', '3.000'), -15); S_(MC + 'coins-falling', W('sponsor', '3.000') + 0.1, -19, dur=1.2, fade_out=0.3)
S_(P + 'cork-pop-single', W('sponsor', 'Kamera'), -20)
for k in range(4): S_(T + 'typewriter-key', W('sponsor', '30') + 0.25 + k * 0.3, -26)
# the shelf falls, 60 jars smash, the mop, the slip, the complaint
riser(W('shelf', 'kippt'), 0.9, -22)
S_(I + 'heavy-metal-impact', W('shelf', 'Regal'), -16)
for k in range(7): S_(I + 'plate-smash-hit', W('shelf', 'Regal') + 0.1 + k * 0.11, -20 - k, pan=-0.5 + k * 0.15, dur=0.6)
S_(DH + 'glass-clink-cheers', W('shelf', '60'), -20)
S_(DH + 'water-pour-into-mug', W('mop', 'wischt'), -22, dur=0.8)
S_(C + 'cartoon-boing', W('mop', 'rutscht'), -19); S_(H + 'boy-scream', W('mop', 'rutscht') + 0.1, -30, dur=0.5)
S_(C + 'face-slap', W('mop', 'beschwert'), -24)
S_(I + 'deep-tom-drum-hit', W('mop', 'ihm'), -16)
# 22 UHR — inventory scanner beeps vs sub chimes
for k in range(5): S_(MC + 'cash-register-beep', W('inv', 'Dosen') - 0.2 + k * 0.22, -27, dur=0.2)
for k in range(4): S_(NA + 'notification-ping-1', W('inv', 'Subs') - 0.1 + k * 0.2, -25, dur=0.3)
# month end: the page flips, the payslip, the 9.000 €
S_(T + 'page-turn', B('month') + 0.05, -18)
S_(T + 'paper-crumple', W('month', 'knapp'), -26)
S_(I + 'big-gong-hit', W('month', 'Stunden'), -24, dur=1.2, fade_out=0.3)
riser(W('kevmonth', '9.000'), 0.9, -21)
S_(MC + 'cash-register-beep', W('kevmonth', '9.000'), -15); S_(MC + 'coins-falling', W('kevmonth', '9.000') + 0.1, -18, dur=1.4, fade_out=0.3)
S_(SG + 'stadium-horn-triple', W('kevmonth', 'Zocken') - 0.05, -30, dur=1.0, fade_out=0.3)
# the live: the phone on the shelf, «Start», one viewer (crickets), the jar, the numbers jump
S_(I + 'wood-knock-hit', W('golive', 'Regal'), -21)
S_(NA + 'question-prompt', W('golive', 'Titel'), -22)
S_(NA + 'success-chime', W('golive', 'Start'), -18)
S_(C + 'crickets-awkward-silence', W('oneviewer', 'Zuschauer'), -24, dur=1.2, fade_out=0.3)
S_(P + 'mouth-pop', W('oneviewer', 'Kevin'), -20)
S_(P + 'suction-cup-pop', W('jar', 'Gurkenglas'), -20); S_(H + 'stomach-growl-hungry', W('jar', 'auf'), -34, dur=0.5)
riser(W('boom', '50'), 1.2, -22)
S_(NA + 'notification-ping-1', W('boom', '50'), -18); S_(NA + 'notification-ping-2', W('boom', '800'), -17)
S_(BX + 'deep-bass-boom', W('boom', '5.000'), -17); S_(L + 'big-crowd-applause', W('boom', '5.000') + 0.05, -26, dur=1.4, fade_out=0.4)
# the question
S_(NA + 'question-prompt', W('ask', 'Ehrlich'), -20)
S_(I + 'big-gong-hit', W('ask', 'verdient'), -22, dur=1.5, fade_out=0.5)
# ---------------------------------------------------------------- EVERY entrance and EVERY hit of src/n3-energy.js has its sound
ENT = {'drop': [(WH + 'spinning-fly-by-whoosh', 0.12, -19, True), (I + 'body-drop-on-floor', 0.34, -17, False)],
       'slide': [(WH + 'quick-swipe-transition', 0.14, -17, True), (WH + 'fast-whoosh-sword', 0.16, -24, True)],
       'spring': [(C + 'boing-jump-short', 0.08, -18, False), (P + 'cork-pop-single', 0.22, -20, False)]}
for e in meta.get('entries', []):
    for name, dt, db, pk in ENT[e['kind']]: S_(name, e['t'] + dt, db - BOOST, dur=0.9, fade_out=0.15, peak_at=pk)
HIT = {3: [(BX + 'sub-boom-short', -15), (I + 'punch-impact-dry', -17)], 2: [(I + 'punch-impact-dry', -19), (WH + 'whip-whoosh-snap', -24)], 1: [(P + 'pluck-pop', -22)]}
for h in meta.get('hits', []):
    for name, db in HIT[h['k']]: S_(name, h['t'] - 0.01, db - BOOST, dur=1.2, fade_out=0.2, peak_at=(name.startswith(WH)))
print(f"v2: {len(meta.get('entries', []))} entrances, {len(meta.get('hits', []))} hits with sound")

# ---------------------------------------------------------------- transitions: EVERY transition gets its own sound
# (the hard cuts inside a name stay dry, so the transitions read as chapter marks). One family per type, never the
# same recording on two transitions in a row, its loudest moment on the cut.
POOL = {
    'air':   [WH + 'air-whoosh', WH + 'air-swipe-whoosh', WH + 'quick-swipe-transition', WH + 'whip-whoosh-snap'],
    'wood':  [WH + 'bamboo-swoosh-fast', WH + 'bamboo-swoosh-double', WH + 'wooden-stick-whoosh'],
    'wing':  [WH + 'spinning-fly-by-whoosh', WH + 'rope-whoosh-short', WH + 'wings-flap-whoosh'],
    'game':  [WH + 'quick-game-swish-1', WH + 'quick-game-swish-2', WH + 'quick-game-swish-3'],
    'tube':  [WH + 'metal-tube-whoosh-bright', WH + 'sci-fi-fly-by-whoosh', WH + 'mega-swoosh'],
    'click': ['meta:SWSH_Swoosh_OS_01', 'meta:SWSH_Swoosh_OS_03', 'meta:WHSH_WhooshMedium_OS_02'],
}
def have(n): return os.path.exists('sfx/' + n.replace('meta:', 'meta-').replace('/', '--') + '.flac') or any(os.path.exists(g) for g in __import__('glob').glob('../*/sfx/' + n.replace('meta:', 'meta-').replace('/', '--') + '.flac'))
POOL = {k: [n for n in v if have(n)] for k, v in POOL.items()}
POOL = {k: v for k, v in POOL.items() if v}
BY_TYPE = {'zoom': ['tube'], 'zoomOut': ['tube'], 'whipL': ['air'], 'whipR': ['air'], 'slideUp': ['wood'], 'slideDown': ['wood'], 'iris': ['click'], 'radial': ['wing'], 'wipe': ['air'], 'flip': ['game'], 'blinds': ['click'], 'bounce': ['game'], 'drop': ['wood']}
LEVEL = {'air': -18, 'wood': -19, 'wing': -19, 'game': -20, 'tube': -19, 'click': -18}
rng = random.Random(53)
last = []; n_tr = 0
for c in meta['cuts']:
    if c['type'] == 'cut': continue
    t = c['t']; fams = [f for f in BY_TYPE.get(c['type'], ['air']) if f in POOL] or list(POOL)[:1]
    cands = [s for f in fams for s in POOL[f]]; fam_of = {s: f for f, L_ in POOL.items() for s in L_}
    rng.shuffle(cands); pick = next((s for s in cands if s not in last), cands[0]); last.append(pick); last[:] = last[-3:]
    place(pick, t, LEVEL.get(fam_of[pick], -19) + rng.uniform(-0.8, 0.4), dur=0.8, fade_out=0.15, pan=rng.uniform(-0.25, 0.25), peak_at=True); n_tr += 1
print(f'transitions: {n_tr} with sound, {sum(c["type"] == "cut" for c in meta["cuts"])} hard cuts')

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
