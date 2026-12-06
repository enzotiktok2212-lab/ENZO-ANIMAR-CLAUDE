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
# 1 FERREIRA (hook): the punch-in zoom (whoosh + hit), the forge, sizzling steam on "esfriado", the pour, "ECA!"
place(WH + 'mega-swoosh', 0.0, -9, dur=0.45, fade_in=0.002, fade_out=0.1); place(I + 'heavy-body-hit', 0.3, -9); place(I + 'wood-knock-hit', 0.32, -12)
bed(NW + 'fireplace-crackling', 0.0, B('ferraz'), -22)
place(I + 'wood-knock-hit', W('ferreira', 'Ferreira') - 0.05, -10); place(DH + 'wooden-drawer-close', W('ferreira', 'Ferreira') + 0.05, -16)
place(I + 'heavy-metal-impact', W('ferreira', 'Ferreira') + 0.1, -16, dur=0.5)
place(WH + 'slow-motion-whoosh', W('ferreira', 'antepassados') - 0.05, -17, dur=0.6)
place(I + 'heavy-body-hit', W('ferreira', 'esfriado') + 0.28, -12); place(G + 'amp-connection-crackle', W('ferreira', 'esfriado') + 0.3, -11, dur=1.2, fade_out=0.4)
place(G + 'digital-static-burst', W('ferreira', 'esfriado') + 0.3, -20, dur=0.8, fade_out=0.4)
place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('ferreira', 'xixi') - 1.2, -17, dur=0.2); place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('ferreira', 'xixi') - 1.0, -17, dur=0.2)
place(NW + 'mountain-stream', W('ferreira', 'xixi') - 0.75, -13, dur=0.9, fade_in=0.05, fade_out=0.3)
place(H + 'surprised-wah-exclamation', W('ferreira', 'xixi') - 0.02, -9, dur=0.8); place(C + 'record-scratch-short', W('ferreira', 'xixi') + 0.1, -15)
# 2 FERRAZ e CALDEIRA: pops as each smith appears, a disgusted groan, the stink
for k, t0 in enumerate([0.0, 0.3, 0.6]): place(P + 'pluck-pop', B('ferraz') + t0 + 0.05, -14, pan=-0.4 + k * 0.4)
place(I + 'wood-knock-hit', W('ferraz', 'Caldeira') - 0.05, -12); place(H + 'tired-sigh', W('ferraz', 'fedido') - 0.2, -11)
place(C + 'rubber-toy-squeak-honk', W('ferraz', 'fedido') + 0.05, -16)
# 3 SANTOS: the halo chime, the X buzzer on "Nada", the church bell for All Saints
place(N + 'magic-chime-sparkle', B('santos') + 0.05, -13, dur=1.0); place(I + 'wood-knock-hit', B('santos') + 0.02, -12)
place(G + 'digital-static-burst', W('santos', 'Nada') - 0.1, -18, dur=0.4); place(C + 'cartoon-woodblock-knock', W('santos', 'santo') - 0.05, -14)
place(HH + 'church-bell-ringing', W('santos', 'Todos') - 0.2, -22, dur=1.4, fade_out=0.4); place(T + 'page-turn', W('santos', 'Dia') - 0.1, -14)
place(H + 'baby-crying', W('santos', 'Santos', 1) if False else W('santos', 'os') , -28, dur=0.6, fade_out=0.3)
# 4 OLIVEIRA: birds in the grove, olives dropping (pops), the oil jar sparkles
bed(NW + 'forest-birds-ambience', B('oliveira'), B('souza'), -26)
place(I + 'wood-knock-hit', B('oliveira') + 0.02, -12)
for k in range(4): place(P + 'drop-pop', B('oliveira') + 0.3 + k * 0.7, -18, pan=-0.3 + k * 0.2)
place(N + 'wind-chime-sparkle', W('oliveira', 'azeite') - 0.15, -13, dur=1.0)
# 5 SOUZA: the river, then a fanfare for the castle, an applause
place(NW + 'mountain-stream', B('souza'), -22, dur=1.5, fade_out=0.4); place(I + 'wood-knock-hit', B('souza') + 0.02, -12)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('souza', 'virou') - 0.05, -12, dur=1.2)
place(L + 'small-audience-applause', W('souza', 'poderosas') - 0.1, -22, dur=1.2, fade_out=0.4)
# 6 BEZERRA: moo, then a sparkle for the bow
place(A2 + 'cow-moo', B('bezerra') + 0.2, -10, dur=1.2, fade_out=0.3); place(I + 'wood-knock-hit', B('bezerra') + 0.02, -12)
place(N + 'magic-chime-sparkle', W('bezerra', 'fêmea') - 0.2, -13, dur=1.0); place(C + 'cartoon-boing-short', W('bezerra', 'fêmea') - 0.05, -16)
# 7 PEREIRA: a bite, the lord's angry "hm", a pop on "A GENTE MORA ALI"
place(I + 'wood-knock-hit', B('pereira') + 0.02, -12); place(P + 'suction-cup-release', B('pereira') + 0.3, -16)
place(T + 'map-paper-rustle', W('pereira', 'nem') - 0.1, -13, dur=0.6); place(C + 'air-horn-honk', W('pereira', 'dona') - 0.05, -20)
place(P + 'pluck-pop', W('pereira', 'lado') - 0.2, -14)
# 8 CARVALHO e MOREIRA: two sign clunks, a shrug "boing"
place(I + 'wood-knock-hit', W('carvalho', 'Carvalho') - 0.05, -11, pan=-0.3); place(I + 'wood-knock-hit', W('carvalho', 'Moreira') - 0.05, -11, pan=0.3)
place(C + 'cartoon-boing', W('carvalho', 'Mesma') - 0.05, -16)
# 9 CARDOSO: the X buzzer on "doutor", ouch hops in the thistles
place(I + 'wood-knock-hit', B('cardoso') + 0.02, -12); place(G + 'digital-static-burst', W('cardoso', 'doutor') + 0.05, -18, dur=0.4)
place(C + 'record-scratch-short', W('cardoso', 'mas') - 0.1, -14)
for k in range(3): place(H + 'cry-of-pain-argh', W('cardoso', 'cheio') + k * 0.45, -17, dur=0.4, pan=-0.3 + k * 0.3)
# 10 CORREIA: leather work, the horse steps
place(I + 'wood-knock-hit', B('correia') + 0.02, -12); place(T + 'map-paper-rustle', B('correia') + 0.3, -14, dur=0.8)
for k in range(8): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('correia', 'cavalos') + k * 0.2, -15, dur=0.2, pan=-0.3 + (k % 2) * 0.6)
# 11 COSTA: wind on the hill, a sigh "UFA", then waves and a cash register for the condo
place(NW + 'strong-wind', B('costa'), -30, dur=W('costa', 'virou') - B('costa'), fade_out=0.3); place(H + 'tired-sigh', B('costa') + 0.4, -13)
place(NW + 'small-waves-on-beach', W('costa', 'virou') - 0.1, -20, dur=END('costa') - W('costa', 'virou') + 0.2, fade_out=0.3)
place(M + 'cash-register-beep', W('costa', 'condomínio') - 0.05, -13); place(N + 'magic-chime-sparkle', W('costa', 'condomínio') + 0.1, -16, dur=0.8)
# 12 RODRIGUES: the sign flips (page), a crowd "olé" cheer
place(I + 'wood-knock-hit', B('rodrigues') + 0.02, -12); place(T + 'book-page-flip', W('rodrigues', 'Rodríguez') - 0.1, -11)
place(C + 'crowd-cheer-yeah', W('rodrigues', 'espanhol') - 0.1, -16, dur=1.0, fade_out=0.3); place(L + 'small-audience-applause', W('rodrigues', 'espanhol'), -22, dur=0.8)
# 13 ALVES: a ding for Álvaro, books slam, a "?" woodblock
place(I + 'wood-knock-hit', B('alves') + 0.02, -12); place(N + 'confirmation-ding', W('alves', 'Álvaro') - 0.05, -14)
place(I + 'soft-thud-impact', W('alves', 'ninguém') - 0.05, -10); place(C + 'cartoon-woodblock-knock', W('alves', 'sabe') - 0.05, -14)
place(L + 'protest-crowd-shouting', W('alves', 'ninguém'), -28, dur=1.4, fade_out=0.3)
# 14 RIBEIRO: the stream, then the flood (waves) and a scream
place(NW + 'mountain-stream', B('ribeiro'), -20, dur=END('ribeiro') - B('ribeiro'), fade_out=0.3); place(I + 'wood-knock-hit', B('ribeiro') + 0.02, -12)
place(NW + 'ocean-waves', W('ribeiro', 'alagar') - 0.5, -14, dur=1.2, fade_out=0.4); place(H + 'boy-scream', W('ribeiro', 'alagar') + 0.05, -15, dur=0.8)
# 15 GOMES: a flex "boing", a stadium horn on "homem"
place(I + 'wood-knock-hit', B('gomes') + 0.02, -12); place(C + 'stadium-air-horn-blast', W('gomes', 'homem') - 0.05, -16, dur=0.9)
place(L + 'teens-cheering-yeah', W('gomes', 'homem'), -22, dur=1.0, fade_out=0.3)
# 16 MARTINS: a deep boom, a sword, the war shout
place(I + 'bell-impact-heavy', B('martins') + 0.05, -14); place(GW + 'sword-unsheathe', W('martins', 'Marte') - 0.1, -13)
place(BE + 'firecracker-pop', W('martins', 'guerra') - 0.05, -12); place(L + 'protest-crowd-shouting', W('martins', 'guerra'), -20, dur=1.0, fade_out=0.3)
# 17 ALMEIDA: plates pop onto the table, a chime
for k in range(6): place(P + rng.choice(['pluck-pop', 'drop-pop']), B('almeida') + k * 0.12 + 0.05, -16, pan=-0.4 + k * 0.16)
place(N + 'success-chime', W('almeida', 'árabe') - 0.08, -13)
# 18 SILVA (close): birds, the family pops out of the bushes, "MATO!", the final stinger
bed(NW + 'forest-birds-ambience', B('silvaFim'), DUR, -24)
place(I + 'wood-knock-hit', W('silvaFim', 'Silva') - 0.05, -11); place(N + 'confirmation-ding', W('silvaFim', 'comum') - 0.05, -15)
for k, t0 in enumerate([-0.3, -0.15, 0.0]): place(C + 'boing-jump-short', W('silvaFim', 'mato') + t0, -16, pan=-0.3 + k * 0.3)
place(T + 'map-paper-rustle', W('silvaFim', 'mato') - 0.3, -13, dur=0.6); place('meta:MUSCStngr_VictoryMallet_OS_01', W('silvaFim', 'mato') - 0.05, -12, dur=1.2)

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
