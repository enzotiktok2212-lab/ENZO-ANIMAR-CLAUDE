# Geboren im Februar — estado (para retomar)

Motor de Januar/September (2.5D, cortes ~1,25 s), con reparto y decorados PROPIOS (`src/props-februar.js`, `src/scenes-februar.js`):
Lotta (pelirroja, coleta, sudadera turquesa), mamá Anke, la Hebamme Ute con nariz de payaso, papá Kai de pirata, la clase
disfrazada, Jonas (el Berliner con Senf), Mats (noviembre), la Clique (Aylin, Ben, Romy), el romano, Dana (compañera).
Pedido del usuario 2026-12-16: que no sean todos tan iguales, animación mejor y más dinámica, otros ganchos →
gancho del cañón de confeti en el paritorio, golpes visuales (Senf, 300 € roto, 29 dorado, lluvia de euros), edades en
«ticket» dorado (no la píldora de Januar), etiqueta turquesa, subtítulos con chip magenta, cámara con más movimiento, música en Fa a 132 BPM.

## Hecho (2026-12-16)
- Guion v3 (`episodios/geboren-im/februar/`), voz ElevenLabs del usuario → `voice/voice.wav` (83,9 s), palabras alineadas.
- 28 acciones / 77 planos, sonidos de escena propios (`tools/sfx.py`), portada `capa-vertical.jpg` / `capa-3x4.jpg`, `descricao.md`.
- Render: `renders/geboren-im-februar.mp4` (no versionado).

## Rehacer el render
node tools/dump_cuts.mjs && python3 tools/sfx.py   (copiar renders/stem-sfx.wav y stem-trans.wav aparte: export.mjs los pisa)
(desde la raíz) node plugins/animate/skills/animate/tools/export.mjs pieces/geboren-im-februar --workers 6 --no-captions
devolver los stems guardados a renders/, luego python3 tools/mix_dynamic.py &&
ffmpeg -i renders/final.mp4 -i renders/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest renders/geboren-im-februar.mp4
