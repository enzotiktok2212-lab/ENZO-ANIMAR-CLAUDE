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
DUR = 77.5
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
TRANS = np.zeros_like(out)   # transitions + zoom hits: their own stem, mixed in front (not ducked under the voice)
USED = []
def place(name, t, db=-12.0, start=0.0, dur=None, fade_in=0.004, fade_out=0.08, pan=0.0, peak_at=False, buf=None):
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
    dst = out if buf is None else buf
    j = min(len(dst), i + len(seg)); dst[i:j] += seg[:j - i]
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
POOL = {k: [n for n in v if os.path.exists('sfx/' + n.replace('meta:', 'meta-').replace('/', '--') + '.flac')] for k, v in POOL.items()}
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
    place(pick, c['t'], LEVEL.get(fam_of[pick], -13) + rng.uniform(-1.5, 1.0), dur=0.9, fade_out=0.15, pan=rng.uniform(-0.35, 0.35), peak_at=True, buf=TRANS)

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
# 1 the hook: the zoom whoosh, the newborn's cry, each UÉÉ pops
place(WH + 'metal-tube-whoosh-bright', 0.0, -13, dur=0.5, fade_in=0.002, fade_out=0.15, buf=TRANS)
for k in range(5): place('meta:CLOTHMvmt_ClothingMovement_OS_0' + ('1' if k % 2 else '3'), 0.25 + k * 0.6, -24, dur=0.5, fade_out=0.2, pan=(-0.3 if k % 2 else 0.3))   # the rocking
place('notifications-alerts/magic-chime-sparkle', 0.1, -20, dur=1.0)   # the ♈ glyphs pop
# punch-in zooms: a short whoosh-hit on the word
for sc, w in [('impatientSay', 'impaciente'), ('bossy', 'mandão'), ('impulsive', 'impulsivo'), ('angryRam', 'bravo'), ('itsYou', 'você')]:
    place(WH + rng.choice(['air-whoosh', 'whip-whoosh-snap', 'quick-swipe-transition']), W(sc, w) + 0.04, -12, dur=0.6, fade_out=0.15, peak_at=True, buf=TRANS)
for t0, pn in [(0.15, -0.35), (0.8, 0.35), (1.5, -0.35)]: place('pops/pluck-pop', t0, -18, pan=pn)
place(H + 'baby-crying', 0.03, -4, start=1.80, dur=2.4, fade_out=0.35)
# 2 21 de março: giggle, the calendar ding, "1º dia" chime
place(C + 'baby-giggle', B('born21') + 0.3, -15, dur=1.0); place(N + 'success-chime', W('born21', '21') - 0.05, -17); place(N + 'magic-chime-sparkle', W('born21', 'primeiro') - 0.05, -18, dur=1.0)
# 3 everybody says: whisper walla, IMPACIENTE stamp
place(C + 'cartoon-tiptoe-woodblock', B('impatientSay') + 0.05, -18, dur=0.8); place(L + 'busy-room-walla', B('impatientSay') + 0.1, -28, dur=2.0, fade_in=0.3, fade_out=0.5)
place('impacts-hits/wood-knock-hit', W('impatientSay', 'impaciente') - 0.02, -11)
# 4 not even to be born he waited: the clock ticks fast, the pop out
for k in range(10): place('ui-clicks/ui-scroll-tick', B('noWait') + 0.1 + k * 0.1, -20)
place('pops/cork-pop-single', W('noWait', 'nascer') - 0.05, -13); place(L + 'baby-amused-giggle', W('noWait', 'esperar') - 0.1, -18, dur=0.9)
# 5 the doctor laughs, PONTUAL stamp
place('meta:VOXLaff_Female01Laugh_OS_01', W('doctorJoke', 'Primeiro') - 0.1, -24, dur=1.0); place('impacts-hits/soft-thud-impact', W('doctorJoke', 'hora') - 0.05, -10); place(N + 'success-confirmation', W('doctorJoke', 'hora') + 0.05, -16)
# age cards
ages = [b['t'] for b in BEATS if b['sc'] == 'ageCard']
for k, a in enumerate(ages): place('pops/pluck-pop', a + 0.06, -14, pan=(-0.3, 0.3)[k % 2])
place(N + 'small-hand-bell', ages[0] + 0.05, -16, dur=1.0); place(N + 'counter-bell-ding', ages[1] + 0.08, -17); place('vehicles-horns/car-horn-short-beep', ages[2] + 0.15, -21); place(N + 'wind-chime-sparkle', ages[3] + 0.05, -17, dur=1.0)
# 6: the question, the arm shoots up (whoosh + EU!), nervous minute (stopwatch ticks), the others all morning (sigh)
place('meta:CLOTHMvmt_ClothingMovement_OS_01', B('teacherAsks') + 0.2, -18)
place(WH + 'whip-whoosh-snap', B('handUp') + 0.02, -12); place(C + 'squeaky-toy-squeeze', B('handUp') + 0.15, -18)
for k in range(int((W('nervousMinute', 'Os') - B('nervousMinute')) / 0.25)): place('ui-clicks/ui-scroll-tick', B('nervousMinute') + k * 0.25, -22)
place(N + 'success-chime', W('nervousMinute', 'Os') - 0.15, -18); place(H + 'nose-sigh', W('nervousMinute', 'manhã') + 0.1, -15)
# 11: MANDÃO (record scratch), nobody (crickets), the tasks (chalk ticks), all 10 (cheer + horn)
place(C + 'record-scratch-short', W('bossy', 'mandão') - 0.1, -14)
place(C + 'crickets-awkward-silence', B('nobodyOrganizes') + 0.1, -16, dur=END('nobodyOrganizes') - B('nobodyOrganizes') + 0.1, fade_out=0.3)
for k in range(4): place('typing-paper/page-turn', B('taskSplit') + 0.1 + k * 0.35, -20, dur=0.25)
place(C + 'crowd-cheer-yeah', W('allTen', 'dez') - 0.05, -17, dur=1.2); place(C + 'party-horn-short', W('allTen', 'dez') + 0.05, -17); place('meta:MUSCStngr_VictoryMallet_OS_01', B('allTen') + 0.1, -18, dur=1.0)
# 18: IMPULSIVO (spring twang), the group chat (message pings), GOL R$ 380 (register), everybody buys (pings), the van (engine, cheer)
place(C + 'cartoon-spring-twang-long', W('impulsive', 'impulsivo') - 0.05, -17, dur=1.0)
for k in range(5): place(N + 'notification-ping-2', W('groupChat', 'vamos') - 0.3 + k * 0.28, -21 - k, pan=(-0.3, 0.3)[k % 2])
place('ui-clicks/button-click', W('golTicket', 'comprar') + 0.1, -14); place(M + 'cash-register-scan-beep', W('golTicket', 'trezentos') - 0.05, -13); place(M + 'coins-jingle', W('golTicket', 'reais') + 0.05, -19)
for k in range(3): place(N + 'confirmation-ding', W('groupBuys', 'noite') + k * 0.25, -18, pan=-0.4 + k * 0.4)
place('vehicles-horns/car-engine-start', W('groupBuys', 'comprou') - 0.1, -20, dur=1.0, fade_out=0.3); place(L + 'teens-cheering-yeah', W('groupBuys', 'comprou') + 0.1, -19, dur=1.0, fade_out=0.3)
# the fact: wheel spins (ticks), the night (chimes), the point appears, slides into Peixes (whoosh + bubbles)
for k in range(8): place('ui-clicks/ui-click-soft', B('whyFirst') + 0.05 + k * 0.09, -21)
place(N + 'idea-ding', W('whyFirst', 'motivo') - 0.05, -15)
place(N + 'wind-chime-sparkle', B('ancientSky') + 0.1, -17, dur=1.2); place(N + 'magic-chime-sparkle', W('ancientSky', 'Sol') - 0.1, -16, dur=1.2)
place('meta:UIMisc_BelltreeUp_OS_01', W('astronomers', 'ponto') - 0.1, -16); place('typing-paper/map-paper-rustle', W('astronomers', 'céu') - 0.1, -20)
place(WH + 'soft-sheet-whoosh', B('nowPisces') + 0.2, -15); place(NW + 'water-bubbles', W('nowPisces', 'Peixes') - 0.1, -20, dur=1.0, fade_out=0.3)
# 25: the angry ariano (thunder + snort), 5 minutes (ticks then a chime), the rain + umbrella, the mountain (wind, flag), "é você" (applause), the question
place(NW + 'thunder-clap-single', W('angryRam', 'bravo') - 0.1, -18, dur=1.6, fade_out=0.6); place(H + 'surprised-wah-exclamation', W('angryRam', 'bravo') + 0.2, -20)
for k in range(10): place('ui-clicks/ui-scroll-tick', W('friendsCalm', 'cinco') - 0.1 + k * 0.1, -22)
place(N + 'success-chime', W('friendsCalm', 'minutos') + 0.3, -17)
bed(NW + 'rain-on-umbrella', B('firstToArrive'), END('firstToArrive'), -24); place('meta:FEETHmn_ShoeWoodWalk_OS_01', B('firstToArrive') + 0.1, -18, dur=1.1)
place(C + 'kiss-smooch', W('firstToArrive', 'chegar') + 0.1, -22)
place(NW + 'strong-wind', B('mountainFlag'), -26, dur=END('itsYou') - B('mountainFlag'), fade_in=0.4, fade_out=0.5); place(WH + 'wings-flap-whoosh', W('mountainFlag', 'primeiro') - 0.2, -16)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('itsYou', 'você') - 0.05, -15, dur=1.0); place(L + 'big-crowd-applause', W('itsYou', 'você') + 0.05, -21, dur=1.4, fade_out=0.5)
t = B('question')
for k in range(12): place('ui-clicks/ui-select' if k % 2 else 'ui-clicks/ui-click-soft', t + 0.05 + k * 0.06, -20, pan=-0.3 + (k % 3) * 0.3)
place(N + 'notification-ping-2', t + 0.95, -14)

y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
tr = TRANS[:int(DUR * SR)]; tp = np.abs(tr).max()
if tp > 0.98: tr = tr * 0.98 / tp
sf.write('renders/stem-trans.wav', tr.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
