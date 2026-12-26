# «Bruder.» y «HICKS!» los dice un gigante: copia grave y lenta con eco debajo de la voz original → audio/voz-riese.wav
import numpy as np, subprocess, wave
from sfx import SR, _rev, lp, hp, bp, norm, at, impact, sine, glide, T
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/voz-sin-silencios.wav', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
v = np.frombuffer(raw, '<f4').astype(float); o = np.concatenate([v, np.zeros(int(max(0, 101 * SR - len(v))))]); L = np.zeros((2, len(o)))
def seg(a, b, vor=.02, nach=.05): i, j = int((a - vor) * SR), int((b + nach) * SR); x = o[i:j].copy(); n = int(.012 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
def tief(x, k): n = int(len(x) / k); return np.interp(np.arange(n) * k, np.arange(len(x)), x)
def riese(a, b, k, g, eco=.55, d=2.4):
    x = seg(a, b); p = np.abs(x).max(); y = tief(x, k); y2 = tief(x, k * .75); m = np.zeros(max(len(y), len(y2)) + 400); at(m, y, 0); at(m, y2 * .55, .004); m = np.tanh(m / (np.abs(m).max() + 1e-9) * 1.7); z = _rev(hp(m, 55), d, eco, 3, 90, 3000); z = z / np.abs(z).max() * p * g
    at(L[0], z, a - .012); at(L[1], z, a - .004); return a, round(len(m) / SR, 2)
print(riese(93.84, 94.18, .66, .95), riese(99.45, 99.67, .58, 1.05, .6, 2.8))
out = np.stack([o + L[0], o + L[1]]); m = np.abs(out).max(); out = out / max(1, m / .98)
w = wave.open('audio/voz-riese.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out.T * 32767).astype('<i2').tobytes()); w.close(); print('ok', round(len(o) / SR, 2), 's; pico', round(m, 2))
