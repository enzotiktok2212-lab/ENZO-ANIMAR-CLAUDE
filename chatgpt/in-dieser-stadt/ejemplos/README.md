# Ejemplos

## Para ver el movimiento (míralos antes de animar)
| Archivo | Qué enseña |
|---|---|
| `fluidez/capas.jpg` | **la misma escena en 6 capas**, de robótica a terminada: una fila por capa, 8 fotogramas de 1,4 s |
| `fluidez/capas.js` | el código de esas 6 capas |
| `fluidez/tira-<vídeo>.jpg` | 7 planos reales de cada vídeo de referencia, con el tiempo encima y qué mirar en cada uno |
| `fluidez/primeros-26-planos-<vídeo>.jpg` | los primeros 26 planos seguidos, 6 fotogramas de cada uno: el ritmo de un vistazo |
| `videos/*.mp4` | los primeros segundos de los tres vídeos de referencia, con sonido |
| `kreis-todos-los-planos.jpg` | un fotograma de cada uno de los 152 planos de `kreis` |
| `portadas.jpg` | portadas del canal |

```bash
ffmpeg -i videos/kreis.mp4 -vf "fps=8,scale=180:-2,tile=8x6" -frames:v 2 hoja%d.jpg     # para verlos como fotogramas
```

## Los tres de referencia
Elegidos entre 13 vídeos midiendo movimiento, fotogramas parados y tirones, y mirando después sus fotogramas. Los vídeos **enteros** van en el segundo archivo que tiene el usuario (`in-dieser-stadt-videos.zip`): pídeselo si hace falta verlos completos.

| Vídeo | Por qué | Fíjate en |
|---|---|---|
| `kreis.md` | muy movido; ningún fotograma parado en la muestra | persecuciones, cámara que rodea, el color que invade |
| `statist.md` | muy movido y suave; la regla se entiende sin sonido | palabras sobre las cabezas, accidente del carro, el perro |
| `pfeile.md` | acción y tensión con pausas que respiran | la flecha que frena en seco ante la nariz, 10.000 arqueros |

El **código completo de `kreis`** (152 planos) está en el motor: `nueva-pieza.sh ver --ejemplo` y abre `src/p/`.

## Guiones completos
Cada `<vídeo>.md` trae lo que se conserva de él: análisis, guion en alemán, traducción, versión de ElevenLabs, descripción de TikTok y código de los primeros planos.

| Grupo | Vídeos | Mira esto |
|---|---|---|
| Giros y emoción | `stern hochzeit blume kerzen gertrud platz aufzug haelfte` | giro que pide verlo otra vez, pistas a la vista |
| Acción y escala | `herzschlag haare schach riese pfeifer verstecken` | gigantes, tensión, silencio |
| Los que mejor pagaron | `meins` (3,61 $ de RPM), `zehn-neins` (≈3 $), `mauern` (2,83 $) | misterio pronto, contador, giros cada ~15 s |
| Humor y memes | `adrian dampf dampfsammler kevin huss schluck tresor` | estribillo, escalada, regla de un segundo |
| Largo (8 min) | `weihnacht` | cómo aguantar un vídeo largo |

Copia la **estructura**, nunca el texto ni la escena.
