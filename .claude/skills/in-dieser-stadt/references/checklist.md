# Lista de comprobación

## Guion
- [ ] Mecánica conservada; situaciones, datos, nombres y ciudad propios
- [ ] Sorpresa cada ≤10 s; sin relleno, preguntas ni llamadas a la acción
- [ ] Traducción y versión de ElevenLabs con etiquetas en todo el texto

## Antes de los planos
- [ ] `words.json` completo y en orden; ≥5 mejoras escritas en `LOG.md`

## Gancho
- [ ] Zoom desde el fotograma 0; la regla y el objeto del título se ven en 0, 0,3 y 0,6 s
- [ ] ~5 escenas en 5 s; comparado con el original, igual de dinámico o más

## Cada plano (al 12, 50 y 88 %)
- [ ] Se ve lo que se dice; el número dicho está en pantalla y en alemán
- [ ] Nadie cortado, tapado, de espaldas, atravesado ni debajo del subtítulo
- [ ] La cámara se mueve y no está dentro de nada, tampoco al principio ni al final del plano
- [ ] Todos hacen algo con todo el cuerpo; la cara cuadra con la frase
- [ ] Carteles fuera de las caras y leídos a tamaño real
- [ ] Nítido, sin quemar; sombra de la cara limpia
- [ ] Ningún plano >2 s; media 1,1–1,25 s; transiciones sobrias
- [ ] No quedan restos del vídeo que se copió (textos, reparto, tiempos)

## Antes del render
- [ ] 3 fotogramas por plano **con AO y a tamaño final**
- [ ] `ordenz.mjs .15,.5,.9` limpio (8 s; `ordenq.mjs` solo si se pinta en lienzos que dependen del plano anterior)
- [ ] Comparado con el último vídeo en 3 planos parecidos: se ve mejor

## Antes de entregar
- [ ] `kontrolle.py`: todos los planos vistos en los fotogramas definitivos; `fallos.py` sin sorpresas
- [ ] Duración del MP4 = `pieza.json`; mezcla ≈ −13,7 LUFS; campanitas cada ≤10 s
- [ ] Portadas en miniatura y recorte 3:4; letras legibles y con fuente y colores distintos a los últimos vídeos y entre sí
- [ ] MP4 + 2 portadas + `tiktok.md` juntos; recordar que escuche la mezcla
- [ ] Código, `LOG.md` y catálogo subidos; ningún MP4, referencia ni captura en el repo

## Aprendido en `morgen`
- Mira la **tira de movimiento** de todos los planos (`node bewegung.mjs <carpeta> 1 N k/4 5`, en 4 partes), no solo fotos: así se vieron taquillas cruzando la cámara y transiciones en el corte equivocado.
- La transición de `shot(t, tr)` es la del **final** de ese plano.
- Primer plano a contraluz (atardecer, noria): adelanta `LAMP` y ponla delante de la cara, o la piel sale marrón rojiza.
- Los relojes del decorado tienen que marcar la hora de la historia.
- Capturas rápidas de tiempos sueltos: `node zeig.mjs salida.jpg t1,t2,… columnas 'se=0' ancho` (`AO=1` para la luz real). Portadas en miniatura y 3:4: `python3 covmini.py salida.jpg`.
- Manos: `node cruza.mjs .4` (3 s) lista las manos que cruzan el pecho o no llegan al objeto. En `greif`, 'L' es la mano del lado −x del propio personaje (a la izquierda de la imagen si mira a cámara). En `desafio` había 25 planos con la mano equivocada y nadie lo veía en las hojas pequeñas.
- Coger algo o a alguien: siempre con la mano del lado donde está (en `zwillinge` salieron 19 planos con el brazo cruzado por delante del cuerpo). Para darse la mano: quien está a la izquierda de la imagen usa 'R' y quien está a la derecha usa 'L'.
- Guirnaldas de luces y cables: lejos de donde se coloca la cámara; una bombilla cerca tapa medio plano.
- Manos oscuras sobre ropa oscura no se ven: guantes claros.
- (`julia`) En un personaje que mira a cámara, la mano 'R' queda a la **derecha de la imagen** (+x) y la 'L' a la izquierda: `node cruza.mjs .4` avisa de brazos cruzados.
- (`julia`) Un grupo de planos seguidos en el mismo decorado se ve monótono: alternar luz, color del decorado y lugar cada 2–3 planos.
- (`julia`) `z` en `rahm`/`qd` es **distancia**: mayor que 1 aleja, menor que 1 acerca. Un plano 'bust' con brazos abiertos necesita z ≥ 1,25 para que no se corten.
- (`julia`) Mira el fotograma 0 en grande **antes** de repartir el render: el pelo tapaba la ciudad del bolsillo y hubo que rehacer el gancho.
- (`julia`) Si la ciudad vive **dentro** de alguien, nada pegado por fuera: personaje entero → zoom rápido hasta el sitio → transición sencilla → la ciudad. Sin efectos intermedios largos.
- [ ] `node sprung.mjs .3` sin saltos de manos mayores de 0,5 (gestos robóticos).
