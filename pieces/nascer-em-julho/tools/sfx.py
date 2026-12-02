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
DUR = 87.5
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
rng = random.Random(29)
last = []
for i, c in enumerate(meta['cuts']):
    cands = [s for fam in BY_TYPE.get(c['type'], ['whip']) for s in POOL.get(fam, [])] or POOL['whip']
    fam_of = {s: f for f, L in POOL.items() for s in L}
    rng.shuffle(cands)
    pick = next((s for s in cands if s not in last), cands[0])
    last.append(pick); last[:] = last[-7:]
    place(pick, c['t'], LEVEL.get(fam_of[pick], -13) + rng.uniform(-1.5, 1.0), dur=0.9, fade_out=0.15, pan=rng.uniform(-0.35, 0.35), peak_at=True)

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
# rain ambience under every rainy scene (soft: the voice is on top)
for sc, db in [('downpourCU', -24), ('splashNeighbor', -27), ('danceCU', -27), ('busStop', -24), ('rainStops', -30), ('downpour', -24), ('wetParty', -25), ('rainStarts', -25), ('puddles', -27), ('rainOnParty', -24), ('nobodyLeaves', -27), ('danceRain', -27), ('hideRain', -24)]:
    bed(NW + ('rain-on-umbrella' if sc in ('downpour', 'nobodyLeaves') else 'heavy-summer-rain' if sc in ('hideRain', 'rainOnParty', 'wetParty') else 'rain-on-puddles'), B(sc), END(sc), db)
for k in range(5): bed(NW + 'rain-on-puddles', B('ageCard', 0) if k == 0 else B('ageCard', 4), END('ageCard', 0) if k == 0 else END('ageCard', 4), -29) if k in (0, 4) else None
bed(NW + 'heavy-summer-rain', B('windowRain'), END('windowRain'), -30)
# 1 the hook: thunder, the newborn's cry in sync with the mouth (CRY_ENV_M = this exact part of the take)
place(NW + 'thunder-clap-single', 0.5, -20, dur=2.5, fade_out=0.8)
place(WH + 'metal-tube-whoosh-bright', 0.0, -13, dur=0.5, fade_in=0.002, fade_out=0.15)   # the zoom-out of the first frame
for t0, pn in [(0.12, 0.35), (0.62, -0.35), (1.55, 0.35), (1.98, -0.35)]: place('pops/pluck-pop', t0, -18, pan=pn)   # each BUÁÁ pops
place(H + 'baby-crying', 0.03, -1, start=1.80, dur=2.45, fade_out=0.3)
bed(NW + 'heavy-summer-rain', 0.0, B('born'), -30, fade=0.2)
# 2 born: a giggle, the calendar ding
t = B('born'); place(C + 'baby-giggle', t + 0.4, -15, dur=1.0); place(N + 'success-chime', W('born', '21') - 0.05, -17)
# 3 downpour: a sigh, a thunder roll
t = B('downpour'); place(H + 'nose-sigh', t + 0.15, -14); place(NW + 'distant-thunder-rumble', W('downpour', 'aguaceiro') - 0.2, -18, dur=2.0, fade_out=0.6)
# 4 the wet party: candle put out, a sad trombone-ish squeak
t = B('wetParty'); place(NW + 'small-water-splash', W('wetParty', 'molhada') - 0.05, -14); place(C + 'squeaky-toy-squeeze', W('wetParty', 'molhada') + 0.35, -20)
# 5 the longest day: the clouds open (shimmer), a bright ding
t = B('longestDay'); place(N + 'magic-chime-sparkle', t + 0.1, -15, dur=1.4); place(N + 'idea-ding', W('longestDay', 'longo') - 0.05, -16)
# 6 so many hours of light: the family's aww, a clock ticking
t = B('hospitalLight'); place(L + 'small-audience-applause', t + 0.2, -24, dur=1.4, fade_out=0.4)
for k in range(6): place('ui-clicks/ui-scroll-tick', t + 0.3 + k * 0.3, -23)
place(L + 'baby-amused-giggle', W('hospitalLight', 'conhecer') - 0.1, -16, dur=0.9)
# 7 lucky with money: coins raining, a cash register
t = B('luckyMoney'); place(N + 'wind-chime-sparkle', W('luckyMoney', 'sorte') - 0.1, -16, dur=1.2)
for k in range(5): coin(W('luckyMoney', 'sorte') + k * 0.22, -17, -0.4 + k * 0.2)
place(M + 'cash-register-beep', W('luckyMoney', 'dinheiro') - 0.05, -14)
# age cards
ages = [b['t'] for b in BEATS if b['sc'] == 'ageCard']
for k, a in enumerate(ages): place('pops/pluck-pop', a + 0.06, -14, pan=(-0.3, 0.3)[k % 2])
place(N + 'small-hand-bell', ages[0] + 0.05, -16, dur=1.0); place(C + 'party-horn-short', ages[1] + 0.08, -17); place('sports-games/referee-whistle', ages[2] + 0.1, -20, dur=0.6)
place(N + 'wind-chime-sparkle', ages[3] + 0.05, -17, dur=1.0); place(NW + 'distant-thunder-rumble', ages[4] + 0.05, -22, dur=1.6, fade_out=0.5); coin(ages[5] + 0.1, -16)
# 6: the rains begin (thunder), the boots (pop + sparkle), the puddle jumps (splashes on every landing)
t = B('rainStarts'); place(NW + 'thunder-clap-single', t + 0.25, -19, dur=2.0, fade_out=0.6); place(H + 'surprised-wah-exclamation', t + 0.4, -15)
t = B('boots'); place('pops/cork-pop-single', W('boots', 'galochas') - 0.1, -13); place(N + 'magic-chime-sparkle', W('boots', 'galochas') + 0.05, -16, dur=1.0); place(L + 'toddler-giggle', W('boots', 'galochas') + 0.4, -18, dur=0.8)
t0, t1 = B('puddles'), END('puddles'); k = 1
while t0 + k * 0.75 < t1 - 0.1:
    place(NW + 'small-water-splash' if k % 2 else C + 'big-water-splash', t0 + k * 0.75, -15 if k % 2 else -19, dur=0.9, pan=rng.uniform(-0.3, 0.3), fade_out=0.2); k += 1
place(L + 'toddler-giggle', t0 + 0.5, -18, dur=0.8)
# 8: Father's Day (a surprise), share the cake (party horn + cheers), the first slice (aww)
t = B('fathersDay'); place(H + 'surprised-wah-exclamation', W('fathersDay', 'Dia') + 0.05, -15); place('impacts-hits/wood-knock-hit', W('fathersDay', 'Dia') - 0.05, -13)
t = B('shareCake'); place(C + 'party-horn-blower', t + 0.1, -18, dur=1.0); place(L + 'teens-cheering-yeah', t + 0.4, -22, dur=1.0, fade_out=0.3)
t = B('firstSlice'); place('meta:PLASImpt_PlasticCupDrop_OS_01', W('firstSlice', 'primeiro') - 0.1, -18); place(C + 'kiss-smooch', W('firstSlice', 'pedaço') + 0.2, -18)
# 11: the World Cup (stadium horn, a whistle, the kick), the party with a match (GOAL! crowd)
t = B('worldCup'); place('sports-games/stadium-horn-triple', W('worldCup', 'Copa') - 0.05, -20, dur=1.6, fade_out=0.4); place('sports-games/soccer-ball-kick', t + 0.3, -15)
place(L + 'busy-room-walla', t + 0.1, -27, dur=2.0, fade_in=0.3, fade_out=0.5)
t = B('partyGame'); place('sports-games/referee-whistle', t + 0.05, -19, dur=0.7); place('sports-games/soccer-ball-kick', W('partyGame', 'jogo') - 0.1, -14)
place(L + 'big-crowd-applause', W('partyGame', 'jogo') + 0.05, -19, dur=1.6, fade_out=0.5); place(C + 'stadium-air-horn-blast', W('partyGame', 'jogo') + 0.15, -24, dur=1.0)
# 15: the party with sun (cheers), the light till late (a clock, music box)
t = B('sunParty'); place(L + 'teens-cheering-yeah', t + 0.2, -21, dur=1.2, fade_out=0.3); place('doors-household/glass-clink-cheers', W('sunParty', 'sol') - 0.05, -16)
t = B('lateLight'); for_k = [place('ui-clicks/ui-scroll-tick', t + 0.2 + k * 0.32, -24) for k in range(5)]; place(N + 'wind-chime-sparkle', W('lateLight', 'tarde') - 0.1, -17, dur=1.2)
# 18: it rains on the party (thunder crack), nobody leaves (cheer), dancing in the rain (splashes, claps)
t = B('rainOnParty'); place(NW + 'thunder-clap-single', W('rainOnParty', 'chove') - 0.05, -17, dur=2.2, fade_out=0.7); place(H + 'surprised-wah-exclamation', W('rainOnParty', 'chove') + 0.25, -17)
t = B('nobodyLeaves'); place(L + 'teens-cheering-yeah', W('nobodyLeaves', 'embora') + 0.05, -20, dur=1.2, fade_out=0.3)
t = B('danceRain'); place(NW + 'small-water-splash', t + 0.4, -17); place(C + 'big-water-splash', t + 1.2, -21, dur=0.9); place(L + 'small-audience-applause', W('danceRain', 'dançando') - 0.1, -22, dur=1.6, fade_out=0.5)
# the curious fact, Juno: a page, a church bell for the weddings, coins for the money, the mint
t = B('curiousFact'); place('typing-paper/map-paper-rustle', t + 0.05, -17); place(N + 'idea-ding', t + 0.2, -14)
t = B('juno'); place('meta:UIMisc_BelltreeUp_OS_01', W('juno', 'Juno') - 0.3, -17, dur=1.4); place(N + 'magic-chime-sparkle', W('juno', 'Juno') + 0.1, -18, dur=1.0)
t = B('junoWedding'); place('horror-suspense/church-bell-ringing', t + 0.1, -24, dur=2.0, fade_in=0.1, fade_out=0.7); place(C + 'kiss-smooch', W('junoWedding', 'casamentos') + 0.1, -19)
t = B('junoMoney'); place(M + 'cash-register-scan-beep', W('junoMoney', 'dinheiro') - 0.1, -16)
for k in range(5): coin(W('junoMoney', 'dinheiro') + k * 0.2, -17, -0.4 + k * 0.2)
t = B('mint'); place('meta:DOORWood_FrontDoorOpen_OS_01', t + 0.2, -18, dur=1.2, fade_out=0.3); place(M + 'coin-drop-in-cup', W('mint', 'moeda') - 0.05, -14); coin(W('mint', 'templo') + 0.1, -17)
t = B('moedaWord'); place(M + 'coin-spin', t + 0.1, -14, dur=1.2, fade_out=0.3); place(N + 'success-chime', W('moedaWord', 'moeda') - 0.05, -16)
# millionaires, the richest man (a rocket), 28 June
t = B('millionaires'); place(M + 'cash-register-beep', W('millionaires', 'milionários') - 0.05, -15); place(L + 'small-audience-applause', W('millionaires', 'junho') - 0.05, -22, dur=1.4, fade_out=0.4)
for k in range(4): coin(t + 0.3 + k * 0.35, -19, -0.3 + k * 0.2)
t = B('richest'); place(WH + 'mega-swoosh-reverse', t + 0.1, -18, dur=1.2, fade_out=0.3); place(WH + 'air-whoosh', t + 0.5, -21, dur=1.4, fade_out=0.6)
t = B('musk28'); place('impacts-hits/wood-knock-hit', t + 0.05, -12); place('meta:MUSCStngr_VictoryMallet_OS_01', t + 0.2, -17, dur=1.0, fade_out=0.3)
# 25: you earn more (cash register + coins), everyone hides from the rain (thunder), cocoa (pouring), the window, the rainbow
t = B('earnMore'); place(M + 'cash-register-scan-beep', W('earnMore', 'ganha') - 0.05, -15); coin(W('earnMore', 'ganha') + 0.3, -16); place(H + 'surprised-wah-exclamation', W('earnMore', 'amigos') + 0.1, -18)
t = B('hideRain'); place(NW + 'rolling-thunder', t + 0.2, -20, dur=2.5, fade_out=0.8); place('meta:FEETHmn_ShoeWoodRun_OS_01', t + 0.3, -18, dur=0.9)
t = B('cocoa'); place('doors-household/water-pour-into-mug', W('cocoa', 'chocolate') - 0.3, -16, dur=1.4, fade_out=0.4); place(NW + 'fireplace-crackling', t, -27, dur=END('windowRain') - t, fade_in=0.4, fade_out=0.6)
t = B('windowRain'); place(C + 'cartoon-snore', t + 0.6, -24, dur=1.4, fade_out=0.4)
t = B('rainbow'); place(N + 'magic-chime-sparkle', W('rainbow', 'arco') - 0.15, -14, dur=1.6); place('meta:UIMisc_BelltreeUp_OS_01', W('rainbow', 'arco') + 0.3, -18, dur=1.2)
t = B('likeYou'); place(N + 'success-chime', t + 0.05, -16); place(L + 'baby-amused-giggle', t + 0.4, -20, dur=0.9)

# the split scenes
place(H + 'nose-sigh', B('downpourCU') + 0.1, -15)
place(N + 'idea-ding', B('sunClock') + 0.1, -17)
place(L + 'baby-amused-giggle', B('lightBaby') + 0.3, -17, dur=0.9)
place(C + 'cartoon-tiptoe-woodblock', B('gossip') + 0.05, -18, dur=0.8)
place(C + 'big-water-splash', B('splashNeighbor') + 0.35, -15, dur=1.0); place(H + 'surprised-wah-exclamation', B('splashNeighbor') + 0.5, -15)
place('impacts-hits/soft-thud-impact', B('calendarClash') + 0.68, -12); place(C + 'record-scratch-short', B('calendarClash') + 0.72, -19)
place(C + 'baby-giggle', B('sliceCU') + 0.2, -19, dur=0.8)
for k in range(4): place('typing-paper/page-turn', B('every4') + k * 0.32, -17, dur=0.3)
place('doors-household/glass-clink-cheers', B('sunCake') + 0.15, -16)
place(NW + 'small-water-splash', B('danceCU') + 0.2, -17)
place('typing-paper/book-page-flip', B('calJunho') + 0.05, -15)
for k in range(4): place('impacts-hits/wood-knock-hit', B('mintInside') + k * 0.6, -16); coin(B('mintInside') + k * 0.6 + 0.05, -20)
place(M + 'coins-jingle', B('richParty') + 0.1, -16)
place(H + 'surprised-wah-exclamation', B('jealous') + 0.15, -15)
place('meta:FEETHmn_ShoeWoodRun_OS_01', B('busStop') + 0.05, -19, dur=0.8)
place(N + 'wind-chime-sparkle', B('rainStops') + 0.3, -17, dur=1.2)
# the question: the month grid pops in, COMENTA
t = B('question')
for k in range(12): place('ui-clicks/ui-select' if k % 2 else 'ui-clicks/ui-click-soft', t + 0.05 + k * 0.05, -20, pan=-0.3 + (k % 3) * 0.3)
place(N + 'notification-ping-2', t + 1.25, -14)


y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
