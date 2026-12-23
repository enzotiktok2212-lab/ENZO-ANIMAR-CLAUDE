#!/bin/bash
# sonido completo: señales → efectos + tensión + música → campanitas (renders/mezcla-final.wav)
cd "$(dirname "$0")"; mkdir -p renders; [ "$1" = nocues ] || node cues.mjs
python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav && python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-final.wav
