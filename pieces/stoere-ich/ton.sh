#!/bin/bash
# sonido completo: señales → efectos + tensión + ambiente + música → campanitas → cierre suave (renders/mezcla-final.wav)
cd "$(dirname "$0")"; . ./pieza.sh; mkdir -p renders; [ "$1" = nocues ] || node cues.mjs
python3 nivel_voz.py audio/voz-sin-silencios.wav audio/voz-nivelada.wav   # sube los tramos que se narran bajo
python3 riesenstimme.py && python3 sfx.py audio/cues.json audio/voz-riese.wav audio/musica-fondo.mp3 renders/mezcla.wav && python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-m.wav && ffmpeg -v error -y -i renders/mezcla-m.wav -af "afade=t=out:st=$(python3 -c "print($DUR-.65)"):d=0.65" renders/mezcla-final.wav
