#!/usr/bin/env bash
# Final audio: the voice on top, the music stem clearly audible (lightly ducked under the voice), the sfx stem loud.
#   usage: tools/mix.sh [music_dB] [sfx_dB]   (run from the piece dir, after export.mjs wrote renders/stem-*.wav)
set -e
M=${1:--7}; S=${2:--6}
cd "$(dirname "$0")/.."
ffmpeg -y -hide_banner -loglevel error -i voice/voice.wav -i renders/stem-music.wav -i renders/stem-sfx.wav -filter_complex "\
[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,asplit=2[v][k];\
[1:a]aresample=48000,volume=${M}dB[m0];[m0][k]sidechaincompress=threshold=0.03:ratio=2.5:attack=20:release=300[m];\
[2:a]aresample=48000,volume=${S}dB[s];\
[v][m][s]amix=inputs=3:normalize=0:duration=longest,atrim=0:112.0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 renders/mix.wav
echo "wrote renders/mix.wav (music ${M} dB, sfx ${S} dB)"
