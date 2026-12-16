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
DUR = json.load(open('piece.json'))['format']['duration']
LIB = os.environ.get('SFX_LIB', '')
META = os.environ.get('META_LIB', '')
os.makedirs('sfx', exist_ok=True)

_cache = {}
def load(name):
    """name = 'category/file' (CC0 lib) or 'meta:File' (Oculus pack); returns float stereo at 48 kHz"""
    if name in _cache: return _cache[name]
    local = 'sfx/' + name.replace('meta:', 'meta-').replace('/', '--') + '.flac'
    if not os.path.exists(local):
        src = os.path.join(META, name[5:] + '.ogg') if name.startswith('meta:') else os.path.join(LIB, name + '.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ar', str(SR), '-ac', '2', '-sample_fmt', 's16', local], check=True)
    x, sr = sf.read(local, dtype='float64', always_2d=True)
    if x.shape[1] == 1: x = np.repeat(x, 2, axis=1)
    _cache[name] = x
    return x

out = np.zeros((int(DUR * SR) + SR, 2))
TRANS = np.zeros_like(out)   # transitions + zoom hits: their own stem, mixed in front (not ducked under the voice)
USED = []
def place(name, t, db=-12.0, start=0.0, dur=None, fade_in=0.004, fade_out=0.08, pan=0.0, peak_at=False, buf=None):
    """put a sample at time t (s). start/dur cut a part of it; pan -1..1; peak_at: align the loudest 50 ms to t"""
    x = load(name)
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
    dst = out if buf is None else buf
    j = min(len(dst), i + len(seg)); dst[i:j] += seg[:j - i]
    USED.append(name)

meta = json.load(open('renders/cuts.json'))
words = json.load(open('voice/words.json'))
BEATS = meta['beats']
def B(sc, k=0): return [b['t'] for b in BEATS if b['sc'] == sc][k]
def W(sc, w, k=0):
    """time of word w (prefix, accents ignored) at or after the k-th beat of scene sc"""
    import unicodedata
    n = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
    t0 = B(sc, k)
    for x in words:
        if x['t0'] >= t0 - 0.05 and n(x['w']).startswith(n(w)): return x['t0']
    raise KeyError(w)

# ---------------------------------------------------------------- transitions: realistic whooshes, swishes, page turns, shutters…
WH = 'whooshes-transitions/'
POOL = {
    'whip':   [WH + 'air-swipe-whoosh', WH + 'quick-swipe-transition', WH + 'bamboo-swoosh-fast', WH + 'rope-whoosh-short', 'meta:SWSH_Swoosh_OS_01', 'meta:SWSH_Swoosh_OS_03', WH + 'whip-whoosh-snap', WH + 'quick-game-swish-1'],
    'slide':  [WH + 'soft-sheet-whoosh', 'meta:WHSH_WhooshSmall_OS_01', 'meta:WHSH_WhooshSmall_OS_02', WH + 'rope-slide-swish', WH + 'bamboo-swoosh-light', WH + 'quick-game-swish-2'],
    'zoom':   [WH + 'metal-tube-whoosh-bright', WH + 'mega-swoosh', 'meta:WHSH_WhooshMedium_OS_01', WH + 'air-whoosh', WH + 'fast-whoosh-sword'],
    'zoomOut': [WH + 'mega-swoosh-reverse', WH + 'metal-tube-whoosh-deep', 'meta:WHSH_WhooshMedium_OS_02', WH + 'slow-motion-whoosh'],
    'spin':   [WH + 'spinning-fly-by-whoosh', WH + 'wooden-stick-whoosh', WH + 'bamboo-swoosh-double', WH + 'sword-swish-through-air'],
    'flash':  ['camera-shutters/dslr-shutter-click', 'camera-shutters/instamatic-film-shutter', 'camera-shutters/vintage-camera-click', 'camera-shutters/nikon-shutter-1'],
    'glitch': ['glitches-sci-fi/computer-data-glitch-1', 'glitches-sci-fi/digital-static-burst', 'glitches-sci-fi/computer-data-glitch-2'],
    'pop':    ['pops/pluck-pop', 'pops/drop-pop', 'pops/mouth-pop', 'pops/suction-cup-release', 'pops/cork-pop-single', 'pops/bubble-wrap-pop'],
    'sparkle': ['notifications-alerts/wind-chime-sparkle', 'notifications-alerts/magic-chime-sparkle', 'meta:UIMisc_BelltreeUp_OS_01'],
    'page':   ['typing-paper/page-turn', 'typing-paper/book-page-flip', 'typing-paper/map-paper-rustle'],
    'tick':   ['ui-clicks/ui-scroll-tick', 'ui-clicks/ui-toggle', 'ui-clicks/ui-switch-on', 'ui-clicks/button-click'],
    'thud':   ['impacts-hits/soft-thud-impact', 'impacts-hits/wood-knock-hit', 'impacts-hits/light-hit-tap'],
    'boing':  ['cartoon-funny/cartoon-boing-short', 'cartoon-funny/boing-jump-short', 'cartoon-funny/slinky-spring-bounce'],
}
POOL = {k: [n for n in v if os.path.exists('sfx/' + n.replace('meta:', 'meta-').replace('/', '--') + '.flac')] for k, v in POOL.items()}
POOL = {k: v for k, v in POOL.items() if v}
BY_TYPE = {'whipL': ['whip', 'slide'], 'whipR': ['whip', 'slide'], 'slideUp': ['slide', 'whip'], 'slideDown': ['slide', 'thud'], 'zoom': ['zoom', 'whip'],
           'zoomOut': ['zoomOut', 'thud'], 'spin': ['spin', 'whip'], 'flash': ['flash', 'sparkle'], 'glitch': ['glitch', 'flash'], 'iris': ['pop', 'slide'],
           'star': ['sparkle', 'pop'], 'heart': ['sparkle', 'pop'], 'wipe': ['whip', 'slide'], 'bounce': ['boing', 'pop'], 'radial': ['tick', 'page'],
           'flip': ['page', 'tick'], 'drop': ['thud', 'zoomOut'], 'blinds': ['tick', 'page']}
LEVEL = {'whip': -13, 'slide': -14, 'zoom': -14, 'zoomOut': -14, 'spin': -14, 'flash': -12, 'glitch': -17, 'pop': -11, 'sparkle': -15, 'page': -11, 'tick': -11, 'thud': -11, 'boing': -15}
rng = random.Random(2)
last = []
for i, c in enumerate(meta['cuts']):
    cands = [s for fam in BY_TYPE.get(c['type'], ['whip']) for s in POOL.get(fam, [])] or POOL['whip']
    fam_of = {s: f for f, L in POOL.items() for s in L}
    rng.shuffle(cands)
    pick = next((s for s in cands if s not in last), cands[0])
    last.append(pick); last[:] = last[-7:]
    place(pick, c['t'], LEVEL.get(fam_of[pick], -13) + rng.uniform(-1.5, 1.0), dur=0.9, fade_out=0.15, pan=rng.uniform(-0.35, 0.35), peak_at=True, buf=TRANS)

# ---------------------------------------------------------------- scene sounds
H = 'human-reactions/'; N = 'notifications-alerts/'; C = 'cartoon-funny/'; NW = 'nature-weather/'; M = 'money-coins/'; L = 'laughs-applause/'
def bed(name, t0, t1, db, fade=0.4):
    """a looped ambience between t0 and t1 (6 s takes, crossfaded)"""
    t = t0; k = 0
    while t < t1 - 0.2:
        d = min(6.0, t1 - t + 0.3); place(name, t, db, start=0.0 if k % 2 == 0 else 0.5, dur=d, fade_in=fade if k == 0 else 0.3, fade_out=0.3 if t + d < t1 else fade); t += 5.6; k += 1
def END(sc, k=0):
    i = [j for j, b in enumerate(BEATS) if b['sc'] == sc][k]
    return BEATS[i + 1]['t'] if i + 1 < len(BEATS) else DUR
coin = lambda t, db=-15, pan=0.0: place(M + rng.choice(['coins-handful', 'coins-falling', 'coin-drop-clink', 'coins-jingle']), t, db + rng.uniform(-1.5, 0.5), pan=pan)
# 1 the hook: the confetti cannon BANG, the newborn's cry, the crowd outside, the title pops
place(WH + 'metal-tube-whoosh-bright', 0.0, -13, dur=0.5, fade_in=0.002, fade_out=0.15, buf=TRANS)
place('pops/cork-pop-single', 0.04, -8); place(C + 'party-rattle-noisemaker', 0.1, -20, dur=1.6, fade_out=0.4)
place(H + 'baby-crying', 0.05, -5, start=1.80, dur=2.2, fade_out=0.35)
place(L + 'outdoor-show-applause', 0.0, -27, dur=2.2, fade_out=0.4)
place('pops/mouth-pop', W('hook', 'Februar') - 0.03, -15); place(N + 'magic-chime-sparkle', W('hook', 'schlimm'), -19, dur=1.0)
# punch-ins on the key word: a short whoosh-hit
for sc, w in [('born', 'Karneval'), ('pirate', 'Pirat'), ('costumes', 'verkleidet'), ('short', 'kurz'), ('rare', 'seltener'), ('days28', 'achtundzwanzig')]:
    try: place(WH + rng.choice(['air-whoosh', 'whip-whoosh-snap', 'quick-swipe-transition']), W(sc, w) + 0.04, -14, dur=0.6, fade_out=0.15, peak_at=True, buf=TRANS)
    except KeyError: pass
# 2 the promise: coins orbit (jingle), the envelope lands (thud), the lock rattles
place(M + 'coins-jingle', B('promise') + 0.1, -18, dur=1.4, fade_out=0.4); place('impacts-hits/soft-thud-impact', B('promise') + 0.35, -14)
place('impacts-hits/wood-knock-hit', W('promise', 'Gehalt') - 0.05, -16); place(C + 'record-scratch-short', W('promise', 'warum') - 0.05, -19)
# 3 born in the carnival: the parade outside, a giggle, the calendar
place(L + 'outdoor-show-applause', B('born'), -24, dur=END('born') - B('born'), fade_in=0.2, fade_out=0.4); place(C + 'party-horn-blower', W('born', 'Karneval') - 0.05, -16)
place(C + 'baby-giggle', W('born', 'Welt') + 0.05, -18, dur=1.0)
# 4 the confetti corridor: footsteps, the cart, a swirl of confetti (sparkle)
place('meta:FEETHmn_ShoeWoodWalk_OS_01', B('corridor') + 0.1, -20, dur=1.6, fade_out=0.3); place(N + 'wind-chime-sparkle', W('corridor', 'Konfetti') - 0.05, -15, dur=1.2)
# 5 the clown nose: squeak + honk, the midwife laughs
place(C + 'squeaky-toy-squeeze', W('nose', 'Clownsnase') - 0.02, -12); place('meta:VOXLaff_Female01Laugh_OS_01', W('nose', 'Clownsnase') + 0.3, -17, dur=1.2, fade_out=0.3)
# 6 Papa: the sliding door, running steps, the pirate (stadium horn + cheer)
place('meta:DOORWood_FrontDoorOpen_OS_01', B('pirate') + 0.02, -18, dur=0.8); place('meta:FEETHmn_ShoeWoodRun_OS_01', B('pirate') + 0.15, -14, dur=1.0, fade_out=0.3)
place('sports-games/stadium-horn-triple', W('pirate', 'Pirat') - 0.05, -18, dur=1.3, fade_out=0.4); place(L + 'teens-cheering-yeah', W('pirate', 'verkleidet'), -20, dur=1.2, fade_out=0.3)
# age cards: a ticket stamp + a different little sound each
ages = [b['t'] for b in BEATS if b['sc'] == 'ageCard']
for k, a in enumerate(ages): place('impacts-hits/wood-knock-hit', a + 0.08, -13, pan=(-0.3, 0.3)[k % 2]); place('pops/pluck-pop', a + 0.02, -15)
for a, nm in zip(ages, [C + 'party-horn-short', N + 'small-hand-bell', N + 'notification-ping-2', N + 'success-chime']): place(nm, a + 0.15, -17, dur=1.0, fade_out=0.3)
place(L + 'teens-cheering-yeah', W('ageCard', 'Weiberfastnacht', 0) - 0.05, -19, dur=1.2, fade_out=0.3)
place('meta:PLASImpt_PlasticObjDrop_OS_01', B('ageCard', 1) + 1.0, -17); place('meta:FEETHmn_ShoeSnowWalk_OS_01', B('ageCard', 1) + 0.1, -21, dur=1.0, fade_out=0.3)
for k in range(4): place('ui-clicks/ui-select', B('ageCard', 2) + 0.3 + k * 0.3, -19, pan=(-0.2, 0.2)[k % 2])
place('meta:FEETHmn_ShoeWoodWalk_OS_01', B('ageCard', 3) + 0.05, -20, dur=1.2, fade_out=0.3)
# the class: kids land one by one (pops), costumes (rattle + cheer); the bakery: door chime, Berliner thuds, register 12 €
for k in range(4): place('pops/drop-pop', B('costumes') + 0.25 + k * 0.18, -16, pan=-0.45 + k * 0.3)
place(C + 'party-rattle-noisemaker', W('costumes', 'verkleidet') - 0.05, -18, dur=1.4, fade_out=0.4); place(L + 'teens-cheering-yeah', W('costumes', 'verkleidet') + 0.1, -18, dur=1.3, fade_out=0.3)
place(N + 'shop-door-chime', B('bakery') + 0.05, -16)
for k in range(6): place('pops/bubble-wrap-pop', W('bakery', 'dreißig') + k * 0.12, -20, pan=-0.3 + k * 0.12)
place(M + 'cash-register-beep', W('bakery', 'Euro') - 0.05, -13); coin(W('bakery', 'Euro') + 0.15, -16)
# the mustard: the bite (pop), record scratch, a surprised wah, the class laughs
place('pops/suction-cup-release', W('senf', 'Senf') - 0.12, -15); place(C + 'record-scratch-short', W('senf', 'Senf') - 0.04, -13)
place(H + 'surprised-wah-exclamation', W('senf', 'erwischt') - 0.05, -13, dur=0.9); place(L + 'small-audience-applause', W('senf', 'erzählt'), -20, dur=1.5, fade_out=0.4)
place('meta:VOXLaff_Female01Laugh_OS_01', W('senf', 'wochenlang'), -18, dur=1.2, fade_out=0.3)
# 11: sledging — paper flies, the sled (whoosh + snow steps), wind; the exam: clock ticking, a gulp-like sigh, thunder
place('typing-paper/paper-tear', W('sled', 'Hausaufgaben') - 0.1, -16); place('typing-paper/map-paper-rustle', W('sled', 'Hausaufgaben') + 0.1, -18, dur=0.8)
place(WH + 'mega-swoosh-reverse', W('sled', 'Schlittenfahren') - 0.1, -14, dur=1.0); place(NW + 'strong-wind', W('sled', 'Schlittenfahren'), -21, dur=1.6, fade_out=0.4); place(L + 'teens-cheering-yeah', W('sled', 'Schlittenfahren') + 0.4, -21, dur=1.0)
for k in range(10): place('ui-clicks/ui-scroll-tick', B('exam') + 0.1 + k * 0.28, -20)
place(H + 'nose-sigh', W('exam', 'Mathearbeit') - 0.05, -15); place(NW + 'distant-thunder-rumble', W('exam', 'Mathearbeit') + 0.2, -21, dur=1.6, fade_out=0.4)
# 18: the café (walla), 300 € (glass-like shatter → record scratch + thud), the calendar (page + marker), the flight (plane whoosh, cheer)
place(L + 'busy-room-walla', B('price'), -27, dur=END('price') - B('price'), fade_in=0.2, fade_out=0.3)
place(C + 'record-scratch-short', W('price', 'dreihundert') - 0.05, -12); place(H + 'surprised-wah-exclamation', W('price', 'Euro') - 0.05, -16, dur=0.8)
place('impacts-hits/soft-thud-impact', B('weekAfter') + 0.05, -12); place('typing-paper/book-page-flip', B('weekAfter') + 0.4, -17); place(N + 'idea-ding', W('weekAfter', 'Woche') - 0.05, -14)
place(WH + 'slow-motion-whoosh' if False else WH + 'metal-tube-whoosh-deep', B('fly') + 0.1, -15, dur=1.8, fade_out=0.5)
place(M + 'cash-register-scan-beep', W('fly', 'neunundvierzig') - 0.05, -13); place(L + 'teens-cheering-yeah', W('fly', 'neunundvierzig') + 0.15, -16, dur=1.3, fade_out=0.3)
# why so short: the calendar squashes (boing-ish twang); Rome (bell), the leftover days drop (pops), rare (ticks + ding), the 29th (chimes + applause)
for k in range(6): place('pops/pluck-pop', B('short') + 0.05 + k * 0.07, -18, pan=-0.3 + k * 0.12)
place(C + 'cartoon-spring-twang-long', W('short', 'kurz') - 0.05, -15, dur=0.9)
place('horror-suspense/church-bell-ringing', B('roman') + 0.05, -24, dur=1.6, fade_out=0.5); place(NW + 'strong-wind', W('roman', 'Winter') - 0.05, -21, dur=1.2, fade_out=0.4)
for k in range(9): place('pops/drop-pop', W('leftover', 'erfand') + k * 0.18 + 0.25, -18, pan=-0.3 + (k % 3) * 0.3)
place(N + 'success-confirmation', W('leftover', 'übrig') - 0.05, -16)
for k in range(12): place('ui-clicks/ui-scroll-tick', B('rare') + 0.15 + k * 0.09, -22)
place(N + 'idea-ding', W('rare', 'wenigsten') - 0.05, -14); place(L + 'toddler-giggle', W('rare', 'Babys'), -22, dur=1.0)
place('meta:UIMisc_BelltreeUp_OS_01', W('lucky29', '29') - 0.1, -13); place(L + 'big-crowd-applause', W('lucky29', 'Chance'), -21, dur=2.0, fade_out=0.5); place(N + 'magic-chime-sparkle', W('lucky29', 'eins'), -16, dur=1.0)
# 24: salary — envelopes slide (swish ×3), the laptop ping; 28 days (twang); per day (register + coin rain + victory)
for k in range(3): place('meta:WHSH_WhooshSmall_OS_0' + ('1' if k % 2 else '2'), B('salary') + 0.1 + k * 0.22, -17, pan=0.3)
place(N + 'notification-ping-2', W('salary', 'gleich') - 0.05, -14)
place(C + 'record-scratch-short', W('days28', 'achtundzwanzig') - 0.05, -15)
for k in range(10): place('money-coins/coin-drop-clink', B('perDay') + 0.2 + k * 0.08, -21, pan=(-0.4, 0.4)[k % 2])
place(M + 'cash-register-beep', W('perDay', 'pro') - 0.05, -13); place(M + 'coins-falling', W('perDay', 'mehr') - 0.05, -13, dur=2.0, fade_out=0.5); place('meta:MUSCStngr_VictoryMallet_OS_01', W('perDay', 'mehr'), -15, dur=1.2)
# the finale: the carnival street (crowd), a match for the candle, a party horn, confetti cheer
place(L + 'outdoor-show-applause', B('finale'), -24, dur=END('finale') - B('finale'), fade_in=0.2, fade_out=0.4); place(NW + 'match-strike', B('finale') + 0.1, -16)
place(C + 'party-horn-blower', W('finale', 'mehr') - 0.05, -15); place(L + 'teens-cheering-yeah', W('finale', 'mehr') + 0.1, -17, dur=1.3, fade_out=0.3)
t = B('question')
for k in range(12): place('ui-clicks/ui-select' if k % 2 else 'ui-clicks/ui-click-soft', t + 0.05 + k * 0.06, -20, pan=-0.3 + (k % 3) * 0.3)
place(N + 'notification-ping-2', t + 0.9, -14)

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
tr = TRANS[:int(DUR * SR)]; tp = np.abs(tr).max()
if tp > 0.98: tr = tr * 0.98 / tp
sf.write('renders/stem-trans.wav', tr.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
