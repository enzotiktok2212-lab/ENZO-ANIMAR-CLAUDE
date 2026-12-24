#!/bin/bash
# sonido completo: señales → voz del gigante → efectos + tensión + ambiente + música → campanitas → cierre suave (renders/mezcla-final.wav)
cd "$(dirname "$0")"; mkdir -p renders; [ "$1" = nocues ] || node cues.mjs
export PYTHONPATH=${PYTHONPATH:-/tmp/claude-0/s/578169454338/scratchpad/py}
python3 riesenstimme.py && python3 sfx.py audio/cues.json audio/voz-riese.wav audio/musica-fondo.mp3 renders/mezcla.wav && python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-m.wav && ffmpeg -v error -y -i renders/mezcla-m.wav -af "afade=t=out:st=99.9:d=1.0" renders/mezcla-final.wav
