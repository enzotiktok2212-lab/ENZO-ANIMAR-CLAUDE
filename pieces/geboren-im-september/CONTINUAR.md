# Geboren im September — estado (para retomar)

Versión alemana de «Nascer em setembro», rehecha (v2) con el motor de Fevereiro/Áries (2.5D, cortes ~1,25 s, transición
+ sonido real en cada corte, cámara auto-encuadrada, subtítulos karaoke). Guion: `episodios/geboren-im/september/`.

## Hecho (2026-12-13)
- Voz ElevenLabs del usuario → `voice/voice.wav` (pausas recortadas, tempo 1,10; 114,8 s); palabras con faster-whisper
  (`HF_HUB_DISABLE_XET=1 WHISPER=small python3 tools/words.py align voice/voice.wav`).
- 45 escenas (`src/scenes.js`), protagonista Jonas y props/escenarios nuevos (`src/props-september.js`): Freibad, jardín,
  súper con Lebkuchen, Wiesn, piso, Navidad. Fondos distintos por escena.
- Efectos reales (`tools/sfx.py`, 256 sonidos), música 126 BPM, mezcla `tools/mix_dynamic.py` (-14 LUFS).
- Render: `renders/geboren-im-september.mp4` (no versionado). Portada `capa-vertical.jpg`, `capa-3x4.jpg`, `descricao.md`.

## Rehacer el render
node tools/dump_cuts.mjs && python3 tools/sfx.py
(desde la raíz) node plugins/animate/skills/animate/tools/export.mjs pieces/geboren-im-september --workers 6 --no-captions
python3 tools/mix_dynamic.py && ffmpeg -i renders/final.mp4 -i renders/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest renders/geboren-im-september.mp4
