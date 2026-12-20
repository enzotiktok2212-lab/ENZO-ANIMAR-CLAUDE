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
DUR = 176.6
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
BOOST = 2.0   # the second cut was judged too quiet: every scene sound +4 dB
def S_(name, t, db=-14.0, **k):
    SCENE_T.append(t); place(name, t, db + BOOST, **k)
def bed(name, t0, t1, db, fade=0.4):
    """a looped ambience between t0 and t1 (6 s takes, crossfaded) — not counted as a hit"""
    t = t0; k = 0
    while t < t1 - 0.2:
        d = min(6.0, t1 - t + 0.3); place(name, t, db, start=0.0 if k % 2 == 0 else 0.5, dur=d, fade_in=fade if k == 0 else 0.3, fade_out=0.3 if t + d < t1 else fade); t += 5.6; k += 1

AN = 'animals/'; C = 'cartoon-funny/'; CS = 'camera-shutters/'; DH = 'doors-household/'; HH = 'horror-suspense/'; H = 'human-reactions/'
I = 'impacts-hits/'; L = 'laughs-applause/'; NA = 'notifications-alerts/'; NW = 'nature-weather/'; P = 'pops/'; R_ = 'risers-sweeps/'; T = 'typing-paper/'; WH = 'whooshes-transitions/'

GL = 'glitches-sci-fi/'; RG = 'retro-game-8bit/'; RS = 'risers-sweeps/'; SG = 'sports-games/'; BX = 'booms-explosions/'; GW = 'guns-weapons/'; MC = 'money-coins/'; VH = 'vehicles-horns/'; UI = 'ui-clicks/'
def WT(w, near):
    """time of the word starting with w nearest to «near» s (accents/case ignored)"""
    c = [x['t0'] for x in words if _n(x['w']).startswith(_n(w))]
    return min(c, key=lambda t: abs(t - near))

# ---------------------------------------------------------------- scene sounds «Se você fosse Lana Rhoades»
def riser(t_hit, d, db=-22, name=RS + 'shepard-tone-tension-rise'):
    """a riser that ENDS on t_hit (its last d seconds), fading in"""
    x = load(name); L = len(x) / SR; st = max(0.0, L - d - 0.05)
    place(name, t_hit - (L - st), db, start=st, fade_in=min(0.6, d * 0.6), fade_out=0.05)
def tryS(name, sc, w, dt=0.0, db=-20, nth=0, **k):
    try: S_(name, W(sc, w, nth) + dt, db, **k)
    except (KeyError, IndexError): print('  (word not found)', sc, w)

# ---------------------------------------------------------------- scene sounds «Se você fosse Jeffrey Epstein» (on the words)
def P_(sc, w, nm, dt=0.0, db=-20, nth=0, **k): tryS(nm, sc, w, dt, db, nth, **k)
# ---------------------------------------------------------------- scene sounds «Por que os homens… bumbum?» (on the words)
S_(WH + 'mega-swoosh', 0.02, -16, dur=0.6)
bed(NW + 'small-waves-on-beach', 0.0, B('bmLugares'), -32)
P_('bmHook', 'homens', C + 'wolf-whistle', 0.0, -24); P_('bmHook', 'atraídos', C + 'cartoon-boing-spring', 0.0, -20); P_('bmHook', 'bumbum', NA + 'question-prompt', 0.0, -18)
P_('bmLugares', 'viram', C + 'cartoon-twang', 0.0, -20); P_('bmLugares', 'perceber', C + 'record-scratch-short', 0.0, -22)
P_('bmLugares', 'rua', I + 'metal-gate-slam', -0.25, -18); P_('bmLugares', 'rua', C + 'cartoon-boing-short', 0.0, -22)
P_('bmLugares', 'praia', C + 'slime-squish', 0.1, -20); P_('bmLugares', 'praia', NW + 'small-waves-on-beach', -0.2, -28, dur=0.8)
P_('bmLugares', 'academia', I + 'iron-bar-drop-clang', -0.1, -18); P_('bmLugares', 'academia', H + 'cry-of-pain-argh', 0.2, -24)
P_('bmEducacao', 'falta', C + 'wrong-buzzer-long', 0.4, -24, dur=0.6); P_('bmEducacao', 'educação', C + 'cartoon-woodblock-knock', 0.1, -20)
P_('bmMilhoes', 'começou', RS + 'falling-shepard-tone', 0.0, -24, dur=2.4, fade_out=0.4); P_('bmMilhoes', 'milhões', RG + '8-bit-portal-warp', 0.0, -22)
P_('bmMilhoes', 'final', NA + 'magic-chime-sparkle', 0.0, -22); P_('bmMilhoes', 'desculpa', P + 'cork-pop-single', 0.0, -18)
P_('bmMilhoes', 'pegarem', C + 'record-scratch', 0.0, -20); P_('bmMilhoes', 'olhando', HH + 'heartbeat-fast', 0.0, -24, dur=0.8)
P_('bmPrimata', 'detalhe', NA + 'idea-ding', 0.0, -20); bed(NW + 'forest-birds-ambience', W('bmPrimata', 'o'), B('bmAndar'), -32)
P_('bmPrimata', 'único', NA + 'success-chime', 0.0, -22); P_('bmPrimata', 'chimpanzé', AN + 'screaming-piha-bird-call' if False else C + 'chicken-cluck-impression', 0.0, -30, dur=0.6); P_('bmPrimata', 'tem', C + 'fail-buzzer-toy', 0.0, -22)
for k in range(6): P_('bmAndar', 'nosso', I + 'light-hit-tap', k * 0.42, -26)
P_('bmAndar', 'correr', SG + 'starter-pistol-cap-gun', -0.6, -22); P_('bmAndar', 'correr', WH + 'fast-car-pass-by' if False else WH + 'air-swipe-whoosh', 0.0, -20); P_('bmAndar', 'principalmente', AN + 'horse-neigh', 0.0, -32, dur=0.8)
P_('bmGluteo', 'glúteo', C + 'cartoon-boing', 0.0, -20); P_('bmGluteo', 'maior', BX + 'sub-boom-short', 0.0, -20); P_('bmGluteo', 'corpo', L + 'crowd-cheer-yeah' if False else C + 'crowd-cheer-yeah', 0.0, -28, dur=0.9)
for k in range(5): P_('bmGluteo', 'mantém', I + 'light-hit-tap', k * 0.34, -24)
P_('bmGluteo', 'empurra', WH + 'whip-whoosh-snap', 0.0, -18)
P_('bmMulheres', 'mulheres', NA + 'wind-chime-sparkle', 0.0, -22); P_('bmMulheres', 'estrogênio', GL + 'force-field-hum', 0.0, -26, dur=1.4, fade_out=0.3)
for w in ('quadril', 'coxas', 'bumbum'): P_('bmMulheres', w, P + 'pluck-pop', 0.0, -18)
P_('bmHomens', 'testosterona', GL + 'force-field-hum', 0.0, -26, dur=1.2, fade_out=0.3); P_('bmHomens', 'barriga', C + 'balloon-inflating', -0.3, -20, dur=0.9); P_('bmHomens', 'barriga', C + 'big-burp' if False else C + 'cartoon-boing-bounce', 0.4, -22)
P_('bmHomens', 'igual', C + 'wrong-answer-buzzer', 0.0, -22)
P_('bmReserva', 'reserva', DH + 'door-lock-key', 0.0, -18); P_('bmReserva', 'gasta', I + 'metal-gate-slam', 0.0, -18); P_('bmReserva', 'ômega', C + 'big-water-splash', 0.2, -20, dur=1.0)
P_('bmReserva', 'guardada', RS + 'power-up-rise', 0.0, -22, dur=2.6, fade_out=0.3); P_('bmReserva', 'gravidez', NA + 'success-confirmation', 0.0, -20); P_('bmReserva', 'gravidez', L + 'baby-amused-giggle', 0.3, -28, dur=0.9)
bed(NW + 'night-crickets-ambience', B('bmSinal'), B('bmSingh'), -30); bed(NW + 'fireplace-crackling', B('bmSinal'), B('bmSingh'), -30)
P_('bmSinal', 'sinal', NA + 'magic-chime-sparkle', 0.0, -18); P_('bmSinal', 'palavra', C + 'kiss-smooch', 0.0, -24)
P_('bmSinal', 'saúde', NA + 'confirmation-ding', 0.0, -18); P_('bmSinal', 'reserva', NA + 'confirmation-ding', 0.0, -18)
P_('bmSingh', '1993', T + 'page-turn', -0.2, -18); P_('bmSingh', '1993', BX + 'flash-powder-poof', 0.3, -22)
P_('bmSingh', 'psicólogo', I + 'wood-knock-hit', 0.6, -22); P_('bmSingh', 'Texas', NA + 'counter-bell-ding', 0.0, -22)
P_('bmSingh', 'desenhos', T + 'typewriter-key' if False else UI + 'ui-click-soft', 0.0, -18); P_('bmSingh', 'formas', UI + 'ui-click-soft', 0.0, -18); P_('bmSingh', 'perguntou', NA + 'question-prompt', 0.0, -20)
P_('bmProporcao', 'ganhou', RG + '8-bit-level-up', 0.0, -22); P_('bmProporcao', 'novo', I + 'wood-knock-hit', 0.0, -18); P_('bmProporcao', 'novo', I + 'wood-knock-hit', 0.0, -18, nth=1)
P_('bmProporcao', 'cintura', C + 'cartoon-spring-twang-long' if False else C + 'cartoon-twang-2', 0.0, -20); P_('bmProporcao', '30', BX + 'sub-boom-short', 0.0, -20)
P_('bmProporcao', 'países', WH + 'spinning-fly-by-whoosh', 0.0, -24); P_('bmProporcao', 'culturas', P + 'bubble-wrap-pop', 0.0, -24, dur=0.8)
P_('bmProporcao', 'surpreendente', C + 'drum-roll-long', -0.4, -22, dur=1.8, fade_out=0.2); P_('bmProporcao', 'depois', I + 'cymbal-crash-hit', 0.0, -22, dur=1.0, fade_out=0.3)
P_('bmCegos', '2010', T + 'page-turn', -0.2, -18); P_('bmCegos', 'cegos', I + 'light-hit-tap', 0.0, -20); P_('bmCegos', 'cegos', I + 'light-hit-tap', 0.3, -22)
P_('bmCegos', 'visto', HH + 'ear-ringing-tinnitus', 0.0, -32, dur=1.0, fade_out=0.4); P_('bmCegos', 'Tocando', T + 'map-paper-rustle', 0.0, -24, dur=1.0)
P_('bmCegos', 'escolheram', NA + 'success-chime', 0.0, -20); P_('bmCegos', 'TV', C + 'wrong-buzzer-long', 0.0, -24, dur=0.5); P_('bmCegos', 'Instagram', C + 'wrong-buzzer-long', 0.0, -24, dur=0.5)
P_('bmCegos', 'fábrica', I + 'hammer-nail-hit', 0.0, -16)
P_('bmCurva', '2015', T + 'page-turn', -0.2, -18); P_('bmCurva', 'estudo', GL + 'radio-tuning-sweep', 0.0, -28, dur=1.0); P_('bmCurva', 'preciso', UI + 'ui-select', 0.0, -20)
P_('bmCurva', 'curva', C + 'cartoon-tiptoe-woodblock', 0.0, -24, dur=1.0); P_('bmCurva', '45', NA + 'idea-ding', 0.0, -18); P_('bmCurva', 'ângulo', NA + 'question-prompt', 0.0, -20)
P_('bmEquilibrio', 'equilibrar', C + 'slinky-spring-bounce', 0.0, -24, dur=1.2); P_('bmEquilibrio', 'gravidez', NA + 'wind-chime-sparkle', 0.0, -22); P_('bmEquilibrio', 'coluna', NA + 'success-confirmation', 0.0, -20)
bed(NW + 'forest-birds-ambience', B('bmPre'), B('bmForma'), -32); P_('bmPre', 'buscando', P + 'pluck-pop', 0.3, -18); P_('bmPre', 'meses', T + 'book-page-flip', 0.0, -22)
P_('bmForma', 'tamanho', C + 'wrong-answer-buzzer', 0.2, -22); P_('bmForma', 'cérebro', GL + 'computer-data-glitch-1', 0.0, -26)
for w in ('forma', 'curva', 'proporção'): P_('bmForma', w, NA + 'confirmation-ding', 0.1, -20)
P_('bmAncestrais', 'decide', I + 'hammer-nail-hit', 0.0, -18); P_('bmAncestrais', 'milhões', L + 'crowd-chatter-walla', 0.0, -30, dur=1.6, fade_out=0.4)
P_('bmCultura', 'cultura', CS + 'paparazzi-shutters-short', 0.0, -22, dur=0.8); P_('bmCultura', 'moda', CS + 'dslr-double-shutter', 0.0, -22); P_('bmCultura', 'gosto', CS + 'dslr-shutter-click', 0.0, -22)
P_('bmCultura', 'concurso', C + 'party-horn-blower', 0.0, -22); P_('bmCultura', 'bumbum', C + 'crowd-applause', 0.0, -26, dur=1.2, fade_out=0.3)
P_('bmCultura', 'cirurgia', MC + 'cash-register-beep', 0.4, -16); P_('bmCultura', 'reais', MC + 'coins-falling', 0.0, -18, dur=1.2, fade_out=0.3)
P_('bmPrograma', 'programa', GL + 'computer-data-glitch-2', 0.0, -22); P_('bmPrograma', 'rodando', RG + '8-bit-menu-select', 0.0, -22); P_('bmPrograma', 'antigo', T + 'typewriter-bell', 0.0, -22)
bed(NW + 'small-waves-on-beach', B('bmFecho'), DUR, -32)
P_('bmFecho', 'pegarem', C + 'wolf-whistle', -0.2, -24); P_('bmFecho', 'olhando', C + 'record-scratch', 0.2, -20)
P_('bmFecho', 'evolução', BX + 'flash-powder-poof', -0.1, -20); P_('bmFecho', 'evolução', C + 'ba-dum-tss-joke-drum', 0.5, -20)
P_('bmFecho', 'melhor', C + 'face-slap' if False else C + 'cartoon-twang', 0.0, -20); P_('bmFecho', 'usar', C + 'rimshot-joke-drum-fill', 0.1, -20)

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
def have(n): return (not n.startswith('meta:') and os.path.exists(os.path.join(LIB, n + '.wav'))) or os.path.exists('sfx/' + n.replace('meta:', 'meta-').replace('/', '--') + '.flac') or any(os.path.exists(g) for g in __import__('glob').glob('../*/sfx/' + n.replace('meta:', 'meta-').replace('/', '--') + '.flac'))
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
