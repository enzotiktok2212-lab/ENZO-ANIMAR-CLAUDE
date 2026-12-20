# Estilo — cómo se ve y cómo suena un «In dieser Stadt»

Medidas completas del estilo de bloques: `plugins/animate/skills/animate/styles/blocky-3d/STYLE.md` y `REFERENCIA.md`. Ejemplos visuales: `../ejemplos/schluck/` (portadas + hoja de revisión), `../ejemplos/kevin/`, `../ejemplos/portadas/`.

## Formato
- Vertical **1080×1920, 30 fps**, MP4. Duración 1–3 min (los de más RPM: 2:15–3:00; `weihnacht` llegó a 8 min).
- Narración en primera persona, alemán, voz ElevenLabs del usuario sin silencios (margen 55 ms).

## Mundo
- Muñecos de bloques tipo Roblox, **articulados** (cuello, codos, rodillas), caras dibujadas que **cambian con la emoción**, pelo 3D, ropa con detalle.
- **Pueblo alemán propio y vivo**: casas de entramado, Rathaus con torre/reloj, Marktplatz con fuente, adoquín, farolas, flores, toldos, gente en todos los planos, nunca «puro monte» ni horizonte vacío.
- **Luz realista**: HDRI, sol cálido + cielo con nubes de verdad y degradado, niebla de profundidad, sombras suaves, AO, partículas (nieve, polvo, chispas). Varía escenario y hora del día en cada vídeo (playa del Mar del Norte, Alpes, invierno, noche, interiores cálidos).
- Saturación alta (grade ≈ 1,38), nitidez .6, viñeta ≤ .32, bloom suave.

## Encuadre
- **Lo principal centrado**, entre el **25 y el 62 %** de la altura. Subtítulo al **74 %**: nada importante debajo.
- Carteles y pop-ups arriba (`H*.15–.3`), **nunca** sobre caras.
- Nadie cortado, nadie tapado, nadie de espaldas sin motivo.

## Texto
- Subtítulo: **una palabra**, `#E2FD07`, contorno negro, pop 20 %→112 %→100 % en 3 fotogramas.
- Pop-ups con degradado y contorno oscuro: rojo (prohibido/peligro), verde (bien), oro (dinero/números), etiqueta oscura con borde amarillo (`tag`), bocadillo blanco.
- Todo en **alemán**. Cada número dicho aparece.

## Sonido
- Voz delante (−16 LUFS). Música del usuario `audio/musica-fondo.wav` en bucle a **−24 LUFS**; solo la versión con música.
- Efectos realistas (biblioteca de 730 CC0 en `recursos/sfxlib.py`) a −30 LUFS con banda de voz recortada y ducking: **nunca tapan la voz**. ≥1 efecto cada ~1,5 s (`fill_gaps`). Cada transición y cada zoom con su efecto.
- Pista de tensión aparte (−27): **riser + golpe** en el gancho, revelaciones y frases clave.
- **Campanita** en 0 s y cada ≤10 s al empezar frase (`marca.py`); nada más de sonido de arranque. Fundido final 1 s. Mezcla ≈ −12,5 LUFS.

## Portadas (2 por vídeo)
- 1080×1920; **todo lo importante entre y = 240 y 1680** (TikTok recorta arriba/abajo).
- Texto grande, mayúsculas, centrado **entre los personajes**: línea 1 blanca «IN DIESER STADT…», línea 2 en color (amarillo/rojo/rosa) con la regla; un dato o pregunta abajo («500 BIER = TRILLIONÄR?», «NUR ICH NICHT…»).
- Tipografías redondas gruesas (Luckiest Guy, Lilita One), contorno oscuro, sombra.
- Protagonista centrado y bien iluminado; **círculo rojo** ajustado solo a él o **flecha**; personajes alrededor señalando; dinero/objetos volando; escenario distinto al del vídeo si ayuda. Nitidez 1.5, saturación 1.55, viñeta .6. Sin spoiler.
