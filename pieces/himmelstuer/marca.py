# Campanita del usuario: en el segundo 0 y cada ≤10 s, siempre al empezar una frase (elige sola los momentos con audio/words.json).
# python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-m.wav
import sys, json, subprocess; from pieza import DUR
mix, snd, out = sys.argv[1:4]
W = json.load(open('audio/words.json')); F = sorted({min(q[0] for q in W if q[3] == n) for n in {q[3] for q in W}}); F = [f for f in F if abs(f - 44.91) > .05]; P = [q[0] for q in W]; T = [0.0]
while T[-1] < DUR - 9.9: T.append(round(max([f for f in F if T[-1] + 4 < f <= T[-1] + 9.9] or [p for p in P if T[-1] + 4 < p <= T[-1] + 9.9] or [T[-1] + 9.9]), 2))   # inicio de frase; si no hay, de palabra
f = ';'.join(f'[1:a]adelay={int(t*1000)}|{int(t*1000)},volume=-4.5dB[m{i}]' for i, t in enumerate(T))
f += ';' + ''.join(f'[m{i}]' for i in range(len(T))) + f'amix=inputs={len(T)}:normalize=0[mk];[0:a][mk]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.8,volume=-2.4dB[o]'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mix, '-i', snd, '-filter_complex', f, '-map', '[o]', '-ar', '44100', out], check=True)
print(len(T), 'campanitas:', T)
