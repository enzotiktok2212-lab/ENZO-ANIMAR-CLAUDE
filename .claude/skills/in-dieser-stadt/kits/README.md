# Kits — todas las caras, pelos, ropa, muebles, vehículos, texturas, luces y sonidos

**Dentro de la skill** (copia): `../motor/src/caras/` (caras del motor: `plain hero girl kid mustache villain hero_blood`, ojos y bocas), `caras-roblox/` (decals y ojos Roblox: Normal, Angry, Blush, TearDrop… + `catalog.json`), `pelos-index.json` (los 28 pelos 3D con su nombre).

**En el repo** (la fuente; no se duplica en git por tamaño). El paquete `in-dieser-stadt-COMPLETA.zip` lo trae todo junto, en `recursos/`:
| ruta del repo | qué | tamaño |
|---|---|---|
| `recursos/roblox/hair/*.glb` + `index.json` | 28 pelos 3D (`loadPelos`, `ponPelo`) | 12 MB |
| `recursos/roblox/faces/` | caras Roblox | 1 MB |
| `recursos/roblox/outfits/*/shirt.webp, pants.webp` | ropa estampada tipo Roblox (`shirtMap`) | 7 MB |
| `recursos/roblox/kits/` | muebles glTF: `kaykit-furniture`, `kaykit-restaurant`, `styloo-kitchen` | 15 MB |
| `recursos/roblox/vehicles/` | ambulancia, bomberos, basura, SUV, furgoneta, tractor, reparto, coche | 2 MB |
| `recursos/roblox/textures/` | ladrillo, adoquín, pizarra, tejas, tablas, piedra, hierba, asfalto, arena, nieve + abetos y cielo HDR | 17 MB |
| `recursos/hdri/` (+ `ph/` 53 HDRI 1k) | luz real: calles alemanas, plazas, parques, nieve, atardecer, noche, cafés, interiores (`loadEnv`) | 77 MB |
| `recursos/pbr/` (80) | texturas PBR color+relieve+rugosidad (`pbrMat`, `conPBR`) | 32 MB |
| `recursos/texturas/` | nube (`cloudLayer`) y 29 relieves (`relieve`) | 2 MB |
| `recursos/sfx/` (730) + `sfxlib.py` | efectos grabados CC0 con alias en español | 16 MB |
| `plugins/animate/skills/animate/styles/blocky-3d/sfx-reales/` | efectos base | — |
| `pieces/*/src/*volk.js, *cast.js` | todos los repartos hechos (~40 archivos): reutiliza ropa, accesorios y personajes | — |
| `pieces/*/src/*welt.js, *sets.js` | todos los mundos hechos: pueblos, interiores, playas, montaña, nieve, bajo el agua | — |

Uso: `ln -s ../../recursos pieces/<p>/recursos`; detalles en `../motor/recursos/LEEME.md` y [../references/personajes.md](../references/personajes.md).
