# Fluidez y ritmo: que no vaya lento ni parezca un robot

Es la guía más importante. Si un vídeo sale lento o rígido, el fallo está aquí. **No juzgues una animación por una foto**: una foto bonita puede ser un vídeo muerto. Se juzga con `node pulso.mjs` (números) y con `./beweg.sh` (tiras de movimiento), en ese orden.

Abre antes las imágenes de `../ejemplos/fluidez/`: la misma escena en 6 capas (`capas.jpg`), 7 planos reales comentados de cada vídeo (`tira-*.jpg`) y los primeros 26 planos seguidos (`primeros-26-planos-*.jpg`).

## 1. El reloj: números medidos en 15 vídeos entregados

| Qué | Valor real | Límite |
|---|---|---|
| Duración media de un plano | 0,92–1,23 s | 0,90–1,25 s |
| El 80 % de los planos dura | entre 0,6 y 1,5 s | — |
| Plano más largo | 1,6–2,2 s | **2,0 s** |
| Planos en los 5 primeros segundos | 4–7 | mínimo 4 |
| Planos en los 15 primeros segundos | 12–18 | mínimo 12 |
| Planos de un vídeo de 2 min | 105–130 | — |
| Variación entre duraciones | 0,25 (no todos iguales) | mínimo 0,15 |

**Cuántos planos hacen falta = segundos ÷ 1,1.** Un vídeo de 60 s son ~55 planos; de 6 s, 5 o 6. Si has escrito 20 planos para 60 s, el vídeo está sin terminar: no lo alargues, escribe los que faltan.

No todos duran igual. Alterna: corto–corto–medio–corto–largo. Las sorpresas en ráfaga (0,45–0,7 s), la explicación en medio (0,9–1,2 s) y la emoción en largo (1,4–1,9 s).

**Dónde cortar**: en la palabra que nombra lo que aparece, o 0,05–0,16 s antes: `shot(wt('Eisdielen') - .1, …)`. Nunca a mitad de una pausa ni cada X segundos exactos.

## 2. Los zooms y la cámara

La cámara **nunca está quieta**, pero el zoom fuerte lleva motivo. En el vídeo de ejemplo, de 152 planos: 12 con golpe de entrada (`punch`), 20 con empuje suave (`slow`) y 12 con sacudida; el resto se mueve con un arco pequeño (`z` de 1,12 a 1,00). Los vídeos con más tensión (`pflicht`, `tutorial`) usan además 16–21 zooms cortos (`schnapp`).

| Movimiento | Tiempo exacto | Cuándo | Código |
|---|---|---|---|
| Arco suave (el de por defecto) | todo el plano | siempre | `yaw: [.25, .08], z: [1.2, 1.05]` |
| Entrada del vídeo | 0,55 s, frenando | fotograma 0 | `z: [1.95, 1.02], in: .55, e: easeOut` |
| Golpe de entrada | 0,20 s | dato fuerte, objeto nuevo | `shot(t, '', 'punch', …)` |
| Zoom corto a la cara | **0,10–0,16 s**, con un rebote del 2 % | susto, «¡zas!», revelación | `z: schnapp(L, .3, 1.6, 1.06)` |
| Retroceso | **0,13 s** y luego vuelve despacio un 22 % | entender algo, golpe recibido | `z: rueck(L, .3, 1.05, 1.5)` |
| Acercamiento emotivo | 1,2–1,9 s, sin pararse del todo | tristeza, secreto | `e: flott, z: [1.3, 1.02]` |
| Empuje suave | todo el plano, del 103 al 95 % del campo | tensión | `shot(t, '', 'slow', …)` |
| Sacudida | 0,3 s | impacto, solo con golpe | `stoss(L, .3, .6)` |

- Un zoom de 0,8 s en un susto es lo que hace que parezca lento. **Los sustos duran 3–5 fotogramas.**
- Como mucho un zoom fuerte cada 4 planos. Dos seguidos marean.
- Cambia de tamaño y de lado en cada corte: general → cara → detalle → grupo. Dos planos seguidos con el mismo encuadre parecen un error.
- El zoom **empieza en el mismo fotograma que la reacción** del personaje, no después.

## 3. Transiciones: 6–12 fotogramas en total

Duran 3–6 fotogramas a cada lado del corte. En el ejemplo, algo más de la mitad son cortes secos.

| Código | Qué es | Fotogramas por lado | Uso |
|---|---|---|---|
| `''` | corte seco | 0 | más de la mitad |
| `'W'` / `'S'` | barrido de lado / vertical | 4 | cambio de lugar |
| `'Z'` | zoom | 4 | entrar en algo |
| `'F'` | destello | 3 | revelación |
| `'D'` | disolución | 5 | recuerdo, paso del tiempo |
| `R I K O T P X L G H` | giro, iris, nubes, agua… | 5–6 | 2–3 veces **en todo el vídeo** |

Nunca fundidos de medio segundo. La letra que pones en un `shot` es la transición con la que **sale** ese plano.

## 4. Por qué un personaje parece un robot

| Se ve | Causa | Arreglo |
|---|---|---|
| Brazo que sube a velocidad constante | `lerp(a, b, t)` a mano | claves `[[0, 'lauer'], [.3, 'schock']]`: el motor anticipa, golpea y asienta |
| Todo el cuerpo llega a la vez | una sola pose sin retrasos | no toques nada: el motor retrasa los brazos 0,05 s, la cabeza 0,03 s y el pelo 0,09 s |
| Solo se mueve un brazo | `koerper: 0` o `leben: 0` | quítalos. La cadera empieza, el pecho sigue y la cabeza llega la última |
| Se para en seco | falta el rebote | usa las claves; `dur` entre 0,26 y 0,40 |
| Posa y ya está | una sola clave en todo el plano | dos o tres: preparación → acción → reacción |
| La cara no cambia | `mimik(…, 'froh')` fijo | `mimik(c, L.T, L.lt, [[0, 'ruhig'], [.16, 'schock']])`, 0,02–0,05 s **antes** que el cuerpo |
| Todos hacen lo mismo a la vez | misma clave para el grupo | desfasa: `K: i => [[0, 'ruhe'], [.2 + i * .06, 'schock']]` |
| Se desliza por el suelo | mueves `x` a mano | `bahn: weg({ x, z, ry, v, run: true })`: los pies pisan de verdad |
| Mira al vacío | sin objetivo | `blick: personaje` o `...zuBlick(c, objetivo)` |

**Cómo se mueve una articulación bien** (lo hace `kette`): retrocede un 10 % durante las primeras centésimas, sale disparada, se pasa un poco y se asienta, todo en ~0,34 s. Medido: en un gesto natural, el pico de velocidad de la mano es unas **10 veces** su media. En uno robótico, **1,3 veces**.

- `an` = anticipación: `.05` normal, `.1` por defecto, `.18`–`.25` para golpes y saltos.
- `dur` = cuánto tarda: `.16`–`.22` susto, `.30`–`.36` gesto normal, `.5` triste o cansado.
- **Triste no es lento con todo parado**: mueve menos, pero sigue respirando, tragando y mirando.

## 5. El plano de un segundo, fotograma a fotograma

A 30 fps, un plano de 1,1 s son 33 fotogramas. Plantilla que funciona:

| Fotograma | Qué pasa |
|---|---|
| 0 | corte en la palabra; la escena **ya está en movimiento** |
| 0–4 | la cámara entra con su arco; el personaje se prepara (se encoge un poco) |
| 4–6 | cambia la cara |
| 5–14 | acción principal con su pico; aquí van el zoom corto, el efecto y el sonido |
| 9–20 | reacciona el resto, cada uno 2 fotogramas después del anterior |
| 14–28 | asentamiento: pelo, ropa, polvo, segunda mirada |
| 28–33 | empieza la acción siguiente o la transición: **nunca se congela** |

La acción se ve antes de 0,35 s. Si lo importante llega en el segundo 0,8, el espectador vio medio plano vacío.

## 6. Ciclo obligatorio

```bash
python3 armar.py && node pulso.mjs            # 1. números: tiene que decir APRUEBA
./beweg.sh mv 1 12 8                          # 2. tiras de 8 fotogramas por plano: ábrelas y MÍRALAS
```
1. Si `pulso` dice SUSPENDE, arregla lo que nombra (da el plano y el código) y repite. **Está prohibido entregar o renderizar con SUSPENDE.**
2. En cada tira: ¿la silueta cambia entre el fotograma 1 y el 4?, ¿se entiende la acción sin leer?, ¿la cámara se ha movido? Un «no» = plano que rehacer.
3. Compara una tira tuya con `ejemplos/fluidez/tira-*.jpg`. Si la tuya tiene menos cambio, sigue.

`pulso` mide velocidad y ritmo, no si la historia se entiende ni si algo tapa la cara: eso solo se ve mirando.

## 7. Cuando el usuario dice «va lento» o «parece un robot»
- **«Va lento»**: primero más planos (parte los de más de 1,4 s), luego adelantar la acción a 0–0,25 s y, por último, acortar los zooms. No aceleres la voz ni la cámara.
- **«Va muy rápido»**: junta los planos de menos de 0,5 s que no sean una ráfaga; vuelve a 1,1–1,25 s de media.
- **«Robótico»**: `node pulso.mjs` y arregla «constante» y «solo el brazo»; después añade la segunda y la tercera clave.
- **«No se entiende»**: un plano = una idea. Quita cosas del fondo antes de alargar.
