#!/usr/bin/env python3
"""Se você fosse Bonnie Blue — the SFX stem from REAL recordings (no synth): renders/stem-sfx.wav.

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
DUR = 160.4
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

# ---------------------------------------------------------------- scene sounds «Se você fosse Bonnie Blue» (on the words)
def P_(sc, w, nm, dt=0.0, db=-20, nth=0, **k): tryS(nm, sc, w, dt, db, nth, **k)
# HOOK — the selfie (shutter + crowd), her name with flashes; 1.057; the cell; the money; the mystery box
S_(WH + 'mega-swoosh', 0.02, -18, dur=0.6); S_(CS + 'dslr-shutter-click', 0.35, -14); S_(L + 'crowd-chatter-walla', 0.1, -30, dur=1.4, fade_out=0.4)
P_('hook', 'Bonnie', CS + 'paparazzi-camera-flashes', 0.0, -20, dur=1.0, fade_out=0.3); P_('hook', 'Bonnie', NA + 'magic-chime-sparkle', 0.05, -22, dur=0.9)
P_('h1057', 'mil', MC + 'cash-register-scan-beep', 0.0, -22); P_('h1057', 'homens', L + 'crowd-chatter-walla', 0.0, -28, dur=1.2, fade_out=0.3); P_('h1057', 'num', HH + 'clock-ticking-tension', 0.0, -22, dur=1.2, fade_out=0.3); P_('h1057', 'dia', BX + 'sub-boom-short', 0.0, -18)
P_('hbali', 'presa', I + 'metal-gate-slam', 0.0, -14); P_('hbali', 'Bali', VH + 'police-siren', 0.0, -30, dur=1.0, fade_out=0.3)
P_('hmilhao', 'milhão', MC + 'coins-falling', 0.0, -18, dur=1.4, fade_out=0.3); P_('hmilhao', 'mês', MC + 'cash-register-beep', 0.0, -20)
P_('hdesafio', 'desafios', HH + 'heartbeat-slow', 0.0, -22, dur=1.0); riser(W('hdesafio', 'mudou'), 0.8, -24); P_('hdesafio', 'mudou', BX + 'deep-bass-boom', 0.0, -18); P_('hdesafio', 'sempre', NA + 'magic-chime-sparkle', 0.0, -24, dur=0.8)
# LIFE — village, school, the NHS office, the wedding, the flight
P_('nasce', 'nasce', H + 'baby-crying', 0.0, -30, dur=1.0, fade_out=0.3); P_('nasce', 'noventa', P + 'drop-pop', 0.0, -18); P_('nasce', 'vila', AN + 'crow-caw', 0.0, -36, dur=0.6); P_('nasce', 'Inglaterra', NA + 'small-hand-bell', 0.0, -26, dur=0.8)
P_('tia', 'Tia', NA + 'wind-chime-sparkle', 0.0, -22, dur=1.0)
P_('normal', 'normal', NA + 'confirmation-ding', 0.0, -22); P_('normal', 'Escola', NA + 'small-hand-bell', 0.0, -24, dur=0.8); P_('normal', 'normal', NA + 'confirmation-ding', 0.0, -22, nth=1)
P_('namorado', 'Namorado', C + 'kiss-smooch', 0.0, -22); P_('namorado', 'escola', NA + 'wind-chime-sparkle', 0.0, -26, dur=0.8)
P_('nhs', 'escritório', T + 'fast-keyboard-typing', 0.0, -26, dur=1.2, fade_out=0.3); P_('nhs', 'NHS', NA + 'success-chime', 0.0, -22); P_('nhs', 'SUS', T + 'office-stapler', 0.0, -22); P_('nhs', 'nove', HH + 'clock-ticking-tension', 0.0, -24, dur=1.0); P_('nhs', 'cinco', H + 'big-yawn', 0.0, -26, dur=1.0)
P_('casa', 'Casa', HH + 'church-bell-ringing', 0.0, -28, dur=1.2, fade_out=0.4); P_('casa', 'namorado', L + 'small-room-applause', 0.0, -28, dur=1.0); P_('casa', 'mudam', WH + 'spaceship-pass-whoosh', 0.0, -22, dur=1.2); P_('casa', 'Austrália', P + 'drop-pop', 0.0, -20)
P_('salario', 'salário', MC + 'coin-drop-clink', 0.0, -20); P_('salario', 'nunca', C + 'wrong-answer-buzzer', 0.0, -22, dur=0.6); P_('salario', 'rica', C + 'crickets-awkward-silence', 0.0, -28, dur=0.8)
P_('conta', 'noite', AN + 'owl-hoot', 0.0, -30, dur=0.8); P_('conta', 'conta', T + 'typewriter-key', 0.0, -22); P_('conta', 'conta', NA + 'idea-ding', 0.2, -20)
P_('onlyfans', 'abre', UI + 'mouse-click', 0.0, -18); P_('onlyfans', 'OnlyFans', NA + 'notification-ping-2', 0.0, -20); P_('onlyfans', 'Nome', T + 'typewriter-key', 0.0, -22); P_('onlyfans', 'Bonnie', CS + 'paparazzi-shutters-short', 0.0, -22, dur=0.8); P_('onlyfans', 'Blue', NA + 'magic-chime-sparkle', 0.0, -22, dur=0.9)
# THE RULE OF SHOCK
P_('segredo', 'segredo', H + 'shh-short', 0.0, -22); P_('segredo', 'bonita', C + 'wrong-answer-buzzer', 0.0, -24, dur=0.6); P_('segredo', 'polêmica', BX + 'thunder-crack-boom', 0.0, -22, dur=1.2, fade_out=0.4)
for k in range(4): P_('segredo', 'polêmica', NA + 'notification-ping-' + str(k + 1), 0.25 + k * 0.14, -26)
P_('regra', 'simples', I + 'wood-knock-hit', 0.0, -20); P_('regra', 'absurdo', C + 'record-scratch-short', 0.0, -22)
for k in range(6): P_('regra', 'comenta', NA + 'notification-ping-' + str(k % 5 + 1), k * 0.12 - 0.3, -24)
P_('regra', 'odeia', L + 'crowd-chatter-walla', 0.0, -28, dur=1.2, fade_out=0.3)
# SCHOOLIES → visa → Fiji
P_('schoolies', 'primeiro', T + 'map-paper-rustle', 0.0, -24, dur=0.6); P_('schoolies', 'Schoolies', L + 'bar-concert-applause', 0.0, -30, dur=1.4, fade_out=0.4); P_('schoolies', 'dezoito', C + 'party-horn-short', 0.0, -24)
P_('explode', 'explode', BX + 'deep-bass-boom', 0.0, -16); P_('explode', 'petição', T + 'paper-rip-long', 0.0, -24, dur=0.6); P_('explode', 'semana', HH + 'clock-ticking-tension', 0.0, -24, dur=1.0); P_('explode', 'cancelam', T + 'office-stapler', 0.0, -16); P_('explode', 'visto', C + 'wrong-buzzer-long', 0.0, -24, dur=0.8)
P_('fiji', 'Fiji', WH + 'spaceship-pass-whoosh', 0.0, -22, dur=1.0); P_('fiji', 'expulsa', DH + 'door-slam-hard', 0.0, -16); P_('fiji', 'também', C + 'fail-buzzer-toy', 0.0, -22)
P_('nome', 'Resultado', RS + 'power-up-sweep', 0.0, -24); for_k = [P_('nome', 'mundo', NA + 'notification-ping-' + str(k + 1), k * 0.15, -24) for k in range(5)]; P_('nome', 'nome', CS + 'paparazzi-camera-flashes', 0.0, -20, dur=1.2, fade_out=0.3)
P_('aquecimento', 'aquecimento', SG + 'referee-whistle', 0.0, -22, dur=0.8); P_('aquecimento', 'isso', NW + 'match-strike', 0.0, -24)
# LONDON — the queue, the count, the 1.057
P_('londres', 'Janeiro', T + 'page-turn', 0.0, -20); P_('londres', 'Londres', HH + 'church-bell-ringing', 0.0, -26, dur=1.4, fade_out=0.4)
P_('vagas', 'vagas', T + 'fast-keyboard-typing', 0.0, -24, dur=1.0); P_('vagas', 'internet', NA + 'success-confirmation', 0.0, -20)
P_('fila', 'fila', L + 'crowd-chatter-walla', 0.0, -26, dur=1.6, fade_out=0.4); P_('fila', 'porta', DH + 'door-knock-three-times', 0.0, -22, dur=0.9); P_('fila', 'Doze', HH + 'clock-ticking-tension', 0.0, -22, dur=1.0)
for k in range(5): P_('fila', 'conta', UI + 'mouse-click', k * 0.18, -22)
P_('lembra', 'Lembra', RS + 'falling-shepard-tone', 0.0, -26, dur=1.2, fade_out=0.3); P_('lembra', 'aqui', DH + 'door-knock-three-times', 0.0, -22, dur=0.8); P_('lembra', 'Mil', BX + 'sub-boom-short', 0.0, -16); P_('lembra', 'sete', MC + 'cash-register-beep', 0.0, -20)
P_('prova', 'prova', C + 'wrong-answer-buzzer', 0.0, -24, dur=0.5); P_('prova', 'desmente', C + 'wrong-answer-buzzer', 0.0, -24, dur=0.5); P_('prova', 'dinheiro', MC + 'coins-falling', 0.0, -18, dur=1.4, fade_out=0.3); P_('prova', 'explode', BX + 'deep-bass-boom', 0.0, -20)
P_('parar', 'parar', C + 'boing-jump-short', 0.0, -22)
# THE GLASS BOX → banned → another site
P_('zoo', 'zoológico', AN + 'parrot-chirp', 0.0, -28, dur=0.6); P_('zoo', 'vidro', I + 'glass-shatter', 0.0, -30, dur=0.4); P_('zoo', 'Vinte', HH + 'clock-ticking-tension', 0.0, -22, dur=1.2); P_('zoo', 'mil', L + 'crowd-chatter-walla', 0.0, -26, dur=1.2, fade_out=0.3)
P_('banida', 'chega', H + 'shh-short', 0.0, -20); P_('banida', 'bane', I + 'metal-gate-slam', 0.0, -16); P_('banida', 'sempre', DH + 'door-lock-key', 0.0, -18)
P_('site', 'site', DH + 'door-open', 0.0, -22); P_('site', 'muda', WH + 'quick-swipe-transition', 0.0, -22, dur=0.6)
P_('filme', 'Channel', CS + '8mm-movie-camera-rolling', 0.0, -26, dur=1.4, fade_out=0.3); P_('filme', 'filme', I + 'wood-knock-hit', 0.0, -20); P_('filme', 'assiste', L + 'small-audience-applause', 0.0, -30, dur=1.0); P_('filme', 'acaba', I + 'glass-shatter', 0.0, -24, dur=0.8)
# THE VAN → Bali → the fine
P_('van', 'van', VH + 'car-horn-honks-triple', 0.0, -24, dur=1.0); P_('van', 'roda', VH + 'car-door-open-close', 0.0, -24); P_('van', 'calouros', L + 'bar-concert-applause', 0.0, -30, dur=1.2, fade_out=0.3)
P_('van', 'proíbem', I + 'metal-gate-slam', 0.0, -18); P_('van', 'cancelam', T + 'office-stapler', 0.0, -18); P_('van', 'filma', CS + 'dslr-shutter-click', 0.0, -18); P_('van', 'lucra', MC + 'cash-register-beep', 0.0, -18)
P_('bali', 'Bali', WH + 'spaceship-pass-whoosh', -0.2, -20, dur=1.2); P_('bali', 'erro', C + 'record-scratch', 0.0, -18, dur=0.8)
P_('cadeia', 'cadeia', I + 'metal-gate-slam', 0.0, -16); P_('cadeia', 'polícia', VH + 'police-siren', 0.0, -22, dur=1.6, fade_out=0.4); P_('cadeia', 'invade', DH + 'door-slam-hard', 0.0, -16); P_('cadeia', 'quinze', BX + 'deep-bass-boom', 0.0, -18)
P_('multa', 'pena', I + 'wood-knock-hit', 0.0, -18); P_('multa', 'final', I + 'wood-knock-hit', 0.0, -18); P_('multa', 'doze', MC + 'coin-drop-clink', 0.0, -18); P_('multa', 'dólares', C + 'crickets-awkward-silence', 0.0, -26, dur=0.8)
P_('multa', 'trinta', NA + 'digital-watch-beep', 0.0, -20); P_('multa', 'segundos', MC + 'cash-register-beep', 0.0, -20)
# THE LAST CHALLENGE → the baby
P_('ultimo', 'chega', HH + 'heartbeat-slow', 0.0, -22, dur=1.2); riser(W('ultimo', 'desafio'), 0.8, -24); P_('ultimo', 'desafio', BX + 'sub-boom-short', 0.0, -18)
P_('quatrocentos', 'Quatrocentos', MC + 'cash-register-scan-beep', 0.0, -22); P_('quatrocentos', 'homens', L + 'crowd-chatter-walla', 0.0, -28, dur=1.0); P_('quatrocentos', 'proteção', NA + 'error-buzz', 0.0, -22); P_('quatrocentos', 'objetivo', NA + 'question-prompt', 0.0, -22); P_('quatrocentos', 'Engravidar', WH + 'whip-whoosh-snap', 0.0, -20)
P_('barriga', 'barriga', CS + 'paparazzi-camera-flashes', 0.0, -22, dur=1.0); P_('barriga', 'silicone', C + 'record-scratch-short', 0.0, -20); P_('barriga', 'atenção', C + 'boing-jump-short', 0.0, -22)
P_('hospital', 'agosto', T + 'page-turn', 0.0, -20); P_('hospital', 'hospital', CS + 'paparazzi-shutters-short', 0.0, -22, dur=0.8); P_('hospital', 'William', SG + 'stadium-horn-triple', 0.0, -32, dur=0.8)
P_('hospital', 'bebê', H + 'baby-crying', 0.0, -26, dur=1.0, fade_out=0.3); P_('hospital', 'desafio', NA + 'magic-chime-sparkle', 0.0, -20, dur=1.0); P_('hospital', 'sempre', BX + 'deep-bass-boom', 0.0, -20)
P_('pai', 'pai', NA + 'question-prompt', 0.0, -20); P_('pai', 'sabe', C + 'crickets-awkward-silence', 0.0, -24, dur=1.0)
# THE END
P_('menina', 'menina', NA + 'wind-chime-sparkle', 0.0, -24, dur=1.2); P_('menina', 'escritório', T + 'typewriter-bell', 0.0, -24)
P_('fim', 'mãe', H + 'baby-crying', 0.0, -32, dur=0.6); P_('fim', 'milionária', MC + 'coins-falling', 0.0, -20, dur=1.2, fade_out=0.3); riser(W('fim', 'próximo'), 1.2, -24); P_('fim', 'desafio', L + 'outdoor-show-applause', 0.0, -26, dur=1.6, fade_out=0.6)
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

# v2 (user: varied sounds on the cuts): every hard cut with no scene sound nearby gets a soft swish, never the same twice in a row
SOFT = [n for n in [WH + 'quick-game-swish-1', WH + 'quick-game-swish-2', WH + 'quick-game-swish-3', WH + 'air-swipe-whoosh', WH + 'quick-swipe-transition', WH + 'bamboo-swoosh-fast', WH + 'rope-whoosh-short', UI + 'mouse-click', P + 'pluck-pop', P + 'drop-pop'] if have(n)]
n_soft = 0; lastS = None
for c in meta['cuts']:
    if c['type'] != 'cut' or any(abs(c['t'] - s) < 0.22 for s in SCENE_T): continue
    pick = rng.choice([x for x in SOFT if x != lastS]); lastS = pick
    place(pick, c['t'], -27 + rng.uniform(-1.5, 1.0), dur=0.5, fade_out=0.12, pan=rng.uniform(-0.3, 0.3), peak_at=True); n_soft += 1
print(f'soft swishes on {n_soft} hard cuts')
y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
