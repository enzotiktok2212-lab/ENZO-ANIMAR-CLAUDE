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
DUR = 106.6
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

# ---------------------------------------------------------------- scene sounds «Nomes 1» (few, spaced, soft; each placed on its word)
S_(WH + 'mega-swoosh', 0.15, -17, dur=0.7, peak_at=True); S_(BX + 'deep-bass-boom', 0.25, -17)
# 1–2 MARIA: market birds; the bite; the rain cloud; the cat hisses
bed(AN + 'songbird-chirp', 0.0, WT('você', 1.6), -30)
S_(H + 'apple-crunch-bite', WT('Maria', 0.9) + 0.05, -15)
S_(C + 'rubber-toy-squeak-honk', WT('amarga', 2.2) - 0.05, -21)
bed(NW + 'rain-on-umbrella', WT('você', 1.6), WT('E', 3.0), -30, fade=0.2)
S_(AN + 'angry-cat-hiss-growl', WT('amarga', 2.2) + 0.5, -24, dur=0.7, fade_out=0.25)
# 3 the scholar: the heavy book opens
S_(T + 'book-page-flip', WT('significa', 5.5) - 0.1, -17)
# 4 the storm: thunder on «pior»
S_(BX + 'thunder-crack-boom', WT('pior', 7.6) - 0.05, -19, dur=1.5, fade_out=0.6)
# 5 the trip: whistle-twang, the fall, eggs crack
S_(C + 'cartoon-twang', WT('perna', 10.8) - 0.15, -19)
S_(C + 'body-fall-thud', WT('perna', 10.8) + 0.25, -17); S_(I + 'plate-smash-hit', WT('perna', 10.8) + 0.45, -24)
# 6 the sofa: all point — a comic «ding»
S_(NA + 'idea-ding', WT('um', 13.1) - 0.05, -20)
# 7–9 JOSÉ: the light beam sparkle on «mais um»; the counter + crowd; the gift pops, the baby giggles
S_(NA + 'wind-chime-sparkle', WT('mais', 15.3) - 0.1, -20, dur=1.2)
S_(L + 'crowd-chatter-walla', WT('Brasil', 17.0) - 0.2, -27, dur=2.2, fade_in=0.3, fade_out=0.5)
S_(MC + 'cash-register-beep', WT('milhões', 18.3) - 0.05, -21)
S_(P + 'champagne-cork-pop', WT('brinde', 21.4) - 0.05, -17); S_(C + 'baby-giggle', WT('brinde', 21.4) + 0.35, -21, dur=1.0, fade_out=0.3)
# 10–11 JOÃO: the chapel bell; the priest gasps; the family whistles, grandma shh
S_(HH + 'church-bell-ringing', WT('João', 21.9) + 0.05, -26, dur=1.3, fade_out=0.5)
S_(H + 'surprised-wah-exclamation', WT('perdoou', 23.1) + 0.1, -22)
S_(H + 'shh-short', WT('contou', 25.8) - 0.05, -18)
# 12–13 CTA: notification pings on the tags; Zé's phone buzzes, record scratch on «pais»
for k, t in enumerate([WT('marca', 29.7), WT('aqui', 30.2) + 0.1, WT('Ele', 30.6) - 0.1]): S_(NA + ['notification-ping-1', 'notification-ping-3', 'message-received-tone'][k], t, -22, pan=-0.3 + 0.3 * k)
S_(C + 'record-scratch-short', WT('fizeram', 32.4) - 0.05, -19)
# 14–16 FRANCISCO: pigeons + the plaque flips; coins in the shop, a trumpet «oh là là»; the gold bag drops, birds sing
S_(AN + 'blackbird-song', WT('Porque', 33.0), -29, dur=2.0, fade_out=0.6)
S_(T + 'page-turn', WT('João', 35.6) - 0.1, -17)
S_(MC + 'coins-jingle', WT('rico', 37.4) - 0.1, -21, dur=0.8)
S_(C + 'party-horn-short', WT('francesinho', 38.9) + 0.1, -21)
S_(MC + 'coins-falling', WT('largou', 40.8) + 0.05, -18, dur=1.0, fade_out=0.3)
S_(AN + 'parrot-chirp', WT('pobre', 42.8) - 0.1, -24, dur=0.7)
# 17–18 CARLOS: the herald's fanfare; crown falls, «vendido» hammer, the moth out of the empty pocket
S_(RG + '8-bit-victory-fanfare', WT('Carlos', 43.4) - 0.05, -25, dur=1.2, fade_out=0.3)
S_(C + 'frying-pan-bonk', WT('título', 47.0) + 0.05, -20)
S_(I + 'hammer-nail-hit', WT('terra', 47.9) + 0.05, -20)
S_(C + 'crickets-awkward-silence', WT('dinheiro', 48.8) + 0.15, -24, dur=1.0, fade_out=0.4)
# 19–22 PAULO: tiptoe stretch squeak; the horse gallops (neigh); pen scratch; the dunk + buzzer
S_(C + 'squeaky-toy-squeeze', WT('pequeno', 50.7) - 0.05, -20)
S_(AN + 'horse-neigh', WT('apóstolo', 51.3) + 0.2, -25, dur=1.2, fade_out=0.4)
S_(T + 'typewriter-key', WT('trocou', 53.8) + 0.1, -20)
S_(SG + 'ball-hits-wall', WT('metros', 57.9) - 0.05, -18)
S_(C + 'fail-buzzer-toy', WT('errado', 59.2) - 0.05, -20)
# 23–24 BRUNO: the forest at dusk, an owl; the bear roars on «urso», the villagers scream and run
bed(NW + 'forest-birds-ambience', WT('Bruno', 59.7), WT('Eduardo', 65.3), -32)
S_(AN + 'owl-hoot', WT('marrom', 60.8) - 0.1, -24, dur=1.0)
S_(HH + 'monster-grunt', WT('urso', 63.1) - 0.05, -17, dur=1.0, fade_out=0.3)
S_(H + 'girl-scream', WT('falava', 64.0), -27, dur=0.7, fade_out=0.25)
# 25–27 EDUARDO: the iron gate creaks open, gold shimmer; the portrait counter ticks; the app error, the empty piggy bank
S_(I + 'metal-gate-slam', WT('Eduardo', 65.3) - 0.05, -22)
S_(MC + '8-bit-coin-cluster', WT('riqueza', 66.9) - 0.05, -22)
for k in range(4): S_(UI + 'ui-scroll-tick', WT('oito', 68.0) + k * 0.2, -22)
S_(NA + 'error-buzz', WT('negativo', 71.6) - 0.05, -21)
S_(MC + 'coin-drop-clink', WT('negativo', 71.6) + 0.5, -21)
# 28–30 MATEUS: the heavenly choir sparkle; coins weighed, the stamp; the official rubs his hands — evil laugh
S_(NA + 'magic-chime-sparkle', WT('presente', 73.5) - 0.1, -20, dur=1.0)
S_(MC + 'casino-chips-stack', WT('impostos', 76.1) - 0.1, -20)
S_(T + 'office-stapler', WT('impostos', 76.1) + 0.45, -20)
S_(L + 'evil-man-laugh', WT('governo', 78.1) + 0.1, -25, dur=1.0, fade_out=0.3)
# 31 PRÓXIMO: suspense — a slow heartbeat, the servants whisper
place(HH + 'heartbeat-slow', WT('próximo', 79.0) - 0.1, -4, dur=WT('Cláudio', 81.7) - WT('próximo', 79.0), fade_out=0.15)
S_(HH + 'creepy-whisper', WT('coragem', 80.3) - 0.1, -26, dur=0.9, fade_out=0.3)
# 32–33 CLÁUDIO: the limping step-tock; the dog yips; the fanfare for the emperor, a gasp on «verdade»
for k in range(3): S_(C + 'cartoon-tiptoe-woodblock', WT('Cláudio', 81.7) + 0.15 + k * 0.62, -24, dur=0.25)
S_(AN + 'small-dog-bark', WT('manco', 82.7) + 0.2, -26, dur=0.5)
S_(SG + 'stadium-horn-triple', WT('imperador', 83.7) - 0.05, -28, dur=1.0, fade_out=0.3)
S_(L + 'small-audience-applause', WT('Roma', 84.8) - 0.1, -29, dur=0.9, fade_out=0.4)
S_(H + 'surprised-wah-exclamation', WT('verdade', 86.1) - 0.05, -23)
# 34 TIAGO unmasked: night street; the hood whoosh, a sparkle wink
S_(WH + 'soft-sheet-whoosh', WT('Tiago', 88.6) - 0.15, -19)
S_(NA + 'success-chime', WT('Tiago', 88.6) + 0.15, -23)
# 35 the road to Santiago: the signpost flips twice
S_(UI + 'ui-switch-on', WT('virou', 89.9) + 0.05, -20); S_(UI + 'ui-switch-off', WT('Jacó', 92.1) - 0.1, -20)
S_(AN + 'goat-bleat', WT('Santiago', 90.4) + 0.3, -29, dur=0.6)
# 36 JACÓ trips ESAÚ: the camel; the twang, the fall, the bowl clang
S_(SG + 'referee-whistle', WT('exatamente', 94.4) - 0.05, -26, dur=0.5)
S_(C + 'cartoon-twang-2', WT('perna', 96.4) - 0.25, -20)
S_(I + 'body-drop-on-floor', WT('perna', 96.4) + 0.15, -17); S_(I + 'tin-can-drop', WT('perna', 96.4) + 0.4, -23)
# 37 the office: the warning bell; the colleague's coffee
S_(NA + 'counter-bell-ding', WT('Cuidado', 97.1) - 0.05, -20)
S_(C + 'evil-villain-laugh', WT('Tiago', 98.2) + 0.25, -27, dur=0.8, fade_out=0.3)
# 38 MARIA amada: garden birds; hearts pop on «amada», a happy «aww» crowd
S_(AN + 'songbird-chirp', WT('Maria', 99.0), -28, dur=1.5, fade_out=0.5)
for k in range(3): S_(P + 'pluck-pop', WT('amada', 101.2) + k * 0.18, -21, pan=-0.3 + 0.3 * k)
S_(L + 'teens-cheering-yeah', WT('amada', 101.2) + 0.5, -27, dur=0.8, fade_out=0.3)
# 39 the question: the quill scribbles, drum roll is in the music; a final «ding» on «dizer»
S_(T + 'slow-keyboard-typing', WT('escreve', 102.6) + 0.1, -27, dur=0.9, fade_out=0.3)
S_(C + 'cartoon-boing', WT('embaixo', 103.7) + 0.1, -22)
S_(NA + 'question-prompt', WT('dizer', 105.4) + 0.3, -20)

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
BY_TYPE = {'glide': ['air'], 'glideR': ['air'], 'dissolve': ['wing'], 'zoomThru': ['tube'], 'rise': ['wood'], 'glow': ['wing'], 'tiltSwap': ['game'], 'iris': ['click']}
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
