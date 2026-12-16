# Mix: voice (front) + score (ducked under the voice) + SFX cues → renders/audio.wav at −14 LUFS
# SFX_LIB = path to free-sfx-download/sounds (CC0)
import numpy as np, soundfile as sf, json, os, sys, pyloudnorm as pyln
from scipy.signal import resample_poly
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
LIB = os.environ.get('SFX_LIB', '/tmp/claude-0/s/395211029648/scratchpad/sfxlib/sounds')
SR = 44100; DUR = 213.7 + 0.8; N = int(SR * DUR)
def load(p):
    x, sr = sf.read(p, always_2d=True); x = x.mean(1)
    if sr != SR: x = resample_poly(x, SR, sr)
    return x
voice = load(os.path.join(root, 'voice', 'voice.wav')); voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
mus, _ = sf.read(os.path.join(root, 'voice', 'music.wav'), always_2d=True); mus = np.pad(mus, ((0, max(0, N - len(mus))), (0, 0)))[:N]
cues = json.load(open(os.path.join(root, 'voice', 'cues.json')))
sfx = np.zeros((N, 2)); used = []
def S(name, t, db=-12, pan=0.0, fade_in=0.0, length=None, fade_out=0.05):
    p = os.path.join(LIB, name + '.wav')
    if not os.path.exists(p): print('missing', name); return
    x = load(p)
    if length: x = x[: int(length * SR)]
    if fade_in: k = int(fade_in * SR); x[:k] *= np.linspace(0, 1, k)
    k = int(fade_out * SR); x[-k:] *= np.linspace(1, 0, k)
    i = int(max(0, t) * SR); j = min(N, i + len(x)); g = 10 ** (db / 20)
    sfx[i:j, 0] += x[: j - i] * g * np.sqrt(0.5 * (1 - pan)); sfx[i:j, 1] += x[: j - i] * g * np.sqrt(0.5 * (1 + pan)); used.append(name)
def bed(name, t0, t1, db=-24):   # looped ambience over a span
    p = os.path.join(LIB, name + '.wav')
    if not os.path.exists(p): print('missing', name); return
    x = load(p); n = int((t1 - t0) * SR); y = np.tile(x, n // len(x) + 1)[:n]; f = min(int(0.4 * SR), n // 3)
    y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f); i = int(t0 * SR); g = 10 ** (db / 20)
    sfx[i:i + n, 0] += y * g; sfx[i:i + n, 1] += y * g; used.append(name)
shots = cues['shots']
# ---- transitions ----
WH = ['whooshes-transitions/quick-swipe-transition', 'whooshes-transitions/air-whoosh', 'whooshes-transitions/quick-game-swish-1', 'whooshes-transitions/bamboo-swoosh-light', 'whooshes-transitions/air-swipe-whoosh']
for k, s in enumerate(shots[1:], 1):
    t, tr = s['t'], s['tr']
    if tr == 'whip': S('whooshes-transitions/bamboo-swoosh-heavy', t - 0.12, -13, 0.3)
    elif tr == 'zoom': S('whooshes-transitions/mega-swoosh', t - 0.2, -13)
    elif tr == 'flash': S('booms-explosions/sub-boom-short', t, -12); S('whooshes-transitions/metal-tube-whoosh-bright', t - 0.1, -18)
    elif tr == 'dark': S('risers-sweeps/downer-sweep', t - 0.1, -17)
    else: S(WH[k % len(WH)], t - 0.08, -16, (-0.3, 0.3)[k % 2])
    if s['tag']: S('impacts-hits/big-gong-hit', t, -15)
    if s['shake']: S('booms-explosions/deep-bass-boom', s['shake'], -12)
    if s['punch']: S('impacts-hits/heavy-punch-impact', s['punch'], -16)
for c in cues['ui']:
    if c['k'] == 'sticker': S('pops/' + ['cork-pop-single', 'pluck-pop', 'mouth-pop'][hash(c['text']) % 3], c['t'], -19)
    elif c['k'] == 'strike': S('whooshes-transitions/fast-whoosh-sword', c['t'], -17)
    elif c['k'] == 'stamp': S('impacts-hits/heavy-metal-impact', c['t'], -11)
# ---- ambience beds per set ----
BED = {'snowNight': ('nature-weather/strong-wind', -19), 'snowDawn': ('nature-weather/storm-wind-in-trees', -27), 'tibet': ('nature-weather/strong-wind', -25),
       'camp': ('nature-weather/fireplace-crackling', -24), 'campNight': ('nature-weather/night-crickets-ambience', -24), 'forge': ('nature-weather/big-fire-burning', -20),
       'hell': ('nature-weather/big-fire-burning', -19), 'castleNight': ('nature-weather/heavy-summer-rain', -24), 'vampire': ('horror-suspense/howling-wind-chimney', -22),
       'lab': ('glitches-sci-fi/force-field-hum', -24), 'hospital': ('horror-suspense/heartbeat-slow', -22), 'ruins': ('nature-weather/big-fire-burning', -25),
       'throne': ('nature-weather/fireplace-crackling', -28), 'wagon': ('nature-weather/fireplace-crackling', -27), 'screens': ('glitches-sci-fi/neon-buzz-hum', -24), 'hall': ('glitches-sci-fi/neon-buzz-hum', -27)}
i = 0
while i < len(shots):
    j = i
    while j + 1 < len(shots) and shots[j + 1]['set'] == shots[i]['set']: j += 1
    st = shots[i]['set']
    if st in BED: bed(BED[st][0], shots[i]['t'], shots[j]['t'] + shots[j]['dur'], BED[st][1])
    i = j + 1
# ---- story sounds ----
T = {s_['set'] + '@' + str(k): s_['t'] for k, s_ in enumerate(shots)}
def st(k): return shots[k]['t']
def find(phrase_set, nth=0):
    hits = [s_ for s_ in shots if s_['set'] == phrase_set]; return hits[nth]['t'] if len(hits) > nth else None
for k, s in enumerate(shots):
    t = s['t']
    if s['set'] == 'castleNight' and s['tr'] == 'flash': S('booms-explosions/thunder-crack-boom', t + 0.05, -10)
    if s['set'] == 'castleNight': S('nature-weather/distant-thunder-rumble', t + 0.3, -20)
words = json.load(open(os.path.join(root, 'voice', 'words.json')))
def W(phrase, n=0):
    import unicodedata, re
    nm = lambda s_: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s_.lower()))
    p = [nm(x) for x in phrase.split()]; c = 0
    for i in range(len(words)):
        if all(i + q < len(words) and nm(words[i + q]['w']) == p[q] for q in range(len(p))):
            if c == n: return words[i]['t0']
            c += 1
    print('nf', phrase); return None
def at(ph, off=0, n=0):
    t = W(ph, n); return None if t is None else t + off
def cue(name, ph, off=0, db=-12, n=0, **kw):
    t = at(ph, off, n)
    if t is not None: S(name, t, db, **kw)
cue('glitches-sci-fi/force-field-hum', 'Você vai governar', 0.3, -16)
cue('risers-sweeps/sci-fi-force-field-sweep', 'E a sua mãe é', 0.3, -14)
cue('risers-sweeps/bionic-power-effect', 'pra proteger', 0.0, -15)
cue('horror-suspense/monster-grunt', 'faz um pacto', 0.6, -14)
cue('booms-explosions/fire-ignition-whoomp', 'faz um pacto', 1.0, -13)
cue('glitches-sci-fi/amp-connection-crackle', 'Só que o feitiço', 0.6, -12)
cue('booms-explosions/explosion-blast', 'Só que o feitiço', 0.7, -13)
cue('horror-suspense/ghost-moan', 'ela morre', 0.2, -17)
cue('horror-suspense/zombie-groan', 'fica presa no inferno', 0.3, -18)
cue('human-reactions/man-cough', 'Quando a esposa do barão', 0.6, -16)
cue('horror-suspense/heartbeat-slow', 'e o seu pai não consegue', 0.0, -16)
cue('human-reactions/out-of-breath-panting', 'O seu pai foge', 0.1, -15)
cue('horror-suspense/heartbeat-slow', 'Quando amanhece', 0.2, -18)
cue('booms-explosions/thunder-clap-short', 'se vingar do barão', 0.0, -13)
cue('horror-suspense/creaking-door-slow', 'Nas coisas dela', 0.2, -16)
cue('risers-sweeps/power-up-sweep', 'Nas coisas dela', 0.9, -16)
cue('sports-games/referee-whistle', 'pra enganar os guardas', 0.3, -18)
cue('laughs-applause/teens-cheering-yeah', 'Os seus inventos', 0.1, -18)
cue('vehicles-horns/propeller-plane-pass', 'que uma universidade', 0.2, -16)
cue('typing-paper/map-paper-rustle', 'te dá uma bolsa', 0.2, -14)
cue('glitches-sci-fi/sci-fi-door-open', 'uma máquina pra falar', 0.3, -15)
cue('risers-sweeps/sci-fi-charge-up-whistle', 'uma máquina pra falar', 0.6, -15)
cue('horror-suspense/creepy-whisper', 'com a alma da sua mãe', 0.0, -15)
cue('typing-paper/typewriter-key', 'O Reed vê um erro', 0.6, -16)
cue('glitches-sci-fi/computer-data-glitch-1', 'Você não escuta', 0.2, -15)
cue('booms-explosions/explosion-close', 'A máquina explode', 0.0, -7)
cue('human-reactions/cry-of-pain-argh', 'marca o seu rosto', 0.1, -14)
cue('doors-household/door-slam-hard', 'e a universidade te expulsa', 0.4, -14)
cue('impacts-hits/body-drop-on-floor', 'até desmaiar', 0.9, -14)
cue('nature-weather/fireplace-crackling', 'Ali você forja', 0.0, -20)
for k in range(5): cue('impacts-hits/hammer-nail-hit' if k % 2 else 'impacts-hits/iron-bar-drop-clang', 'Ali você forja', 0.06 + 0.44 * k, -13)
cue('booms-explosions/fire-ignition-whoomp', 'em brasa', -0.05, -10)
cue('booms-explosions/flash-powder-poof', 'em brasa', 0.1, -13)
cue('human-reactions/cry-of-pain-argh', 'em brasa', 0.15, -12)
cue('glitches-sci-fi/laser-blast', 'derruba o barão', 0.3, -11)
cue('impacts-hits/heavy-body-hit', 'derruba o barão', 0.55, -12)
cue('human-reactions/shh-short', 'de falar mal do rei', 0.25, -12)
cue('booms-explosions/fire-ignition-whoomp', 'você desce ao inferno', 0.0, -11)
cue('glitches-sci-fi/laser-blaster-shot', 'pra lutar pela alma', 0.1, -12)
cue('glitches-sci-fi/laser-shot', 'pra lutar pela alma', 0.6, -12)
cue('glitches-sci-fi/laser-blast', 'Até que um dia', 0.4, -11)
cue('impacts-hits/heavy-body-hit', 'Até que um dia', 1.3, -12)
cue('risers-sweeps/power-up-rise', 'finalmente liberta ela', 0.0, -14)
cue('human-reactions/girl-scream', 'Por uma armadura mais forte', 1.0, -15)
cue('horror-suspense/ghost-wail', 'a garota que você amava', 0.0, -16)
cue('horror-suspense/heartbeat-fast', 'está pra morrer no parto', -0.3, -15)
cue('risers-sweeps/bionic-power-effect', 'E quem salva a bebê', 0.2, -13)
cue('human-reactions/baby-crying', 'é você', 0.2, -20)
cue('risers-sweeps/power-up-rise', 'Mago Supremo', -0.3, -12)
cue('impacts-hits/gong-strike', 'Mago Supremo', 0.1, -12)
cue('glitches-sci-fi/computer-data-glitch-2', 'Você aparece em todas', 0.0, -13)
cue('glitches-sci-fi/digital-static-burst', 'Você aparece em todas', 0.8, -16)
cue('glitches-sci-fi/laser-blast', 'Mas na sua guerra final', 0.2, -11)
cue('booms-explosions/explosion-far-away', 'Mas na sua guerra final', 0.9, -13)
cue('glitches-sci-fi/laser-shot', 'a pequena Valéria morre', 0.5, -11)
cue('booms-explosions/explosion-blast', 'a pequena Valéria morre', 0.75, -11)
cue('human-reactions/girl-scream', 'a pequena Valéria morre', 0.75, -16)
cue('risers-sweeps/spaceship-rise-pass-long', 'vai até o ser mais poderoso', 0.0, -17)
cue('risers-sweeps/power-up-sweep', 'abre a própria alma', 0.0, -13)
cue('risers-sweeps/downer-sweep', 'os seus poderes', 0.2, -13)
cue('impacts-hits/body-drop-on-floor', 'e a sua vida', 0.7, -12)
cue('human-reactions/nose-sigh', 'Ela volta a respirar', 0.5, -12)
cue('impacts-hits/iron-bar-drop-clang', 'Você, não.', 0.05, -14)
cue('risers-sweeps/power-up-rise', 'Mas o Destino nunca', 1.0, -12)
cue('glitches-sci-fi/force-field-hum', 'Mas o Destino nunca', 1.3, -15)
cue('glitches-sci-fi/laser-blast', 'contra os Vingadores', 0.2, -12)
cue('booms-explosions/thunder-crack-boom', 'os X-Men', 0.3, -13)
cue('booms-explosions/fire-ignition-whoomp', 'e o Quarteto Fantástico', 0.0, -12)
cue('booms-explosions/explosion-blast', 'Tudo ao mesmo tempo', 0.1, -10)
cue('glitches-sci-fi/laser-blaster-shot', 'Tudo ao mesmo tempo', 0.3, -12)
# ---- automatic: what happens on screen ----
from collections import defaultdict
rngf = np.random.default_rng(3)
def foot(t, db=-20, heavy=False):
    n = int(0.12 * SR); tt = np.arange(n) / SR
    x = np.sin(2 * np.pi * (70 if heavy else 110) * tt) * np.exp(-tt * 40) + rngf.standard_normal(n) * np.exp(-tt * 70) * 0.5
    from scipy.signal import butter, lfilter
    b, a = butter(2, (900 if heavy else 2200) / (SR / 2)); x = lfilter(b, a, x)
    i = int(t * SR); j = min(N, i + n); g = 10 ** (db / 20); sfx[i:j, 0] += x[:j - i] * g; sfx[i:j, 1] += x[:j - i] * g
SNOW = {'snowNight', 'snowDawn', 'tibet'}
for m in cues['moves']:
    st_ = next((sh_['set'] for sh_ in reversed(shots) if sh_['t'] <= m['t']), '')
    if m['k'] in ('step', 'run'):
        foot(m['t'], -17 if m['k'] == 'run' else -20, m['doom'])
        if m['doom']: S('impacts-hits/sci-fi-metal-clang', m['t'], -30)
        if st_ in SNOW: S('whooshes-transitions/soft-sheet-whoosh', m['t'], -30)
    else:
        S('whooshes-transitions/soft-sheet-whoosh' if m['doom'] else ['whooshes-transitions/air-swipe-whoosh', 'whooshes-transitions/quick-game-swish-2', 'whooshes-transitions/rope-whoosh-short'][int(m['t'] * 10) % 3], m['t'] - 0.05, -21)
# on-screen FX sampled at 12.5 Hz: onsets per shot & kind (continuous bolts re-trigger)
pres = defaultdict(list)
for t, k, i in cues['fx']: pres[(i, k)].append(t)
FXS = {'bolt': ['glitches-sci-fi/laser-shot', 'glitches-sci-fi/laser-blaster-shot', 'glitches-sci-fi/laser-blast'], 'burst': ['booms-explosions/explosion-blast', 'booms-explosions/crunchy-explosion-short'],
       'sigil': ['risers-sweeps/sci-fi-force-field-sweep'], 'magic': ['risers-sweeps/bionic-power-effect', 'glitches-sci-fi/force-field-hum'], 'aura': ['glitches-sci-fi/force-field-hum'],
       'soul': ['horror-suspense/ghost-flute-howl'], 'hot': ['booms-explosions/fire-ignition-whoomp']}
DB = {'bolt': -15, 'burst': -12, 'sigil': -17, 'magic': -19, 'aura': -23, 'soul': -21, 'hot': -18}
for (i, k), ts in pres.items():
    ts = sorted(set(round(x, 2) for x in ts)); last = -9; on = -9
    for t in ts:
        if t - last > 0.2 or (k == 'bolt' and t - on > 0.65):
            S(FXS[k][int(t * 7) % len(FXS[k])], t, DB[k], (-0.25, 0.25)[int(t * 3) % 2]); on = t
            if k in ('sigil', 'magic'): S('risers-sweeps/zap-rise-three-tone' if k == 'magic' else 'whooshes-transitions/sci-fi-fly-by-whoosh', t, -24)
        last = t
# ---- mix ----
win = int(0.05 * SR); ve = np.sqrt(np.convolve(voice ** 2, np.ones(win) / win, mode='same'))
act = np.clip(ve / 0.02, 0, 1); k = int(0.25 * SR); act = np.convolve(act, np.ones(k) / k, mode='same')
duck = 1 - 0.55 * act
music_g = 10 ** (-11 / 20); sfx_duck = 1 - 0.3 * act
out = np.zeros((N, 2))
out += voice[:, None] * 1.0
out += mus * music_g * duck[:, None]
out += sfx * sfx_duck[:, None]
meter = pyln.Meter(SR); lufs = meter.integrated_loudness(out); out *= 10 ** ((-14 - lufs) / 20)
out = 0.95 * np.tanh(out / 0.95)
os.makedirs(os.path.join(root, 'renders'), exist_ok=True)
sf.write(os.path.join(root, 'renders', 'audio.wav'), out.astype(np.float32), SR)
print('LUFS in', round(lufs, 1), '→ -14; peak', round(float(np.abs(out).max()), 3), '; sfx placed', len(used))
