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
DUR = 77.4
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
out_tr = np.zeros_like(out)   # the transition sounds get their own stem (renders/stem-trans.wav), mixed louder
USED = []
def place(name, t, db=-12.0, start=0.0, dur=None, fade_in=0.004, fade_out=0.08, pan=0.0, peak_at=False, tr=False):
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
    buf = out_tr if tr else out
    j = min(len(buf), i + len(seg)); buf[i:j] += seg[:j - i]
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
    place(pick, c['t'], LEVEL.get(fam_of[pick], -13) + rng.uniform(-1.5, 1.0), dur=0.9, fade_out=0.15, pan=rng.uniform(-0.35, 0.35), peak_at=True, tr=True)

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
A2 = 'animals/'; HH = 'horror-suspense/'; GW = 'guns-weapons/'; DH = 'doors-household/'; BE = 'booms-explosions/'
wt = lambda sc, w: W(sc, w)
# 1 MÜLLER (hook): a bright swoosh on frame 0, the mill wheel and the stream, a flour puff, the sign clatters in
place(WH + 'metal-tube-whoosh-bright', 0.0, -10, dur=0.6, fade_in=0.002, fade_out=0.15)
place('meta:SWSH_Swoosh_OS_01', 0.05, -12)
bed(NW + 'mountain-stream', 0.0, B('schmidt'), -27)
place(P + 'cork-pop-single', 0.12, -15); place(C + 'boing-jump-short', 0.15, -16)
place(I + 'wood-knock-hit', W('mueller', 'Müller') - 0.05, -10); place(DH + 'wooden-drawer-close', W('mueller', 'Müller') + 0.05, -16)
place(H + 'surprised-wah-exclamation', W('mueller', 'Familie') - 0.1, -20, dur=0.6)
for k in range(4): place(I + 'wood-knock-hit', W('mueller', 'ganzen') + k * 0.45, -24, pan=-0.4)
# 2 MEHL: the rope creaks, the sack bursts (pop + whoosh), a sneeze, "voller Mehl"
place(DH + 'wooden-drawer-open', B('mehl') + 0.05, -16, dur=0.5)
place(P + 'suction-cup-release', W('mehl', 'oben') - 0.08, -10); place(WH + 'mega-swoosh', W('mehl', 'oben') - 0.05, -14, dur=0.7)
place(H + 'man-sneeze', W('mehl', 'voller') - 0.15, -14, dur=1.0); place(C + 'cartoon-boing', W('mehl', 'Mehl') - 0.05, -18)
# 3 SCHMIDT: the forge fire, a hammer hit on every downstroke, sparks; the bell "von früh bis spät"
bed(NW + 'fireplace-crackling', B('schmidt'), B('jaeger'), -24)
for k in range(1, 30):
    t = B('schmidt') + k / 2.6
    if t >= B('wmf'): break
    place(I + ('hammer-nail-hit' if k % 2 else 'pickaxe-mining-hit'), t, -12 + (k % 3) * -1.5, pan=0.25)
place(I + 'heavy-metal-impact', W('schmidt', 'Schmidt') - 0.02, -13); place(I + 'wood-knock-hit', W('schmidt', 'Schmidt') - 0.1, -12)
place(N + 'small-hand-bell', W('schmidt', 'früh') - 0.05, -17, dur=0.8)
# 4 WMF: each hit drops a pan on the shelf, the box reveal sparkles, the big hit at "Hammer"
for k in range(1, 8):
    t = B('wmf') + k / 2.6
    if t >= W('wmf', 'WMF') - 0.2: break
    place(I + 'hammer-nail-hit', t, -13, pan=0.25); place(P + rng.choice(['pluck-pop', 'drop-pop']), t + 0.08, -17, pan=-0.3)
place(N + 'magic-chime-sparkle', W('wmf', 'WMF') - 0.15, -12, dur=1.0); place(M + 'cash-register-beep', W('wmf', 'WMF') + 0.1, -14)
place(I + 'heavy-metal-impact', W('wmf', 'Hammer') - 0.02, -8); place(I + 'metal-gate-slam', W('wmf', 'Hammer'), -16, dur=0.6)
place(I + 'hammer-nail-hit', W('wmf', 'gemacht') - 0.02, -13)
# 5 JÄGER: wind in the firs, running steps, the boar grunts, the count's hunting horn
bed(NW + 'storm-wind-in-trees', B('jaeger'), B('fuchs'), -32)
place(GW + 'sword-unsheathe', W('jaeger', 'Jäger') - 0.05, -16); place(I + 'wood-knock-hit', W('jaeger', 'Jäger') + 0.05, -12)
for k in range(10): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('jaeger', 'hinter') + k * 0.2, -19, dur=0.2, pan=-0.3 + (k % 2) * 0.6)
place(C + 'pig-grunt-impression', W('jaeger', 'Wildschweinen') - 0.05, -13, dur=0.9)
place(C + 'party-horn-long-blow', W('jaeger', 'Graf') - 0.1, -22, dur=0.9); place('vehicles-horns/ship-horn', W('jaeger', 'jagen') - 0.1, -26, dur=0.8, fade_out=0.3)
# 6 the boar turns: record scratch, an angry grunt, the hunter screams, running
place(C + 'record-scratch-short', W('wildschwein', 'lief') - 0.12, -12); place(C + 'pig-grunt-impression', W('wildschwein', 'lief'), -10, dur=1.0)
place(H + 'boy-scream', W('wildschwein', 'weg') - 0.25, -14, dur=0.9)
for k in range(6): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('wildschwein', 'immer') + k * 0.13, -16, dur=0.2)
# 7-9 FUCHS / HAHN / VOGEL
for k in range(3): place(C + 'cartoon-boing-short', B('fuchs') + 0.05 + k * 0.33, -17, pan=-0.3 + k * 0.3)
place(C + 'kids-laughing', B('fuchs') + 0.3, -22, dur=0.9, fade_out=0.3); place(A2 + 'small-dog-bark', B('fuchs') + 0.5, -20, dur=0.5)
place(A2 + 'rooster-crowing', W('hahn', 'Hahn', ) + 0.45, -12, dur=1.4, fade_out=0.3); place(P + 'pluck-pop', B('hahn') + 0.05, -15)
place(A2 + 'songbird-chirp', B('vogel') + 0.05, -13, dur=1.2); place(A2 + 'blackbird-song', B('vogel') + 0.3, -18, dur=1.2, fade_out=0.3)
# 10 Spitznamen: a stamp on every name, the grumbling crowd, an offended gasp
for t0 in [0.25, 0.75, 1.25, 1.75, 2.2]: place(I + 'wood-knock-hit', B('spitznamen') + t0, -11, pan=-0.2); place(T + 'page-turn', B('spitznamen') + t0 + 0.1, -21)
place(L + 'crowd-chatter-walla', B('spitznamen'), -26, dur=B('bach') - B('spitznamen'), fade_out=0.3)
place(H + 'surprised-wah-exclamation', W('spitznamen', 'verteilt') - 0.1, -14, dur=0.8)
# 11 BACH: the stream, the kid jumps in (splash)
place(NW + 'mountain-stream', B('bach'), -20, dur=B('bachkomp') - B('bach') + 0.2, fade_out=0.3)
place(C + 'boing-jump-short', W('bach', 'gewohnt') - 0.2, -16); place(C + 'big-water-splash', W('bach', 'hat') + 0.05, -12, dur=1.2)
# 12 J. S. Bach: the church bell, a fanfare hit, a choir-like chime
place(HH + 'church-bell-ringing', B('bachkomp'), -20, dur=1.6, fade_out=0.6)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('bachkomp', 'Bach') - 0.1, -12, dur=1.0); place(N + 'wind-chime-sparkle', W('bachkomp', 'genau') - 0.1, -17, dur=1.0)
# 13 ZIMMERMANN: chops on every swing, the tree creaks and crashes
tf = W('zimmermann', 'Axt') + 0.25
for k in range(1, 12):
    t = B('zimmermann') + k / 2.2
    if t >= tf: break
    place(I + 'wood-knock-hit', t, -9, pan=0.2); place(GW + 'paintball-shot-wood-hit', t + 0.01, -16, pan=0.2)
place(DH + 'wooden-drawer-open', tf + 0.1, -12, dur=0.6); place(WH + 'slow-motion-whoosh', tf + 0.2, -16, dur=0.6)
place(I + 'heavy-body-hit', tf + 0.7, -6); place(I + 'body-drop-on-floor', tf + 0.72, -12)
# 14 gezimmert: hammer taps as the beams go up, each beam a thud
for k in range(1, 14):
    t = B('zimmern') + k / 3
    if t >= B('koenig') - 0.1: break
    place(I + 'hammer-nail-hit', t, -15, pan=-0.3); 
for k in range(6): place(I + 'wood-knock-hit', B('zimmern') + 0.1 + k * 0.17, -17, pan=0.3)
# 15 KÖNIG: a fanfare for the "king", the record scratch on "sorry", a sigh, the crown falls
place(C + 'party-horn-blower', B('koenig') + 0.05, -18); place(L + 'small-audience-applause', B('koenig') + 0.1, -24, dur=0.8)
place(C + 'record-scratch-short', W('koenig', 'sorry') - 0.1, -11); place(H + 'tired-sigh', W('koenig', 'König', ) + 0.9 if False else W('koenig', 'niemand') + 0.1, -14)
place(I + 'soft-thud-impact', W('koenig', 'niemand') + 0.6, -14)
# 16 Schützenfest: the crowd, the shot, the cheer and the brass hit
place(L + 'outdoor-show-applause', B('schuetzen'), -26, dur=0.8)
place('sports-games/starter-pistol-cap-gun', W('schuetzen', 'geschossen') - 0.03, -9); place(I + 'wood-knock-hit', W('schuetzen', 'geschossen') + 0.08, -12)
place(L + 'big-crowd-applause', W('schuetzen', 'geschossen') + 0.2, -18, dur=1.2, fade_out=0.4); place('meta:MUSCStngr_VictoryMallet_OS_01', W('schuetzen', 'hat') + 0.1, -14, dur=0.9)
# 17 nice neighbour: a garden bird, a friendly chime
place(A2 + 'songbird-chirp', B('nachbar') + 0.1, -18, dur=1.0); place(N + 'confirmation-ding', W('nachbar', 'nette') - 0.05, -16)
# 18 HEER: a poof, swords drawn, the army shouts
place(P + 'cork-pop-single', B('heer') + 0.02, -13); place(GW + 'sword-unsheathe', B('heer') + 0.1, -14)
place(L + 'protest-crowd-shouting', W('heer', 'Mann') - 0.05, -18, dur=1.4, fade_out=0.4); place(I + 'deep-tom-drum-hit', W('heer', 'Heeres') - 0.02, -11)
# 19 LEGIONEN: marching, a thunder, the ambush
for k in range(10): place('meta:FEETHmn_ShoeWoodWalk_OS_01', B('legionen') + 0.05 + k * 0.22, -18, dur=0.2, pan=-0.3 + (k % 2) * 0.6)
place(NW + 'distant-thunder-rumble', W('legionen', 'römische') - 0.2, -18, dur=1.6, fade_out=0.4)
place(L + 'protest-crowd-shouting', W('legionen', 'vernichtet') - 0.35, -14, dur=1.2, fade_out=0.3); place(I + 'heavy-metal-impact', W('legionen', 'vernichtet') - 0.02, -10)
# 20 Rückzug: a shout, running away, the Rhine
place(H + 'surprised-wah-exclamation', B('rueckzug') + 0.05, -12, dur=0.8)
place(NW + 'mountain-stream', B('rueckzug'), -24, dur=B('wolf') - B('rueckzug') + 0.2, fade_out=0.4)
for k in range(8): place('meta:FEETHmn_ShoeWoodWalk_OS_01', W('rueckzug', 'Römer') + k * 0.14, -17, dur=0.2)
place(C + 'crickets-awkward-silence', W('rueckzug', 'Germanien') - 0.1, -22, dur=1.0, fade_out=0.3)
# 21 WOLF: a playful pop
place(P + 'pluck-pop', B('wolf') + 0.05, -15); place(C + 'boing-jump-short', W('wolf', 'Wolfram') - 0.1, -18)
# 22 WOLFRAM: night crickets, a howl on "Wolf", a crow caws on "Rabe"
place(NW + 'night-crickets-ambience', B('wolfram'), -26, dur=B('sonntag') - B('wolfram') + 0.2, fade_out=0.3)
place(A2 + 'dog-howling-singing', W('wolfram', 'Wolf', ) - 0.1 if False else W('wolfram', 'Wolf') - 0.1, -12, dur=1.0, fade_out=0.3)
place(A2 + 'crow-caw', W('wolfram', 'Rabe') - 0.05, -10, dur=1.0)
# 23-24 SONNTAG / FREITAG: church bells, a page, a baby giggle
place(HH + 'church-bell-ringing', B('sonntag'), -22, dur=2.4, fade_out=0.6)
place(T + 'page-turn', W('sonntag', 'Sonntag', ) + 0.0, -15); place('laughs-applause/baby-amused-giggle', W('sonntag', 'Welt') - 0.2, -16, dur=1.0)
place(T + 'page-turn', W('freitag', 'Freitag') - 0.1, -14); place('laughs-applause/toddler-giggle', W('freitag', 'am') - 0.1, -17, dur=0.9)
# 25 Und die ganz Großen?: the four signs clunk in, the crowd
place(R_ + 'spaceship-rise-pass', B('grossen') - 0.3, -22, dur=0.8)
for k in range(4): place(I + 'wood-knock-hit', B('grossen') + 0.1 + k * 0.12, -12, pan=-0.45 + k * 0.3)
place(L + 'crowd-chatter-walla', B('grossen'), -24, dur=1.2, fade_out=0.3)
# 26-30 the job montage: the job's own sound on each name, then the cheer
place(NW + 'mountain-stream', B('b_mueller'), -18, dur=0.5); place(P + 'pluck-pop', B('b_mueller') + 0.03, -14)
place(I + 'hammer-nail-hit', B('b_schmidt') + 0.05, -10); place(I + 'heavy-metal-impact', B('b_schmidt') + 0.1, -16, dur=0.4)
place(T + 'page-turn', B('b_meyer') + 0.05, -12)
place(I + 'wood-knock-hit', B('b_weber') + 0.05, -14); place(I + 'light-hit-tap', B('b_weber') + 0.25, -14)
place(L + 'teens-cheering-yeah', B('berufe') + 0.05, -16, dur=1.0, fade_out=0.3); place(N + 'success-chime', W('berufe', 'Berufe') - 0.05, -14)
# 31 MEYER: the ledger, a cow, the rooster, coins
place(T + 'book-page-flip', B('meyer') + 0.05, -12); place(A2 + 'cow-moo', W('meyer', 'Verwalter') - 0.1, -18, dur=1.0, fade_out=0.3); coin(W('meyer', 'Hof') - 0.1, -16)
# 32 WEBER: the loom clacks in rhythm
for k in range(8): place(I + ('wood-knock-hit' if k % 2 else 'light-hit-tap'), B('weber') + 0.08 + k * 0.17, -16 - (k % 2) * 2, pan=-0.2 + (k % 2) * 0.4)
# 33 NORDEN: waves, gulls (birds), sheep
place(NW + 'small-waves-on-beach', B('norden'), -20, dur=B('hansen') - B('norden') + 0.3, fade_out=0.3); place(A2 + 'sheep-baa', B('norden') + 0.4, -18, dur=0.9)
# 34-36 father and son: a pop on the dad's tag, a ding on "Sohn", the arrow swish
for sc, dad in [('hansen', 'Hans'), ('jansen', 'Jan'), ('petersen', 'Peter')]:
    place(P + 'cork-pop-single', B(sc) + 0.05, -15)
    place(N + 'confirmation-ding', W(sc, 'Sohn') - 0.05, -16); place(WH + 'rope-slide-swish', W(sc, 'Sohn') + 0.05, -18); place(P + 'pluck-pop', W(sc, dad) - 0.05, -15)
place(NW + 'small-waves-on-beach', B('jansen'), -24, dur=B('petersen') - B('jansen'), fade_out=0.3)
# 37 -SEN: three ticks as the endings glow, the big stamp on "Sohn"
for k in range(3): place(U + 'ui-scroll-tick', W('sen', 'sen') - 0.05 + k * 0.09, -12)
place(I + 'wood-knock-hit', W('sen', 'Sohn') - 0.08, -8); place(N + 'success-confirmation', W('sen', 'Sohn'), -14)
# 38 MILLIONEN: the crowd cheering, the counter
place(L + 'big-crowd-applause', B('millionen'), -18, dur=B('mehlende') - B('millionen'), fade_out=0.4); place(C + 'crowd-cheer-yeah', W('millionen', 'Millionen') - 0.05, -16)
place(P + 'cork-pop-single', W('millionen', 'irgendwem') - 0.1, -14)
# 39 back to the mill: the stream, the flour boom, the final hit
bed(NW + 'mountain-stream', B('mehlende'), DUR, -26)
place(WH + 'mega-swoosh', W('mehlende', 'Mehl') - 0.3, -13, dur=0.6); place(P + 'suction-cup-release', W('mehlende', 'Mehl') - 0.15, -10)
place(H + 'man-sneeze', W('mehlende', 'Mehl') + 0.3, -16, dur=1.0)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('mehlende', 'Mehl') - 0.05, -12, dur=1.2)


y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
yt = out_tr[:int(DUR * SR)]; pt = np.abs(yt).max()
if pt > 0.98: yt = yt * 0.98 / pt
sf.write('renders/stem-trans.wav', yt.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
