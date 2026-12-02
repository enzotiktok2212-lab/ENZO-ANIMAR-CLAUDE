# Nascer em julho — estado (para retomar)

Pedido: vídeo PT-BR «Nascer em julho não é tão horrível», mismo formato que janeiro/março/junho (estilo chibi), con
valor comercial (reales concretos, Kibon, Caloi, Azul, el primer millón, tercio de vacaciones). Personaje NUEVO (Davi,
pelo rizado, sudadera naranja) y ambientes nuevos (maternidad de invierno, tormenta→fuegos artificiales, fachada del
colegio, piscina, playa del Nordeste vs Sur nevado, oficina, ciudad al amanecer). Portada distinta a las anteriores.
Guion: `episodios/por-que-e-chato/nascer-em-julho/` (referencia `referencia-es.txt`).

## Hecho
- Voz: `voice/narracao-original.mp3` → `voice/voice.wav` (97,4 s, pausas recortadas + 7 % más rápida), `voice/words.json`, `src/words.js`.
- Escenas (`src/scenes.js`, `src/props-julho.js`, `src/timeline.js`), build y `tools/check.mjs --stills` revisado.

## Hecho también
- Efectos reales (`tools/sfx.py`, 301 sonidos), mezcla con la voz siempre encima (`tools/mix_dynamic.py`, -14 LUFS),
  render 1080×1920 → `nascer-em-julho.mp4` (98,5 s), portada `capa-vertical.jpg` / `capa-quadrada.jpg` (la primera versión,
  la que prefirió el usuario: Davi grande con la tarta en la playa al atardecer con fuegos), `descricao.md`. ENTREGADO.
