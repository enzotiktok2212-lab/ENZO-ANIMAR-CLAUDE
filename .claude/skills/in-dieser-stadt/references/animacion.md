# Animación — cómo se construye cada plano (motor three.js del repo)

Código real: `../ejemplos/weihnacht/planos-ejemplo.js` (motor más reciente, 20-12-2026) + `../ejemplos/weihnacht/ayudas-0_h.js`; también `schluck/`, `huss/`, `adrian/`, `kevin/`, `dampfsammler/`. API general: [motor.md](motor.md).

## 1. Montaje de una pieza
1. Copia la **última pieza terminada** (hoy `pieces/weihnacht/`; cadena: `schluck`/`frauenstadt` → `schutzengel` → `ebbe` → `namen` → `wolke` → `tiefsee` → `sommer` → `weihnacht`).
2. Mundo propio en `src/<x>welt.js` (escenarios, atrezo) y reparto en `src/<x>volk.js`. Ayudas del vídeo en `src/p/0_h.js` (`stSet`, `kuSet`… = «poner el escenario X con su luz»).
3. Tiempos por frase (`tiempos.txt`, de `audio/words.json`) → planos en `src/p/a.js … e.js` (≈60 s por archivo) → `python3 armar.py` → `src/index.js`.
4. `DUR` en `main.js`, `render.sh`, `mezclar.sh`, `sfx.py`; puerto propio.

## 2. Un plano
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

## 3. Cámara (todos los planos se mueven)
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

## 4. Personajes
- `put(ch, x, y, z, ry)` — `ry` apuntando a cámara para que se vea la cara (`faceTo`). Nadie de espaldas sin motivo.
- **Poses** `actuar(ch, lt, [[t, pose, {dur}]], {T})` con `GEST`: `idle shock hands_head hands_face cheer point point_l shrug recoil lean_in slump think cross phone phone_look reach push hold fists facepalm brace cower sneak knock listen hug_self wave`, o articulación a mano: `{lean, twist, headX/Y/Z, aLx/aLz/aLe, aRx/aRz/aRe, lLx, lLk, lRx, lRk, hipY, crouch}`. Se pueden mezclar: `{ ...GEST.push, lean: .5 }`.
- **Caras** `cara(ch, T, { expr, eyes, mouth })` con `expr`: `happy sad shock angry smug worried tired determined sus cry scared warm grin talk`; atajos `talk(ch,T,a,b)` (boca sincronizada con las palabras entre a y b), `grin`, `laughF`.
- **Caminar/correr** `walk(c, L, x0, z0, ry, vel, i, expr)` o `caminar(...)`; saltitos con `Math.abs(Math.sin(L.T*7+i))*.3` en y.
- **Cada personaje hace una acción concreta** que ilustra la frase. Ropa/pelo/piel/accesorio distintos (pelo 3D: `loadPelos` + `ponPelo`).
- Multitudes: **solo extras Roblox reales** (`makeExtra`, `crowdAt`, `treeCrowd`), nunca bloques instanciados simples.

## 5. Física y efectos (añadir un poco más en cada vídeo)
`confetti(c, L.t0, L.T, n)`, `confRain`, `dust`, `fw(L, [[t0,x,y,z,escala,color]])` (fuegos), `trail` (estela de cohete), `breath` (vaho), `giftRain`/monedas que caen y **rebotan**, lluvia de billetes + caja registradora (dinero), humo de vape (ocultarlo en el pase AO), caídas con rebote, telas/pelo que se mueven, empujones con reacción.

## 6. Texto 2D en pantalla (todo en alemán)
- **Ojo en primeros planos**: a `H*.2` el cartel cae justo sobre la cara (pasó en `weihnacht`, plano 7 «BEREIT», ver `../ejemplos/weihnacht/fotogramas-motor.jpg`): ahí ponlo a `H*.1` o a `H*.62`, o aleja la cámara.
- `badge(kind, texto, x, y, k)` con `kind` = `big red green gold cyan num tag bubble q heart`. Siempre a `H*.15–.3` (arriba) o `H*.62` — **nunca tapando caras** ni la franja del subtítulo (74 %).
- `badge3(kind, texto, posición3D, k)` pegado a algo del mundo; `bubble(ch, texto, k)` bocadillo sobre un personaje.
- **Todo número dicho aparece** (cartel, contador en el pecho, móvil, pop-up `1460 NÄCHTE`, `4 JAHRE`).
- Subtítulo: lo pinta el motor solo (una palabra, `#E2FD07`, contorno negro, pop 20→112→100 % en 3 fotogramas).

## 7. Transiciones y ritmo
- Cambio de plano cada **1,2–1,3 s**; **4 cambios en los primeros 5 s**; ráfagas de 0,4–0,6 s en estribillos (HUSS, cuentas).
- **Transición distinta en cada corte** (rota Z, W, F, S, R, I, C) — cada una ya trae su efecto de sonido.
- Plano siguiente = **otro entorno u otro ángulo**; lo que se ve = lo que se dice, literal.

## 8. Calidad del render
- URL: `index.html?ss=1.5` (supermuestreo) con AO; `?ao=0`, `?dof=1` opcionales. Rápido: `?ss=1&ao=0` (≈5×).
- Realismo: HDRI del lugar (`loadEnv`), nubes reales (`cloudLayer`), PBR en suelos/tejados/puertas (`pbr`, `pbrMat`, `conPBR`), relieves (`relieve`). Ver `recursos/LEEME.md`.
- Nitidez: nada borroso en lo principal, bloom bajo, nada quemado a blanco, noche no demasiado oscura.

## 9. Revisión y render
- `node mids.mjs http://localhost:<p>/index.html review all .12` y `review60 all .6` → `python3 sheet.py review` → mirar cada hoja (ejemplo: `../ejemplos/schluck/revision-planos.jpg`) con [checklist.md](checklist.md).
- Render: `./render.sh` (4 procesos, idempotente) o repartido: `./rango.sh A B 4` aquí + sesiones hijas con `./trozos.sh` que suben `partes` a `claude/<pieza>-render-N`; luego `./juntar.sh` + `./finish.sh` → `renders/<pieza>.mp4`. `watchdog.sh` relanza si se para.
