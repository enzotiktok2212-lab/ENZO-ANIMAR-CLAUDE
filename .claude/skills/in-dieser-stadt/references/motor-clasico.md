# Motor clásico («vivo»)

Para vídeos nuevos usa [motor-actual.md](motor-actual.md). Esto sirve para retocar piezas anteriores al 24-12-2026 o aprovechar sus mundos.

Copia que funciona: `../motor/clasico/` (de `schach`, 22-12-2026). Se crea con `nueva-pieza.sh <nombre> clasico`. `main.js` se arma con `main_head.js` + `main_tail.js` y los planos `src/p/*.js` (`python3 armar.py`).

Diferencias al trabajar con él: los personajes se colocan con `put` y se mueven con `actuar` + `GEST`; la cara se cambia con `cara(ch, T, { expr })`; la cámara se pone a mano con `orbit/onBody/onFace/cm` (no encuadra sola: revisa más); las nubes sueltas y el humo hay que ocultarlos en la pasada de AO.

- **HDRI negros**: diez archivos de `recursos/hdri/ph/` están vacíos (lista en `recursos/LEEME.md`) y no iluminan. No los uses en escenas nuevas.

## A. Un plano
```js
// shot(t0, transición, zoom, fn, sfx)
// t0 = segundo en que empieza la palabra (words.json). El plano dura hasta el t0 del siguiente.
// transición: 'Z' zoom · 'W' barrido horizontal · 'S' deslizar vertical · 'F' destello · 'R' giro · 'I' iris · 'C' golpe
// zoom: null | 'punch' (golpe rápido + impacto) | 'slow' (zoom lento + riser + viñeta + golpe al final)
// L = { lt: tiempo local s, k: 0→1 del plano, T: tiempo absoluto, t0 }
// sfx = [[momento 0→1 del plano, 'nombre_efecto', volumen]]
shot(8.93, 'C', null, L => {
  stSet({ night: true, c: V(0, 0, 20) });                 // escenario + luz + sombras centradas en c
  put(lotta, 4, 0, 22, -.2);                               // personaje (x, y, z, giro)
  actuar(lotta, 0, [[0, { aRx: 1.5, aRe: .4, aLx: .3 }]], { T: L.T });  // pose (brazos en radianes)
  grin(lotta, L.T);                                        // cara
  inHand(KUG[0], lotta, 'R', [.4, -.1, .6], .9);           // objeto en la mano
  onBody(lotta, 13, .25, .08, 40, L.k, 11.5, null, 2.6);   // cámara: se acerca de 13 a 11,5 (empuje)
  badge('green', 'BEREIT', W / 2, H * .2, clamp((L.lt - .1) / .25));   // texto 2D que hace pop
}, [[.1, 'sparkle', .8], [.3, 'ding_good', .6]]);
```
Encima de cada `shot` va un comentario con la frase y lo que se ve: `// 7 «Grün heißt bereit.» Lotta enseña una bola verde…`. Es la lista de planos y lo que se revisa.

## B. Cámara (todos los planos se mueven)
| función | uso |
|---|---|
| `cm([px,py,pz, tx,ty,tz, fov], [..fin..], L.k, easing)` | movimiento libre de A a B (grúa, travelling, zoom de FOV) |
| `onBody(ch, dist, yaw, pitch, fov, L.k, dist2, yaw2, dy)` | plano de cuerpo entero/medio que se acerca (dist→dist2) u orbita (yaw→yaw2) |
| `onFace(ch, dist, dy, side, fov, L.k, dist2)` | primer plano frontal a la cara (según el giro del personaje) |
| `orbit(c, d, yaw, pitch, fov)` / `orb(L.k, c0, c1, [d,yaw,pitch,fov], [...])` | órbita; deja el centro al ~42 % de la altura |

Recetas:
- **Gancho**: plano abierto de la ciudad viva con **golpe de zoom** (`'Z'`) y `cm` que avanza hacia lo principal con `easeOut`; la regla **ya se ve** en el fotograma 0.
- **Revelación**: `'slow'` + `cm` de lejos a muy cerca con `easeIn`; el plano siguiente con `'punch'` y `'F'`.
- **Empuje suave** (por defecto): acercarse un 8–15 % durante el plano.
- **Grúa**: subir la cámara y el objetivo (árbol, torre) — `cm([0,6,46,0,8,0,52],[0,30,50,0,34,0,50], L.k)`.
- **Vertical estrecho**: el sujeto casi en el eje de la cámara; dos personajes enfrentados → cámara de lado o alta.
- **Nunca**: cámara dentro de casas/coches/árboles, detrás de la cabeza, ni dos encuadres iguales seguidos.

## C. Personajes
- `put(ch, x, y, z, ry)` — `ry` apuntando a cámara para que se vea la cara (`faceTo`). Nadie de espaldas sin motivo.
- **Poses** `actuar(ch, lt, [[t, pose, {dur}]], {T})` con `GEST`: `idle shock hands_head hands_face cheer point point_l shrug recoil lean_in slump think cross phone phone_look reach push hold fists facepalm brace cower sneak knock listen hug_self wave`, o articulación a mano: `{lean, twist, headX/Y/Z, aLx/aLz/aLe, aRx/aRz/aRe, lLx, lLk, lRx, lRk, hipY, crouch}`. Se pueden mezclar: `{ ...GEST.push, lean: .5 }`.
- **Caras** `cara(ch, T, { expr, eyes, mouth })` con `expr`: `happy sad shock angry smug worried tired determined sus cry scared warm grin talk`; atajos `talk(ch,T,a,b)` (boca sincronizada con las palabras entre a y b), `grin`, `laughF`.
- **Caminar/correr** `walk(c, L, x0, z0, ry, vel, i, expr)` o `caminar(...)`; saltitos con `Math.abs(Math.sin(L.T*7+i))*.3` en y.
- **Cada personaje hace una acción concreta** que ilustra la frase. Ropa/pelo/piel/accesorio distintos (pelo 3D: `loadPelos` + `ponPelo`).
- Multitudes: **solo extras Roblox reales** (`makeExtra`, `crowdAt`, `treeCrowd`), nunca bloques instanciados simples.

## D. Física y efectos (añadir un poco más en cada vídeo)
`confetti(c, L.t0, L.T, n)`, `confRain`, `dust`, `fw(L, [[t0,x,y,z,escala,color]])` (fuegos), `trail` (estela de cohete), `breath` (vaho), `giftRain`/monedas que caen y **rebotan**, lluvia de billetes + caja registradora (dinero), humo de vape (ocultarlo en el pase AO), caídas con rebote, telas/pelo que se mueven, empujones con reacción.

## E. Texto 2D en pantalla (todo en alemán)
- **Ojo en primeros planos**: a `H*.2` el cartel cae justo sobre la cara: ahí ponlo a `H*.1` o a `H*.62`, o aleja la cámara.
- `badge(kind, texto, x, y, k)` con `kind` = `big red green gold cyan num tag bubble q heart`. Siempre a `H*.15–.3` (arriba) o `H*.62` — **nunca tapando caras** ni la franja del subtítulo (74 %).
- `badge3(kind, texto, posición3D, k)` pegado a algo del mundo; `bubble(ch, texto, k)` bocadillo sobre un personaje.
- **Todo número dicho aparece** (cartel, contador en el pecho, móvil, pop-up `1460 NÄCHTE`, `4 JAHRE`).
- Subtítulo: lo pinta el motor solo (una palabra, `#E2FD07`, contorno negro, pop 20→112→100 % en 3 fotogramas).


## F. Archivos

| archivo | qué tiene |
|---|---|
| `engine.js` | `W=1080,H=1920,FPS=30`, `makeRenderer`, `makeComposer` (bloom, grade: `vig, flash, sat, sharp, lift, sepia, blurAmt, dir`), `character()` articulado (cadera, columna, cuello, hombros, codos, manos, rodillas), `applyPose(ch, {lean,twist,headX/Y/Z,aLx/aLz/aLe,aRx/aRz/aRe,lLx,lLk,lRx,lRk,hipY,crouch,sx})`, `box/cyl/sphere/textPlane/canvasTex/mat`, `outline`, `RNG, lerp, clamp, easeIn/Out/InOut, spring`, `walkPose/runPose/idlePose` |
| `vivo.js` | caras del kit (`loadKitFaces`, `kitFace(ch,'kid'|'hero'|'girl'|'plain'|'mustache'|'villain')`, `EYE`, `MOUTH`, `kitLips`), `GEST` (shock, cheer, point, shrug, cower, sneak, listen, facepalm, think, cross, hold…), `actuar(ch, lt, [[t, pose, {dur}]], {T, extra})`, `caminar(ch, lt, {x,z,ry,speed,run,accel,stopAt,T,extra})`, `saltar`, `shiver`, `aire`, `bandada`, `camaraEnMano` |
| `props.js` | `mk(scene, spec, acc)`, peinados `hairS`, accesorios (`glasses, mustache, cap, shades, headphones…`), `tree, lamp, bench, rathaus, fountain, skyscraper, building` |
| `gort.js` | **Hufenbach** (pueblo alemán de entramado: plaza, Rathaus con cúpula, cafés, fuente, carretera, casa familiar con ventana y cortinas, bloque), `townhouse(parent,x,z,wid,floors,ci,rot,{shop})`, `zimmer`, `baeckerei`, `treppe`, vehículos (`taxi, tractor, fireTruck`) |
| `gvolk.js` | reparto reutilizable (`makeKumpel(i)` ×8, `makeLena, makeSie, makeEr, makeKassiererin, makeFahrer, makeOma, makeMayor, makePapa, makeJonas…`) |
| `wsets.js / svsets.js / hsets.js / gsets.js` | escenarios de piezas anteriores (calle ORT, Bolzplatz, estadio, salón de fiestas, Knast, celda, Apotheke, Drogerie, sótano, puente y Bahnhof, `crowd()` instanciada, `polizei/fleet/polDrone/polDog`, `wurstWagen`, `boxPile`, `numSprite/numTex`) |
| `main.js` | escena, luces, `day/sunset/night/inside`, `hideAll`, `put/show/attach`, cámara, capa 2D, subtítulos, transiciones, `CUES` |
| `p/a.js…d.js` | los planos; `armar.py` los inserta en `//@@PLANOS@@` → `index.js` |
| `p/z_cover.js` | `window.renderCover(v)` para las portadas |

## G. Personajes del clásico

### 2. Construir con `mk(scene, spec, [accesorios])`
```js
export function makeTheo(scene) {
  const o = mk(scene, S({
    seed: 9601, scale: .8,                         // seed único (parpadeo y balanceo distintos); tamaño
    skin: 0xfadcc8,                                // piel (varía tonos en el reparto)
    shirt: 0x1a6a7a, shirt2: 0x1a6a7a, cuffs: 0x0e4a56,   // torso, mangas, puños
    pants: 0x6a6e78, shoes: 0x5a3a22, sole: 0x2a1a10, gloves: 0xd8202a,
    hair: 0xb07a4a, hairBuild: hairS(0xb07a4a, 'fringe'),  // pelo de bloques (o pelo 3D, §4)
    torsoDetail: puffer(0x1a7a8a),                 // ropa detallada encima del torso
    face: { iris: '#4a7aa8', browColor: '#9a6a3a', blush: 1, freckles: 1 } }),
    [o => { o.props.helmet = bikeHelmet(o.head); }]);   // accesorios (se guardan en o.props)
  scarf(o, 0xffd23f, 0x2a6ad8); return o; }
```
Campos del `spec`: `seed scale skin shirt shirt2 shirtMap cuffs sleeveShort pants shorts socks shoes sole belt noBelt gloves skirt apron apronBow hair hairBuild headScale torsoDetail face`.

### 3. Ropa con detalle (lo que más sube la calidad)
- **Texturas de tela por canvas** (`canvasTex`): rayas (`stripesT`), acolchado (`quiltT`), punto (`knitT`), cuadros, estampados. Con `M(textura)`.
- **`torsoDetail`** = piezas encima del torso: cremallera, solapas, abrigo abierto con camiseta (`openCoat`), botones, bolsillos, cinturón con hebilla, banda de alcalde, delantal, logos inventados.
- Prendas: bufanda con puntas (`scarf`), gorro con pompón (`beanie`), orejeras, falda/Dirndl (`skirt`, `apron`), pantalón corto + calcetines, guantes.
- Ropa estampada tipo Roblox: `recursos/roblox/outfits/*/shirt.webp|pants.webp` como `shirtMap`.
- Materiales: plástico satinado (roughness .5–.7); cascos/joyas con `MeshPhysicalMaterial` y clearcoat; piel/lana roughness 1.

### 4. Pelo
- De bloques: `hairS(color, estilo)` con `plain spiky fringe swoop curly long pony bun bald`; extras `pigtails`, `ponyTail`, `bun`.
- **3D de verdad (mejor)**: `await loadPelos()` y `ponPelo(ch, id, { tint, y, scale })` con 28 mallas (`recursos/roblox/hair/`: despeinado, liso, flequillo, punk, melena rubia, skater…). Pon `hairBuild: () => {}` para quitar el de bloques.
- Gorros/cascos tapan el pelo: deja asomar un mechón.

### 5. Caras
- **Cara dibujada** (`face`): `iris browColor brows browY eyes eyeY lid look mouth mouthY lips blush freckles bags skin`.
- **Caras del kit** (`kitFace(ch, estilo)`): `plain hero girl kid mustache villain hero_blood` (`src/caras/*_eyes.png`, `*_mouth.png`).
- **Decals Roblox** extra: `recursos/roblox/faces/` (Angry, Blush, TearDrop, AngryBlink…).
- En cada plano: `cara(ch, T, { expr })` con `happy sad shock angry smug worried tired determined sus cry scared warm grin talk`; ojos `normal wide half closed happy squint side_l side_r terror`; bocas `flat smile open_smile laugh frown o talk talk_wide grimace`. La emoción **cambia con la frase**.
- Hablar: `talk(ch, T, a, b)`. Parpadeo y miradas: automáticos (`eyesAlive`).

