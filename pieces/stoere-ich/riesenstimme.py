# la voz de los gigantes: la frase original, con cuerpo grave y una sala enorme detrás. audio/voz-nivelada.wav → audio/voz-riese.wav
import numpy as np, subprocess, wave
from sfx import SR, _rev, hp, at
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/voz-nivelada.wav', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
v = np.frombuffer(raw, '<f4').astype(float); o = np.concatenate([v, np.zeros(SR)]); L = np.zeros((2, len(o)))
def riese(a, b, k=.8, g=.62, eco=.5, d=2.2):
    i, j = int((a - .02) * SR), int((b + .05) * SR); x = o[i:j].copy(); n = int(.012 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); p = np.abs(x).max(); m = np.zeros(int(len(x) / k) + 400); n_ = int(len(x) / k); at(m, np.interp(np.arange(n_) * k, np.arange(len(x)), x), 0); at(m, x * .8, .0)
    z = _rev(hp(m, 60), d, eco, 3, 90, 3600); z = z / (np.abs(z).max() + 1e-9) * p * g; at(L[0], z, a - .012); at(L[1], z, a - .002)
for a, b, k in [(4.22, 4.46, .82), (16.09, 16.63, .84), (49.22, 49.36, .82), (78.89, 79.28, .84), (99.0, 99.3, .82), (99.57, 99.75, .88), (100.0, 100.25, .78), (105.82, 106.32, .84), (113.74, 114.32, .84), (127.14, 127.52, .76), (127.66, 128.18, .76), (128.42, 128.72, .76)]: riese(a, b, k)
out = np.stack([o + L[0], o + L[1]])[:, :len(v)]; m = np.abs(out).max(); out = out / max(1, m / .98)
w = wave.open('audio/voz-riese.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out.T * 32767).astype('<i2').tobytes()); w.close(); print('voz de gigante lista; pico', round(m, 2))
