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
# 1 the hook: the newborn's cry in the May morning, birds outside, the title pops
place(WH + 'metal-tube-whoosh-bright', 0.0, -13, dur=0.5, fade_in=0.002, fade_out=0.15, buf=TRANS)
place(H + 'baby-crying', 0.05, -5, start=1.80, dur=2.6, fade_out=0.35)
land = W('hook', 'Mai') - 0.12
for k in range(4): place('typing-paper/page-turn' if k % 2 else 'typing-paper/book-page-flip', 0.05 + k * (land - 0.05) / 4, -15, dur=0.35, fade_out=0.1, pan=(-0.3, 0.3)[k % 2])
place('impacts-hits/wood-knock-hit', land, -10); place(N + 'magic-chime-sparkle', land + 0.05, -17, dur=1.0)
place(WH + 'wings-flap-whoosh', B('stork') - 0.05, -12, dur=0.7, fade_out=0.2); place(WH + 'air-swipe-whoosh', B('stork'), -15, dur=0.6, buf=TRANS)
place('pops/mouth-pop', B('drop') + 0.5, -13); place(C + 'baby-giggle', B('drop') + 0.6, -16, dur=1.0); place('cartoon-funny/crowd-cheer-yeah', B('drop') + 0.55, -22, dur=1.0, fade_out=0.3); birds(B('drop'), -24, 1.6, 0.4)
# punch-ins on the key word: a short whoosh-hit
for sc, w in [('born', '15'), ('spring', 'Frühling'), ('dickkopf', 'Dickkopf'), ('quatsch', 'Quatsch'), ('stur', 'Sturköpfe'), ('ownDay', 'großen'), ('strand', 'Hälfte'), ('grad', 'dreiundzwanzig'), ('lucky', 'Glücklichsten'), ('finale', 'beste')]:
    try: place(WH + rng.choice(['air-swipe-whoosh', 'whip-whoosh-snap', 'quick-swipe-transition']), W(sc, w) + 0.04, -14, dur=0.6, fade_out=0.15, peak_at=True, buf=TRANS)
    except KeyError: pass
# 2 born on the 15th: the calendar flaps in, Papa's running steps and the door, the baby giggles
place('typing-paper/page-turn', W('born', '15') - 0.15, -14); place(L + 'toddler-tickle-laugh', B('born') + 0.2, -19, dur=1.2, fade_out=0.3); place(C + 'baby-giggle', W('born', 'Welt') + 0.1, -18, dur=1.0)
# 3 the most beautiful spring: birds, a bee, a sparkle
bed(NW + 'forest-birds-ambience', B('spring'), END('spring'), -22); place('meta:FEETHmn_ShoeWoodRun_OS_01', B('spring') + 0.05, -18, dur=1.6, fade_out=0.3); place(WH + 'soft-sheet-whoosh', B('spring') + 0.4, -18, dur=0.8)
place(N + 'wind-chime-sparkle', W('spring', 'Frühling') - 0.05, -15, dur=1.3)
# 4/5 the corridor (steps), the aunt's whisper
place('meta:FEETHmn_ShoeWoodRun_OS_01', B('leave') + 0.1, -22, dur=1.6, fade_out=0.4); place('human-reactions/shush-quiet-please', W('whisper', 'Tante') + 0.1, -16, dur=1.2, fade_out=0.3)
# 6 Dickkopf: a bull snorts (moo), a stamp
place('animals/cow-moo', W('dickkopf', 'Dickkopf') - 0.05, -17, dur=1.1, fade_out=0.3); place('typing-paper/office-stapler', W('dickkopf', 'immer') - 0.05, -13)
# 7/8 half of Germany splits; the pub, the table bang
place('typing-paper/paper-rip-long' if os.path.exists('sfx/typing-paper--paper-rip-long.flac') else 'typing-paper/page-turn', W('halb', 'Deutschland') - 0.05, -15)
place(L + 'crowd-chatter-walla', B('quatsch'), -27, dur=END('quatsch') - B('quatsch'), fade_in=0.2, fade_out=0.3); place('impacts-hits/door-slam', W('quatsch', 'Quatsch') - 0.02, -12); place('doors-household/glass-clink-cheers', W('quatsch', 'Quatsch') + 0.12, -18)
# 9 the astrologer: magic shimmer
place('meta:UIMisc_BelltreeUp_OS_01', B('astro') + 0.05, -15); place(N + 'magic-chime-sparkle', W('astro', 'schwört') - 0.05, -15, dur=1.2)
# 10/11 the stubborn head (a huff, the bull steam), loyalty (rain, a kiss)
place(H + 'nose-sigh', W('stur', 'Sturköpfe') - 0.05, -13); bed(NW + 'rain-on-umbrella', B('treu'), END('treu'), -24); place(C + 'kiss-smooch', W('treu', 'treuesten') + 0.1, -18)
# age cards: the sun badge pops, a different sound each
ages = [b['t'] for b in BEATS if b['sc'] == 'ageCard']
for k, a in enumerate(ages): place('impacts-hits/wood-knock-hit', a + 0.08, -13, pan=(-0.3, 0.3)[k % 2]); place('pops/pluck-pop', a + 0.02, -15)
place('vehicles-horns/bicycle-brake-squeal', ages[0] + 0.5, -20, dur=0.8); place(N + 'counter-bell-ding', W('ageCard', 'Kalender', 0) - 0.05, -15)
place('nature-weather/small-waves-on-beach', ages[1], -24, dur=END('ageCard', 1) - ages[1], fade_in=0.3, fade_out=0.4)
place(N + 'message-received-tone', ages[2] + 0.4, -16); birds(ages[3] + 0.3, -22, 1.8, 0.3)
# 8: the calendar cross, the brunch chatter, the sad candle, the slide whoosh and the cheer
place(C + 'record-scratch-short', W('muttertag', 'vorbei') - 0.1, -15)
place(L + 'crowd-chatter-walla', B('brunch'), -21, dur=END('brunch') - B('brunch'), fade_in=0.2, fade_out=0.4); place(H + 'nose-sigh', W('brunch', 'teilen'), -16)
place(WH + 'rope-slide-swish', B('slide') + 0.3, -12, dur=1.4, fade_out=0.3); place(L + 'kids-screaming-playing', W('slide', 'vorbei') - 0.2, -22, dur=1.2, fade_out=0.3)
place(C + 'party-horn-blower', W('ownDay', 'großen') - 0.05, -14); place(L + 'teens-cheering-yeah', W('ownDay', 'großen') + 0.1, -18, dur=1.3, fade_out=0.3); birds(B('ownDay') + 0.2, -25, 1.6, -0.3)
# 28: the seaside, the prices (cash register + coins), the stamp of 178, the beach, the jam (horns)
bed('nature-weather/small-waves-on-beach', B('pfingsten'), END('pfingsten'), -24); place(N + 'success-chime', W('pfingsten', 'verdoppelt') - 0.05, -16)
place(M + 'cash-register-beep', W('fewo', 'neunundachtzig') - 0.05, -12); coin(W('fewo', 'neunundachtzig') + 0.2, -15)
place('impacts-hits/door-slam', W('juli', 'hundertachtundsiebzig') - 0.05, -13); place(N + 'error-buzz', W('juli', 'hundertachtundsiebzig') + 0.1, -20, dur=0.6)
bed('nature-weather/ocean-waves', B('strand'), END('strand'), -21); place(N + 'wind-chime-sparkle', W('strand', 'Hälfte') - 0.05, -16, dur=1.0)
bed('nature-weather/fireplace-crackling', B('sommerkids'), END('stau'), -34)
place('vehicles-horns/car-horn-honk', B('sommerkids') + 0.3, -20, pan=-0.4); place('vehicles-horns/car-horn-honks-triple', W('stau', 'Stau') - 0.1, -18, pan=0.4); place('vehicles-horns/bus-horn-honks', B('stau') + 0.2, -23, pan=-0.2)
place('horror-suspense/clock-ticking-tension', W('stau', 'vier') - 0.1, -22, dur=1.6, fade_out=0.3)
# 36: phone pings, NEIN buzzes, the garden: grill crackle, friends arrive, cheers
place(N + 'notification-ping-3', B('poll') + 0.1, -15); place(N + 'error-buzz', W('nein', 'nein') - 0.05, -18, dur=0.5)
for k in range(4): place(N + 'notification-ping-2', W('nein', 'nein') + 0.15 + k * 0.22, -24, pan=-0.4 + k * 0.25)
birds(B('grad') + 0.2, -22, 1.8, 0.3); place(N + 'success-confirmation', W('grad', 'dreiundzwanzig') - 0.05, -15)
bed('nature-weather/fireplace-crackling', B('grill'), END('grill'), -20); place('pops/juice-bottle-open-hiss' if os.path.exists('sfx/pops--juice-bottle-open-hiss.flac') else 'pops/suction-cup-release', W('grill', 'Grill') - 0.05, -16)
place('notifications-alerts/doorbell-ding-dong' if os.path.exists('sfx/notifications-alerts--doorbell-ding-dong.flac') else N + 'counter-bell-ding', B('friends') + 0.1, -16); place('cartoon-funny/crowd-cheer-yeah', W('friends', 'auftauchen') - 0.05, -17, dur=1.4, fade_out=0.3); place(L + 'toddler-tickle-laugh', B('friends') + 0.8, -24, dur=1.0)
# the survey (ticks as people appear), the medal, the angry comments
for k in range(10): place('ui-clicks/ui-scroll-tick', B('survey') + 0.15 + k * 0.12, -22, pan=-0.4 + (k % 5) * 0.2)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('lucky', 'Glücklichsten') - 0.05, -14, dur=1.2); place('cartoon-funny/crowd-applause', W('lucky', 'Glücklichsten') + 0.2, -20, dur=1.4, fade_out=0.3)
for k in range(5): place(N + 'message-received-tone', B('comments') + 0.3 + k * 0.45, -20, pan=-0.3 + (k % 3) * 0.3)
place(L + 'protest-crowd-shouting', W('comments', 'ausrasten') - 0.2, -22, dur=1.3, fade_out=0.3)
# 42: three stamps (no shovel / no Dispo / no heat), coins for the Dispo, waves for the heat
for sc, w in [('noSnow', 'Schneeschippen'), ('noDispo', 'Dispo'), ('noHeat', 'fünfunddreißig')]:
    place('typing-paper/office-stapler', W(sc, w) - 0.05, -12); place('pops/drop-pop', W(sc, w) + 0.1, -17)
coin(W('noDispo', 'Dispo') + 0.2, -16); bed('nature-weather/small-waves-on-beach', B('noHeat'), END('noHeat'), -26)
# the finale: birds, a bee, the crown chime
bed(NW + 'forest-birds-ambience', B('finale'), END('finale'), -22); place(A + 'bee-buzzing', B('finale') + 0.4, -28, dur=2.0, fade_in=0.4, fade_out=0.5, pan=0.3)
place(N + 'magic-chime-sparkle', W('finale', 'Kalender') - 0.05, -14, dur=1.2)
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
