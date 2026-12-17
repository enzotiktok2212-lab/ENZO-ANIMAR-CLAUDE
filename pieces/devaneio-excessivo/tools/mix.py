# Mix: voice (front) + score (ducked under the voice) + SFX (CC0, free-sfx-download) → renders/audio.wav at −14 LUFS
# SFX_LIB = path to free-sfx-download/sounds
import numpy as np, soundfile as sf, json, os, pyloudnorm as pyln
from scipy.signal import resample_poly, butter, lfilter
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
LIB = os.environ.get('SFX_LIB', '/tmp/claude-0/s/444640924369/scratchpad/sfxlib/sounds')
SR = 44100; DUR = 88.6 + 0.4; N = int(SR * DUR)
def load(p):
    x, sr = sf.read(p, always_2d=True); x = x.mean(1)
    if sr != SR: x = resample_poly(x, SR, sr)
    return x
voice = load(os.path.join(root, 'voice', 'voice.wav')); voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
mus, _ = sf.read(os.path.join(root, 'voice', 'music.wav'), always_2d=True); mus = np.pad(mus, ((0, max(0, N - len(mus))), (0, 0)))[:N]
shots = json.load(open(os.path.join(root, 'voice', 'shots.json')))
sfx = np.zeros((N, 2)); used = []
def S(name, t, db=-14, pan=0.0, fade_in=0.0, length=None, fade_out=0.06, lp=None):
    p = os.path.join(LIB, name + '.wav')
    if not os.path.exists(p): print('missing', name); return
    x = load(p)
    if length: x = x[: int(length * SR)]
    if lp: b, a = butter(2, lp / (SR / 2)); x = lfilter(b, a, x)
    if fade_in: k = int(fade_in * SR); x[:k] *= np.linspace(0, 1, k)
    k = min(len(x), int(fade_out * SR)); x[-k:] *= np.linspace(1, 0, k)
    i = int(max(0, t) * SR); j = min(N, i + len(x)); g = 10 ** (db / 20)
    sfx[i:j, 0] += x[: j - i] * g * np.sqrt(0.5 * (1 - pan)); sfx[i:j, 1] += x[: j - i] * g * np.sqrt(0.5 * (1 + pan)); used.append(name)
W = 'whooshes-transitions/'; NA = 'notifications-alerts/'; UI = 'ui-clicks/'; NW = 'nature-weather/'; RS = 'risers-sweeps/'; PO = 'pops/'
# transitions: one sound per cut, by type (soft, never stacked)
tr_snd = {'fade': (W + 'soft-sheet-whoosh', -22), 'zoom': (W + 'air-whoosh', -20), 'whip': (W + 'quick-swipe-transition', -17), 'glow': (NA + 'wind-chime-sparkle', -21), 'dip': (W + 'slow-motion-whoosh', -22), 'cut': (W + 'air-swipe-whoosh', -27)}
alt = [W + 'soft-sheet-whoosh', W + 'bamboo-swoosh-light', W + 'rope-whoosh-short']
for i, s in enumerate(shots):
    if i == 0: continue
    n, db = tr_snd.get(s['tr'], tr_snd['fade'])
    if s['tr'] == 'fade': n = alt[i % 3]
    S(n, s['t'] - 0.08, db, pan=(-0.3 if i % 2 else 0.3), length=0.9)
S(W + 'mega-swoosh', 0.0, -15, length=1.2)                         # opening swoosh, clearly audible
S(NA + 'magic-chime-sparkle', 1.55, -22)                           # glow rising from the headphones
S(UI + 'ui-open', 3.72, -18); S(UI + 'light-switch-click', 5.38, -16)
S(NA + 'magic-chime-sparkle', 5.7, -21); S(RS + 'phaser-rise', 8.3, -24, length=1.4, fade_in=0.4)
S(W + 'mega-swoosh', 9.66, -17, length=1.1); S(NA + 'success-chime', 9.78, -19)     # title
S('typing-paper/fast-keyboard-typing', 11.75, -22, length=1.15)
S(PO + 'pluck-pop', 14.06, -16); S(PO + 'drop-pop', 14.5, -18); S(PO + 'mouth-pop', 15.4, -16)
S('human-reactions/tired-sigh', 17.75, -18); S('impacts-hits/' + 'soft-thud' if os.path.exists(os.path.join(LIB, 'impacts-hits/soft-thud.wav')) else 'doors-household/wooden-drawer-close', 18.15, -20)
S(UI + 'ui-switch-on', 19.1, -19); S(NA + 'wind-chime-sparkle', 19.4, -22)
S(RS + 'power-up-sweep', 20.05, -22, length=1.3, fade_in=0.2); S('doors-household/door-open', 20.5, -18); S(NA + 'magic-chime-sparkle', 21.45, -20)
S(NA + 'notification-ping-1', 25.74, -13); S(NA + 'notification-ping-2', 26.96, -13); S(NA + 'message-received-tone', 27.9, -13); S('money-coins/cash-register-beep', 28.1, -22)
S('doors-household/wooden-drawer-close', 28.95, -24); S(RS + 'downer-sweep', 29.5, -22)
S(W + 'slow-motion-whoosh', 31.9, -22); S(NA + 'magic-chime-sparkle', 34.45, -21)
S('vehicles-horns/bus-horn-honks', 36.3, -30, length=1.0); S(W + 'fast-car-pass-by', 38.5, -20); S(NA + 'wind-chime-sparkle', 40.8, -21); S(NA + 'magic-chime-sparkle', 42.2, -21)
for k in range(9): S(UI + 'ui-scroll-tick', 46.62 + k * 0.11, -20)
S(NW + 'rain-on-puddles', 47.6, -24, length=8.1, fade_in=0.3, fade_out=0.6)
for q in (49.12, 49.84, 50.54): S(UI + 'button-click', q, -14)
S(UI + 'button-click', 51.9, -15); S(NA + 'magic-chime-sparkle', 52.1, -19)
S(W + 'mega-swoosh-reverse', 53.5, -18, length=0.9); S(NA + 'success-chime', 54.8, -19)
S(NW + 'strong-wind', 55.6, -32, length=4.0, fade_in=0.5, fade_out=0.8); S(UI + 'ui-open', 57.72, -19); S(NA + 'message-received-tone', 58.32, -17); S(UI + 'ui-back', 59.15, -22)
S(NA + 'magic-chime-sparkle', 60.15, -20); S(NA + 'wind-chime-sparkle', 61.55, -22)
S(RS + 'shepard-tone-riser', 64.2, -30, length=8.0, fade_in=1.0, fade_out=0.3)
S('laughs-applause/restaurant-chatter', 67.95, -27, length=4.4, fade_in=0.2, fade_out=0.4); S('doors-household/glass-clink-cheers', 68.4, -17)
S(UI + 'ui-switch-on', 70.45, -19); S(W + 'quick-game-swish-2', 71.05, -18)
S(RS + 'downer-sweep', 72.36, -18); S(W + 'soft-sheet-whoosh', 72.85, -20)
S(RS + 'falling-shepard-tone', 74.3, -28, length=2.6, fade_out=0.5); S(NA + 'wind-chime-sparkle', 74.5, -24)
S('human-reactions/sniffing-nose', 76.4, -24); S(NW + 'night-crickets-ambience', 77.5, -28, length=1.6, fade_in=0.3, fade_out=0.4)
S(NA + 'magic-chime-sparkle', 82.45, -18); S(RS + 'power-up-sweep', 82.3, -24, length=1.6, fade_in=0.3); S(NA + 'wind-chime-sparkle', 84.2, -21); S(NA + 'success-chime', 87.35, -21)
# ducking: music lower while the voice speaks
env = np.abs(voice); k = int(0.25 * SR); env = np.convolve(env, np.ones(k) / k, 'same'); env = np.clip(env / (env.max() * 0.25), 0, 1)
duck = 1 - 0.38 * env
musg = 10 ** (-9 / 20)
mix = np.zeros((N, 2)); mix += voice[:, None] * 1.0; mix += mus * (duck[:, None] * musg); mix += sfx
meter = pyln.Meter(SR); lufs = meter.integrated_loudness(mix); mix = pyln.normalize.loudness(mix, lufs, -14.0)
a = np.abs(mix); mix = np.sign(mix) * np.where(a < 0.85, a, 0.85 + 0.13 * np.tanh((a - 0.85) / 0.13))
os.makedirs(os.path.join(root, 'renders'), exist_ok=True)
sf.write(os.path.join(root, 'renders', 'audio.wav'), mix, SR)
print('lufs in', round(lufs, 1), '→ -14; sfx', len(used))
