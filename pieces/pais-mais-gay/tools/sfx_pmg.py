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
DUR = 118.0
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
# ---------------------------------------------------------------- scene sounds «Qual é o país mais gay da América Latina?»
def card(sc, dt, db=-20): S_(UI + 'ui-select', B(sc) + dt, db)
def rise(sc, dt, db=-18): S_(C + 'cartoon-boing-short', B(sc) + dt, db)
def fly(sc, db=-20): S_(WH + 'sci-fi-fly-by-whoosh', B(sc) + 0.05, db, dur=0.9, fade_out=0.2)
S_(WH + 'mega-swoosh', 0.02, -16, dur=0.6); P_('pmHook', 'gay', NA + 'magic-chime-sparkle', 0.0, -20); P_('pmHook', 'América', WH + 'slow-motion-whoosh', -0.1, -20, dur=1.0)
P_('pmHook', 'Latina', NA + 'question-prompt', 0.2, -20)
fly('mArgNo'); rise('mArgNo', 0.55); P_('mArgNo', 'Argentina', C + 'wrong-answer-buzzer', 0.0, -20, dur=0.6); P_('mArgNo', 'Argentina', I + 'punch-impact-dry', 0.0, -18)
P_('pmPodioPerto', 'chegou', C + 'cartoon-spring-twang-long', 0.0, -22, dur=1.0); P_('pmPodioPerto', 'perto', C + 'body-fall-thud', 0.1, -20)
bed(HH + 'clock-ticking-tension', B('pmSegredo'), B('mPeru'), -28)
P_('pmSegredo', 'esconde', DH + 'wooden-drawer-close', 0.0, -20); P_('pmSegredo', 'número', NA + 'question-prompt', 0.0, -20); P_('pmSegredo', 'governo', HH + 'heartbeat-slow', 0.0, -24, dur=1.2)
P_('pmSegredo', 'explicar', C + 'record-scratch-short', 0.0, -22)
fly('mPeru'); rise('mPeru', 0.75); P_('mPeru', 'Peru', P + 'drop-pop', 0.1, -18); card('mPeru', 0.9)
for k in range(4): P_('mPeru', '4', P + 'pluck-pop', 0.3 + k * 0.22, -20)
bed(NW + 'strong-wind', B('pmPeru'), B('mMex'), -34); P_('pmPeru', 'isso', H + 'shush-quiet-please', 0.0, -22, dur=1.0)
P_('pmPeru', 'contou', AN + 'goat-bleat', 0.2, -24, dur=0.8); P_('pmPeru', 'pesquisa', C + 'cartoon-tiptoe-woodblock', 0.0, -24, dur=0.9)
fly('mMex'); rise('mMex', 0.65); P_('mMex', 'México', P + 'drop-pop', 0.1, -18); card('mMex', 0.85)
P_('pmCasa', 'governo', 'meta:FEETHmn_ShoeWoodWalk_OS_01', 0.0, -22, dur=1.0); P_('pmCasa', 'casa', DH + 'door-knock-three-times', 0.3, -18, dur=1.0, nth=1)
P_('pmCasa', 'achou', L + 'teens-cheering-yeah', 0.0, -26, dur=1.2, fade_out=0.3)
for k in range(10): P_('pmCasa', 'achou', UI + 'ui-scroll-tick', 0.05 + k * 0.1, -24)
P_('pmCasa', 'LGBT', NA + 'counter-bell-ding', 0.0, -18)
P_('pmMuito', 'Parece', H + 'surprised-wah-exclamation', 0.0, -22); P_('pmMuito', 'muito', C + 'cartoon-boing', 0.0, -22)
P_('mMexPct', 'só', C + 'fail-buzzer-toy', 0.0, -22, nth=1)
for k in range(5): P_('mMexPct', '5', P + 'pluck-pop', 0.2 + k * 0.2, -20)
P_('mDobro', 'próximo', WH + 'rope-whoosh-long', 0.0, -20, dur=1.4); P_('mDobro', 'dobro', NA + 'idea-ding', 0.0, -18)
fly('mChile'); rise('mChile', 0.6); P_('mChile', 'Chile', P + 'drop-pop', 0.05, -18); card('mChile', 0.8)
bed(NW + 'small-waves-on-beach', B('pmCasamento'), B('pmCorrida'), -32)
P_('pmCasamento', '2022', T + 'page-turn', -0.2, -18); P_('pmCasamento', 'casar', DH + 'champagne-glass-toast', 0.0, -18); P_('pmCasamento', 'casar', C + 'party-horn-blower', 0.3, -22)
P_('pmEmpanada', 'empanada', H + 'apple-crunch-bite', 0.2, -16); P_('pmEmpanada', 'tudo', L + 'small-audience-applause', 0.0, -26, dur=1.2, fade_out=0.3)
P_('pmCorrida', 'terceiro', SG + 'referee-whistle', 0.0, -22, dur=0.8); P_('pmCorrida', 'passou', RS + 'zap-rise-three-tone', 0.0, -24); P_('pmCorrida', 'pouco', CS + 'dslr-shutter-click', 0.0, -18)
fly('mColombia'); rise('mColombia', 0.65); P_('mColombia', 'Colômbia', P + 'drop-pop', 0.05, -18); card('mColombia', 0.8)
P_('mColombia', 'dobro', NA + 'success-chime', 0.0, -20)
fly('mColArg', -18); P_('mColArg', 'Argentina', NA + 'question-prompt', 0.0, -20)
rise('mArg', 0.0); P_('mArg', '2010', T + 'page-turn', 0.0, -18); P_('mArg', 'primeiro', NA + 'success-confirmation', 0.0, -18)
bed(L + 'protest-crowd-shouting', B('pmCongresso'), B('mArgInteiro'), -28); P_('pmCongresso', 'liberar', L + 'big-crowd-applause', 0.0, -22, dur=1.6, fade_out=0.4); P_('pmCongresso', 'casamento', C + 'party-horn-long-blow', 0.0, -24)
for k in range(8): P_('mArgInteiro', 'país', P + 'bubble-wrap-pop', k * 0.12, -24, dur=0.3)
P_('pmDocumento', 'dois', T + 'page-turn', 0.0, -18); P_('pmDocumento', 'aprovou', TYP + 'office-stapler' if False else T + 'office-stapler', 0.0, -18); P_('pmDocumento', 'mais', NA + 'magic-chime-sparkle', 0.0, -18, nth=0)
P_('pmPodioPorque', 'tudo', HH + 'heartbeat-slow', 0.0, -26, dur=1.0); P_('pmPodioPorque', 'segundo', C + 'crickets-awkward-silence', 0.0, -28, dur=1.2, fade_out=0.3)
for k in range(9): P_('pmBoludo', 'digitando', UI + 'keyboard-key-press', -0.4 + k * 0.13, -22)
P_('pmBoludo', 'Como', NA + 'message-received-tone', 0.0, -18); P_('pmBoludo', 'boludo', C + 'record-scratch', 0.1, -20)
for k in range(4): P_('pmComenta', 'comentários', NA + 'notification-ping-2', k * 0.35, -22)
P_('pmComenta', 'escreveu', UI + 'button-click', 0.0, -16); P_('pmComenta', 'lá', C + 'rimshot-joke-drum-fill', -0.6, -20)
riser(B('mBrasilDark') + 0.05, 1.0, -24); P_('mBrasilDark', 'maior', HH + 'heartbeat-fast', 0.0, -24, dur=1.2)
for k in range(15): P_('mBrasilDark', '15', P + 'pluck-pop', 0.2 + k * 0.07, -24)
bed(L + 'outdoor-show-applause', B('pmParada'), B('mBrasil'), -28); P_('pmParada', 'parada', C + 'stadium-air-horn-blast', 0.0, -24, dur=0.8); P_('pmParada', 'Guinness', NA + 'hotel-bell-ring', 0.0, -18)
P_('pmParada', 'mundo', L + 'big-crowd-applause', 0.0, -24, dur=1.0)
P_('mBrasil', 'Brasil', I + 'cymbal-crash-hit', -0.05, -18, dur=1.2, fade_out=0.3); P_('mBrasil', 'Brasil', C + 'party-horn-blower', 0.1, -20); P_('mBrasil', 'Brasil', L + 'teens-cheering-yeah', 0.15, -22, dur=1.2, fade_out=0.3)
P_('pmLembra', 'lembra', HH + 'clock-ticking-tension', 0.0, -24, dur=1.4); P_('pmLembra', 'começo', DH + 'wooden-drawer-open', -0.2, -18); P_('pmLembra', 'começo', NA + 'magic-chime-sparkle', 0.2, -20)
P_('pmIBGE', 'IBGE', NA + 'doorbell-ding-dong', 0.2, -20, dur=1.2)
for k in range(10): P_('pmIBGE', 'contar', UI + 'ui-scroll-tick', 0.1 + k * 0.1, -24)
P_('pmIBGE', 'admitiram', C + 'fail-buzzer-toy', 0.0, -20)
P_('pmVinte', 'seriam', RS + 'shepard-tone-riser', 0.0, -24, dur=1.2, fade_out=0.2); P_('pmVinte', '20', I + 'deep-tom-drum-hit', 0.0, -18)
P_('pmCade', 'cadê', C + 'crickets-awkward-silence', 0.0, -24, dur=1.2, fade_out=0.3); P_('pmCade', 'resto', AN + 'owl-hoot', 0.0, -28, dur=0.8)
P_('pmArmario', 'armário', HH + 'creaking-door-slow', -0.4, -20, dur=1.2, fade_out=0.3); P_('pmArmario', 'armário', C + 'baby-toy-squeak', 0.5, -24)
P_('pmFinal', '2,9', UI + 'ui-select', 0.0, -20); P_('pmFinal', 'mais', UI + 'ui-select', 0.0, -20); P_('pmFinal', 'Comenta', NA + 'notification-ping-3', 0.0, -18)
for k in range(3): P_('pmFinal', 'Comenta', NA + 'notification-ping-2', 0.25 + k * 0.25, -22)
S_(NA + 'success-confirmation', DUR - 0.9, -20)

# ---------------------------------------------------------------- energy: a punch on the strong hit words, a whoosh on every entrance
HITSND = [I + 'punch-impact-dry', I + 'soft-thud-impact', I + 'deep-tom-drum-hit']; ENTSND = {'drop': C + 'boing-jump-short', 'slide': WH + 'quick-swipe-transition', 'spring': C + 'cartoon-boing-short'}
for k_, h in enumerate(meta.get('hits', [])):
    if h['k'] < 3 or any(abs(h['t'] - x) < 0.12 for x in SCENE_T): continue
    place(HITSND[k_ % 3], h['t'], -24, dur=0.6, fade_out=0.15)
for e in meta.get('entries', []):
    if e.get('kind') in ENTSND and not any(abs(e['t'] + 0.2 - x) < 0.15 for x in SCENE_T): place(ENTSND[e['kind']], e['t'] + 0.2, -26, dur=0.6, fade_out=0.15)
# the new hook (show stage, stadium, vault, press room)
bed(L + 'crowd-chatter-walla', 0.0, B('pmSegredo'), -30)
P_('mArgNo', 'Argentina', NA + 'error-buzz', 0.0, -18); P_('pmPodioPerto', 'perto', CS + 'paparazzi-shutters-short', 0.0, -26, dur=0.8)
P_('pmSegredo', 'governo', CS + 'paparazzi-camera-flashes', 0.0, -26, dur=1.2, fade_out=0.3)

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
