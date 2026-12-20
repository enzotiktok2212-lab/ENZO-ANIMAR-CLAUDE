# walze — LOG

Referencia: pueblo que corre delante de un rodillo de piedra (ES, 2:40, 111 cortes, 1,43 s/plano).

## Estado
- [x] Análisis (`analisis.md`)
- [x] Guion DE / ES / ElevenLabs (esperando voz del usuario)
- [ ] Voz, sincronía, mundo, reparto, planos, revisión, mezcla, render, portadas, descripción

## Mejoras respecto a `weihnacht` (a aplicar)
1. Escenario nuevo: valle abierto con la Walze de piedra gigante (escala enorme, polvo y piedras que vuelan).
2. Cielo y luz por actos: día gris bajo la Walze → noche azul → atardecer rosa desde arriba → amanecer dorado (3-2-1) → día limpio.
3. Física nueva: Brezeln lanzadas en parábola, valla y puente aplastados, piedrecitas que caen y rebotan.
4. Partículas: polvo constante detrás de la multitud, hojas al desenrollarse.
5. Interior de la Walze en capas (casas, jardines, bancos, árboles) con PBR de tierra/roca.
6. Multitud Roblox real corriendo (makeExtra), caballos y cabra animados.

## 20-12-2026 — producción (en pausa por el usuario)
- Voz: 171,5 s sin silencios (`audio/words.json`, `tiempos.txt`). Plantilla de `weihnacht`; `main.js` se arma con `python3 armar.py` (main_head.js + main_tail.js + src/p/*.js).
- Mundo `src/wawelt.js` (Walze de roca musgosa R=150, valle, corte de capas, camas con ruedas, caballos, cabra con manzana, casas sobre ruedas, Porsche cabrio, cámara de TV, móvil, tele, árbol gigante, manzano, cuarto final, calle desenrollada con la casa «GRETA»). Reparto `src/wavolk.js`.
- Planos A (0–46,8 s, 40 planos) en `src/p/a.js`, ayudas en `src/p/0_h.js`. Pendiente: revisar A (encuadre: todo centrado, nadie bajo el subtítulo del 74 %), escribir B/C/D, mezcla, portadas, render.
