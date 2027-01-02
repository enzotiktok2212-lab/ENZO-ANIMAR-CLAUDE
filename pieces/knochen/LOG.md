# knochen — LOG
- 1-1-2027: referencia del usuario (@doxjafr, 108 s, inglés): a los 18 se mide el hueso que da el poder; la familia le saca el suyo y se lo da al adoptado; era un sello. La referencia termina sin final (antes de la gala).
- Se conserva: hueso, test a los 18, contrato, operación, sello roto, puñetazo por la espalda, hermana en la puerta, gala, frase de arrodillarse. Propio: abuelo Willi en silla de ruedas, perro salchicha 110, página cuatro, estornudo, la cifra que cae en la gala, el nombre grabado, el abuelo se levanta, cacao.
- Operación: nunca sangre ni cortes a la vista; luz y silueta.
- [x] Guion v1 [ ] aprobación [ ] voz
- El usuario lo quiere en PORTUGUÉS de Brasil («Nesta cidade») y manda él la voz. `roteiro_elevenlabs.txt` (Eleven v3, un bloque) y `roteiro.txt`. Cambios frente al alemán: Enrico, vô Tião = Sebastião, vira-lata, Nescau, pé de manga, y «Cuida bem dele» (él cree que es del Enrico; era del hueso).
- [x] Guion PT v1 [ ] voz del usuario
- v3 PT: el usuario pidió no arrancar con «Nesta cidade» (no hace falta siempre) y acortar. Cierra en «Andando.»

## Petición del usuario durante el montaje (manda sobre lo demás)
- «todo muy detallado y realista»: más detalle y realismo en lugares, materiales (madera, tela, metal, cristal con textura y desgaste), luz y sombra, ropa, objetos y movimiento. Los personajes siguen siendo bloques, con caras, telas y gestos muy trabajados.
- «no esta realista, la prueba de 10 segundos que diste tenía mejor calidad y quiero más» (tras ver las pruebas de lugares): la vara es `vorsatz`; hay que superarla en luz, materiales y personajes. Comparar siempre fotogramas a calidad final (ao=1, ss=2), no pruebas rápidas.
- «ese hueso parece de un perro, tiene que parecerse a una vértebra»: el hueso es una VÉRTEBRA (cuerpo redondo = cuerpo del candado, arco = arco del candado, apófisis a los lados y atrás).
- «cinematográfico, buena calidad, detalle y nitidez»; efectos visuales en escenas concretas (viñeta cuando haya tensión, efectos en golpes y revelaciones); efectos de sonido dramáticos y de tensión.
- Música (dicho por el usuario): MONTAGEM SETHRON.
- «además cambios de escenas, cambios de perspectivas»: 143 planos en 8 lugares; casi ninguno repite ángulo.

## Nombre del render
- Ya hay otro vídeo «knochen» (30-12, ramas `claude/knochen-render-1…7`): no se toca. Este usa `vertebra` en `pieza.json` y las ramas `claude/vertebra-render-N`.

## Mejoras sobre `vorsatz`
1. Viñeta que respira, color frío y latido de cámara en los planos de tensión (`tensao`).
2. Golpes con destello, onda de aire y aberración cromática (`impacto`).
3. Haces de luz y partículas en las revelaciones (`haces`, `glimmer`), y tres miradas de color: oro, violeta y rojo.
4. El hueso es una vértebra modelada con SDF, con chapa, cerradura y nombre grabado, que se convierte en candado.
5. Cuatro capas de sonido dramático (`DRAMA`) además de los efectos.
6. Ocho lugares completos con luz de estudio propia; grada con miles de personas.
7. Columna vertebral que brilla a través de la ropa; espalda, pies y manos actúan en primer plano.

## Fallo que conviene recordar
- Interiores de día sin `sh()`: el sol se quedaba donde lo dejó el plano anterior y el suelo cambiaba de luz entre trozos del render. Ahora `sala`, `gar` y `casa` lo fijan. `diforden.mjs a-i-b` enseña qué piezas cambian.

## Control final (2-1-2027)
- Render completo (9719 fotogramas) con 7 sesiones hijas y esta máquina. Rehechos 23 tramos: manos de canto que parecían un dedo, y 5 encuadres (53,0 · 83,1 · 84,7 · 105,0 · 107,1 s).
- `fallos.py` y `saltos.py`: solo destellos, barridos y fundidos previstos.
- Montaje con `./finish.sh 20`.
