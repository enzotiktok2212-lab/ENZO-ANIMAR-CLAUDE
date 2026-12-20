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
DUR = 110.9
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

# ---------------------------------------------------------------- scene sounds (few, spaced, each recording once; NEW ones vs parts 1–4)
# the opening punch-in zoom: a long rope whoosh into a short sub boom
S_(WH + 'rope-whoosh-long', 0.2, -14, dur=0.7, peak_at=True); S_(BX + 'sub-boom-short', 0.27, -13)
# 1 FARIAS: night crickets on the tower; the guards laugh; the mugs clink; record scratch; «NÃO!» buzz; the horse at the castle;
#   the spears stamp; the yawn at sunrise; the scroll; the giant S lands; the group photo
bed(NW + 'night-crickets-ambience', 0.0, WT('Faria', 8.3), -30)
S_(L + 'delirious-laugh', WT('noite', 3.4) - 0.1, -22, dur=1.1, fade_out=0.3)
S_(DH + 'champagne-glass-toast', WT('rapazes', 5.1) + 0.05, -15)
S_(C + 'vinyl-scratch-quick', WT('Mas', 5.9) - 0.05, -12)
S_(NA + 'error-buzz', WT('pensando', 7.6) - 0.1, -19)
S_(AN + 'horse-neigh', WT('castelo', 9.1) + 0.1, -19, dur=1.4, fade_out=0.4)
for k in range(2): S_(I + 'wood-knock-hit', WT('guardas', 11.2) + k * 0.42, -17 - k, pan=-0.2 + 0.4 * k)
S_(H + 'big-yawn', WT('sol', 13.0) - 0.1, -17, dur=1.3, fade_out=0.3)
S_(T + 'map-paper-rustle', WT('esse', 13.9), -18, dur=0.7)
S_(I + 'hammer-drop-concrete', WT('final', 14.8) + 0.05, -13)
S_(CS + 'dslr-double-shutter', WT('Faria', 16.8) - 0.05, -14)
# 2 COUTINHO: the little plot bounces up
S_(C + 'cartoon-boing-bounce', WT('terreninho', 18.4) - 0.05, -16)
# 3 MOTA: the imaginary bike revs; POOF → a donkey; the banner is driven in; tyres screech, the bus honks
S_(RS + 'motorcycle-rev-up', WT('Mota', 19.4) + 0.1, -19, dur=1.2, fade_out=0.3)
S_(BX + 'flash-powder-poof', WT('moto', 21.3) - 0.05, -14); S_(AN + 'donkey-bray', WT('moto', 21.3) + 0.4, -18, dur=1.0, fade_out=0.3)
S_(I + 'pickaxe-mining-hit', WT('castelo', 23.7) - 0.05, -15)
S_(VH + 'tire-screech', WT('até', 24.4), -19, dur=0.9, fade_out=0.3)
S_(VH + 'bus-horn-honks', WT('dono', 26.2) - 0.05, -19, dur=1.0)
# 4 PIMENTA: fire out of his mouth; coins in the cup; the balance clangs; the wolf whistle and the kiss to the mirror
S_(BX + 'fire-ignition-whoomp', WT('picante', 27.9) - 0.05, -13)
S_(MC + 'coin-drop-in-cup', WT('especiaria', 29.9) + 0.1, -15)
S_(I + 'iron-bar-drop-clang', WT('ouro', 31.8) - 0.05, -15)
S_(C + 'wolf-whistle', WT('vale', 33.5) - 0.1, -17)
S_(C + 'kiss-smooch', WT('hoje', 34.3) - 0.05, -14)
# 5 TOLEDO: the jester's bells; the red ✕; TENSION: the family flees — fast heartbeat + panting; «shh»
S_(NA + 'small-hand-bell', WT('Toledo', 34.8) + 0.05, -19, dur=0.8)
S_(C + 'wrong-answer-buzzer', WT('tolo', 35.9) - 0.05, -17)
place(HH + 'heartbeat-fast', WT('cidade', 36.6) - 0.05, -1, dur=WT('e', 38.8) - WT('cidade', 36.6) + 0.05, fade_out=0.15)
place(H + 'out-of-breath-panting', WT('família', 37.9) - 0.2, -14, dur=0.9, fade_out=0.3)
S_(H + 'shush-quiet-please', WT('conta', 39.3) + 0.05, -15, dur=1.0, fade_out=0.25)
# 6 AMORIM: the heart bursts; thorns scratch; «AI! UI!» squeaks
S_(P + 'balloon-pop', WT('namorado', 41.5), -14)
S_(GW + 'knife-slice', WT('espinheiro', 44.5), -19)
S_(C + 'baby-toy-squeak', WT('arranhada', 45.3) + 0.1, -16); S_(C + 'squeaky-dog-toy', WT('cotovelo', 46.2), -17)
# 7 LEITE: the cow; the stomach rumbles, he slams the WC door
S_(AN + 'cow-moo', WT('vaca', 49.0) + 0.05, -20, dur=1.3, fade_out=0.4)
S_(H + 'stomach-growl-hungry', WT('Intolerante', 50.7) - 0.05, -13, dur=0.9, fade_out=0.2)
S_(DH + 'door-slam-hard', WT('lactose', 51.4) + 0.45, -17)
# 8 CERQUEIRA: acorns bounce; the pigs; munching, the belt buckle pops, a burp
S_(SG + 'ping-pong-ball-bounce', WT('bolota', 54.5) - 0.05, -17, dur=0.8)
S_(C + 'pig-grunt-impression', WT('porcos', 55.7), -17, dur=0.8)
S_(H + 'chips-crunch-eating', WT('ou', 56.0) + 0.1, -16, dur=0.7)
S_(P + 'cider-cap-pop', WT('você', 57.1) - 0.05, -14)
# 9 SALGADO: salt rains on the ham; the chart zaps up; the alert on «herança»
S_(NW + 'rain-on-umbrella', WT('salgava', 58.5) - 0.1, -22, dur=0.9, fade_in=0.05, fade_out=0.3)
S_(RS + 'zap-rise-three-tone', WT('colesterol', 60.1) - 0.1, -19)
S_(NA + 'error-alert', WT('herança', 60.8) + 0.05, -19)
# 10 BISPO: the cathedral bell; the joke drum on «só isso»; TENSION at the beach: waves, a slow heartbeat until «comido», splash + bubbling
S_(I + 'big-gong-hit', WT('Bispo', 61.4) + 0.05, -22, dur=1.0, fade_out=0.4)
S_(C + 'ba-dum-tss-joke-drum', WT('isso', 62.5) + 0.1, -15)
bed(NW + 'small-waves-on-beach', WT('Mas', 63.0), WT('Cunha', 65.8), -27)
place(HH + 'heartbeat-slow', WT('Mas', 63.0) + 0.05, -1, dur=WT('comido', 65.0) - WT('Mas', 63.0) - 0.1, fade_out=0.1)
S_(C + 'big-water-splash', WT('comido', 65.0) - 0.02, -14, dur=1.0, fade_out=0.3); place(NW + 'water-bubbles', WT('comido', 65.0) + 0.3, -20, dur=0.6, fade_out=0.2)
# 11 CUNHA: the grill sizzles, a rattle cheer; the long record scratch, a sad sigh; the wedge rings, KRAK
bed(NW + 'big-fire-burning', WT('Cunha', 65.8), WT('Nem', 68.4), -28)
S_(C + 'party-rattle-noisemaker', WT('churrasco', 67.3), -18, dur=0.8)
S_(C + 'record-scratch', WT('Nem', 68.4) - 0.1, -13, dur=0.6)
S_(H + 'nose-sigh', WT('espetinho', 68.8) + 0.5, -15)
S_(I + 'heavy-metal-impact', WT('ferro', 70.7) - 0.05, -17)
S_(HH + 'bone-crack', WT('racha', 71.3) - 0.02, -11)
# 12 AMARAL: a sparkle of love; the bite and a cough
S_(NA + 'magic-chime-sparkle', WT('amor', 73.0) - 0.1, -18, dur=1.0)
S_(H + 'apple-crunch-bite', WT('Amargo', 75.2) - 0.1, -13); S_(H + 'man-cough', WT('Amargo', 75.2) + 0.45, -17, dur=0.8)
# 13 XAVIER: the stadium horn and the crowd cheer for the hero; the ribbon is cut, a party horn
S_(SG + 'stadium-horn-triple', WT('Tiradentes', 77.2) - 0.05, -21, dur=1.2, fade_out=0.3)
S_(L + 'big-crowd-applause', WT('herói', 78.4) - 0.1, -20, dur=1.4, fade_out=0.5)
S_(T + 'scissors-cut', WT('casa', 80.8) - 0.05, -14); S_(C + 'party-horn-short', WT('nova', 81.2) + 0.1, -16)
# 14 FRANCO: a war drum; the roar on «alemão»
S_(I + 'deep-tom-drum-hit', WT('Franco', 82.0) + 0.05, -15)
S_(HH + 'zombie-growl', WT('alemão', 83.8) - 0.05, -16, dur=1.0, fade_out=0.3)
# 15 MOURA: the market walla, the villagers gasp; the court bell on «árabes»
bed(L + 'busy-room-walla', WT('Moura', 84.4), WT('Era', 86.9), -29)
S_(H + 'surprised-wah-exclamation', WT('estrangeira', 85.3) + 0.15, -18)
S_(NA + 'hotel-bell-ring', WT('árabes', 88.8) - 0.05, -17)
# 16 MACEDO: the apples bounce; the show — paparazzi flashes and the crowd
S_(SG + 'tennis-ball-bounce', WT('pomar', 90.3), -16, dur=0.8)
S_(CS + 'paparazzi-camera-flashes', WT('Anitta', 91.8) - 0.05, -18, dur=1.2, fade_out=0.3)
S_(L + 'outdoor-show-applause', WT('menina', 93.8) - 0.1, -22, dur=1.0, fade_out=0.4)
# 17 PIRES…: one pop per name card; the fathers; «Pedro de novo» rimshot; the notary's stamp; «???» error
for k, (w, near, snd) in enumerate([('Pires', 94.7, 'cork-pop-single'), ('Simões', 95.3, 'wine-stopper-pop'), ('Peres', 96.1, 'toothbrush-suction-pop'), ('Antunes', 96.6, 'suction-cup-pop'), ('Esteves', 97.4, 'mouth-bubble-pop')]):
    S_(P + snd, WT(w, near) - 0.05, -16, pan=-0.4 + 0.2 * k)
S_(C + 'boing-jump-short', WT('Pedro', 98.4) - 0.1, -18)
S_(C + 'rimshot-joke-drum-fill', WT('novo', 99.9) + 0.1, -15)
for k in range(2): S_(I + 'soft-thud-impact', WT('simplesmente', 102.5) + k * 0.33, -14)
S_(RG + '8-bit-error', WT('nome', 103.9) - 0.05, -17)
# the close: the typewriter bell on «perfil»; TENSION riser into the question, a gong on «qual», the small room claps
S_(T + 'typewriter-bell', WT('perfil', 107.0) + 0.05, -17)
place(RS + 'shepard-tone-riser', WT('qual', 109.5) - 1.5, -1, dur=1.55, fade_in=0.4, fade_out=0.05)
S_(I + 'bell-impact-heavy', WT('qual', 109.5) - 0.02, -19)
place(L + 'small-room-applause', WT('qual', 109.5) + 0.4, -22, dur=DUR - WT('qual', 109.5) - 0.4, fade_out=0.6)

# ---------------------------------------------------------------- transitions: a NEW family per new transition type, soft
POOL = {
    'ribbon': [WH + 'rope-slide-swish', WH + 'bamboo-swoosh-fast', WH + 'bamboo-swoosh-deep'],
    'lens':   [WH + 'metal-tube-whoosh-bright', WH + 'sci-fi-fly-by-whoosh', UI + 'ui-hover-rollover'],
    'scroll': [UI + 'ui-scroll-tick', UI + 'mouse-double-click', UI + 'trackpad-double-click'],
    'paper':  [T + 'paper-rip-long', T + 'paper-tear', T + 'paper-ball-crumple'],
    'puff':   [P + 'juice-bottle-open-hiss', WH + 'air-swipe-whoosh', P + 'beer-bottle-open'],
    'wood':   [C + 'cartoon-woodblock-knock', C + 'cartoon-tiptoe-woodblock', UI + 'keyboard-key-press'],
    'spin':   [WH + 'spinning-fly-by-whoosh', MC + 'coin-spin', C + 'slinky-spring-bounce'],
    'swish':  [WH + 'quick-swipe-transition', WH + 'fast-whoosh-sword', WH + 'whip-whoosh-snap'],
    'shut':   [CS + 'digital-slr-shutter', CS + 'dslr-shutter-click', CS + 'nikon-shutter-1'],
    'blip':   [RG + '8-bit-menu-select', UI + 'ui-select', UI + 'ui-toggle', UI + 'ui-open'],
    'drops':  [P + 'bubble-wrap-pop', NW + 'rain-on-puddles', P + 'popcorn-popping'],
    'peel':   [T + 'gift-wrap-unwrap', P + 'suction-cup-release', T + 'page-turn'],
}
def have(n): return os.path.exists('sfx/' + n.replace('/', '--') + '.flac') or (LIB and os.path.exists(os.path.join(LIB, n + '.wav')))
POOL = {k: [n for n in v if have(n)] for k, v in POOL.items()}
POOL = {k: v for k, v in POOL.items() if v}
BY_TYPE = {'ribbon': ['ribbon'], 'lens': ['lens'], 'scroll5': ['scroll', 'swish'], 'brush': ['paper'], 'smoke': ['puff'], 'clapper': ['wood'],
           'spiral': ['spin'], 'bars': ['swish'], 'shutter5': ['shut'], 'tiles5': ['blip'], 'rain5': ['drops'], 'peel': ['peel']}
LEVEL = {'ribbon': -18, 'lens': -19, 'scroll': -17, 'paper': -18, 'puff': -19, 'wood': -16, 'spin': -19, 'swish': -18, 'shut': -17, 'blip': -18, 'drops': -20, 'peel': -18}
rng = random.Random(41)
last = []; lastT = -9; skipped = 0
for c in meta['cuts']:
    t = c['t']
    if any(abs(t - s) < 0.4 for s in SCENE_T) or t - lastT < 0.75: skipped += 1; continue   # never stacked on a scene hit, never in a rapid string
    fams = [f for f in BY_TYPE.get(c['type'], ['swish']) if f in POOL] or ['swish']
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
