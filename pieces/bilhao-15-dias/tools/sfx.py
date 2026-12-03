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
DUR = 76.6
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
    x = load(name)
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
def B(sc, k=0): return [b['t'] for b in BEATS if b['sc'] == sc][k]
def W(sc, w, k=0):
    """time of word w (prefix, accents ignored) at or after the k-th beat of scene sc"""
    import unicodedata
    n = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
    t0 = B(sc, k)
    for x in words:
        if x['t0'] >= t0 - 0.05 and n(x['w']).startswith(n(w)): return x['t0']
    raise KeyError(w)

# ---------------------------------------------------------------- transitions: realistic whooshes, swishes, page turns, shutters…
WH = 'whooshes-transitions/'
POOL = {
    'whip':   [WH + 'air-swipe-whoosh', WH + 'quick-swipe-transition', WH + 'bamboo-swoosh-fast', WH + 'rope-whoosh-short', 'meta:SWSH_Swoosh_OS_01', 'meta:SWSH_Swoosh_OS_03', WH + 'whip-whoosh-snap', WH + 'quick-game-swish-1'],
    'slide':  [WH + 'soft-sheet-whoosh', 'meta:WHSH_WhooshSmall_OS_01', 'meta:WHSH_WhooshSmall_OS_02', WH + 'rope-slide-swish', WH + 'bamboo-swoosh-light', WH + 'quick-game-swish-2'],
    'zoom':   [WH + 'metal-tube-whoosh-bright', WH + 'mega-swoosh', 'meta:WHSH_WhooshMedium_OS_01', WH + 'air-whoosh', WH + 'fast-whoosh-sword'],
    'zoomOut': [WH + 'mega-swoosh-reverse', WH + 'metal-tube-whoosh-deep', 'meta:WHSH_WhooshMedium_OS_02', WH + 'slow-motion-whoosh'],
    'spin':   [WH + 'spinning-fly-by-whoosh', WH + 'wooden-stick-whoosh', WH + 'bamboo-swoosh-double', WH + 'sword-swish-through-air'],
    'flash':  ['camera-shutters/dslr-shutter-click', 'camera-shutters/instamatic-film-shutter', 'camera-shutters/vintage-camera-click', 'camera-shutters/nikon-shutter-1'],
    'glitch': ['glitches-sci-fi/computer-data-glitch-1', 'glitches-sci-fi/digital-static-burst', 'glitches-sci-fi/computer-data-glitch-2'],
    'pop':    ['pops/pluck-pop', 'pops/drop-pop', 'pops/mouth-pop', 'pops/suction-cup-release', 'pops/cork-pop-single', 'pops/bubble-wrap-pop'],
    'sparkle': ['notifications-alerts/wind-chime-sparkle', 'notifications-alerts/magic-chime-sparkle', 'meta:UIMisc_BelltreeUp_OS_01'],
    'page':   ['typing-paper/page-turn', 'typing-paper/book-page-flip', 'typing-paper/map-paper-rustle'],
    'tick':   ['ui-clicks/ui-scroll-tick', 'ui-clicks/ui-toggle', 'ui-clicks/ui-switch-on', 'ui-clicks/button-click'],
    'thud':   ['impacts-hits/soft-thud-impact', 'impacts-hits/wood-knock-hit', 'impacts-hits/light-hit-tap'],
    'boing':  ['cartoon-funny/cartoon-boing-short', 'cartoon-funny/boing-jump-short', 'cartoon-funny/slinky-spring-bounce'],
}
POOL = {k: [n for n in v if os.path.exists('sfx/' + n.replace('meta:', 'meta-').replace('/', '--') + '.flac') or (not n.startswith('meta:') and LIB and os.path.exists(os.path.join(LIB, n + '.wav')))] for k, v in POOL.items()}
POOL = {k: v for k, v in POOL.items() if v}
BY_TYPE = {'whipL': ['whip', 'slide'], 'whipR': ['whip', 'slide'], 'slideUp': ['slide', 'whip'], 'slideDown': ['slide', 'thud'], 'zoom': ['zoom', 'whip'],
           'zoomOut': ['zoomOut', 'thud'], 'spin': ['spin', 'whip'], 'flash': ['flash', 'sparkle'], 'glitch': ['glitch', 'flash'], 'iris': ['pop', 'slide'],
           'star': ['sparkle', 'pop'], 'heart': ['sparkle', 'pop'], 'wipe': ['whip', 'slide'], 'bounce': ['boing', 'pop'], 'radial': ['tick', 'page'],
           'flip': ['page', 'tick'], 'drop': ['thud', 'zoomOut'], 'blinds': ['tick', 'page']}
LEVEL = {'whip': -13, 'slide': -14, 'zoom': -14, 'zoomOut': -14, 'spin': -14, 'flash': -12, 'glitch': -17, 'pop': -11, 'sparkle': -15, 'page': -11, 'tick': -11, 'thud': -11, 'boing': -15}
rng = random.Random(29)
last = []
for i, c in enumerate(meta['cuts']):
    cands = [s for fam in BY_TYPE.get(c['type'], ['whip']) for s in POOL.get(fam, [])] or POOL['whip']
    fam_of = {s: f for f, L in POOL.items() for s in L}
    rng.shuffle(cands)
    pick = next((s for s in cands if s not in last), cands[0])
    last.append(pick); last[:] = last[-7:]
    place(pick, c['t'], LEVEL.get(fam_of[pick], -13) + rng.uniform(-1.5, 1.0), dur=0.9, fade_out=0.15, pan=rng.uniform(-0.35, 0.35), peak_at=True)

# ---------------------------------------------------------------- scene sounds
H = 'human-reactions/'; N = 'notifications-alerts/'; C = 'cartoon-funny/'; NW = 'nature-weather/'; M = 'money-coins/'; L = 'laughs-applause/'
def bed(name, t0, t1, db, fade=0.4):
    """a looped ambience between t0 and t1 (6 s takes, crossfaded)"""
    t = t0; k = 0
    while t < t1 - 0.2:
        d = min(6.0, t1 - t + 0.3); place(name, t, db, start=0.0 if k % 2 == 0 else 0.5, dur=d, fade_in=fade if k == 0 else 0.3, fade_out=0.3 if t + d < t1 else fade); t += 5.6; k += 1
def END(sc, k=0):
    i = [j for j, b in enumerate(BEATS) if b['sc'] == sc][k]
    return BEATS[i + 1]['t'] if i + 1 < len(BEATS) else DUR
coin = lambda t, db=-15, pan=0.0: place(M + rng.choice(['coins-handful', 'coins-falling', 'coin-drop-clink', 'coins-jingle']), t, db + rng.uniform(-1.5, 0.5), pan=pan)
S = 'sports-games/'; R_ = 'risers-sweeps/'; G = 'glitches-sci-fi/'; V = 'vehicles-horns/'; I = 'impacts-hits/'; P = 'pops/'; A = 'animals/'; T = 'typing-paper/'; U = 'ui-clicks/'; CS = 'camera-shutters/'
reg = lambda t, db=-13: place(M + 'cash-register-beep', t, db)
# 1 the series opening: the fast zoom-in, the globe-roulette ticking on every notch (the pin flicks), the thud as it
#   stops on Brazil, BRASIL pops, the flag flaps up, two zooms (Brazil, Rio), a pop, the flash and a chime on the city
def wt(w, after=0.0):
    import unicodedata
    n = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
    return next(x['t0'] for x in words if x['t0'] >= after - 0.02 and n(x['w']).startswith(n(w)))
tStop = wt('Numa') - 0.05; tStick = tStop + 0.02; tZ1 = tStop + 0.25; tZ2 = tStop + 0.6; tPan = wt('Rio', 2) - 0.06
def ticks(th, t_end, gap=0.04):
    r, last, lt, t = [], np.floor(th(0) / 30), -1, 0.0
    while t <= t_end:
        c = np.floor(th(t) / 30)
        if c != last:
            last = c
            if t - lt > gap: r.append(t); lt = t
        t += 1 / 600
    return r
k3 = lambda t: 1 - (1 - min(1, max(0, t / tStop))) ** 3
for i, t in enumerate(ticks(lambda t: -720 * (1 - k3(t)), tStop)): place(U + 'ui-scroll-tick', t, -15 + 2 * (t / tStop), pan=0.15 if i % 2 else -0.15)
place(WH + 'metal-tube-whoosh-bright', 0.0, -12, dur=0.6, fade_in=0.002, fade_out=0.15)
place(WH + 'slow-motion-whoosh', 0.4, -24, dur=tStop - 0.4, fade_out=0.3)
place(I + 'soft-thud-impact', tStick + 0.05, -8); place(I + 'light-hit-tap', tStick + 0.08, -12)
place(P + 'pluck-pop', tStick + 0.1, -15); place(T + 'map-paper-rustle', tStick + 0.2, -15, dur=0.5, fade_out=0.15)
place(WH + 'mega-swoosh', tZ1, -15, dur=0.7, fade_out=0.15); place(WH + 'air-whoosh', tZ2, -14, dur=0.7, fade_out=0.15)
place(P + 'drop-pop', tZ2 + 0.15, -15)
place(CS + 'dslr-shutter-click', tPan - 0.03, -13); place(N + 'magic-chime-sparkle', tPan + 0.1, -18, dur=0.9)
bed(L + 'kids-screaming-playing', tPan + 0.2, B('oneInFour'), -33)
bed(NW + 'forest-birds-ambience', tPan + 0.2, B('rocinha'), -32)
# 3 the newborn cries in the tub; the ticket flaps in; each BUÁ pops
place(H + 'baby-crying', B('ticketBaby') + 0.03, -6, start=1.8, dur=B('kaua') - B('ticketBaby') - 0.05, fade_out=0.3)
place(T + 'page-turn', B('ticketBaby') + 0.05, -14)
for t0, pn in [(0.15, -0.35), (0.8, 0.35), (1.5, -0.35), (2.1, 0.35)]: place(P + 'pluck-pop', B('ticketBaby') + t0, -19, pan=pn)
# 4 Kauã jumps (boing, landing), his name card dings
place(C + 'boing-jump-short', B('kaua') + 0.02, -16); place(I + 'light-hit-tap', B('kaua') + 0.62, -16); place(N + 'success-chime', W('kaua', 'Kauã') - 0.05, -16)
# 5 the house falls (whistle down, a heavy thud, dust), the neighbour gasps
tc = W('stacked', 'cima') - 0.35
place(C + 'spooky-ghost-whistle', tc - 0.25, -22, dur=0.6, fade_out=0.1); place(I + 'heavy-body-hit', tc + 0.35, -8); place(I + 'body-drop-on-floor', tc + 0.37, -14)
place(H + 'surprised-wah-exclamation', tc + 0.55, -16, dur=0.9)
place(P + 'pluck-pop', tc + 0.3, -18); place(P + 'drop-pop', W('stacked', 'vizinho') - 0.1, -17)
# 6 one in four: four toggles as the icons light up
for k in range(4): place(U + 'ui-toggle', B('oneInFour') + 0.35 + k * 0.28, -14, pan=-0.3 + k * 0.2)
place(P + 'pluck-pop', B('oneInFour') + 0.05, -16)
# 7 more than a thousand: a fast rattle of little pops while the map fills, a ding at the end
for k in range(14): place(P + ('bubble-wrap-pop' if k % 2 else 'mouth-pop'), B('thousand') + 0.05 + k * 0.075, -22, pan=-0.4 + (k % 5) * 0.2)
place(N + 'confirmation-ding', B('thousand') + 1.1, -16)
# 8 the old hill, the plant rustles, the OUCH
place(T + 'map-paper-rustle', B('plant') + 0.05, -18); place(N + 'small-hand-bell', B('plant') + 0.15, -22, dur=0.8)
place(H + 'cry-of-pain-argh', W('plant', 'queima') - 0.08, -12, dur=1.0); place(C + 'cartoon-boing', W('plant', 'queima') + 0.1, -18)
# 9 Rocinha: the cheer, the medal swings in with a bell
place(L + 'teens-cheering-yeah', B('rocinha') + 0.1, -20, dur=1.3, fade_out=0.3); place(I + 'bell-impact-heavy', W('rocinha', 'maior') - 0.05, -18, dur=1.2, fade_out=0.4)
# 10 the census: counter ticking, the stamp
for k in range(10): place(U + 'ui-scroll-tick', W('census', '72') - 0.3 + k * 0.08, -20)
place(M + 'cash-register-scan-beep', W('census', '72') + 0.5, -16); place(I + 'wood-knock-hit', W('census', 'papel') - 0.05, -11)
# 11 the neighbours: windows open, a crowd shouting, the x2 stamp, a record scratch on "dobro"
for k in range(5): place('doors-household/window-open-close', B('neighbors') + 0.1 + k * 0.15, -21, dur=0.4, pan=-0.4 + k * 0.2)
place(L + 'protest-crowd-shouting', B('neighbors') + 0.3, -24, dur=1.6, fade_out=0.4)
place(C + 'record-scratch-short', W('neighbors', 'dobro') - 0.1, -15); place(I + 'wood-knock-hit', W('neighbors', 'dobro') + 0.0, -12)
# 12 the alley: the engine, the squeeze (squeak), the stuck car honks
place(V + 'car-engine-start', B('alley') + 0.05, -19, dur=1.0, fade_out=0.3)
place(C + 'rubber-toy-squeak-honk', W('alley', 'carro') + 0.3, -18); place(V + 'car-horn-honks-triple', W('alley', 'carro') + 0.42, -15, dur=1.2)
# 13 the moto-táxi: rev up, the wind, the R$ 5 coin and the register
place(R_ + 'motorcycle-rev-up', B('motoTaxi') + 0.02, -13, dur=END('motoTaxi') - B('motoTaxi'), fade_out=0.4)
place(NW + 'strong-wind', B('motoTaxi'), -27, dur=END('motoTaxi') - B('motoTaxi'), fade_out=0.3)
place(M + 'coin-drop-clink', W('motoTaxi', 'cinco') - 0.05, -13); reg(W('motoTaxi', 'reais') - 0.02, -15)
# 14 the Honda on the turntable: a rev, sparkle, the trophy (stadium horn)
place(R_ + 'motorcycle-rev-up', B('hondaCG') + 0.05, -20, start=0.8, dur=1.0, fade_out=0.3); place(N + 'wind-chime-sparkle', B('hondaCG') + 0.1, -19, dur=1.0)
place(C + 'stadium-air-horn-blast', W('hondaCG', 'mais') - 0.05, -22, dur=0.9, fade_out=0.3); place(N + 'success-confirmation', W('hondaCG', 'vendida') - 0.05, -16)
# 15 the "gato": the cat meows on the wire, a hum, the new wire pulled (swish) and the sparks crackle
place(G + 'neon-buzz-hum', B('gato'), -30, dur=END('gato') - B('gato'), fade_in=0.3, fade_out=0.3)
place(A + 'cat-meow', W('gato', 'gato') - 0.1, -13); place(WH + 'rope-slide-swish', W('gato', 'fio') - 0.15, -16)
place(G + 'amp-connection-crackle', W('gato', 'fio') + 0.3, -15, dur=1.0, fade_out=0.3)
# 16 R$ 200 billion: the register, coins, notes flutter, a cheer
reg(W('money', '200') - 0.05, -12); place(M + 'coins-falling', W('money', '200') + 0.1, -16, dur=1.5, fade_out=0.4)
for k in range(5): place(T + 'map-paper-rustle', W('money', '200') + 0.2 + k * 0.3, -22, dur=0.4)
place(L + 'small-audience-applause', W('money', 'bilhões') + 0.1, -22, dur=1.4, fade_out=0.4); place('meta:MUSCStngr_VictoryMallet_OS_01', W('money', 'bilhões'), -18, dur=1.0)
# 17 iFood: the order notification, steps up the stairs, a knock, the hand-off
place(N + 'notification-ping-3', B('ifood') + 0.05, -14)
for k in range(8): place('meta:FEETHmn_ShoeWoodWalk_OS_01', B('ifood') + 0.15 + k * 0.17, -22, dur=0.2, pan=-0.3 + k * 0.08)
place('doors-household/door-knock-three-times', B('ifood') + 1.35, -18, dur=0.9); place(N + 'success-chime', W('ifood', 'todo') - 0.05, -18)
# 18 between the rich: sea and seagull-free waves, the tags tick, $$$ registers
place(NW + 'small-waves-on-beach', B('between'), -28, dur=END('between') - B('between'), fade_in=0.3, fade_out=0.4)
place(U + 'ui-select', W('between', 'São') - 0.05, -15); place(U + 'ui-select', W('between', 'Gávea') - 0.05, -15, pan=0.3)
reg(W('between', 'caros') - 0.05, -14); place(M + 'coins-jingle', W('between', 'caros') + 0.15, -19)
# 19 the view of millions: the counter, the stack of money; then the laje: waves, birds, a relaxed sigh
place(M + 'cash-register-scan-beep', W('laje', 'milhões') - 0.05, -13); place(M + 'coins-handful', W('laje', 'milhões') + 0.1, -18)
place(NW + 'small-waves-on-beach', W('laje', 'você') - 0.05, -26, dur=END('laje') - W('laje', 'você') + 0.1, fade_out=0.3); place(H + 'tired-sigh', W('laje', 'você') + 0.2, -16)
place(N + 'wind-chime-sparkle', W('laje', 'laje') - 0.1, -19, dur=1.0)
# 20 the baile funk: the air horns, the crowd going off
place(C + 'air-horn-double', W('baile', 'baile') - 0.1, -14, dur=1.0); place(C + 'air-horn-honk', W('baile', 'funk') + 0.05, -17, dur=0.8, pan=0.3)
place(L + 'bar-concert-applause', B('baile') + 0.1, -22, dur=END('baile') - B('baile'), fade_out=0.3); place(L + 'teens-cheering-yeah', W('baile', 'funk') + 0.1, -18, dur=1.2)
# 21 the sound goes round the world: whoosh into space, a phone notification, sparkles
place(WH + 'spaceship-pass-whoosh', W('spotify', 'hoje') - 0.1, -16, dur=1.2, fade_out=0.3); place(N + 'message-received-tone', W('spotify', 'Spotify') - 0.1, -15)
place(N + 'magic-chime-sparkle', W('spotify', 'mundo') - 0.05, -19, dur=1.0)
# 22 1996: the calendar pages flip back, the film camera rolls, a clap
for k in range(6): place(T + 'page-turn', B('mj') + 0.05 + k * 0.13, -20, dur=0.25)
place(CS + '8mm-movie-camera-rolling', W('mj', 'Michael') - 0.1, -20, dur=END('mj') - W('mj', 'Michael') + 0.1, fade_out=0.3)
place(C + 'cartoon-woodblock-knock', W('mj', 'clipe') - 0.05, -14); place(L + 'outdoor-show-applause', W('mj', 'lado') + 0.1, -24, dur=1.0, fade_out=0.3)
# 23 tourists: shutters clicking, chatter, the R$ 150 register
place(CS + 'paparazzi-shutters-short', B('tourists') + 0.2, -20, dur=1.2); place(L + 'crowd-chatter-walla', B('tourists') + 0.05, -28, dur=END('tourists') - B('tourists'), fade_out=0.3)
reg(W('tourists', '150') - 0.05, -12); place(T + 'map-paper-rustle', W('tourists', '150') + 0.1, -17)
# 24 you walk for free: the ball kicked and bouncing, the GRÁTIS stamp + a cheer
place(S + 'soccer-ball-kick', B('free') + 0.05, -14)
for k in range(2): place(S + 'ball-bounce', B('free') + 0.5 + k * 0.83, -18)
place(I + 'wood-knock-hit', W('free', 'graça') - 0.15, -10); place(C + 'crowd-cheer-yeah', W('free', 'graça') + 0.05, -20, dur=1.0)
# 25 outro: the same globe-roulette again (zoom-in whoosh, a tick on every notch), the question; a final ping
t = B('outro')
place(WH + 'metal-tube-whoosh-bright', t, -13, dur=0.6, fade_in=0.002, fade_out=0.15)
for i, x in enumerate(ticks(lambda u: -900 * (u / 3.2), DUR - t - 0.1, 0.0)): place(U + 'ui-scroll-tick', t + x, -17, pan=0.15 if i % 2 else -0.15)
place(N + 'notification-ping-2', t + 1.3, -16)


y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
