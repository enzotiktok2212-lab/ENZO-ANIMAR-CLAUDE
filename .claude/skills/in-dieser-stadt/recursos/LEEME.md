# Recursos compartidos

> En la skill van los que usan los vídeos (menos de 100 MB en total). Los HDRI y PBR de las listas de abajo que no estén en la carpeta se bajan con `tools/`. El enlace `recursos` de cada pieza lo crea `nueva-pieza.sh`.

Para que los vídeos «In dieser Stadt» se vean más realistas sin tocar el motor base. Módulo: `recursos.js`.

| carpeta | qué | origen / licencia |
|---|---|---|
| `hdri/*.exr` (18, 512×256) | iluminación HDRI: exteriores `sky park city forest dawn sunrise sunset night bridge esplanade venice`, interiores `apartment lobby hall studio warehouse workshop lab` | npm `@pmndrs/assets` 1.7.0 (MIT; HDRIs de Poly Haven, CC0) |
| `hdri/*_1k.hdr` (6) | `venice_sunset quarry moonless_golf overpass spruit_sunrise blouberg_sunrise` (reflejos más nítidos) | repo three.js `examples/textures/equirectangular` (Poly Haven, CC0) |
| `texturas/nube.webp` | sprite de nube suave → `cloudLayer()` (nubes de verdad en el cielo) | `@pmndrs/assets` |
| `texturas/normales/*.webp` (29) | relieves tileables → `relieve('adoquin')`, `yeso`, `tablas`, `madera_h`, `corteza`, `piedra`, `roca`, `grava`, `asfalto`, `baldosas`, `tela`, `cuero`, `chapa`, `barro_seco`… (lista en `NORMALES`) | `@pmndrs/assets` |

> **Ojo, HDRI negros**: `church_meeting_room`, `kloofendal_48d_partly_cloudy_puresky`, `kloofendal_overcast_puresky`, `kloppenheim_06_puresky`, `qwantani_dusk_2_puresky`, `qwantani_night_puresky`, `qwantani_sunset_puresky`, `rotes_rathaus`, `school_hall`, `warm_restaurant_night` se convirtieron mal y son totalmente negros: no dan luz. Solo los usaban piezas del motor clásico, y sus luces están ajustadas así. Para una escena nueva, usa otro o vuelve a bajarlo con `tools/bajar_hdri.sh` (borra antes el archivo).

## Uso en una pieza
1. El enlace ya existe; en `serve.mjs` están `'.webp': 'image/webp'` (los .exr/.hdr van como binario).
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
Son los de `sfx-reales/` + los sintetizados de `sfx.py`.
La red del contenedor puede bloquear freesound, Poly Haven, Kenney y otros.

## Del plugin `roblox-shorts` (añadido por el usuario 02-12-2026): en la skill solo va el pelo (`roblox/hair`); lo demás, en `plugins/roblox-shorts/skills/roblox-shorts/template/`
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

## Añadido el 02-12-2026 (tarde): más realismo — HDRI de calles alemanas, texturas PBR y 730 efectos grabados
Todo CC0 (Poly Haven por espejos de Hugging Face; efectos de bancos CC0 de GitHub). Desde aquí sí se llega a **huggingface.co** y a **git clone** de repos públicos de github.com.

### HDRI 1k (`hdri/ph/*.hdr`, 53) — `loadEnv(renderer, ['german_town_street'])` (el nombre basta)
approaching_storm autumn_park binnenalster blaubeuren_church_square blaubeuren_night braustuble_alley church_meeting_room cinema_hall cobblestone_street_night comfy_cafe dresden_square eilenriede_park farm_field fireplace forest_slope german_town_street hamburg_canal hansaplatz hospital_room indoor_pool killesberg_park kloofendal_48d_partly_cloudy_puresky kloofendal_overcast_puresky kloppenheim_06_puresky medieval_cafe misty_pines old_tree_in_city_park park_bench potsdamer_platz qwantani_dusk_2_puresky qwantani_night_puresky qwantani_sunset_puresky rathaus residential_garden rogland_clear_night rotes_rathaus schadowplatz school_hall small_empty_house small_harbour_sunset snowy_forest_path_01 snowy_park_01 stone_alley stuttgart_suburbs suburban_garden the_sky_is_on_fire tiergarten urban_alley_01 urban_street_01 warm_restaurant_night wide_street_01 winter_evening zwinger_night 
- Para el **cielo visible** sigue siendo mejor el cielo del motor + `cloudLayer`; los HDRI 1k son para la **luz y los reflejos** (`scene.environment`, intensidad .35–.5).
- Más: `recursos/tools/bajar_hdri.sh nombre…` (lista de nombres en huggingface.co/datasets/leodriesch/open-hdri-1k, carpeta data/polyhaven).

### Texturas PBR (`pbr/<nombre>/{diff,nor,rough}.jpg`, 80) — color + relieve + rugosidad de verdad
```js
import { pbr, pbrMat, conPBR } from '../recursos/recursos.js';
suelo.material = await pbrMat('cobblestone_floor_08', 60);                        // material nuevo
await conPBR(casas, 'clay_roof_tiles', 2, (o, m) => m.color.getHex() === TEJADO);  // tejados de tejas reales
await conPBR(casas, 'white_stucco', 2, (o, m) => m.color.getHex() === FACHADA, { tinte: true });  // conserva el color de la fachada
```
- Con `tinte: true` el color del material multiplica la textura: usa **colores claros** (si no, la fachada queda oscura y sucia). Para fachadas de colores, mejor texturas claras (`white_stucco`, `grey_plaster`, `white_bricks`) con tinte.
- Repetición: suelo de calle 40–60, fachada 1–3, tejado 2–6. En primeros planos baja la fuerza del relieve (`normal: .5`).
bark_brown_01 beige_wall_001 blue_plaster_weathered brick_wall_09 clay_plaster clay_roof_tiles clay_roof_tiles_02 clean_asphalt coast_sand_01 cobblestone_floor_08 cobblestone_pavement cobblestone_square corrugated_iron cotton_jersey decrepit_wallpaper denim_fabric dirt dirty_carpet floor_tiles_06 floral_jacquard forest_ground_04 gingham_check grass_path_2 gravel_road green_metal_rust grey_plaster grey_roof_tiles herringbone_parquet herringbone_pavement kitchen_wood knitted_fleece laminate_floor leafy_grass marble_tiles medieval_red_brick medieval_wood metal_plate mossy_brick mossy_cobblestone mossy_rock oak_wood_planks old_wood_floor painted_plaster_wall park_dirt patterned_cobblestone patterned_terracotta_tiling pine_bark plastered_stone_wall polar_fleece red_brick red_slate_roof_tiles_01 road_damaged rock_wall_08 roof_slates_02 rough_pine_door rusty_metal snow_02 snow_floor sparse_grass square_pavers stone_wall_04 terrazzo_tiles thatch_roof_angled velour_velvet weathered_planks white_bricks white_stucco whitewashed_brick winter_leaves wood_floor wood_plank_wall wood_shutter wood_table wooden_barrel wooden_garage_door wooden_gate worn_asphalt worn_brick_path worn_mossy_plasterwall yellow_plaster 
- Más: `recursos/tools/bajar_pbr.sh nombre…` (nombres en huggingface.co/datasets/hanshuo123i/polyhaven-textures-1k).
- Prueba visual: `node recursos/prueba/shot.mjs /ruta/x "env=german_town_street&ei=.45&pbr=1&nubes=1"` (`&suelo=…&pared=…&techo=…`).

### Efectos grabados (`sfx/`, 730, ver `sfx/FUENTES.md` e `sfx/indice.tsv`)
- `sfxlib.py` se engancha en el `sfx.py` de cada pieza (ya está en `pieces/himmel/sfx.py`): los nombres de siempre (`steps`, `door_open`, `rain`, `glass_break`, `coins`, `cloth`, `cough`…) **suenan con grabaciones reales** manteniendo su nivel y duración (`SFX_SINTE=1` vuelve a lo sintetizado).
- Nombres nuevos para `cues.mjs`: todos los archivos como `r_<nombre>` (y `r_<grupo>`, que elige variante), y alias en español: `pasos, pasos_hierba, pasos_madera, pasos_tacon, correr, tela, cremallera, monedas, fichas, dados, cartas, puerta_abre, puerta_cierra, portazo, llaves, cristal_roto, cae_objeto, chapoteo, lluvia, trueno, fuego, pajaros, grillos, mar, viento, gente, latido, reloj, tos, bostezo, risa, grito, jadeo, trago, chasquido, silbido, movil_vibra, teclado, foto, papel_arruga, pagina, lapiz, cuchillo, grifo, tetera, platos, olla, cadena, barro, fuegos_artificiales, buho, rugido, monstruo, fantasma, susto, campana, gong, terremoto, obra, autopista…` (lista en `sfxlib.ALIAS`).
