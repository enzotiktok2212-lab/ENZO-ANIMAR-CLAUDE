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
# 1 the hook: the zoom whoosh, the newborn's cry, mom rocking, the title pops
place(WH + 'metal-tube-whoosh-bright', 0.0, -13, dur=0.5, fade_in=0.002, fade_out=0.15, buf=TRANS)
place(H + 'baby-crying', 0.03, -5, start=1.80, dur=2.2, fade_out=0.35)
for k in range(4): place('meta:CLOTHMvmt_ClothingMovement_OS_0' + ('1' if k % 2 else '3'), 0.25 + k * 0.6, -24, dur=0.5, fade_out=0.2, pan=(-0.3 if k % 2 else 0.3))
place('pops/pluck-pop', 0.05, -16); place('pops/mouth-pop', W('hook', 'September') - 0.03, -15); place(N + 'magic-chime-sparkle', W('hook', 'geboren'), -19, dur=1.0)
# punch-ins on the key word: a short whoosh-hit
for sc, w, k in [('born9', '9', 0), ('dadRush', 'Weihnachtspulli', 0), ('dadLift', 'Weihnachtsgeschenk', 0), ('momBlush', 'knallrot', 0), ('poolClosed', 'zugemacht', 0), ('threeParties', 'Samstag', 0), ('pony', 'Pony', 0),
                 ('statistic', 'Statistik', 0), ('babiesDE', 'zweitausenddreihundert', 0), ('xmasStore', 'Lebkuchen', 0), ('lebkuchenCake', 'Lebkuchenherz', 0), ('virgo', 'Jungfrau', 0), ('classLaugh', 'kaputt', 0),
                 ('xmasNight', 'Pulli', 0), ('ohNo', 'nein', 0), ('lebkuchenName', 'Namen', 0), ('parcelArrive', 'Paket', 0), ('parcelOpen', 'Weihnachtspulli', 0), ('goodNews', 'Vorteil', 0), ('gymnasium', 'Gymnasium', 0),
                 ('cal9b', '9', 0), ('sweaterOn', 'Weihnachtspulli', 0), ('liftDaughter', 'Weihnachtsgeschenk', 0), ('wifeBlush', 'knallrot', 0)]:
    try: place(WH + rng.choice(['air-whoosh', 'whip-whoosh-snap', 'quick-swipe-transition']), W(sc, w, k) + 0.04, -14, dur=0.6, fade_out=0.15, peak_at=True, buf=TRANS)
    except KeyError: pass
# 2 the promise: the box shakes, the 16 lands
for k in range(3): place('impacts-hits/wood-knock-hit', B('promise') + 0.25 + k * 0.3, -19 - k, pan=(-0.2, 0.2)[k % 2])
place(C + 'record-scratch-short', W('promise', 'sechzehn') - 0.05, -17)
# 3 born on the 9th: a soft chime + baby giggle
place(N + 'success-chime', W('born9', '9') - 0.05, -16); place(C + 'baby-giggle', W('born9', 'Welt') + 0.1, -18, dur=1.0)
# 4 Papa runs in: running steps, a door, the sweater (jingle)
place('meta:FEETHmn_ShoeWoodRun_OS_01', W('dadRush', 'stürmt') - 0.1, -14, dur=1.0, fade_out=0.3); place('meta:DOORWood_FrontDoorOpen_OS_01', W('dadRush', 'stürmt') - 0.2, -16, dur=1.0)
place(N + 'wind-chime-sparkle', W('dadRush', 'Weihnachtspulli'), -15, dur=1.2)
# 5 the lift: horn + cheer + giggle
place(C + 'party-horn-blower', W('dadLift', 'Unser') - 0.05, -15); place(L + 'small-audience-applause', W('dadLift', 'Weihnachtsgeschenk'), -21, dur=1.6, fade_out=0.5); place(C + 'baby-giggle', W('dadLift', 'hebt') + 0.2, -18, dur=1.0)
# 6-7 Mama blushes (squeaky), the question (crickets)
place(C + 'squeaky-toy-squeeze', W('momBlush', 'knallrot'), -16); place(H + 'surprised-wah-exclamation', W('momBlush', 'Mama') + 0.1, -21, dur=0.8)
place(C + 'crickets-awkward-silence', B('whyLater') + 0.05, -20, dur=END('whyLater') - B('whyLater'), fade_out=0.3)
# age cards: a pop + a different little sound each
ages = [b['t'] for b in BEATS if b['sc'] == 'ageCard']
for k, a in enumerate(ages): place('pops/pluck-pop', a + 0.06, -13, pan=(-0.3, 0.3)[k % 2])
for a, nm in zip(ages, [N + 'small-hand-bell', C + 'record-scratch-short', N + 'notification-ping-2', N + 'idea-ding', 'impacts-hits/soft-thud-impact', C + 'stadium-air-horn-blast', H + 'nose-sigh', N + 'wind-chime-sparkle']): place(nm, a + 0.12, -17, dur=1.0, fade_out=0.3)
# 5: Freibad — splash of hope, the padlock clanks, then wind and rain (summer over)
place(C + 'big-water-splash', B('ageCard', 0) + 0.5, -19, dur=1.0)
place('meta:PLASImpt_PlasticObjOnMetalDrop_OS_01', W('poolClosed', 'zugemacht') - 0.05, -13); place('impacts-hits/wood-knock-hit', W('poolClosed', 'gestern'), -17)
place(NW + 'strong-wind', B('summerOver'), -22, dur=END('summerOver') - B('summerOver'), fade_in=0.2, fade_out=0.4); place(NW + 'heavy-summer-rain', B('summerOver') + 0.2, -26, dur=END('summerOver') - B('summerOver'), fade_in=0.3, fade_out=0.4)
# 7: three birthdays (party horns), Saturday (record scratch), alone (crickets), the pony (whinny → toy + cheer)
for k in range(3): place(C + 'party-horn-short', B('weekCal') + 0.1 + k * 0.35, -20, pan=-0.4 + k * 0.4)
place('typing-paper/page-turn', W('weekCal', 'Woche') - 0.1, -17)
for k in range(3): place('pops/drop-pop', B('threeParties') + 0.05 + k * 0.25, -16, pan=-0.4 + k * 0.4)
place(C + 'record-scratch-short', W('threeParties', 'Samstag') - 0.05, -14)
place(C + 'crickets-awkward-silence', B('aloneParty') + 0.1, -18, dur=END('aloneParty') - B('aloneParty'), fade_out=0.3); place(C + 'cartoon-tiptoe-woodblock', W('aloneParty', 'wohin'), -20, dur=0.8)
place(C + 'cartoon-spring-twang-long', W('pony', 'Pony') - 0.15, -16, dur=1.0); place(L + 'teens-cheering-yeah', W('pony', 'Pony') + 0.1, -16, dur=1.5, fade_out=0.4); place(C + 'party-rattle-noisemaker', W('pony', 'Pony') + 0.3, -22, dur=1.2, fade_out=0.4)
# the facts: bars grow (ticks), Statistik (ding), babies (giggles), 2.300 (register), every day (bell)
for k in range(8): place('ui-clicks/ui-scroll-tick', B('statistic') + 0.25 + k * 0.1, -22)
place(N + 'idea-ding', W('statistic', 'Statistik') - 0.05, -14)
place(L + 'baby-amused-giggle', B('babiesDE') + 0.2, -21, dur=1.4, fade_out=0.4); place(L + 'toddler-giggle', W('babiesDE', 'Babys'), -22, dur=1.0)
place(M + 'cash-register-scan-beep', W('babiesDE', 'zweitausenddreihundert') - 0.05, -15); place(N + 'counter-bell-ding', W('babiesDE', 'Jeden') - 0.05, -15)
# 9: the shop door, Lebkuchen (surprised wah + sleigh-like chime), the heart drops on the cake (boing)
place(N + 'shop-door-chime', B('xmasStore') + 0.05, -16); place(L + 'busy-room-walla', B('xmasStore') + 0.1, -28, dur=END('xmasStore') - B('xmasStore'), fade_in=0.3, fade_out=0.4)
place(H + 'surprised-wah-exclamation', W('xmasStore', 'Lebkuchen') - 0.05, -14, dur=0.9); place(N + 'magic-chime-sparkle', W('xmasStore', 'Spekulatius'), -18, dur=1.0)
place(C + 'cartoon-spring-twang-long', W('lebkuchenCake', 'Lebkuchenherz') - 0.45, -16, dur=1.0); place(H + 'nose-sigh', W('lebkuchenCake', 'Lebkuchenherz') + 0.5, -15)
# 12: the Virgo neon (buzz → sparkle), the class laughs
place('meta:UIMisc_BelltreeUp_OS_01', B('virgo') + 0.05, -15); place('meta:VOXLaff_Female01Laugh_OS_01', B('classLaugh') + 0.2, -16, dur=1.5, fade_out=0.4)
place(L + 'small-audience-applause', W('classLaugh', 'lacht') - 0.1, -22, dur=1.3, fade_out=0.4); place(L + 'teens-cheering-yeah', W('classLaugh', 'kaputt'), -20, dur=1.0)
# 16: pages flip back, December (fireplace + bell), oh no (record scratch + gulp)
for k in range(9): place('typing-paper/page-turn', B('countBack') + 0.1 + k * 0.19, -21 - (k % 2), dur=0.25, pan=-0.2 + (k % 3) * 0.2)
place(NW + 'fireplace-crackling', B('xmasNight'), -22, dur=END('xmasNight') - B('xmasNight'), fade_in=0.2, fade_out=0.3); place(N + 'small-hand-bell', W('xmasNight', 'Weihnachten') - 0.05, -18, dur=1.0)
place(C + 'record-scratch-short', B('ohNo') + 0.02, -12); place(H + 'surprised-wah-exclamation', W('ohNo', 'nein'), -16, dur=0.8)
# 18: the Wiesn — a cheering crowd, a brass-like horn, clinking glasses; the heart with your name (sparkle + aww)
place(L + 'big-crowd-applause', B('oktoberfest'), -22, dur=END('oktoberfest') - B('oktoberfest'), fade_in=0.2, fade_out=0.4); place('doors-household/glass-clink-cheers', W('oktoberfest', 'Oktoberfest'), -14)
place(L + 'teens-cheering-yeah', W('oktoberfest', 'Oktoberfest') + 0.15, -17, dur=1.2, fade_out=0.3)
place(N + 'magic-chime-sparkle', W('lebkuchenName', 'Namen') - 0.05, -14, dur=1.0); place(C + 'kiss-smooch', W('lebkuchenName', 'Namen') + 0.5, -20)
# 20: the doorbell, the parcel thud, box open (cardboard/paper), the note (paper), the hug (aww + chime)
place(N + 'doorbell-ding-dong', B('parcelArrive') + 0.1, -13); place('impacts-hits/soft-thud-impact', W('parcelArrive', 'Paket') + 0.1, -13)
place('typing-paper/paper-tear', B('parcelOpen') + 0.05, -15); place(N + 'wind-chime-sparkle', W('parcelOpen', 'Weihnachtspulli') - 0.1, -16, dur=1.0); place('typing-paper/map-paper-rustle', W('parcelOpen', 'Zettel') - 0.1, -17, dur=0.8)
place('meta:OBJBook_BookOpen_OS_01', B('note') + 0.02, -17)
place(N + 'success-chime', W('loveSept', 'liebst') - 0.05, -15)
# the advantage: victory, the date, the crown, the recommendation (stamp + applause)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('goodNews', 'Vorteil') - 0.05, -14, dur=1.2)
place('typing-paper/book-page-flip', B('stichtag') + 0.1, -17); place(N + 'confirmation-ding', W('stichtag', 'Juni') - 0.05, -15)
place('meta:UIMisc_BelltreeUp_OS_01', W('oldest', 'Ältesten') - 0.1, -15)
place('impacts-hits/wood-knock-hit', W('gymnasium', 'Empfehlung') - 0.1, -14); place(L + 'small-audience-applause', W('gymnasium', 'Gymnasium'), -18, dur=1.4, fade_out=0.4)
# 30: the calendar 9 again, the sweater (jingle), the lift (horn + cheer + giggle), the wife blushes, the question (clicks + ping)
place(N + 'success-chime', W('cal9b', '9') - 0.05, -15); place(N + 'wind-chime-sparkle', W('sweaterOn', 'Weihnachtspulli') - 0.1, -14, dur=1.2)
place(C + 'party-horn-blower', W('liftDaughter', 'Unser') - 0.05, -15); place(L + 'outdoor-show-applause', W('liftDaughter', 'Weihnachtsgeschenk'), -20, dur=1.8, fade_out=0.5); place(C + 'baby-giggle', W('liftDaughter', 'hebst') + 0.2, -18, dur=1.0)
place(C + 'squeaky-toy-squeeze', W('wifeBlush', 'knallrot'), -15); place('meta:VOXLaff_Female01Laugh_OS_01', W('wifeBlush', 'knallrot') + 0.4, -18, dur=1.2, fade_out=0.3)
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
