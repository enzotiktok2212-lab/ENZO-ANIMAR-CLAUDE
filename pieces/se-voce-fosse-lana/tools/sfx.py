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
DUR = 216.5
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
# HOOK — the polaroid drops, the red carpet, the paparazzi on «Lana», a boom on «Rhoades»
S_(WH + 'mega-swoosh', 0.02, -18, dur=0.6); S_(I + 'soft-thud-impact', 0.45, -16)
tryS(WH + 'quick-swipe-transition', 'hook', 'vida', -0.05, -20, peak_at=True); tryS(L + 'small-audience-applause', 'hook', 'fosse', 0.0, -30, dur=1.0, fade_out=0.3)
tryS(CS + 'paparazzi-camera-flashes', 'hook', 'Lana', 0.0, -20, dur=1.6, fade_out=0.3); tryS(BX + 'sub-boom-short', 'hook', 'Rhoades', -0.02, -16); tryS(NA + 'magic-chime-sparkle', 'hook', 'Rhoades', 0.1, -22, dur=0.9)
# CHILDHOOD — the baby, Chicago, the name, the single mother, the sister, invisible, gym, cheer
tryS(H + 'baby-crying', 'nasce', 'nasce', 0.0, -24, dur=1.6, fade_out=0.4)
for k in range(4): tryS(P + 'pluck-pop', 'nasce', 'mil', k * 0.18, -20)
tryS(P + 'drop-pop', 'chicago', 'Chicago', 0.0, -18); tryS(NA + 'notification-ping-2', 'chicago', 'Unidos', 0.0, -22)
tryS(NA + 'magic-chime-sparkle', 'amara', 'Amara', 0.0, -22, dur=1.0); tryS(L + 'baby-amused-giggle', 'amara', 'Maple', 0.0, -28, dur=1.0)
tryS(NW + 'strong-wind', 'mae', 'Sua', 0.0, -32, dur=2.0, fade_out=0.5); tryS(H + 'tired-sigh', 'mae', 'sozinha', 0.0, -24)
tryS(L + 'small-room-applause', 'irma', 'atenção', 0.0, -26, dur=1.4, fade_out=0.3); tryS(L + 'toddler-giggle', 'irma', 'irmã', 0.0, -26, dur=1.0)
tryS(WH + 'soft-sheet-whoosh', 'invisivel', 'invisível', -0.1, -20); tryS(C + 'crickets-awkward-silence', 'invisivel', 'invisível', 0.2, -26, dur=1.0, fade_out=0.3)
tryS(C + 'boing-jump-short', 'ginastica', 'ginástica', 0.0, -18); tryS(L + 'small-audience-applause', 'ginastica', 'ginástica', 0.7, -26, dur=1.0, fade_out=0.3)
tryS(SG + 'referee-whistle', 'torcida', 'líder', 0.0, -22); tryS(L + 'teens-cheering-yeah', 'torcida', 'torcida', 0.0, -24, dur=1.2, fade_out=0.3); tryS(SG + 'stadium-horn-triple', 'torcida', 'torcida', 0.3, -30, dur=1.0, fade_out=0.3)
# 16 — the gang, the cell, behind bars
tryS(NW + 'distant-thunder-rumble', 'gangue', 'Mas', 0.0, -24, dur=2.4, fade_out=0.5); tryS(HH + 'heartbeat-fast', 'gangue', 'gangue', 0.0, -22, dur=1.4, fade_out=0.3)
tryS(I + 'metal-gate-slam', 'presa', 'presa', -0.05, -14); tryS(HH + 'clock-ticking-tension', 'presa', 'ano', 0.0, -26, dur=1.4, fade_out=0.3)
tryS(BX + 'deep-bass-boom', 'grades', 'Dezesseis', 0.0, -18); tryS(HH + 'ghost-flute-howl', 'grades', 'grades', 0.0, -28, dur=1.4, fade_out=0.4)
# 18 — the diner, «more»; 19 — LA, the +18 door, the new name, fast, the studio, Johnny, Penthouse, the award
tryS(L + 'restaurant-chatter', 'garconete', 'Quando', 0.0, -30, dur=2.6, fade_out=0.4); tryS(DH + 'glass-clink-cheers', 'garconete', 'garçonete', 0.0, -22); tryS(MC + 'cash-register-beep', 'garconete', 'contas', 0.0, -20)
riser(W('mais', 'Muito'), 1.2, -22); tryS(GL + 'neon-buzz-hum', 'mais', 'mais', 0.0, -30, dur=1.4, fade_out=0.3)
tryS(WH + 'spaceship-pass-whoosh', 'losangeles', 'vai', 0.0, -20, dur=2.0, fade_out=0.5); tryS(NA + 'success-confirmation', 'losangeles', 'Angeles', 0.0, -20); tryS(NW + 'small-waves-on-beach', 'losangeles', 'Angeles', 0.2, -32, dur=1.4, fade_out=0.4)
tryS(HH + 'creaking-door-slow', 'industria', 'entra', -0.2, -20, dur=1.4, fade_out=0.3); tryS(NA + 'error-alert', 'industria', 'adulta', 0.0, -22)
tryS(T + 'paper-tear', 'novonome', 'Lana', -0.1, -20); tryS(NA + 'idea-ding', 'novonome', 'Rhoades', 0.0, -20)
tryS(HH + 'clock-ticking-tension', 'rapido', 'tudo', 0.0, -22, dur=1.4, fade_out=0.2); tryS(WH + 'fast-whoosh-sword', 'rapido', 'demais', -0.1, -18, peak_at=True)
tryS(CS + '8mm-movie-camera-rolling', 'estudio', 'grava', 0.0, -24, dur=2.4, fade_out=0.4); tryS(C + 'cartoon-woodblock-knock', 'estudio', 'mundo', 0.0, -18)
tryS(C + 'record-scratch-short', 'johnny', 'careca', 0.0, -20); tryS(NA + 'wind-chime-sparkle', 'johnny', 'careca', 0.2, -22, dur=0.8); tryS(L + 'teens-cheering-yeah', 'johnny', 'Johnny', 0.0, -24, dur=1.2, fade_out=0.3)
tryS(CS + 'paparazzi-camera-flashes', 'penthouse', 'Penthouse', 0.0, -20, dur=1.6, fade_out=0.4); tryS(CS + 'dslr-shutter-click', 'penthouse', 'mês', 0.0, -18)
tryS(RG + '8-bit-victory-fanfare', 'premio', 'prêmio', -0.1, -24, dur=1.2, fade_out=0.3); tryS(L + 'theatre-applause-300-people', 'premio', 'prêmio', 0.1, -26, dur=1.8, fade_out=0.5)
# 20 — backstage: the agent, the doctor, the pressure, the cracks, 8 months, 200 films, the exit, the cruel part
tryS(GL + 'crt-tv-turn-off', 'bastidores', 'câmeras', 0.0, -20); tryS(HH + 'heartbeat-slow', 'bastidores', 'história', 0.0, -22, dur=1.2, fade_out=0.3)
tryS(NA + 'counter-bell-ding', 'agente', 'agente', 0.0, -22); tryS(HH + 'creepy-whisper', 'agente', 'tudo', 0.0, -28, dur=1.0, fade_out=0.3)
tryS(NA + 'error-buzz', 'medico', 'médico', 0.0, -22); tryS(DH + 'door-slam-hard', 'medico', 'folgar', 0.0, -18)
for k in range(6): tryS(T + 'office-stapler', 'pesadas', 'empurra', k * 0.22, -22 - k * 0.5)
tryS(I + 'hammer-drop-concrete', 'pesadas', 'pesadas', 0.0, -18)
tryS(L + 'small-audience-applause', 'desmorona', 'sim', 0.0, -30, dur=0.8, fade_out=0.3); tryS(I + 'plate-smash-hit', 'desmorona', 'desmoronando', 0.0, -18); tryS(HH + 'heartbeat-slow', 'desmorona', 'desmoronando', 0.2, -24, dur=1.0, fade_out=0.3)
for k in range(8): tryS(T + 'book-page-flip', 'oitomeses', 'oito', k * 0.12, -24)
tryS(MC + '8-bit-coin-cluster', 'filmes', 'duzentos', 0.0, -20); tryS(T + 'slow-keyboard-typing', 'filmes', 'nome', 0.0, -26, dur=1.0)
tryS(DH + 'door-slam-hard', 'sai', 'vez', -0.05, -14); tryS(L + 'small-room-applause', 'sai', 'sai', 0.0, -30, dur=0.8, fade_out=0.3)
riser(W('cruel', 'cruel'), 1.2, -20); tryS(BX + 'thunder-crack-boom', 'cruel', 'cruel', 0.0, -14, dur=2.4, fade_out=0.8); tryS(NW + 'rolling-thunder', 'cruel', 'cruel', 0.3, -28, dur=1.6, fade_out=0.5)
# 22–23 — the most searched, ahead of Mia, again and again, how much? NOTHING, $12k, not a cent, no rights
tryS(T + 'slow-keyboard-typing', 'buscada', 'Dois', 0.0, -24, dur=1.2); tryS(RG + '8-bit-victory-fanfare', 'buscada', 'buscada', 0.0, -22, dur=1.2, fade_out=0.3)
tryS(L + 'big-crowd-applause', 'miak', 'frente', 0.0, -26, dur=1.4, fade_out=0.4); tryS(C + 'record-scratch-short', 'miak', 'Mia', 0.0, -18)
tryS(NA + 'success-chime', 'denovo', 'novo', 0.0, -20); tryS(NA + 'success-chime', 'denovo', 'novo', 0.0, -20, nth=1)
tryS(MC + 'cash-register-scan-beep', 'quanto', 'quanto', 0.0, -20); tryS(NA + 'question-prompt', 'quanto', 'isso', 0.0, -20)
tryS(C + 'wrong-answer-buzzer', 'nada', 'Nada', 0.0, -16, dur=0.8); tryS(C + 'crickets-awkward-silence', 'nada', 'Nada', 0.3, -22, dur=1.2, fade_out=0.3)
tryS(MC + 'coins-handful', 'dozemil', 'doze', 0.0, -18); tryS(MC + 'cash-register-beep', 'dozemil', 'dólares', 0.0, -20); tryS(C + 'fail-buzzer-toy', 'dozemil', 'dólares', 0.4, -26)
tryS(P + 'drop-pop', 'centavo', 'centavo', 0.0, -20); tryS(H + 'nose-sigh', 'centavo', 'nunca', 0.0, -26)
tryS(UI + 'ui-switch-on', 'direitos', 'apagar', -0.05, -18); tryS(NA + 'error-buzz', 'direitos', 'apagar', 0.1, -20); tryS(I + 'metal-gate-slam', 'direitos', 'seus', 0.0, -20)
# 23–24 — Logan, in love, the podcast, the breakup video, $14k, the scale
tryS(L + 'teens-cheering-yeah', 'logan', 'Logan', 0.0, -24, dur=1.0, fade_out=0.3); tryS(P + 'cork-pop-single', 'logan', 'amigo', 0.0, -20)
tryS(C + 'kiss-smooch', 'apaixonam', 'apaixonam', 0.0, -20); tryS(NA + 'magic-chime-sparkle', 'apaixonam', 'apaixonam', 0.1, -22, dur=1.0)
for k in range(5): tryS(NA + 'notification-ping-%d' % (1 + k % 3), 'apaixonam', 'milhões', k * 0.18, -24 - k)
tryS(GL + 'neon-buzz-hum', 'podcast', 'lança', 0.0, -30, dur=1.6, fade_out=0.4); tryS(NA + 'counter-bell-ding', 'podcast', 'podcast', 0.0, -20)
tryS(HH + 'bone-crack', 'termino', 'termina', 0.0, -18); tryS(UI + 'ui-switch-on', 'termino', 'vídeo', 0.0, -20)
tryS(MC + 'coins-falling', 'catorze', 'catorze', 0.0, -18, dur=1.4, fade_out=0.3); tryS(MC + 'cash-register-beep', 'catorze', 'dólares', 0.0, -20)
tryS(I + 'wood-knock-hit', 'balanca', 'Mais', 0.0, -16); tryS(C + 'wrong-answer-buzzer', 'balanca', 'inteira', 0.0, -24, dur=0.6)
# 25 — Milo, the father walks away, alone, like her mother, the scandal, NFTs, abandoned, accused, deleted
tryS(H + 'baby-crying', 'milo', 'filho', 0.0, -28, dur=1.0, fade_out=0.3); tryS(NA + 'magic-chime-sparkle', 'milo', 'Milo', 0.0, -22, dur=1.0)
tryS(SG + 'soccer-ball-kick', 'pai', 'basquete', 0.0, -20); tryS(HH + 'creaking-door-slow', 'pai', 'aparecer', 0.0, -26, dur=1.0, fade_out=0.3)
tryS(H + 'tired-sigh', 'sozinha', 'sozinha', 0.0, -24); tryS(NW + 'strong-wind', 'sozinha', 'cria', 0.0, -34, dur=1.6, fade_out=0.4)
tryS(NA + 'wind-chime-sparkle', 'igual', 'Igualzinho', 0.0, -22, dur=1.2); tryS(HH + 'heartbeat-slow', 'igual', 'mãe', 0.0, -24, dur=1.0, fade_out=0.3)
riser(W('escandalo', 'escândalo'), 1.0, -20); tryS(BX + 'deep-bass-boom', 'escandalo', 'escândalo', 0.0, -14); tryS(T + 'paper-crumple', 'escandalo', 'Um', 0.1, -24, dur=0.5)
tryS(MC + '8-bit-coin-cluster', 'nft', 'NFTs', 0.0, -20); tryS(MC + 'coins-falling', 'nft', 'milhão', 0.0, -18, dur=1.4, fade_out=0.3); tryS(RG + '8-bit-victory-fanfare', 'nft', 'dólares', 0.0, -26, dur=1.0, fade_out=0.3)
tryS(GL + 'digital-static-burst', 'abandonado', 'abandonado', 0.0, -18, dur=0.8); tryS(C + 'fail-buzzer-toy', 'abandonado', 'abandonado', 0.3, -22)
tryS(L + 'protest-crowd-shouting', 'compradores', 'compradores', 0.0, -22, dur=2.2, fade_out=0.5); tryS(I + 'deep-tom-drum-hit', 'compradores', 'acusam', 0.0, -18)
tryS(H + 'shh-short', 'twitter', 'nega', 0.0, -22); tryS(GL + 'crt-tv-turn-off', 'twitter', 'Twitter', 0.1, -18)
# 26–29 — «should be banned», «you of all people», celibacy, the tearful video, creative director
tryS(CS + 'paparazzi-shutters-short', 'proibida', 'faz', 0.0, -22, dur=0.6); tryS(I + 'big-gong-hit', 'proibida', 'proibida', 0.0, -18, dur=1.4, fade_out=0.5)
tryS(C + 'record-scratch', 'logovoce', 'Logo', -0.1, -18, dur=0.6); tryS(C + 'crickets-awkward-silence', 'logovoce', 'você', 0.2, -26, dur=0.8, fade_out=0.3)
tryS(NA + 'small-hand-bell', 'celibato', 'celibato', 0.0, -22); tryS(I + 'metal-gate-slam', 'celibato', 'celibato', 0.15, -24)
tryS(HH + 'heartbeat-slow', 'implora', 'implorando', 0.0, -22, dur=1.4, fade_out=0.3); tryS(MC + 'cash-register-scan-beep', 'implora', 'quatrocentos', 0.0, -22)
tryS(NA + 'success-confirmation', 'diretora', 'diretora', 0.0, -20); tryS(L + 'small-room-applause', 'diretora', 'OnlyFans', 0.0, -28, dur=1.0, fade_out=0.3)
# 30 — the strangest thing: the AI twin, her voice, 24/7, a million fans; the end
riser(W('estranha', 'estranha'), 1.4, -20); tryS(GL + 'digital-static-burst', 'estranha', 'estranha', 0.0, -18, dur=0.8)
tryS(WH + 'sci-fi-fly-by-whoosh', 'ia', 'cópia', 0.0, -20, peak_at=True); tryS(GL + 'neon-buzz-hum', 'ia', 'artificial', 0.0, -24, dur=1.6, fade_out=0.4)
tryS(NA + 'magic-chime-sparkle', 'virtual', 'virtual', 0.0, -20, dur=1.0); tryS(BX + 'sub-boom-short', 'virtual', 'dezenove', 0.0, -18)
for k in range(6): tryS(NA + 'message-received-tone' if k % 2 else NA + 'notification-ping-1', 'conversa', 'fãs', -0.6 + k * 0.32, -24)
tryS(HH + 'clock-ticking-tension', 'conversa', 'horas', 0.0, -26, dur=1.2, fade_out=0.3)
tryS(L + 'big-crowd-applause', 'milhao', 'poucos', 0.0, -26, dur=2.4, fade_out=0.6); tryS(MC + '8-bit-coin-cluster', 'milhao', 'milhão', 0.0, -20)
tryS(NW + 'strong-wind', 'menina', 'menina', 0.0, -32, dur=2.0, fade_out=0.5); tryS(HH + 'clock-ticking-tension', 'menina', 'oito', 0.0, -24, dur=1.4, fade_out=0.3); tryS(CS + 'paparazzi-shutters-short', 'menina', 'perseguem', 0.0, -24, dur=0.8)
tryS(HH + 'heartbeat-slow', 'fim', 'Hoje', 0.0, -24, dur=1.4, fade_out=0.3); tryS(GL + 'neon-buzz-hum', 'fim', 'continua', 0.0, -28, dur=1.6, fade_out=0.4); tryS(BX + 'sub-boom-short', 'fim', 'dezenove', 0.0, -16)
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
