# Motor — copia del código del último vídeo (`pieces/weihnacht/`, 20-12-2026)

Para leer y copiar. **El motor completo funciona dentro del repo** `enzotiktok2212-lab/enzo-animar-claude`, porque también necesita:
`recursos/` (HDRI, texturas PBR, nubes, relieves, pelo 3D, 730 efectos grabados: 126 MB), los mundos/repartos de cada pieza (`pieces/*/src/*welt.js`, `*volk.js`) y `node_modules` (three r170, fuentes).

| carpeta | qué |
|---|---|
| `src/main.js` | escena, luces y moodes (`day/dusk/night/inside/summer`), cámara (`cm/onBody/onFace/orbit`), subtítulos, pop-ups, transiciones, zooms, `renderShot` |
| `src/engine.js` | renderer, composer (GTAO, bloom, bokeh, SMAA, grade), personaje articulado, `applyPose`, primitivas, `outline` |
| `src/vivo.js` | caras vivas (parpadeo, miradas), `GEST`, `actuar` (muelle + retardo + respiración + peso), `caminar`, `saltar`, `shiver`, `camaraEnMano`, pájaros |
| `src/props.js`, `roblox.js`, `avatar.js`, `world.js` | atrezo, kit Roblox, avatares, mundo base |
| `src/caras/` | texturas de ojos y bocas |
| `src/ayudas-0_h.js` | ayudas del vídeo (escenarios, objetos en la mano, multitudes, fuegos, vaho) |
| `scripts/` | todo el pipeline: `preparar-entorno.sh`, `transcribir.py`, `prep_audio.py`, `armar.py`, `mids.mjs`, `sheet.py`, `cues.mjs`, `sfx.py`, `mezclar.sh`, `marca.py`, `render.sh`, `rango.sh`, `trozos.sh`, `juntar.sh`, `watchdog.sh`, `finish.sh`, `cover.mjs`, `serve.mjs` |
| `recursos/` | `recursos.js` (`loadEnv`, `cloudLayer`, `pbrMat`, `conPBR`, `relieve`, `loadPelos`, `ponPelo`), `anim.js`, `particulas.js`, `estabilidad.js`, `LEEME.md` |

Comprobado el 20-12-2026: `node mids.mjs "http://pieza/index.html?ss=1.5" out "1,7,14" .5` en `pieces/weihnacht` renderiza a 1080×1920 (ver `../ejemplos/weihnacht/fotogramas-motor.jpg`).
