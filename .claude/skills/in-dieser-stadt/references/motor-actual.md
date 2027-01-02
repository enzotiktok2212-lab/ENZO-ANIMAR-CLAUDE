# Motor actual (desde `herzschlag`, 24-12-2026; copia de `kreis`, 26-12-2026)

Código en `../motor/actual/src/`. Todo sale **del tiempo**: ningún plano puede depender de lo que se dibujó antes, porque el render se reparte entre máquinas.

| Archivo | Qué tiene |
|---|---|
| `engine.js` | render, AO, bloom, etalonaje, utilidades (`V lerp clamp easeIn/Out/InOut spring RNG canvasTex`) |
| `figur.js` · `gesicht.js` | cuerpo de bloques detallado, telas PBR, pelo · cara continua de 1024 px |
| `leben.js` | poses, muelles, andar, saltar, manos, labios con la voz, inercia de pelo y ropa |
| `himmel.js` + `himmel/` | 4 cielos de nubes precalculados que además iluminan |
| `leute.js` · `besetzung.js` | ropa y accesorios reutilizables, vecinos · reparto del vídeo |
| `stadt.js strasse.js haarburg.js mauerstadt.js huegel.js natur.js` | casas, tiendas, fuente, torre, molino, colina, árboles, hierba |
| `raeume.js zimmer.js` | cocina, pasillo, cuarto, barbería, hospital, gimnasio, plató, ascensor |
| `main.js` | luz, cámara, planos, subtítulos, carteles, transiciones, comprobador de encuadre |
| `welt.js` · `p/0_helfer.js` | mundo y ayudas de este vídeo (se unen a `main.js` con `armar.py`) |

## Un plano
```js
// «Eisdielen»: la heladera ve cómo cierran el aro alrededor de su tienda
shot(wt('Eisdielen') - .1, 'W', '', L => {
  stadt('tag', { az: .6, leben: .5 });                                  // lugar + hora + sol
  steht(eisf, 0, 8, 0, L, [[0, 'winken'], [.4, 'schock']]);             // dónde está y qué hace
  mimik(eisf, L.T, L.lt, [[0, 'froh'], [.4, 'schock']]);                // cara
  rahm([eisf], { yaw: [.25, .05], pitch: .1, fov: 38, z: [1.25, 1.05] }, L);   // cámara
  muss(eisf);                                                            // lo que tiene que verse entero
  sh([0, 0, 8], 16, 200);                                                // sombras nítidas alrededor de este punto
}, [[.4, 'gasp', .6]]);                                                  // efectos: [retraso en s, nombre, volumen]
```
- `shot(segundo, transición, zoom, L => {…}, efectos)`. El plano dura hasta el siguiente. Transición `D`: disolución real entre dos escenas (0,33 s); con la misma cámara en los dos planos, calculada desde `L.T`, una persona se convierte en otra (`achou`: el hijo en el padre 20 años antes, pedido por el usuario).
- `shot(segundo, transición, zoom, L => {…}, efectos)`. El plano dura hasta el siguiente.
- `wt('palabra', nº, después_de)` = segundo en que empieza esa palabra. Úsalo siempre: si cambia la voz, los cortes se recolocan solos.
- `L`: `lt` segundos desde el corte · `k` 0→1 · `T` segundo absoluto · `d` duración.
- `zoom`: `''`, `'slow'` (empuje suave), `'punch'` (golpe de entrada).

**Ojo**: en el motor la transición de un `shot` se aplica al **salir** de ese plano. En `haelfte` se cambió (una línea en `main.js`, tras `S.sort`) para que sea la de entrada.

**Muñecos de otra proporción**: `leben.js` admite `ch.sw` (media distancia entre hombros) y `ch.lw` (entre piernas); así sirven todas las poses.

**Transiciones**: `''` corte · `W` barrido · `S` vertical · `Z` zoom · `F` destello · `B` negro. Especiales, con cuentagotas: `R` giro, `I` iris, `K` nubes, `O` agua, `T` tela, `P` hojas, `X` láminas, `L`/`G` aro rojo/dorado, `H` corazón. Cada una trae ya su sonido.

## Cámara
`rahm(sujetos, opciones, L)` calcula sola la posición para que todo quepa en la zona segura.
- Sujetos: `personaje` (entero) · `[personaje, 'kopf' | 'bust' | 'halb']` · `{x, y, z, w, h, d}` (una caja: objeto, hueco para un cartel…).
- `yaw`, `pitch` (radianes), `fov`, `z` (distancia; **≥ 1 para no cortar nada**), `vs: [x, y]` (descentrar), `roll`. Cada uno admite un número, `[inicio, fin]` o `[inicio, medio, fin]`.
- `in` segundos que tarda, `ab` cuándo empieza, `e` curva, `rect: {l, r, t, b}` cambia la zona segura, `zoom` solo óptico.
- Golpes: `z: schnapp(L, t, de, a)` acercamiento corto · `rueck(L, t, de, a)` retroceso · `flott` curva para acercamientos largos · `stoss(L, t, fuerza)` sacudida.
- Movimiento libre: `cam([x,y,z], [mira x,y,z], fov, giro)`, `cm([px,py,pz,tx,ty,tz,fov], […], L.k)`.

## Actuación
- `steht(c, x, z, ry, L, claves, {y, dazu, koerper, leben})` quieto en un sitio · `spielt(c, L, claves, { bahn })` con recorrido. `ry` 0 = mira a cámara (+z).
- **Claves** `[[segundo, pose, {dur, an}], …]`: las poses se encadenan con muelle y retraso por partes. Encadena **preparación → acción → reacción**, con la acción en la palabra que la nombra.
- **Poses** (`GE`): `ruhe schock kopf backen jubel zeig zeigL hoch achsel zurueck vor denk kreuz huefte pst pstL winken halt hocken schleich lausch umarm trag mund bauch ruf augen schieb faust prahl lauer taschen stramm schlafen liegen`. Se mezclan: `{ ...GE.halt, headY: .3 }`.
- `dazu: t => ({ headY: …, crouch: … })` suma un movimiento propio encima.
- **Andar y correr**: `bahn: weg({ x, z, ry, v, run: true, ab, bis })`. Saltos: `huepf`, `sprung`. Puntillas: `zehen`. Temblor: `zitt(T)`.
- **Manos exactas** sobre el cuerpo, después de actuar: `haende(c, 'backen' | 'mund' | 'kopf' | 'augen' | 'herz' | 'bauch' | 'huefte' | 'ohr' | 'ruf' | 'gebet')`. Agarrar un punto del mundo: `greif(c, 'R', punto)`.
- **Caras** (`mimik`): `ruhig lieb lach froh zu schlaf genuss schock oh angst panik schrei sorge trau wein wut ernst stolz arrogant trotz kampf ekel frag hicks press pst staun`, o números sueltos (`auf` ojos, `ba` cejas, `w/o/c` boca, `rot` rubor). `blick:` a dónde mira (`[x, y]`, punto o personaje). `rede: true` mueve los labios con la voz (atajo `spricht`).
- Mirar a algo: `...zuBlick(c, objetivo)`.
- **Vecinos**: `volk(L, { n, pr: por fila, x, z, dx, K: pose, M: cara })`, `passant(L, i, {…})` pasa por el fondo, `masse()` para cientos.

## Lugar y luz
- `stadt(hora, { az, leben, l })` con `morgen tag spaet abend blau`. `az` = de dónde viene el sol; cámbialo si una sombra cae en la cara. `leben: 0` apaga el fondo en los planos de cara.
- Luz a mano: `licht(cielo, az, { sun, el, env, ex, fog, fill, kante })` con cielos `morgen abend glut nacht`; interiores `innen({ fill, env })`; sol visible y rayos `sonne(altura, radio)`.
- `sh(punto, radio)` en **todos** los planos: 10–14 primer plano, 16–22 grupo, 60+ aéreo.
- Por plano: `VIG` viñeta, `EXPO` exposición, `SATU` saturación, `DARK` oscurecer.

## Texto y efectos
- `badge(tipo, texto, x, y, k)` o `badge2(L, tipo, texto, alto 0–1, segundo)`. Tipos: `rot gelb weiss gruen blau` (letra gorda con contorno) y `schild` (placa). Siempre entre el 10 y el 30 % de alto y fuera de las caras.
- Dibujo libre en 2D: `FX2D.push(c => {…})`, con `proj(V)` para pasar de 3D a pantalla.
- `staub` polvo · `tropfen` gotas · `konfetti` · `flug('brief' | 'feder' | 'blatt', …)` · `welle` onda en el suelo · `puffs` nubes · `glimmer` luciérnagas · `haz` rayos por la ventana · `zone` tiñe de color todo lo que cae dentro · `rennt` corre dejando línea de luz.

## Mundo nuevo
Un módulo `src/<mundo>.js` con `export function baue<Mundo>(sc) { const g = G(sc); …; return { g, … } }`. En `welt.js`: `SETS.MIO = …` y `use('MIO')` en su función de lugar. Devuelve las cajas de las casas en `KISTEN` para que la cámara no las atraviese, y en `weltNull()` devuelve **a su sitio** todo lo que un plano mueva. Persona ≈ 4,7 unidades de alto.

## Parámetros de la página
`?ss=1.5` supermuestreo (por defecto) · `?ss=1&ao=0` rápido para revisar · `?sm=2048` sombras más ligeras.

## Lecciones de `waechter` (27-12-2026)
- **Estado que se queda pegado entre planos**: transparencias (`alpha`), materiales cambiados y `rotation.order` hay que devolverlos en `weltNull` (lista `NULLF`). `ordenq.mjs` lo caza: tiene que salir sin ninguna línea «P».
- **Objetos en la mano**: `halt()` (de pie) y `haelt()` (papel con las dos manos); con las manos a mano salen al revés o tapan las letras.
- **Postes que tapan la cámara** cuando viaja: 3 fotogramas por plano no bastan. Después del render, `python3 saltos.py`; se arregla con `camera.near = 4` en ese plano (se repone solo).
- Mesas, sillas y vallas delante del personaje: esconderlas en ese plano (`ST.TI.visible = false`, `ZAUN = 0`).
- `hijo.sh` monta `src/index.js` él solo (no está en git). Prueba antes en un clon limpio con `PRUEBA=1`.
- Si otra conversación está renderizando, sus hijas ocupan el cupo: las nuevas se crean pero no arrancan. Se reintenta con un mensaje corto a cada una.

## Lecciones de `sorry` (27-12-2026)
- **Palabras repetidas**: `wt('daneben', 2)` puede caer en otra frase (y `wt` busca por comienzo: 'Hau' encuentra 'Hause'). Usa siempre el tercer parámetro: `wt('palabra', 1, segundo)`. Un plano fuera de sitio no da error: solo se ve en las tiras de movimiento (`beweg.sh`), así que hazlas siempre antes del render.
- **Un retoque de última hora también se mira**: antes de lanzar el render, `schau.sh` de cada plano tocado, varios fotogramas. Aquí un cambio sin mirar sacó de cuadro la bola del plano clave.
- **Objeto rápido en un plano de menos de medio segundo**: que esté en cuadro desde el primer fotograma y termine el recorrido antes del corte.
- Dos personajes de tamaños muy distintos: encuadra al gigante y pon al pequeño delante, de espaldas, por encima o por debajo del subtítulo.
- **Regla del usuario (28-12-2026): todo lo que se lanza a un personaje tiene que verse pegar, y el personaje reacciona herido o triste** (nunca sonriendo ni quieto). Receta en `motor/modulos/sorry/p_0_helfer.js`: `steinschlag` / `prallt` (llega, destello `knall`, trozos, rebota), `ruck` (el cuerpo se echa atrás), `leid` (miedo → dolor → pena) y quejido `riese_aua`. El objeto pega en un lado de la cara o en el pecho para que la reacción se vea.
- **Ojos cerrados**: con el párpado de abajo subido (`lu` > 0) quedan en «∩» y parecen risa; para dolor, `lu` negativo y cejas `ba` −1. Un brazo levantado con la mano abierta parece un saludo: para protegerse, brazos encogidos delante del pecho (`SCHUTZ`).

## Lecciones de `kerzen` (27-12-2026)
- **Dos pasadas por fotograma** (`s.fn(L)` dos veces en `renderShot`): las miradas (`blick: personaje`) y la lluvia usan la pose y la cámara de ese mismo fotograma. Sin eso, `ordenq.mjs` da 12 planos distintos según el orden.
- **`./pr.sh hoja.jpg "1-16" ".3 .85" 8 340`**: monta, calcula los segundos de cada plano y reparte la hoja entre 4 navegadores (~35 s por 32 fotogramas). Con `AO=1 SS=1.5` sale en calidad final.
- `wt('palabra')` sin tercer dato coge la **primera** del vídeo y acepta prefijos («Klatschnass» pilla «klatschnassen»): da siempre el segundo desde el que buscar.
- Llamas y otros transparentes grandes: `ao.blendIntensity = 0` en ese plano, o la sombra de contacto dibuja encima lo que hay detrás.
- `aLz` levanta el brazo de lado pero el codo dobla hacia delante: para sacar músculo o tocar algo, `greif()` a un punto.
- Un brazo suelto en primer plano parece cortado: usa el personaje entero y acerca la cámara.

## Pantalla partida: `zwei` (`aufzug`, 27-12-2026)
- `zwei(L, L => {mitad 1}, L => {mitad 2}, { senk: 1 })`: cada mitad es un plano entero con su cámara, luz y reparto. Sin `senk`, arriba/abajo (corte en y 845); con `senk`, izquierda/derecha. Está en `motor/modulos/aufzug/main.js` y necesita su `engine.js`.
- Si la referencia parte la pantalla, **se parte solo en las escenas equivalentes** (petición del usuario); lo demás, a pantalla completa.
- Color y rótulo fijos por mitad (aquí cálido 2024 / azul 2027): se entiende sin leer.
- El subtítulo cae en la mitad de abajo: ahí, caras por encima del 60 % de la mitad.
- Las transiciones con desenfoque (`S`) se rompen con el corte vertical: corte seco. Y nada de destellos blancos (`F`).
- Cada fotograma partido tarda ≈1,5 veces más: al repartir el render, tramos más cortos en esas partes.
- Suelos: dos planos a la misma altura parpadean; deja ≥0,02 entre ellos y alárgalos hasta detrás de la cámara.

## Lecciones de `tutorial` (29-12-2026)
- **`ordenq.mjs` y `rand.mjs` se reparten desde 0**: `0/12 … 11/12`. Con `12/12` no se comprueba nada y sale «limpio» en falso.
- **Los interiores ponen `DRH = 0`**: si no, heredan el giro del último exterior y un poste acaba delante de la cámara.
- Sentado en el suelo (`sitz` con `bein: 'knie'`): `y ≈ .38`. Con `.72` flota. Sobre la plataforma de la sala, los pies van a `y ≈ .42`.
- Un objeto tumbado de punta a la cámara no se ve (la espada parecía clavada): gíralo de lado (`ry ≈ 1.35`) y sube la cámara.
- Primer plano de una cara con corona o gorro: encuadra `'bust'`, no `'kopf'`; si no, el subtítulo cae en la boca.
- Mira 3 fotogramas **definitivos** por plano mientras llega el render (`python3 kontrolle.py renders/k a b`), apunta los fallos y corrígelos juntos al final con `nach.sh` + `ersetzen.py`. No ejecutes `armar.py` mientras se renderiza aquí.

## Lecciones de `platz` (29-12-2026)
- **Sitios locales**: `ort('tal')` y después `A_`, `zeig`, `R_` y `sh_` en coordenadas locales (+z hacia la cámara). Cambia de fondo sin rehacer el plano: un mismo pueblo da siete vistas distintas.
- Terreno con altura: el tope inferior de cámara (`miny`) tiene que seguir al suelo; si no, en la parte baja la cámara sube sola y mira desde arriba.
- Un cartel con un número suelto sobre la cabeza de alguien parece SU número: si la regla va de números, los demás datos van en placa con palabra («NOCH 5 TAGE»).
- Oro y rojo con luz cálida se lavan a color melocotón: baja el color base (`0xc99200`, `0xa8081a`) y sube un poco `hell`, no la lámpara.
- Las tiras de movimiento de 140 planos no caben en 2 min: por tandas de ~8 planos por proceso, y comprueba con `ps` que no quedan navegadores vivos de una tanda anterior (se comen la memoria).

## Lecciones de `hunger` (29-12-2026)
- **174 planos en 182 s** (media 1,04 s, máx. 1,96): hoja a .12 y .55 de cada plano, y después tiras de 5 fotogramas; las tiras sacan lo que la hoja no enseña (farola que cruza al arrancar, personaje que corre hasta tapar la cámara).
- **Un cambio de luz lejos no se nota en móvil** (la ciudad que se apaga): dibuja encima puntos de luz en oleada y oscurece el resto (`stadtLichter`).
- **Plano final con las dos caras visibles**: quien está de espaldas, fuera. El abrazo se ve de frente, con la cabeza del niño en el hombro.
- **Muebles del decorado en grupos ocultables** (`visible = false` en el plano, `weltNull` los devuelve): sillas y copas tapan la mitad de los primeros planos de una mesa.
- En `greif`, 'L' es el lado −x del personaje: si mira a cámara, la izquierda de la imagen. Cruzarlo cruza los brazos.
- `ordenq.mjs` con 174 planos: ~5 min en 4 partes, siempre en segundo plano (con un límite de 2 min se corta y no vale como prueba).
- Tras `ton.sh`: `nivel_mezcla.py renders/mezcla-final.wav audio/voz-nivelada.wav`; frases de una palabra con un golpe encima bajan de +8 dB: retrasa el efecto o bájalo.

## Lecciones de `pflicht` (29-12-2026)
- **Petición del usuario: personajes supremamente detallados**, nunca simples. Listón: `rollen.js` de `pflicht` (cremallera diente a diente, costuras, parches, botones cosidos, llavero y pendientes que cuelgan, puños de punto). Las ayudas `naht tasche uhr rizos handschuh druck ausschnitt` se exportan desde `besetzung.js`.
- **Viñeta según la tensión**: `angst(L, fuerza, color, latidos por segundo)`; roja en el giro malo, azul oscuro en el misterio, ninguna en los recuerdos.
- **Zoom a la velocidad del momento**: `schnapp` (.1–.2 s) en sustos, `rueck` cuando la cara lo entiende, `flott` en lo emotivo y travelling compensado (la cara se queda y el fondo se aleja) solo en el giro. Cada uno con su sonido.
- **No destripar con el atrezo**: el objeto del giro final no puede enseñar su texto antes. La carta que lee el hombre salía legible 30 s antes; ahora hay una copia con el dorso (`KLES`).
- Letreros en tejados: el del vecino tapa el bueno. Hay que esconderlo en ese plano (`frei()`) y ver el letrero desde ≥30 unidades.
- Texto sobre cartas claras: poca luz delante y tinta muy oscura, o el brillo se lo come.
- Un personaje de espaldas o de perfil con melena tapa al otro: gira al adulto ~40° hacia la cámara y pon al niño del lado de la cámara.
- La prueba `ordenq.mjs` con 138 planos tarda ~15 min: en segundo plano y con tres procesos.
- Coche y puerta: para que se vea a quien va dentro y al que llama, cámara delante del capó y `wagen(…, { cabrio: 1 })` (quita los postes). De lado, el poste tapa justo la mano que llama.

## Lecciones de `fangen` (30-12-2026)
- **`rahm` apunta solo a quién hay que ver**: cada personaje encuadrado entra en `MUSS` y `sicht.sh` lo comprueba sin escribir nada. Los encuadres parciales llevan `~` (solo visibilidad). Antes salía «(sin muss)» en todo: no se comprobaba nada.
- La nieve (`isPoints`) no cuenta como «fuera de cuadro».
- Mano plana sobre el pecho de otro, vista de frente: el dorso queda hacia la cámara y el pulgar hacia **arriba** con la derecha (la de la izquierda de la imagen al mirar a otro lado, comprobar con `dreh: PI`).
- Tiras con AO y a tamaño completo: 4 procesos con 7 instantes cada uno (~35 s); en uno solo se pasa de 2 min.
- **`noAO` en algo opaco lo vuelve transparente**: la sombra de contacto de lo que hay detrás se pinta encima (la carta dejaba ver el cuerpo). Solo para cosas translúcidas o brillos. En la revisión rápida (`ao=0`) no se ve: saca unos fotogramas con calidad final antes de repartir.
- Falda larga sentada en un banco: atraviesa el asiento; en `decken` se acorta a la mitad al sentarse.

## Lecciones de `doppel` (30-12-2026)
- **Nombres y letras flotando** (`nam`, `wort`): mira el último cuarto del plano, no solo la mitad. Al crecer se salen por los lados, y si suben junto a un techo o una campana quedan cortados por detrás: menos altura y más `z` hacia la cámara.
- **Hoja en la mano** (`zeigS`): sube desde el puño y tapa la cara. Baja la mano unos .7 y adelanta la hoja .4 en `z` para que los dedos no la atraviesen.
- **Primer plano triste**: sin `mund` ni `backen` si la manga lleva rayas (el codo doblado enseña una diana). Cabeza que niega despacio y lágrimas.
- **Comparar tamaños** («klein wie ein Brot»): los dos objetos, del mismo tamaño en pantalla.
- `words.json`: si se fusionan palabras (T-O-M-M-Y), conserva el número de frase; sin él falla `nivel_voz.py`.
- Corrige los planos mientras rinden las hijas: `kontrolle.py` con los trozos que van llegando ya enseña los fotogramas definitivos.

## Lecciones de `deckel` (30-12-2026)
- **La estructura de la referencia es sagrada**: en el guion v2 cambié los dibujos por golpes y el usuario no entendió la historia. Lo que hace la gente tiene que causar lo que pasa al día siguiente. Cambia el mundo, los objetos, los personajes y el giro; no el mecanismo.
- Multitud desde el aire: los muñecos se inclinan hacia atrás para enseñar la cara; si no, solo se ven pelos.
- Una forma recortada (pato, cohete) solo se reconoce si se ve entera y desde muy arriba; en portada, con poca gente dentro y grande.
- Ventanas que se encienden: el material emisivo solo no se nota de lejos; hace falta un halo aditivo por ventana (`FENG`).
- Plano que empieza en negro o con la transición `'B'`: el primer 20 % se pierde. No usarla en frases cortas ni en recuerdos.
- Travelling hacia atrás en una plaza llena: comprueba con `beweg.sh` que la cámara no empieza dentro de la piedra o de un vecino.
- Portada con manos arriba: `greif` a los lados de la cabeza, nunca cruzando la cara; sin piedrecitas ni gotas encima de los ojos.
- **Pelo largo y mirada hacia arriba**: al echar la cabeza atrás, las puntas atravesaban las piernas. `haarStil` (motor común) ya las empuja hacia atrás según `headX`.
- **Gorras**: si el objeto lleva `userData.kappe = 1` y cuelga de `ch.head`, el pelo que quedaría por encima se recorta solo. Así no asoma por la tela.
- **`greif` con el brazo equivocado**: al ver de espaldas a alguien, el brazo del lado derecho de la imagen puede ser el `'L'`. Si el objeto flota, prueba el otro brazo.

## Lecciones de `porquinho` (31-12-2026)
- **Módulos nuevos** en `motor/modulos/porquinho/`: cerdito-caja fuerte con cara (`KG.gesicht({ zu, blick, auf, nick })`), barriga que tiembla al tragar (`wob`), 2027 de carroza con ruedas, ciudad en ladera de `julia` montada para plaza (`baueLadeira`), monedas con mensaje (`moeda`), lluvia de monedas con rebotes (`chuva`, `pula`), lanzamiento con látigo del cuerpo (`JOGA`, `joga`), destellos breves (`brilho`).
- **Manos**: con el personaje de cara a la cámara, `'L'` es la izquierda de la imagen y `'R'` la derecha. El objeto a la izquierda se coge con `'L'`; si no, el brazo cruza la cara.
- **Botes, tazas y mesas delante del personaje**: por debajo de la barbilla (mesa ≈2,2 de alto), o tapan la boca.
- **Luces con color propio** (`INNENL`): al cambiarles color o posición en un plano, devuélvelas en `weltNull`. `ordenq.mjs` marcaba 40 planos por esto.
- `wt()` borraba las letras acentuadas («mãe» = «me»): en portugués usa la versión de esta pieza (`a-zà-ÿ`).
- Un repositorio traído con `--filter=blob:none` baja los archivos de uno en uno al hacer checkout: pide antes todos juntos con `git fetch --stdin`.
## Lecciones de `himmelstuer` (31-12-2026)
- **Gigantes imponentes** (el usuario rechazó los primeros por «muy simples y menos imponentes»): siluetas con cuernos, colmillos y corona; losas irregulares, no cajas; venas y ojos encendidos; metal con cadenas; máscaras de guerra en las rodillas, que es lo que se ve junto a los personajes. Siempre alguien pequeño al lado para la escala.
- **Coherencia entre planos**: lo que alguien sostiene en un plano (el trozo en alto) tiene que seguir en los siguientes hasta que se vea que lo baja.
- Para enseñar algo en alto sin taparse la cara: una sola mano, a un lado (`haelt(c, L, [1.25, 3.5, .7], { nur: 'R' })`), no las dos por encima de la cabeza.
- Nada de rótulos sobre la cara en primeros planos: si el subtítulo ya lo dice, sobra.
- Personaje pequeño delante de un gigante: sube el fov (60 → 70) y baja la mirada de la cámara hasta que su cara quede por encima del 70 % de alto.
- Mano que sale de un fondo con niebla: aleja el fondo (`tief`), o parece cortada.
## Lecciones de `schneekugel` (31-12-2026)
- **Que nadie parezca un robot**: `takt(T, seed, k)` en `motor/modulos/schneekugel/src/main.js` da un pequeño golpe de cabeza, pecho, cadera y brazo en cada palabra de la voz, distinto en cada personaje. `spielt` lo aplica solo (`o.takt` cambia la fuerza). En cuentas atrás y gritos, además saltos (`hups`).
- El usuario pide **60 fps y todo nítido**: pon `"fps": 60` desde el principio (79 s = 4721 fotogramas ≈ 1 h entre 4 máquinas).
- Un número clave (2027) tiene que verse **entero desde el primer fotograma de cada plano**: comprueba el inicio, no solo el centro; ojo con lámparas y pelo delante.
- Los contadores van siempre hacia arriba: repasa el número de todos los planos seguidos (`n` por defecto lo devuelve al inicial).
- Si un plano apaga un objeto (`visible = false`), vuelve a encenderlo en su función de puesta a cero o seguirá apagado el resto del vídeo.
- `cover.mjs` no carga los `src/p/*.js` de los planos: los ayudantes que use una portada se definen en `z_cover.js`.
- **Antes del render, `node sprung.mjs .3`** (7 s, no dibuja): lista las manos, cabezas y cuerpos que saltan de un fotograma al siguiente. Causa típica: `greif` que se enciende de golpe; usa `k: easeInOut(clamp((u - t0 + .13) / .13))` o `lerp` entre los dos objetivos. `feder` (los cambios de pose) ya arranca suave.

## Lecciones de `cabo` (1-1-2027)
- **Módulos nuevos** en `motor/modulos/cabo/`: `espada.js` (nueve hojas con partículas, luz, estela y estallido propios), `orte*.js` (plaza colonial, masmorra, lava, pozo, trío eléctrico…), `p/0_zz_esp.js` y `p/0_zzz_cena.js` (golpes con anticipación, impacto y rebote).
- **Manos fluidas**: el agarre a dos manos (`beid`) es un peso de 0 a 1, no un sí/no. Se entra y se sale en unos 0,13 s.
- **`node errores.mjs`** ejecuta todas las tomas sin dibujar (7 s) y dice cuál falla: pásalo después de cada cambio.
- **Mancha blanca en una cara** = una lámpara puntual a menos de 2 unidades. `ruaO` deja `LAMP` en (0, 3,6, 4): si alguien pasa por ahí, recolócala detrás de él con `lz(LAMP, …)` después de `ruaO`. Las vistas previas pequeñas no lo enseñan; los fotogramas finales sí.
- **Texto dentro del decorado** (pasteles, pancartas, pantallas): comprueba que el subtítulo no le cae encima durante todo el movimiento de cámara, no solo al principio.
- **Memoria**: con 15 GB caben 4 navegadores de render a la vez. Con 8, el sistema mata alguno y faltan fotogramas (`nach.sh` lo dice: «faltan N»).
- Si las sesiones hijas no arrancan por el límite de máquinas, la máquina local avanza desde el final de cada tramo hacia atrás hasta encontrarse con ellas.

## Lecciones de `knochen` (29-12-2026)
- **Petición del usuario: más serio, más nítido y más oscuro, y los monstruos nunca simples.** Lo que se hizo: `SCHARF .85`, `VIG .36`, `SATU 1.10`; hueso envejecido con grietas, musgo, cadenas, cuero remachado, runas que brillan y armadura rota (`tiere.js`, `rollen.js`). La luz de color va detrás o a un lado: si da de frente, el hueso sale naranja o verde liso.
- **El fotograma 0 enseña la regla entera** en un solo objeto hecho para ese plano (carillón `TORG` con las cuatro campanas y el poder de cada una), no un plano general de la plaza.
- Las tiras de movimiento (5 fotogramas por plano) sacaron tres cosas que cruzaban la cámara y que no se veían en las hojas de 2 fotogramas: míralas siempre.
- Una lámpara o viga suelta que estorba: su propio grupo con `dyn` y se esconde en ese plano, con el reinicio en `NULLF`.
- Suelo con foso: el terreno de `umland` también tiene que hundirse (`tief`), o sale hierba dentro del agujero.
- `nivel_mezcla.py renders/mezcla-final.wav audio/voz-nivelada.wav` mide la voz sobre el fondo por frase (≥8 dB). Restar la voz a mano no vale: la mezcla la procesa y la desplaza.

## Lecciones de `stirn` (2-1-2027)
- El usuario lo repitió a mitad del montaje: «la animación y las acciones no pueden ser robóticas ni estáticas ni trabadas». Antes de renderizar: `sprung.mjs .3`, tiras `beweg.sh` de **todos** los planos y, en cada uno, algo que ocurra (un peso que cambia, una reacción escalonada, una mano que hace algo), no solo respiración.
- **`greif()` con `k < 1` viaja en arco** desde donde está la mano: antes cruzaba por el hombro y daba saltos de 3 unidades al llegar. Ya está en `motor/actual/src/leben.js`.
- **Garabatos negros en el cielo encima de una corona o un gorro**: la sombra de contacto (AO) veía el pelo que el gorro recorta. `haarStil` marca ese pelo como `noAO` mientras haya `kappe`.
- **`ordenz.mjs`**: prueba de orden sin dibujar (matrices, materiales, luces, cámara), 111 planos en 8 s. Las luces a 0 no cuentan.
- Paladar, suelo o placa con manchas de otro color al moverse la cámara: dos caras en el mismo plano; separa .05.
- Módulo `motor/modulos/stirn/`: dragón con mandíbula y cola (`drache.js`), coronas y signos de frente (`zeichen.js`), 12 dioses, 11 generales, cueva con techo que se abre, templo en las nubes con piscina.
