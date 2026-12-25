# blume — LOG (antes `pusteblume`)
- 25-12-2026: referencia analizada; guion v1 (diente de león) DE / ES / ElevenLabs.
- 25-12-2026: el usuario pide la MISMA flor que el original y dejar «Papa hat Läuse». Guion v2. El deseo final se apoya ahora en el deseo de cumpleaños. Espera aprobación y voz.
- 25-12-2026: guion v3: vuelven el corazón débil y la vecina espía del original; reescrito con conectores de causa y consecuencia (deshalb, denn, weil, also, damit, obwohl, trotzdem), sin abusar. Espera aprobación y voz.
- 25-12-2026: guion v4: más breve a petición del usuario (587 → 485 palabras), mismas pistas y conectores. Espera aprobación y voz.
- 25-12-2026: guion v4 **aprobado**; voz recibida (124,1 s → 114,6 s, 485 palabras, completa). `audio/words.json` listo. El usuario: «usarás el esfuerzo extra, espero una animación buenísima y un estilo visual increíble y cinematográfico».

## Mejoras frente a `herzschlag` (compromiso, antes de empezar)
1. **La luz cuenta la historia**: el vídeo va de la mañana a la noche. 4 cielos nuevos dirigidos (`tools/cielos.sh`: mañana, hora dorada, atardecer en llamas, crepúsculo con estrellas) con cirros, sol grande que se hunde de verdad y nubes iluminadas por él.
2. **Rayos de luz**: haces de sol en cocina, dormitorio y colina, polvo flotando, resplandor alrededor del sol.
3. **Sombras protagonistas**: la sombra de la flor, los conejos de la pared y las sombras larguísimas hasta la ciudad se leen y se mueven.
4. **La flor** como pieza maestra: tallo que crece y se enrosca, hojas, capullo, pétalos finos y translúcidos que se abren uno a uno, polen que brilla.
5. **Gorros de lana de verdad**: canalé tejido, vuelta gruesa, pompón de hebras con física; el pelo asoma por debajo sin atravesarlo.
6. **Ropa moderna nueva** (`mode.js`): sudadera con capucha, camiseta estampada, peto vaquero, delantal, chaqueta de punto, tirantes, zapatillas con cordones que se atan.
7. **Pueblo nuevo** (`stadt.js`): plaza empedrada con fuente, café, tiendas, banderines, torre y la colina del molino al fondo; colina con miles de briznas de hierba al viento, flores, molino y la ciudad encendiéndose abajo.
8. **Cámara de cine**: primeros términos nítidos con paralaje, travellings, contraluces; zooms con motivo, el primero desde el fotograma 0.

## Estado (25-12-2026)
- 95 planos (media 1,22 s) escritos y revisados; abrazo final rehecho (`arm` en `5_huegel.js`: piernas en V, las dos caras visibles). `probe.mjs` prueba variantes de un plano en una sola carga (`window.PQ`); `orden.mjs` + `orden.py` comprueban que ningún plano dependa de lo dibujado antes (importante en el render repartido).
- Portadas: `src/cover/z_cover.js` (1: letras de lana y flor con círculo rojo; 2: el sol es la flor). Sonido: `./ton.sh`. Falta: revisión final, render repartido (`hijo.sh`, 3468 fotogramas), montaje y entrega.
- 25-12-2026, 16:27 UTC: **render repartido lanzado** en 10 sesiones (etiqueta `blume-render`, 347 fotogramas cada una, código del commit `09bd19e`), que suben a `claude/blume-render-1…10`. Aquí: `./recoger.sh` → `python3 kontrolle.py` (mirar todo) → `./finish.sh` → entregar MP4 + 2 portadas + `tiktok.md`. Mezcla: `renders/mezcla-final.wav` (si falta, `./ton.sh`).
- Comparación con `herzschlag` (3 planos parecidos: calle con gente, primer plano, plano general): blume gana en luz (mañana → noche, contraluces), profundidad, texturas de fachadas y lana, y variedad de lugares; el código queda como estaba.
- Las sesiones 9 y 10 no arrancaron (límite de sesiones a la vez): el tramo 10 (3123–3468) se renderiza **aquí** (`./rango.sh 3123 3468 4 116` → `./trozos.sh 3123 3468 renders/partes`); la 9 (2776–3123, session_017B1yBpejLmfckLTcukJ9Fs) se arranca mandándole un mensaje cuando termine otra, o se hace aquí igual.
- 25-12-2026: el usuario preguntó si la flor se ve clara en las primeras escenas: **no se veía** (escena 1 sin flor, 2–3 un capullo pequeño). Corregido en los planos 1–8: flor blanca grande desde el fotograma 0, girada hacia la cámara (`neig`), a media apertura de día (al atardecer se abre del todo: «öffnet sie sich»), y la gente la señala en la escena 1. Se rehacen **solo los fotogramas 0–232**: `./nach.sh 0 232` → `python3 ersetzen.py 0 232`; sonido otra vez con `./ton.sh`.
  Lección para los siguientes: el objeto que da título al vídeo tiene que verse grande en el fotograma 0.
- Revisión con los fotogramas definitivos (planos 8–78): bien; se rehacen además el 18 (abuelo cortado; `./nach.sh 476 528`) y el 28 (palomas delante de Emil; `./nach.sh 844 908`), con `ersetzen.py` para los tres tramos antes de `./finish.sh`.
- También el plano 80 (zapato cortado): `./nach.sh 2780 2842`. Al final: `ersetzen.py` de los 4 tramos (0–232, 476–528, 844–908, 2780–2842) → `./finish.sh`.
- **25-12-2026, 17:10 UTC: ENTREGADO** (`renders/blume.mp4`, 115,6 s, 3468 fotogramas, −13,7 LUFS, pico −2,1 dBTP) con las 2 portadas y `tiktok.md`. Control final: sin negros, congelados ni silencios; uniones de los trozos invisibles.
- 25-12-2026: el usuario **rechazó las dos primeras portadas** (collage con mucha gente, círculo rojo, frase que no contaba el tema). Rehechas en `src/cover/z_cover.js`: un protagonista grande y nítido, fondo desenfocado (máscara en dos capas), Bowlby One blanco + dorado, todo entre y 300 y 1500.
- 25-12-2026: portada 1 rehecha otra vez (al usuario no le gustó la cara del abuelo ni que la imagen no explicara nada): chica sonriente con la flor, un vecino la señala y una vecina llora. Portada 2: nube de pensamiento con la flor y familia horrorizada.
