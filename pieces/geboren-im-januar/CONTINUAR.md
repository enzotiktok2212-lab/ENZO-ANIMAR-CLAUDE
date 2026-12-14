# Geboren im Januar — estado (para retomar)

Motor de September (2.5D, cortes ~1,25 s), pero con reparto y decorados PROPIOS (`src/props-januar.js`, `src/scenes-januar.js`):
Finn (granate, pelo platino, gorro azul), Elif (mamá), Gerda (hebamme), Leo (hermano de julio), equipo U9, Coach Bernd,
Dr. Weiss, amigos Mara/Tobi/Jule. Un decorado distinto por acción (pedido del usuario 2026-12-14: personajes distintos,
no repetir ambientes/posiciones/acciones, todo dinámico y limpio).

## Hecho (2026-12-14)
- Voz del usuario → `voice/narracao-original.m4a` → `voice/voice.wav` (pausas recortadas, tempo 1,10; 87,5 s), palabras alineadas.
- 32 acciones ancladas a palabras (`src/timeline.js` BEAT_WORDS).

## Falta
- Revisar fotogramas (`node tools/check.mjs --stills`), sonidos de escena en `tools/sfx.py` (aún son los de September),
  portada (`src/cover.js`), descripción, render y mezcla (ver comandos de September).
