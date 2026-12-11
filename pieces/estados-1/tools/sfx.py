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
DUR = 92.6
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
# «Estados 1» — on every state: a pop + whoosh on the pin and the name, the sound of the LABEL (stamp hit + its joke),
# and the real sounds of the proof, each on its word.
GC = 'glitches-sci-fi/'
def label(sc, w, extra=None, db=-18):
    t = W(sc, w); S_(I + 'punch-impact-dry', t - 0.01, -20); S_(NA + 'counter-bell-ding', t + 0.05, -24)
    if extra: S_(extra[0], t + extra[1], extra[2], dur=extra[3] if len(extra) > 3 else 1.0, fade_out=0.3)
for sc, w in [('sp1','São'),('rj1','Rio'),('mg1','Minas'),('ba1','Bahia'),('pr1','Paraná'),('rs1','gaúcho'),('pe1','Pernambuco'),('ce1','Ceará'),('pa1','Pará'),('es1','Espírito'),('sc1','Santa'),('go1','Goiás'),('ac1','Acre')]:
    t = W(sc, w); S_(P + 'cork-pop-single', t - 0.02, -20); S_(WH + 'quick-swipe-transition', t + 0.05, -24, dur=0.5)
# SÃO PAULO — traffic, horns; typing; the beach; e-mails pinging
S_(VH + 'car-horn-honks-triple', 0.1, -26, dur=1.2, fade_out=0.3)
label('sp1', 'viciado', (T + 'slow-keyboard-typing', 0.0, -22, 1.4))
S_(NW + 'small-waves-on-beach', B('sp2'), -28, dur=2.6, fade_out=0.5)
S_(NA + 'success-chime', W('sp2', 'férias'), -24)
for k in range(5): S_(NA + 'notification-ping-2', W('sp2', 'e-mail') + k * 0.16, -24)
S_(UI + 'keyboard-key-press', W('sp2', 'praia') - 0.1, -22)
# RIO — the nose grows (spring twang); the message tone; the shower
label('rj1', 'mentiroso', (C + 'cartoon-spring-twang-long', 0.0, -18, 0.9))
S_(NA + 'message-received-tone', W('rj2', 'tô') - 0.05, -18)
S_(NW + 'mountain-stream', W('rj2', 'ainda') - 0.1, -24, dur=1.2, fade_out=0.3)
S_(C + 'record-scratch-short', W('rj2', 'ainda') - 0.08, -22)
# MINAS — the cow moos; the drawer, coins; «tá liso»: empty pockets, crickets
label('mg1', 'mão', (AN + 'cow-moo', 0.35, -20, 1.0))
S_(DH + 'wooden-drawer-open', B('mg2') + 0.05, -22, dur=0.6)
S_(MC + 'coins-jingle', W('mg2', 'meia') + 0.05, -20, dur=0.8)
S_(C + 'crickets-awkward-silence', W('mg2', 'liso') + 0.05, -24, dur=1.0, fade_out=0.3)
# BAHIA — party horn + cheers; dead party crickets → the door, the music, everyone dances
label('ba1', 'alegre', (C + 'party-horn-blower', 0.05, -20))
S_(L + 'teens-cheering-yeah', W('ba1', 'alegre') + 0.2, -26, dur=1.0, fade_out=0.3)
S_(C + 'crickets-awkward-silence', W('ba2', 'festa'), -24, dur=1.2, fade_out=0.3)
S_('meta:DOORWood_FrontDoorOpen_OS_01', W('ba2', 'e') - 0.1, -20, dur=0.8)
S_(C + 'party-rattle-noisemaker', W('ba2', 'todo') - 0.05, -22, dur=0.8)
S_(L + 'bar-concert-applause', W('ba2', 'dançando') - 0.1, -26, dur=1.2, fade_out=0.4)
# PARANÁ — wind in the pines; the stubborn «não»; the voices; the big X buzzer
S_(NW + 'strong-wind', B('pr1'), -32, dur=2.0, fade_out=0.5)
label('pr1', 'teimoso', (H + 'nose-sigh', 0.3, -22, 0.6))
S_(P + 'mouth-pop', W('pr2', 'leite'), -20)
S_(L + 'kids-screaming-playing', W('pr2', 'jura') + 0.1, -32, dur=1.0, fade_out=0.3)
S_(C + 'wrong-answer-buzzer', W('pr2', 'errado'), -20, dur=0.7)
# RIO GRANDE DO SUL — the flag flaps, a proud gong; the anthem hum; «do Brasil?»: record scratch
label('rs1', 'orgulhoso', (I + 'gong-strike', 0.05, -24, 1.2))
S_('meta:MUSCStngr_VictoryMallet_OS_01', W('rs2', 'hino'), -22, dur=1.2)
S_(C + 'record-scratch', W('rs2', 'Brasil') - 0.05, -22, dur=0.6)
# PERNAMBUCO — frevo party horns; the megaphone (air horn); São João bonfire, fireworks; the argument, comment pings
S_(C + 'party-horn-short', W('pe1', 'Pernambuco') + 0.3, -22)
label('pe1', 'exagerado', (C + 'air-horn-double', 0.05, -22, 0.9))
S_(NW + 'fireplace-crackling', B('pe2'), -26, dur=2.2, fade_out=0.4)
S_(BX + 'firecracker-pop', W('pe2', 'maior'), -20)
S_(L + 'protest-crowd-shouting', W('pe2', 'brigar') - 0.1, -26, dur=1.4, fade_out=0.4)
for k in range(6): S_(NA + 'notification-ping-1', W('pe2', 'Paraíba') + 0.6 + k * 0.12, -24)
# CEARÁ — laughs; the clown honk; velório: church bell, sobbing, the laugh breaks out
label('ce1', 'palhaço', (C + 'rubber-toy-squeak-honk', 0.0, -18))
S_(L + 'delirious-laugh', W('ce1', 'palhaço') + 0.2, -24, dur=0.9, fade_out=0.3)
S_(HH + 'church-bell-ringing', B('ce2'), -28, dur=1.2, fade_out=0.4)
S_(H + 'shh-short', W('ce2', 'séria'), -22, dur=0.6)
S_('meta:VOXLaff_Female01Laugh_OS_01', W('ce2', 'até') + 0.05, -20, dur=1.2, fade_out=0.3)
# PARÁ — river birds; jealous growl; hearts; granola rattle → glass smash
S_(NW + 'forest-birds-ambience', B('pa1'), -30, dur=1.4, fade_out=0.4)
label('pa1', 'ciumento', (AN + 'angry-cat-hiss-growl', 0.1, -24, 0.6))
S_(C + 'kiss-smooch', W('pa1', 'açaí'), -20)
S_('meta:PLASImpt_PlasticObjDrop_OS_01', W('pa2', 'granola') - 0.05, -20, dur=0.8)
S_(H + 'surprised-wah-exclamation', W('pa2', 'granola') + 0.3, -22, dur=0.7)
S_(I + 'plate-smash-hit', W('pa2', 'acabou'), -20)
# ESPÍRITO SANTO — waves; the thief tiptoe; wifi glitch, loading ticks, the angry shout
S_(NW + 'small-waves-on-beach', B('es1'), -30, dur=1.6, fade_out=0.4)
label('es1', 'ladrão', (C + 'cartoon-tiptoe-woodblock', 0.1, -20, 1.0))
S_(GC + 'computer-data-glitch-1', W('es2', 'Wi-Fi'), -24, dur=0.6)
S_(HH + 'clock-ticking-tension', W('es2', 'reclama'), -24, dur=1.2, fade_out=0.3)
S_(C + 'fail-buzzer-toy', W('es2', 'lento'), -20, dur=0.7)
# SANTA CATARINA — snooty: a «hmpf» + sparkle; Europe: accordion-ish chime, camera shutter; the tiny house: pop
label('sc1', 'metido', (NA + 'magic-chime-sparkle', 0.1, -22))
S_(CS + 'dslr-shutter-click', W('sc2', 'Europa'), -20)
S_(NA + 'hotel-bell-ring', W('sc2', 'Europa') + 0.2, -24)
S_(P + 'drop-pop', W('sc2', 'casinha'), -18)
S_(C + 'ba-dum-tss-joke-drum', W('sc2', 'rua') + 0.1, -22, dur=1.0)
# GOIÁS — the viola love: chime + kiss; crying with the music, a sigh
label('go1', 'romântico', (C + 'kiss-smooch', 0.15, -20))
S_(H + 'tired-sigh', W('go2', 'Chora') + 0.1, -22, dur=0.8)
S_(C + 'crickets-awkward-silence', W('go2', 'ninguém'), -24, dur=1.0, fade_out=0.3)
# ACRE — jungle birds; he vanishes (ghost whistle); the comment ping; question prompt
S_(AN + 'songbird-chirp', B('ac1'), -26, dur=1.0)
label('ac1', 'invisível', (C + 'spooky-ghost-whistle', 0.05, -22, 1.0))
S_(NA + 'notification-ping-3', W('ac2', 'oi'), -18)
S_(NA + 'question-prompt', W('ac2', 'existe') - 0.05, -20)
# FECHO — «e o meu?» murmurs; the most beautiful: sparkle + wolf whistle; part 2: gift unwrap + fanfare; comenta
S_(L + 'busy-room-walla', W('fim1', 'apareceu') - 0.3, -28, dur=1.2, fade_out=0.3)
S_(C + 'wolf-whistle', W('fim1', 'bonito') - 0.05, -20)
S_(NA + 'wind-chime-sparkle', W('fim1', 'bonito') + 0.2, -24)
S_(T + 'gift-wrap-unwrap', W('fim1', 'guardei') - 0.1, -22, dur=0.8)
S_(RG + '8-bit-victory-fanfare', W('fim1', 'próximo'), -22, dur=1.0, fade_out=0.3)
S_(NA + 'notification-ping-1', W('pergunta', 'Comenta') + 0.05, -18)
S_(C + 'stadium-air-horn-blast', W('pergunta', 'acertei') + 0.05, -22, dur=0.9, fade_out=0.3)
S_(L + 'big-crowd-applause', W('pergunta', 'Comenta') + 0.2, -26, dur=2.0, fade_out=0.6)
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
