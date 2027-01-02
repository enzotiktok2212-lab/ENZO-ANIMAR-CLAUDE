# nivel_voz.py entrada.wav salida.wav: nivela la narración (sube los tramos que se hablan bajo, baja un poco los gritos). Sin salida, solo mide.
#   Cada palabra recibe la ganancia que la lleva al nivel objetivo, suavizada con sus vecinas para que conserve la entonación; después, un compresor suave.
import json, subprocess, sys, numpy as np
SR = 44100; x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float); W = json.load(open('audio/words.json'))
def k(y): F = np.fft.rfft(y); f = np.fft.rfftfreq(len(y), 1 / SR); return np.fft.irfft(F * (f > 150) * (f < 6000), len(y))
y = k(x)
def db(a, b):   # nivel del habla en [a, b]: media de los 60 ms más fuertes de cada tramo, sin contar silencios
    h = int(.02 * SR); s = y[int(a * SR):max(int(b * SR), int(a * SR) + h)]; e = np.array([np.mean(s[i:i + h] ** 2) for i in range(0, len(s) - h + 1, h)]); e = np.sort(e)[::-1]; return 10 * np.log10(np.mean(e[:max(2, len(e) * 6 // 10)]) + 1e-10)

def mide(z):
    global y; y = k(z); return np.array([db(w[0], w[1]) for w in W])
def informe(L, tit):
    M = np.median(L); P = [(np.mean(L[[i for i, w in enumerate(W) if w[3] == n]]) - M, n) for n in sorted({w[3] for w in W})]; print(f'{tit}: palabras entre {np.percentile(L, 5) - M:+.1f} y {np.percentile(L, 95) - M:+.1f} dB (desv. {L.std():.1f}); frase más baja {min(P)[0]:+.1f}, más alta {max(P)[0]:+.1f}')
    for m, n in sorted(P)[:6]: print(f'   {m:+5.1f}', ' '.join(w[2] for w in W if w[3] == n)[:70])
L = mide(x); informe(L, 'antes')
if len(sys.argv) > 2:
    z = x.copy(); C = np.array([(w[0] + w[1]) / 2 for w in W]); t = np.arange(len(x)) / SR
    for paso, (sig, fuerza) in enumerate([(.45, .92), (.16, .7)]):   # 1.º la frase, 2.º la palabra
        L = mide(z); Z = np.percentile(L, 60) if paso == 0 else Z
        E = np.array([np.average(L, weights=np.exp(-.5 * ((C - c) / sig) ** 2)) for c in C]); G = np.clip((Z - E) * fuerza, -9, 22 if paso == 0 else 9)
        X, Y = [], []
        for w, g in zip(W, G): X += [w[0] + .01, max(w[0] + .02, w[1] - .01)]; Y += [g, g]
        o = np.argsort(X, kind='stable'); g = np.interp(t, np.array(X)[o], np.array(Y)[o]); n = int(.05 * SR); h = np.hanning(n); g = np.convolve(np.pad(g, n // 2, 'edge'), h / h.sum(), 'same')[n // 2:n // 2 + len(g)]; z = z * 10 ** (g / 20)
    z *= .5 / np.percentile(np.abs(z), 99.5); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=6:release=120:makeup=1.6,alimiter=limit=0.89:attack=2:release=50:level=0', sys.argv[2]], input=z.astype(np.float32).tobytes(), check=True)
    v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[2], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).astype(float); print('desfase de duración', len(v) - len(x)); informe(mide(v), 'después')
