# Paso a paso — de la referencia al MP4 entregado

Comandos reales (pieza de ejemplo `weihnacht`; cambia `<p>` por el nombre nuevo). Todo se hace en el repo `enzotiktok2212-lab/enzo-animar-claude`, en la rama de la sesión. **Commit + push tras cada paso** y `pieces/<p>/LOG.md` al día.

## 0. Contenedor nuevo
```bash
./preparar-entorno.sh pieces/weihnacht   # Whisper small, node_modules del motor, comprueba ffmpeg y Playwright
```

## 1. Analizar la referencia (MP4 del usuario)
```bash
cp referencia.mp4 $SCRATCH/ref.mp4 && ffprobe $SCRATCH/ref.mp4
python3 plugins/animate/skills/animate/tools/transcribir.py $SCRATCH/ref.mp4 $SCRATCH/raw.json --lang de --txt $SCRATCH/t.txt
```
- Cortes: diferencia de fotogramas (`fps=15,scale=36:64,gray`, umbral 10–12) → nº de planos y segundos por plano.
- Hojas de contacto a 2 fps (10×4) para ver cada escena.
- Escribe `pieces/<p>/analisis.md` (modelo: `ejemplos/adrian/analisis.md`). Nunca subas el vídeo ni sus fotogramas.

## 2. Guion → [guion.md](guion.md)
`skript.txt`, `skript_es.txt`, `skript_elevenlabs.txt`. El usuario lo aprueba y genera la voz en ElevenLabs v3 → `pieces/<p>/audio/voz-original.mp3`.

## 2b. Mejoras sobre el anterior
Escribe en `LOG.md` las ≥5 mejoras respecto al último vídeo (SKILL §0c) antes de tocar código.

## 3. Copiar la plantilla
```bash
mkdir -p pieces/<p> && cd pieces/<p>
cp ../weihnacht/{serve.mjs,index.html,render.sh,render2.mjs,rango.sh,trozos.sh,juntar.sh,watchdog.sh,mids.mjs,sheet.py,cues.mjs,sfx.py,mezclar.sh,marca.py,finish.sh,cover.mjs,prep_audio.py,armar.py,package.json} .
cp -r ../weihnacht/src ../weihnacht/fonts . && mkdir -p audio && cp ../weihnacht/audio/{campanita-recortada.wav,musica-fondo.wav} audio/
ln -s ../../recursos recursos && ln -s ../weihnacht/node_modules node_modules   # o npm install
```
Cambia: `DUR` en `src/main.js`, `render.sh`, `mezclar.sh`, `sfx.py`; el nombre del MP4 en `finish.sh`; vacía `src/p/` (deja `0_h.js` como modelo de ayudas).

## 4. Voz: silencios y tiempos de palabra
```bash
python3 ../../plugins/animate/skills/animate/tools/transcribir.py audio/voz-original.mp3 audio/raw_words.json --lang de
python3 prep_audio.py audio/voz-original.mp3 audio/raw_words.json skript.txt audio .055
```
Salen `audio/voz-sin-silencios.wav` y `audio/words.json` (cada palabra con su segundo). Revisa orden y palabras sueltas. Haz `tiempos.txt` (frase → segundo de inicio) para planificar.

## 5. Mundo y reparto
- `src/<x>welt.js`: escenarios (pueblo, interiores) con PBR, relieves, atrezo; cada escenario en su X lejana y `use('KEY')`.
- `src/<x>volk.js`: personajes nuevos — paso a paso en [personajes.md](personajes.md); (ropa, pelo 3D `ponPelo`, accesorio, color dominante), extras Roblox reales.
- Cabecera de `main.js`: imports del mundo, luz del lugar (HDRI), moodes. → [calidad-imagen.md](calidad-imagen.md)

## 6. Planos
- `src/p/a.js … e.js` (~60 s cada uno), un `shot()` por frase o media frase, cambio cada 1,2–1,3 s, comentario con la frase encima. → [animacion.md](animacion.md), [movimiento-natural.md](movimiento-natural.md)
```bash
python3 armar.py        # inserta src/p/*.js en //@@PLANOS@@ → src/index.js
```

## 7. Revisión de TODOS los planos (obligatoria, repetir hasta que esté bien)
```bash
node mids.mjs "http://pieza/index.html?ss=1&ao=0" review all .12 && node mids.mjs "http://pieza/index.html?ss=1&ao=0" review60 all .6
python3 sheet.py review && python3 sheet.py review60
```
Mira cada hoja con [checklist.md](checklist.md) (modelo: `ejemplos/schluck/revision-planos.jpg`); corrige y repite.

## 8. Sonido
```bash
node cues.mjs     # → audio/cues.json (efectos de cada plano + transiciones + zooms) y audio/shots.json
python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav
python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-final.wav   # campanitas 0 s y cada ≤10 s (edita T)
```
Si falta un efecto en `sfx.LIB`, crea un alias. Música larga: bucle y corte con fundido al final. Recuerda al usuario escuchar la mezcla.

## 9. Render (cuando el usuario diga «ya puedes renderizar»: sin más revisiones)
```bash
./render.sh                       # 4 procesos, idempotente (salta fotogramas hechos)
# o repartido: aquí ./rango.sh 0 1806 4 ; sesiones hijas ./rango.sh A B 4 && ./trozos.sh A B → push a claude/<p>-render-N
./juntar.sh renders/partes        # si fue repartido
./finish.sh                       # → renders/<p>.mp4 (x264 crf 17 + AAC 192k)
```
Lánzalo en segundo plano, da una estimación de duración y deja una comprobación programada; no cuentes el progreso. Comprueba fotogramas = ceil(DUR·30).

## 10. Portadas y descripción
```bash
node cover.mjs    # src/p/z_cover.js → renders/portada-1.png, portada-2.png
```
`tiktok.md` con descripción + comentario fijado + traducción. → [estilo.md](estilo.md) §Portadas, [guion.md](guion.md) §5.

## 11. Entrega
MP4 + 2 portadas + descripción **a la vez** (SendUserFile, `display: attach`). Commit + push del código (nunca MP4, referencia ni capturas de revisión).
