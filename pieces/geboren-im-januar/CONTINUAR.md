# Geboren im Januar — estado (para retomar)

Motor de September (2.5D, cortes ~1,25 s), pero con reparto y decorados PROPIOS (`src/props-januar.js`, `src/scenes-januar.js`):
Finn (granate, pelo platino, gorro azul), Elif (mamá), Gerda (hebamme), Leo (hermano de julio), equipo U9, Coach Bernd,
Dr. Weiss, amigos Mara/Tobi/Jule. Un decorado distinto por acción (pedido del usuario 2026-12-14: personajes distintos,
no repetir ambientes/posiciones/acciones, todo dinámico y limpio).

## Hecho (2026-12-14)
- Voz del usuario → `voice/narracao-original.m4a` → `voice/voice.wav` (pausas recortadas, tempo 1,10; 87,5 s), palabras alineadas.
- 32 acciones ancladas a palabras (`src/timeline.js` BEAT_WORDS).

## Hecho (2026-12-14, segunda sesión)
- Encuadres corregidos (frío, Fußballverein, Führerschein ya no tapa la cara, círculo del gráfico sobre ENE–MAR).
- Sonidos de escena propios en `tools/sfx.py` (viento y dientes castañeteando, silbato, balón, gol, caja registradora,
  coche, estadio, lluvia del Blue Monday, cerilla de la tarta…). Música (`src/score.js`) adaptada a las escenas de Januar.
- Portada `capa-vertical.jpg` y `capa-3x4.jpg` (noche de nieve, Finn con la tarta), `descricao.md`.
- Render: `renders/geboren-im-januar.mp4` (no versionado; 87,5 s, -14 LUFS).

## Rehacer el render
(desde la raíz) node plugins/animate/skills/animate/tools/export.mjs pieces/geboren-im-januar --workers 6 --no-captions
OJO: export.mjs sobrescribe renders/stem-sfx.wav con el de la partitura → después: node tools/dump_cuts.mjs && python3 tools/sfx.py
python3 tools/mix_dynamic.py && ffmpeg -i renders/final.mp4 -i renders/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest renders/geboren-im-januar.mp4

## Siguientes de la serie
März, Juni, Juli, Februar, August, Widder, 2010: guiones listos en `episodios/geboren-im/`; falta la voz ElevenLabs de cada uno.
