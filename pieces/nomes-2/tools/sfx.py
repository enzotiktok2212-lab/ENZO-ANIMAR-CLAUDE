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
DUR = 99.0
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
def S_(name, t, db=-14.0, **k):
    SCENE_T.append(t); place(name, t, db, **k)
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

# ---------------------------------------------------------------- scene sounds «Nomes 2» (few, spaced, soft; each placed on its word)
S_(WH + 'mega-swoosh', 0.1, -19, dur=0.7, peak_at=True)
# 1–4 JÉSSICA: the Venice canal at night; the wanted poster slaps on «ladra»; gold coins; the monkey screeches
bed(NW + 'small-waves-on-beach', 0.0, 3.4, -33)
S_(T + 'paper-tear', WT('ladra', 2.8) - 0.05, -20, dur=0.6)
S_(MC + 'coins-handful', WT('ouro', 5.8) - 0.05, -20, dur=0.9, fade_out=0.3)
S_(C + 'record-scratch-short', WT('pai', 6.6) + 0.05, -22)
S_(NA + 'magic-chime-sparkle', WT('anel', 7.8) - 0.05, -24, dur=0.8)
S_(AN + 'parrot-chirp', WT('macaco', 8.9) + 0.05, -24, dur=0.7)
# 5–7 MARIA: bitter coffee — the sip and the cough; the counter; the stamp
S_(DH + 'water-pour-into-mug', WT('Maria', 11.8) - 0.3, -27, dur=0.9, fade_out=0.3)
S_(H + 'man-cough', WT('amarga', 12.8) + 0.1, -22, dur=0.7)
for k in range(4): S_(UI + 'ui-scroll-tick', WT('doze', 14.1) + k * 0.22, -23)
S_(I + 'hammer-nail-hit', WT('todas', 16.0) + 0.05, -20)
# 8–10 JOSÉ: babies giggle in the nursery, the stork's flap; carnival crowd; the gift pops
S_(C + 'baby-giggle', WT('Deus', 18.2) + 0.1, -24, dur=1.0, fade_out=0.3)
S_(WH + 'wings-flap-whoosh', WT('mais', 19.1) - 0.2, -22)
S_(L + 'teens-cheering-yeah', WT('Brasil', 20.6), -27, dur=1.2, fade_out=0.4)
S_(MC + 'cash-register-beep', WT('milhões', 21.9) + 0.6, -22)
S_(P + 'champagne-cork-pop', WT('brinde', 24.9) - 0.05, -18)
# 11–12 ANA: the shop door chime; the register says R$ 0,00
S_(NA + 'shop-door-chime', WT('Ana', 25.8) - 0.1, -24, dur=1.0, fade_out=0.3)
S_(MC + 'cash-register-scan-beep', WT('pagou', 29.5) + 0.05, -22)
S_(NA + 'success-chime', WT('graça', 31.5) + 0.05, -23)
# 13–14 JOÃO: the judge's gavel; grandma whistles, «shh»
S_(I + 'wood-knock-hit', WT('perdoou', 33.3) - 0.05, -18)
S_(C + 'crickets-awkward-silence', WT('família', 35.1), -26, dur=1.0, fade_out=0.4)
S_(H + 'shush-quiet-please', WT('contou', 35.9) - 0.05, -22, dur=0.8)
# 15–17 ANTÔNIO: the book thuds open; the romans shrug (ba-dum); the marble flex — gong
S_(T + 'book-page-flip', WT('ninguém', 38.3) - 0.1, -19)
S_(C + 'ba-dum-tss-joke-drum', WT('sabiam', 40.9) + 0.25, -25)
S_(I + 'gong-strike', WT('Hércules', 44.7) + 0.05, -26, dur=1.2, fade_out=0.5)
# 18–20 PEDRO: waves on the lake; the rooster crows; the stone turns to jelly
bed(NW + 'small-waves-on-beach', 45.5, 50.5, -32)
S_(NA + 'wind-chime-sparkle', WT('pedra', 50.0) - 0.05, -23, dur=1.0)
bed(NW + 'fireplace-crackling', 50.6, 54.0, -32)
for k, w in enumerate(['negou', 'três', 'vezes']): S_(I + 'light-hit-tap', WT(w, 53.0) + 0.02, -22, pan=-0.3 + 0.3 * k)
S_(AN + 'rooster-crowing', WT('vezes', 53.6) + 0.2, -28, dur=1.0, fade_out=0.4)
S_(C + 'slime-squish', WT('amolece', 55.2) + 0.05, -20)
# 21–22 MARCOS: the war drum and the sword; the glass door bonk, then the war horn
S_(GW + 'sword-unsheathe', WT('Marte', 57.2) - 0.05, -23)
S_(I + 'deep-tom-drum-hit', WT('guerra', 58.5) - 0.02, -18)
S_(C + 'cartoon-woodblock-knock', WT('porta', 61.3) + 0.05, -21)
S_(SG + 'stadium-horn-triple', WT('guerra', 62.4) - 0.05, -28, dur=1.0, fade_out=0.3)
# 23–25 ANDRÉ / ANDERSON: the weight drops; the photo flash; the fall in the sand
S_(I + 'iron-bar-drop-clang', WT('macho', 64.3) + 0.05, -22)
S_(CS + 'old-flash-camera', WT('filho', 66.5) - 0.02, -21)
S_(C + 'body-fall-thud', WT('macho', 70.8) + 0.15, -19)
S_(C + 'kids-laughing', WT('macho', 70.8) + 0.45, -29, dur=0.9, fade_out=0.3)
# 26 the vault: heavy door, suspense
S_(I + 'metal-gate-slam', WT('dinheiro', 73.1) - 0.05, -22)
S_(HH + 'heartbeat-slow', WT('nenhum', 74.0) - 0.1, -10, dur=1.2, fade_out=0.3)
# 27–29 RODRIGO: the fanfare; the throne; the war is lost — the crown clangs to the ground
S_(RG + '8-bit-victory-fanfare', WT('famoso', 76.3) - 0.05, -26, dur=1.2, fade_out=0.3)
S_(I + 'bell-impact-heavy', WT('visigodos', 79.0) - 0.05, -27, dur=1.0, fade_out=0.4)
S_(C + 'fail-buzzer-toy', WT('perdeu', 80.9) - 0.05, -22)
S_(I + 'tin-can-drop', WT('só', 83.3), -22)
# 30–33 RICARDO: the gold rain; the tower — the bars rattle, the keys jingle; the counter; the people pay
S_(MC + 'coins-falling', WT('rico', 85.7) - 0.05, -19, dur=1.0, fade_out=0.3)
S_(HH + 'howling-wind-chimney', WT('Coração', 87.3) - 0.3, -32, dur=1.5, fade_out=0.5)
S_(I + 'metal-gate-slam', WT('sequestrado', 88.5) - 0.02, -24)
for k in range(5): S_(MC + 'coin-drop-clink', WT('cento', 90.7) + k * 0.35, -25, pan=-0.3 + 0.15 * k)
S_(MC + 'cash-register-beep', WT('prata', 92.6), -22)
S_(H + 'tired-sigh', WT('povo', 95.6) - 0.05, -22)
# 34 the question: the name tag sticks, the comment pops
S_(P + 'suction-cup-pop', WT('nome', 96.3) + 0.05, -21)
S_(NA + 'notification-ping-1', WT('Comenta', 96.8) + 0.05, -21)
S_(NA + 'question-prompt', WT('embaixo', 97.3) + 0.3, -21)

# ---------------------------------------------------------------- transitions: SOFT airy swishes, one family per transition type
POOL = {
    'air':   [WH + 'air-whoosh', WH + 'air-swipe-whoosh', WH + 'soft-sheet-whoosh'],
    'wood':  [WH + 'wooden-stick-whoosh', WH + 'bamboo-swoosh-light', WH + 'bamboo-swing-whoosh'],
    'wing':  [WH + 'wings-flap-whoosh', WH + 'rope-whoosh-short', WH + 'slow-motion-whoosh'],
    'game':  [WH + 'quick-game-swish-1', WH + 'quick-game-swish-2', WH + 'quick-game-swish-3'],
    'tube':  [WH + 'metal-tube-whoosh-deep', WH + 'sci-fi-fly-by-whoosh'],
    'click': [UI + 'ui-click-soft', UI + 'ui-open', UI + 'trackpad-click'],
}
def have(n): return os.path.exists('sfx/' + n.replace('/', '--') + '.flac') or (LIB and os.path.exists(os.path.join(LIB, n + '.wav')))
POOL = {k: [n for n in v if have(n)] for k, v in POOL.items()}
POOL = {k: v for k, v in POOL.items() if v}
BY_TYPE = {'zoom': ['tube'], 'zoomOut': ['tube'], 'whipL': ['air'], 'whipR': ['air'], 'slideUp': ['wood'], 'slideDown': ['wood'], 'iris': ['click'], 'radial': ['wing'], 'wipe': ['air'], 'flip': ['game'], 'blinds': ['click'], 'bounce': ['game'], 'drop': ['wood']}
LEVEL = {'air': -22, 'wood': -23, 'wing': -24, 'game': -24, 'tube': -24, 'click': -23}
rng = random.Random(51)
last = []; lastT = -9; skipped = 0
for c in meta['cuts']:
    t = c['t']
    if any(abs(t - s) < 0.4 for s in SCENE_T) or t - lastT < 1.2: skipped += 1; continue
    fams = [f for f in BY_TYPE.get(c['type'], ['air']) if f in POOL] or ['air']
    cands = [s for f in fams for s in POOL.get(f, [])]
    fam_of = {s: f for f, L_ in POOL.items() for s in L_}
    rng.shuffle(cands)
    pick = next((s for s in cands if s not in last), cands[0])
    last.append(pick); last[:] = last[-4:]; lastT = t
    place(pick, t, LEVEL.get(fam_of[pick], -23) + rng.uniform(-1.0, 0.5), dur=0.7, fade_out=0.15, pan=rng.uniform(-0.3, 0.3), peak_at=True)
print(f'transitions: {len(meta["cuts"])} cuts, {skipped} left silent')

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
