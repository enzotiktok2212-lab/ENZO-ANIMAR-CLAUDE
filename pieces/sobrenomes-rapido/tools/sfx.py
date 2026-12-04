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
DUR = 68.4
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
POOL = {k: [n for n in v if os.path.exists('sfx/' + n.replace('meta:', 'meta-').replace('/', '--') + '.flac') or (not n.startswith('meta:') and LIB and os.path.exists(os.path.join(LIB, n + '.wav')))] for k, v in POOL.items()}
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
S = 'sports-games/'; R_ = 'risers-sweeps/'; G = 'glitches-sci-fi/'; V = 'vehicles-horns/'; I = 'impacts-hits/'; P = 'pops/'; A = 'animals/'; T = 'typing-paper/'; U = 'ui-clicks/'; CS = 'camera-shutters/'
reg = lambda t, db=-13: place(M + 'cash-register-beep', t, db)
A2 = 'animals/'; HH = 'horror-suspense/'; GW = 'guns-weapons/'; DH = 'doors-household/'; BE = 'booms-explosions/'
wt = lambda sc, w: W(sc, w)
# 1 SILVA (hook): a bright swoosh on frame 0, birds, leaves rustling as the father bursts out, a boing, the sign clatters in
place(WH + 'metal-tube-whoosh-bright', 0.0, -10, dur=0.6, fade_in=0.002, fade_out=0.15)
place('meta:SWSH_Swoosh_OS_01', 0.05, -12)
bed(NW + 'forest-birds-ambience', 0.0, B('latim'), -26)
place(T + 'map-paper-rustle', 0.12, -12, dur=0.7); place(C + 'boing-jump-short', 0.15, -15); place(H + 'surprised-wah-exclamation', 0.3, -16, dur=0.8)
place(I + 'wood-knock-hit', W('silva', 'Silva') - 0.05, -10); place(DH + 'wooden-drawer-close', W('silva', 'Silva') + 0.05, -16)
place(A2 + 'songbird-chirp', W('silva', 'família') - 0.1, -16, dur=1.0); place(T + 'map-paper-rustle', W('silva', 'pessoal'), -16, dur=0.5)
place(C + 'cartoon-boing', W('silva', 'mato') - 0.1, -17); place(A2 + 'blackbird-song', W('silva', 'meio') - 0.2, -20, dur=1.4)
# 2 latim: the scroll unrolls, the arrow pops, SELVA pops with a chime
place(T + 'book-page-flip', B('latim') + 0.1, -11); place(T + 'page-turn', B('latim') + 0.35, -15)
place(P + 'pluck-pop', W('latim', 'selva') - 0.4, -14); place(N + 'success-chime', W('latim', 'selva') - 0.08, -13)
# 3 FERREIRA: the forge fire, a hammer hit on every downstroke, sparks; the clock "de sol a sol"
bed(NW + 'fireplace-crackling', B('ferreira'), B('monteiro'), -24)
for k in range(1, 30):
    t = B('ferreira') + k / 2.6
    if t >= B('tramontina'): break
    place(I + ('hammer-nail-hit' if k % 2 else 'pickaxe-mining-hit'), t, -12 + (k % 3) * -1.5, pan=0.25)
place(I + 'heavy-metal-impact', W('ferreira', 'Ferreira') - 0.02, -13); place(I + 'wood-knock-hit', W('ferreira', 'Ferreira') - 0.1, -12)
place(N + 'small-hand-bell', W('ferreira', 'sol') - 0.05, -17, dur=0.8)
# 4 TRAMONTINA: each hit drops a pan on the shelf (pop + clank), the box reveal sparkles, the big hit at "marretada"
for k in range(1, 8):
    t = B('tramontina') + k / 2.6
    if t >= W('tramontina', 'Tramontina') - 0.2: break
    place(I + 'hammer-nail-hit', t, -13, pan=0.25); place(P + rng.choice(['pluck-pop', 'drop-pop']), t + 0.08, -17, pan=-0.3)
place(N + 'magic-chime-sparkle', W('tramontina', 'Tramontina') - 0.15, -12, dur=1.0); place(M + 'cash-register-beep', W('tramontina', 'Tramontina') + 0.1, -14)
place(I + 'heavy-metal-impact', W('tramontina', 'marretada') - 0.02, -8); place(I + 'metal-gate-slam', W('tramontina', 'marretada'), -16, dur=0.6)
place(I + 'hammer-nail-hit', W('tramontina', 'faziam') - 0.02, -13)
# 5 MONTEIRO: wind on the hill, the hunting horn, running steps, the boar grunts
bed(NW + 'strong-wind', B('monteiro'), B('coelho'), -32)
place(GW + 'sword-unsheathe', W('monteiro', 'Monteiro') - 0.05, -16); place(I + 'wood-knock-hit', W('monteiro', 'Monteiro') + 0.05, -12)
place(C + 'party-horn-long-blow', W('monteiro', 'nobre') - 0.3, -24, dur=0.9)
place('vehicles-horns/ship-horn', W('monteiro', 'caçar') - 0.1, -26, dur=0.8, fade_out=0.3)
for k in range(10): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('monteiro', 'Passava') + k * 0.2, -19, dur=0.2, pan=-0.3 + (k % 2) * 0.6)
place(C + 'pig-grunt-impression', W('monteiro', 'javali') - 0.05, -13, dur=0.9)
# 6 the boar turns: record scratch, an angry grunt, the guard screams, running
place(C + 'record-scratch-short', B('javali') + 0.4, -12); place(C + 'pig-grunt-impression', B('javali') + 0.55, -10, dur=1.0)
place(H + 'boy-scream', W('javali', 'fugia') - 0.25, -14, dur=0.9)
for k in range(6): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('javali', 'nem') + k * 0.13, -16, dur=0.2)
# 7 COELHO: boings for every hop, a giggle
for k in range(3): place(C + 'cartoon-boing-short', B('coelho') + 0.05 + k * 0.33, -17, pan=-0.3 + k * 0.3)
place('human-reactions/surprised-wah-exclamation', B('coelho') + 0.2, -22, dur=0.5)
place(C + 'kids-laughing', B('coelho') + 0.3, -22, dur=0.9, fade_out=0.3)
# 8 BEZERRA: the calf moos on the word
place(A2 + 'cow-moo', W('bezerra', 'bezerro') - 0.1, -9, dur=1.3, fade_out=0.3); place(P + 'pluck-pop', B('bezerra') + 0.05, -15)
# 9 the scribe: a stamp on every name, the grumbling crowd, an offended gasp
for t0 in [0.25, 0.75, 1.25, 1.75, 2.2]: place(I + 'wood-knock-hit', B('apelido') + t0, -11, pan=-0.2); place(T + 'page-turn', B('apelido') + t0 + 0.1, -21)
place(L + 'crowd-chatter-walla', B('apelido'), -26, dur=B('cabral') - B('apelido'), fade_out=0.3)
place(H + 'surprised-wah-exclamation', W('apelido', 'apelido') - 0.1, -14, dur=0.8)
# 10 CABRAL: goats bleat, the bell of the herd
place(A2 + 'goat-bleat', B('cabral') + 0.1, -12, dur=1.0); place(A2 + 'goat-bleat', W('cabral', 'cabras') - 0.05, -10, dur=1.1, pan=0.3)
place(N + 'small-hand-bell', B('cabral') + 0.4, -20, dur=0.9)
# 11 the caravel: waves, a ship horn, the 1500 tag, a fanfare hit
place(NW + 'ocean-waves', B('caravela'), -22, dur=B('machado') - B('caravela') + 0.2, fade_out=0.3)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('caravela', 'Cabral') - 0.1, -13, dur=1.0); place(P + 'cork-pop-single', B('caravela') + 0.15, -15)
place(C + 'crowd-cheer-yeah', W('caravela', 'aquele') - 0.05, -22, dur=1.0, fade_out=0.3)
# 12 MACHADO: chops on every swing, wood chips, the tree creaks and crashes, TIMBER
tf = W('machado', 'derrubava')
for k in range(1, 12):
    t = B('machado') + k / 2.2
    if t >= tf: break
    place(I + rng.choice(['wood-knock-hit', 'paintball-shot-wood-hit' if False else 'wood-knock-hit']), t, -9, pan=0.2); place(GW + 'paintball-shot-wood-hit', t + 0.01, -16, pan=0.2)
place(DH + 'wooden-drawer-open', tf + 0.1, -12, dur=0.6); place(WH + 'slow-motion-whoosh', tf + 0.2, -16, dur=0.6)
place(I + 'heavy-body-hit', tf + 0.7, -6); place(I + 'body-drop-on-floor', tf + 0.72, -12); place(C + 'crowd-cheer-yeah', tf + 0.85, -22, dur=0.8)
# 13 REIS: a fanfare for the "king", a sad trombone feel (record scratch + sigh) on "desculpa", night bells for the Day of Kings
place(C + 'party-horn-blower', B('reis') + 0.05, -18); place(L + 'small-audience-applause', B('reis') + 0.1, -24, dur=0.8)
place(C + 'record-scratch-short', W('reis', 'Desculpa') - 0.1, -11); place(H + 'tired-sigh', W('reis', 'rei') - 0.05, -14)
place(I + 'soft-thud-impact', W('reis', 'rei') + 0.4, -14)
place(HH + 'church-bell-ringing', W('reis', 'Era', ) if False else W('reis', 'nascia') - 0.3, -24, dur=1.6, fade_out=0.5)
place(N + 'wind-chime-sparkle', W('reis', 'Dia') - 0.1, -16, dur=1.0); place(T + 'page-turn', W('reis', 'Dia') - 0.1, -14)
# 14 LIMA não é a fruta: a juicy pop, the red X buzzer
place(P + 'suction-cup-release', B('lima') + 0.08, -14); place(C + 'cartoon-woodblock-knock', B('lima') + 0.4, -16)
place(G + 'digital-static-burst', W('lima', 'fruta') - 0.15, -18, dur=0.4); place(I + 'wood-knock-hit', W('lima', 'fruta') - 0.12, -10)
# 15 the river: water, mist, a ghostly flute for "esquecer"
place(NW + 'mountain-stream', B('rio'), -22, dur=B('lopes') - B('rio') + 0.2, fade_in=0.3, fade_out=0.4)
place('horror-suspense/ghost-flute-howl' if os.path.exists(os.path.join(LIB, 'horror-suspense/ghost-flute-howl.wav')) else C + 'spooky-ghost-whistle', W('rio', 'esquecer') - 0.3, -20, dur=1.4, fade_out=0.4)
for k in range(4): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('rio', 'soldados') + k * 0.18, -22, dur=0.2)
place(GW + 'sword-unsheathe', W('rio', 'romanos') - 0.05, -18)
# 16 NÃO!: a shout, the shield drops with a metallic crash, steps backwards
place(H + 'surprised-wah-exclamation', B('recusa') + 0.05, -12, dur=0.8)
place(I + 'heavy-metal-impact', W('recusa', 'atravessar') - 0.1, -10); place(I + 'metal-gate-slam', W('recusa', 'atravessar'), -18, dur=0.5)
for k in range(5): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('recusa', 'a', ) + k * 0.15 if False else W('recusa', 'recusaram') + k * 0.15, -19, dur=0.2)
# 17 LOPES: a wolf howl on "lobo", the son howls too (boing)
place(A2 + 'dog-howling-singing', W('lopes', 'lobo') - 0.15, -11, dur=1.4, fade_out=0.4)
place(NW + 'night-crickets-ambience', W('lopes', 'lobo') - 0.2, -26, dur=B('santos') - W('lopes', 'lobo') + 0.2, fade_out=0.3)
place(C + 'cartoon-boing', B('lopes') + 0.1, -18); place(P + 'pluck-pop', W('lopes', 'Lopo') - 0.05, -15)
# 18 SANTOS: a choir-like chime for the halo, a baby giggle, the calendar
place(N + 'magic-chime-sparkle', B('santos') + 0.1, -13, dur=1.0); place(H + 'baby-crying' if False else 'human-reactions/surprised-wah-exclamation', B('santos') + 0.5, -26, dur=0.3)
place(HH + 'church-bell-ringing', W('santos', 'Todos') - 0.1, -22, dur=1.4, fade_out=0.4); place(T + 'page-turn', W('santos', 'Dia') - 0.1, -14)
# 19 NASCIMENTO: night, bells, sparkles, a baby giggle
place(NW + 'night-crickets-ambience', B('natal'), -26, dur=B('grandes') - B('natal'), fade_out=0.2)
place(N + 'wind-chime-sparkle', B('natal') + 0.05, -13, dur=1.2); place('cartoon-funny/kids-laughing', W('natal', 'Natal') - 0.05, -26, dur=0.6)
place(N + 'small-hand-bell', W('natal', 'Natal') - 0.05, -15, dur=1.0)
# 20 E os grandes?: a big swoosh out, the three signs clunk in, the crowd
place(WH + 'mega-swoosh-reverse', B('grandes') - 0.1, -12, dur=0.8); for_t = [0.1, 0.25, 0.4]
for k, t0 in enumerate(for_t): place(I + 'wood-knock-hit', B('grandes') + t0 + 0.2, -12, pan=-0.4 + k * 0.4)
place(L + 'crowd-chatter-walla', B('grandes'), -24, dur=1.0, fade_out=0.3)
# 21-23 father and son: a pop on the dad's tag, a ding on "filho", the arrow swish, a heart
for sc in ['rodrigues', 'fernandes', 'goncalves']:
    place(I + 'wood-knock-hit', B(sc) + 0.05, -12); place(P + 'pluck-pop', B(sc) + 0.12, -15)
    place(WH + 'rope-slide-swish', W(sc, 'filho') - 0.05, -15); place(N + 'success-chime', W(sc, 'filho') + 0.35, -16)
    place(C + 'boing-jump-short', B(sc) + 0.3, -20)
# 24 -ES: three ticks as the endings glow, the big stamp
for k in range(3): place(U + 'ui-switch-on', W('es', 'es') - 0.1 + k * 0.12, -13, pan=-0.3 + k * 0.3)
t2 = [c['t'] for c in meta['cuts'] if c['to'] == 'es'][-1] if [c for c in meta['cuts'] if c['to'] == 'es'] else W('es', 'final')
place(I + 'heavy-body-hit', t2 + 0.12, -9); place(N + 'magic-chime-sparkle', t2 + 0.2, -15, dur=1.0)
# 25 millions: the crowd cheering, the counter
place(L + 'teens-cheering-yeah', B('milhoes') + 0.1, -18, dur=B('mato') - B('milhoes') - 0.1, fade_out=0.4)
place(BE + 'firecracker-pop', W('milhoes', 'brasileiros') - 0.05, -18); place(N + 'confirmation-ding', W('milhoes', 'alguém') - 0.05, -14)
# 26 back to the woods: birds, the family pops out of the bush, the final chime
bed(NW + 'forest-birds-ambience', B('mato'), DUR, -24)
for k, t0 in enumerate([0.3, 0.45, 0.6]): place(C + 'boing-jump-short', B('mato') + t0, -16, pan=-0.3 + k * 0.3)
place(T + 'map-paper-rustle', B('mato') + 0.3, -13, dur=0.6); place(A2 + 'songbird-chirp', W('mato', 'mato') - 0.2, -14, dur=1.0)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('mato', 'mato') - 0.05, -12, dur=1.2)


y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
