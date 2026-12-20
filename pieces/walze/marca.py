# Campanita del usuario: en 0 ms y cada ~10 s al empezar una frase importante, ~3 dB por debajo de la voz.
# python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-final.wav
import sys, subprocess
mix, snd, out = sys.argv[1:4]
T = [0.0, 9.95, 19.34, 26.64, 35.15, 43.79, 53.78, 63.78, 73.75, 82.64, 90.52, 98.46, 105.77, 113.81, 122.77, 131.33, 139.12, 146.83, 155.97, 165.93, 174.99, 184.21, 193.34, 203.31, 212.61, 221.87, 231.58, 240.15, 249.51, 259.12, 268.81, 278.68, 287.9, 295.48, 304.03, 312.14, 321.14, 330.35, 339.66, 349.22, 358.15, 366.62, 376.23, 384.19, 392.53, 400.96, 410.39, 419.65, 429.55, 437.45, 447.34, 456.49, 466.14, 475.82]
gaps = [b - a for a, b in zip(T, T[1:])]; assert max(gaps) <= 11, gaps
f = ';'.join(f'[1:a]adelay={int(t*1000)}|{int(t*1000)},volume=-4.5dB[m{i}]' for i, t in enumerate(T))
f += ';' + ''.join(f'[m{i}]' for i in range(len(T))) + f'amix=inputs={len(T)}:normalize=0[mk];[0:a][mk]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.8,volume=-1.4dB[o]'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mix, '-i', snd, '-filter_complex', f, '-map', '[o]', '-ar', '44100', out], check=True)
print(len(T), 'campanitas:', T, '; hueco máximo', round(max(gaps), 2))
