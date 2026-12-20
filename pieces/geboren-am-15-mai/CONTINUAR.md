# Geboren am 15. Mai — estado (para retomar)

Referencia: vídeo inglés de @medvision34 «Being born on May 15th doesn't actually suck» (transcripción en
`episodios/geboren-im/15-mai/`). Guion fiel, pasado a Alemania. Motor de März (2.5D chibi, cortes ~1,25 s) con reparto y
decorados PROPIOS (`src/props-mai.js`, `src/scenes-mai.js`): Maja (piel morena, moño negro con cinta amarilla, azul cielo +
coral, parche de Tauro), mamá Sophie, papá Malik, Tante Heike (la del «Dickkopf»), Opa Günther (Stammtisch), la astróloga Luna,
los niños de principios de mayo, los amigos de 8 (Emre, Lotte), Fiete el casero de la Ostsee, los Sommerkinder en el coche
(Ben, Lea), los amigos cansados de 36 (Jonas con el bebé, Sarah, Kemal), los Winterkinder de los comentarios.
Decorados: paritorio con manzano en flor, habitación con Maiglöckchen, pasillo hacia el AUSGANG, Kneipe, carpa de astróloga,
cocina con calendario, brunch del Muttertag, parque con Maibaum, Ostseebad, Ferienwohnung (89 € / 178 €), playa con
Strandkörbe, atasco en la A7, sofá con la encuesta, jardín al atardecer con parrilla, encuesta 40.000, comentarios con nieve,
hamaca sobre campo de colza. Edades en insignia-sol, etiqueta azul, subtítulos con chip coral, música en La a 120 BPM.

## Hecho (2026-12-20)
- Voz ElevenLabs del usuario → `voice/voice.wav` (pausas recortadas, tempo 1,10; 96,6 s), palabras con faster-whisper small
  (`tools/words.py align`; descarga de Hugging Face con HF_HUB_DISABLE_XET=1).
- 38 acciones / 86 planos, revisados (`tools/check.mjs --stills`).
- Sonidos (`tools/sfx.py`, 209 efectos reales; librería CC0 clonada de github.com/mydevspace2/free-sfx-download → SFX_LIB).
- Render final: `renders/geboren-am-15-mai.mp4` (no versionado; 96,6 s, 1080×1920, −14 LUFS).
- Portada `capa-vertical.jpg` / `capa-3x4.jpg` (fuente Bowlby One SC, OFL, en `fonts/`), `descricao.md`.

## Rehacer el render
(desde la raíz) node plugins/animate/skills/animate/tools/export.mjs pieces/geboren-am-15-mai --workers 4 --no-captions
luego (desde la pieza) node tools/dump_cuts.mjs && SFX_LIB=<sfxlib>/sounds python3 tools/sfx.py && python3 tools/mix_dynamic.py &&
ffmpeg -i renders/final.mp4 -i renders/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest renders/geboren-am-15-mai.mp4
