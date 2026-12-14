# Pista de palmadas del usuario (audio/klatsch-sonido.mp3) AL MISMO NIVEL QUE LA VOZ (−16 LUFS en los tramos activos):
# suena desde el primer «KLATSCH» hasta el último de cada ráfaga, y mientras la casa tiembla («Dann ging es wieder los. Schneller!»).
# uso: python3 klatsch_pista.py mezcla.wav salida.wav
import json, sys, subprocess, numpy as np
mix, out = sys.argv[1:3]; SR = 44100
W = json.load(open('audio/words.json')); ks = [w for w in W if 'KLATSCH' in w[2]]
B = []
for w in ks:
    if B and w[0] - B[-1][1] < .9: B[-1][1] = w[1]
    else: B.append([w[0], w[1]])
B = [[a - .03, b + .12] for a, b in B]
sw = [w for w in W if w[2].startswith('Dann') and w[0] > 54]; sc = [w for w in W if w[2].startswith('Schneller')]
B.append([sw[0][0], min(sc[0][1] + .3, [w for w in W if w[0] > sc[0][0]][0][0] - .05)])   # la casa tiembla
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mix], capture_output=True, text=True).stdout)
k = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/klatsch-sonido.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
k = k[int(.18 * SR):]   # quita el silencio del principio
tr = np.zeros(int(dur * SR) + SR, np.float32)
for i, (a, b) in enumerate(B):
    n = int((b - a) * SR); seg = np.tile(k, n // len(k) + 1)[:n].copy()
    f = int(.02 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-int(.06 * SR):] *= np.linspace(1, 0, int(.06 * SR))
    if i == len(B) - 1:   # «Schneller!»: el último tramo acelera (se repite más rápido)
        seg = np.interp(np.arange(n) * np.linspace(1, 1.5, n), np.arange(len(seg)), seg).astype(np.float32) if False else seg
    s0 = int(a * SR); tr[s0:s0 + n] += seg
tr = tr[:int(dur * SR)]
open('/tmp/_kl.raw', 'wb').write(tr.astype('<f4').tobytes())
act = np.concatenate([tr[int(a * SR):int(b * SR)] for a, b in B])
open('/tmp/_kla.raw', 'wb').write(act.astype('<f4').tobytes())
lu = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/_kla.raw', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float([l for l in lu.split('\n') if l.strip().startswith('I:')][-1].split()[1]); g = -16 - I
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mix, '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '/tmp/_kl.raw', '-filter_complex',
  f'[1:a]volume={g:.2f}dB,aformat=channel_layouts=stereo[k];[0:a][k]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.85[o]', '-map', '[o]', '-ar', str(SR), out], check=True)
print('tramos', [[round(a, 2), round(b, 2)] for a, b in B], 'ganancia', round(g, 1), 'dB')
