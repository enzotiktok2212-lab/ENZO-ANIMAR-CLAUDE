# Recursos compartidos (02-12-2026)

Para que los vídeos «In dieser Stadt» se vean más realistas sin tocar el motor base. Módulo: `recursos.js`.

| carpeta | qué | origen / licencia |
|---|---|---|
| `hdri/*.exr` (18, 512×256) | iluminación HDRI: exteriores `sky park city forest dawn sunrise sunset night bridge esplanade venice`, interiores `apartment lobby hall studio warehouse workshop lab` | npm `@pmndrs/assets` 1.7.0 (MIT; HDRIs de Poly Haven, CC0) |
| `hdri/*_1k.hdr` (6) | `venice_sunset quarry moonless_golf overpass spruit_sunrise blouberg_sunrise` (reflejos más nítidos) | repo three.js `examples/textures/equirectangular` (Poly Haven, CC0) |
| `texturas/nube.webp` | sprite de nube suave → `cloudLayer()` (nubes de verdad en el cielo) | `@pmndrs/assets` |
| `texturas/normales/*.webp` (29) | relieves tileables → `relieve('adoquin')`, `yeso`, `tablas`, `madera_h`, `corteza`, `piedra`, `roca`, `grava`, `asfalto`, `baldosas`, `tela`, `cuero`, `chapa`, `barro_seco`… (lista en `NORMALES`) | `@pmndrs/assets` |

## Uso en una pieza
1. `ln -s ../../recursos pieces/<pieza>/recursos` y en `serve.mjs` añade `'.webp': 'image/webp'` (los .exr/.hdr van como binario).
2. En `src/main.js`:
```js
import { loadEnv, relieve, conRelieve, cloudLayer, ocultarEnAO } from '../recursos/recursos.js';
const ENV = await loadEnv(renderer, ['sky', 'sunset', 'apartment']);
scene.environment = ENV.apartment; scene.environmentIntensity = .4;      // interiores: mejor que RoomEnvironment
suelo.material.normalMap = await relieve('adoquin', 110); suelo.material.normalScale.set(.9, .9);
conRelieve(casas, await relieve('yeso', 3), .5, (o, m) => m.color.getHex() === COLOR_FACHADA);
const N = await cloudLayer({ n: 30, y: 180, r: 700 }); scene.add(N.group); ocultarEnAO(ao, () => N.sprites);  // N.update(t) cada fotograma
```
- Intensidad del HDRI: **0,35–0,5** (más quema y el bloom brilla en las camisas); baja la `HemisphereLight` a ~0,35 cuando hay HDRI.
- Las nubes son sprites: **siempre `ocultarEnAO`** (el GTAO los pinta de negro).
- Prueba visual: `node recursos/prueba/shot.mjs /ruta/salida "env=sunset&ei=.45&relieve=1&nubes=1"` (desde la raíz).

## Efectos de sonido
Siguen siendo los de `plugins/animate/skills/animate/styles/blocky-3d/sfx-reales/` + los sintetizados de `sfx.py`.
Desde este contenedor solo se llega a npm, PyPI y raw.githubusercontent.com (freesound, Poly Haven, Kenney y CDNs están bloqueados).

## Del plugin `roblox-shorts` (añadido por el usuario 02-12-2026) — enlace `recursos/roblox` → `plugins/roblox-shorts/skills/roblox-shorts/template`
- **Pelo 3D de verdad** (28 mallas tipo Roblox: despeinado, liso, flequillo, punk, melena rubia…): `await loadPelos()` y luego
  `character(scene, { ..., hairBuild: () => {} })` + `ponPelo(ch, id, { tint, y, scale })`. Nombres en `PELOS`. Probado: queda mucho mejor que el pelo de bloques.
- Otros recursos listos para usar con `GLTFLoader`/`TextureLoader` desde `recursos/roblox/`:
  - `textures/*.jpg` + `*_n.jpg`: color gris (se tiñe con el color del material) + relieve: ladrillo, adoquín, pizarra, tejas, tablas, piedra, hierba, asfalto, arena, nieve, baldosas…
  - `textures/trees/*.png`: árboles (abetos) en billboard; `textures/sky/day.hdr`: cielo HDR.
  - `kits/kaykit-furniture`, `kaykit-restaurant`, `styloo-kitchen`: muebles glTF (camas, sofás, cocina, restaurante) para interiores detallados.
  - `vehicles/kenney/*.glb`: ambulancia, camión de bomberos, basura, SUV, furgoneta, tractor, camión de reparto; `vehicles/car.glb`.
  - `outfits/*/shirt.webp|pants.webp`: ropa con estampado (plantillas de camiseta/pantalón tipo Roblox).
  - `faces/`: caras pixeladas (ojos/bocas) del estilo Roblox; `audio/sfx-kit/`: break, camera, click, drop, hit, pop, snap, ting (+ whooshes, que el usuario no quiere).
- Polyfork (`pf.mjs`, kits online) está bloqueado desde aquí.
