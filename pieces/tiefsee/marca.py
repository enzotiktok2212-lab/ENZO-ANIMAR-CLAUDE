# Campanita del usuario: en 0 ms y cada ~10 s al empezar una frase importante, ~3 dB por debajo de la voz.
# python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-final.wav
import sys, subprocess
mix, snd, out = sys.argv[1:4]
T = [0.0, 8.17, 17.91, 21.96, 32.17, 40.96, 44.01, 51.64, 61.19, 69.76, 79.4, 83.93, 92.67, 100.28, 109.79, 118.7, 127.48, 135.16, 143.61, 152.46, 161.25, 165.13, 173.43, 183.22, 192.35, 201.57, 211.05, 220.87, 229.31, 238.05, 246.3, 255.05, 263.27, 272.33, 280.73, 289.12, 298.39, 307.69, 315.39, 325.05, 334.94, 344.06, 353.84, 362.31, 371.58, 381.39, 389.92, 393.65, 401.7, 411.54, 421.16, 429.53, 434.3]
gaps = [b - a for a, b in zip(T, T[1:])]; assert max(gaps) <= 11, gaps
f = ';'.join(f'[1:a]adelay={int(t*1000)}|{int(t*1000)},volume=-4.5dB[m{i}]' for i, t in enumerate(T))
f += ';' + ''.join(f'[m{i}]' for i in range(len(T))) + f'amix=inputs={len(T)}:normalize=0[mk];[0:a][mk]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.8,volume=-1.4dB[o]'
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', mix, '-i', snd, '-filter_complex', f, '-map', '[o]', '-ar', '44100', out], check=True)
print(len(T), 'campanitas:', T, '; hueco máximo', round(max(gaps), 2))
