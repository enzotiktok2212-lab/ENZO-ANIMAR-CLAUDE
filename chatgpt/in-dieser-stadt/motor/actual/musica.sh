#!/bin/bash
# Pone una canción de recursos/musica como fondo de la pieza: ./musica.sh canal|numbers|numbers-rapida|sethron|achou|/ruta/a/otra.mp3 [segundo de inicio] · ./musica.sh lista
cd "$(dirname "$0")"; . ./pieza.sh; D=recursos/musica; [ "${1:-lista}" = lista ] && { ls $D | sed 's/\.ogg$//'; exit 0; }
F=$1; [ -f "$F" ] || F=$D/$1.ogg; [ -f "$F" ] || { echo "no existe «$1». Hay: $(ls $D | sed 's/\.ogg$//' | tr '\n' ' ')"; exit 1; }
python3 - "$F" "${2:-0}" "$DUR" <<'P'
import subprocess, sys, math
f, a, d = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); L = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout) - a
if L <= 5: sys.exit('ese inicio deja menos de 5 s de canción')
n = 1 if L >= d else math.ceil((d - L) / (L - 2)) + 1; I = sum((['-ss', str(a), '-i', f] for _ in range(n)), []); g = '[0:a]anull[x0]'
for i in range(1, n): g += f';[x{i-1}][{i}:a]acrossfade=d=2[x{i}]'
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', *I, '-filter_complex', g + f';[x{n-1}]atrim=0:{d}[o]', '-map', '[o]', '-ar', '44100', '-ac', '2', '-b:a', '192k', 'audio/musica-fondo.mp3'], check=True); print(f'audio/musica-fondo.mp3: {f} desde {a:.0f} s, {n} vuelta(s), {d:.1f} s')
P
