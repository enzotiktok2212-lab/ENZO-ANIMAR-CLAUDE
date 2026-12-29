# zwillinge — LOG

- [x] Análisis [x] Guion v2 [x] Aprobación y voz [x] Mundo y reparto [x] Planos [x] Revisión [x] Mezcla [x] Portadas [ ] Descripción [ ] Render [ ] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. Contacto físico exacto entre gemelos en pantalla partida: el golpe de arriba y la reacción de abajo salen en el mismo fotograma (cactus/plató, pepinillo/teatro).
2. Montaña rusa recorrible de verdad: el tren sigue la curva con inclinación y la cámara va dentro del coche.
3. Humo volumétrico propio (`rauch`, 130 volutas con luz naranja) en vez de polvo suelto; nunca hay llamas.
4. Toro articulado (cuello, patas de dos tramos, cola) con corcovo por fases; la jinete va pegada a su lomo.
5. Señal con código de color: el lazo entre gemelos es mitad verde (Theo) y mitad frambuesa (Frieda), y el pellizco en la oreja usa los mismos colores.
6. Theo conserva para siempre la ropa del día del molino (bañador y gafas); en la boda solo añade pajarita: explica sin decirlo que se quedó con diez años.
7. El molino es escenario del susto y, reconstruido, de la boda: el lugar cierra la historia.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 29-12-2026: referencia analizada (la misma de `gemeos`) y guion v1. Espera aprobación y voz. Para producir: `zwei`, `geist`, boda y sala de `motor/modulos/gemeos/`.
- 29-12-2026, sobre la v1: «cambia también las demás escenas por escenas similares… intercambiar algunos momentos por momentos similares con más potencial». Hecha la v2 (tabla en `analisis.md`). Espera aprobación y voz.

- 29-12-2026: voz recibida (156 s). **La voz se saltó «Es hört nicht auf, wenn einer von uns geht»**; se cortaron las dos frases (88,62–90,72 del original). Con la frase: `skript_mit_satz.txt`. Si manda ese trozo, se inserta. `voz-original.wav` no se sube: `ffmpeg -i audio/voz-original.m4a -af "aselect='not(between(t,88.62,90.72))',asetpts=N/SR/TB" audio/voz-original.wav`.
- Vídeo 140,0 s. Reparto en `src/elenco.js`, lugares en `src/orte.js` (alta en `src/welt.js`), objetos y ayudas en `src/p/0_objekte.js`.

## Música
- 29-12-2026, pedido del usuario: música de fondo **TEMPOREX – Numbers** (la original de `kette`/`hase`/`fenster`, 184,5 s, a velocidad original). `audio/musica-fondo.mp3` ya es esa; no usar la de la plantilla.

## Planos
- [x] `src/p/1_gancho.js` (1–36, 0–34 s) y `src/p/2_muehle.js` (37–71, 34–73,5 s): escritos y revisados una vez.
- [x] `src/p/3_danach.js` (72–107) y `src/p/4_hochzeit.js` (108–134). `ordenq` limpio; `cruza` corregido (19 planos cogían con la mano contraria: en `greif`, 'R' es el lado +x del personaje).
- Portadas v2 (29-12-2026): el usuario rechazó las primeras («horribles, no se parecen en estructura a las anteriores»). Rehechas de cero en `src/cover/z_cover.js`: 1 «WAS ER ISST, SCHMECKT SIE!» (teatro del colegio: Frieda en el balcón con asco y Theo comiendo el pepinillo) y 2 «ICH FÜHLE, WAS SIE FÜHLT!» (molino con el rayo, los dos con el mismo susto). Finales: `node cover.mjs 0 2` y `node cover.mjs 1 2` en paralelo.
- Mezcla: −13,7 LUFS, pico −2 dB, música (Numbers) a −24 LUFS.
- Render repartido (4.200 fotogramas, 525 por tramo): hijas 1–7 = 0–3675, aquí 3675–4200. Ramas `claude/zwillinge-render-N`.
- Retoque tras el render: las trenzas de Frieda atravesaban las mangas (P5–P8, P41, P42, P91–P94); ahora cuelgan por detrás (`zoepfe` en `src/elenco.js`). Rehechos solo los fotogramas 112–188, 1158–1221 y 2806–2918; el resto del vídeo conserva la trenza anterior.
