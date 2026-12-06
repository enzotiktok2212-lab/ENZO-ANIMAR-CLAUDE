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
DUR = 101.5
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
BY_TYPE = {'curtain': ['slide', 'zoomOut'], 'doors': ['thud', 'slide'], 'shatter': ['glitch', 'thud'], 'pixel': ['glitch', 'tick'], 'dots': ['pop', 'sparkle'],
           'diamond': ['sparkle', 'pop'], 'ink': ['slide', 'pop'], 'diag': ['whip', 'slide'], 'pushL': ['whip', 'slide'], 'pushUp': ['zoom', 'whip'],
           'cube': ['spin', 'zoom'], 'paper': ['page', 'slide'], 'card': ['flash', 'whip']}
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
# 1 ROCHA (hook): night crickets, the hammer TOC on every beat of his rhythm, the neighbours' shouts, the shoe, the cat
bed(NW + 'night-crickets-ambience', 0.0, B('pedreira'), -24)
tNa = W('rocha', 'pedra')
t = 0.35
while t < tNa - 0.2:   # the hammer: the scene's rhythm is |sin(5.2 t)| peaking every pi/5.2 s
    place(I + rng.choice(['hammer-nail-hit', 'pickaxe-mining-hit']), t, -17 + rng.uniform(-2, 1), pan=rng.uniform(-0.3, 0.3)); t += 3.14159 / 5.2
place(H + 'tired-sigh', W('rocha', 'nome') - 0.1, -15); place(A2 + 'cat-meow', W('rocha', 'canteiro') + 0.2, -16, dur=0.8)
place(DH + 'window-open-close', W('rocha', 'vila') - 0.2, -18); place(A2 + 'dog-howling-singing', W('rocha', 'noite') - 0.3, -24, dur=1.2, fade_out=0.4)
for k in range(5): place(I + 'pickaxe-mining-hit', tNa + 0.05 + k * 0.286, -12, pan=-0.2 + k * 0.1)
place('meta:MUSCStngr_VictoryMallet_OS_01', tNa + 0.05, -16, dur=1.0)
# 2 PEDREIRA: the hammer planted on the rock, the crack, the English "stone", the rolling boulder with guitar
place(I + 'wood-knock-hit', B('pedreira') + 0.02, -12); place(I + 'heavy-metal-impact', B('pedreira') + 0.65, -17, dur=0.5)
place(BE + 'firecracker-pop', W('pedreira', 'quer') + 0.2, -16); place(N + 'magic-chime-sparkle', W('pedreira', 'primo') - 0.1, -17, dur=0.8)
place(I + 'heavy-body-hit', W('pedreira', 'Rolling') - 0.1, -10); place(NW + 'strong-wind', W('pedreira', 'Rolling'), -22, dur=2.0, fade_out=0.5)
place(H + 'boy-scream', W('pedreira', 'Rolling') + 0.3, -18, dur=0.8)
# 3 DIAS: the clock tower ticks, the whistle march, the record scratch and the running feet on "Pontualidade"
for k in range(10): place(U + 'ui-scroll-tick', B('dias') + 0.1 + k * 0.5, -20, pan=(-0.3 if k % 2 else 0.3))
place(N + 'small-hand-bell', B('dias') + 0.05, -16, dur=1.0); place(N + 'confirmation-ding', W('dias', 'Diogo') - 0.1, -15)
place(C + 'record-scratch-short', W('dias', 'Pontualidade') - 0.12, -12)
for k in range(10): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('dias', 'Pontualidade') + k * 0.16, -14, dur=0.18, pan=-0.4 + k * 0.08)
# 4 VIEIRA: the beach, the shell sparkles, kids laughing, then the "?" woodblock
bed(NW + 'small-waves-on-beach', B('vieira'), B('santiago'), -22)
place(N + 'wind-chime-sparkle', B('vieira') + 0.3, -14, dur=1.0); place(C + 'kids-laughing', W('vieira', 'concha') + 0.1, -17, dur=1.2, fade_out=0.3)
place(C + 'cartoon-woodblock-knock', W('vieira', 'mas') + 0.05, -13)
# 5 SANTIAGO: a sword, the charge (crowd shout, hooves), then RESPEITA! stamp on the beach
place(GW + 'sword-unsheathe', B('santiago') + 0.25, -12); place(L + 'protest-crowd-shouting', W('santiago', 'cavaleiros') - 0.1, -17, dur=1.6, fade_out=0.4)
for k in range(8): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('santiago', 'gritavam') + k * 0.13, -15, dur=0.15, pan=-0.3 + (k % 2) * 0.6)
place(I + 'bell-impact-heavy', W('santiago', 'batalha') - 0.05, -16)
place(NW + 'small-waves-on-beach', W('santiago', 'Então') - 0.1, -24, dur=END('santiago') - W('santiago', 'Então') + 0.1)
place(I + 'heavy-body-hit', W('santiago', 'Então') + 0.55, -12); place(GW + 'paintball-shot-wood-hit', W('santiago', 'Então') + 0.6, -15)
# 6 SILVA + BARROS: rustling leaves and boings, the mud splash, the camera flash
bed(NW + 'forest-birds-ambience', B('silva'), B('teixeira'), -27)
place(T + 'map-paper-rustle', B('silva') + 0.05, -12, dur=0.7); place(C + 'boing-jump-short', B('silva') + 0.15, -15); place(C + 'cartoon-boing-short', B('silva') + 0.4, -16)
place(P + 'suction-cup-release', W('silva', 'Barros') + 0.2, -12); place(NW + 'mountain-stream', W('silva', 'Barros') + 0.6, -20, dur=0.6, fade_out=0.3)
place(I + 'body-drop-on-floor', W('silva', 'Barros') + 1.05, -12); place(H + 'surprised-wah-exclamation', W('silva', 'Barros') + 0.85, -16, dur=0.6)
place(CS + 'paparazzi-shutters-short', W('silva', 'foto') - 0.05, -12, dur=0.6); place(CS + 'instamatic-film-shutter', W('silva', 'família') + 0.1, -12)
# 7 TEIXEIRA: watering can, birds, "bom dia"; the crow falls; PERIGO; the goat bleats
place(NW + 'mountain-stream', B('teixeira') + 0.1, -24, dur=1.0, fade_out=0.3); place(A2 + 'songbird-chirp', B('teixeira') + 0.4, -18, dur=1.0)
place(HH + 'ghost-flute-howl', B('teixo'), -24, dur=2.0, fade_out=0.6)
place(A2 + 'blackbird-song', B('teixo') + 0.2, -20, dur=0.4); place(C + 'spooky-ghost-whistle', B('teixo') + 0.55, -18, dur=0.6); place(I + 'body-drop-on-floor', B('teixo') + 0.9, -16)
place(GW + 'paintball-shot-wood-hit', W('teixo', 'venenosa') - 0.5, -14)
place(A2 + 'goat-bleat', W('teixo', 'Europa') - 0.2, -14, dur=1.0); place(H + 'surprised-wah-exclamation', W('teixo', 'Europa') + 0.2, -17, dur=0.6)
# 8 ARCOS: bows released, arrows thunk into the targets, the "na mosca" chime
for k in range(3): place(WH + 'sword-swish-through-air', B('arcos') + 0.55 + k * 0.85, -15, dur=0.5); place(GW + 'paintball-shot-wood-hit', B('arcos') + 0.75 + k * 0.85, -13)
place(GW + 'paintball-shot-wood-hit', W('arcos', 'parece') - 0.6, -11); place(N + 'success-chime', W('arcos', 'parece') - 0.5, -15)
place(C + 'party-horn-blower', W('arcos', 'maior') - 0.05, -18)
# 9 CHAVES: the barrel lid pops, the key sparkles
place(P + 'cork-pop-single', B('chaves') + 0.35, -10); place(C + 'cartoon-boing', B('chaves') + 0.45, -17)
place(N + 'magic-chime-sparkle', W('chaves', 'menino') - 0.1, -14, dur=1.0)
# 10 TERMAS: water, "aaah", a jump out — too hot; the Colosseum fanfare
bed(NW + 'mountain-stream', B('termas'), W('termas', 'imperadores') - 0.2, -24)
place(H + 'tired-sigh', B('termas') + 0.3, -13); place(H + 'boy-scream', W('termas', 'quentes') - 0.3, -16, dur=0.6); place(NW + 'ocean-waves', W('termas', 'quentes') - 0.25, -20, dur=0.8, fade_out=0.3)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('termas', 'Coliseu') - 0.05, -13, dur=1.2); place(L + 'small-audience-applause', W('termas', 'Coliseu'), -24, dur=1.0, fade_out=0.3)
# 11 LEÃO: marching feet, the hammer on the sign, the stone wearing (sand), the chatter
for k in range(16): place('meta:FEETHmn_ShoeWoodWalk_OS_01', B('leao') + 0.05 + k * 0.32, -17, dur=0.2, pan=-0.3 + (k % 2) * 0.6)
place(I + 'hammer-nail-hit', W('leao', 'Legio') - 0.1, -15); place(I + 'hammer-nail-hit', W('leao', 'Legio') + 0.3, -15)
place(NW + 'strong-wind', W('leao', 'gasta') - 0.1, -22, dur=1.6, fade_out=0.5)
place(L + 'crowd-chatter-walla', W('leao', 'falando') - 0.3, -15, dur=1.4, fade_out=0.3)
# 12 RECEITA: a gulp, the stamp PÁ!, money flying, the cash register
place(C + 'cartoon-woodblock-knock', B('receita') + 0.3, -15); place(DH + 'door-knock-three-times', B('receita') + 0.05, -20, dur=0.8)
place(I + 'heavy-body-hit', W('receita', 'Nem') + 0.6, -10); place(T + 'book-page-flip', W('receita', 'Nem') + 0.55, -14)
place(M + 'coins-falling', W('receita', 'Receita') - 0.1, -15); place(M + 'cash-register-beep', W('receita', 'Federal') + 0.1, -13)
# 13 FIDALGO: drum roll is in the music; the curtains, a fanfare at "Fidalgo", the boing fall, the laugh; ISENTO stamp and coins
place(WH + 'soft-sheet-whoosh', B('fidalgo') + 0.2, -14, dur=0.9)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('fidalgo', 'Fidalgo') - 0.05, -12, dur=1.2); place(L + 'small-audience-applause', W('fidalgo', 'Fidalgo'), -22, dur=1.0, fade_out=0.3)
place(N + 'confirmation-ding', W('fidalgo', 'alguém') - 0.05, -15)
place(C + 'cartoon-boing', W('fidalgo', 'baixinho') - 0.1, -14); place(C + 'kids-laughing', W('fidalgo', 'existia') - 0.3, -20, dur=0.9, fade_out=0.3)
place(I + 'heavy-body-hit', W('fidalgo', 'vantagem') + 0.6, -12); place(M + 'coins-handful', W('fidalgo', 'imposto') - 0.1, -14); coin(W('fidalgo', 'imposto') + 0.4)
# 14 SETE: pops as the boys pop up, kids cheering, the bill tears
for k in range(7): place(P + rng.choice(['pluck-pop', 'drop-pop', 'mouth-pop']), B('sete') + 0.3 + k * 0.22, -15, pan=-0.45 + k * 0.15)
place(A2 + 'cow-moo', B('sete') + 0.1, -26, dur=0.8, fade_out=0.3)
place(L + 'kids-screaming-playing', W('sete', 'meninos') - 0.1, -19, dur=1.4, fade_out=0.4); place(T + 'map-paper-rustle', W('sete', 'zero') - 0.05, -10, dur=0.5)
place(C + 'party-horn-long-blow', W('sete', 'imposto') + 0.1, -18, dur=0.9)
# 15 PADRE: church ambience (bell far away), slurp, the POOF, the PADRE stamp
place(HH + 'church-bell-ringing', B('padre') + 0.1, -26, dur=1.6, fade_out=0.5)
place(N + 'wind-chime-sparkle', W('padre', 'família') - 0.2, -15, dur=1.0); place(P + 'cork-pop-single', W('padre', 'Mas') + 0.05, -11); place(WH + 'air-whoosh', W('padre', 'Mas') + 0.05, -18, dur=0.5)
place(I + 'heavy-body-hit', W('padre', 'Era') + 0.05, -12); place(C + 'cartoon-woodblock-knock', W('padre', 'Sem') + 0.05, -15); place(C + 'cartoon-woodblock-knock', W('padre', 'filhos') - 0.2, -15)
# 16 SINO: the bell — real heavy bell hits on DONG, the town rises (crowd), the fireworks
place(HH + 'church-bell-ringing', W('sino', 'tocou') - 0.1, -11, dur=2.4, fade_out=0.6); place(I + 'bell-impact-heavy', W('sino', 'sino') - 0.05, -10)
place(L + 'protest-crowd-shouting', W('sino', 'México') - 0.2, -14, dur=2.0, fade_out=0.5); place(L + 'outdoor-show-applause', W('sino', 'levantou') - 0.2, -20, dur=1.6, fade_out=0.5)
for k in range(5): place(BE + 'firecracker-pop', B('pai') + 0.2 + k * 0.6, -19, pan=-0.4 + k * 0.2)
place(L + 'teens-cheering-yeah', B('pai') + 0.2, -19, dur=1.2, fade_out=0.3); place(C + 'boing-jump-short', W('pai', 'virou') - 0.1, -16)
# 17 SETEMBRO: calendar pages flipping, the high-five, the bell again with the crowd, the final stinger
for k in range(8): place(T + rng.choice(['page-turn', 'book-page-flip']), B('setembro') + 0.05 + k * 0.1, -18, dur=0.15, pan=0.3)
place(GW + 'paintball-shot-wood-hit', W('setembro', 'nosso') + 0.5, -13); place(N + 'success-chime', W('setembro', 'Sete') - 0.05, -15)
place(HH + 'church-bell-ringing', W('setembro', 'presidente') + 0.2, -13, dur=DUR - W('setembro', 'presidente') - 0.3, fade_out=0.8)
place(L + 'bar-concert-applause', W('setembro', 'presidente'), -20, dur=DUR - W('setembro', 'presidente') - 0.2, fade_out=0.8)
for k in range(4): place(BE + 'firecracker-pop', W('setembro', 'presidente') + 0.4 + k * 0.7, -21, pan=-0.3 + k * 0.2)
place(I + 'bell-impact-heavy', W('setembro', 'sino') - 0.05, -9)

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
