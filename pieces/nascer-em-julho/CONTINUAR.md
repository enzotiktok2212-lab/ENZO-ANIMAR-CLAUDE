# Nascer em julho — estado (para retomar)

Pedido: vídeo PT-BR «Nascer em julho não é tão horrível», mismo formato que janeiro/março/junho (estilo chibi), con
valor comercial (reales concretos, Kibon, Caloi, Azul, el primer millón, tercio de vacaciones). Personaje NUEVO (Davi,
pelo rizado, sudadera naranja) y ambientes nuevos (maternidad de invierno, tormenta→fuegos artificiales, fachada del
colegio, piscina, playa del Nordeste vs Sur nevado, oficina, ciudad al amanecer). Portada distinta a las anteriores.
Guion: `episodios/por-que-e-chato/nascer-em-julho/` (referencia `referencia-es.txt`).

## Hecho
- Voz: `voice/narracao-original.mp3` → `voice/voice.wav` (97,4 s, pausas recortadas + 7 % más rápida), `voice/words.json`, `src/words.js`.
- Escenas (`src/scenes.js`, `src/props-julho.js`, `src/timeline.js`), build y `tools/check.mjs --stills` revisado.

## Falta
1. `node tools/dump_cuts.mjs` → `python3 tools/sfx.py` (sonidos de escena de julho) → export con stems → `python3 tools/mix_dynamic.py`.
2. Render 1080×1920, portada (`src/cover.js` + `node tools/cover.mjs`), `descricao.md`, entregar.
