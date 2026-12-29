---
name: in-dieser-stadt
description: Hace de principio a fin los vídeos de TikTok «In dieser Stadt» (y su versión brasileña «Nesta cidade»), storytimes verticales 3D en alemán con muñecos de bloques, un plano por segundo, voz de ElevenLabs y subtítulos de una palabra. Úsala cuando el usuario mencione In dieser Stadt o «los vídeos de la ciudad», mande un vídeo de referencia o la voz, o pida guion, escenas, animación, zooms, música, portadas, render o arreglar un vídeo lento o robótico, aunque no nombre la skill. Incluye motor 3D, guiones, música, sonidos y medidores de ritmo.
---

# «In dieser Stadt»: vídeos 3D rápidos y fluidos

Un vídeo = una **regla absurda** de una ciudad («In dieser Stadt gehört dir alles, was du umrundest»), contada en primera persona en alemán, 1:15–2:35, vertical 1080×1920, a **~1 plano por segundo**, en un mundo 3D de bloques hecho con código (three.js).

## Las 7 reglas que no se rompen

1. **Usa el motor de `motor/actual` tal cual.** No escribas otro, no lo simplifiques, no lo cambies por imágenes fijas con zoom, 2D ni un generador de vídeo.
2. **Planos necesarios = segundos ÷ 1,1.** 60 s son ~55 planos. Ninguno pasa de 2 s. En los 5 primeros segundos, 4–7 planos.
3. **Nada se anima con `lerp` a mano.** Los gestos van con claves de muelle: preparación → acción → reacción, `[[0, 'lausch'], [.18, 'schock'], [.75, 'zeig']]`. La acción se ve antes de 0,35 s.
4. **Los zooms de susto duran 0,10–0,20 s**, no medio segundo. La cámara siempre se mueve algo.
5. **`node pulso.mjs` tiene que decir APRUEBA** antes de renderizar o entregar. Mide lo lento y lo robótico, y dice qué plano arreglar y cómo.
6. **Se juzga con tiras de movimiento** (`./beweg.sh`), nunca con una foto suelta. Ábrelas y míralas.
7. **Primero guion aprobado y voz; luego planos.** Sin voz no hay tiempos.

## Arranque

```bash
bash <esta carpeta>/preparar.sh            # sin internet también funciona; la última línea dice K=…
bash $K/nueva-pieza.sh <nombre>            # crea pieces/<nombre> con un gancho de 5 planos que ya funciona
cd pieces/<nombre> && node pulso.mjs && ./beweg.sh mv 1 5 8
```
Si `preparar.sh` dice que falta algo, lee [references/chatgpt.md](references/chatgpt.md) antes de improvisar.

## Qué leer y cuándo

| Vas a… | Lee |
|---|---|
| **animar o hacer cualquier plano** (siempre, lo primero) | [references/fluidez.md](references/fluidez.md) y mira `ejemplos/fluidez/capas.jpg` |
| hacer tu primera escena, animar a un personaje poco a poco | [references/escena-paso-a-paso.md](references/escena-paso-a-paso.md) |
| escribir un guion o analizar una referencia | [references/guion.md](references/guion.md) + el ejemplo más parecido de [ejemplos/README.md](ejemplos/README.md) |
| hacer un vídeo entero | [references/paso-a-paso.md](references/paso-a-paso.md) (los comandos, en orden) |
| buscar una función, pose, cara, cámara o cartel | [references/motor-actual.md](references/motor-actual.md) |
| crear personajes | [references/personajes.md](references/personajes.md) |
| reutilizar un mundo: nieve, mar, gigante, castillo, dragón… | [references/motores.md](references/motores.md) |
| luz, cielo, nitidez, fallos de imagen | [references/imagen.md](references/imagen.md) |
| elegir la canción de fondo | [references/musica.md](references/musica.md) |
| efectos, tensión y mezcla | [references/sonido.md](references/sonido.md) |
| revisar | [references/checklist.md](references/checklist.md) |
| renderizar, controlar y retocar | [references/render.md](references/render.md) |
| portadas, descripción, comentario fijado | [references/portadas.md](references/portadas.md) |
| saber qué temas ya se hicieron y cuáles pagan más | [references/catalogo.md](references/catalogo.md) |
| problemas del entorno o comandos que se cortan | [references/chatgpt.md](references/chatgpt.md) |

## El flujo, con sus dos paradas

1. **Analizar** la referencia, si la hay.
2. **Guion** en alemán + español + ElevenLabs, medido con `guion.py` → **PARADA: el usuario aprueba y manda la voz.**
3. **Voz**: `./voz.sh` recorta silencios y saca el segundo de cada palabra.
4. **Lista de planos** completa en `LOG.md`, con acción y cámara, antes de programar.
5. **Mundo y reparto** propios.
6. **Planos en tandas de 4–6**, cada uno por capas: bloqueo → cara → cámara → reacción → remate. Tras cada tanda: `pulso` + tiras.
7. **Sonido, portadas, descripción** y **render** por tandas.
8. **Control final** con los fotogramas definitivos → **PARADA: entrega** (MP4 + 2 portadas + texto).

## Un plano bien hecho, de ejemplo

```js
// «Eisdielen» · la heladera ve cómo le quitan la tienda · arco + zoom corto
shot(wt('Eisdielen') - .1, 'W', '', L => {
  stadt('tag', { az: .6, leben: .5 });                                          // lugar, hora, sol
  steht(eisf, 0, 8, 0, L, [[0, 'winken'], [.2, 'schock', { an: .18 }], [.7, 'kopf']]);   // tres claves, con muelle
  mimik(eisf, L.T, L.lt, [[0, 'froh'], [.17, 'schock']]);                       // la cara, antes que el cuerpo
  volk(L, { n: 4, pr: 4, z: 0, dx: 3.4, M: 'staun', K: i => [[0, 'ruhe'], [.28 + i * .06, 'zeig']] });   // reaccionan en cadena
  rahm([[eisf, 'halb']], { yaw: [.35, .08], pitch: .08, fov: 38, z: schnapp(L, .2, 2.0, 1.45) }, L);     // zoom de 0,16 s con el susto
  sh([0, 0, 8], 14, 200);                                                       // sombras nítidas aquí
}, [[0, 'whoosh', .4], [.2, 'gasp', .6]]);
```

## Reglas fijas del vídeo (pedidas por el usuario)

**Gancho.** Zoom rápido desde el fotograma 0. La regla se **ve** en el fotograma 0, con el objeto del título grande y de cara.

**Ritmo.** Media de 1,1–1,25 s por plano. Más rápido de 0,9 cansa. Transiciones sobrias: corte, barrido corto, zoom, destello; las especiales, 2–3 veces por vídeo.

**Encuadre.** Lo importante, entero, centrado y por encima del subtítulo (74 % de alto). Zona segura: x 8–92 %, y 17–68 %. Se ve, literalmente, lo que se dice. Cada número dicho sale en pantalla, en alemán.

**Personajes.** Bloques muy detallados, no humanos realistas. Actúa todo el cuerpo: cadera → pecho → hombros → cabeza. Un color propio para cada uno; distintos entre sí y del original. Lo que se lanza a alguien se ve pegar, y ese alguien reacciona.

**Imagen.** Nítida y clara: sin halos, sin brillos fuertes, sin desenfocar lo principal. Buen cielo, sombras visibles. Cada vídeo, otro lugar y otra hora.

**Sonido.** Voz delante; los efectos nunca la tapan. Un efecto como mucho cada ~1 s. Campanita en el segundo 0 y cada ≤10 s.

**Guion.** Sin preguntas al espectador ni llamadas a la acción. Una sorpresa cada ≤10 s. Se conserva la mecánica de la referencia, con situaciones, nombres, ciudad y diseño propios.

## Límites de contenido

Lo ven menores y TikTok modera:
- Nada sexual en imagen: personajes adultos siempre vestidos, sin gestos ni objetos que lo parezcan. Con niños en escena, tampoco en el texto.
- Muertes y peligros, breves y suaves: sin agonía, sangre ni cuerpos.
- Personajes, texturas y nombres propios: nada copiado de juegos ni de otros creadores.
- Marcas reales, solo hablando bien de ellas.

## Trato con el usuario

- Habla **en español**, corto. Lo que esté en alemán va con su traducción.
- Di cuánto tardará el render después de medir una tanda, y avisa al terminar.
- Sus correcciones se apuntan en `LOG.md` y **mandan sobre esta skill**.
- «Va lento», «robótico», «muy rápido»: el arreglo está en la sección 7 de [fluidez.md](references/fluidez.md).
- Si algo no se ha podido hacer o comprobar, dilo. Tú no oyes el audio: pídele que lo escuche.
- **Portugués de Brasil** («Nesta cidade»): misma receta, `./voz.sh audio/voz-original.mp3 pt`, ≈13–14 caracteres por segundo, con ciudad, comida y carteles brasileños.
