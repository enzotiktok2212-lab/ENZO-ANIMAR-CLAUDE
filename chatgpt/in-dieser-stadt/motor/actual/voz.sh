#!/bin/bash
# De la voz de ElevenLabs a los tiempos de cada palabra: ./voz.sh audio/voz-original.mp3 [idioma, por defecto de]
# transcribe → recorta silencios (margen 55 ms) → alinea skript.txt → words.json, huelle.json (labios), tiempos.txt y la duración en pieza.json
cd "$(dirname "$0")"; set -e; V=$1; [ -f "$V" ] || { echo "uso: ./voz.sh audio/voz-original.mp3"; exit 1; }
[ -n "$SOLO_CORTE" ] || { python3 -c "import faster_whisper" 2>/dev/null && python3 transcribir.py "$V" audio/raw_words.json --lang ${2:-de}; } || python3 tiempos_sin_whisper.py "$V" skript.txt audio/raw_words.json
python3 prep_audio.py "$V" audio/raw_words.json skript.txt audio .055; python3 huelle.py
python3 - <<'P'
import json, subprocess
d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'audio/voz-sin-silencios.wav'], capture_output=True, text=True).stdout)
p = json.load(open('pieza.json')); p['dur'] = round(int((d + .17) * 30 + .999) / 30, 3); json.dump(p, open('pieza.json', 'w'), ensure_ascii=False)
W = json.load(open('audio/words.json')); L = []
for n in sorted({w[3] for w in W}): q = [w for w in W if w[3] == n]; L.append(f"{q[0][0]:7.2f}–{q[-1][1]:7.2f}  {' '.join(w[2] for w in q)}")
open('tiempos.txt', 'w').write('\n'.join(L) + '\n'); print('voz', round(d, 2), 's → vídeo', p['dur'], 's,', len(W), 'palabras,', round(len(W) / d * 60), 'por minuto')
P
