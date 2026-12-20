# Calidad de imagen — luz, sombras, cielo y acabado (valores exactos del motor actual)

Fuente: `pieces/weihnacht/src/main.js` + `engine.js` (copia en `../motor/`). Recursos de realismo: `recursos/` del repo (HDRI, PBR, nubes, relieves, efectos grabados — `recursos/LEEME.md`).

## 1. Cadena de render (no tocar sin motivo)
| paso | valor | para qué |
|---|---|---|
| Resolución | 1080×1920, `?ss=1.5` (supermuestreo ×1,5) | bordes limpios, detalle fino |
| Tone mapping | `NeutralToneMapping` (`?tm=agx|aces` para probar) | colores vivos sin quemar |
| Entorno (IBL) | `RoomEnvironment` PMREM, `environmentIntensity .2`; mejor un HDRI real del lugar con `loadEnv` a **.35–.5** | reflejos y luz de relleno realistas |
| Sol | `DirectionalLight` 2,2–3,3, color cálido (1, .9, .78), **sombra 2048**, `bias -.0003`, `normalBias .12`, `radius 2.5` | sombras suaves sin acné |
| Encuadre de sombra | `sh(centro, s)` en **cada plano**, centrado en lo que se ve (s 26 interiores, 40–50 exteriores) | sombras nítidas donde mira la cámara |
| Cielo/suelo | `HemisphereLight` .9–1.2 (≈.35 si hay HDRI) | relleno azulado arriba, cálido abajo |
| Contraluz | `rimLight` 1,6–1,9 | separa a los personajes del fondo |
| Niebla | `FogExp2` .0008–.0016 del color del cielo | profundidad |
| AO | `GTAOPass` radio 2,2, thickness 1,6 (`?ao=0` lo apaga) | contacto y esquinas con sombra |
| Bloom | `UnrealBloomPass` fuerza .16–.32, umbral .8–.9 | brillo suave solo en lo emisivo |
| DOF | `BokehPass` aperture .0008, maxblur .01 — **muy suave** | nunca borroso en lo principal |
| SMAA | sí | antialiasing final |
| Grade | sat **1,2–1,38**, nitidez **.45–.6**, viñeta **≤ .3** (sube a .8 solo en zoom lento) | look saturado y nítido |
| Contornos | `outline` personajes 3, escenarios 2,2, atrezo 1,8 | look Roblox limpio |
| Exportar | JPEG 95 por fotograma → `finish.sh`: x264 `-preset slow -crf 17`, AAC 192k | sin pérdida visible |

## 2. Moodes de luz (funciones del motor)
- `day()` — exposición .96, cielo azul con nubes (`cloudLayer`), sol 2,2.
- `dusk()` — atardecer: sol naranja (1, .58, .34) 1,9, cielo malva→naranja; ideal para ganchos.
- `night(fill)` — exposición 1,06, cielo azul marino, bloom .32, ventanas encendidas (`winLit`), `FILL` cálida de farolas (30–40). **Nunca demasiado oscuro**: sube `fill`.
- `inside(h, fill, env)` — interiores cálidos; luz de relleno 45–50; nunca quemar a blanco (ojo con focos pegados a la cámara).
- `summer()` — sol 3,3, cielo intenso.
Cada vídeo: **otra hora y otro lugar** (Mar del Norte, Alpes, nieve, noche, bajo el agua…).

## 3. Realismo que hay que añadir en cada vídeo nuevo
1. **HDRI del lugar** (`loadEnv(renderer, ['german_town_street'])` y 53 más: plazas, parques, nieve, noche, cafés).
2. **Nubes de verdad** `cloudLayer({ n: 30, y: 230, r: 780 })` + `ocultarEnAO` (si no, salen negras).
3. **PBR** en suelos (`cobblestone_floor_08`, repetición 40–60), tejados (`clay_roof_tiles`, 2–6), fachadas claras con tinte (`white_stucco`), madera, nieve, hierba.
4. **Relieves** (`relieve('adoquin')`, `yeso`, `tablas`) donde no haya PBR.
5. **Partículas**: nieve, polvo, chispas, vaho, hojas, humo — dan vida a cada plano.
6. Casas de entramado detalladas (`townhouse`), ventanas con cristal semitransparente, toldos, flores, farolas, gente al fondo.

## 4. Errores de imagen que se revisan siempre
Cámara dentro de casas/árboles/coches (imagen negra o de un color) · interiores quemados · noche negra · humo o sprites negros (AO) · cara tapada por objetos o pop-ups · fondo vacío · algo borroso en lo principal · personajes atravesándose o hundidos en el suelo.

## 5. Velocidad vs calidad
- Final: `?ss=1.5` con AO ≈ 6 s/fotograma → **render repartido** (`rango.sh` aquí + sesiones hijas `trozos.sh` → `juntar.sh`).
- Si no hay tiempo: `?ss=1.25` sin AO, o `?ss=1&ao=0` (≈5× más rápido). Para revisiones siempre rápido.
