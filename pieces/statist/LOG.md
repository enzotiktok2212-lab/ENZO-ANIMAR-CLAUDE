# statist — LOG
- 25-12-2026: referencia analizada; guion v1 DE / ES / ElevenLabs. Base prevista: `herzschlag`. Escenario nuevo en el canal: puerto de pescadores.
- [x] Análisis [x] Guion v1 [ ] Aprobación y voz [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render
- 25-12-2026: voz recibida (127,2 s → 117,4 s sin silencios, 497 palabras). La grabación no dice «Es dreht sich ja nie einer um.»: quitada del guion.

## Mejoras frente a `herzschlag` (compromiso, escrito antes de empezar)
1. **Agua de verdad**: olas con volumen, espuma en las crestas, reflejo del cielo; en puerto tranquilo, mar abierto y tormenta. Los barcos y el perro flotan sobre la misma ola que se ve.
2. **Palabras 3D** sobre cada cabeza, con grosor, contorno y halo: siguen a la cabeza con inercia, crecen, enrojecen, parpadean, se agrietan y se rompen en 1000 trozos con física.
3. **Barrio nuevo entero**: puerto con casas de gablete escalonado, ladrillo y tablas, contraventanas que se cierran de golpe, grúas de fachada, redes, nasas, barriles, muelle, faro y callejón en cuesta.
4. **Reparto con ropa de oficio** (chubasqueros, petos, delantales, uniforme de capitana, frac y chistera): nadie en pijama ni repetido.
5. **Físicas**: carro que baja la cuesta con ruedas que giran y barriles que saltan, choque con astillas, lluvia de arenques que rebotan, perro mojado de pelo largo.
6. **Tiempo y hora que cambian con la historia**: mañana clara → tarde dorada → noche de tormenta con lluvia y relámpagos → atardecer final.

## Estado (25-12-2026, 07:40 UTC)
- [x] Mundo y reparto [x] 100 planos (media 1,19 s) [x] Revisión por tandas (`rvA`…`rvX`) y márgenes (`rand.mjs`) [x] Sonido (`./ton.sh`: 411 efectos, hueco máx. 1,02 s) [x] Portadas [x] Render repartido (7 sesiones) [x] Entrega
- Descripción y comentario fijado: `tiktok.md`.
- Para seguir si se corta: `python3 armar.py` → `hijo.sh N A B` por tramos (T = 3522 fotogramas) → `recoger.sh` → `finish.sh`.
- 07:44 UTC: render lanzado en 7 sesiones hijas (sonnet), `./hijo.sh N A B`, tramos de 505 fotogramas desde el commit 18e642d: 1 = session_017B1yBrH6tzXmuVBcsr6wHa, 2 = session_017B1yBnMjqift8UinJxoV1Q, 3 = session_017B1yBpiWJY4Ru8s9haRcKK, 4 = session_017B1yBr49XvuyVWB6gJfWdR, 5 = session_017B1yBnd8HxARvLUsnq9P2W, 6 = session_017B1yBr261pA8dg1q5AQkzq, 7 = session_017B1yBomoDanYYKD43FqbXc. Aquí: `./recoger.sh` → revisar `renders/frames` → retoques con `nach.sh` + `ersetzen.py` → `./finish.sh`.
- Mezcla: −13,7 LUFS, pico −2,1 dBFS (`renders/mezcla-final.wav`, se rehace con `./ton.sh`).
- 11:40 UTC: los 3522 fotogramas llegaron; revisados todos los planos en hojas (0 fallos). Ya metidos P4, P36, P47, P63. Últimos retoques con `nach.sh`: P1+P2 (0–76, palabras MATROSE/OMA enteras y final del travelling), P73 (2508–2558), P94 (3274–3338, el sombrero se lee). Después: `ersetzen.py` ×3 → `./finish.sh` → `kontrolle.py` → entrega.
- 11:52 UTC: **ENTREGADO**. `renders/statist.mp4` (117,4 s, 1080×1920, 234 MB, −13,7 LUFS), `portadas/`, `tiktok.md`. Último retoque: P100 con la cara libre del subtítulo (3462–3522).
