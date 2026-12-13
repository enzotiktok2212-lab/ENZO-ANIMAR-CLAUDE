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
DUR = 174.5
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

# ---------------------------------------------------------------- scene sounds «Se você fosse Mia Khalifa»
def riser(t_hit, d, db=-22, name=RS + 'shepard-tone-tension-rise'):
    """a riser that ENDS on t_hit (its last d seconds), fading in"""
    x = load(name); L = len(x) / SR; st = max(0.0, L - d - 0.05)
    place(name, t_hit - (L - st), db, start=st, fade_in=min(0.6, d * 0.6), fade_out=0.05)
def tryS(name, sc, w, dt=0.0, db=-20, nth=0, **k):
    try: S_(name, W(sc, w, nth) + dt, db, **k)
    except (KeyError, IndexError): print('  (word not found)', sc, w)
# HOOK — the film set: the camera rolls, the clapper, «AÇÃO!», flashes on «Mia», a hit on «Khalifa»
S_(CS + '8mm-movie-camera-rolling', 0.0, -26, dur=3.2, fade_out=0.4)
S_(WH + 'mega-swoosh', 0.02, -18, dur=0.6)
S_(I + 'wood-knock-hit', 0.46, -14); S_(C + 'cartoon-woodblock-knock', 0.48, -20); tryS(CS + 'dslr-shutter-click', 'hook', 'vida', -0.05, -18); tryS(NA + 'ui-select' if False else UI + 'ui-switch-on', 'hook', 'vida', 0.0, -22)
S_(L + 'small-audience-applause', 0.4, -32, dur=0.8, fade_out=0.3)
tryS(WH + 'quick-swipe-transition', 'hook', 'fosse', -0.1, -20, peak_at=True)
tryS(CS + 'paparazzi-camera-flashes', 'hook', 'Mia', 0.0, -20, dur=1.4, fade_out=0.3)
tryS(BX + 'sub-boom-short', 'hook', 'Khalifa', -0.02, -16)
tryS(NA + 'magic-chime-sparkle', 'hook', 'Khalifa', 0.1, -22, dur=0.9)
# CHILDHOOD — the baby cries, the name chime, church bell, school bell, the fear (rumble + heartbeat)
tryS(H + 'baby-crying', 'nasce', '1993', -0.2, -24, dur=1.6, fade_out=0.4)
tryS(NA + 'success-chime', 'nasce', '1993', 0.0, -22)
tryS(P + 'drop-pop', 'beirute', 'Beirute', 0.0, -18); tryS(NA + 'notification-ping-2', 'beirute', 'Líbano', 0.0, -22)
tryS(NA + 'magic-chime-sparkle', 'chama', 'Sarah', 0.0, -22, dur=1.0); tryS(L + 'baby-amused-giggle', 'chama', 'Chamoun', 0.0, -28, dur=1.0)
tryS(HH + 'church-bell-ringing', 'familia', 'católica', -0.1, -26, dur=1.6, fade_out=0.5)
tryS(I + 'hammer-drop-concrete', 'familia', 'conservadora', 0.0, -18)
tryS(NA + 'small-hand-bell', 'escola', 'estuda', 0.0, -22); tryS(L + 'toddler-giggle', 'escola', 'francês', 0.1, -26, dur=0.8)
tryS(NW + 'distant-thunder-rumble', 'medo', 'medo', -0.2, -20, dur=2.6, fade_out=0.6)
tryS(HH + 'heartbeat-fast', 'medo', 'conflito', 0.0, -22, dur=1.4, fade_out=0.3)
# 7 — leaving: boxes, the plane, Maryland; the confused new girl
tryS(I + 'soft-thud-impact', 'partida', 'tudo', 0.0, -18); tryS(I + 'soft-thud-impact', 'partida', 'tudo', 0.12, -20); tryS(H + 'tired-sigh', 'partida', 'larga', 0.0, -26)
tryS(WH + 'spaceship-pass-whoosh', 'viagem', 'muda', 0.0, -20, dur=2.4, fade_out=0.6)
tryS(NA + 'success-confirmation', 'viagem', 'Maryland', 0.0, -20)
tryS(L + 'busy-room-walla', 'idioma', 'chega', 0.0, -28, dur=2.2, fade_out=0.4); tryS(NA + 'question-prompt', 'idioma', 'idioma', 0.0, -20)
tryS(C + 'record-scratch-short', 'nova', 'nova', 0.0, -20); tryS(C + 'crickets-awkward-silence', 'nova', 'estrangeira', 0.1, -24, dur=1.2, fade_out=0.3)
# 18 — wedding, Texas, the diner and the bar, something is wrong
tryS(HH + 'church-bell-ringing', 'casamento', 'casa', 0.0, -26, dur=1.4, fade_out=0.4); tryS(C + 'party-horn-blower', 'casamento', 'namorado', 0.0, -22); tryS(L + 'small-room-applause', 'casamento', 'colégio', 0.0, -28, dur=1.0, fade_out=0.3)
tryS(NW + 'strong-wind', 'texas', 'Texas', -0.1, -30, dur=2.6, fade_out=0.6); tryS(AN + 'horse-neigh', 'texas', 'Texas', 0.05, -26, dur=1.0, fade_out=0.3); tryS(T + 'book-page-flip', 'texas', 'História', 0.0, -20)
tryS(MC + 'cash-register-beep', 'garconete', 'contas', 0.0, -20); tryS(DH + 'glass-clink-cheers', 'garconete', 'garçonete', 0.0, -22); tryS(L + 'restaurant-chatter', 'garconete', 'Pra', 0.0, -30, dur=2.0, fade_out=0.3)
tryS(L + 'bar-concert-applause', 'garconete', 'bar', 0.0, -30, dur=1.0, fade_out=0.3)
riser(W('errada', 'errada'), 1.4, -20); tryS(HH + 'heartbeat-slow', 'errada', 'errada', 0.05, -18, dur=1.2, fade_out=0.3)
# 21 — Miami, the offer, the signature, the name, the mistake
tryS(NW + 'small-waves-on-beach', 'miami', 'Aos', 0.0, -28, dur=2.4, fade_out=0.4); tryS(AN + 'parrot-chirp', 'miami', 'Miami', 0.0, -24); tryS(C + 'party-horn-short', 'miami', 'Miami', 0.1, -24)
tryS(T + 'paper-crumple', 'oferta', 'oferece', -0.05, -24, dur=0.5); tryS(MC + 'casino-chips-stack', 'oferta', 'oferece', 0.1, -22); tryS(NA + 'error-alert', 'oferta', 'indústria', 0.0, -22)
tryS(T + 'slow-keyboard-typing', 'aceita', 'aceita', -0.4, -30, dur=0.4); tryS(T + 'office-stapler', 'aceita', 'aceita', 0.25, -16)
tryS(AN + 'small-dog-bark', 'nomeia', 'cachorra', 0.0, -18); tryS(NA + 'idea-ding', 'nomeia', 'Mia', 0.0, -20)
tryS(C + 'record-scratch', 'nomeia', 'Khalifa', -0.15, -20, dur=0.6); tryS(L + 'teens-cheering-yeah', 'nomeia', 'rapper', 0.0, -26, dur=1.0, fade_out=0.3)
riser(W('erro', 'erro'), 1.2, -20); tryS(I + 'big-gong-hit', 'erro', 'erro', -0.02, -18, dur=1.6, fade_out=0.6)
# the explosion of fame and the fallout
tryS(T + 'slow-keyboard-typing', 'buscado', 'Em', 0.2, -24, dur=1.0); tryS(MC + '8-bit-coin-cluster', 'buscado', 'buscado', 0.0, -20); tryS(RG + '8-bit-victory-fanfare', 'buscado', 'internet', -0.1, -24, dur=1.0, fade_out=0.3)
tryS(GL + 'digital-static-burst', 'video', 'vídeo', 0.0, -20, dur=0.8); tryS(BX + 'deep-bass-boom', 'video', 'muda', 0.0, -16)
tryS(NA + 'notification-ping-1', 'veu', 'véu', 0.0, -20); tryS(NA + 'notification-ping-3', 'veu', 'islâmico', 0.1, -22); tryS(NA + 'message-received-tone', 'veu', 'islâmico', 0.4, -24)
tryS(L + 'protest-crowd-shouting', 'revolta', 'muita', -0.2, -20, dur=2.2, fade_out=0.5); tryS(I + 'deep-tom-drum-hit', 'revolta', 'revoltada', 0.0, -18)
for k in range(5): tryS(NA + 'error-buzz', 'ameacas', 'ameaças', -0.1 + k * 0.12, -24 - k, dur=0.3)
tryS(HH + 'creepy-whisper', 'ameacas', 'extremista', 0.0, -26, dur=1.2, fade_out=0.3); tryS(I + 'heavy-body-hit', 'ameacas', 'vida', 0.0, -18)
tryS(HH + 'bone-crack', 'afasta', 'afasta', 0.0, -18); tryS(CS + 'paparazzi-shutters-short', 'afasta', 'público', 0.0, -22, dur=0.5)
tryS(DH + 'door-slam-hard', 'seguranca', 'segurança', -0.1, -18); tryS(HH + 'clock-ticking-tension', 'seguranca', 'medo', 0.0, -26, dur=1.6, fade_out=0.3)
tryS(DH + 'creaking-door-slow' if False else HH + 'creaking-door-slow', 'sai', '3', 0.0, -24, dur=1.0); tryS(DH + 'door-slam-hard', 'sai', 'sai', 0.15, -18)
tryS(MC + 'coins-handful', 'total', '12', 0.0, -18); tryS(MC + 'cash-register-scan-beep', 'total', 'dólares', 0.0, -20); tryS(C + 'fail-buzzer-toy', 'total', 'dólares', 0.4, -26)
tryS(HH + 'ghost-flute-howl', 'seguem', 'seguindo', -0.2, -26, dur=1.6, fade_out=0.4)
tryS(MC + 'coins-falling', 'sites', 'milhões', 0.0, -18, dur=1.4, fade_out=0.3); tryS(L + 'evil-man-laugh', 'sites', 'ganham', 0.1, -24, dur=1.0, fade_out=0.3); tryS(C + 'wrong-answer-buzzer', 'sites', 'nada', 0.0, -22, dur=0.6)
# 22–23 — office, colleagues, divorce
tryS(T + 'typewriter-bell', 'escritorio', 'advocacia', 0.0, -22); tryS(I + 'wood-knock-hit', 'escritorio', 'advocacia', 0.2, -20); tryS(MC + 'cash-register-scan-beep', 'escritorio', 'contadora', 0.0, -22)
tryS(H + 'shh-short', 'colegas', 'reconhecem', 0.0, -22); tryS(L + 'crowd-chatter-walla', 'colegas', 'reconhecem', 0.2, -28, dur=1.4, fade_out=0.3); tryS(C + 'crickets-awkward-silence', 'colegas', 'constrangedor', 0.1, -24, dur=1.0, fade_out=0.3)
tryS(T + 'paper-tear', 'divorcio', 'divorcia', 0.0, -16); tryS(I + 'plate-smash-hit', 'divorcio', 'divorcia', 0.3, -24)
# reinvention — sports, the chef, the interview, the truth
tryS(SG + 'referee-whistle', 'esportes', 'reinventa', 0.0, -20); tryS(SG + 'soccer-ball-kick', 'esportes', 'comentarista', 0.0, -18); tryS(SG + 'stadium-horn-triple', 'esportes', 'internet', 0.0, -24, dur=1.2, fade_out=0.3)
tryS(C + 'kiss-smooch', 'chef', 'noiva', 0.0, -20); tryS(NA + 'magic-chime-sparkle', 'chef', 'noiva', 0.1, -22, dur=1.0); tryS(L + 'small-room-applause', 'chef', 'sueco', 0.0, -28, dur=1.0, fade_out=0.3)
tryS(GL + 'neon-buzz-hum', 'entrevista', 'entrevista', 0.0, -32, dur=2.0, fade_out=0.4); tryS(NA + 'counter-bell-ding', 'entrevista', 'TV', 0.0, -22)
tryS(HH + 'heartbeat-slow', 'verdade', 'presa', -0.1, -22, dur=1.4, fade_out=0.3); tryS(I + 'metal-gate-slam', 'verdade', 'presa', 0.0, -20); tryS(WH + 'soft-sheet-whoosh', 'verdade', 'pertence', 0.0, -20)
# 27 — petition, the worst, Beirut, the glasses, the bids, the donation
for k in range(8): tryS(T + 'typewriter-key', 'peticao', 'assinam', k * 0.1, -24, pan=-0.3 + 0.08 * k)
tryS(MC + '8-bit-coin-cluster', 'peticao', 'milhão', 0.0, -22); tryS(NA + 'error-alert', 'peticao', 'apagar', 0.0, -20)
tryS(NW + 'rolling-thunder', 'terra', 'pior', -0.1, -20, dur=2.0, fade_out=0.5)
riser(W('explosao', 'explosão'), 1.0, -18); tryS(BX + 'thunder-crack-boom', 'explosao', 'explosão', 0.0, -12, dur=2.6, fade_out=1.0); tryS(BX + 'deep-bass-boom', 'explosao', 'explosão', 0.02, -12)
tryS(NW + 'strong-wind', 'explosao', 'destrói', 0.0, -26, dur=2.0, fade_out=0.6); tryS(GL + 'crt-tv-turn-off', 'explosao', 'cidade', -0.2, -22)
tryS(I + 'wood-knock-hit', 'oculos', 'leiloa', 0.0, -16); tryS(L + 'theatre-applause-300-people', 'oculos', 'famosos', 0.0, -30, dur=1.4, fade_out=0.4); tryS(NA + 'success-chime', 'oculos', 'Cruz', 0.0, -22)
for k in range(6): tryS(MC + 'cash-register-scan-beep', 'ofertas', 'ofertas', k * 0.28, -24 - k * 0.5)
tryS(MC + 'cash-register-beep', 'ofertas', '100', 0.0, -18); tryS(L + 'big-crowd-applause', 'ofertas', 'dólares', 0.0, -26, dur=1.2, fade_out=0.3)
tryS(C + 'fail-buzzer-toy', 'doa', 'cai', 0.0, -20); tryS(MC + 'coins-falling', 'doa', 'doa', 0.0, -18, dur=1.4, fade_out=0.3); tryS(NA + 'success-confirmation', 'doa', 'bolso', 0.0, -20)
# 28–33 — the split, the opinion, the contracts, the noise, the jewellery, Paris
tryS(HH + 'bone-crack', 'separa', 'separa', 0.0, -20); tryS(H + 'nose-sigh', 'separa', 'chef', 0.1, -26)
tryS(T + 'slow-keyboard-typing', 'opiniao', 'opinião', -0.2, -24, dur=1.2); for_pings = [tryS(NA + 'notification-ping-%d' % (1 + k % 3), 'opiniao', 'redes', k * 0.2, -24 - k) for k in range(6)]
tryS(T + 'paper-tear', 'contratos', 'rompem', 0.0, -16); tryS(T + 'paper-tear', 'contratos', 'contrato', 0.05, -18)
tryS(L + 'busy-room-walla', 'falam', 'De', 0.0, -24, dur=2.4, fade_out=0.4); tryS(NA + 'message-received-tone', 'falam', 'fala', 0.0, -22)
tryS(NA + 'wind-chime-sparkle', 'joias', 'joias', 0.0, -20, dur=1.2); tryS(MC + 'coins-jingle', 'joias', 'Lança', 0.0, -24)
tryS(CS + 'paparazzi-camera-flashes', 'paris', 'desfila', 0.0, -20, dur=2.0, fade_out=0.4); tryS(L + 'outdoor-show-applause', 'paris', 'Paris', 0.0, -24, dur=1.6, fade_out=0.4)
# the girl — a soft wind, the clock of «3 meses», the ghost of the videos; the end: chime and applause
tryS(NW + 'strong-wind', 'menina', 'menina', 0.0, -32, dur=2.0, fade_out=0.5); tryS(HH + 'clock-ticking-tension', 'menina', '3', 0.0, -24, dur=1.4, fade_out=0.3); tryS(HH + 'ghost-flute-howl', 'menina', 'perseguem', 0.0, -28, dur=1.4, fade_out=0.4)
tryS(NA + 'magic-chime-sparkle', 'fim', 'Hoje', 0.0, -22, dur=1.0); tryS(L + 'theatre-applause-300-people', 'fim', 'nome', 0.2, -28, dur=2.0, fade_out=0.8)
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
