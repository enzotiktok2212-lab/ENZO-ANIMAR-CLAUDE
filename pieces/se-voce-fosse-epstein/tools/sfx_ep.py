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
DUR = 284.8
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
# HOOK — files drop, the island and the jet, the name with flashes and a cell door
S_(WH + 'mega-swoosh', 0.02, -18, dur=0.6); S_(I + 'soft-thud-impact', 0.42, -14); S_(T + 'map-paper-rustle', 0.5, -24, dur=0.6)
P_('hook', 'se', NW + 'small-waves-on-beach', -0.05, -24, dur=0.9, fade_out=0.3); P_('hook', 'fosse', WH + 'spaceship-pass-whoosh', 0.0, -24, dur=0.9)
P_('hook', 'Jeffrey', CS + 'paparazzi-camera-flashes', 0.0, -20, dur=1.2, fade_out=0.3); P_('hook', 'Epstein', I + 'metal-gate-slam', 0.1, -16); P_('hook', 'Epstein', BX + 'sub-boom-short', 0.05, -18)
# PROMISE — island, Boeing, princes and presidents
P_('promessa', 'ilha', NW + 'small-waves-on-beach', 0.0, -26, dur=1.6, fade_out=0.4); P_('promessa', 'ilha', NA + 'magic-chime-sparkle', 0.2, -24, dur=0.8)
P_('promessa', 'Boeing', WH + 'spaceship-pass-whoosh', -0.1, -20, dur=1.4, fade_out=0.3); P_('promessa', 'príncipes', L + 'small-audience-applause', 0.0, -28, dur=1.4, fade_out=0.4); P_('promessa', 'presidentes', CS + 'paparazzi-shutters-short', 0.0, -24, dur=0.8)
# CELL — the walk, the night clock, the REC light dies
P_('cela', 'terminar', I + 'metal-gate-slam', 0.2, -18); P_('cela', 'onde', HH + 'clock-ticking-tension', 0.0, -24, dur=1.6, fade_out=0.3); P_('cela', 'noite', NW + 'night-crickets-ambience', 0.0, -32, dur=1.4, fade_out=0.4)
P_('cela', 'câmeras', UI + 'ui-switch-off', 0.0, -18); P_('cela', 'gravam', GL + 'crt-tv-turn-off', 0.0, -16); P_('cela', 'gravam', BX + 'sub-boom-short', 0.05, -20)
# BROOKLYN — map pin, the beach, the park
P_('brooklyn', 'Brooklyn', P + 'drop-pop', 0.0, -18); P_('brooklyn', 'colado', NW + 'ocean-waves', 0.0, -28, dur=2.0, fade_out=0.4); P_('brooklyn', 'Coney', AN + 'crow-caw', 0.1, -34, dur=0.8)
P_('brooklyn', 'pai', NW + 'storm-wind-in-trees', 0.0, -34, dur=1.6, fade_out=0.4); P_('brooklyn', 'jardineiro', T + 'paper-crumple', 0.0, -26, dur=0.6); P_('brooklyn', 'prefeitura', L + 'toddler-giggle', 0.0, -28, dur=0.8)
P_('pobre', 'Dinheiro', MC + 'coin-drop-clink', 0.0, -22); P_('pobre', 'Quase', C + 'crickets-awkward-silence', 0.0, -24, dur=1.2, fade_out=0.3)
P_('piano', 'cinco', P + 'party-horn-short' if False else C + 'party-horn-short', 0.0, -24); P_('piano', 'anos', NA + 'magic-chime-sparkle', 0.0, -24, dur=0.8); P_('piano', 'piano', NA + 'wind-chime-sparkle', 0.0, -22, dur=1.0)
P_('pula', 'Pula', C + 'boing-jump-short', 0.0, -18); P_('pula', 'duas', C + 'cartoon-boing-spring', 0.0, -20); P_('pula', 'escola', NA + 'success-chime', 0.0, -22)
P_('faculdades', 'abandona', DH + 'door-slam-hard', 0.0, -20); P_('faculdades', 'faculdades', T + 'book-close', 0.0, -18)
# TEACHER — no diploma, chalk, the rich school, NYC
P_('professor', 'diploma', C + 'wrong-answer-buzzer', 0.0, -24, dur=0.6); P_('professor', 'professor', T + 'typewriter-key', 0.0, -22); P_('professor', 'matemática', T + 'pencil' if False else T + 'office-stapler', 0.0, -26)
P_('professor', 'caras', MC + 'cash-register-beep', 0.0, -20); P_('professor', 'Nova', VH + 'car-horn-honks-triple', 0.0, -28, dur=1.0)
P_('barr', 'meses', T + 'page-turn', 0.0, -20); P_('barr', 'antes', T + 'page-turn', 0.0, -20); P_('barr', 'dirigida', DH + 'door-knock-three-times', 0.0, -24, dur=0.9); P_('barr', 'Donald', I + 'bell-impact-heavy', 0.0, -22)
P_('guarda', 'Guarda', RS + 'zap-rise-three-tone', 0.0, -24); P_('guarda', 'nome', HH + 'heartbeat-slow', 0.0, -24, dur=0.8)
# WALL STREET — crossroads, the parent, the bank, the giant, the job
P_('bearstearns', 'vida', RS + 'power-up-sweep', 0.0, -24); P_('bearstearns', 'pai', L + 'crowd-chatter-walla', 0.0, -32, dur=1.4, fade_out=0.4); P_('bearstearns', 'Bear', I + 'big-gong-hit', 0.0, -24, dur=1.4, fade_out=0.4)
P_('bearstearns', 'Wall', L + 'busy-room-walla', 0.0, -30, dur=1.6, fade_out=0.4); P_('bearstearns', 'emprego', NA + 'success-confirmation', 0.0, -20); P_('bearstearns', 'emprego', C + 'party-horn-blower', 0.1, -26)
P_('socio', 'Quatro', T + 'fast-keyboard-typing', 0.0, -26, dur=1.2); P_('socio', 'sócio', P + 'champagne-cork-pop', 0.0, -18); P_('socio', 'sócio', L + 'small-room-applause', 0.1, -28, dur=1.2, fade_out=0.3)
P_('demitido', 'embora', DH + 'door-slam-hard', 0.0, -16); P_('demitido', 'nunca', C + 'crickets-awkward-silence', 0.0, -26, dur=1.0); P_('demitido', 'porquê', CS + 'burst-mode-shutter', 0.0, -24, dur=0.6)
P_('cacador', 'vender', T + 'typewriter-bell', 0.0, -22); P_('cacador', 'caçador', T + 'map-paper-rustle', 0.0, -24, dur=0.8); P_('cacador', 'fortunas', MC + 'coins-falling', 0.0, -20, dur=1.2, fade_out=0.3)
P_('agente', 'alguns', H + 'shh-short', 0.0, -22); P_('agente', 'secreto', GW + 'gun-hammer-cock', 0.0, -22); P_('agente', 'secreto', HH + 'knife-blade-vibrate', 0.1, -28, dur=0.8)
# WEXNER — handshake, billionaire, the brand
P_('wexner', 'Wexner', NA + 'shop-door-chime', 0.0, -22); P_('wexner', 'bilionário', MC + 'coins-jingle', 0.0, -20, dur=1.2); P_('wexner', 'Victoria', NA + 'magic-chime-sparkle', 0.0, -22, dur=1.0)
P_('cheques', 'assinar', T + 'paper-rip-long', 0.0, -24, dur=0.6); P_('cheques', 'cheques', MC + 'cash-register-beep', 0.0, -22); P_('cheques', 'comprar', I + 'wood-knock-hit', 0.0, -20); P_('cheques', 'vender', I + 'wood-knock-hit', 0.0, -20); P_('cheques', 'nome', T + 'office-stapler', 0.0, -22)
P_('mansao', 'Manhattan', P + 'drop-pop', 0.0, -20)
for k in range(7): P_('mansao', 'sete', P + 'pluck-pop', k * 0.13, -24)
P_('mansao', 'ficando', DH + 'door-lock-key', 0.0, -20); P_('mansao', 'você', L + 'small-room-applause', 0.0, -30, dur=1.0)
P_('ninguem', 'ninguém', C + 'crickets-awkward-silence', 0.0, -26, dur=1.0); P_('ninguem', 'dinheiro', MC + 'coins-falling', 0.0, -20, dur=1.4, fade_out=0.3)
# THE ISLAND
P_('ilha', 'todo', L + 'crowd-chatter-walla', 0.0, -30, dur=1.4, fade_out=0.4); riser(W('ilha', 'ilha'), 1.0, -24); P_('ilha', 'ilha', NW + 'ocean-waves', 0.0, -24, dur=2.0, fade_out=0.5)
for k in range(4): P_('compra', 'mil', P + 'pluck-pop', k * 0.18, -22)
P_('compra', 'compra', T + 'paper-rip-long', 0.0, -26, dur=0.5); P_('compra', 'Caribe', P + 'drop-pop', 0.0, -20); P_('compra', 'oito', MC + 'cash-register-scan-beep', 0.0, -20); P_('compra', 'dólares', MC + 'coins-handful', 0.0, -22)
P_('templo', 'ponto', WH + 'rope-whoosh-short', 0.0, -24); P_('templo', 'constrói', I + 'hammer-nail-hit', 0.0, -22); P_('templo', 'estranho', I + 'hammer-nail-hit', 0.0, -22)
P_('templo', 'listrado', WH + 'soft-sheet-whoosh', 0.0, -24); P_('templo', 'cúpula', HH + 'church-bell-ringing', 0.0, -30, dur=1.2, fade_out=0.4); P_('templo', 'dourada', NA + 'magic-chime-sparkle', 0.0, -20, dur=1.0)
P_('misterio', 'Ninguém', HH + 'ghost-flute-howl', 0.0, -28, dur=1.6, fade_out=0.4); P_('misterio', 'servia', NA + 'question-prompt', 0.0, -22)
P_('furacao', 'furacão', NW + 'storm-wind-in-trees', 0.0, -22, dur=2.4, fade_out=0.5); P_('furacao', 'arranca', I + 'heavy-metal-impact', 0.0, -18); P_('furacao', 'mar', NW + 'water-bubbles', 0.0, -22, dur=1.2, fade_out=0.3); P_('furacao', 'some', C + 'big-water-splash', 0.0, -20)
P_('boeing', 'convidados', VH + 'car-door-open-close', 0.0, -22); P_('boeing', 'Boeing', WH + 'spaceship-pass-whoosh', -0.2, -18, dur=1.6, fade_out=0.4); P_('boeing', 'sete', VH + 'propeller-plane-pass', 0.0, -32, dur=1.0, fade_out=0.3)
P_('apelido', 'moradores', L + 'crowd-chatter-walla', 0.0, -30, dur=1.4, fade_out=0.3); P_('apelido', 'apelido', H + 'shh-short', 0.0, -22); P_('apelido', 'Lolita', T + 'page-turn', 0.0, -20); P_('apelido', 'Express', BX + 'sub-boom-short', 0.0, -20)
# FAMOUS FRIENDS
P_('amigos', 'dinheiro', T + 'book-page-flip', 0.0, -22); P_('amigos', 'coleciona', CS + 'instamatic-film-shutter', 0.0, -22); P_('amigos', 'famosos', CS + 'paparazzi-shutters-short', 0.0, -22, dur=0.8)
P_('clinton', 'Bill', CS + 'paparazzi-camera-flashes', 0.0, -24, dur=1.0, fade_out=0.3); P_('clinton', 'voa', WH + 'spaceship-pass-whoosh', 0.0, -24, dur=1.2); P_('clinton', 'nunca', CS + 'burst-mode-six-shots', 0.0, -24, dur=1.0)
P_('trump', 'Trump', CS + 'paparazzi-shutters-short', 0.0, -22, dur=0.8); P_('trump', 'festas', L + 'bar-concert-applause', 0.0, -30, dur=1.6, fade_out=0.4); P_('trump', 'expulsou', DH + 'door-slam-hard', 0.0, -16); P_('trump', 'clube', C + 'body-fall-thud', 0.0, -22)
P_('andrew', 'príncipe', SG + 'stadium-horn-triple', 0.0, -32, dur=1.0); P_('andrew', 'rainha', HH + 'church-bell-ringing', 0.0, -30, dur=1.2, fade_out=0.3); P_('andrew', 'foto', CS + 'vintage-camera-click', 0.0, -18); P_('andrew', 'dezessete', BX + 'deep-bass-boom', 0.0, -18)
P_('virginia', 'Virginia', NA + 'wind-chime-sparkle', 0.0, -24, dur=1.0); P_('virginia', 'Guarda', RS + 'zap-rise-three-tone', 0.0, -24)
# THE COMPLAINT — cold from here
P_('denuncia', 'mãe', NW + 'heavy-summer-rain', 0.0, -32, dur=2.4, fade_out=0.5); P_('denuncia', 'polícia', VH + 'police-siren', 0.0, -32, dur=1.4, fade_out=0.4)
P_('verdade', 'advogados', I + 'deep-tom-drum-hit', 0.0, -20); P_('verdade', 'dinheiro', MC + 'coins-falling', 0.0, -24, dur=1.0); P_('verdade', 'verdade', I + 'bell-impact-heavy', 0.0, -22)
P_('verdade', 'catorze', HH + 'heartbeat-slow', 0.0, -22, dur=1.4, fade_out=0.3); P_('verdade', 'mansão', P + 'drop-pop', 0.0, -20)
P_('fbi36', 'FBI', DH + 'door-slam-hard', -0.1, -18)
for k in range(6): P_('fbi36', 'trinta', T + 'office-stapler', k * 0.15, -24 - k * 0.5)
P_('fbi36', 'meninas', BX + 'deep-bass-boom', 0.0, -20)
P_('perpetua', 'prisão', I + 'metal-gate-slam', 0.0, -16); P_('perpetua', 'perpétua', I + 'big-gong-hit', 0.0, -20, dur=1.4, fade_out=0.4)
P_('acordo', 'advogados', VH + 'car-door-open-close', 0.0, -24); P_('acordo', 'secreto', H + 'shh-short', 0.0, -22); P_('acordo', 'dois', T + 'office-stapler', 0.0, -20); P_('acordo', 'crimes', C + 'record-scratch-short', 0.0, -22)
P_('dozehoras', 'preso', I + 'metal-gate-slam', 0.0, -20); P_('dozehoras', 'sai', DH + 'door-open', 0.0, -20); P_('dozehoras', 'doze', HH + 'clock-ticking-tension', 0.0, -24, dur=1.2, fade_out=0.3)
P_('livre', 'livre', L + 'small-audience-applause', 0.0, -26, dur=1.2, fade_out=0.3); P_('livre', 'treze', T + 'page-turn', 0.0, -22)
P_('onzedias', 'Treze', T + 'book-page-flip', 0.0, -22); P_('onzedias', 'trinta', NW + 'match-strike', 0.0, -22); P_('onzedias', 'onze', HH + 'heartbeat-slow', 0.0, -22, dur=1.4, fade_out=0.3)
P_('gates', 'poderosos', VH + 'car-door-open-close', 0.0, -24); P_('gates', 'continuam', DH + 'electronic-doorbell', 0.0, -24); P_('gates', 'Bill', CS + 'paparazzi-shutters-short', 0.0, -24, dur=0.6)
P_('gates', 'várias', DH + 'champagne-glass-toast', 0.0, -24); P_('gates', 'erro', C + 'wrong-buzzer-long', 0.0, -26, dur=0.8)
# THE ARREST
P_('pista', 'onze', T + 'book-page-flip', 0.0, -22); P_('pista', 'jatinho', WH + 'spaceship-pass-whoosh', 0.0, -20, dur=1.8, fade_out=0.4); P_('pista', 'Paris', VH + 'long-tire-skid', 0.2, -26, dur=0.8)
P_('pista', 'FBI', VH + 'police-siren', 0.0, -22, dur=2.0, fade_out=0.5); P_('pista', 'pista', VH + 'tire-screech', 0.0, -22)
P_('fotos', 'mansão', I + 'heavy-body-hit', 0.0, -18); P_('fotos', 'acham', DH + 'wooden-drawer-open', 0.0, -22); P_('fotos', 'centenas', T + 'map-paper-rustle', 0.0, -22, dur=1.0); P_('fotos', 'menores', BX + 'deep-bass-boom', 0.0, -18)
P_('cofre', 'agente', GW + 'gun-hammer-cock', 0.0, -22); P_('cofre', 'cofre', DH + 'door-lock-key', 0.0, -20); P_('cofre', 'tem', HH + 'tombstone-slide-open', 0.0, -24, dur=1.0)
P_('cofre', 'setenta', MC + 'coins-handful', 0.0, -20); P_('cofre', 'diamantes', NA + 'magic-chime-sparkle', 0.0, -20, dur=1.0); P_('cofre', 'passaporte', T + 'page-turn', 0.0, -20); P_('cofre', 'falso', NA + 'error-buzz', 0.0, -22)
# THE CELL — sparse, cold, nothing shown
P_('morto', 'mês', T + 'book-page-flip', 0.0, -22); P_('morto', 'madrugada', HH + 'clock-ticking-tension', 0.0, -26, dur=1.6, fade_out=0.4); P_('morto', 'encontrado', HH + 'heart-monitor-flatline', 0.0, -26, dur=1.6, fade_out=0.5)
P_('oficial', 'suicídio', T + 'office-stapler', 0.0, -18); P_('oficial', 'suicídio', I + 'bell-impact-heavy', 0.05, -24)
P_('cameras', 'lembra', RS + 'falling-shepard-tone', 0.0, -26, dur=1.2, fade_out=0.3); P_('cameras', 'gravou', GL + 'radio-static-interference', 0.0, -22, dur=1.4, fade_out=0.3)
P_('guardas', 'meia', HH + 'clock-ticking-tension', 0.0, -24, dur=1.4, fade_out=0.3); P_('guardas', 'horas', C + 'cartoon-snore', 0.0, -24, dur=1.4, fade_out=0.3); P_('guardas', 'falsificam', T + 'paper-rip-long', 0.0, -22, dur=0.8)
P_('minuto', 'vídeo', GL + 'radio-tuning-sweep', 0.0, -26, dur=1.0); P_('minuto', 'falta', GL + 'computer-data-glitch-1', 0.0, -18); P_('minuto', 'minuto', BX + 'sub-boom-short', 0.0, -18)
P_('ministro', 'quem', NA + 'question-prompt', 0.0, -22); P_('ministro', 'noite', HH + 'heartbeat-slow', 0.0, -24, dur=1.0)
P_('williambarr', 'William', BX + 'thunder-crack-boom', 0.0, -18, dur=1.6, fade_out=0.5); P_('williambarr', 'filho', C + 'record-scratch-short', 0.0, -22); P_('williambarr', 'escola', NA + 'wind-chime-sparkle', 0.0, -26, dur=1.2)
# AFTER HIS DEATH
P_('julgamento', 'julgamento', I + 'big-gong-hit', 0.0, -22, dur=1.4, fade_out=0.4); P_('julgamento', 'segredos', T + 'map-paper-rustle', 0.0, -20, dur=1.2, fade_out=0.3)
P_('maxwell', 'Ghislaine', VH + 'police-siren', 0.0, -32, dur=1.4, fade_out=0.4); P_('maxwell', 'vinte', I + 'wood-knock-hit', 0.0, -16); P_('maxwell', 'recrutar', I + 'metal-gate-slam', 0.0, -20)
P_('jpmorgan', 'JPMorgan', I + 'big-gong-hit', 0.0, -26, dur=1.0); P_('jpmorgan', 'banco', DH + 'wooden-drawer-open', 0.0, -22); P_('jpmorgan', 'duzentos', MC + 'coins-falling', 0.0, -18, dur=2.0, fade_out=0.4); P_('jpmorgan', 'vítimas', MC + 'cash-register-beep', 0.0, -20)
P_('andrewtitulo', 'acordo', T + 'paper-rip-long', 0.0, -24, dur=0.6); P_('andrewtitulo', 'Virginia', T + 'office-stapler', 0.0, -20); P_('andrewtitulo', 'Charles', SG + 'stadium-horn-triple', 0.0, -32, dur=0.8); P_('andrewtitulo', 'tira', WH + 'whip-whoosh-snap', 0.0, -20); P_('andrewtitulo', 'príncipe', C + 'body-fall-thud', 0.2, -22, nth=1)
P_('naove', 'Virginia', NW + 'rain-on-puddles', 0.0, -28, dur=2.0, fade_out=0.5)
P_('luta', 'ouvida', CS + 'paparazzi-shutters-short', 0.0, -26, dur=0.8); P_('luta', 'morre', HH + 'heartbeat-slow', 0.0, -26, dur=1.2, fade_out=0.4); P_('luta', 'quarenta', NW + 'match-strike', 0.0, -26)
P_('pedido', 'pedido', T + 'typewriter-key', 0.0, -24); P_('pedido', 'morrer', T + 'slow-keyboard-typing', 0.0, -30, dur=1.4, fade_out=0.3); P_('pedido', 'livro', T + 'page-turn', 0.0, -22)
P_('livro', 'Seis', T + 'book-page-flip', 0.0, -22); P_('livro', 'título', T + 'book-close', 0.0, -20); P_('livro', 'ninguém', NA + 'wind-chime-sparkle', 0.0, -24, dur=1.2)
P_('congresso', 'Congresso', I + 'wood-knock-hit', 0.0, -20); P_('congresso', 'abrir', DH + 'door-lock-key', 0.0, -20); P_('congresso', 'quatrocentos', MC + 'cash-register-scan-beep', 0.0, -24); P_('congresso', 'um', L + 'big-crowd-applause', 0.0, -26, dur=1.4, fade_out=0.4)
P_('paginas', 'Saem', T + 'map-paper-rustle', 0.0, -20, dur=1.6, fade_out=0.4); P_('paginas', 'três', T + 'typewriter-bell', 0.0, -22)
for k in range(5): P_('paginas', 'cai', C + 'body-fall-thud', k * 0.2, -24)
# THE END
P_('menino', 'menino', NA + 'wind-chime-sparkle', 0.0, -26, dur=1.4, fade_out=0.4); P_('menino', 'construiu', I + 'hammer-nail-hit', 0.0, -24); P_('menino', 'perguntas', H + 'shh-short', 0.0, -24)
P_('meninas', 'meninas', HH + 'heartbeat-slow', 0.0, -26, dur=1.2, fade_out=0.3); riser(W('meninas', 'hoje'), 1.4, -24); P_('meninas', 'hoje', L + 'outdoor-show-applause', 0.0, -26, dur=2.4, fade_out=0.8); P_('meninas', 'mundo', NA + 'magic-chime-sparkle', 0.0, -22, dur=1.4)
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

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
