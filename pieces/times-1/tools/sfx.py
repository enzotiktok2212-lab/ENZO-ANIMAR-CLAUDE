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
DUR = 79.0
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

# ---------------------------------------------------------------- scene sounds «Times 1»
# three kinds: REAL sounds of what happens (wind, coins, crunch, gavel, lions, helmet…), CARTOON accents on the jokes,
# and DRAMA (risers into a hit, booms) on the big moments. Each is placed on its word.
def riser(t_hit, d, db=-22, name=RS + 'shepard-tone-tension-rise'):
    """a riser that ENDS on t_hit (its last d seconds), fading in"""
    x = load(name); L = len(x) / SR; st = max(0.0, L - d - 0.05)
    place(name, t_hit - (L - st), db, start=st, fade_in=min(0.6, d * 0.6), fade_out=0.05)
def WX(sc, w, nth=0):
    """like W, but the whole word must match (so «vó» is not «você»)"""
    t0 = B(sc); k = 0
    for x in words:
        if x['t0'] >= t0 - 0.05 and _n(x['w']) == _n(w):
            if k == nth: return x['t0']
            k += 1
    raise KeyError(w)
# «Times 1» — a stadium bed under the whole video (crowd walla, low), the referee whistle at the start, and on every
# team the sound of its joke, on its word.
bed(L + 'crowd-chatter-walla', 0.0, DUR, -36, fade=0.8)
S_(SG + 'referee-whistle', 0.02, -18, dur=0.8)
S_(WH + 'mega-swoosh', 0.05, -20, dur=0.6)
# PALMEIRAS — crowd cheer on the name, a boing-pop as the palm tree shoots up; the rope creak; the Mundial: buzzer + crowd «uuuh»
S_(C + 'crowd-cheer-yeah', W('palm1', 'Palmeiras') - 0.05, -22, dur=1.0, fade_out=0.3)
S_(C + 'record-scratch-short', W('palm1', 'você') - 0.05, -22)
S_(C + 'cartoon-boing', W('palm1', 'árvore') - 0.03, -18, dur=0.8)
S_(NW + 'forest-birds-ambience', W('palm1', 'árvore') + 0.2, -28, dur=1.0, fade_out=0.4)
S_(H + 'cry-of-pain-argh', W('palm2', 'não') + 0.1, -28, dur=0.6)
S_(HH + 'creaking-door-slow', W('palm2', 'lugar') - 0.1, -28, dur=0.9, fade_out=0.3)
S_(C + 'wrong-answer-buzzer', W('palm2', 'Mundial') + 0.05, -20, dur=0.8)
S_(L + 'delirious-laugh', W('palm2', 'Mundial') + 0.4, -30, dur=0.8, fade_out=0.3)
# SÃO PAULO — shrinking: a squeaky toy; the throne fanfare and the rivals laugh
S_(C + 'squeaky-toy-squeeze', W('spfc1', 'pequeno') + 0.02, -18)
S_(P + 'mouth-pop', W('spfc1', 'pequeno') + 0.35, -22)
S_(RG + '8-bit-victory-fanfare', W('spfc2', 'chama') - 0.05, -24, dur=0.9, fade_out=0.3)
S_(L + 'evil-man-laugh', W('spfc2', 'Soberano') + 0.2, -26, dur=1.0, fade_out=0.3)
S_(C + 'kids-laughing', W('spfc2', 'Soberano') + 0.3, -28, dur=1.0, fade_out=0.3)
# CORINTHIANS — teacup England: a polite applause; the ball kick; R$ 0 = cash register; today: coins pour out, the gavel of debt
S_(L + 'small-room-applause', W('cor1', 'inglês') + 0.05, -30, dur=0.8, fade_out=0.3)
S_(I + 'light-hit-tap', W('cor1', 'jogava') + 0.05, -20)
S_(MC + 'cash-register-beep', W('cor1', 'graça') + 0.02, -20)
S_(MC + 'coins-falling', W('cor2', 'caro') - 0.05, -20, dur=1.0, fade_out=0.3)
S_(L + 'protest-crowd-shouting', W('cor2', 'deve') + 0.05, -26, dur=1.2, fade_out=0.4)
S_(I + 'iron-bar-drop-clang', W('cor2', 'todo') + 0.05, -22)
# SANTOS — a choir-like chime on the halos; the spotlight boom, fireworks and the crowd for Pelé
S_(NA + 'magic-chime-sparkle', W('san1', 'santos', 1) - 0.02, -18, dur=1.0)
S_(NA + 'wind-chime-sparkle', W('san1', 'santos', 1) + 0.3, -24, dur=0.9)
S_(HH + 'church-bell-ringing', W('san2', 'mesmo') - 0.05, -30, dur=1.0, fade_out=0.4)
S_(BX + 'deep-bass-boom', W('san2', 'um') - 0.02, -20)
S_(BX + 'firecracker-pop', W('san2', 'Pelé') + 0.15, -22)
S_(L + 'big-crowd-applause', W('san2', 'Pelé') + 0.05, -24, dur=1.2, fade_out=0.4)
# FLAMENGO — the flamingo… buzzer X; the Dutchman: clogs on wood; the biggest crowd ROARS, stadium horn
S_(AN + 'songbird-chirp', B('fla1') + 0.1, -26, dur=0.7)
S_(C + 'wrong-answer-buzzer', W('fla1', 'não') + 0.05, -21, dur=0.6)
S_(C + 'cartoon-woodblock-knock', W('fla1', 'holandês') + 0.05, -18)
S_(C + 'cartoon-tiptoe-woodblock', W('fla1', 'holandês') + 0.3, -24, dur=0.8)
S_(SG + 'stadium-horn-triple', W('fla2', 'maior') - 0.05, -24, dur=1.0, fade_out=0.3)
S_(L + 'theatre-applause-300-people', W('fla2', 'torcida') + 0.05, -26, dur=1.6, fade_out=0.5)
S_(C + 'party-horn-blower', W('fla2', 'gringo') + 0.05, -20)
# VASCO — the beret plop; «vice»: rival laughs, the medal clink, sad trombone-ish buzzer
S_(P + 'drop-pop', W('vas1', 'basco') + 0.05, -18)
S_(C + 'kids-laughing', W('vas2', 'jura') + 0.1, -28, dur=1.0, fade_out=0.3)
S_(MC + 'coin-drop-clink', W('vas2', 'vice') + 0.05, -18)
S_(C + 'fail-buzzer-toy', W('vas2', 'vice') + 0.3, -22, dur=0.8)
# BOTAFOGO — the broadside: fire whoomp + booms; 2023: the table burns (fire crackle), the fall: tire screech, crying
S_(BX + 'fire-ignition-whoomp', W('bot1', 'fogo') - 0.03, -16)
S_(BX + 'thunder-crack-boom', W('bot1', 'fogo') + 0.15, -22, dur=0.8)
S_(NW + 'ocean-waves', B('bot1'), -32, dur=1.8, fade_out=0.4)
S_(NA + 'success-chime', W('bot2', '2023') + 0.05, -24)
S_(NW + 'big-fire-burning', W('bot2', 'fogo') - 0.05, -24, dur=1.4, fade_out=0.4)
S_(VH + 'tire-screech', W('bot2', 'liderança') + 0.02, -22, dur=0.8)
S_(H + 'baby-crying', W('bot2', 'liderança') + 0.4, -30, dur=0.8, fade_out=0.3)
# GRÊMIO — the Latin book; «colinho»: a baby giggle, squeaky toy, a kiss
S_(T + 'book-page-flip', W('gre1', 'latim') - 0.05, -18)
S_(NA + 'idea-ding', W('gre1', 'colo') + 0.02, -20)
S_(L + 'baby-amused-giggle', W('gre2', 'Gremista') + 0.1, -24, dur=0.9, fade_out=0.3)
S_(C + 'baby-toy-squeak', W('gre2', 'colinho') + 0.02, -18)
S_(C + 'kiss-smooch', W('gre2', 'colinho') + 0.35, -20)
# INTERNACIONAL — fans pop in one by one (pops), applause; 2016: rain and thunder, the SÉRIE B sign lands with a clang
for k in range(5): S_(P + 'pluck-pop', W('int1', 'time') + k * 0.18, -22)
S_(L + 'outdoor-show-applause', W('int1', 'nações') + 0.05, -26, dur=1.0, fade_out=0.3)
S_(NW + 'heavy-summer-rain', B('int2'), -30, dur=3.4, fade_out=0.5)
S_(NW + 'distant-thunder-rumble', W('int2', 'nova') - 0.1, -24, dur=1.0, fade_out=0.3)
S_(I + 'metal-gate-slam', W('int2', 'Série') + 0.02, -18, dur=0.7)
# MINAS — the rooster crows on «Galo», a growl-ish hiss on «Raposa»; lunch: stomach growl, fork clink, the rooster flees screaming
S_(AN + 'rooster-crowing', W('min1', 'Galo') + 0.02, -18, dur=1.1, fade_out=0.3)
S_(AN + 'angry-cat-hiss-growl', W('min1', 'Raposa') + 0.02, -22, dur=0.7)
S_(H + 'stomach-growl-hungry', W('min2', 'raposa') + 0.05, -20, dur=0.8)
S_(DH + 'glass-clink-cheers', W('min2', 'contra') + 0.02, -22)
S_(I + 'plate-smash-hit', W('min2', 'almoço') + 0.05, -22)
S_(H + 'boy-scream', W('min2', 'almoço') + 0.25, -26, dur=0.7)
S_('meta:FEETHmn_ShoeWoodRun_OS_01', W('min2', 'almoço') + 0.2, -22, dur=0.8)
# CORITIBA — every araucária pops up (wood knocks), birds; «coxa-branca!» the jeer, then the crowd LOVES it
for k in range(6): S_(I + 'wood-knock-hit', W('cfc1', 'muito') + k * 0.12, -22)
S_(NW + 'forest-birds-ambience', W('cfc1', 'pinheiro'), -26, dur=1.0, fade_out=0.4)
S_(L + 'protest-crowd-shouting', B('cfc2') + 0.05, -28, dur=0.9, fade_out=0.3)
S_(C + 'record-scratch', W('cfc2', 'xingamento') + 0.05, -22, dur=0.6)
S_(C + 'crowd-cheer-yeah', W('cfc2', 'adorou') - 0.05, -20, dur=1.0, fade_out=0.3)
# CEARÁ — the parrot sings; «Vovô»: an old cough, the cane, then the crowd cheers
S_(AN + 'parrot-chirp', W('cea1', 'canto') + 0.02, -18, dur=1.0, fade_out=0.3)
S_(AN + 'blackbird-song', W('cea1', 'papagaio') + 0.05, -24, dur=0.9, fade_out=0.3)
S_(H + 'man-cough', W('cea2', 'apelido') + 0.1, -22, dur=0.7)
S_(C + 'cartoon-boing-bounce', W('cea2', 'Vovô') - 0.02, -20)
S_(L + 'teens-cheering-yeah', W('cea2', 'Vovô') + 0.2, -26, dur=0.8, fade_out=0.3)
# FLUMINENSE — waves on the Rio beach, a proud fanfare on «Rio»; «único»: the rivals arrive (footsteps), a record scratch
S_(NW + 'small-waves-on-beach', B('flu1'), -30, dur=2.6, fade_out=0.5)
S_(NA + 'magic-chime-sparkle', W('flu1', 'Rio') + 0.02, -22)
for k in range(3): S_('meta:FEETHmn_ShoeWoodWalk_OS_01', W('flu2', 'como') + 0.2 + k * 0.12, -24, dur=0.3)
S_(C + 'record-scratch-short', W('flu2', 'único') - 0.05, -20)
# FECHO — pops on árvore / holandês / papagaio; the tiny king: squeak + rimshot; «Comenta»: notification ping + horn
for w in ('árvore', 'holandês', 'papagaio'): S_(P + 'cork-pop-single', W('fim1', w) + 0.02, -20)
S_(AN + 'parrot-chirp', W('fim1', 'papagaio') + 0.15, -26, dur=0.6)
S_(C + 'squeaky-toy-squeeze', W('fim2', 'pequeno') + 0.02, -21)
S_(C + 'rimshot-joke-drum-fill', W('fim2', 'soberano') + 0.25, -21, dur=1.0)
S_(NA + 'notification-ping-1', W('pergunta', 'Comenta') + 0.05, -18)
S_(C + 'stadium-air-horn-blast', W('pergunta', 'time') + 0.1, -22, dur=0.9, fade_out=0.3)
S_(L + 'big-crowd-applause', W('pergunta', 'Comenta') + 0.2, -26, dur=1.6, fade_out=0.6)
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
