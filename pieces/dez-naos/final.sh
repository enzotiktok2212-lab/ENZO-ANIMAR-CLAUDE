#!/bin/bash
# Espera a los fotogramas de aquí y a los trozos de las hijas, para el render local sobrante, codifica, mezcla el sonido y monta renders/dez-naos.mp4
cd "$(dirname "$0")"; T=5598; LOCAL="0 790 1355 2065 2710 3480 4065 4795"
falta() { local n=0 a=($LOCAL) i f; for ((i = 0; i < ${#a[@]}; i += 2)); do for f in $(seq ${a[i]} $((a[i + 1] - 1))); do [ -s renders/frames/f$(printf %05d $f).jpg ] || n=$((n + 1)); done; done; echo $n; }
for m in $(seq 1 300); do n=$(falta); [ $n -eq 0 ] && break; sleep 10; done; [ $(falta) -eq 0 ] || { echo "ERROR: faltan $(falta) locales"; exit 1; }
[ -n "$RPID" ] && { pkill -P $RPID 2>/dev/null; kill $RPID 2>/dev/null; pkill -f "render2.mjs http://pieza/index.html renders/frames"; }; echo "$(date +%T) locales listos"
a=($LOCAL); for ((i = 0; i < ${#a[@]}; i += 2)); do ./trozos.sh ${a[i]} ${a[i + 1]} renders/partes || exit 1; done; echo "$(date +%T) codificados"
./ton.sh > renders/ton.log 2>&1 || { echo "ERROR de sonido"; tail -3 renders/ton.log; exit 1; }; echo "$(date +%T) sonido listo"
for m in $(seq 1 300); do grep -q COMPLETO renders/recoger.log && break; sleep 10; done; grep -q COMPLETO renders/recoger.log || { echo "ERROR: faltan trozos de las hijas"; exit 1; }
python3 - $T <<'P' || exit 1
import glob, subprocess, sys
T = int(sys.argv[1]); L = sorted(glob.glob('renders/partes/p*.mp4')); q = 0
for f in L:
    s = int(f[-9:-4]); n = int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip().strip(','))
    if s != q: print('ERROR hueco o solape en', q, f); sys.exit(1)
    q = s + n
print(len(L), 'trozos,', q, 'fotogramas'); open('renders/lista.txt', 'w').write('\n'.join(L) + '\n'); sys.exit(q != T)
P
while read -r p; do ffmpeg -nostdin -loglevel error -i "$p" -f rawvideo -pix_fmt yuv420p - || exit 1; done < renders/lista.txt | ffmpeg -loglevel error -y -f rawvideo -pix_fmt yuv420p -s 1080x1920 -framerate 30 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -i - -i renders/mezcla-final.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 19 -maxrate 12M -bufsize 24M -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart renders/dez-naos.mp4 && echo "$(date +%T) VÍDEO LISTO" && ls -la renders/dez-naos.mp4
