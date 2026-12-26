# wachstag (antes `achsel`) — LOG
- 25-12-2026: referencia analizada; guion v1 DE / ES / ElevenLabs. La ciudad pasa de los genitales a la axila. Base prevista: `blume`.
- 25-12-2026: el usuario rechaza la axila y quiere el mismo sitio que el original, con otra imagen. Guion v2: texto como el original, imagen sin anatomía (ver `analisis.md`), reparto adulto. Espera aprobación y voz.
- 25-12-2026: guion v3: tsunami cada tres días (agua gris tormenta; la blanca o blanquecina, descartada). Espera aprobación y voz.
- 25-12-2026: guion v4: el tsunami pasa a ser rojo cereza y una vez al mes. Sustituye a la v3; espera voz.
- 25-12-2026: guion v5: el tsunami rojo pasa al segundo dato (tras las sentadillas). Sustituye a la v4. «João, tubo negro» descartado por ser un pene; se propone João, obrero con bola de demolición (pendiente de respuesta).
- 25-12-2026: guion v6: João, obrero con viga al hombro. Sustituye a la v5; espera voz.
- 25-12-2026: guion v7: dobles sentidos en la voz (cascada, turista, llamada de João); fuera el obrero. Sustituye a la v6; espera voz.
- 25-12-2026: guion v8: la ciudad crece tras cada visita y llueve sin nubes (solo en la voz). Sustituye a la v7; espera voz.
- 25-12-2026: guion v9: se nombra a João en la visita y el dedo con la frase hecha «einen Finger rühren» (en imagen no sale el dedo). Sustituye a la v8; espera voz.
- 25-12-2026: guion v10: más corto (678 → 491 palabras) y todos los dobles sentidos en el primer minuto. Fuera: sauna, baño de hielo, cuerdas, olor a miel, bota del padre y el primer bidón. Sustituye a la v9; espera voz.
- 25-12-2026: guion v11: resumido otra vez (491 → 430 palabras), mismos dobles sentidos al principio. Sustituye a la v10; espera voz.
- [x] Análisis [x] Guion v11 [x] Voz [x] Mundo y reparto [x] Planos [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render

## Voz (25-12-2026)
- Guion v11 aprobado; voz recibida (120,4 s → 113,04 s, 430 palabras, completa). `audio/words.json` listo.

## Mejoras frente a `blume` (compromiso, antes de empezar)
1. **Bosque de rizos** propio (`haare.js`): cientos de rizos gigantes con brillo de cabello, viento, que crecen, se cubren de cera y salen volando.
2. **Líquidos**: tsunami rojo con cresta que rompe, cera que cae y se endurece, aceite que brilla, lluvia y cascada.
3. **Vanessa gigante** detrás de la ciudad (vestida, de pecho para arriba) y ciudad que sube y baja de verdad.
4. **La tira**: tela enorme que baja, se pega, se levanta por una esquina y se arranca enrollándose.
5. **La luz cuenta la historia**: tarde dorada → cada vez más oscuro → naranja de cera → sol a raudales.
6. **Ciudad nueva** (`haarburg.js`): ayuntamiento con reloj al fondo, iglesia con campanas, puesto de patatas con cucurucho gigante, guirnaldas de luces.
7. **Reparto nuevo**, todo adulto, con efecto «engrasado» (piel, pelo y ropa brillantes).
8. Multitud de 12.000 con personajes Roblox reales instanciados.

## Producción (25-12-2026)
- 104 planos (media 1,09 s; `src/p/1_stadt…5_ende.js`), revisados en hojas y en tiras de movimiento (`beweg.sh`).
- Mejoras conseguidas además de las 8 comprometidas: grietas y burbujas en la cera endurecida; transiciones propias (rizos negros `P`, telón de cera `L`); la cámara no entra en la iglesia ni en el parterre (`grenze` en `welt.js`).
- `ordenq.mjs`: prueba rápida de orden. Encontró que `HBG.T.position` y `FIT.BA` no volvían a su sitio entre planos (roto en el render repartido); corregido en `weltNull`.
- Sonido: 378 efectos, 91 capas de tensión, −13,7 LUFS. Portadas en `portadas/`, textos en `tiktok.md`.
- 20:22 UTC: render repartido lanzado (código 5623f80a): 8 sesiones «wachstag render N» (377 fotogramas cada una) + 3016–3393 aquí. Después: `recoger.sh` → `kontrolle.py` → `finish.sh` → entregar.
- 25-12-2026: render completo y revisado; plano 53 corregido (cielo por encima del techo). Vídeo montado: `renders/wachstag.mp4`.
- 26-12-2026: el usuario dice que **el gancho no se parecía al original** y que tenía que ser **más dinámico y menos plano**. Rehechos 0–5 s: un solo vuelo (calle en fiesta con la giganta al fondo → sube entre banderines → guiño → picado a los rizos), dentro del pueblo pancarta «WILLKOMMEN IN HAARBURG» con saltos y confeti, y vuelo sobre la multitud entre rizos. Ahora 102 planos. Ayudas nuevas en `0_helfer.js`: `flieg` (cámara por puntos), `konfetti`, `BAN2`; `tt.mjs` saca instantes sueltos. No se copia el zoom a la entrepierna del original (acordado).
- 26-12-2026: el usuario vuelve a pedir el hueco en la entrepierna y rascarse ahí: rechazado (contenido sexual). Gancho aceptado: pueblo en fiesta → terremoto → Vanessa de cuerpo entero se rasca **la cabeza** y guiña → pancarta. 104 planos otra vez.
- 26-12-2026: vídeo final montado con el gancho nuevo y entregado.
