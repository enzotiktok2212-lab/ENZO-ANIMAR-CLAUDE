# lila: campanita en 0 ms y al empezar frase cada ≤10 s.
# python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-marca.wav
import sys, subprocess
mix, snd, out = sys.argv[1:4]
T = [0.0, 8.96, 15.23, 23.11, 29.8, 38.41, 46.66, 56.02, 62.99, 69.78, 78.82, 88.24, 96.66, 105.57, 113.32, 121.31, 124.87, 134.71, 142.21, 151.12, 159.66, 166.35, 173.83, 181.96, 190.01, 198.16, 208.01, 217.9]
gaps = [b - a for a, b in zip(T, T[1:])]; assert max(gaps) <= 11, gaps
f = ';'.join(f'[1:a]adelay={int(t*1000)}|{int(t*1000)},volume=-4.5dB[m{i}]' for i, t in enumerate(T))
f += ';' + ''.join(f'[m{i}]' for i in range(len(T))) + f'amix=inputs={len(T)}:normalize=0[mk];[0:a][mk]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.8,volume=-1.4dB[o]'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mix, '-i', snd, '-filter_complex', f, '-map', '[o]', '-ar', '44100', out], check=True)
print(len(T), 'campanitas (la primera en 0 ms):', T, '; hueco máximo', round(max(gaps), 2))
