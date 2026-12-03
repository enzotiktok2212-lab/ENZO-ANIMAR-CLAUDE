# 1 bilhão em 15 dias — Parte 1 · estado (para retomar)

Pedido (2026-12-03): vídeo PT-BR a partir de la referencia «1 bilhão em 15 dias» (160 s). Guion propio en
`episodios/bilhao-15-dias/ROTEIRO.md`. Voz «Will» generada por el usuario (no da su clave de ElevenLabs):
`voice/narracao-original.mp3` → `voice/voice.wav` (125,1 s, pausas recortadas + 7 % más rápida) → `src/words.js`.

Pedidos del usuario: ≥1 efecto por segundo con sentido (sonido de dinero…), swoosh fuerte al inicio, cambio de plano
cada ~1,5 s, acción en cada escena, primeros 10 s muy llamativos, iconos/ayudas que aparecen de repente, todo centrado,
planos seguidos distintos; estilo **más serio, nítido y claro, personajes más altos** → figura articulada nueva
`exec()` en `src/props-bilhao.js` (≈6 cabezas), HUD «SALDO» + «DIA X DE 15» (`drawHud`, saldo por palabras en `hudBuild`).

## Hecho
- Voz y tiempos por palabra.
- Mundo y 34 acciones (`src/scenes.js`), cortes en palabras (`src/timeline.js`, `at: [...]`), ~95 planos.
- Música trap sintetizada (`src/score.js`).

## Falta
- HECHO: efectos (438, tools/sfx.py), mezcla -14 LUFS, vídeo final bilhao-15-dias.mp4 (125,6 s), portadas, descripción.

## Reconstruir
node plugins/animate/skills/animate/tools/build.mjs pieces/bilhao-15-dias ; (cd pieces/bilhao-15-dias && node tools/check.mjs --stills)
