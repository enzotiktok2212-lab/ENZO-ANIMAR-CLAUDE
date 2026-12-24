#!/bin/bash
# sonido completo: señales → efectos + tensión + música → campanitas → cierre suave (renders/mezcla-final.wav)
cd "$(dirname "$0")"; mkdir -p renders; [ "$1" = nocues ] || node cues.mjs
python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav && python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-m.wav && ffmpeg -v error -y -i renders/mezcla-m.wav -af "afade=t=out:st=136.1:d=0.57" renders/mezcla-final.wav
