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
DUR = 125.6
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
ONS = []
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
    USED.append(name); ONS.append(max(0, t))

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
S = 'sports-games/'; R_ = 'risers-sweeps/'; G = 'glitches-sci-fi/'; V = 'vehicles-horns/'; I = 'impacts-hits/'; P = 'pops/'; T = 'typing-paper/'; U = 'ui-clicks/'
CS = 'camera-shutters/'; BX = 'booms-explosions/'; HS = 'horror-suspense/'; D = 'doors-household/'
def bed(name, t0, t1, db, fade=0.4):
    t = t0; k = 0
    while t < t1 - 0.2:
        d = min(6.0, t1 - t + 0.3); place(name, t, db, start=0.0 if k % 2 == 0 else 0.5, dur=d, fade_in=fade if k == 0 else 0.3, fade_out=0.3 if t + d < t1 else fade); t += 5.6; k += 1
def END(sc, k=0):
    i = [j for j, b in enumerate(BEATS) if b['sc'] == sc][k]
    return BEATS[i + 1]['t'] if i + 1 < len(BEATS) else DUR
reg = lambda t, db=-11: place(M + 'cash-register-beep', t, db)
coins = lambda t, db=-15, pan=0.0: place(M + rng.choice(['coins-handful', 'coins-falling', 'coins-jingle']), t, db + rng.uniform(-1.5, 0.5), dur=1.2, fade_out=0.3, pan=pan)
notes = lambda t, n=4, db=-20: [place(T + 'map-paper-rustle', t + k * 0.22, db, dur=0.35, pan=-0.4 + k * 0.25) for k in range(n)]
pop = lambda t, db=-16, pan=0.0: place(P + rng.choice(['pluck-pop', 'drop-pop', 'mouth-pop', 'bubble-wrap-pop']), t, db, pan=pan)
ding = lambda t, db=-15: place(N + rng.choice(['confirmation-ding', 'success-chime']), t, db)
nope = lambda t, db=-15: place(N + rng.choice(['error-buzz', 'error-alert']), t, db, dur=0.6)
stamp = lambda t, db=-10: (place(I + 'wood-knock-hit', t, db), place(I + 'soft-thud-impact', t + 0.01, db - 4))
def money(t, big=True):   # the money moment: register + coins + notes (+ a bass hit)
    reg(t - 0.02); coins(t + 0.08); notes(t + 0.1, 3)
    if big: place(BX + 'sub-boom-short', t, -16)
def drop(t): place(N + 'error-buzz', t - 0.02, -22, dur=0.4); money(t)
x = lambda sc, w, k=0: W(sc, w, k)
# 1 hook: a loud swoosh + boom into the first frame, notes raining, a cheer on "bilhão"
place(WH + 'mega-swoosh', 0.0, -7, dur=0.8, fade_in=0.002, fade_out=0.2); place(BX + 'deep-bass-boom', 0.02, -10, dur=1.2, fade_out=0.4)
place(M + 'cash-register-beep', 0.25, -10); coins(0.3, -12); notes(0.4, 6, -18)
place(L + 'teens-cheering-yeah', x('hook', 'bilhão') + 0.05, -20, dur=1.3, fade_out=0.3); place(N + 'magic-chime-sparkle', x('hook', 'bilhão'), -17, dur=1.0)
place(M + 'coins-falling', x('hook', 'conta'), -17, dur=1.0, fade_out=0.3)
# 2 the countdown: fast ticking, the calendar pages tear, the meter drains
place(HS + 'clock-ticking-tension', B('clock15'), -15, dur=W('clock15', 'só') - B('clock15') + 0.1, fade_out=0.15); place(N + 'digital-watch-beep', B('clock15') + 0.05, -16)
for k in range(8): place(T + 'paper-tear' if k % 2 else T + 'page-turn', x('clock15', 'só') + 0.02 + k * 0.11, -20, dur=0.2, pan=0.3)
place(R_ + 'downer-sweep', x('clock15', 'torrar'), -16, dur=1.0, fade_out=0.3); notes(x('clock15', 'torrar'), 4); place(M + 'coin-spin', x('clock15', 'último'), -14, dur=1.0)
place(N + 'error-buzz', x('clock15', 'centavo') + 0.2, -19, dur=0.4)
# 3 win: a gold stinger, coins, cheer; the orbiting icons pop
place(N + 'success-confirmation', x('win', 'Ganha') - 0.05, -13); place(M + 'coins-falling', x('win', 'Ganha'), -14, dur=1.5, fade_out=0.3)
place(L + 'crowd-cheer-yeah' if os.path.exists(os.path.join(LIB, L + 'crowd-cheer-yeah.wav')) else C + 'crowd-cheer-yeah', x('win', 'bilhão') + 0.1, -19, dur=1.0)
for k in range(6): pop(x('win', 'pra') + 0.05 + k * 0.08, -18, -0.5 + k * 0.2)
# 4 lose: a sub drop and a buzzer; the money pile puffs away; X slams (glass hit) on house, car, phone
place(BX + 'sub-boom-short', x('lose', 'Perde') - 0.03, -9); place(C + 'fail-buzzer-toy' if os.path.exists(os.path.join(LIB, C + 'fail-buzzer-toy.wav')) else N + 'error-buzz', x('lose', 'Perde'), -14, dur=0.8)
place(BX + 'flash-powder-poof', x('lose', 'Perde') + 0.02, -16); place(R_ + 'falling-shepard-tone', x('lose', 'Falhou'), -24, dur=1.6, fade_out=0.3)
for w in ['bilhão', 'casa', 'carro']: place(I + 'glass-hit', x('lose', w) + 0.02, -15); place(I + 'heavy-punch-impact', x('lose', w), -14)
place(V + 'car-engine-start', x('lose', 'carro') + 0.1, -16, dur=0.8, fade_out=0.2); place(WH + 'fast-car-pass-by', x('lose', 'carro') + 0.25, -14, dur=0.9)
place(WH + 'air-swipe-whoosh', x('lose', 'celular') - 0.05, -14); place(I + 'glass-shatter', x('lose', 'celular') + 0.6, -20, dur=0.7); nope(x('lose', 'desafio') - 0.1, -18)
# 5 easy: a cool "ahh" sigh, then the REGRAS board slams with a gong
place(H + 'nose-sigh', B('easy') + 0.15, -14); place(C + 'record-scratch-short', x('easy', 'Calma') - 0.1, -14)
place(I + 'heavy-metal-impact', x('easy', 'regras') - 0.03, -12); place(I + 'gong-strike', x('easy', 'regras'), -20, dur=1.2, fade_out=0.4)
# 6 the rules: each icon pops and gets the buzzer; the trade (two swishes and a ding); a handshake (clap) and a check
pop(x('rulesNo', 'investir') - 0.25); nope(x('rulesNo', 'investir') + 0.25)
pop(x('rulesNo', 'doar') - 0.2, -16, -0.3); nope(x('rulesNo', 'doar') + 0.2, -17); pop(x('rulesNo', 'PIX') - 0.25, -16, 0.3); nope(x('rulesNo', 'PIX') + 0.15, -17)
place(WH + 'quick-game-swish-1', x('rulesNo', 'sem') + 0.1, -15, pan=-0.3); place(WH + 'quick-game-swish-2', x('rulesNo', 'sem') + 0.45, -15, pan=0.3); ding(x('rulesNo', 'produto'))
place(H + 'finger-snap', x('rulesNo', 'serviço') - 0.1, -14); place(N + 'success-chime', x('rulesNo', 'serviço') + 0.05, -15)
# 7 fire + fake shop: ignition, crackle, the stamps; the cardboard front falls flat
place(BX + 'fire-ignition-whoomp', B('rulesFire') + 0.02, -12); place(NW + 'fireplace-crackling', B('rulesFire'), -20, dur=x('rulesFire', 'Compra') - B('rulesFire'), fade_out=0.2)
stamp(x('rulesFire', 'Proibido') - 0.02); nope(x('rulesFire', 'Proibido') + 0.05, -18)
place(D + 'door-slam-hard', x('rulesFire', 'Também') - 0.1, -12); place(T + 'paper-crumple', x('rulesFire', 'Também') - 0.3, -16); stamp(x('rulesFire', 'Também') + 0.02)
# 8 deadline: the box hand-off (paper), two dings; the clock ticks fast; the coin spins and the ACABOU hit
place(T + 'gift-wrap-unwrap', x('rulesDeadline', 'entregue') - 0.2, -16, dur=0.7); ding(x('rulesDeadline', 'pago'), -16); ding(x('rulesDeadline', 'entregue') + 0.05, -16)
place(HS + 'bomb-timer-ticking', x('rulesDeadline', 'dentro'), -15, dur=1.0, fade_out=0.15); place(N + 'alarm-clock-ringing', x('rulesDeadline', 'prazo') + 0.25, -22, dur=0.5)
place(M + 'coin-spin', x('rulesDeadline', 'e', 0) + 0.05 if False else x('rulesDeadline', 'sobrar'), -12, dur=1.2)
place(I + 'big-gong-hit', x('rulesDeadline', 'acabou') - 0.03, -15, dur=1.0, fade_out=0.4); place(BX + 'sub-boom-short', x('rulesDeadline', 'acabou') - 0.03, -12)
# 9 accept: a tap, the button press, the phone buzzing
place(U + 'button-click', x('accept', 'aceitar') + 0.02, -9); place(N + 'success-confirmation', x('accept', 'aceitar') + 0.15, -18)
place(HS + 'knife-blade-vibrate', x('accept', 'vibra') - 0.05, -14, dur=1.0, fade_out=0.2); place(N + 'pager-ringtone', x('accept', 'vibra'), -24, dur=0.8)
# 10 PIX: the notification ping, the big money moment
place(N + 'notification-ping-3', B('pix') + 0.02, -10); money(x('pix', 'bilhão'))
place(L + 'teens-cheering-yeah', x('pix', 'reais'), -20, dur=1.2, fade_out=0.3)
# 11 quit: the voice message (whatsapp-like ping, typing); the boss spits coffee; the outfit spin; the Uber arrives
place(N + 'message-received-tone', x('quit', 'áudio') - 0.05, -14); place(U + 'ui-open', B('quit') + 0.1, -18)
place(N + 'notification-ping-1', x('quit', 'demissão') - 0.15, -15); place(H + 'man-cough', x('quit', 'demissão') + 0.05, -12); stamp(x('quit', 'demissão') + 0.02, -12)
place(WH + 'spinning-fly-by-whoosh', x('quit', 'roupa') - 0.35, -12); place(N + 'magic-chime-sparkle', x('quit', 'roupa') + 0.05, -16, dur=0.9)
place(V + 'car-engine-start', x('quit', 'Uber') - 0.4, -17, dur=0.9); place(V + 'tire-screech', x('quit', 'Uber') + 0.1, -18, dur=0.6); place(V + 'car-door-open-close', x('quit', 'Black') + 0.15, -16)
# 12 easy money: footsteps (heels), a swagger whistle; the "?" pops
for k in range(6): place('meta:FEETHmn_ShoeWoodWalk_OS_01' if os.path.exists('sfx/meta-FEETHmn_ShoeWoodWalk_OS_01.flac') else U + 'ui-click-soft', B('easyMoney') + 0.05 + k * 0.33, -20, dur=0.2, pan=-0.2 + (k % 2) * 0.4)
place(M + 'card-shuffle', x('easyMoney', 'qual') + 0.05, -16); place(N + 'question-prompt', x('easyMoney', 'dificuldade') - 0.05, -14)
# 13 dealer: shop door chime + sliding glass; the covers fly off (three swooshes) with a reveal sparkle
place(N + 'shop-door-chime', B('dealer') + 0.1, -14); place(WH + 'soft-sheet-whoosh', B('dealer') + 0.05, -16)
for k in range(3): place(WH + 'bamboo-swoosh-light', x('dealer', 'uma') + 0.2 + k * 0.25, -15, pan=-0.4 + k * 0.4)
place(N + 'wind-chime-sparkle', x('dealer', 'luxo'), -17, dur=1.0)
# 14-16 the three cars: a V12 rev, a skid in, "EMBRULHA" (stamp + register); Bugatti: card beep + approved
for sc in ['ferrari', 'lamborghini']:
    place(R_ + 'motorcycle-rev-up', B(sc) + 0.02, -14, dur=0.8, fade_out=0.2); place(V + 'long-tire-skid', B(sc) + 0.2, -19, dur=0.5)
    stamp(x(sc, 'Embrulha') - 0.02, -11); reg(x(sc, 'Embrulha') + 0.15, -14); coins(x(sc, 'Embrulha') + 0.2, -19)
place(V + 'car-lock-beep-honk', B('bugatti') + 0.05, -16); place(M + 'cash-register-scan-beep', x('bugatti', 'Põe') - 0.05, -13)
place(N + 'success-confirmation', x('bugatti', 'conta'), -14); stamp(x('bugatti', 'Põe') - 0.02, -12)
# 17 twelve: twelve pops as the cars appear, keys jingle, the big money moment
for k in range(12): pop(B('twelve') + 0.05 + k * 0.07, -20, -0.5 + (k % 5) * 0.25)
place(M + 'coins-jingle', x('twelve', 'sessenta') - 0.4, -16); money(x('twelve', 'sessenta'))
# 18 mansion: birds and a fountain; the sign swings (creak), keys, the money moment
bed(NW + 'forest-birds-ambience', B('mansion'), END('mansion'), -30)
place(HS + 'creaking-door-slow', x('mansion', 'mansão'), -20, dur=0.8); place(N + 'counter-bell-ding', x('mansion', 'mansão') + 0.3, -15)
place(D + 'door-lock-key', x('mansion', 'por') + 0.05, -14); money(x('mansion', 'setenta'))
# 19 the tour: cinema (projector + popcorn), pool (splash), tennis (racket + bounces), garage (echo hit + engine)
place(CS + '8mm-movie-camera-rolling', B('tour'), -21, dur=x('tour', 'piscina') - B('tour'), fade_out=0.2); place(P + 'popcorn-popping', B('tour') + 0.2, -19, dur=1.0)
place(WH + 'air-whoosh', x('tour', 'piscina'), -15); place(C + 'big-water-splash', x('tour', 'piscina') + 0.7, -10, dur=1.2, fade_out=0.3)
place(S + 'badminton-racket-hit', x('tour', 'quadra') + 0.25, -12); place(S + 'tennis-ball-bounce', x('tour', 'quadra') + 0.7, -15); place(S + 'tennis-ball-bounce', x('tour', 'quadra') + 1.0, -18)
place(I + 'metal-gate-slam', x('tour', 'garagem') - 0.03, -15); place(V + 'car-engine-start', x('tour', 'garagem') + 0.2, -20, dur=1.0); pop(x('tour', 'prédio') - 0.2, -14)
# 20 shopping: the watch box (click + ticking + sparkle), hangers sliding, phones dropping (taps), shopping bags rustle
place(D + 'wooden-drawer-open', B('shopping') + 0.05, -15); place(N + 'magic-chime-sparkle', B('shopping') + 0.3, -16, dur=1.0); place(HS + 'clock-ticking-tension', B('shopping') + 0.4, -24, dur=0.6)
drop(x('shopping', 'Rolex') + 0.3)
place(WH + 'rope-slide-swish', x('shopping', 'roupa') + 0.02, -15); place(WH + 'rope-slide-swish', x('shopping', 'roupa') + 0.5, -17); place(H + 'finger-snap', x('shopping', 'grife'), -15)
for k in range(7): place(I + 'light-hit-tap', x('shopping', 'iPhone') + 0.15 + k * 0.08, -16, pan=-0.6 + k * 0.2)
place(N + 'notification-ping-2', x('shopping', 'cores') - 0.05, -17)
for k in range(5): place(T + 'map-paper-rustle', x('shopping', 'tudo') + k * 0.14, -17, dur=0.3)
place(M + 'cash-register-scan-beep', x('shopping', 'quis') - 0.05, -14)
# 21 day two: crickets at dusk, the calendar flips, the gauge fills (riser) and dings
place(NW + 'night-crickets-ambience', B('day2'), -24, dur=x('day2', 'cento') - B('day2'), fade_in=0.3, fade_out=0.2); place(T + 'book-page-flip', x('day2', 'segundo') - 0.05, -13)
place(R_ + 'power-up-sweep', x('day2', 'cento'), -18, dur=0.9); reg(x('day2', 'gastos') - 0.05, -13)
# 22 bed: the jump (boing on the mattress), a satisfied sigh, the app opening
place(WH + 'wooden-stick-whoosh', B('bed') + 0.05, -15); place(C + 'cartoon-boing-bounce', B('bed') + 0.55, -14); place(I + 'body-drop-on-floor', B('bed') + 0.55, -18)
place(H + 'tired-sigh', x('bed', 'satisfeito') - 0.1, -12); place(U + 'ui-open', x('bed', 'abre') + 0.05, -14); place(N + 'notification-ping-4', x('bed', 'aplicativo') + 0.2, -16)
# 23 still 850: a heavy hit + heartbeat, a gasp
place(BX + 'sub-boom-short', x('still850', 'oitocentos') - 0.05, -10); place(HS + 'heartbeat-fast', x('still850', 'milhões'), -14, dur=END('still850') - x('still850', 'milhões'), fade_out=0.3)
place(H + 'surprised-wah-exclamation', x('still850', 'milhões') + 0.05, -14, dur=0.8)
# 24 not even 20 %: four pops with dings; the bar fills slowly (tick), a buzzer at 15 %; sweat
for k in range(4): pop(B('not20') + 0.05 + k * 0.15, -16, -0.4 + k * 0.25)
for k in range(8): place(U + 'ui-scroll-tick', x('not20', 'e') + 0.05 + k * 0.09, -19)
nope(x('not20', 'vinte') - 0.1, -13); place(H + 'out-of-breath-panting', x('not20', 'vinte') + 0.3, -20, dur=1.2, fade_out=0.3)
# 25 serious: a gong + dark boom
place(I + 'big-gong-hit', x('serious', 'sério') - 0.05, -11, dur=1.6, fade_out=0.5); place(BX + 'deep-bass-boom', B('serious'), -12, dur=1.2); place(HS + 'heartbeat-slow', B('serious') + 0.1, -16, dur=1.6)
# 26 think big: the bubble crumples; keys and watch drop into the jar (clinks); TROCO stamp
place(T + 'paper-ball-crumple', x('thinkBig', 'comum') - 0.05, -12)
place(M + 'coin-drop-in-cup', x('thinkBig', 'Carro') + 0.35, -12); place(M + 'coin-drop-in-cup', x('thinkBig', 'relógio') + 0.35, -13); stamp(x('thinkBig', 'troco') - 0.02, -12)
# 27 absurd: tags falling (paper swishes), a rising sweep, a cha-ching
for k in range(6): place(WH + 'quick-game-swish-3', B('absurd') + 0.1 + k * 0.4, -21, pan=-0.5 + k * 0.2)
place(R_ + 'power-up-rise', B('absurd') + 0.3, -18, dur=1.6, fade_out=0.3); reg(x('absurd', 'caras') - 0.05, -13)
# 28 jet: the turbine spools, the carpet rolls (whoosh), the money moment
place(WH + 'spaceship-pass-whoosh', B('jet'), -14, dur=1.6, fade_out=0.4); place(R_ + 'sci-fi-charge-up-whistle', B('jet') + 0.2, -22, dur=1.2, fade_out=0.3)
place(WH + 'soft-sheet-whoosh', x('jet', 'trezentos') - 0.1, -15); drop(x('jet', 'trezentos'))
# 29 yacht: waves, the ship horn, a gull-free sea; the tape measure zips; the money moment
bed(NW + 'ocean-waves', B('yacht'), END('yacht'), -24)
place(V + 'ship-horn', B('yacht') + 0.2, -12, dur=1.6, fade_out=0.4); place(U + 'ui-switch-on', x('yacht', 'oitenta') - 0.1, -15); place(WH + 'rope-whoosh-long', x('yacht', 'oitenta'), -16)
drop(x('yacht', 'duzentos'))
# 30 crew: salutes (a stomp + whistle), the crew pops in, the fuel pump, the money vortex sucking
place(S + 'coach-whistle-short', B('crew') + 0.2, -16); place(I + 'body-punch', B('crew') + 0.3, -20)
for k in range(4): pop(x('crew', 'tripulação') + k * 0.15, -16, -0.5 + k * 0.33)
place(D + 'water-pour-into-mug', x('crew', 'combustível'), -14, dur=1.2, fade_out=0.3); place(R_ + 'power-up-sweep', x('crew', 'combustível') + 0.1, -20, dur=1.0)
place(R_ + 'falling-shepard-tone', x('crew', 'mais') - 0.05, -18, dur=1.4, fade_out=0.3); drop(x('crew', 'vinte'))
# 31 agora sim: party horns, cheer, fireworks; the gauge fills with a riser and a ding
place(C + 'party-horn-blower' if os.path.exists(os.path.join(LIB, C + 'party-horn-blower.wav')) else C + 'air-horn-double', B('agoraSim') + 0.02, -15)
place(L + 'big-crowd-applause', B('agoraSim') + 0.1, -22, dur=1.6, fade_out=0.4); place(BX + 'firework-burst', B('agoraSim') + 0.3, -18)
place(R_ + 'power-up-rise', x('agoraSim', 'Em') + 0.05, -17, dur=1.0); ding(x('agoraSim', 'foram'), -13)
# 32 dream: a dreamy chime, the jet pass, waves and a glass clink at sunset
place(N + 'wind-chime-sparkle', B('dream') + 0.05, -15, dur=1.2); place(WH + 'spaceship-pass-whoosh', x('dream', 'voando'), -15, dur=1.4, fade_out=0.3)
place(NW + 'small-waves-on-beach', x('dream', 'passando') - 0.05, -22, dur=END('dream') - x('dream', 'passando') + 0.1, fade_out=0.3); place(D + 'glass-clink-cheers', x('dream', 'iate') - 0.1, -14)
# 33 the call: party noise, then a record scratch, the ringtone, the answer click
place(L + 'busy-room-walla', B('call'), -22, dur=x('call', 'toca') - B('call'), fade_out=0.1); place(D + 'champagne-glass-toast', B('call') + 0.3, -16); place(P + 'champagne-cork-pop', B('call') + 0.1, -14)
place(C + 'record-scratch-short', x('call', 'toca') - 0.2, -11); place(N + 'pager-ringtone', x('call', 'toca') + 0.05, -12, dur=x('call', 'É') - x('call', 'toca') + 0.3, fade_out=0.15)
place(HS + 'knife-blade-vibrate', x('call', 'celular'), -18, dur=0.9); place(U + 'button-click', x('call', 'É') + 0.02, -13); place(HS + 'heartbeat-slow', x('call', 'advogado'), -15, dur=1.6)
# 34 cliffhanger: paper shuffle, a glass crack on "muda tudo", a dark boom, the PARTE 2 hit and the comment pop
place(T + 'page-turn', B('cliff') + 0.1, -15); place(HS + 'clock-ticking-tension', B('cliff'), -22, dur=x('cliff', 'muda') - B('cliff'), fade_out=0.1)
place(I + 'glass-shatter', x('cliff', 'muda') - 0.03, -10); place(BX + 'deep-bass-boom', x('cliff', 'muda'), -9, dur=1.5, fade_out=0.4)
place(I + 'heavy-metal-impact', x('cliff', 'Parte') - 0.03, -12); place(N + 'message-received-tone', x('cliff', 'comentar') - 0.1, -13); pop(x('cliff', 'quero'), -14)

# fillers: no second without a meaningful sound
place(WH + 'soft-sheet-whoosh', x('rulesFire', 'Compra') + 0.02, -15); pop(x('rulesFire', 'fachada'), -15)
place(M + 'cash-register-scan-beep', x('rulesDeadline', 'Tudo') + 0.05, -16); pop(x('rulesDeadline', 'ser'), -18)
reg(x('day2', 'milhões'), -14); coins(x('day2', 'milhões') + 0.1, -18); notes(x('day2', 'milhões') + 0.2, 3)
place(T + 'map-paper-rustle', x('bed', 'cama') + 0.1, -16, dur=0.5); place(C + 'cartoon-boing-bounce', x('bed', 'king') + 0.1, -18)
place(M + 'cash-register-scan-beep', x('still850', 'cinquenta') - 0.05, -15); place(M + 'coin-drop-clink', x('still850', 'milhões') + 0.6, -17)
place(N + 'magic-chime-sparkle', x('not20', 'sonhou') - 0.05, -17, dur=1.0); pop(x('not20', 'criança'), -16)
place(H + 'finger-snap', x('thinkBig', 'Chega') + 0.02, -13); place(WH + 'air-swipe-whoosh', x('thinkBig', 'gente') - 0.1, -17)
place(N + 'counter-bell-ding', x('yacht', 'metros') + 0.05, -15)
pop(x('crew', 'marinheiros'), -14, 0.3); place(S + 'coach-whistle-short', x('crew', 'marinheiros') + 0.3, -20)
place(T + 'book-page-flip', x('agoraSim', 'cinco') - 0.05, -14); money(x('agoraSim', 'setecentos'), big=False); coins(x('agoraSim', 'milhões') + 0.1, -17); notes(x('agoraSim', 'milhões') + 0.5, 3)
place(P + 'champagne-cork-pop', x('call', 'comemoração') + 0.1, -15); place(L + 'teens-cheering-yeah', x('call', 'meio'), -22, dur=1.0, fade_out=0.3)
place(WH + 'metal-tube-whoosh-bright', x('cliff', 'só') - 0.05, -16); place(BX + 'sub-boom-short', x('cliff', 'quero') + 0.3, -14)

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
o = sorted(ONS); gaps = [(round(a, 2), round(b - a, 2)) for a, b in zip(o, o[1:] + [DUR]) if b - a > 1.0]
print('gaps > 1 s:', gaps)
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
