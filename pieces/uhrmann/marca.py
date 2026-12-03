# uhrmann: SOLO la campanita en 0 ms (sin el sonido de inicio de ebbe); luego campanita al empezar frase cada ≤10 s.
# python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-marca.wav
import sys, subprocess
mix, snd, out = sys.argv[1:4]
T = [0.0, 6.17, 15.12, 24.18, 32.75, 41.68, 49.95, 58.5, 67.95, 77.59, 87.53, 96.47, 105.5, 114.44, 122.92, 132.07, 141.59, 151.54, 159.55, 168.6, 177.42]
gaps = [b - a for a, b in zip(T, T[1:])]; assert max(gaps) <= 11, gaps
f = ';'.join(f'[1:a]adelay={int(t*1000)}|{int(t*1000)},volume=-4.5dB[m{i}]' for i, t in enumerate(T))
f += ';' + ''.join(f'[m{i}]' for i in range(len(T))) + f'amix=inputs={len(T)}:normalize=0[mk];[0:a][mk]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.8,volume=-1.4dB[o]'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mix, '-i', snd, '-filter_complex', f, '-map', '[o]', '-ar', '44100', out], check=True)
print(len(T), 'campanitas (la primera en 0 ms):', T, '; hueco máximo', round(max(gaps), 2))
