# python3 musica.py → renders/musica-domaene.wav : música de siempre hasta «Na gut.» y, desde ahí, la de `schach` (MONTAGEM SETHRON, velocidad original).
# La bajada de la canción (20,93 s) cae en el «Domain Expansion!» de Rico (83,08 s). Cada tramo se iguala a −20 LUFS antes de unirlos.
import subprocess, re, numpy as np, wave
SR, DUR, HIT, DROP, INI = 44100, 109.73, 83.08, 20.93, 81.06
def lee(f, s, d): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(s), '-t', str(d), '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).copy()
def lufs(a): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=a.tobytes(), capture_output=True).stderr.decode())[-1])
A = lee('audio/musica-fondo.wav', 0, INI + .5); B = lee('audio/musica-sethron.mp3', DROP - (HIT - INI), DUR - INI)
for x in (A, B): x *= 10 ** ((-20 - lufs(x)) / 20)
n = int(.5 * SR); A[-n:] *= np.linspace(1, 0, n)[:, None]; m = int(.25 * SR); B[:m] *= np.linspace(0, 1, m)[:, None]
out = np.zeros((int(DUR * SR), 2), np.float32); out[:len(A)] += A; k = int(INI * SR); q = min(len(B), len(out) - k); out[k:k + q] += B[:q]
f = int(.6 * SR); out[-f:] *= np.linspace(1, 0, f)[:, None]; print('pico', abs(out).max())
w = wave.open('renders/musica-domaene.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
