# riese — LOG
- 23-12-2026: referencia analizada (`analisis.md`). Guion v1 DE / ES / ElevenLabs. Base prevista: motor de `pfeifer` (gigante con rig propio `src/silbon.js`) y efectos de batalla de `domaene` (rama `claude/affectionate-edison-gizhn0`).
- [x] Análisis  [x] Guion v1  [x] Aprobación y voz  [x] Mundo y reparto  [x] Planos  [x] Revisión  [x] Mezcla  [ ] Render  [ ] Portadas y descripción

## Mejoras respecto a `domaene` / `pfeifer`
1. Doce gigantes con rig propio (dedos articulados, párpados, cejas, mano con IK) de piedra, oro, madera, ladrillo, porcelana, hielo, cobre, lana, paja, pizarra…: antes solo uno.
2. Puerto hanseático nuevo: plaza, calle de 160 m con fachadas escalonadas, barcos, faro con haz, mar animado y banco de niebla.
3. Cielo por shader con nubes con volumen en cuatro ambientes (día, atardecer, frente nuboso, noche).
4. Físicas: cristales de toda la calle, adoquines que saltan, columnas de agua con espuma, cuerda tensa, tela de la capa y la cometa.
5. Escala real: todos los gigantes miden ×12 un niño y se ven enteros junto a las casas; cámara a ras de suelo.
6. 120 planos en 114,7 s (≈0,96 s), cada corte con transición y sonido; 8 sonidos propios nuevos (sirena de niebla, trompeta, soplador…).
7. Arreglo de motor: los NaN de sombreado ya no crean rectángulos negros con el bloom.

- 23-12-2026: voz 114,16 s; 3441 fotogramas; mezcla −12,8 LUFS. Render: `./rango.sh A B 4` en 9 sesiones hijas (ramas `claude/riese-render-1…9`) + tramo local; luego `./juntar.sh partes-render` y `./finish.sh`.

## Render (23-12)
- Portadas y `tiktok.md` hechos. Render: tramos 0-1081, 3 y 5 en local; 4, 6, 7, 8, 9 en sesiones hijas (`tramo.sh N` → rama `claude/riese-render-N`).
- **Aviso para otras piezas:** el `sparse_checkout_paths` de las hijas debe llevar `pieces/<pieza>`, `recursos` **y** `plugins/roblox-shorts/skills/roblox-shorts/template` (`recursos/roblox` es un enlace a esa carpeta; sin ella el render se queda en 0 fotogramas sin dar error).
- **Entregado 23-12**: 3441 fotogramas completos (tramos 4, 6, 7, 8, 9 de las hijas), `finish.sh` con tope de 12 Mb/s (175 MB; sin tope pasaba de 280 MB y el usuario eligió la ligera). Portadas en `portadas/`, textos en `tiktok.md`.
- Portada 1 rehecha a petición del usuario: se ve la cara del gigante y hay más espacio arriba y abajo (todo entre y≈260 y 1540).
