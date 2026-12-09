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
DUR = 76.0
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

# ---------------------------------------------------------------- scene sounds «Nomes 3»
# three kinds, as asked: REAL sounds of what happens (wind, horse, waves, coins, door…), CARTOON accents on the jokes,
# and DRAMA (risers that build into a hit, booms, gongs) on the big moments. Each is placed on its word.
def riser(t_hit, d, db=-22, name=RS + 'shepard-tone-tension-rise'):
    """a riser that ENDS on t_hit (its last d seconds), fading in"""
    x = load(name); L = len(x) / SR; st = max(0.0, L - d - 0.05)
    place(name, t_hit - (L - st), db, start=st, fade_in=min(0.6, d * 0.6), fade_out=0.05)
# 1–3 MARIA — desert wind; the stomp on «rebelde»; whispers; Moisés turns; the tally; the buzzer
bed(NW + 'strong-wind', 0.0, 9.3, -34)
S_(WH + 'mega-swoosh', 0.02, -20, dur=0.6, peak_at=True)
S_(I + 'hammer-drop-concrete', WT('rebelde', 2.6) + 0.02, -17)
S_(I + 'deep-tom-drum-hit', WT('rebelde', 2.6) + 0.02, -17)
S_(HH + 'creepy-whisper', WT('falou', 4.9) - 0.1, -27, dur=1.4, fade_out=0.4)
S_(C + 'record-scratch-short', WT('Moisés', 6.6) - 0.05, -19)
S_(H + 'surprised-wah-exclamation', WT('Moisés', 6.6) + 0.25, -23, dur=0.8)
for k in range(7): S_(T + 'typewriter-key', WT('sete', 7.9) + k * 0.13, -22, pan=-0.2 + 0.06 * k)
S_(C + 'wrong-answer-buzzer', WT('castigo', 8.7) + 0.02, -22, dur=0.7)
# 4–5 JULIANA / CÉSAR — the beard pops, she screams; fanfare for César; the gust takes the wreath, the head shines, laughs
S_(P + 'balloon-pop', WT('barba', 11.0) - 0.02, -19)
S_(H + 'girl-scream', WT('barba', 11.0) + 0.08, -24, dur=0.9, fade_out=0.3)
S_(RG + '8-bit-victory-fanfare', WT('César', 13.1) - 0.1, -28, dur=0.8, fade_out=0.3)
S_(NW + 'strong-wind', WT('careca', 13.9) - 0.4, -21, dur=1.0, fade_in=0.2, fade_out=0.3)
S_(NA + 'magic-chime-sparkle', WT('careca', 13.9) + 0.05, -21, dur=0.8)
S_(L + 'delirious-laugh', WT('careca', 13.9) + 0.35, -27, dur=0.9, fade_out=0.3)
# 6–8 LUÍS — the «=» dings and the high five; kings pop; the DRAMA: a tension riser into the blade, boom, the crown clangs
S_(NA + 'confirmation-ding', WT('mesmo', 16.1), -21)
S_(C + 'face-slap', WT('nome', 16.4) + 0.25, -20)
for k in range(6): S_(P + 'pluck-pop', 17.0 + k * 0.28, -21, pan=-0.4 + 0.16 * k)
riser(WT('perdeu', 20.3), 1.3, -20)
S_(GW + 'knife-slice', WT('perdeu', 20.3) - 0.03, -20)
S_(I + 'heavy-metal-impact', WT('perdeu', 20.3) + 0.03, -17)
S_(BX + 'deep-bass-boom', WT('perdeu', 20.3) + 0.03, -16)
S_(I + 'iron-bar-drop-clang', WT('cabeça', 20.8) + 0.25, -23)
S_(L + 'busy-room-walla', WT('cabeça', 20.8) - 0.1, -30, dur=0.8, fade_out=0.3)
# 9–11 LUCAS — street traffic, the pose photo; the map rustle, the pin; the countryside: cart, hen, rooster
bed(L + 'restaurant-chatter', 21.1, 23.0, -36)
S_(VH + 'car-horn-short-beep', 21.5, -27)
S_(CS + 'paparazzi-shutters-short', WT('conhece', 22.5) - 0.02, -21)
S_(T + 'map-paper-rustle', 23.05, -25, dur=0.8)
S_(P + 'drop-pop', WT('Lucânia', 23.9) + 0.15, -19)
S_(NA + 'idea-ding', WT('Lucânia', 23.9) + 0.3, -23)
bed(NW + 'forest-birds-ambience', 24.6, 26.2, -32)
S_(AN + 'rooster-crowing', WT('interior', 25.7) - 0.05, -23, dur=1.0, fade_out=0.3)
S_(AN + 'cow-moo', WT('ou', 24.7) + 0.1, -31, dur=0.8, fade_out=0.3)
# 12–13 FELIPE — the horse neighs, the hug kiss; his friends' «oi», crickets
S_(AN + 'horse-neigh', WT('cavalos', 27.6) - 0.05, -20, dur=1.2, fade_out=0.3)
S_(C + 'kiss-smooch', WT('cavalos', 27.6) + 0.5, -22)
S_(C + 'crickets-awkward-silence', WT('Só', 28.3) + 0.15, -24, dur=1.0, fade_out=0.3)
# 14–15 PATRÍCIA / PATRÍCIO — the toast; waves, the pirate laughs, the price tag, the chains and a deep hit
S_(DH + 'glass-clink-cheers', WT('elite', 30.3) - 0.03, -20)
S_(NA + 'magic-chime-sparkle', WT('elite', 30.3) + 0.15, -25, dur=0.7)
bed(NW + 'ocean-waves', 31.4, 34.1, -30)
S_(L + 'evil-man-laugh', WT('Patrício', 32.1) + 0.1, -26, dur=0.9, fade_out=0.3)
S_(MC + 'cash-register-beep', WT('vendido', 33.0) - 0.02, -20)
S_(I + 'iron-bar-drop-clang', WT('escravo', 33.6) - 0.02, -21)
S_(BX + 'sub-boom-short', WT('escravo', 33.6) - 0.02, -18)
# 16–17 CAMILA — running feet; the coffee pour; the scroll tower falls
S_('meta:FEETHmn_ShoeWoodRun_OS_01', 34.2, -23, dur=2.2, fade_out=0.3)
S_(T + 'typewriter-bell', WT('estagiária', 36.7) + 0.05, -21)
S_(DH + 'water-pour-into-mug', 36.55, -28, dur=0.6, fade_out=0.2)
S_(C + 'body-fall-thud', 37.35, -22)
# 18–19 JORGE — the hoe in the earth, potatoes pop; the dragon roars and breathes fire; the bonk, the yelp
S_(I + 'pickaxe-mining-hit', WT('Lavrador', 38.7) - 0.05, -21)
for k in range(3): S_(P + 'cork-pop-single', WT('Lavrador', 38.7) + 0.1 + k * 0.12, -24, pan=-0.3 + 0.3 * k)
S_(HH + 'monster-grunt', 39.55, -21, dur=0.9, fade_out=0.3)
S_(BX + 'fire-ignition-whoomp', 39.85, -20)
S_(C + 'frying-pan-bonk', WT('dragão', 40.9) - 0.03, -18)
S_(C + 'squeaky-toy-squeeze', WT('dragão', 40.9) + 0.2, -22)
# 20–21 BÁRBARA — the agora chatter; the Greeks stop; BAR! BAR! BAR!; question marks
bed(L + 'crowd-chatter-walla', 41.3, 46.3, -34)
S_(C + 'vinyl-scratch-quick', WT('estrangeira', 42.1) + 0.1, -22)
for k, t in enumerate([x['t0'] for x in words if _n(x['w']).startswith('bar') and 44.8 < x['t0'] < 46.3]): S_(C + 'cartoon-boing-short', t - 0.02, -20 - k, pan=-0.3 + 0.3 * k)
S_(NA + 'question-prompt', 46.05, -25)
# 22–24 VANESSA — the page flips, the buzzer; the quill, a sparkle of love; the door slams, the heart breaks (drama)
S_(T + 'book-page-flip', 46.45, -21)
S_(NA + 'error-buzz', WT('existia', 47.3) + 0.05, -24, dur=0.6)
S_(T + 'page-turn', WT('inventou', 48.8) - 0.05, -25)
S_('meta:UIMisc_BelltreeUp_OS_01', WT('apaixonada', 50.4) - 0.05, -22)
S_('meta:FEETHmn_ShoeWoodRun_OS_01', 51.65, -24, dur=0.8, fade_out=0.2)
S_(DH + 'door-slam-hard', 52.05, -21)
S_(I + 'plate-smash-hit', WT('casou', 52.2) + 0.1, -22)
S_(BX + 'sub-boom-short', WT('casou', 52.2) + 0.1, -22)
# 25–27 BEATRIZ — birds and the square; the writing, the heavy book; church bells, coins on «banqueiro», the book drops
bed(NW + 'forest-birds-ambience', 53.0, 55.2, -31)
S_(NA + 'success-chime', WT('felicidade', 54.5) - 0.02, -21)
S_(T + 'page-turn', 55.4, -27)
S_(I + 'soft-thud-impact', WT('inteiro', 56.6) + 0.05, -19)
S_(HH + 'church-bell-ringing', 57.5, -30, dur=1.4, fade_out=0.5)
S_(MC + 'coins-falling', WT('banqueiro', 58.6) - 0.05, -19, dur=1.0, fade_out=0.3)
S_(C + 'body-fall-thud', WT('banqueiro', 58.6) + 0.35, -24)
# 28–32 «E OS GRANDES?» — a riser into it, the crowd; a pop per name; the EL flies up (bell tree) and lands on DEUS
riser(59.0, 1.0, -22, RS + 'zap-rise-three-tone')
S_(L + 'teens-cheering-yeah', 59.1, -27, dur=0.9, fade_out=0.3)
for w, near in [('Gabriel', 59.9), ('Rafael', 60.6), ('Daniel', 61.2), ('Manoel', 61.8)]: S_(P + 'mouth-pop', WT(w, near) - 0.02, -19)
S_('meta:UIMisc_BelltreeUp_OS_01', WT('esse', 62.3), -22)
S_(I + 'big-gong-hit', WT('Deus', 64.2) - 0.02, -24, dur=1.6, fade_out=0.6)
S_(NA + 'magic-chime-sparkle', WT('Deus', 64.2) + 0.05, -23, dur=0.9)
S_(NA + 'question-prompt', WT('pergunta', 66.1) - 0.02, -20)
S_(C + 'cartoon-boing', WT('Quem', 66.7) - 0.05, -24)
S_(C + 'crickets-awkward-silence', WT('Ninguém', 67.9) - 0.05, -21, dur=0.8, fade_out=0.2)
S_(NW + 'strong-wind', WT('Ninguém', 67.9) - 0.05, -30, dur=0.7, fade_out=0.2)
# 33–35 the end — the crowd cheers, EL lights; the DRAMA build into «rebeldes» (riser → stomp + boom + crash, shouts);
# the name tag, the comment pops
S_(L + 'big-crowd-applause', 68.5, -28, dur=2.2, fade_out=0.6)
for k in range(5): S_(NA + 'notification-ping-2', 68.8 + k * 0.28, -28, pan=-0.4 + 0.2 * k)
riser(WT('rebeldes', 72.8), 1.8, -20)
S_(I + 'hammer-drop-concrete', WT('rebeldes', 72.8) - 0.05, -17)
S_(BX + 'deep-bass-boom', WT('rebeldes', 72.8) - 0.05, -17)
S_(I + 'cymbal-crash-hit', WT('rebeldes', 72.8) - 0.05, -23, dur=1.0, fade_out=0.4)
S_(L + 'protest-crowd-shouting', WT('rebeldes', 72.8) + 0.1, -29, dur=0.7, fade_out=0.3)
S_(P + 'suction-cup-pop', WT('seu', 73.8) + 0.05, -20)
S_(NA + 'notification-ping-1', WT('Comenta', 74.1) + 0.05, -20)


# ---------------------------------------------------------------- v2: the new actions of the Maria opening
S_(BX + 'flash-powder-poof', 0.0, -18, dur=0.6)
S_(I + 'body-drop-on-floor', 0.28, -18)
S_(I + 'plate-smash-hit', WT('rebelde', 2.6) + 0.0, -15)
S_(BX + 'thunder-crack-boom', WT('Moisés', 6.6) - 0.08, -15, dur=1.6, fade_out=0.5)
for k in range(7): S_(WH + 'quick-game-swish-%d' % (1 + k % 3), WT('sete', 7.9) - 0.15 + k * 0.155, -21, pan=-0.5 + 0.16 * k, dur=0.4, peak_at=True)
# ---------------------------------------------------------------- v2: EVERY entrance and EVERY hit of src/n3-energy.js has its sound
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
