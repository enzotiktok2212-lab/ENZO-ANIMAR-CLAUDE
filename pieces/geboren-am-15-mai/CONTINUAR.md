# Geboren im März — estado (para retomar)

Motor de Januar/Februar (2.5D chibi, cortes ~1,25 s), con reparto y decorados PROPIOS (`src/props-maerz.js`, `src/scenes-maerz.js`):
Ida (trenzas castañas, diadema lila, verde primavera), mamá Nadia, papá Tom, la Hebamme Birgit, Frau Sommer (Kita), niños de la Kita,
los amigos de Pascua, los de 15 y 18 (Can, Pia), los compañeros grises de 25 (Herr Grau, Jana).
Pedido del usuario 2026-12-18: guion fiel a «Nascer em março não é tão ruim»; muy dinámico, mejor ambiente, transiciones y acciones.
→ primavera en el aire (pétalos, polen, mariposas, abejas, pájaros), luz que se calienta, nadie quieto (corren, saltan, buscan huevos,
estornudan, bostezan), 3 transiciones nuevas en `src/render.js` (bloom = flor, doors = puertas, dots = círculos), edades en una
insignia-flor, subtítulos con chip verde, etiqueta lila, música en Sol a 126 BPM.

## Hecho (2026-12-18)
- Voz ElevenLabs del usuario (Tristan) → `voice/voice.wav` (pausas recortadas, tempo 1,10; 61,0 s). Palabras alineadas con
  parakeet v3 (sherpa-onnx; Hugging Face no está permitido en esta red): `tools/word_times.py` + `tools/align_words.py`.
- 22 acciones / 56 planos, sonidos de escena (`tools/sfx.py`; pájaros, abeja, estornudo, bostezo, niños, avioneta bajados del
  repo CC0 mydevspace2/free-sfx-download → `SFX_LIB`), portada `capa-vertical.jpg` / `capa-3x4.jpg`, `descricao.md`.
- Render: `renders/geboren-im-maerz.mp4` (no versionado; 61,0 s, 1080×1920).

## Rehacer el render
(desde la raíz) node plugins/animate/skills/animate/tools/export.mjs pieces/geboren-im-maerz --workers 4 --no-captions
luego (desde la pieza) node tools/dump_cuts.mjs && SFX_LIB=<sfxlib>/sounds python3 tools/sfx.py && python3 tools/mix_dynamic.py &&
ffmpeg -i renders/final.mp4 -i renders/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest renders/geboren-im-maerz.mp4
