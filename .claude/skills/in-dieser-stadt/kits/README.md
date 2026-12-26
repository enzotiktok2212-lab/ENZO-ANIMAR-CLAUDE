# Recursos

Todo está en `../recursos/` y cada pieza lo ve como `recursos/`. Uso detallado: `../recursos/LEEME.md`. Licencias CC0 o MIT, apuntadas allí.

| Qué | Dónde | Cómo |
|---|---|---|
| 28 pelos 3D | `../recursos/roblox/hair/` | nombres en `pelos-index.json`; `pelo: ['id', {…}]` en `figur` |
| 52 materiales PBR | `../recursos/pbr/` | `pbr('nombre', rep)` |
| 29 relieves y nube | `../recursos/texturas/` | `relieve('adoquin', 4)` |
| 730 efectos grabados | `../recursos/sfx/` (`indice.tsv`) | por nombre o alias en los planos |
| efectos base | `../recursos/sfx-reales/` | los usa `sfx.py` |
| cielos con luz | `../motor/actual/himmel/` | `licht('morgen')`…; nuevos, con `tools/cielos.sh` |
| luces HDRI (motor clásico) | `../recursos/hdri/` | `loadEnv` |
| caras Roblox (ojos, calcomanías) | `caras-roblox/` + `catalog.json` | solo motor clásico |

**Si falta algo**, porque se dejó fuera para no pasar de 100 MB:
- Más PBR y HDRI: `../recursos/tools/bajar_pbr.sh nombre` y `bajar_hdri.sh nombre` (Poly Haven, CC0; necesitan acceso a huggingface.co).
- Muebles, vehículos, ropa estampada y texturas: en este mismo repo, `plugins/roblox-shorts/skills/roblox-shorts/template/` (`kits/ vehicles/ outfits/ textures/`).
