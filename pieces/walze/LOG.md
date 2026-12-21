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

## 21-12-2026 — revisión, mezcla y render
- Encargo del usuario: todo entero y centrado, nadie bajo el subtítulo, lo que se ve = lo que se dice. Encuadres con `ver()` (órbita con el centro bajado) y `onBody` (más distancia); revisados los 148 planos en 3 pasadas.
- Arreglos: giro de cabeza que se arrastraba entre planos (reset en `hideAll`), polvo con sprites suaves, noche más oscura, relleno cálido al amanecer, subida por la cara lateral (espiral) en vez de por la delantera (que vuela por encima), vallas del valle ocultas en la calle desenrollada.
- Mezcla: 443 efectos, 19 campanitas, −12,8 LUFS (`renders/mezcla-final.wav`). Portadas `renders/portada-1/2.png`, descripción `tiktok.md`.
- Render HQ (5148 fotogramas, 4 procesos, ~5–6 s/fotograma) con `watchdog.sh` → `finish.sh` → `renders/walze.mp4`.
- Mejoras respecto a `weihnacht` aplicadas: escenario nuevo (valle de verano con Walze de roca), cielo y luz por actos (gris, noche, atardecer rosa, amanecer con sol tras la Walze), física nueva (piedras que caen y rebotan, cobertizo aplastado, ramo lanzado en parábola), partículas de polvo con sprites, corte de capas y espiral con casas atrapadas, animales nuevos (caballos, cabra con manzana), Porsche cabrio.
- 21-12-2026 18:58: render completo (5148 fotogramas) → renders/walze.mp4 (171,6 s, −12,8 LUFS); copia renders/walze-tiktok.mp4 (CRF 20, 246 MB) entregada con portadas y descripción.
