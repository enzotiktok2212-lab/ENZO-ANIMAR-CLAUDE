# Paso a paso: de la referencia al vídeo entregado

`<p>` es el nombre de la pieza (minúsculas, sin acentos). `$K` es la carpeta que dijo `preparar.sh`. Los comandos se lanzan desde `pieces/<p>`, salvo los de `$K`. **No pases de fase sin cumplir su condición de salida.**

## 0. Preparar
```bash
bash $K/preparar.sh
```
**Salida**: dice LISTO. Si no, [chatgpt.md](chatgpt.md).

## 1. Referencia (si el usuario manda un vídeo)
```bash
ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -of default=nw=1 ref.mp4
ffmpeg -i ref.mp4 -vf "fps=2,scale=160:-2,tile=10x4" hoja%02d.jpg                     # todas las escenas
ffmpeg -i ref.mp4 -t 6 -vf "fps=4,scale=270:-2,tile=8x3" -frames:v 1 gancho.jpg       # el gancho, despacio
ffmpeg -i ref.mp4 -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 | grep -c pts_time   # cortes
```
Apunta duración, número de cortes, segundos por plano y qué pasa en cada tramo. **Salida**: `analisis.md` escrito.

## 2. Pieza y guion → [guion.md](guion.md)
```bash
bash $K/nueva-pieza.sh <p>
cd pieces/<p> && python3 guion.py guion.txt
```
**Salida**: `guion.py` aprueba **y el usuario ha dicho que sí y ha mandado la voz**. Párate aquí hasta entonces.

## 3. Voz
```bash
cp <voz del usuario> audio/voz-original.mp3 && ./voz.sh audio/voz-original.mp3        # «pt» detrás para portugués
```
Deja `audio/words.json` (cada palabra con su segundo), `audio/huelle.json` (volumen, para los labios), `tiempos.txt` y la duración en `pieza.json`. En `pieza.json`, `"clave"` son las palabras que salen más grandes en el subtítulo. **Salida**: «sin pareja» bajo y `tiempos.txt` con sentido.

## 4. Lista de planos, antes de programar
Número de planos = duración ÷ 1,1. Haz una tabla en `LOG.md`: segundo (de `tiempos.txt`) · frase · acción con un verbo que se vea · cámara · transición. **Salida**: están todos los planos, ninguno pasa de 2 s y hay al menos 5 mejoras respecto al último vídeo.

## 5. Mundo y reparto
- `src/welt.js`: qué mundo se carga y las ayudas `stadt(hora, {...})`. El mundo nuevo, en su archivo (`src/<nombre>.js`).
- `src/besetzung.js`: personajes nuevos ([personajes.md](personajes.md)); se dan de alta en `src/main.js` con `rolle('Nombre', macheNombre)`.
- Antes de modelar, mira si ya existe en [motores.md](motores.md): nieve, mar, capilla, puerto, castillo, gigantes, efectos de batalla…

## 6. Planos, en tandas de 4–6
Cada plano, por capas: [escena-paso-a-paso.md](escena-paso-a-paso.md). Después de cada tanda, el ciclo de [fluidez.md](fluidez.md).

Uno o dos planos por frase en `src/p/1_….js`, `2_….js`… (en orden de nombre). Encima de cada `shot`, la frase y lo que se ve. API en [motor-actual.md](motor-actual.md).
```bash
python3 armar.py && node pulso.mjs                 # ritmo y robotismo: tiene que decir APRUEBA
./beweg.sh mv 1 6 8                               # tiras de movimiento de los planos 1 a 6: míralas
python3 armar.py                                  # une todo en src/index.js (hazlo tras cada cambio)
./schau.sh rvA "1-12" ".25,.8"                    # monta y saca una hoja con dos momentos por plano
```

## 7. Revisar → [checklist.md](checklist.md)
Una sola herramienta a la vez: cada una abre varios navegadores y dos juntas agotan la memoria («Target crashed»).
```bash
./sicht.sh rv1 "1-40" ".12,.5,.88"                # encuadre: recortes, subtítulo y tapados, con aviso por plano
node rand.mjs all ".1,.5,.9" 0/1                  # márgenes de todos los personajes, también los secundarios
for k in 0 1; do node ordenq.mjs $k/2 & done; wait   # ningún plano depende del anterior (obligatorio si se reparte el render)
```
Al final, **3 fotogramas por plano en calidad final** (con AO): hay fallos que solo se ven ahí ([imagen.md](imagen.md)).

## 8. Sonido → [sonido.md](sonido.md) y [musica.md](musica.md)
```bash
./musica.sh canal                                 # o la que pida el usuario
./ton.sh                                          # efectos + tensión + ambiente + música + campanitas → renders/mezcla-final.wav
```

## 9. Portadas y descripción → [portadas.md](portadas.md)
```bash
python3 armar_cover.py && node cover.mjs 0,1      # renders/portada-1.png y portada-2.png
```

## 10. Render → [render.md](render.md)
```bash
./tanda.sh 240                                    # repetir hasta COMPLETO
./finish.sh                                       # renders/<p>.mp4
```

## 11. Entregar
MP4 + 2 portadas + texto de `tiktok.md`, todo a la vez. Di en una línea qué ha mejorado y recuérdale escuchar la mezcla.
