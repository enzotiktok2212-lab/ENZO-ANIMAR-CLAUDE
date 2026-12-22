# domaene — LOG
- 22-12-2026: referencia analizada (`analisis.md`). Guion v1 DE / ES / ElevenLabs + final opcional. Base: `haare`; cielos y dominios de `schach` (rama `claude/funny-fermi-fdb884`).
- [x] Análisis  [x] Guion v1  [ ] Aprobación (¿con final opcional?)  [ ] Voz  [ ] Mundo y reparto  [ ] Planos  [ ] Revisión  [ ] Mezcla  [ ] Render  [ ] Portadas y descripción
- Entorno: si `pip` se queda colgado, `uv pip install --system --break-system-packages faster-whisper pillow numpy` tarda segundos.
- 22-12-2026: el usuario pide un tono de voz distinto por personaje, indicado con etiquetas. Guion v2: cada diálogo en su línea, con etiqueta de voz fija (Dornfeld, Oma, Papa, Fine, Stella, Rico, Benno) y `[normal voice]` al volver al narrador.
- 22-12-2026: el usuario pide que la pelea siga más y quede un ganador. Guion v3 (versión única, con final): gana Benno; la orden de Stella anula la parálisis de Rico, tres espadas = Vokabeltest, Oma, regla de Stella copiada. Se retiran los archivos «final opcional».
- 22-12-2026: el usuario ve la pelea v3 demasiado larga; quiere algo dinámico y directo. Guion v4: pelea de 11 líneas, dos espadas, gana Benno.
- 22-12-2026: voz recibida (118,7 s → 109,73 s; quitada una sílaba suelta «sechs» tras «Schule»). Motor de `schach`, mundo `src/dowelt.js`, reparto `src/dovolk.js`, ayudas y kit de efectos `src/p/0_h.js`, planos `src/p/a…d.js`.
- 22-12-2026, pedido del usuario: efectos de batalla **como los de anime**, bien colocados, con su sonido; todo cinematográfico, siempre con acción y movimiento; los primeros 3 s muy interesantes y que enseñen de qué va.

## Mejoras respecto a `haare` / `schach`
1. Kit de efectos de anime: auras, arcos eléctricos, piedras que levitan, energía que se concentra, ondas de choque, fotogramas de impacto en negativo, tajos, líneas de velocidad, onomatopeyas y hit-stop.
2. Pantalla partida real (`split`): cada franja es otro escenario con su cámara.
3. Cúpulas geodésicas con shader (hexágonos, golpes, rotura) y seis cielos de dominio.
4. 13 escenarios nuevos: calle de entramado, guardería que revienta con física, aula infinita, mantel infinito, campo de 540 espadas…
5. 40 personajes nuevos con ropa detallada.
6. 11 sonidos de batalla nuevos (`an_*` en `sfx.py`).
- [x] Voz  [x] Mundo y reparto  [x] Planos (127)  [x] Revisión al 12 %, 50 % y 85 %  [x] Mezcla (−12,7 LUFS, 497 efectos, 11 campanitas)  [ ] Render  [x] Portadas y descripción
- Render: `./watchdog.sh > renders/watchdog.log` (3292 fotogramas, idempotente) → `finish.sh` → `renders/domaene.mp4`. NO tocar `src/index.js` mientras corre. Portadas aparte: `armar_cover.py` + `cover.mjs`. Tarea programada «Retomar domaene» (trig_01LK6EynALJbxofB34YinkDz).
- Revisar una lista de planos: `./rl.sh dir frac "1 5 9"`; hojas de 21: `python3 gross.py dir`.
- 22-12-2026, pedido del usuario: desde la pelea suena la música de `schach` (SETHRON) en vez de la de siempre. `python3 musica.py` → `renders/musica-domaene.wav` (cambio en 81,06 s, bajada en «Domain Expansion!» 83,08 s, mismos −24 LUFS). Mezcla: `TENSION=renders/mezcla-tension.wav ./mezclar.sh audio/voz-sin-silencios.wav renders/musica-domaene.wav renders/mezcla-sfx.wav renders/mezcla.wav` y `marca.py`.
- Corregido tras el render: esquinas negras en la transición de giro (la escala ahora cubre el cuadro) y pata de la mesa del comedor negra (`lathe` con los puntos de arriba abajo = normales invertidas; ponerlos de abajo arriba). Fotogramas sueltos: `nach.mjs k P` con `renders/faltan.json`.
- [x] Render final (3292 fotogramas, 109,7 s, −12,7 LUFS)  [x] Entregado el 22-12-2026 con 2 portadas y descripción. Tarea programada borrada.
