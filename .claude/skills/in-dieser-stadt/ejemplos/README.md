# Ejemplos

Material real del canal. En cada carpeta: `analisis.md` (la referencia y por qué funciona), `skript.txt` (alemán), `skript_es.txt`, `skript_elevenlabs.txt`, `tiktok.md` (descripción y comentario), `portada-1/2.jpg` y `planos-gancho.js` (código real de los primeros planos).

**Vídeos**: en `videos/`, el gancho de cuatro vídeos con su sonido final (11 s, tamaño reducido) — `kreis`, `stern`, `statist`, `hochzeit` — y `kreis-todos-los-planos.jpg`, con un fotograma de cada plano del vídeo entero. Míralos antes de animar: son el nivel mínimo.

```bash
ffmpeg -i videos/kreis-gancho.mp4 -vf "fps=4,scale=216:-2,tile=8x7" /tmp/hoja.jpg     # para verlos como hoja de fotogramas
```

## Los más recientes (mejor imagen, motor actual)
| Carpeta | Regla | Mira esto |
|---|---|---|
| `kreis/` | te pertenece lo que rodeas | gancho calcado en energía al original y más bonito; un color por personaje; final moral |
| `pfeile/` | ninguna flecha propia te alcanza | flecha directa a la cara que frena en seco en el fotograma 14; 10.000 arqueros y flechas instanciados; tensión con subida que acaba en cada golpe; pista del giro escondida en el suelo |
| `gertrud/` | no es humana y no puede saberlo | regla absurda contada en serio; pistas del giro en la imagen (Ole nunca parpadea); portada con la sombra que delata |
| `kerzen/` | regalas tus años de vida | protagonista animal que actúa; una frase que vuelve tres veces con otro sentido; pistas a la vista; final con 2 s sin voz |
| `stern/` | quien salva, lo olvida | tabla de sorpresas por segundo; pistas del giro escondidas en la imagen |
| `hochzeit/` | bailas si tu amor está cerca | dos giros seguidos, final abierto, pista propia (la tarta) |
| `blume/` | flor el último día | emoción, luz de la mañana a la noche, portada que cuenta la historia |
| `statist/` | palabra sobre cada cabeza | regla que se entiende sin sonido; puerto y mar |
| `herzschlag/` | la ciudad finge ser un gigante | escala enorme, gigante propio, zooms con motivo |

## Motor clásico de alta calidad
| Carpeta | Regla | Mira esto |
|---|---|---|
| `haare/`, `schach/` | pelo = fuerza · ajedrez = poder | el acabado que el usuario pone de ejemplo; contador; cambio de música |
| `verstecken/` | escondite nocturno | noche cinematográfica, misterio familiar |
| `riese/`, `pfeifer/` | vivir sobre un gigante · silbido lejano = peligro | voces por personaje; tensión y silencio |
| `tresor/` | vídeo encerrado hasta 2027 | corto y muy dinámico, gancho que explica el tema |
| `weihnacht/`, `schluck/` | Navidad sin fin · dinero por cerveza | vídeo largo de 8 min; escalada 1 → 5 → 20 |

## Los que mejor pagaron o más se vieron
| Carpeta | Dato | Mira esto |
|---|---|---|
| `meins/` | **3,61 $ de RPM**, el mejor | misterio sembrado pronto; el egoísta resulta ser el más generoso |
| `zehn-neins/` | ≈3 $ | contador 10 → 0; final circular |
| `mauern/` | 2,83 $; su referencia, 5 M en un día | giros encadenados cada ~15 s |
| `adrian/` | su referencia, 8 M en un día | el defecto es la solución; pista lógica |
| `dampf/`, `dampfsammler/` | 500 mil vistas en el canal | estribillo y víctimas en serie |
| `kevin/`, `huss/` | memes | regla de 1 segundo; grito pegadizo con ráfagas |

`portadas/`: más portadas del canal, anteriores a la receta actual ([../references/portadas.md](../references/portadas.md)). Úsalas para colores y letras, no para copiar los collages.

Copia la **estructura**, nunca el texto ni la escena.
