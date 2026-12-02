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
DUR = 98.5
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
# 1 the hook: the zoom whoosh, the newborn's cry in sync with the mouth (CRY_ENV_M = this exact part of the take), each UÉÉ pops
place(WH + 'metal-tube-whoosh-bright', 0.0, -13, dur=0.5, fade_in=0.002, fade_out=0.15)
for t0, pn in [(0.2, -0.35), (0.75, 0.35), (1.6, -0.35), (2.1, 0.35)]: place('pops/pluck-pop', t0, -18, pan=pn)
place(H + 'baby-crying', 0.03, -1, start=1.80, dur=2.45, fade_out=0.3)
place(N + 'small-hand-bell', 2.3, -22, dur=0.8)
# 2 born on the 20th: a giggle, the calendar ding
place(C + 'baby-giggle', B('born20') + 0.4, -15, dur=1.0); place(N + 'success-chime', W('born20', '20') - 0.05, -17)
# 3 everybody says…: tiptoe whisper; the FÉRIAS stamp
place(C + 'cartoon-tiptoe-woodblock', B('vacSay') + 0.05, -18, dur=0.8); place(L + 'busy-room-walla', B('vacSay') + 0.1, -28, dur=2.0, fade_in=0.3, fade_out=0.5)
place('impacts-hits/wood-knock-hit', W('vacCalendar', 'férias') - 0.02, -11); place('typing-paper/page-turn', B('vacCalendar') + 0.05, -17)
# 4 the friends leave (footsteps, a door), the empty party (crickets, a sigh)
place('meta:FEETHmn_ShoeWoodRun_OS_01', B('friendsAway') + 0.2, -19, dur=1.2); place('meta:DOORWood_FrontDoorOpen_OS_01', B('friendsAway') + 0.05, -20, dur=1.0)
place(C + 'crickets-awkward-silence', B('emptyParty') + 0.1, -16, dur=END('emptyParty') - B('emptyParty') + 0.2, fade_out=0.4); place(H + 'nose-sigh', W('emptyParty', 'festa') + 0.1, -15)
# 5 the storm: rain bed, thunder crack on "tempestade"; then the fireworks bloom
bed(NW + 'heavy-summer-rain', B('stormNight'), END('babyWindow'), -27)
place(NW + 'thunder-clap-single', W('stormNight', 'tempestade') - 0.05, -14, dur=2.4, fade_out=0.8); place(NW + 'rolling-thunder', B('stormNight') + 0.2, -24, dur=1.8, fade_out=0.6)
place(NW + 'distant-thunder-rumble', B('babyWindow') + 0.05, -22, dur=1.6, fade_out=0.5)
for k in range(6): place('pops/cork-pop-single' if k % 2 else 'pops/bubble-wrap-pop', B('fireworksSky') + 0.1 + k * 0.38, -16 + (k % 2) * 2, pan=(-0.4, 0.4)[k % 2])
place(L + 'outdoor-show-applause', B('fireworksSky') + 0.4, -24, dur=1.6, fade_out=0.5)
# 7 the first present: the box opens, sparkle, giggle
place(N + 'magic-chime-sparkle', B('firstGift') + 0.3, -14, dur=1.3); place(L + 'baby-amused-giggle', W('firstGift', 'presente') - 0.1, -17, dur=0.9)
# age cards
ages = [b['t'] for b in BEATS if b['sc'] == 'ageCard']
for k, a in enumerate(ages): place('pops/pluck-pop', a + 0.06, -14, pan=(-0.3, 0.3)[k % 2])
place(N + 'small-hand-bell', ages[0] + 0.05, -16, dur=1.0); place(C + 'party-horn-short', ages[1] + 0.08, -17); place(NW + 'small-water-splash', ages[2] + 0.1, -16)
place(N + 'wind-chime-sparkle', ages[3] + 0.05, -17, dur=1.0); place('vehicles-horns/car-horn-short-beep', ages[4] + 0.15, -22); coin(ages[5] + 0.1, -16)
# 6: the school bell + kids cheering, the report card stamps, grandma's notes (cash register), R$ 100, the calendar, the backpack flies
place(N + 'counter-bell-ding', B('lastDay') + 0.05, -17); place(L + 'teens-cheering-yeah', B('lastDay') + 0.3, -22, dur=1.2, fade_out=0.3); place('typing-paper/paper-tear', W('lastDay', 'boletim') - 0.1, -18)
for k in range(5): place('impacts-hits/wood-knock-hit', W('grandma', 'dez') - 0.55 + k * 0.16, -20)
place(M + 'cash-register-beep', W('grandma', 'vinte') - 0.05, -14); place('typing-paper/map-paper-rustle', W('grandma', 'vinte') + 0.2, -18)
for k in range(5): place('typing-paper/page-turn', W('hundred', 'cinco') - 0.2 + k * 0.15, -20, dur=0.25)
place(M + 'cash-register-scan-beep', W('hundred', 'Cem') - 0.05, -13); place(C + 'crowd-cheer-yeah', W('hundred', 'Cem') + 0.2, -22, dur=1.0)
for k in range(6): place('ui-clicks/ui-scroll-tick', B('calendarSoon') + 0.05 + k * 0.22, -20)
place(N + 'success-chime', B('calendarSoon') + 1.35, -15)
place(WH + 'air-whoosh', B('vacParty') + 0.1, -16, dur=0.8); place(C + 'party-horn-blower', B('vacParty') + 0.35, -17, dur=1.0); place(C + 'party-rattle-noisemaker', B('vacParty') + 0.6, -21, dur=1.0)
# 8: the car arrives (engine, horn, doors), the uncle's R$ 50 (paper, register), shh, seven days of cake
place('vehicles-horns/car-engine-start', B('cousinsArrive') + 0.05, -20, dur=1.0, fade_out=0.3); place('vehicles-horns/car-horn-short-beep', B('cousinsArrive') + 0.85, -17); place(L + 'toddler-giggle', B('cousinsArrive') + 1.1, -18, dur=0.9)
place('typing-paper/map-paper-rustle', W('uncleTip', 'cinquenta') - 0.3, -16); place(M + 'cash-register-beep', W('uncleTip', 'cinquenta') + 0.1, -16)
place(C + 'cartoon-tiptoe-woodblock', B('uncleSneak') + 0.05, -17, dur=0.8); place('meta:CLOTHMvmt_ClothingMovement_OS_01', W('uncleSneak', 'escondido') + 0.1, -16)
for k in range(7): place('pops/drop-pop' if k % 2 else 'pops/pluck-pop', B('sevenDays') + 0.1 + k * 0.14, -18, pan=-0.45 + k * 0.15)
place(C + 'party-horn-short', W('sevenDays', 'sete') - 0.02, -15); place(L + 'small-audience-applause', W('sevenDays', 'sete') + 0.1, -22, dur=1.2, fade_out=0.4)
# 11: the pool (splash, bubbles), the popsicle (Kibon: a crisp bite + ding), the bike (spokes ticking, a bell, wind)
place(C + 'big-water-splash', B('poolKibon') + 0.1, -16, dur=1.0); place(NW + 'water-bubbles', B('poolKibon') + 0.6, -22, dur=1.6, fade_out=0.5); place(WH + 'soft-sheet-whoosh', B('poolKibon') + 0.4, -17)
place('pops/suction-cup-release', W('poolKibon', 'picolé') - 0.05, -15); place(N + 'confirmation-ding', W('poolKibon', 'Kibon') - 0.05, -16)
place(NW + 'strong-wind', B('caloi'), -26, dur=END('caloi') - B('caloi'), fade_in=0.3, fade_out=0.4)
for k in range(int((END('caloi') - B('caloi')) / 0.12)): place('ui-clicks/ui-scroll-tick', B('caloi') + k * 0.12, -27)
place(N + 'small-hand-bell', W('caloi', 'Caloi') - 0.05, -14, dur=0.9); place('typing-paper/map-paper-rustle', W('caloi', 'notas') - 0.05, -18)
# 15: the frozen South (wind, teeth chattering), the beach party (waves, cheers), cutting the cake (cheer)
place(NW + 'strong-wind', B('southFreeze'), -20, dur=END('southFreeze') - B('southFreeze') + 0.2, fade_out=0.4); place(H + 'teeth-chattering-cold', W('southFreeze', 'congela') - 0.1, -14, dur=1.2)
place('meta:FEETHmn_ShoeSnowWalk_OS_01', B('southFreeze') + 0.1, -20, dur=1.0)
bed(NW + 'rain-on-puddles', B('beachParty'), END('cakeSea'), -32)   # the sea's hiss under the beach
place(L + 'teens-cheering-yeah', W('beachParty', 'Nordeste') + 0.05, -19, dur=1.2, fade_out=0.3); place(C + 'party-horn-blower', B('beachParty') + 0.2, -21, dur=1.0)
place('doors-household/glass-clink-cheers', B('cakeSea') + 0.15, -17); place(C + 'crowd-applause', W('cakeSea', 'bolo') + 0.2, -21, dur=1.4, fade_out=0.4)
# 18: the salary (notification + register), the Azul deal (ping, whoosh of a plane), the plane flight (whoosh), the city (cheer)
place(N + 'notification-ping-2', W('firstSalary', 'salário') - 0.05, -15); place(M + 'coins-jingle', W('firstSalary', 'salário') + 0.2, -19)
place(N + 'notification-ping-2', W('ticketDeal', 'Azul') - 0.05, -17); place(M + 'cash-register-scan-beep', W('ticketDeal', 'duzentos') - 0.05, -14); place(WH + 'air-whoosh', B('ticketDeal') + 0.2, -20, dur=1.2, fade_out=0.4)
place(WH + 'metal-tube-whoosh-deep', B('planeFly') + 0.05, -15, dur=1.4, fade_out=0.5); place(NW + 'strong-wind', B('planeFly'), -24, dur=END('planeFly') - B('planeFly'), fade_out=0.3)
place(N + 'doorbell-ding-dong', B('cityWake') + 0.05, -19, dur=1.0); place(L + 'teens-cheering-yeah', W('cityWake', 'amigos') - 0.05, -19, dur=1.2, fade_out=0.3); place(C + 'party-horn-short', W('cityWake', 'amigos') + 0.1, -18)
# the curious fact: a page, a ding; the gossip; THE MILLION (register + coins + cheer); the piggy bank (coins dropping in)
place('typing-paper/map-paper-rustle', B('curiousFact') + 0.05, -17); place(N + 'idea-ding', B('curiousFact') + 0.2, -14)
place(C + 'cartoon-tiptoe-woodblock', B('gossipBR') + 0.05, -19, dur=0.8)
place(M + 'cash-register-beep', W('million', 'milhão') - 0.05, -12); place(L + 'big-crowd-applause', W('million', 'milhão') + 0.05, -19, dur=1.8, fade_out=0.5)
for k in range(7): coin(W('million', 'milhão') + k * 0.16, -16, -0.45 + k * 0.15)
place('meta:MUSCStngr_VictoryMallet_OS_01', W('million', 'milhão') + 0.1, -18, dur=1.0, fade_out=0.3)
for k in range(4): place(M + 'coin-drop-in-cup', B('piggy') + 0.3 + k * 0.83, -16)
# 25: the request (paper), APPROVED (stamp), R$ 1.500 (bank ping + register + coins), the countdown (ticks), the hammock (waves, sigh), the question
place('typing-paper/paper-tear', W('vacRequest', 'férias') - 0.15, -19); place('meta:OBJBook_BookOpen_OS_01', B('vacRequest') + 0.1, -18)
place('impacts-hits/soft-thud-impact', B('bossOk') + 0.5, -10); place(N + 'success-confirmation', B('bossOk') + 0.6, -16); place('meta:VOXLaff_Female01Laugh_OS_01', W('bossOk', 'não') + 0.1, -24, dur=1.0)
place(N + 'notification-ping-2', W('bankNotif', 'terço') - 0.1, -14); place(M + 'cash-register-scan-beep', W('bankNotif', 'mil') - 0.05, -13)
for k in range(5): coin(W('bankNotif', 'mil') + 0.1 + k * 0.2, -18, -0.4 + k * 0.2)
for k in range(int((END('countdown') - B('countdown')) / 0.11)): place('ui-clicks/ui-scroll-tick', B('countdown') + k * 0.11, -24)
place(H + 'nose-sigh', B('countdown') + 0.4, -17)
place(N + 'wind-chime-sparkle', B('bornInThem') + 0.05, -15, dur=1.2); place(L + 'baby-amused-giggle', W('bornInThem', 'nelas') + 0.1, -20, dur=0.9)
t = B('question')
for k in range(12): place('ui-clicks/ui-select' if k % 2 else 'ui-clicks/ui-click-soft', t + 0.05 + k * 0.05, -20, pan=-0.3 + (k % 3) * 0.3)
place(N + 'notification-ping-2', t + 1.25, -14)


y = out[:int(DUR * SR)]
pk = np.abs(y).max()
if pk > 0.98: y = y * 0.98 / pk
sf.write('renders/stem-sfx.wav', y.astype(np.float32), SR, subtype='PCM_16')
print(f'stem-sfx.wav: {len(USED)} sounds placed, {len(set(USED))} different recordings, peak {20*np.log10(pk+1e-9):.1f} dBFS')
json.dump(sorted(set(USED)), open('sfx/used.json', 'w'), indent=0)
