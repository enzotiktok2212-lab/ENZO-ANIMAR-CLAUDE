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
DUR = 116.5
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
# ---------------------------------------------------------------- scene sounds «Se você fosse Neymar» (on the words)
CROWD = L + 'big-crowd-applause'; CROWD2 = L + 'outdoor-show-applause'; KICK = SG + 'soccer-ball-kick'; WHI = SG + 'referee-whistle'
# HOOK — the stadium roar, the run, flashes, the name
bed(CROWD, 0.0, 2.0, -28); S_(WH + 'mega-swoosh', 0.02, -18, dur=0.6); S_(KICK, 0.5, -18); P_('hook', 'Neymar', CS + 'paparazzi-camera-flashes', 0.0, -20, dur=1.2, fade_out=0.3); P_('hook', 'Neymar', BX + 'sub-boom-short', 0.0, -18)
# PROMISE — money rain, then the sad stadium
P_('promessa', 'caro', MC + 'cash-register-beep', 0.0, -18); P_('promessa', 'história', MC + 'coins-falling', 0.0, -20, dur=1.2, fade_out=0.3)
P_('promessa', 'mesmo', HH + 'heartbeat-slow', 0.0, -22, dur=1.6, fade_out=0.4); P_('promessa', 'chorando', H + 'sniffing-nose', 0.0, -24); bed(CROWD2, W('promessa', 'num') - 0.1, END('promessa'), -36)
P_('promessa', 'Unidos', I + 'bell-impact-heavy', 0.0, -24, dur=1.2, fade_out=0.4)
# DRIBBLE — the defender falls; death dribbled (thunder)
P_('dribla', 'driblar', WH + 'whip-whoosh-snap', 0.0, -18); P_('dribla', 'zagueiro', I + 'body-drop-on-floor', 0.0, -18); P_('dribla', 'dribla', NW + 'thunder-clap-single', 0.0, -18, dur=1.6, fade_out=0.4); P_('dribla', 'morte', BX + 'deep-bass-boom', 0.0, -20)
# THE CRASH — rain, skid, the baby laughs
bed(NW + 'heavy-summer-rain', B('serra') - 0.2, W('serra', 'Você'), -26); P_('serra', 'carro', VH + 'car-engine-start', 0.0, -26, dur=1.0); P_('serra', 'derrapa', VH + 'long-tire-skid', 0.0, -14, dur=1.4, fade_out=0.3)
P_('serra', 'serra', I + 'heavy-metal-impact', 0.1, -16); P_('serra', 'serra', NW + 'distant-thunder-rumble', 0.2, -24, dur=1.0); P_('serra', 'arranhão', L + 'baby-amused-giggle', -0.3, -20, dur=1.4, fade_out=0.3); P_('serra', 'arranhão', NA + 'magic-chime-sparkle', 0.0, -24)
# MADRID / SANTOS — juggling, the offer, the hug
for k in range(4): P_('madrid', 'catorze', SG + 'ball-bounce', k * 0.3, -22)
P_('madrid', 'Real', L + 'one-person-clapping', 0.0, -24, dur=1.0); P_('madrid', 'Santos', DH + 'door-open' if False else I + 'wood-knock-hit', 0.0, -22); P_('madrid', 'oferta', T + 'paper-rip-long', 0.0, -26, dur=0.5); P_('madrid', 'oferta', MC + 'cash-register-scan-beep', 0.3, -18)
P_('madrid', 'visto', MC + 'coins-falling', 0.0, -20, dur=1.0); P_('madrid', 'fica', L + 'kids-screaming-playing', 0.0, -30, dur=1.2, fade_out=0.3); P_('madrid', 'fica', NA + 'success-chime', 0.0, -22)
# FATHER AT 19
P_('pai', 'dezenove', L + 'baby-amused-giggle', 0.0, -24, dur=1.2, fade_out=0.3); P_('pai', 'pai', NA + 'wind-chime-sparkle', 0.0, -22, dur=1.0); P_('pai', 'Davi', NA + 'magic-chime-sparkle', 0.0, -22)
P_('pai', 'Guarda', RS + 'zap-rise-three-tone', 0.0, -22); P_('pai', 'nome', I + 'soft-thud-impact', 0.0, -18)
# 2014 — crowd, the knee, the crack, the stretcher, 7–1
bed(CROWD, B('copa14'), W('copa14', 'quebra'), -28); P_('copa14', 'joelhada', I + 'heavy-punch-impact', 0.0, -14); P_('copa14', 'joelhada', H + 'cry-of-pain-argh', 0.1, -20)
P_('copa14', 'quebra', HH + 'bone-crack', 0.0, -16); P_('copa14', 'vértebra', HH + 'heart-monitor-flatline' if False else VH + 'ambulance-siren', 0.0, -30, dur=1.4, fade_out=0.4)
for k in range(7): P_('copa14', 'assiste', I + 'light-hit-tap', 0.25 + k * 0.2, -22 + k * 0.6)
P_('copa14', 'sete', BX + 'deep-bass-boom', 0.0, -18); P_('copa14', 'Guarda', RS + 'zap-rise-three-tone', 0.0, -22); P_('copa14', 'número', I + 'bell-impact-heavy', 0.0, -22, dur=1.0)
# THE COMEBACK — tunnel, clock, free kick, penalty, the pass, 6–1 explosion
P_('virada', 'Barcelona', L + 'crowd-chatter-walla', 0.0, -30, dur=1.4, fade_out=0.3); P_('virada', 'três', HH + 'clock-ticking-tension', 0.0, -22, dur=1.6, fade_out=0.3)
P_('virada', 'PSG', KICK, -0.2, -14); bed(CROWD, W('virada', 'PSG') + 0.2, W('virada', 'dois') + 0.3, -22); P_('virada', 'dois', KICK, 0.0, -14); P_('virada', 'passe', KICK, 0.0, -16)
P_('virada', 'Seis', CROWD, 0.0, -14, dur=2.8, fade_out=0.8); P_('virada', 'Seis', I + 'cymbal-crash-hit', 0.0, -18); P_('virada', 'Seis', SG + 'stadium-horn-triple', 0.3, -24, dur=1.2)
P_('virada', 'Champions', L + 'teens-cheering-yeah', -0.3, -22, dur=1.2, fade_out=0.3)
# PSG — the slam, «compra você», the counter, refused, lawyers marching, the door
P_('psg', 'PSG', HH + 'clock-ticking-tension', 0.0, -28, dur=1.0); P_('psg', 'humilhou', I + 'wood-knock-hit', 0.0, -14); P_('psg', 'humilhou', I + 'wood-knock-hit', 0.25, -16)
P_('psg', 'Compra', CS + 'paparazzi-camera-flashes', 0.0, -20, dur=1.0, fade_out=0.3); P_('psg', 'Compra', BX + 'sub-boom-short', 0.0, -18)
P_('psg', 'Duzentos', MC + 'cash-register-beep', 0.0, -16); P_('psg', 'milhões', MC + 'coins-falling', 0.0, -18, dur=1.4, fade_out=0.3); P_('psg', 'euros', MC + 'cash-register-scan-beep', 0.0, -18)
P_('psg', 'Tanto', NA + 'magic-chime-sparkle', 0.0, -24); P_('psg', 'recusa', C + 'wrong-buzzer-long', 0.0, -22, dur=0.8); P_('psg', 'receber', I + 'soft-thud-impact', 0.0, -16)
for k in range(5): P_('psg', 'advogados', DH + 'footsteps-on-wood' if False else I + 'light-hit-tap', k * 0.3, -24)
P_('psg', 'mãos', DH + 'door-knock-three-times', 0.0, -22, dur=0.9); P_('psg', 'Barcelona', MC + 'coins-handful', 0.0, -20)
# QATAR — the dribble, the goal, 77 = Pelé, the clock, the equaliser, the shoot-out
bed(CROWD2, B('catar'), W('catar', 'Faltando'), -28); P_('catar', 'faz', KICK, 0.0, -16); P_('catar', 'golaço', CROWD, 0.0, -16, dur=2.0, fade_out=0.6); P_('catar', 'Pelé', NA + 'success-confirmation', 0.0, -20)
P_('catar', 'Faltando', HH + 'clock-ticking-tension', 0.0, -20, dur=1.6, fade_out=0.3); P_('catar', 'empata', KICK, -0.3, -16); P_('catar', 'empata', BX + 'deep-bass-boom', 0.0, -18)
P_('catar', 'pênaltis', WHI, -0.4, -20); P_('catar', 'pênaltis', HH + 'heartbeat-slow', 0.0, -20, dur=1.4, fade_out=0.4)
# SAUDI ARABIA — the jet, the contract, the knee, 1 goal, the trolley, 400 million, the Vila
P_('arabia', 'Arábia', WH + 'spaceship-pass-whoosh', -0.2, -18, dur=1.4, fade_out=0.3); P_('arabia', 'oferta', NA + 'magic-chime-sparkle', 0.0, -20, dur=1.0); P_('arabia', 'planeta', MC + 'cash-register-beep', 0.0, -18)
P_('arabia', 'joga', CROWD2, 0.0, -30, dur=1.4, fade_out=0.3); P_('arabia', 'partidas', HH + 'bone-crack', 0.0, -16); P_('arabia', 'partidas', H + 'cry-of-pain-argh', 0.1, -22)
P_('arabia', 'gol', C + 'crickets-awkward-silence', 0.0, -22, dur=1.2, fade_out=0.3); P_('arabia', 'abre', VH + 'handbrake-pull' if False else I + 'soft-thud-impact', 0.0, -18)
P_('arabia', 'quatrocentos', MC + 'coins-falling', 0.0, -16, dur=1.6, fade_out=0.4); P_('arabia', 'reais', MC + 'cash-register-beep', 0.0, -16); P_('arabia', 'Santos', CROWD, -0.3, -16, dur=1.8, fade_out=0.5)
# 6–0 — Vasco, the board, the flashback, the stamp, crying, the message
bed(CROWD2, B('seiszero'), W('seiszero', 'Lembra'), -30)
for k in range(6): P_('seiszero', 'seis', I + 'deep-tom-drum-hit', k * 0.25, -20 + k * 0.5)
P_('seiszero', 'Lembra', GL + 'crt-tv-turn-off', 0.0, -22); P_('seiszero', 'seu', I + 'bell-impact-heavy', 0.0, -18, dur=1.2, fade_out=0.3)
P_('seiszero', 'chorando', H + 'sniffing-nose', 0.0, -22); P_('seiszero', 'escreve', T + 'fast-keyboard-typing', 0.0, -24, dur=1.0); P_('seiszero', 'pai', NA + 'message-received-tone', -0.1, -16)
# THE LAST WORLD CUP — flashes, Haaland, the penalty, the goal, the final whistle, tears
P_('copa26', 'trinta', CS + 'paparazzi-shutters-short', 0.0, -22, dur=0.8); P_('copa26', 'última', SG + 'stadium-horn-triple', 0.0, -24, dur=1.2); bed(CROWD2, W('copa26', 'última'), W('copa26', 'você', 1) - 0.4, -30)
P_('copa26', 'Haaland', BX + 'sub-boom-short', 0.0, -18); P_('copa26', 'acréscimos', HH + 'heartbeat-fast', 0.0, -18, dur=1.4, fade_out=0.2); P_('copa26', 'faz', KICK, -0.2, -12)
P_('copa26', 'faz', CROWD, 0.0, -14, dur=2.4, fade_out=0.7); P_('copa26', 'velho', NA + 'success-confirmation', 0.0, -20)
P_('copa26', 'Mas', WHI, 0.0, -14); P_('copa26', 'chora', H + 'sniffing-nose', 0.0, -22); P_('copa26', 'prometido', I + 'bell-impact-heavy', 0.0, -24, dur=1.4, fade_out=0.5)
# THE END — the baby, the empty pedestal, the calendar, the question
P_('fecho', 'bebê', L + 'baby-amused-giggle', 0.0, -26, dur=1.2, fade_out=0.3); P_('fecho', 'nunca', HH + 'ear-ringing-tinnitus', 0.0, -30, dur=1.2, fade_out=0.4)
P_('fecho', 'contrato', T + 'paper-rip-long', 0.0, -26, dur=0.5); P_('fecho', 'último', T + 'page-turn', 0.0, -20); P_('fecho', 'ano', HH + 'clock-ticking-tension', 0.0, -26, dur=1.0)
P_('fecho', 'pergunta', L + 'crowd-chatter-walla', 0.0, -30, dur=1.2, fade_out=0.3); P_('fecho', 'drible', NA + 'question-prompt', 0.0, -18); P_('fecho', 'drible', BX + 'deep-bass-boom', 0.3, -20)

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
