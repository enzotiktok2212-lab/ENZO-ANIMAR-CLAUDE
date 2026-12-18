# Was dein Nachname bedeutet — Teil 1 — estado (para retomar)

Versión alemana de `pieces/sobrenomes` (rama `claude/modest-heisenberg-mqn8e0`): mismo motor, mismo reparto chibi alto,
mismos carteles de madera colgados. El pueblo portugués pasa a ser alemán (casas Fachwerk, abetos, iglesia con torre).
Guion: `episodios/nachnamen/teil-1/roteiro-elevenlabs.txt`. Corte cada ~1,2 s (pedido del usuario), cámara siempre en movimiento.

## Hecho (2026-12-18)
- Voz ElevenLabs del usuario («Tristan») → `voice/narracao-original.mp3` → `voice/voice.wav` (pausas recortadas, tempo 1,10; 76,8 s).
- Palabras alineadas con sherpa-onnx parakeet v3 (modelo en `voice/asr/`, no versionado; se baja de las releases de k2-fsa/sherpa-onnx).
- 39 acciones ancladas a palabras (`src/timeline.js`), 79 planos. Escenas nuevas en `src/scenes.js`, props alemanes en `src/props-nachnamen.js`
  (molino, harina, zorro, gallo, cuervo, órgano de Bach, Schützenfest, Fachwerk que se levanta, telar, dique del Norte con faro).
- Sonidos reales en `tools/sfx.py` (biblioteca CC0 free-sfx-download).
- Render final: `was-dein-nachname-bedeutet.mp4` (77,4 s, 1080x1920, -14 LUFS), portadas `capa-vertical.jpg` y `capa-3x4.jpg`, `descricao.md` (en alemán).

## Rehacer el render (desde la raíz)
node plugins/animate/skills/animate/tools/build.mjs pieces/nachnamen-teil-1
node plugins/animate/skills/animate/tools/export.mjs pieces/nachnamen-teil-1 --no-captions --workers 4
luego en pieces/nachnamen-teil-1: node tools/dump_cuts.mjs && SFX_LIB=<free-sfx-download>/sounds python3 tools/sfx.py
(export sobrescribe renders/stem-sfx.wav), python3 tools/mix_dynamic.py, y
ffmpeg -i renders/final.mp4 -i renders/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest renders/was-dein-nachname-bedeutet.mp4
