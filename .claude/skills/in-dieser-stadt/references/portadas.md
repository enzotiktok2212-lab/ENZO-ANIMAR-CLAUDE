# Portadas, descripción y comentario

## Portadas: dos por vídeo
`src/cover/z_cover.js` → `python3 armar_cover.py && node cover.mjs 0,1` → `renders/portada-1.png` y `-2.png`. Ejemplos: las `portada-*.jpg` de `../ejemplos/`.

## Instrucciones del usuario (29-12-2026, `zwillinge`): léelas antes de diseñar
1. **Que no todas sean iguales**: «si todas van a ser iguales va a parecer muy repetitivo». Cambia en cada vídeo, y entre la 1 y la 2, el escenario, la composición (dos planos de profundidad, uno solo con fondo épico, pantalla partida, vista desde abajo…), la hora y el color de la luz, la pose y las letras. Pon antes juntas las portadas de los últimos 6 vídeos y no repitas ninguna de esas cosas.
2. **La ilustración sale del tema del vídeo**, nunca «una escena algo random». Prueba: ¿se ve la regla o el conflicto de ESTE vídeo sin leer?
3. **Muy detallada, el fondo también**: decorado completo y reconocible, con objetos del tema; desenfoque suave (2–3 px), no una mancha.
4. **Buenas sombras e iluminación**: una luz principal con dirección (foco, fuego, luna, ventana), sombras proyectadas, contraluz de otro color en el pelo y los hombros, y fondo más oscuro que los protagonistas. Nada de luz plana.
5. **Se puede crear desde cero**: la portada no tiene que ser un plano ni un decorado del vídeo; monta una escena solo para ella.
6. **La estructura base se mantiene**: título limpio de dos líneas arriba (y≈380–740), personajes grandes debajo, sin cortar por los lados. Rechazadas aquí: personajes torcidos y cortados, burbujas verdes que parecían vómito, letras de dos colores vivos con borde blanco grueso.

**La receta que gusta** (tras varios rechazos en `blume`):
- **Un protagonista grande y nítido**: cara bonita, ojos grandes y abiertos. Nada de ancianos raros ni ojos entrecerrados. Mira antes una hoja con las caras de todo el reparto.
- **La imagen cuenta la historia sin leer**: 2 personas nítidas que reaccionan al objeto (una lo señala, otra se asusta) o una nube de pensamiento con él. Fondo desenfocado detrás.
- **La portada tiene que explicar de qué va el vídeo** (pedido el 28-12-2026 en `sorry`). Prueba: alguien que no sabe nada debe poder contar la situación con solo la imagen y el texto. Quién + qué hace + a quién: «JEDER BEWIRFT DEN RIESEN!» con uno lanzando, el gigante llorando por el golpe y el niño con su piedra «Sorry». Rechazadas por no explicar nada: «TRIFF DEN RIESEN!» (ambigua) y «EINER FEHLT!» (solo se entiende al acabar el vídeo).
- **Texto e imagen tienen que explicar de qué trata el vídeo** a quien no sabe nada (en `kerzen` rechazó «1 KERZE = 1 JAHR» y «WOHIN SCHWIMMT ER?» con el gato solo: «tienes que explicar de qué trata el video», también en lo visual). Una portada enseña la **regla** en acción (quién da, quién recibe, placas −10 / +10 JAHRE) y la otra el **conflicto** del protagonista («ER HAT 7 LEBEN, ICH 1 WOCHE!», con un cabo de vela frente a siete enteras). Prueba: tapa el texto y mira si se entiende; tapa la imagen y lee si se entiende. Sin destripar el giro.
- **Texto muy directo**: dice la regla, 2 líneas y ≤5 palabras. «UMRUNDET = DEINS!», «WER RETTET, VERGISST ES!»
- **Letras propias en cada vídeo, y distintas entre las 2 portadas** (el usuario se quejó: «todo el tiempo el color de las letras es el mismo y el mismo estilo»). Prohibido repetir la fórmula línea blanca + línea dorada en `Bowlby One`. La letra sale del tema: fuente, color, material y colocación. Ejemplos en `haelfte`: media palabra de cubos de hierba y media de plástico rojo (`partido`), y letras de hielo que crecen como si se acercaran (`naeher`). Antes de diseñarlas, mira juntas las portadas de los últimos vídeos y no repitas ni fuente ni colores.
- **Letra limpia, nada de disfraces** (en `kerzen` rechazó las letras de cera que gotea y las atigradas: «esas fuentes de texto están horribles»). Fuente gorda y sencilla (`Lilita`, `Lucky`, `Paytone`, `Rubik`), colores casi planos sacados de la escena, contorno liso y relieve corto. La variedad viene del color y de la fuente, no de goteos, rayas ni texturas. Función `klar()` en `motor/modulos/kerzen/z_cover.js`. Prueba antes 5–6 fuentes juntas sobre el fondo sin texto.
- **Letras sueltas, nunca metidas en una caja, etiqueta o panel**, ni imitando LED o rotulador: las rechazó en `enzo`. Lo que se hizo después: letra gorda en relieve con degradado, borde blanco y borde oscuro (`letras()` en `motor/modulos/enzo/z_cover.js`).
- **Que se lea**: letra clara y viva → borde oscuro y grueso; letra oscura o muy saturada → borde blanco. Verde o marrón claro sobre blanco no se lee (lo rechazó). Con textura, poco moteado.
- **Letra alta y gruesa, no ancha** (rechazó `Chango` y `Sigmar` en `aufzug`: «no se lee bien»). Las fuentes anchas se encogen con las palabras alemanas largas. Usa `Anton` o `Lucky`, cada línea a casi todo el ancho y con mayúsculas de ≥150 px (sobre 1080); si no cabe, acorta la frase. El texto dice la premisa a quien no ha visto el vídeo.
- **Todo entre y = 300 y 1500**, con aire libre arriba y abajo: TikTok tapa esas zonas y el perfil recorta a 3:4.
- Escena propia, no un fotograma del vídeo. Colores vivos, algo de viñeta, sin destripar el final.
- Evita los collages con mucha gente y los círculos rojos.

Compruébalas en miniatura (~120 px de ancho) y en recorte 3:4.

## Descripción (`tiktok.md`)
- Empieza por «In dieser Stadt…», cuenta la regla y deja la intriga abierta. Sin destripar. 1–3 emojis.
- `#indieserstadt #storytime #roblox #animation` + 1–2 del tema.
- **Comentario fijado**: un detalle gracioso o una pista para verlo otra vez («Schau beim zweiten Mal genau hin, wer im Eis ein Spiegelbild hat»). Sin spoiler. Aquí sí puede ir una pregunta.
- Todo con su traducción al español debajo, y el texto de cada portada también.

**Pedido en `pfeile`**: la cabeza del protagonista queda cerca del título (sin hueco vacío en medio), con el objeto repetido muchas veces a su alrededor y estelas de velocidad; puede pasar por debajo de las letras.

## Aprendido en `morgen` (28-12-2026)
Dos personajes mirando a cámara y un número no explican nada: el usuario la rechazó («no da a entender de qué trata el vídeo»). La imagen tiene que mostrar **la acción y el conflicto**: quién quiere qué y quién se lo niega (él de rodillas con el girasol, ella de brazos cruzados), con algo que cuente la repetición o la regla (el montón de girasoles) y, si ayuda, un bocadillo con un icono. El texto completa la frase con las dos mitades del conflicto («412× GEFRAGT, NIE EIN JA!»).
- Ningún rótulo del decorado detrás del texto de la portada: se oculta (en `gemeos`, el cartel de la barraca asomaba entre las dos líneas).

## Aprendido en `gemeos` (29-12-2026)
Rechazadas «EU COMO LIMÃO, ELA SENTE!» (naranja + turquesa con doble borde) y «ELA AMA, EU FICO VERMELHO!» (rosa + crema): «malos su color y estilo, y que diga de qué trata y que tenga más saturación». Lo que se hizo (falta saber si le gustan):
- **El texto dice la regla general** («MINHA GÊMEA SENTE TUDO!», «EU SINTO TUDO QUE ELA SENTE!»), no un ejemplo suelto; el ejemplo lo pone la imagen.
- **Causa y efecto en dos sitios a la vez**: pantalla partida con línea de luz en diagonal (`partes` en `motor/modulos/gemeos/z_cover.js`: una función por mitad). En la otra, corazones que van de ella a él.
- **Un color por línea y un solo borde grueso**: blanco sobre rojo + rojo sobre blanco (`Londrina`), amarillo sobre morado (`Anton`). Nada de borde blanco y otro oscuro a la vez.
- **Saturación al componer**: `saturate(1.5) contrast(1.06)` en el fondo y `saturate(1.42) contrast(1.07)` en los personajes; cielo gris → degradado morado-rosa-naranja en modo `overlay`.
- `SEM=1 ./capas.sh hoja.jpg` saca las portadas sin texto, para probar 6 fuentes y colores encima antes de elegir. `semLetras()` esconde los carteles del decorado. Los focos con sombra muy cerca de la cara dibujan anillos: `castShadow = false`.
- **Aire arriba y abajo**: en `desafio` el usuario devolvió la primera portada porque el título empezaba en y≈250 y las cartas llegaban a y≈1850. Lo que se hizo después: título desde y≈380 y personajes con sus objetos hasta y≈1550 (los pies, hasta 1720), con techo y suelo visibles. Y quitar del fondo cualquier cartel que repita el título.

## Aprendido en `achou` (29-12-2026)
Rechazadas «MEU PAI DISSE: É BRINCADEIRA!» (blanco + turquesa) y «A PORTA SÓ FECHA POR FORA!» (blanco + naranja): «no me gustan los colores de sus textos, lo ilustrado tiene que ser más bonito, más emotivo, o que diga de qué trata el vídeo, y el texto también». Lo que se hizo (falta saber si le gustan):
- **Una imagen que emociona y cuenta el conflicto sin leer**: (1) corte de la puerta: fuera, el padre arrodillado y llorando; dentro, el niño riendo; las dos palmas en el mismo punto y en la pared el dibujo de los dos. (2) el padre, detrás, le tapa los ojos al niño que ríe, mientras él llora y el misil cae.
- **El texto dice lo que hizo el personaje**: «MEU PAI FICOU LÁ FORA POR MIM» (`Lucky`, amarillo + blanco, borde morado) y «PAPAI FINGIU QUE ERA BRINCADEIRA!» (`Anton`, blanco con borde rojo + rojo con borde blanco).
- **Contraste de color entre los dos mundos**: exterior violeta o azul frío (`hue-rotate` al componer el fondo) contra luz cálida dentro. El fondo todo rojo se comía las caras y los magentas puros quedaban chillones.
- `./capa2.sh carpeta hoja.jpg` hace las dos a la vez (~1 min); `letras.mjs` prueba varias fuentes y colores sobre las portadas sin texto (`SEM=1`).
- Lo hecho con `InstancedMesh` de colores (barba) desaparecía del recorte nítido: `maske()` quita `instanceColor`. La hierba y el suelo se ocultan en la pasada nítida (`SOFUNDO`). `noFundo(px, py, D)` coloca un objeto 3D en un punto de la pantalla; `sobe(dy, D)` sube la escena dy píxeles.
- **Pelo con grano en la portada**: el relieve de `haarStil` se calcula por píxel y con focos fuertes sale a rayas. `haarGlatt()` (en `motor/modulos/tutorial/z_cover.js`) lo deja liso y sedoso; se llama dentro de `renderCover`, cuando el pelo ya está cargado.

## Letra que vale (corregido en `pflicht`, 29-12-2026)
El usuario rechazó «MIT 18 LEUCHTET» en azul + «DEIN GEHEIMNIS!» en amarillo, y blanco + rojo, los dos con reborde blanco y letras estiradas a lo alto («no me gusta su estilo ni color»). La receta, igual que en las portadas aprobadas de `platz`:
- Línea 1 **blanca lisa**, línea 2 de **un solo color** sacado de la escena (verde lima de neón, dorado de bombilla…), con degradado corto.
- **Un único borde oscuro** del tono del fondo y relieve corto. Nunca reborde blanco ni letras deformadas.
- Fuentes gruesas y sencillas; cada portada, la suya. `letra()` en `motor/modulos/tutorial/z_cover.js`. Fuente nueva: `Passion` (Passion One).
- Antes de empezar una portada, mira si otra rama tiene un `portadas.md` más nuevo: las instrucciones del 29-12 estaban en la rama de otro chat y no se leyeron.
- **Otra letra Y otro sitio** (pedido en `tutorial`, 29-12-2026: «que la fuente sea algo diferente a las demás portadas y que esté ubicado en otra parte»). El título no va siempre arriba: puede ir **abajo**, en el suelo vacío bajo los pies (`y` 1345 y 1500, sin tapar a nadie), o **a un lado** («40 / JAHRE» enorme a la izquierda, protagonista a la derecha y la última palabra abajo). Esto manda sobre el punto 6 de arriba. Se sube el encuadre con `rect: { t: .11, b: .56 }` y el decorado necesita suelo hasta el borde inferior.
- Fuentes nuevas en `motor/modulos/tutorial/fonts/`: `Changa` (Changa One, cuadrada) y `Alfa` (Alfa Slab One, con remates: solo para palabras de ≤9 letras, es ancha). `letra()` admite posición y alineación por línea.
- **Contraste «todos / yo»** (`tutorial`): «ALLE: HUHN / ICH: DRACHE!»; el otro niño abraza su gallina y detrás de mí asoma el dragón. **El número, contado en la imagen**: 40 rayas de tiza en la pared (ocho grupos de cinco) para «40 JAHRE».
## Aprendido en `julia` (29-12-2026)
- «Mini» personajes alrededor de una protagonista normal cuentan que es gigante (`mini()` en `motor/modulos/julia/z_cover.js`: escala .4, volando o señalando). Con `cam()` directa se cuadra mejor que con `rahm`: cabeza de la protagonista justo bajo el título.
- (`julia`, 30-12-2026) **Si el tema ya tuvo un vídeo, mira primero sus portadas** (`git log --all --name-only -- '*portadas/*'`): el usuario rechazó una que repetía la idea de `bumbum` (ella de espaldas + círculo con la ciudad). El texto dice la premisa **directamente**, sin insinuar; la imagen la explica (mapa con alfiler «VOCÊ ESTÁ AQUI», pantalón abierto como casa de muñecas). Naranja con borde blanco junto a morado: «feo».

## Aprendido en `porquinho` (31-12-2026; falta la opinión del usuario)
- El personaje gigante **haciendo** la acción del título (el cerdito se come el móvil: «ESTE VÍDEO SOME EM 2027!», texto abajo, Sigmar) y el objeto que explica la regla sujetado por los dos niños («SEU COMENTÁRIO FICA ATÉ 2027!», texto arriba, Londrina, blanco + verde).
- Cada niño sujeta el objeto con la mano de su lado y levanta la otra: con las dos manos se tapan la cara.
- **Espacio arriba y abajo** (corregido en `porquinho`, y antes en `desafio`): el perfil de TikTok recorta la portada a 3:4 (solo se ve de y 240 a y 1680 en 1080×1920). Todo lo importante (número grande, cara y título) va entre **y 300 y y 1580**. Comprueba siempre el recorte antes de entregar: `im.crop((0, 240, 1080, 1680))`. El usuario la quiere además **más saturada** (`saturate(1.62) contrast(1.08)`).

## Aprendido en `himmelstuer` (31-12-2026)
- El usuario preguntó si las portadas eran buenas y no lo eran: dos muñecos mirando a cámara con «ER: 60 SCHWERTER / ICH: 1 SPLITTER!» no explican nada. Júzgalas así antes de entregarlas.
- Rechazó una mano gigante saliendo del portón: de frente y en escorzo parece un montón de piedras. **Una cara se entiende; una mano o un brazo suelto, no.** Se puso solo la cabeza del gigante (`KO.hals` colgado de `scene`) sobre el azul del portal. También rechazó «TOR AM HIMMEL: EINER MUSS REIN!» (Anton, blanco + amarillo).
- Hecho (falta saber si le gustan): «ICH MUSS DA REIN!» (`Lilita`, blanco + lima) y «100 RIESEN GEGEN MICH!» (`Titan`, blanco + turquesa), título abajo, bajo los pies.

## Aprendido en `cabo` (1-1-2027; falta la opinión del usuario)
- Las hojas que brillan (fuego, rayo, hielo) se pierden sobre una fachada clara de día: escena de noche con luz de relleno cálida, y las hojas mandan.
- La misma idea contada de dos maneras: el que tiene menos que los demás («MINHA ESPADA VEIO SÓ O CABO!», texto arriba, Lucky, blanco + oro) y el poder que eso esconde («ESTE CABO VIRA QUALQUER ESPADA!», abanico de 7 espadas, texto abajo, Passion, blanco + cian).

## Aprendido en `stoere-ich` (2-1-2027; falta la opinión del usuario)
- Gigante detrás y gente delante: primero sale la barriga sin cara. Calcula la distancia para que la cara quede a y≈350–500 (texto abajo) o justo bajo el título (texto arriba).
- Portada de la regla: todos tapándose la boca y el gigante con el pie en el aire («SAG NIEMALS NEIN!», `Lucky`, texto abajo). Portada del conflicto: el gigante se lleva a Enno y mamá estira el brazo («MAMAS NEIN HOLTE DEN RIESEN!», `Passion`, texto arriba).
