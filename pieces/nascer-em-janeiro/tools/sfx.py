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
DUR = 61.5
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
USED = []
def place(name, t, db=-12.0, start=0.0, dur=None, fade_in=0.004, fade_out=0.08, pan=0.0, peak_at=False):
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
    j = min(len(out), i + len(seg)); out[i:j] += seg[:j - i]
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

# ---------------------------------------------------------------- transitions (63 cuts): realistic whooshes, swishes, page turns, shutters…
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
BY_TYPE = {'whipL': ['whip', 'slide'], 'whipR': ['whip', 'slide'], 'slideUp': ['slide', 'whip'], 'slideDown': ['slide', 'thud'], 'zoom': ['zoom', 'whip'],
           'zoomOut': ['zoomOut', 'thud'], 'spin': ['spin', 'whip'], 'flash': ['flash', 'sparkle'], 'glitch': ['glitch', 'flash'], 'iris': ['pop', 'slide'],
           'star': ['sparkle', 'pop'], 'heart': ['sparkle', 'pop'], 'wipe': ['whip', 'slide'], 'bounce': ['boing', 'pop'], 'radial': ['tick', 'page'],
           'flip': ['page', 'tick'], 'drop': ['thud', 'zoomOut'], 'blinds': ['tick', 'page']}
LEVEL = {'whip': -13, 'slide': -14, 'zoom': -14, 'zoomOut': -14, 'spin': -14, 'flash': -12, 'glitch': -17, 'pop': -11, 'sparkle': -15, 'page': -11, 'tick': -11, 'thud': -11, 'boing': -15}
rng = random.Random(29)
last = []
for i, c in enumerate(meta['cuts']):
    cands = [s for fam in BY_TYPE.get(c['type'], ['whip']) for s in POOL[fam]]
    fam_of = {s: f for f, L in POOL.items() for s in L}
    rng.shuffle(cands)
    pick = next((s for s in cands if s not in last), cands[0])
    last.append(pick); last[:] = last[-7:]
    place(pick, c['t'], LEVEL[fam_of[pick]] + rng.uniform(-1.5, 1.0), dur=0.9, fade_out=0.15, pan=rng.uniform(-0.35, 0.35), peak_at=True)

# ---------------------------------------------------------------- scene sounds
H = 'human-reactions/'; N = 'notifications-alerts/'; C = 'cartoon-funny/'; NW = 'nature-weather/'; M = 'money-coins/'; L = 'laughs-applause/'
# 1 the hook: the newborn's cry, in sync with the mouth (the CRY_ENV of src/props-janeiro.js is this exact part)
place(WH + 'air-whoosh', 0.0, -18, dur=0.35)                       # the fast zoom-out at the very start
place(H + 'baby-crying', 0.03, -1, start=1.80, dur=1.72, fade_out=0.3)
place(H + 'baby-crying', 1.75, -12, start=3.35, dur=0.5, fade_out=0.25)
# 2 born
t = B('born'); place('typing-paper/map-paper-rustle', t + 0.1, -16); place(C + 'baby-giggle', t + 0.55, -15, dur=1.0)
place(N + 'magic-chime-sparkle', W('born', '10') - 0.05, -17, dur=1.0)
# 3 the cold outside: a howling wind, snow, chattering teeth
t = B('coldOutside'); place(NW + 'strong-wind', t - 0.1, -11, dur=1.9, fade_in=0.15, fade_out=0.4)
place('horror-suspense/howling-wind-chimney', t + 0.3, -17, dur=1.4, fade_in=0.2, fade_out=0.4)
place(H + 'teeth-chattering-cold', W('coldOutside', 'doer') - 0.05, -12, dur=0.9, fade_out=0.2)
# 4 mom worries: nobody will come (crickets), a sigh
t = B('momWorry'); place(H + 'nose-sigh', t + 0.1, -16)
place(C + 'crickets-awkward-silence', W('momWorry', 'ninguém') - 0.1, -15, dur=2.4, fade_in=0.1, fade_out=0.5)
# 5 the nurse laughs (a real woman's laugh)
place('meta:VOXLaff_Female01Laugh_OS_01', W('nurseLaugh', 'risada') - 0.25, -9, dur=1.5, fade_out=0.3)
# 6 the calm hospital: soft footsteps, the nurse snoozing
t = B('calmHospital'); place('meta:FEETHmn_ShoeWoodWalk_OS_01', t + 0.05, -20, dur=1.2, fade_out=0.3)
place(C + 'cartoon-snore', W('calmHospital', 'calminho') - 0.1, -17, dur=1.6, fade_out=0.3)
# 7 the best room: the door swings open, sparkle, the baby giggles
t = B('bestRoom'); place('meta:DOORWood_FrontDoorOpen_OS_01', t, -9, dur=1.0)
place(N + 'wind-chime-sparkle', t + 0.4, -15, dur=1.5); place(L + 'baby-amused-giggle', t + 1.05, -15, dur=0.9)
# age cards: each its own sound
ages = [b for b in BEATS if b['sc'] == 'ageCard']
place(N + 'small-hand-bell', ages[0]['t'] + 0.05, -14, dur=1.0)                    # 6: the school bell
place(M + 'coins-jingle', ages[1]['t'] + 0.05, -14, dur=0.8)                       # 11: pocket money
place('vehicles-horns/car-horn-short-beep', ages[2]['t'] + 0.12, -16)             # 18: the car
place(NW + 'strong-wind', ages[3]['t'] - 0.1, -15, start=1.0, dur=1.2, fade_in=0.15, fade_out=0.3)   # 25: the cold again
for k, a in enumerate(ages): place('pops/pluck-pop', a['t'] + 0.06, -13, pan=(-0.3, 0.3)[k % 2])
# 6: the biggest one grows, laces, the book
place(C + 'cartoon-spring-twang-long', B('tallest') + 0.3, -18, dur=0.7, fade_out=0.2)
t = B('laces'); place('meta:CLOTHMvmt_ClothingMovement_OS_01', t + 0.1, -12); place('meta:CLOTHMvmt_ClothingMovement_OS_03', t + 0.95, -12, pan=0.3)
place(C + 'cartoon-tiptoe-woodblock', t + 0.5, -20, dur=0.8)
t = B('readsAloud'); place('meta:OBJBook_BookOpen_OS_01', t + 0.05, -8); place('typing-paper/page-turn', t + 1.0, -14)
place(L + 'toddler-giggle', t + 1.35, -18, dur=0.8)
# 11: the tight month (coins falling out), the sale, the double cart, the July brother
t = B('tightMonth'); place(WH + 'wings-flap-whoosh', t + 0.3, -18, dur=0.8); place(NW + 'strong-wind', t, -22, start=2.0, dur=2.5, fade_in=0.3, fade_out=0.5)
place(M + 'coins-falling', W('tightMonth', 'apertado') + 0.05, -9)
place(M + 'coin-drop-clink', W('tightMonth', 'apertado') + 0.6, -14)
t = B('sale'); place(N + 'shop-door-chime', t + 0.05, -12, dur=1.4)
place(M + 'cash-register-beep', W('sale', 'liquidação') - 0.1, -17); place(L + 'small-audience-applause', W('sale', 'liquidação') + 0.2, -20, dur=1.2, fade_out=0.4)
t = B('doubleCart')
for k, s in enumerate(['meta:PLASImpt_PlasticObjDrop_OS_01', 'meta:PLASImpt_PlasticBottleDrop_OS_01', 'meta:PLASImpt_PlasticCupDrop_OS_01', 'meta:PLASImpt_PlasticObjOnMetalDrop_OS_01']):
    place(s, t + 0.2 + k * 0.33, -14, pan=(-0.3, 0.2, -0.1, 0.35)[k])
place(M + 'cash-register-scan-beep', W('doubleCart', 'dobro') - 0.05, -14)
t = B('brotherJuly'); place(C + 'record-scratch-short', W('brotherJuly', 'julho') - 0.05, -16)
place(H + 'surprised-wah-exclamation', W('brotherJuly', 'acreditar') + 0.1, -11)
# 18: the licence, the rides
t = B('license'); place('camera-shutters/dslr-shutter-click', t + 0.12, -13); place(N + 'success-confirmation', W('license', 'carteira') + 0.15, -12)
place(N + 'confirmation-ding', W('license', 'antes') - 0.05, -18)
t = B('rides'); place('vehicles-horns/car-engine-start', t - 0.05, -14, dur=1.6, fade_out=0.4)
place('meta:FEETHmn_ShoeWoodRun_OS_01', t + 0.15, -18, dur=0.8)
place('vehicles-horns/car-horn-short-beep', W('rides', 'carona') + 0.05, -14); place(L + 'teens-cheering-yeah', W('rides', 'pede') - 0.05, -18, dur=1.2, fade_out=0.3)
# the science
t = B('scientists'); place('typing-paper/map-paper-rustle', t + 0.1, -15); place(N + 'idea-ding', W('scientists', 'coisa') - 0.05, -12)
t = B('soccerChart'); place('sports-games/referee-whistle', t + 0.02, -18, dur=0.6); place('sports-games/soccer-ball-kick', t + 0.35, -9)
place(L + 'outdoor-show-applause', t + 0.6, -24, dur=3.0, fade_in=0.4, fade_out=0.8)
for k in range(12): place('ui-clicks/ui-scroll-tick', t + 0.25 + k * 0.075, -20, pan=-0.4 + k * 0.07)
place('pops/pluck-pop', W('soccerChart', 'começo') - 0.05, -14)
t = B('advantage'); place(C + 'crowd-cheer-yeah', t + 0.2, -17, dur=1.3, fade_out=0.4); place('sports-games/ball-bounce', t + 0.7, -17)
# 25: everybody hates January, you don't
t = B('hateJan'); place(NW + 'strong-wind', t - 0.1, -14, start=0.5, dur=1.8, fade_in=0.1, fade_out=0.4)
place('typing-paper/paper-tear', W('hateJan', 'odeia') - 0.02, -12); place(H + 'teeth-chattering-cold', W('hateJan', 'janeiro') + 0.1, -16, start=1.0, dur=0.7)
t = B('youNo'); place('meta:MUSCStngr_VictoryMallet_OS_01', t + 0.02, -16, dur=1.0, fade_out=0.3); place(N + 'success-chime', t + 0.05, -16)
# friends arrive from the snow, the cake lights up the darkest month
t = B('friendsArrive'); place(N + 'doorbell-ding-dong', t - 0.05, -19, dur=1.2, fade_out=0.3)
place('meta:DOORWood_FrontDoorOpen_OS_01', t + 0.3, -11); place(NW + 'strong-wind', t + 0.35, -18, start=3.0, dur=1.5, fade_in=0.1, fade_out=0.4)
place('meta:FEETHmn_ShoeSnowWalk_OS_01', t + 0.7, -13, dur=1.2, fade_out=0.3); place(H + 'teeth-chattering-cold', W('friendsArrive', 'frio') - 0.05, -17, start=2.0, dur=0.6)
t = B('cakeGlow'); place(NW + 'match-strike', t + 0.08, -9); place(NW + 'lighter-flick', t + 0.4, -15)
place(NW + 'fireplace-crackling', t + 0.2, -22, dur=2.6, fade_in=0.4, fade_out=0.6)
place(N + 'wind-chime-sparkle', W('cakeGlow', 'ilumina') - 0.05, -18, dur=1.2)
# the saddest month: the wind outside, a small candle
t = B('saddestMonth'); place('horror-suspense/howling-wind-chimney', t, -19, dur=1.8, fade_in=0.3, fade_out=0.5)
# a reason to smile: friends, a party horn, it's you
t = B('smileReason'); place(L + 'busy-room-walla', t, -23, dur=2.0, fade_in=0.3, fade_out=0.4); place(C + 'party-horn-short', W('smileReason', 'sorrir') - 0.05, -16)
place(C + 'party-rattle-noisemaker', t + 0.3, -22, dur=0.8)
t = B('itsYou'); place(N + 'magic-chime-sparkle', W('itsYou', 'você') - 0.15, -12, dur=1.4)
# the question: the month grid pops in, COMENTA
t = B('question')
for k in range(12): place('ui-clicks/ui-select' if k % 2 else 'ui-clicks/ui-click-soft', t + 0.05 + k * 0.05, -19, pan=-0.3 + (k % 3) * 0.3)
place(N + 'notification-ping-2', t + 1.25, -13)
place(C + 'crowd-applause', t + 1.5, -24, dur=1.6, fade_in=0.2, fade_out=0.6)

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
