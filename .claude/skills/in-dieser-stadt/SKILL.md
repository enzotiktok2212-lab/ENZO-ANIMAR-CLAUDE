---
name: in-dieser-stadt
description: Hace los vídeos del canal de TikTok «In dieser Stadt» (y su versión brasileña «Nesta cidade») de principio a fin - storytimes verticales 3D con muñecos de bloques tipo Roblox, voz de ElevenLabs y subtítulos amarillos de una palabra. Úsala siempre que el usuario mencione In dieser Stadt, «vídeos de la ciudad», mande un vídeo viral de referencia para hacer su versión, pida o corrija un guion en alemán, mande la voz de ElevenLabs, o pida planos, animación, portadas, descripción de TikTok, render o retoques de uno de estos vídeos, aunque no nombre la skill. Incluye los motores 3D completos, efectos de sonido, texturas, vídeos y guiones de ejemplo y todas las reglas del usuario.
---

# «In dieser Stadt» — vídeos 3D para TikTok

Un vídeo = una **regla absurda** de una ciudad («In dieser Stadt gehört dir alles, was du umrundest»), contada en primera persona, 1:15–3:20, vertical 1080×1920, ~1 plano por segundo, en un mundo 3D de bloques hecho en código (three.js). El usuario pone la referencia viral y la voz; todo lo demás se hace aquí.

Esta skill es autónoma: trae los motores, las texturas, los pelos, los sonidos y los ejemplos. No hace falta buscar nada en otras ramas.

## Arranque rápido

```bash
K=.claude/skills/in-dieser-stadt
$K/preparar.sh                    # contenedor nuevo: three, fuentes, scipy/numba y Whisper (1–2 min)
$K/nueva-pieza.sh <nombre>        # crea pieces/<nombre> con el motor actual y un gancho de muestra que ya funciona
$K/nueva-pieza.sh ver --ejemplo   # opcional: copia el último vídeo entero para estudiarlo en marcha
```

## Qué leer y cuándo

| Vas a… | Lee |
|---|---|
| analizar una referencia o escribir un guion | [references/guion.md](references/guion.md) + el ejemplo más parecido de [ejemplos/README.md](ejemplos/README.md) |
| hacer un vídeo entero | [references/paso-a-paso.md](references/paso-a-paso.md) (todos los comandos, en orden) |
| programar planos, cámara, gestos y caras | [references/motor-actual.md](references/motor-actual.md) |
| elegir motor o reutilizar un mundo, un gigante, agua, nieve… | [references/motores.md](references/motores.md) |
| crear personajes | [references/personajes.md](references/personajes.md) |
| luz, cielo, nitidez, errores de imagen | [references/imagen.md](references/imagen.md) |
| sonido y mezcla | [references/sonido.md](references/sonido.md) |
| revisar antes de renderizar | [references/checklist.md](references/checklist.md) |
| renderizar repartido o corregir después | [references/render.md](references/render.md) |
| portadas, descripción, comentario fijado | [references/portadas.md](references/portadas.md) |
| saber qué temas ya se hicieron y cuáles pagan más | [references/catalogo.md](references/catalogo.md) |
| tocar una pieza vieja (antes del 24-12-2026) | [references/motor-clasico.md](references/motor-clasico.md) |

## Trato con el usuario

- Habla **en español**, con muy pocas palabras. Todo lo que esté en alemán va con su traducción.
- **No cuentes el progreso** del render: di cuánto tardará y avisa al terminar.
- Cuando diga «ya puedes renderizar», renderiza: no hagas más rondas de revisión.
- Entrega **todo junto**: MP4 + 2 portadas + descripción y comentario fijado.
- Tú no oyes el audio: recuérdale que **escuche la mezcla** antes de subirlo.
- Sus correcciones se apuntan en `LOG.md` de la pieza y **mandan sobre esta skill**. Si valen para todos los vídeos, añádelas también a la skill.
- **Commit y push tras cada avance** (guion, voz, mundo, cada tanda de planos, mezcla, portadas): el contenedor se reinicia solo y así no se pierde nada. Nunca al repo: MP4 finales, el vídeo de referencia ni sus fotogramas, ni capturas de revisión.

## El flujo, con sus dos paradas

1. **Analizar** la referencia (MP4; los enlaces de TikTok no se abren aquí) → `analisis.md`.
2. **Guion** en alemán + español + ElevenLabs → **PARADA: el usuario aprueba y manda la voz.**
3. **Voz**: `./voz.sh` recorta silencios y saca el segundo de cada palabra.
4. **Mejoras**: escribe en `LOG.md` al menos 5 mejoras concretas sobre el último vídeo, antes de tocar código.
5. **Mundo y reparto** nuevos, y después los **planos**.
6. **Revisar todos los planos** y corregir (checklist).
7. **Sonido, portadas, descripción**, y **render** repartido.
8. **Control final** con los fotogramas definitivos → **PARADA: entrega.**

## Reglas fijas del vídeo

Son peticiones del usuario repetidas vídeo tras vídeo. Si dos se contradicen en documentos viejos, vale lo que pone aquí.

**Gancho (los 5 primeros segundos deciden las vistas)**
- Zoom rápido desde el fotograma 0. La regla se **ve** ya en el fotograma 0 y el objeto que da nombre al vídeo sale grande, claro y de cara. El fotograma 0 es la miniatura: míralo aparte.
- Unas **5 escenas en los primeros 5 s**, con la energía y el recorrido del gancho original, o mejor. Pon las dos tiras de fotogramas una al lado de la otra antes de seguir.
- El primer plano enseña dónde pasa todo y la idea del vídeo de un vistazo.

**Ritmo y cámara**
- Media de **1,1–1,25 s por plano** y **ninguno de más de 2 s**. Más rápido cansa («va muy rápido»).
- La cámara nunca está quieta, pero los **zooms van con motivo**: ~1 de cada 4 planos. Corto en sustos, largo en tensión o emoción, alejándose para revelar.
- **Transiciones sobrias**: corte, barrido corto, zoom, destello. Las especiales (iris, aro de luz, pétalos…), 2–3 veces por vídeo.

**Encuadre**
- Lo importante, **entero, centrado y por encima del subtítulo** (74 % de alto). Zona segura: x 8–92 %, y 17–68 %.
- Nadie cortado, tapado ni de espaldas sin motivo. La cámara nunca dentro de una pared, casa o coche.
- Lo que se ve es, literalmente, lo que se dice. Cada número dicho aparece en pantalla, en alemán.

**Personajes**
- Bloques estilo Roblox muy bien hechos, **no humanos realistas**. Las caras de siempre, sin cambios radicales.
- **Actúa todo el cuerpo**: cadera → pecho → hombros → cabeza, con peso. Nadie quieto, nada robótico.
- Ropa detallada y un color propio para cada uno. Todos distintos entre sí y distintos de los del original.
- Fondo vivo pero discreto: nunca compite con la acción.

**Imagen**
- Todo **nítido y claro**: sin halos, sin bloom fuerte, sin desenfoque en lo principal, nada quemado.
- Buen cielo, sombras visibles y ambiente. Cada vídeo, otro lugar y otra hora del día.

**Sonido**
- Voz delante; los efectos nunca la tapan. Un efecto como mucho cada ~1 s, realista y ligado a la acción, más risers y golpes en las revelaciones.
- Campanita en el segundo 0 y cada ≤10 s.

**Guion**
- **Sin preguntas al espectador ni llamadas a la acción.** Una sorpresa cada ≤10 s y mini-ganchos que dejen una duda. Conectores de causa. Frases cortas.
- Se conserva la mecánica de la referencia, pero con **situaciones, datos, nombres, ciudad y diseño propios**: no es un calco.

**Cada vídeo, mejor que el anterior.** Antes del render compara 3 planos parecidos del nuevo y del último. Si no se nota la mejora, sigue.

## Límites de contenido

El canal lo ven menores y TikTok modera. Ya se han descartado estas cosas; no hace falta volver a discutirlas:
- **Nada sexual en imagen**, aunque el guion juegue con un doble sentido: personajes adultos, siempre vestidos, nada anatómico, ni gestos ni objetos que lo parezcan. Con niños en escena, tampoco en el texto.
- Muertes y peligros, breves y suaves: sin agonía, sangre ni cuerpos.
- Personajes, texturas y nombres **propios**: nada de copiar los de juegos (Minecraft, Roblox) o de otros creadores.
- Marcas reales, solo hablando bien de ellas.

## Versión brasileña («Nesta cidade»)

Misma receta en portugués de Brasil: `./voz.sh audio/voz-original.mp3 pt`. Se parte de un vídeo alemán ya hecho, con ciudad, reparto, comida, carteles y datos brasileños. La voz va más lenta: calcula ≈13–14 caracteres por segundo.

## Mantener esta skill

Al entregar un vídeo: añade su fila a [references/catalogo.md](references/catalogo.md) y sus lecciones nuevas a la guía que toque. Si el motor ha mejorado, copia el módulo nuevo a `motor/modulos/<pieza>/` (o a `motor/actual/` si sirve para todos). **La skill no puede pasar de 100 MB** (petición del usuario): compruébalo con `du -sm --exclude=node_modules .claude/skills/in-dieser-stadt`. Vídeos de ejemplo, solo clips cortos y comprimidos.
