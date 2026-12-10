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
DUR = 73.0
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

# ---------------------------------------------------------------- scene sounds «Nomes 4»
# three kinds: REAL sounds of what happens (wind, coins, crunch, gavel, lions, helmet…), CARTOON accents on the jokes,
# and DRAMA (risers into a hit, booms) on the big moments. Each is placed on its word.
def riser(t_hit, d, db=-22, name=RS + 'shepard-tone-tension-rise'):
    """a riser that ENDS on t_hit (its last d seconds), fading in"""
    x = load(name); L = len(x) / SR; st = max(0.0, L - d - 0.05)
    place(name, t_hit - (L - st), db, start=st, fade_in=min(0.6, d * 0.6), fade_out=0.05)
# 1–3 JOSÉ — desert wind; he pops out of the well; the VENDIDO slap; the deal; 20 coins; the camel leaves
bed(NW + 'strong-wind', 0.0, B('joao1'), -34)
S_(BX + 'flash-powder-poof', 0.0, -18, dur=0.6)
# v2 hook (more dynamic first 8 s): a launch whoosh out of the well, a fanfare on «José», a pop on «você», a whoosh on
# EVERY hard cut of the hook, the coins flipped one by one (20 clinks) and a register + coin shower on «prata»
S_(WH + 'mega-swoosh', 0.02, -18, dur=0.6)
S_('retro-game-8bit/8-bit-victory-fanfare', W('jose1', 'José') - 0.03, -22, dur=1.0, fade_out=0.3)
S_(NA + 'idea-ding', W('jose1', 'José') + 0.02, -20)
S_(P + 'balloon-pop', W('jose1', 'você') - 0.02, -20)
S_(C + 'cartoon-boing-bounce', W('jose1', 'você') + 0.1, -22)
S_(WH + 'quick-swipe-transition', W('jose1', 'nome', 1) - 0.2, -22, peak_at=True)
S_(MC + 'coins-falling', W('jose1', 'vendido') + 0.1, -20, dur=1.2, fade_out=0.3)
S_(NA + 'confirmation-ding', W('jose2', 'primeiro') + 0.02, -18)
S_(L + 'small-room-applause', W('jose2', 'primeiro') + 0.1, -28, dur=1.0, fade_out=0.3)
S_(WH + 'fast-whoosh-sword', W('jose2', 'vendido') - 0.05, -20, peak_at=True)
S_(MC + 'coins-falling', W('jose2', 'irmãos') + 0.05, -22, dur=1.0, fade_out=0.3)
for c in meta['cuts']:
    if c['type'] == 'cut' and c['t'] < B('joao1') - 0.1: S_(WH + 'quick-game-swish-%d' % (1 + int(c['t'] * 10) % 3), c['t'], -22, dur=0.5, peak_at=True)
S_(C + 'boing-jump-short', 0.05, -20)
S_(I + 'hammer-drop-concrete', W('jose1', 'vendido') + 0.02, -17)
S_(CS + 'paparazzi-shutters-short', W('jose1', 'vendido') + 0.05, -26, dur=0.4)
S_(H + 'surprised-wah-exclamation', W('jose1', 'vendido') + 0.25, -23, dur=0.8)
S_(L + 'evil-man-laugh', W('jose2', 'irmãos') - 0.1, -27, dur=1.0, fade_out=0.3)
for k in range(20): S_(MC + 'coin-drop-clink', W('jose3', 'vinte') - 0.15 + k * 0.055 + 0.2, -24, dur=0.25, pan=-0.3 + 0.03 * k)
S_(MC + 'coins-falling', W('jose3', 'prata') + 0.05, -21, dur=1.0, fade_out=0.3)
S_(MC + 'cash-register-beep', W('jose3', 'prata') + 0.05, -20)
S_(AN + 'goat-bleat', W('jose3', 'prata') + 0.5, -30, dur=0.8)
# 4–5 JOÃO — presents unwrap, the hearts chime; the locust CRUNCH and the gag
S_(T + 'gift-wrap-unwrap', B('joao1') + 0.3, -24, dur=0.8)
S_(NA + 'magic-chime-sparkle', W('joao1', 'generoso') + 0.05, -21, dur=0.9)
S_(L + 'teens-cheering-yeah', W('joao1', 'generoso') + 0.15, -28, dur=0.8, fade_out=0.3)
S_(NW + 'mountain-stream', B('joao2'), -32, dur=END('joao2') - B('joao2'), fade_in=0.2, fade_out=0.3)
S_(H + 'chips-crunch-eating', W('joao2', 'gafanhoto') - 0.02, -16, dur=0.9)
S_(H + 'apple-crunch-bite', W('joao2', 'comia'), -18)
S_(P + 'mouth-bubble-pop', W('joao2', 'mel') + 0.05, -20)
# 6–8 ANTÔNIO — pages flip, crickets of «ninguém sabe»; the saint SPLASHES into the glass; doorbell, kiss, applause
S_(T + 'book-page-flip', B('antonio1') + 0.05, -20)
S_(C + 'crickets-awkward-silence', W('antonio1', 'ninguém') + 0.1, -24, dur=1.6, fade_out=0.4)
S_(WH + 'spinning-fly-by-whoosh', W('antonio2', 'cabeça') - 0.2, -22, dur=0.5, peak_at=True)
S_(C + 'big-water-splash', W('antonio2', 'cabeça') + 0.05, -17)
S_(NA + 'doorbell-ding-dong', W('antonio3', 'marido') - 0.45, -20)
S_(C + 'kiss-smooch', W('antonio3', 'marido') + 0.1, -21)
S_(L + 'small-room-applause', W('antonio3', 'outros') - 0.05, -27, dur=1.0, fade_out=0.3)
# 9–10 FRANCISCO — the beret plop, a bell; the Pope's crowd and the stadium horn on «argentino»
S_(P + 'cork-pop-single', W('francisco1', 'francês') - 0.08, -20)
S_(NA + 'small-hand-bell', W('francisco1', 'francês') + 0.1, -24)
S_(HH + 'church-bell-ringing', B('francisco2'), -30, dur=1.2, fade_out=0.4)
S_(L + 'big-crowd-applause', B('francisco2') + 0.1, -30, dur=1.2, fade_out=0.4)
S_(SG + 'stadium-horn-triple', W('francisco2', 'argentino') - 0.05, -21, dur=1.2, fade_out=0.3)
S_(L + 'protest-crowd-shouting', W('francisco2', 'argentino') + 0.25, -30, dur=0.7, fade_out=0.3)
# 11–12 CARLOS / PAULO — a deep tom for the big man, a squeaky boing for the small one; POOF and the drum joke
S_(I + 'deep-tom-drum-hit', W('carlosPaulo', 'homem'), -17)
S_(C + 'cartoon-boing', W('carlosPaulo', 'pequeno'), -20)
riser(W('homenzinho', 'homenzinho'), 1.0, -22, RS + 'zap-rise-three-tone')
S_(BX + 'flash-powder-poof', W('homenzinho', 'homenzinho') - 0.15, -17, dur=0.6)
S_(C + 'ba-dum-tss-joke-drum', W('homenzinho', 'homenzinho') + 0.6, -22)
# 13–15 PEDRO — the rock thud; the horse neighs, the sword, the cheer; then the STOMACH and the run to the bush
S_(I + 'hammer-drop-concrete', W('pedro1', 'pedra') + 0.02, -17)
S_(AN + 'horse-neigh', W('pedro2', 'proclamou') - 0.1, -20, dur=1.4, fade_out=0.3)
S_(GW + 'sword-unsheathe', W('pedro2', 'proclamou') + 0.15, -21)
S_(L + 'teens-cheering-yeah', W('pedro2', 'independência') + 0.1, -26, dur=1.0, fade_out=0.3)
S_(H + 'stomach-growl-hungry', W('pedro3', 'dor') - 0.1, -14, dur=1.0)
S_(C + 'record-scratch-short', W('pedro3', 'com') - 0.05, -21)
S_(WH + 'rope-whoosh-short', W('pedro3', 'barriga') + 0.2, -20, peak_at=True)
# 16–18 DANIEL — the GAVEL; the fall and the lions growl; then the crickets of the fast
S_(I + 'wood-knock-hit', W('daniel1', 'juiz') + 0.0, -15)
S_(C + 'cartoon-woodblock-knock', W('daniel1', 'juiz') + 0.12, -20)
S_(H + 'boy-scream', W('daniel2', 'Jogaram') + 0.15, -25, dur=0.9, fade_out=0.3)
S_(I + 'body-drop-on-floor', W('daniel2', 'Jogaram') + 0.9, -18)
S_(HH + 'zombie-growl', W('daniel2', 'leões') - 0.1, -20, dur=1.2, fade_out=0.3)
S_(AN + 'angry-cat-hiss-growl', W('daniel2', 'leões') + 0.1, -26, dur=0.8)
S_(C + 'crickets-awkward-silence', W('daniel3', 'jejum') + 0.1, -24, dur=1.2, fade_out=0.4)
S_(C + 'wrong-answer-buzzer', W('daniel3', 'jejum') - 0.02, -24, dur=0.6)
# 19–21 MARCELO — kids laugh at MARQUINHOS; Mars: thunder and boom; the shrink (reverse swoosh) and the pocket pop
S_(C + 'kids-laughing', W('marcelo1', 'Marquinhos') + 0.1, -26, dur=1.2, fade_out=0.3)
riser(W('marcelo2', 'Marte'), 1.2, -21)
S_(BX + 'thunder-crack-boom', W('marcelo2', 'Marte') - 0.05, -16, dur=1.4, fade_out=0.5)
S_(BX + 'deep-bass-boom', W('marcelo2', 'Marte') - 0.03, -17)
S_(WH + 'mega-swoosh-reverse', B('marcelo3') + 0.1, -21, dur=1.2)
S_(NA + 'magic-chime-sparkle', W('marcelo3', 'guerra') - 0.1, -24, dur=0.8)
S_(P + 'mouth-pop', W('marcelo3', 'bolso') + 0.05, -18)
# 22–24 RAIMUNDO — the idea ding; the typewriter of the poem and its bell on «rima»; the paper crumple on «solução»
S_(NA + 'idea-ding', W('raimundo1', 'sábio') + 0.02, -20)
for k in range(9): S_(T + 'typewriter-key', B('raimundo2') + 0.15 + k * 0.11, -24, pan=-0.2 + 0.05 * k)
for k in range(6): S_(T + 'typewriter-key', W('raimundo2', 'chamasse') + k * 0.11, -24, pan=0.1 - 0.05 * k)
S_(T + 'typewriter-bell', W('raimundo2', 'rima') + 0.02, -20)
S_(T + 'paper-crumple', W('raimundo3', 'solução') - 0.1, -19, dur=0.8)
S_(C + 'wrong-answer-buzzer', W('raimundo3', 'solução') + 0.1, -25, dur=0.6)
# 25–26 GUILHERME — the falling whistle and the helmet CLANG; the church bell, the lid springing, the monks
S_(WH + 'slow-motion-whoosh', W('guilherme1', 'capacete') - 0.5, -24, dur=0.5)
S_(I + 'heavy-metal-impact', W('guilherme1', 'capacete') - 0.02, -15)
S_(I + 'iron-bar-drop-clang', W('guilherme1', 'capacete') + 0.1, -22)
S_(HH + 'church-bell-ringing', W('guilherme2', 'enterro') - 0.1, -26, dur=1.4, fade_out=0.4)
for k in range(4): S_(I + 'wood-knock-hit', W('guilherme2', 'coube') + k * 0.33, -21 - k, pan=-0.3 + 0.2 * k)
S_(C + 'cartoon-boing-bounce', W('guilherme2', 'caixão') + 0.05, -19)
# 27–29 OS FORTES — the stadium horn, the barbell clank, the roar, the fanfare; the ARDOs fly to a gong
S_(SG + 'stadium-horn-triple', W('fortes', 'fortes') - 0.1, -22, dur=1.0, fade_out=0.3)
S_(I + 'iron-bar-drop-clang', W('ardo1', 'urso') + 0.1, -21)
S_(HH + 'zombie-growl', W('ardo1', 'leão') + 0.05, -23, dur=0.9, fade_out=0.3)
S_(RG + '8-bit-victory-fanfare', W('ardo1', 'poderoso') - 0.05, -27, dur=0.9, fade_out=0.3)
riser(W('ardo2', 'forte'), 1.6, -20)
S_(I + 'big-gong-hit', W('ardo2', 'forte') - 0.03, -18, dur=1.6, fade_out=0.5)
# 30–32 FECHO — the crowd cheers, then the callback: VENDIDOS slam (boom, cymbal, register), and the question
S_(L + 'big-crowd-applause', W('milhoes4', 'milhões') - 0.1, -28, dur=2.0, fade_out=0.6)
riser(W('vendidos', 'vendidos'), 1.8, -20)
S_(I + 'hammer-drop-concrete', W('vendidos', 'vendidos') - 0.05, -17)
S_(BX + 'deep-bass-boom', W('vendidos', 'vendidos') - 0.05, -17)
S_(I + 'cymbal-crash-hit', W('vendidos', 'vendidos') - 0.05, -23, dur=1.0, fade_out=0.4)
S_(MC + 'cash-register-beep', W('vendidos', 'vendidos') + 0.2, -22)
S_(P + 'suction-cup-pop', W('pergunta4', 'qual') + 0.05, -20)
S_(NA + 'notification-ping-1', W('pergunta4', 'nome') + 0.05, -20)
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
