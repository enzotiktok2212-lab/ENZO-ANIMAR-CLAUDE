# riese — LOG
- 23-12-2026: referencia analizada (`analisis.md`). Guion v1 DE / ES / ElevenLabs, voz distinta por personaje. Base prevista: `pfeifer`.
- [x] Análisis  [x] Guion v1  [x] Aprobación  [x] Voz  [x] Mundo y reparto  [x] Planos  [x] Revisión  [x] Mezcla  [x] Render  [x] Portadas y descripción
- 23-12-2026: el usuario pide que el gigante tenga un nombre alemán común, para que la gente mande el vídeo a su conocido con ese nombre (las colinas parecen nalgas). Guion v2: el gigante se llama **Lukas** desde la primera frase, sin llamada a la acción.
- 23-12-2026: guion v2 **aprobado** («Lukas»). Base copiada de `pfeifer` (motor, scripts, mundo y reparto como punto de partida; sin sus planos). Al llegar la voz: cambiar `DUR` (105.3 en `main.js`, `render.sh`, `watchdog.sh`, `mezclar.sh`, `sfx.py`, `ton.sh`), quitar de `ton.sh` lo propio del silbido (`pfeif.py`, `musica-pf.wav`).

## Mejoras previstas respecto a `pfeifer`
1. Gigante-paisaje completo (cabeza con pelo de bosque, espalda, dos colinas, piernas, manos) que respira: el suelo sube y baja.
2. Mano de cinco dedos articulada con uñas, roca y tierra que cae al levantarse.
3. Pueblo de entramado en ladera a los dos lados del valle, con escaleras, tendederos y ropa con física de viento.
4. El gran viento: ráfagas, hojas, ropa, cometas y gente inclinada.
5. Talco que se acumula: ciudad y personajes pasan poco a poco a blanco.
6. Día soleado y saturado (los dos últimos eran de tono oscuro), con sombras de nubes sobre las colinas.
7. Cara del gigante con expresiones (alivio, apuro) hecha de tierra, roca y arbustos.
- 23-12-2026: el usuario pide un guion sin puntos bajos, muy retentivo, con causalidad y un dato interesante o gracioso cada 10–15 s. Guion v3: 11 chistes o datos nuevos (supermercados, hormigas, alquiler de la derecha, pinza, vainilla, bañera…), siembras que se pagan (derecha barata → estadio; viento diario → «solo los pequeños») y causas encadenadas. **Sustituye a la v2**; espera voz.
- 23-12-2026: el usuario ve la v3 larga para lo que cuenta y pide resumir. Guion v4: misma trama y casi todos los chistes, sin repeticiones. **Sustituye a la v3**; espera voz.
- 23-12-2026: guion v4 aprobado; voz recibida (152,7 s → **140,38 s**, 586 palabras, completa). `audio/words.json` listo.
- 23-12-2026 (usuario): «en los primeros 3–4 s las dos colinas más grandes y más pegadas, con el pueblo entre ellas; se tiene que ver claramente dónde viven». Set nuevo `AN` (`auftakt` en `riwelt.js`) para los planos 1–3 y también 128, 129 y 150. Lección: el primer plano enseña el sitio entero y la idea del vídeo de un vistazo.
- Render repartido: `lokal.sh` 0–360 + 9 sesiones hijas de 428 fotogramas (ramas `claude/riese-lukas-render-1…9`; las `claude/riese-render-*` son de OTRO vídeo de otra sesión).
- 23-12-2026: render completo (4212 fotogramas) → `renders/riese.mp4` (140,4 s, −13,7 LUFS); copia `renders/riese-tiktok.mp4` entregada con portadas y descripción. Tramos 6, 8 y 9 hechos aquí, no en las hijas.
