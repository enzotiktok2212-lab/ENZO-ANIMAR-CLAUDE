# fangen — LOG

- [x] Análisis [x] Guion v1 [x] Aprobación y voz [x] Mundo y reparto [x] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render [ ] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. **Mundo nuevo de invierno**: casco antiguo nevado de noche con luz real de farolas que sigue a los personajes (4 luces por plano, elegidas por cercanía), charcos de luz en la nieve y copos.
2. **La marca es luz de verdad**: la mano brilla en la espalda, tiñe la nieve y a quien está al lado; late más rápido según se acerca medianoche.
3. **Guantes que se quitan y se ponen** con los dedos de verdad debajo; a Papá le falta el meñique en todos los planos sin que nadie lo diga hasta el 1:15.
4. **Espejo real** (doble de Jule al otro lado) en vez de un dibujo.
5. **El Hausmeister es un sonido antes que una imagen**: el tintineo de llaves se oye antes de verlo; el manojo cuelga y se balancea con inercia.
6. **Reloj con el mismo diseño** en cada hora dicha (12:00, 17:00, 21:00, 23:38, 23:57, 0:00): se siente la cuenta atrás.
7. **Algo fuerte cada ≤13 s** (petición «cada 15 segundos»): cada uno lleva golpe de cámara + sonido + cambio de luz.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 30-12-2026: el usuario manda la referencia (pilla-pilla nocturno) y pide aplicar todo lo corregido en vídeos anteriores. «Lo de cada 15 segundos»: algo fuerte al menos cada 15 s (así lo entendí). Guion v1 en `gen.py`. Espera aprobación y voz.
- 30-12-2026: voz recibida (guion aprobado). Música de fondo: MONTAGEM SETHRON (petición del usuario), como en `hunger` (`pieces/gertrud/audio/musica-sethron.mp3`, `pieces/hunger/musica.py` en la rama claude/hopeful-ritchie-fko41h).

## Revisión (30-12-2026)
- 171 planos, 1,08 s de media. `sicht.sh` no comprobaba nada en esta pieza (ningún plano declaraba `muss`): ahora `rahm()` declara solo a cada personaje que encuadra, y la nieve (`isPoints`) ya no cuenta como personaje. Con eso, los 171 planos miden de verdad.
- `ordenq`: ningún plano depende de otro. `beweg` y otra herramienta a la vez agotan la memoria: una cada vez.
- Música: `musica.py` (SETHRON): bajadas en «Viermal», colegio, «vier Fingern», «Justin», 21:00, puerta abierta y Mamá; silencios en «Noch ein Schritt», «zitterte», «Warum ich?», «Nichts».

## 30-12 · cierre antes del render
- 172 planos, media 1,07 s, máximo < 2 s. `ordenq` limpio 4/4, `sicht` solo con parciales queridos, gancho comparado con la referencia.
- Mezcla: −13,5 LUFS, pico −1,5; voz sobre el fondo: mediana 12 dB, mínimo 7,4.
- Portadas v3 (`renders/portada-1.png`, `portada-2.png`; se rehacen con `./capa2.sh`).
- Render en 3 sesiones hijas (0–1414, 1414–2828, 2828–4242) y aquí 4242–5523.
- Retoques tras el render (tramos 544-597, 1736-1772, 3165-3370, 3417-3486, 4634-4736, 4791-4833): carta opaca, días de la semana sobre la cabeza, falda de Frau Krüger, techo del dentista.
- **Entregado 30-12**: MP4 5.523 fotogramas (184 s), −13,6 LUFS; versión CRF 24 para que TikTok la acepte (a CRF 20 pesaba 325 MB).
