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
DUR = 73.4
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

# ---------------------------------------------------------------- scene sounds (few, spaced, each recording once)
# the opening punch-in zoom: a fast whoosh into a deep drum hit
S_(WH + 'mega-swoosh', 0.18, -13, dur=0.6, peak_at=True); S_(I + 'deep-tom-drum-hit', 0.27, -12)
# 1 JÚNIOR: the kitchen fire; the father pops in; «OI? OI?»; the ruffle sparkle
bed(NW + 'fireplace-crackling', 0.0, B('espelho'), -29)
S_(P + 'cork-pop-double', W('doisJoao', 'dois') - 0.05, -13)
S_(C + 'cartoon-boing-short', W('doisJoao', 'casa') + 0.05, -15)
S_(NA + 'wind-chime-sparkle', W('maisNovo', 'novo') - 0.1, -17, dur=1.0)
# 2 JESUS: «Lembra?» question sting; the baptism water; the crossed-out father; the high five; the stamp
S_(NA + 'question-prompt', W('espelho', 'Lembra') + 0.05, -15)
S_(DH + 'water-pour-into-mug', W('batismo', 'batismo') - 0.15, -17, dur=1.0, fade_out=0.3)
S_(C + 'fail-buzzer-toy', W('batismo', 'pai') - 0.02, -17)
S_(C + 'face-slap', W('ruaJesus', 'nenhum') - 0.05, -12)
S_(I + 'punch-impact-dry', W('ruaJesus', 'parente') - 0.05, -13)
# 3 SOARES: rooster at the farm; the historian's book; the poof into the pigsty, the pigs; the barbarian dream roar; the pig steals the helmet
S_(AN + 'rooster-crowing', B('soeiro') + 0.15, -24, dur=1.4, fade_out=0.4)
S_(T + 'book-page-flip', W('porqueiro', 'historiador') - 0.1, -14)
S_(P + 'champagne-cork-pop', W('porqueiro', 'porqueiro') - 0.15, -14); S_(C + 'pig-grunt-impression', W('porqueiro', 'porqueiro') + 0.35, -14, dur=1.0)
bed(NW + 'strong-wind', W('barbaro', 'guerreiro') - 0.1, B('barbaro') + 0.0 + (W('barbaro', 'bárbaro') - B('barbaro')) + 0.5, -24)
S_(HH + 'monster-grunt', W('barbaro', 'bárbaro') - 0.05, -15, dur=0.9)
S_(C + 'squeaky-toy-squeeze', W('barbaro', 'bárbaro') + 0.6, -16)
# 4 BARRETO: scissors, the cap lands; the shop bell, two soft plops; the tug of war
S_(T + 'scissors-cut', W('chapelaria', 'barrete') - 0.05, -13)
S_(P + 'pluck-pop', W('chapelaria', 'gorro') - 0.02, -14)
S_(NA + 'shop-door-chime', B('cabecas') + 0.15, -18, dur=1.0)
for k, tt in enumerate([1.2, 2.3]): S_(P + ('mouth-pop' if k == 0 else 'drop-pop'), B('cabecas') + tt, -17, pan=-0.2 + 0.4 * k)
S_(C + 'cartoon-spring-twang-long', W('bone', 'não') + 0.05, -16, dur=1.0)
# 5 CARREIRA: the ox and the creaking cart; the wheelwright's hammer (3 hits); TENSION: the clock ticks before the crash; crash; «Jura.» crickets
S_(AN + 'cow-moo', B('estrada') + 0.2, -22, dur=1.2, fade_out=0.4)
place(HH + 'creaking-door-slow', B('estrada') + 0.8, -25, dur=1.6, fade_out=0.5)
for k in range(3): S_(I + 'hammer-nail-hit', B('rodas') + (k + 1) / 2.2, -15 - k, pan=0.15)
place(HH + 'clock-ticking-tension', B('dirige') + 0.05, -14, dur=W('dirige', 'dirige') + 0.6 - B('dirige') - 0.05, fade_out=0.05)
S_(I + 'plate-smash-hit', W('dirige', 'dirige') + 0.6, -12); S_(C + 'body-fall-thud', W('dirige', 'dirige') + 0.75, -15)
S_(C + 'crickets-awkward-silence', W('dirige', 'jura', 1) - 0.05, -18, dur=1.0, fade_out=0.4)
# 6 CASTELO: TENSION — wind on the wall and a slow heartbeat (louder), it races at «acordado»; the cat; then the 3 a.m. phone and the owl
bed(HH + 'howling-wind-chimney', B('muralha'), B('celular'), -27)
place(HH + 'heartbeat-slow', B('muralha') + 0.05, -11, dur=W('muralha', 'acordado') - B('muralha') - 0.05, fade_out=0.1)
place(HH + 'heartbeat-fast', W('muralha', 'acordado') - 0.05, -11, dur=W('muralha', 'inteira') - W('muralha', 'acordado'), fade_out=0.2)
S_(AN + 'cat-meow', W('muralha', 'inteira') + 0.1, -14)
S_(NA + 'notification-ping-3', W('celular', 'vigiando') - 0.05, -17)
S_(AN + 'owl-hoot', W('celular', 'celular') - 0.05, -18, dur=1.2, fade_out=0.3)
# 7 ARAÚJO: the feather headdress flaps down; the record scratch on «mas»
S_(WH + 'wings-flap-whoosh', W('araujo', 'tupi') - 0.25, -16)
S_(C + 'record-scratch-short', W('araujo', 'mas') - 0.1, -12)
# 8 BARBOSA: the old flash on «barbuda», another on «família», a toddler giggle
S_(CS + 'old-flash-camera', W('barbosa', 'barbuda') - 0.05, -13)
S_(CS + 'instamatic-film-shutter', W('barbosa', 'família') - 0.1, -13); S_(L + 'toddler-giggle', W('barbosa', 'família') + 0.4, -20, dur=1.0, fade_out=0.3)
# 9 BATISTA: a locust buzzing; CROC!
place(AN + 'fly-buzzing', B('batista') + 0.2, -26, dur=W('batista', 'gafanhoto') - B('batista') - 0.2, fade_out=0.2)
S_(H + 'apple-crunch-bite', W('batista', 'gafanhoto') + 0.1, -11)
# 10 MARQUES: a royal gong; the crown clanks down; ding on «Marcos»
S_(I + 'gong-strike', B('marques') + 0.05, -20, dur=1.2, fade_out=0.4)
S_(I + 'tin-can-drop', W('marques', 'ninguém') + 0.5, -14)
S_(NA + 'idea-ding', W('marques', 'Marcos') - 0.05, -16)
# 11 CAMPOS: birds in the field; the chic town: chatter, the clink, sparkle
bed(NW + 'forest-birds-ambience', B('campos'), B('serra'), -27)
bed(L + 'restaurant-chatter', B('serra'), B('pergunta'), -29)
S_(DH + 'glass-clink-cheers', W('serra', 'chique') - 0.1, -14)
# the final question: TENSION riser into it, a cymbal on «é?», the audience
place(R_ + 'shepard-tone-tension-rise', B('pergunta') - 1.6, -17, dur=1.65, fade_in=0.4, fade_out=0.05)
S_(I + 'cymbal-crash-hit', W('pergunta', 'qual') - 0.02, -17)
place(L + 'theatre-applause-300-people', W('pergunta', 'qual') + 0.4, -23, dur=DUR - W('pergunta', 'qual') - 0.4, fade_out=0.6)

# ---------------------------------------------------------------- transitions: a NEW family per new transition type, soft
POOL = {
    'roll':  [WH + 'bamboo-swing-whoosh', WH + 'wooden-stick-whoosh', WH + 'rope-whoosh-short', WH + 'bamboo-swoosh-light'],
    'stamp': [I + 'wood-knock-hit', T + 'office-stapler', I + 'soft-thud-impact', I + 'light-hit-tap'],
    'drop':  [WH + 'quick-game-swish-1', WH + 'quick-game-swish-2', WH + 'quick-game-swish-3'],
    'photo': [CS + 'instamatic-shutter-2', CS + 'vintage-camera-click', CS + 'nikon-shutter-2'],
    'drip':  [NW + 'water-bubbles', P + 'mouth-bubble-pop', C + 'slime-squish', NW + 'small-water-splash'],
    'tick':  [T + 'typewriter-key', T + 'typewriter-space-bar', 'ui-clicks/ui-click-soft'],
    'twang': [C + 'cartoon-twang', C + 'cartoon-twang-2', DH + 'wooden-drawer-open'],
    'paper': [T + 'page-turn', T + 'paper-crumple', T + 'gift-wrap-unwrap', T + 'book-close'],
    'puff':  [WH + 'soft-sheet-whoosh', WH + 'air-whoosh', WH + 'slow-motion-whoosh'],
    'tv':    ['glitches-sci-fi/crt-tv-turn-off', 'glitches-sci-fi/amp-connection-crackle', DH + 'light-switch-flip'],
}
def have(n): return os.path.exists('sfx/' + n.replace('/', '--') + '.flac') or (LIB and os.path.exists(os.path.join(LIB, n + '.wav')))
POOL = {k: [n for n in v if have(n)] for k, v in POOL.items()}
POOL = {k: v for k, v in POOL.items() if v}
BY_TYPE = {'roll90': ['roll'], 'stamp': ['stamp'], 'split3': ['drop'], 'polaroid': ['photo'], 'drip': ['drip'], 'checker': ['tick'],
           'swing': ['twang', 'roll'], 'fold': ['paper'], 'cloud': ['puff'], 'tvOff': ['tv']}
LEVEL = {'roll': -17, 'stamp': -16, 'drop': -18, 'photo': -17, 'drip': -18, 'tick': -16, 'twang': -19, 'paper': -16, 'puff': -18, 'tv': -18}
rng = random.Random(41)
last = []; lastT = -9; skipped = 0
for c in meta['cuts']:
    t = c['t']
    if any(abs(t - s) < 0.4 for s in SCENE_T) or t - lastT < 0.75: skipped += 1; continue   # never stacked on a scene hit, never in a rapid string
    fams = [f for f in BY_TYPE.get(c['type'], ['puff']) if f in POOL] or ['puff']
    cands = [s for f in fams for s in POOL.get(f, [])]
    fam_of = {s: f for f, L_ in POOL.items() for s in L_}
    rng.shuffle(cands)
    pick = next((s for s in cands if s not in last), cands[0])
    last.append(pick); last[:] = last[-6:]; lastT = t
    place(pick, t, LEVEL.get(fam_of[pick], -17) + rng.uniform(-1.0, 0.5), dur=0.8, fade_out=0.15, pan=rng.uniform(-0.3, 0.3), peak_at=True)
print(f'transitions: {len(meta["cuts"])} cuts, {skipped} left silent')

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
