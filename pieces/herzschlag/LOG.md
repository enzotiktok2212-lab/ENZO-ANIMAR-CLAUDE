# herzschlag — LOG
- 24-12-2026: guion v1 «Drache» rechazado: el usuario quiere la historia del gigante. Guion v2 (gigante) DE / ES / ElevenLabs. Espera aprobación y voz.
- 24-12-2026: guion v3 a petición del usuario: más corto, más causalidad, mini-ganchos y sorpresa cada <15 s. Sustituye a la v2; espera voz.
- 24-12-2026: el usuario quiere los tags de ElevenLabs en TODO el guion, no solo en gritos y onomatopeyas.
- 24-12-2026: guion v3 **aprobado**; voz recibida (106,75 s → 99,84 s, 401 palabras, completa). `audio/words.json` listo.

## Correcciones del usuario (24-12-2026) — MANDAN
1. Imagen aún más detallada que en vídeos anteriores: personajes, sombras visibles, nitidez, iluminación, cielo.
2. Movimientos coherentes, nunca robóticos; nadie se queda parado en ninguna escena.
3. Transiciones distintas y efectos de sonido dramáticos o de tensión según el momento.
4. Hasta 6 h de trabajo si hace falta: máxima calidad posible.
5. Todo lo importante se ve entero y centrado; nada recortado, nada debajo de los subtítulos ni tapado por ellos. Comprobarlo en TODAS las escenas antes de armar el vídeo.
6. «Realista» no es que parezcan humanos: siguen en su estilo de bloques Roblox, pero mejor hechos (también el gigante).
7. (De `potsdorf`) «va muy rápido»: ~5 escenas en los primeros 5 s, media ≥1,2 s por plano.

8. (13:16) «Acuérdate de los zooms y acercamientos largos como cortos, que sea un poco más interesante; no es necesario que sea parecido al original.» (13:21) «Se tienen que utilizar moderadamente, de la manera correcta, y al principio, en el primer milisegundo, un zoom rápido.» (13:27) «Para que no se vea plano»; permite 3 sesiones hijas más (10 en total).

## Mejoras frente a `verstecken` (compromiso)
1. Cielos con nubes volumétricas precalculadas (panorama HDR propio) que además iluminan la escena (IBL) con el sol en el mismo sitio que las sombras.
2. Personajes nuevos (`figur.js`): tela PBR con costuras, puños y cuello, manos con dedos que agarran y señalan, pies con talón y punta (se ponen de puntillas de verdad), orejas y nariz 3D.
3. Cara continua a 1024 px (`gesicht.js`): mirada, párpados, cejas y boca se interpolan, sin saltos entre dibujos.
4. Movimiento por muelles: peso, retardo, balanceo de pelo y gorro, acción secundaria siempre; nadie quieto.
5. Gigante propio del mismo estilo de bloques, esculpido: jersey de punto, ojos húmedos con párpados, oreja detallada, manos con cinco dedos y uñas, lágrimas.
6. Cámara con encuadre calculado (`rahmen`): los sujetos caen siempre en la zona segura (x 8–92 %, y 16–69 %) y control automático `encuadre.mjs` en todos los planos.
7. Multitud: vecinos Roblox reales horneados e instanciados (cientos en la calle, miles en la vista aérea), con respiración de puntillas sincronizada.

## Producción (24-12-2026)
- 86 planos (media 1,17 s; cortes a 0 / 1,24 / 2,30 / 3,60 / 4,86). Revisión completa en hojas + `pruefe` (recorte, subtítulo, tapado) + `bewegung.mjs` (tiras de 10 fotogramas por plano para ver que nadie se queda quieto).
- Correcciones de la revisión: ciudad y gigante enteros en todas las vistas aéreas; fondos de la piscina con ciudad, dedos y montañas (`trom({d})`); gotas nunca delante de la cara; nadie tapa a nadie en el borde del tambor; sin brillos blancos en suelo y río; carteles por debajo de cortinas, nubes y agua; cortinillas más cortas (5–6 fotogramas por lado).
- P9: el gigante hecho de personas saluda con el brazo. P14: el contador sube de 1× a 12× PRO MINUTE.
- Sonido: `drama.py` (86 capas de tensión y golpes), `riesenstimme.py` (voz grave del gigante bajo «Bruder.» y «HICKS!»), efectos en estéreo que cruzan de lado a lado, ambiente por escenario, 14 campanitas (hueco máx. 9,7 s). `ton.sh` hace toda la cadena.
- Filtros de `sfx.py` acelerados con scipy/numba si están instalados (resultado idéntico); sin ellos usa el bucle de siempre.
- Segundo repaso completo (2 momentos nuevos por plano, 86/86): AO con corte por distancia (`AO(r)` → `fern = r*118`: sin él, las montañas lejanas salen con puntos y aristas negras); borde dorado de la piscina reorientado (`dreh` decide la cara por volumen: los perfiles ABIERTOS que suben y bajan hay que cerrarlos); reborde de madera que tapa los dientes de las tablas; arroyo del prado sin parpadeo (el suelo es plano a su lado); suela del gigante con dibujo y más luz desde abajo (P24).
- Encuadres abiertos para que no se corte nada: P6 (gorro), P11, P37, P41, P50 (mano entera), P51, P57, P61, P63 (dos manos), P70, P84, P86; P18 sin choque con maceta y setas; P69 con más separación (un brazo tapaba a Frieda); P78 sin vecino cortado en la esquina.
- Mejora frente al vídeo anterior: suelo de franela tejida de verdad (sarga con relieve, arrugas, costuras dobles, pelusas, hilos sueltos y migas de galleta), plaza empedrada, piel del pie con poros; paisaje con caminos, 2 puentes, 8 granjas con ovejas, pacas, setos, 4 molinos y 3 veleros que se mueven, montañas con roca.
- 24-12-2026 12:53 UTC: la sesión estuvo cortada de 06:34 a 12:52; se retomó sin perder nada. Tercer repaso (paisaje y suelo nuevos): abiertos P25, P39, P41 y P58; P60 con las dos manos enteras; hueco liso del suelo tapado; nubes de la transición `K` sin las imágenes `puff0` y `puff4`, que están cortadas por arriba.
- **Render REPARTIDO en 7 sesiones hijas** (lo pidió el usuario; 3027 fotogramas, `ss` 1,5). Cada hija: `./hijo.sh N A B` → sube trozos de 109 fotogramas a `claude/herzschlag-render-N` según salen (si se corta, se relanza igual y sigue). Aquí: `./recoger.sh` (los baja a `renders/partes` y saca fotogramas para revisar) → `python3 fallos.py` → `./finish.sh`.
  1 = 0-433 (session_01URfvwacUCmG7arRG2Z8sRY), 2 = 433-866 (session_01URfvwaE7o6FisPFxoZqsiF), 3 = 866-1299 (session_01URfvwYrsa5wsfp3KpvHo3j), 4 = 1299-1732 (session_01URfvwbPaLApEnAnMSTc1pG), 5 = 1732-2165 (session_01URfvwcKihFVrqrzeNBA69Y), 6 = 2165-2598 (session_01URfvwabWucz5c4XMe8ctJX), 7 = 2598-3027 (session_01URfvwb3QPspABPXsKTXDDe).
- Ojo memoria: cada proceso de render ocupa ~2,4 GB; con más de 5 a la vez el sistema los mata (16 GB).
- Color: los trozos y el vídeo final van en BT.709 marcado (comprobado: error medio de color < 0,1); antes salía en BT.601 sin marcar y algunos reproductores lo desviaban.
- **Zooms con motivo (petición 8)**: solo 20 de 86 planos. P1 zoom rápido desde el fotograma 0 (el 0 va nítido; desenfoque de zoom en los 6 siguientes) mientras el gigante cae del cielo, y luego sigue acercándose; P2 acercamiento largo por debajo de la ropa tendida y un vecino espía con un ojo. Corto en los sustos (P22, P35, P49); retroceso en los golpes (P33, P69, P85); largo en tensión o emoción (P2, P25, P28, P36, P40, P52, P68, P78, P80, P84); alejamiento para revelar (P9, P45, P73). El resto, cámara suave. En `main.js`: `schnapp` (corto), `rueck` (retroceso), `flott` (curva del largo) y `zoom:` en `rahm` (solo óptico, para calles con ropa tendida o tejados delante). Regla: z ≥ 1, así nunca se corta nada.
- El río se alarga hasta perderse en las colinas (se veían sus dos puntas); suelo de rayas más grande en P68.
- **Render v2 en 10 sesiones hijas** (trozos en `partes-v2/`; los de `partes-render/` son de la cámara antigua): tramos de 303 fotogramas; 8 = session_01URfvwaT2gF4BJAqkE67Brn, 9 = session_01URfvwZmkHAgCUdJDro4jgA, 10 = session_01URfvwcz9zZbdx9QGMYsUX9 (el resto, las 7 de antes).
- La sesión hija 1 no pudo arrancar (su permiso automático no le dejó traer el código): no se buscó otra vía; su tramo lo hicieron esta sesión (0-101) y las hijas 7 (101-202) y 3 (202-303).
- **Retoques después del render** (vistos en los fotogramas finales): P9 brazo del gigante hecho de personas cortado, P13 vecino delante del cartel EINATMEN/AUSATMEN, P18 las pinzas tapaban un ojo, P23, P26, P31, P34, P38, P51 y P70 una mano, un brazo o el pompón rozaban el borde. Se rehacen solo esos fotogramas: `./nach.sh A B` (aquí) o `./korr.sh N A B` (en una hija) → `./korr-recoger.sh "N A" …` → `python3 ersetzen.py A B` (corta el trozo sin pérdida y mete el nuevo).
- `rand.mjs`: control de márgenes más estricto que `sicht.sh` (también gigante, manos gigantes, Frieda, Pelle, Graf y cartero, aunque no estén en `muss`). Para la próxima: pasarlo ANTES del render.
- **Tres retoques más, vistos en grande**: P4 la oveja estaba dentro del puño (solo se le veían los ojos) → ahora en la punta de los dedos; P5 la mano gigante suelta hacía parecer que tenía tres brazos → sujeta la oveja con su propio brazo derecho, y la cámara mira desde más arriba para que el subtítulo no toque los zapatos; P49 el corazón del fondo se veía como un polígono raro a través del agua → fondo liso (`trom({ ohne: 'sg', glatt: 1 })`), y Frieda enseña las manos. Para la próxima: mirar CADA plano en grande (2 momentos) antes del render, no solo en hojas pequeñas.
- Costuras de los retoques medidas contra el render original: fuera del plano corregido la diferencia es ≈ 0,3 (solo compresión), sin saltos.
- P84: al final del acercamiento la mano del gigante-ciudad rozaba el subtítulo → empieza abierto (los dos cuerpos enteros) y se acerca a las caras con todo más arriba (`rect.b` .58). Control nuevo para siempre: hoja solo con la franja del subtítulo (58-84 % de alto) de los 86 planos en 3 momentos; así se ve de un vistazo si el texto tapa algo.
- **24-12-2026, control final antes de entregar**: 86/86 planos vistos en los fotogramas definitivos (3 momentos cada uno) + franja del subtítulo de todos: nada cortado sin motivo, nada tapado. `fallos.py`: sin parpadeos fuera de las transiciones. 53 trozos, 3027 fotogramas. `finish.sh` → `renders/herzschlag.mp4` (CRF 20, máx. 16 Mbps).
- **ENTREGADO el 24-12-2026, 14:21 UTC**: `renders/herzschlag.mp4` (202,8 MB, 1080×1920, 30 fps, 100,9 s, 3027 fotogramas, −13,7 LUFS, pico −1,9 dBFS; los 3027 fotogramas del MP4 comparados con los revisados: todos en su sitio) + 2 portadas + `tiktok.md`. Pendiente: que el usuario escuche la mezcla; ramas temporales `claude/herzschlag-render-1…10` (solo trozos de vídeo) por borrar si da el visto bueno.
