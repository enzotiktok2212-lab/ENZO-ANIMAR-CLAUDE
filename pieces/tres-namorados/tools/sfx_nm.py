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
DUR = 106.4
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
# ---------------------------------------------------------------- scene sounds «Três namorados» (on the words)
S_(WH + 'mega-swoosh', 0.0, -12, dur=0.7, peak_at=False); S_(I + 'deep-tom-drum-hit', 0.42, -16)   # the opening fast zoom
bed(L + 'restaurant-chatter', 0.0, 0.01, -40)
for k in range(3): S_(P + 'pluck-pop', B('nmHook') + 0.35 + k * 0.4, -18); S_(C + 'kiss-smooch', B('nmHook') + 0.5 + k * 0.4, -26)
P_('nmHook', 'três', NA + 'magic-chime-sparkle', 0.0, -22); P_('nmHook', 'sem', H + 'shh-short', 0.2, -18); P_('nmHook', 'descobrir', NA + 'question-prompt', 0.0, -22)
P_('nmAno', 'faz', WH + 'soft-sheet-whoosh', 0.0, -22); P_('nmAno', 'ano', T + 'book-page-flip', -0.3, -20); P_('nmAno', 'regras', NA + 'wind-chime-sparkle', 0.0, -20)
P_('nmErro', 'presta', HH + 'heartbeat-slow', 0.0, -24, dur=2.5, fade_out=0.5); P_('nmErro', 'erro', NA + 'error-buzz', 0.0, -22); P_('nmErro', 'final', BX + 'sub-boom-short', 0.1, -20)
P_('nmRegra1', 'Regra', I + 'soft-thud-impact', 0.3, -16); P_('nmRegra1', 'chamar', T + 'typewriter-key', 0.0, -22)
for w in ('ninguém', 'pelo', 'nome'): P_('nmRegra1', w, C + 'wrong-answer-buzzer', 0.0, -28, dur=0.3)
P_('nmRegra1', 'três', C + 'kiss-smooch', 0.2, -22); P_('nmRegra1', 'amor', NA + 'magic-chime-sparkle', 0.0, -20); P_('nmRegra1', 'amor', C + 'kiss-smooch', 0.4, -22)
P_('nmErrado', 'errado', C + 'record-scratch', 0.0, -18); P_('nmErrado', 'acabou', I + 'plate-smash-hit', -0.05, -16); P_('nmErrado', 'tudo', BX + 'deep-bass-boom', 0.0, -20)
P_('nmAgenda', 'Regra', I + 'soft-thud-impact', 0.3, -16); P_('nmAgenda', 'agenda', T + 'paper-tear', 0.0, -24, dur=0.5)
for w in ('Rafa', 'Diego', 'Léo'): P_('nmAgenda', w, T + 'typewriter-key', -0.05, -18); P_('nmAgenda', w, P + 'drop-pop', 0.15, -22)
P_('nmAgenda', 'domingo', NA + 'question-prompt', 0.0, -18); P_('nmAgenda', 'mãe', L + 'toddler-giggle', 0.0, -30, dur=0.8); P_('nmAgenda', 'almoça', DH + 'glass-clink-cheers', 0.0, -24)
P_('nmMundos', 'Regra', I + 'soft-thud-impact', 0.3, -16); P_('nmMundos', 'encostar', T + 'paper-tear', 0.0, -18)
P_('nmMundos', 'academia', I + 'hammer-drop-concrete', -0.1, -22); P_('nmMundos', 'trabalho', T + 'slow-keyboard-typing', -0.4, -22, dur=1.0); P_('nmMundos', 'aplicativo', NA + 'notification-ping-2', 0.0, -18)
P_('nmMundos', 'amigo', I + 'punch-impact-dry', 0.3, -20); P_('nmMundos', 'Nem', I + 'big-gong-hit', 0.0, -20, dur=1.2, fade_out=0.4)
P_('nmNada', 'Regra', I + 'soft-thud-impact', 0.3, -16); P_('nmNada', 'perfume', WH + 'soft-sheet-whoosh', 0.0, -18); P_('nmNada', 'perfume', NA + 'wind-chime-sparkle', 0.3, -24)
P_('nmNada', 'esquecido', NA + 'error-alert', 0.0, -24); P_('nmNada', 'elástico', P + 'cork-pop-single', 0.0, -18)
for k, w in enumerate(('presente', 'sempre', 'diferente')): P_('nmNada', w, P + 'pluck-pop', 0.0, -18)
P_('nmNada', 'vezes', NA + 'success-chime', 0.0, -22)
P_('nmCelular', 'difícil', HH + 'heartbeat-fast', 0.0, -22, dur=1.2); P_('nmCelular', 'celular', I + 'soft-thud-impact', 0.2, -14)
P_('nmCelular', 'fofoqueira', L + 'crowd-chatter-walla', -0.6, -28, dur=1.2, fade_out=0.3); P_('nmCelular', 'entrega', NA + 'notification-ping-1', 0.0, -20)
P_('nmCelular', 'desligada', UI + 'ui-switch-on', 0.0, -14); P_('nmCelular', 'desligado', UI + 'ui-switch-on', 0.0, -14)
P_('nmCelular', 'nenhuma', C + 'wrong-answer-buzzer', 0.0, -22); P_('nmCelular', 'virado', WH + 'quick-swipe-transition', 0.0, -20); P_('nmCelular', 'mesa', I + 'wood-knock-hit', 0.0, -14)
P_('nmFunciona', 'funciona', NA + 'success-confirmation', 0.0, -20); P_('nmFunciona', 'até', C + 'record-scratch-short', -0.1, -18)
P_('nmFunciona', 'Dia', T + 'paper-tear', -0.3, -22, dur=0.4); P_('nmFunciona', 'Namorados', BX + 'deep-bass-boom', 0.0, -18); P_('nmFunciona', 'Namorados', HH + 'church-bell-ringing', 0.1, -28, dur=1.0, fade_out=0.4)
P_('nmJantares', 'noite', L + 'restaurant-chatter', 0.0, -30, dur=4.0, fade_out=0.5)
for w in ('oito', 'dez', 'meia'): P_('nmJantares', w, NA + 'small-hand-bell', 0.0, -18); P_('nmJantares', w, WH + 'fast-whoosh-sword', 0.2, -24)
for k in range(3): P_('nmJantares', 'vezes', DH + 'glass-clink-cheers', 0.1 + k * 0.45, -24)
P_('nmJantares', 'fome', H + 'tired-sigh', 0.2, -22)
P_('nmStory', 'story', CS + 'dslr-shutter-click', -0.1, -14); P_('nmStory', 'rosto', NA + 'notification-ping-3', 0.0, -22)
P_('nmStory', 'anel', NA + 'magic-chime-sparkle', 0.0, -16); P_('nmStory', 'Rafa', HH + 'heartbeat-slow', 0.0, -22, dur=1.0)
P_('nmVibra', 'Meia', HH + 'clock-ticking-tension', 0.0, -18, dur=1.4, fade_out=0.3)
for k in range(3): P_('nmVibra', 'vibra', GL + 'neon-buzz-hum', -0.35 + k * 0.32, -16, dur=0.22)
P_('nmVibra', 'Rafa', NA + 'message-received-tone', 0.0, -14); P_('nmVibra', 'Ei', BX + 'deep-bass-boom', 0.0, -16); P_('nmVibra', 'Diego', HH + 'heartbeat-fast', 0.0, -18, dur=1.2)
P_('nmFecho', 'esqueceu', T + 'book-page-flip', 0.0, -18); P_('nmFecho', 'importante', P + 'cork-pop-single', 0.0, -18)
P_('nmFecho', 'vissem', C + 'record-scratch', 0.0, -18); P_('nmFecho', 'vídeo', L + 'big-crowd-applause', 0.0, -34, dur=0.01)
P_('nmFecho', 'mandou', NA + 'notification-ping-2', 0.0, -18); P_('nmFecho', 'pergunta', NA + 'question-prompt', 0.0, -18); P_('nmFecho', 'domingos', I + 'big-gong-hit', 0.0, -18, dur=1.5, fade_out=0.5)

# ---------------------------------------------------------------- transitions: EVERY transition gets its own sound
# (the hard cuts inside a name stay dry, so the transitions read as chapter marks). One family per type, never the
# same recording on two transitions in a row, its loudest moment on the cut.
POOL = {
    'air':   [WH + 'quick-swipe-transition', WH + 'whip-whoosh-snap', WH + 'fast-whoosh-sword'],
    'wood':  [WH + 'bamboo-swoosh-fast', WH + 'wooden-stick-whoosh', WH + 'soft-sheet-whoosh'],
    'wing':  [WH + 'spinning-fly-by-whoosh', WH + 'spaceship-pass-whoosh'],
    'game':  [WH + 'quick-game-swish-3', WH + 'quick-swipe-transition'],
    'tube':  [WH + 'metal-tube-whoosh-bright', WH + 'sci-fi-fly-by-whoosh'],
    'click': ['meta:SWSH_Swoosh_OS_03', WH + 'whip-whoosh-snap'],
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
