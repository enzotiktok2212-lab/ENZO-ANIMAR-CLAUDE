# himmel: SOLO la campanita en 0 ms (sin el sonido de inicio de ebbe); luego campanita al empezar frase cada ≤10 s.
# python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-marca.wav
import sys, subprocess
mix, snd, out = sys.argv[1:4]
T = [0.0, 9.33, 13.05, 22.19, 31.67, 38.63, 42.02, 50.49, 60.41, 67.92, 76.75, 86.02, 93.83, 100.58, 110.44, 119.55, 127.24, 137.18, 144.59, 154.0, 162.82, 171.05, 179.62, 188.64, 198.1, 206.61]
gaps = [b - a for a, b in zip(T, T[1:])]; assert max(gaps) <= 11, gaps
f = ';'.join(f'[1:a]adelay={int(t*1000)}|{int(t*1000)},volume=-4.5dB[m{i}]' for i, t in enumerate(T))
f += ';' + ''.join(f'[m{i}]' for i in range(len(T))) + f'amix=inputs={len(T)}:normalize=0[mk];[0:a][mk]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.8,volume=-1.4dB[o]'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mix, '-i', snd, '-filter_complex', f, '-map', '[o]', '-ar', '44100', out], check=True)
print(len(T), 'campanitas (la primera en 0 ms):', T, '; hueco máximo', round(max(gaps), 2))
