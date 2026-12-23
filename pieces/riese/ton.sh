#!/bin/bash
# sonido completo: señales → efectos + tensión + música → silbidos → campanitas (renders/mezcla-final.wav)
cd "$(dirname "$0")"; mkdir -p renders; [ "$1" = nocues ] || node cues.mjs
[ -f audio/musica-pf.wav ] || ffmpeg -v error -y -i audio/musica-fondo.wav -t 105.3 -af "volume='if(between(t,96.7,97.68),max(0,1-(t-96.7)/0.15),if(between(t,97.68,98.2),(t-97.68)/0.52,if(gt(t,104.95),max(0,1-(t-104.95)/0.15),1)))':eval=frame" audio/musica-pf.wav
python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-pf.wav renders/mezcla.wav && python3 pfeif.py renders/mezcla.wav renders/mezcla-pf.wav && python3 marca.py renders/mezcla-pf.wav audio/campanita-recortada.wav renders/mezcla-final.wav
