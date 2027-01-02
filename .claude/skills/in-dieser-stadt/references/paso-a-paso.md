# Paso a paso: de la referencia al vídeo entregado

`<p>` es el nombre de la pieza (minúsculas, sin acentos). Los comandos se lanzan desde `pieces/<p>`, salvo los de `$K`.

## 0. Preparar
```bash
K=.claude/skills/in-dieser-stadt; $K/preparar.sh
```

## 1. Referencia
```bash
ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of default=nw=1 ref.mp4
python3 $K/motor/actual/transcribir.py ref.mp4 raw.json --lang de --txt t.txt        # --lang en, es, pt…
ffmpeg -i ref.mp4 -vf "fps=2,scale=160:-2,tile=10x4" hoja%02d.jpg                     # todas las escenas
ffmpeg -i ref.mp4 -t 6 -vf "fps=4,scale=270:-2,tile=8x3" gancho.jpg                   # el gancho, despacio
ffmpeg -i ref.mp4 -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 | grep -c pts_time   # cortes
```
Trabaja en la carpeta temporal: la referencia nunca entra en el repo.

## 2. Pieza y guion
```bash
$K/nueva-pieza.sh <p>
```
Escribe `analisis.md`, `skript.txt`, `skript_es.txt` y `skript_elevenlabs.txt` ([guion.md](guion.md)). Commit y push. **Espera la aprobación y la voz.**

## 3. Voz
```bash
cp <voz del usuario> audio/voz-original.mp3 && ./voz.sh audio/voz-original.mp3        # «pt» detrás para portugués
```
Deja `audio/words.json` (cada palabra con su segundo), `audio/huelle.json` (volumen, para los labios), `tiempos.txt` (cada frase con su segundo) y la duración en `pieza.json`. Comprueba:
- «sin pareja» bajo. Si la voz se saltó una frase, quítala de los tres guiones; si dice otra cosa, corrige `skript.txt`. Luego repite solo el corte: `SOLO_CORTE=1 ./voz.sh audio/voz-original.mp3`.
- En `pieza.json`, `"clave"`: las palabras que salen más grandes en el subtítulo.

## 4. Mejoras
Al menos 5 en `LOG.md`, concretas y comparadas con el último vídeo (mira `../ejemplos/README.md` y [catalogo.md](catalogo.md)).

## 5. Mundo y reparto
- `src/welt.js`: qué mundo se carga y las ayudas `stadt(hora, {...})`. El mundo nuevo, en su archivo (`src/<nombre>.js`).
- `src/besetzung.js`: personajes nuevos ([personajes.md](personajes.md)); se dan de alta en `src/main.js` con `rolle('Nombre', macheNombre)`.
- Antes de modelar, mira si ya existe en [motores.md](motores.md): nieve, mar, capilla, puerto, castillo, gigantes, efectos de batalla…

## 6. Planos
Uno o dos planos por frase en `src/p/1_….js`, `2_….js`… (en orden de nombre). Encima de cada `shot`, la frase y lo que se ve. API en [motor-actual.md](motor-actual.md).
```bash
python3 armar.py                                  # une todo en src/index.js (hazlo tras cada cambio)
./schau.sh rvA "1-12" ".25,.8"                    # monta y saca una hoja con dos momentos por plano
```

## 7. Revisar → [checklist.md](checklist.md)
Una sola herramienta a la vez: cada una abre 4 navegadores y dos juntas agotan la memoria («Target crashed»).
```bash
./sicht.sh rv1 "1-40" ".12,.5,.88"                # encuadre: recortes, subtítulo y tapados, con aviso por plano
node rand.mjs all ".1,.5,.9" 0/1                  # márgenes de todos los personajes, también los secundarios
./beweg.sh mv 1 40                                # tiras de movimiento: nadie quieto
node ordenz.mjs .15,.5,.9   # ningún plano depende del anterior: compara el estado de la escena sin dibujar (8 s). Basta con esta
for k in 0 1 2 3; do node ordenq.mjs $k/4 & done; wait   # ningún plano depende del anterior (obligatorio si se reparte el render)
```
Al final, **3 fotogramas por plano en calidad final** (con AO): hay fallos que solo se ven ahí ([imagen.md](imagen.md)).

## 8. Sonido → [sonido.md](sonido.md)
```bash
./ton.sh                                          # efectos + tensión + ambiente + música + campanitas → renders/mezcla-final.wav (~40 s)
```

## 9. Portadas y descripción → [portadas.md](portadas.md)
```bash
python3 armar_cover.py && node cover.mjs 0,1      # renders/portada-1.png y portada-2.png
```

## 10. Render → [render.md](render.md)
```bash
./rango.sh 0 500 4 && ./trozos.sh 0 500           # un tramo aquí; el resto, en sesiones hijas con ./hijo.sh N A B
./recoger.sh                                      # junta los trozos de las hijas
python3 kontrolle.py renders/k && python3 fallos.py   # control con los fotogramas definitivos
./finish.sh                                       # renders/<p>.mp4
```

## 11. Entregar
Copia el MP4 a la carpeta temporal y mándalo con las 2 portadas y el texto de `tiktok.md`, todo a la vez. Si pasa de ~250 MB, haz una copia con `./finish.sh 23`. Di en una línea qué ha mejorado y recuérdale escuchar la mezcla. Cierra `LOG.md` y actualiza el catálogo.
