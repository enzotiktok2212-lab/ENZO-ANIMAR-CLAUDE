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
DUR = 74.6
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

# ---------------------------------------------------------------- scene sounds «Nomes 5»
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
# 1–2 ANA — the selfie shutter, a fanfare on «Ana», the pop on «você», then the POOF into a granny (old-lady chime,
# a knitting rocking chair creak), the crowd «awww»; Santa Ana: kids giggle, the hug with hearts
S_(WH + 'mega-swoosh', 0.02, -18, dur=0.6)
S_(CS + 'dslr-shutter-click', 0.25, -18)
S_(CS + 'dslr-double-shutter', 0.9, -20)
S_('retro-game-8bit/8-bit-victory-fanfare', W('ana1', 'Ana') - 0.03, -22, dur=1.0, fade_out=0.3)
S_(NA + 'idea-ding', W('ana1', 'Ana') + 0.02, -20)
S_(P + 'balloon-pop', W('ana1', 'você') - 0.02, -20)
S_(C + 'record-scratch-short', W('ana1', 'nome', 1) - 0.05, -22)
for c in meta['cuts']:
    if c['type'] == 'cut' and c['t'] < B('lucas1') - 0.1: S_(WH + 'quick-game-swish-%d' % (1 + int(c['t'] * 10) % 3), c['t'], -22, dur=0.5, peak_at=True)
S_(BX + 'flash-powder-poof', WX('ana1', 'vó') - 0.04, -15, dur=0.8)
S_(NA + 'magic-chime-sparkle', WX('ana1', 'vó') + 0.05, -20, dur=0.9)
S_(H + 'surprised-wah-exclamation', WX('ana1', 'vó') + 0.3, -24, dur=0.8)
S_(HH + 'creaking-door-slow', WX('ana1', 'vó') + 0.4, -30, dur=0.9, fade_out=0.3)
S_(NA + 'counter-bell-ding', W('ana2', 'famosa') + 0.02, -20)
S_(L + 'toddler-giggle', W('ana2', 'avó') - 0.2, -24, dur=1.0, fade_out=0.3)
S_(C + 'kiss-smooch', W('ana2', 'avó') + 0.2, -20)
S_(NA + 'success-chime', W('ana2', 'Jesus') + 0.05, -22, dur=1.0)
# 3–5 LUCAS — the elephant drops (thud + trumpet-like horn), the trunk spray; the legion marches, helmets clang off;
# «BOI?» moo
S_(WH + 'spinning-fly-by-whoosh', W('lucas1', 'elefante') - 0.25, -20, peak_at=True)
S_(I + 'heavy-body-hit', W('lucas1', 'elefante') + 0.05, -15)
S_(VH + 'ship-horn', W('lucas1', 'elefante') + 0.15, -24, dur=0.9, fade_out=0.3)
S_(NW + 'small-water-splash', W('lucas1', 'elefante') + 0.4, -20)
for k in range(5): S_('meta:FEETHmn_ShoeWoodWalk_OS_01', B('lucas2') + 0.1 + k * 0.32, -24, dur=0.3)
S_(I + 'metal-gate-slam', W('lucas2', 'viram') + 0.02, -19, dur=0.6)
S_(I + 'tin-can-drop', W('lucas2', 'viram') + 0.35, -20)
S_(H + 'surprised-wah-exclamation', W('lucas2', 'viram') + 0.1, -24, dur=0.7)
S_(I + 'deep-tom-drum-hit', W('lucas2', 'elefante') + 0.05, -20)
S_(NA + 'question-prompt', W('lucas3', 'chamaram') + 0.05, -20)
S_(AN + 'cow-moo', W('lucas3', 'boi') + 0.05, -18, dur=1.0, fade_out=0.3)
S_(C + 'rimshot-joke-drum-fill', W('lucas3', 'lucano') + 0.3, -22, dur=1.0)
# 6–7 MÁRCIA — Mars thunder, the war cry; then the husband's argument, the flip-flop WHIP, he runs off (feet), SLAP
S_(NW + 'thunder-clap-single', W('marcia1', 'guerreira') - 0.02, -20, dur=1.0, fade_out=0.3)
S_(GW + 'sword-unsheathe', W('marcia1', 'guerreira') + 0.05, -20)
S_(BX + 'deep-bass-boom', W('marcia1', 'Marte') - 0.02, -18)
S_(H + 'cry-of-pain-argh', W('marcia2', 'Ou') + 0.1, -30, dur=0.6)
S_(WH + 'whip-whoosh-snap', W('marcia2', 'nunca') - 0.05, -17, peak_at=True)
S_(H + 'boy-scream', W('marcia2', 'nunca') + 0.15, -24, dur=0.8, fade_out=0.3)
S_('meta:FEETHmn_ShoeWoodRun_OS_01', W('marcia2', 'nunca') + 0.2, -20, dur=0.9)
S_(C + 'face-slap', W('marcia2', 'Márcia') + 0.05, -17)
# 8–9 LUÍS — sword, battle cheer, paparazzi on «famoso»; the throne room: trumpets (party horn), «quatro anos»: party
S_(GW + 'sword-unsheathe', W('luis1', 'guerreiro') - 0.05, -18)
S_(L + 'teens-cheering-yeah', W('luis1', 'guerreiro') + 0.2, -28, dur=0.8, fade_out=0.3)
S_(CS + 'paparazzi-camera-flashes', W('luis1', 'famoso') + 0.02, -21, dur=1.0, fade_out=0.3)
S_(I + 'bell-impact-heavy', W('luis2', 'rei') + 0.02, -21, dur=1.0, fade_out=0.3)
S_(L + 'small-room-applause', W('luis2', 'França') + 0.05, -28, dur=1.0, fade_out=0.3)
S_(C + 'party-horn-blower', W('luis2', 'quatro') + 0.02, -19, dur=0.8)
S_(L + 'baby-amused-giggle', W('luis2', 'anos') + 0.1, -22, dur=1.0, fade_out=0.3)
# 10–12 FERNANDA — run, jump whoosh, BIG SPLASH; the gift box and the island pop; the drawer closes, crickets
S_('meta:FEETHmn_ShoeWoodRun_OS_01', B('fernanda1') + 0.05, -24, dur=0.6)
S_(WH + 'slow-motion-whoosh', W('fernanda1', 'ousada') - 0.1, -18, peak_at=True)
S_(C + 'big-water-splash', W('fernanda1', 'ousada') + 0.5, -15, dur=1.2, fade_out=0.3)
S_(L + 'teens-cheering-yeah', W('fernanda1', 'ousada') + 0.8, -27, dur=0.8, fade_out=0.3)
S_(T + 'gift-wrap-unwrap', W('fernanda2', 'ganhou') - 0.05, -22, dur=0.7)
S_(P + 'champagne-cork-pop', W('fernanda2', 'ilha') - 0.05, -17)
S_(NW + 'small-waves-on-beach', W('fernanda2', 'ilha') + 0.1, -28, dur=1.2, fade_out=0.4)
S_(NA + 'success-chime', W('fernanda2', 'ilha') + 0.1, -22)
S_(DH + 'wooden-drawer-close', W('fernanda3', 'nunca') + 0.05, -17)
S_(C + 'crickets-awkward-silence', W('fernanda3', 'pisou') + 0.05, -24, dur=1.0, fade_out=0.3)
# 13–15 MARCOS — Mars boom; night: tiptoe woodblock, owl, the «roubado» stinger; the harbour: the pig grunts, coughing guard
S_(BX + 'thunder-crack-boom', W('marcos1', 'Marte') - 0.03, -20, dur=1.0, fade_out=0.4)
S_(AN + 'owl-hoot', B('marcos2') + 0.15, -26, dur=1.0)
S_(C + 'cartoon-tiptoe-woodblock', B('marcos2') + 0.3, -20, dur=1.2, fade_out=0.3)
S_(HH + 'heartbeat-fast', W('marcos2', 'corpo') + 0.05, -26, dur=1.0, fade_out=0.3)
S_(C + 'record-scratch', W('marcos2', 'roubado') - 0.02, -19, dur=0.8)
S_(NA + 'error-alert', W('marcos2', 'Egito') + 0.05, -24)
S_(T + 'map-paper-rustle', B('marcos3') + 0.05, -22, dur=0.6)
S_(C + 'pig-grunt-impression', W('marcos3', 'porco') + 0.02, -17, dur=1.0)
S_(H + 'man-cough', W('marcos3', 'carne') + 0.25, -22)
# 16–17 GABRIEL / RAFAEL — wings, a heavenly choir chime; the dumbbell clank; the heal sparkle; the card ding + register
S_(WH + 'wings-flap-whoosh', B('anjos') + 0.05, -22)
S_(I + 'iron-bar-drop-clang', W('anjos', 'forte') + 0.05, -20)
S_(WH + 'wings-flap-whoosh', W('anjos', 'Rafael') - 0.1, -22)
S_(NA + 'wind-chime-sparkle', W('anjos', 'cura') + 0.02, -20, dur=1.0)
S_(C + 'crowd-cheer-yeah', W('anjos', 'cura') + 0.3, -28, dur=0.6)
S_(C + 'face-slap', W('saude', 'dois') - 0.02, -20)
S_(MC + 'cash-register-scan-beep', W('saude', 'plano') + 0.05, -19)
S_(NA + 'success-confirmation', W('saude', 'saúde') + 0.05, -21)
# 18–19 BRUNO / BRUNA — waves, two pops; the salon hairdryer (wind), «loira»: sparkle + record scratch + wolf whistle
S_(NW + 'ocean-waves', B('brunos'), -32, dur=END('brunos') - B('brunos'), fade_in=0.2, fade_out=0.3)
S_(P + 'pluck-pop', W('brunos', 'moreno') + 0.02, -20)
S_(P + 'drop-pop', W('brunos', 'morena') + 0.02, -20)
S_(NW + 'strong-wind', B('loira'), -32, dur=W('loira', 'loira') - B('loira'), fade_in=0.2, fade_out=0.1)
S_(C + 'record-scratch-short', W('loira', 'loira') - 0.1, -19)
S_(NA + 'magic-chime-sparkle', W('loira', 'loira') + 0.05, -19, dur=0.9)
S_(C + 'wolf-whistle', W('loira', 'loira') + 0.35, -22)
# 20–22 EDUARDO — torches, coins, the chest creak; the crown CLANG on the cushion, the butler faints; wedding bells
S_(NW + 'fireplace-crackling', B('eduardo1'), -32, dur=END('eduardo1') - B('eduardo1'), fade_in=0.2, fade_out=0.3)
S_(HH + 'creaking-door-slow', W('eduardo1', 'riqueza') - 0.1, -24, dur=0.8)
S_(MC + 'coins-falling', W('eduardo1', 'riqueza') + 0.05, -20, dur=1.0, fade_out=0.3)
S_(WH + 'rope-whoosh-short', W('eduardo2', 'largou') - 0.1, -22, peak_at=True)
S_(I + 'iron-bar-drop-clang', W('eduardo2', 'largou') + 0.3, -17)
S_(H + 'surprised-wah-exclamation', W('eduardo2', 'coroa') + 0.05, -24, dur=0.8)
S_(I + 'body-drop-on-floor', W('eduardo2', 'inteira') + 0.1, -21)
S_(HH + 'church-bell-ringing', W('eduardo3', 'casar') - 0.05, -26, dur=1.2, fade_out=0.4)
S_(C + 'kiss-smooch', W('eduardo3', 'casar') + 0.3, -20)
S_(C + 'record-scratch', W('eduardo3', 'divorciada') - 0.03, -20, dur=0.6)
S_(L + 'delirious-laugh', W('eduardo3', 'divorciada') + 0.4, -27, dur=0.8, fade_out=0.3)
# 23–24 LARISSA — seagulls / waves, the map rustle and the pin drop; the postman's bell, the letter slap on her head
S_(NW + 'small-waves-on-beach', B('larissa1'), -32, dur=END('larissa1') - B('larissa1'), fade_in=0.2, fade_out=0.3)
S_(T + 'map-paper-rustle', W('larissa1', 'cidade') - 0.1, -21, dur=0.6)
S_(I + 'light-hit-tap', W('larissa1', 'cidade') + 0.25, -18)
S_(NA + 'notification-ping-2', W('larissa1', 'grega') + 0.05, -21)
S_(NA + 'small-hand-bell', W('larissa2', 'Desculpa') + 0.02, -22)
S_(T + 'paper-tear', W('larissa2', 'endereço') - 0.05, -22)
S_(C + 'frying-pan-bonk', W('larissa2', 'endereço') + 0.25, -21)
S_(NA + 'message-received-tone', W('larissa2', 'endereço') + 0.45, -22)
# 25–27 FELIPE — the horse neighs, hooves; the globe spins, the ship horn; «Filipinas»: party + crowd
S_(AN + 'horse-neigh', W('felipe1', 'amigo') + 0.05, -20, dur=1.2, fade_out=0.3)
S_(C + 'kiss-smooch', W('felipe1', 'cavalos') + 0.1, -21)
S_(MC + 'coin-spin', B('felipe2') + 0.1, -24, dur=1.0)
S_(VH + 'ship-horn', W('felipe2', 'país') + 0.05, -24, dur=1.0, fade_out=0.3)
S_(C + 'party-horn-long-blow', W('felipe3', 'Filipinas') + 0.05, -20, dur=1.0)
S_(L + 'outdoor-show-applause', W('felipe3', 'Filipinas') + 0.1, -26, dur=1.0, fade_out=0.3)
# 28–30 AS ANAS — party rattle, three pops; Júlio/Lúcio slide in with a «ding»; MARIA + ANA, the X buzzer, Mário's horn
S_(C + 'party-rattle-noisemaker', W('anas', 'anas') - 0.1, -22, dur=0.8)
for k in range(3): S_(P + 'cork-pop-single', B('anas') + 0.05 + k * 0.12, -21)
S_(NA + 'counter-bell-ding', W('anas2', 'Júlio') + 0.05, -20)
S_(NA + 'counter-bell-ding', W('anas2', 'Lúcio') + 0.05, -21, pan=0.2)
S_(P + 'pluck-pop', WX('mariana', 'Maria') + 0.02, -20)
S_(P + 'drop-pop', WX('mariana', 'Ana') + 0.02, -20)
S_(C + 'wrong-answer-buzzer', WX('mariana', 'Ana') + 0.3, -21, dur=0.7)
S_(C + 'air-horn-honk', W('mariana', 'Mário') + 0.02, -20, dur=0.7)
S_(L + 'small-audience-applause', W('mariana', 'Mário') + 0.3, -28, dur=0.8, fade_out=0.3)
# 31–33 FECHO — the crowd of women cheers; the grannies' callback: rocking creaks, a gong on «vó»; the question
S_(L + 'big-crowd-applause', W('milhoes5', 'milhões') - 0.1, -28, dur=2.0, fade_out=0.6)
S_(C + 'rimshot-joke-drum-fill', W('milhoes5', 'fulano') + 0.2, -22, dur=1.0)
riser(WX('avos', 'vó'), 1.6, -21)
S_(I + 'big-gong-hit', WX('avos', 'vó') - 0.03, -18, dur=1.4, fade_out=0.5)
S_(laughs := L + 'toddler-giggle', WX('avos', 'vó') + 0.3, -28, dur=0.8, fade_out=0.3)
S_(P + 'suction-cup-pop', W('pergunta5', 'qual') + 0.05, -20)
S_(NA + 'notification-ping-1', W('pergunta5', 'nome') + 0.05, -20)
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
