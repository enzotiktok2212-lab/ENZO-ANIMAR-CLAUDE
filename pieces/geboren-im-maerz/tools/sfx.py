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
A = 'animals/'
birds = lambda t, db=-22, d=1.6, pan=0.0: place(A + rng.choice(['songbird-chirp', 'blackbird-song']), t, db + rng.uniform(-1.5, 0.5), dur=d, fade_in=0.05, fade_out=0.3, pan=pan)
# 1 the hook: sunrise, the newborn's cry, a crocus shoots up (spring twang + sparkle), the title pops
place(WH + 'metal-tube-whoosh-bright', 0.0, -13, dur=0.5, fade_in=0.002, fade_out=0.15, buf=TRANS)
place(H + 'baby-crying', 0.05, -5, start=1.80, dur=2.2, fade_out=0.35)
place(C + 'cartoon-spring-twang-long', W('hook', 'März') - 0.1, -17, dur=0.8, fade_out=0.3); place(N + 'magic-chime-sparkle', W('hook', 'März'), -17, dur=1.0)
place('pops/mouth-pop', W('hook', 'gar') - 0.03, -15); birds(0.4, -26, 1.8, 0.4)
# punch-ins on the key word: a short whoosh-hit
for sc, w in [('born', '21'), ('crocus', 'lila'), ('costume', 'Blume'), ('garden', 'blüht'), ('pyramid', 'Schlange'), ('duNicht', 'nicht'), ('longer', 'länger')]:
    try: place(WH + rng.choice(['air-whoosh', 'whip-whoosh-snap', 'quick-swipe-transition']), W(sc, w) + 0.04, -14, dur=0.6, fade_out=0.15, peak_at=True, buf=TRANS)
    except KeyError: pass
# 2 born on the 21st: a calendar flap, Papa's running steps and the door, the baby giggles
place('typing-paper/page-turn', W('born', '21') - 0.15, -14); place('meta:DOORWood_FrontDoorOpen_OS_01', W('born', 'Welt') - 0.45, -19, dur=0.8)
place('meta:FEETHmn_ShoeWoodRun_OS_01', W('born', 'Welt') - 0.35, -16, dur=0.9, fade_out=0.3); place(C + 'baby-giggle', W('born', 'Welt') + 0.1, -18, dur=1.0)
# 3 boring: rain on the window, a big yawn, a snore
bed(NW + 'rain-on-puddles', B('boring'), END('boring'), -26); place(H + 'big-yawn', W('boring', 'langweilig') - 0.25, -16, dur=1.4, fade_out=0.4); place(C + 'cartoon-snore', W('boring', 'langweilig') + 0.6, -22, dur=0.8)
# 4 no holidays / no party (two stamps), the grey cloud rumbles, the sneeze
place('impacts-hits/wood-knock-hit', W('noFun', 'Ferien') - 0.05, -12, pan=-0.3); place('impacts-hits/wood-knock-hit', W('noFun', 'Fest') - 0.05, -12, pan=0.0)
place(NW + 'distant-thunder-rumble', W('noFun', 'grau') - 0.05, -22, dur=1.2, fade_out=0.4); place(C + 'sneeze-achoo', W('noFun', 'Pollen') + 0.2, -10, peak_at=False)
# 5 the crocus meadow: birds everywhere, bees, a sparkle as it turns purple
bed(NW + 'forest-birds-ambience', B('crocus'), END('crocus'), -24); place(A + 'bee-buzzing', B('crocus') + 0.3, -27, dur=2.5, fade_in=0.3, fade_out=0.5, pan=0.3)
place(N + 'wind-chime-sparkle', W('crocus', 'färben') - 0.05, -15, dur=1.4); place(N + 'magic-chime-sparkle', W('crocus', 'lila') - 0.05, -16, dur=1.0)
# 6 only for you: a soft belltree, a kiss
place('meta:UIMisc_BelltreeUp_OS_01', B('forYou') + 0.02, -15); place(C + 'kiss-smooch', B('forYou') + 0.35, -19)
# age cards: the flower badge pops (pluck + knock), a different little sound each
ages = [b['t'] for b in BEATS if b['sc'] == 'ageCard']
for k, a in enumerate(ages): place('impacts-hits/wood-knock-hit', a + 0.08, -13, pan=(-0.3, 0.3)[k % 2]); place('pops/pluck-pop', a + 0.02, -15)
place(L + 'kids-screaming-playing', ages[0] + 0.1, -24, dur=2.4, fade_out=0.5)
place(N + 'counter-bell-ding', W('ageCard', 'Osterferien', 1) - 0.05, -14)
place('meta:DOORWood_FrontDoorOpen_OS_01', ages[2] + 0.2, -19, dur=0.8); birds(ages[2] + 0.6, -24, 1.6, 0.4)
place('vehicles-horns/propeller-plane-pass', ages[3], -20, dur=END('ageCard', 3) - ages[3], fade_in=0.2, fade_out=0.4)
bed(NW + 'rain-on-umbrella', ages[4], END('ageCard', 4), -25); place(H + 'nose-sigh', W('ageCard', 'jammern', 4), -15)
# Kita: applause for the flower, the birthday song with party horns
place(C + 'squeaky-toy-squeeze', W('costume', 'Blume') - 0.05, -18); place(L + 'small-audience-applause', W('costume', 'Blume') + 0.1, -18, dur=1.2, fade_out=0.3)
place(C + 'party-horn-blower', W('sing', 'Geburtstag') - 0.05, -15); place(C + 'kids-laughing', B('sing') + 0.05, -21, dur=1.6, fade_out=0.4)
# 11 the egg hunt: kids running, pops as eggs are found, cheers
place(L + 'kids-screaming-playing', B('party'), -24, dur=END('party') - B('party'), fade_in=0.2, fade_out=0.4)
for k in range(6): place('pops/' + ['drop-pop', 'pluck-pop', 'bubble-wrap-pop'][k % 3], B('party') + 0.5 + k * 0.4, -17, pan=-0.4 + (k % 3) * 0.4)
place(L + 'teens-cheering-yeah', W('party', 'kommen'), -20, dur=1.2, fade_out=0.3)
# 15 the garden: birds come back (wing flaps + song), everything blooms (chimes)
bed(NW + 'forest-birds-ambience', B('garden'), END('garden'), -26)
place(WH + 'wings-flap-whoosh', W('garden', 'Vögel') - 0.2, -15); birds(W('garden', 'Vögel'), -16, 1.8, -0.3)
place(N + 'success-chime', W('garden', 'blüht') - 0.05, -15); place(N + 'wind-chime-sparkle', W('garden', 'Sonne') - 0.05, -19, dur=1.0)
# 18 the pyramid: the crowd murmurs, a deep swell as the serpent crawls, the crowd gasps and cheers
place(L + 'crowd-chatter-walla', B('pyramid'), -25, dur=END('pyramid') - B('pyramid'), fade_in=0.3, fade_out=0.5)
place(WH + 'metal-tube-whoosh-deep', W('pyramid', 'Schlange') - 0.1, -16, dur=1.4, fade_out=0.5); place(N + 'magic-chime-sparkle', W('pyramid', 'hinunter'), -15, dur=1.2)
place(H + 'surprised-wah-exclamation', W('pyramid', 'tausende') - 0.05, -18); place(L + 'big-crowd-applause', W('pyramid', 'tausende') + 0.3, -20, dur=1.6, fade_out=0.5)
# the fact: the clock ticks, the scale wobbles and settles
for k in range(10): place('ui-clicks/ui-scroll-tick', B('equinox') + 0.15 + k * 0.3, -22)
place(N + 'idea-ding', W('equinox', 'gleich') - 0.05, -14)
place(C + 'cartoon-tiptoe-woodblock', B('balance') + 0.05, -19, dur=1.0); place('meta:UIMisc_BelltreeUp_OS_01', W('balance', 'Nacht') - 0.1, -15)
# 25: Du nicht! — sunglasses snap on, a victory stinger; the sun rises (sparkle), the day bar grows
place(C + 'record-scratch-short', B('duNicht') - 0.02, -16); place('meta:MUSCStngr_VictoryMallet_OS_01', W('duNicht', 'nicht'), -14, dur=1.2)
place(N + 'wind-chime-sparkle', B('longer') + 0.2, -18, dur=1.4); place(N + 'success-confirmation', W('longer', 'länger') - 0.05, -15); birds(B('longer') + 0.5, -24, 1.6, 0.3)
# the finale: birds and the park, petals (sparkle), the party horn and cheers
bed(NW + 'forest-birds-ambience', B('finale'), END('finale'), -24); place(N + 'magic-chime-sparkle', W('finale', 'aufblüht') - 0.05, -15, dur=1.0)
place(C + 'party-horn-blower', W('finale', 'Geburtstag') - 0.05, -15); place(L + 'teens-cheering-yeah', W('finale', 'Geburtstag') + 0.1, -17, dur=1.3, fade_out=0.3)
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
