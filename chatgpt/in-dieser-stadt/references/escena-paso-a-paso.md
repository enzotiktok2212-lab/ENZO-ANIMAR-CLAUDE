# Hacer una escena y animar a un personaje, poco a poco

Se construye **por capas y mirando después de cada una**. No escribas 20 planos de golpe: haz uno perfecto, luego tandas de 4–6. El resultado de cada capa está en `ejemplos/fluidez/capas.jpg` (una fila por capa) y el código completo en `ejemplos/fluidez/capas.js`.

Ejemplo: la frase «Der ganze Platz gehört ihm!» (¡La plaza entera es suya!). Marit lo ve y no se lo cree.

## Paso 0 · Escribe el plano en una línea
Antes del código, contesta cinco cosas en un comentario:
```js
// «Der ganze Platz gehört ihm!» · QUIÉN Marit · QUÉ se asusta y señala · DÓNDE la plaza, de tarde · CÁMARA zoom corto a medio cuerpo · REACCIÓN los vecinos detrás
```
Si no puedes escribir QUÉ con un verbo que se vea (señala, salta, agarra, esconde), el plano no vale: «está triste» no se ve, «se tapa la cara y se encoge» sí.

## Paso 1 · Lugar, luz y persona en su sitio
```js
shot(wt('ganze') - .08, '', '', L => {
  stadt('tag', { az: .9, leben: .5 });            // lugar + hora + de dónde viene el sol
  steht(marit, 0, 8, 0, L);                        // x, z, hacia dónde mira (0 = a cámara)
  rahm([marit], { yaw: .1, pitch: .08, fov: 38, z: 1.15 }, L);
  muss(marit);                                     // tiene que verse entera
  sh([0, 0, 8], 12, 200);                          // sombras nítidas aquí
});
```
Mira: ¿se la ve entera, centrada y por encima del subtítulo?, ¿hay ciudad detrás?

## Paso 2 · Bloqueo: tres poses clave
Preparación → acción → reacción. Solo poses, sin tocar la cámara:
```js
steht(marit, 0, 8, 0, L, [[0, 'lausch'], [.18, 'schock', { an: .18, dur: .3 }], [.78, 'zeig', { dur: .32 }]]);
```
- La primera pose ya cuenta algo (`lausch`, escucha). Nunca empieces en `ruhe`.
- La acción cae entre 0,1 y 0,35 s, en la palabra que la nombra.
- La tercera clave llega cuando la segunda se ha asentado: +0,45 a +0,65 s.
- Que las siluetas sean **muy distintas**: brazos dentro → brazos fuera → un brazo largo.

## Paso 3 · La cara, un instante antes
```js
mimik(marit, L.T, L.lt, [[0, 'ruhig'], [.16, 'schock'], [.8, 'panik']], { blick: [.5, .1] });
```
La cara cambia 0,02–0,05 s antes que el cuerpo: primero lo entiende, luego reacciona. Si habla, `rede: true`.

## Paso 4 · Peso y detalle del cuerpo
El motor ya pone respiración, peso en una pierna, hombros e inercia del pelo. Añade encima solo lo que cuente algo:
```js
dazu: t => ({ headY: Math.sin(t * 7) * .3 * clamp(1 - t * 2) })   // niega con la cabeza y se calma
dazu: t => zitt(L.T, .6)                                          // tiembla de miedo
dazu: huepf([.3])                                                 // salto que cae en 0,3 s
bahn: weg({ x: -6, z: 8, ry: 1.57, v: 9, run: true })             // entra corriendo
```
Con objetos: `greif(c, 'R', punto)` después de `steht`, con la mano del lado donde está el objeto.

## Paso 5 · La cámara
Ahora que la acción funciona, la cámara la subraya:
```js
rahm([[marit, 'halb']], { yaw: [.42, .08], pitch: [.14, .05], fov: 38, z: schnapp(L, .2, 2.05, 1.5) }, L);   // 1.5 y no 1.1: con los brazos abiertos hay que dejar sitio a los lados
stoss(L, .3, .5);
```
El `schnapp` empieza en 0,2 s: justo con el susto (0,18). Tabla completa en [fluidez.md](fluidez.md).

## Paso 6 · El mundo responde
```js
volk(L, { n: 4, M: 'schock', pos: i => [[-3.4, 4.2, .3], [3.5, 3.8, -.3], [-5.6, 1.5, .4], [5.8, 1.2, -.4]][i],   // a los lados, nunca tapados por ella
  K: i => [[0, 'ruhe'], [.26 + i * .06, ['kopf', 'schock', 'zeig', 'jubel'][i]]] });
```
Cada vecino reacciona 0,06 s después del anterior y con otro gesto. En planos de cara, apaga el fondo (`leben: 0`).

## Paso 7 · Remate
Polvo, rayitas de sorpresa, viñeta, cartel si se dice un número, y los sonidos:
```js
staub(L, V(0, 0, 8.4), .2, { n: 10, s: .6, r: 1.6 }); blitz(marit, L.lt - .2, .9); VIG = .34;
}, [[0, 'riser_short', .4], [.2, 'gasp', .7], [.2, 'd_hit', .6]]);
```
Uno o dos efectos por plano. El remate no arregla una actuación floja.

## Paso 8 · Comprobar y seguir
```bash
python3 armar.py && node pulso.mjs 1 7      # solo el plano 7
./beweg.sh mv 7 7 8                         # su tira de 8 fotogramas
./schau.sh rv "7" ".1,.5,.9"                # encuadre, subtítulo y tapados
```

## Recetas de acciones

| Acción | Claves del cuerpo | Cámara | Sonido |
|---|---|---|---|
| Susto | `lausch` → `schock` (.15, an .2) → `kopf` | `schnapp` .12 s + `stoss` | `gasp` + `d_hit` |
| Enfado | `kreuz` → `faust` (.2) → `zeig` (.55) | desde abajo, `slow` | `thump` |
| Alegría | `lauer` → `jubel` (.2) + `huepf([.35, .75])` | arco amplio | `crowd` |
| Tristeza | `halt` → `augen` (.35, dur .5), cabeza abajo | `flott`, 1,5 s | casi silencio |
| Secreto | `schleich` → mira a los lados → `pst` (.5) | muy cerca, giro leve | `shh` |
| Presumir | `lauer` → `prahl` (.3, an .16) | desde abajo, `punch` | `d_hit` |
| Correr y frenar | `weg({ run: true, bis: .7 })` + polvo → `zurueck` | travelling con él | `run_cobble`, `rutsch` |
| Recibir un golpe | el objeto llega → `ruck` → `leid` (ayudas de `motor/modulos/sorry/p_0_helfer.js`) | `rueck` + `stoss` | golpe seco |
| Darse cuenta | `denk` → quieto 0,2 s, ojos abiertos → `mund` | `rueck` lento | `riser` que acaba ahí |
| Discutir | A: `zeig` + `rede` · B: `kreuz` → `achsel` | por encima del hombro, alternando | — |

Todas las poses y caras: [motor-actual.md](motor-actual.md).

## Encadenar escenas
- **Acción que cruza el corte**: alguien empieza a girarse en un plano y termina en el siguiente. Es lo que más fluidez da.
- **Misma dirección**: quien corre hacia la derecha sigue hacia la derecha después del corte.
- **Entrar tarde y salir pronto**: empieza con el movimiento ya en marcha y corta antes de que acabe del todo.
- **Contraste**: tras tres planos rápidos, uno que respire.
