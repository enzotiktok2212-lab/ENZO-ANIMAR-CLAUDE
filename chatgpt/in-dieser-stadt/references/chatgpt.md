# Trabajar dentro de ChatGPT (o Codex)

Lo que hay en la máquina cambia según el producto y el plan, así que **no lo supongas: compruébalo** con `preparar.sh`. Esta skill trae dentro todo lo que suele faltar sin internet: three.js, fuentes, texturas, sonidos y música.

## Arranque
```bash
bash <carpeta de la skill>/preparar.sh          # comprueba, descomprime y dice qué hay y qué falta. La última línea es K=…
K=<lo que haya dicho>; cd <carpeta de trabajo>; bash $K/nueva-pieza.sh prueba
```
Trabaja en la carpeta donde se guardan los archivos del usuario (suele ser `/mnt/data`). Si la carpeta de la skill es de solo lectura, `preparar.sh` hace una copia y te da su ruta.

## Si falta algo
| Falta | Qué hacer |
|---|---|
| Playwright o Chromium | `nav.mjs` busca el de npm, el global y el que trae el paquete de Python. Si no hay ninguno: `pip install playwright` o `npm i playwright-core`; si el navegador está en otro sitio, `CHROME=/ruta/al/chrome` |
| Node | el paquete `playwright` de Python trae uno: `preparar.sh` lo encuentra y dice la línea `export PATH=…` |
| `numba` | nada: el sonido se mezcla igual, más despacio |
| Whisper | `voz.sh` usa `tiempos_sin_whisper.py`: reparte el guion entre los tramos de voz. Medido con `kreis`: error mediano 0,10 s, 9 de cada 10 palabras a menos de 0,43 s. Pide mejor al usuario los tiempos de ElevenLabs, si los tiene |
| No se puede abrir ningún navegador | **Dilo claramente y para.** Puedes entregar guion, código, sonido y lista de planos para renderizar en el ordenador del usuario. No lo sustituyas por imágenes fijas con zoom, recortes 2D ni un generador de vídeo sin que lo pida: eso es justo el vídeo lento y robótico que no quiere |

## Los comandos largos se cortan
- Ningún comando de más de ~4 minutos. El render va por tandas y sigue donde estaba: `./tanda.sh 240` repetido hasta que diga COMPLETO.
- Las revisiones, de 4–8 planos cada vez.
- La máquina puede borrarse: tras cada avance (guion, planos, mezcla) guarda un zip de la pieza sin `renders/frames` y dáselo al usuario:
```bash
cd pieces && zip -qr ../<p>-avance.zip <p> -x '*/renders/frames/*' '*/node_modules/*' '*/recursos/*'
```

## Cuánto tarda de verdad
Todo se dibuja con el procesador. Medido con 4 CPU a 2,8 GHz y nada más en marcha:

| Calidad de `tanda.sh` | Fotogramas por minuto | Un minuto de vídeo |
|---|---|---|
| `hd` (720p con toda la luz, ampliado a 1080), 2 procesos | ~35 | ~50 min |
| `rapida` (borrador), 2 procesos | ~30–70 | 25–60 min |
| `media` (1080p), 4 procesos | ~5 | horas: no merece la pena aquí |

Además, **cada tanda pierde entre 20 s y más de 1 min en arrancar**: tandas de 240 s o más, nunca de 60. Con menos CPU tardará más. **Mide la primera tanda y di al usuario el tiempo que resulte**, sin inventarlo. Más de 2 procesos con 4 CPU no acelera: se estorban.

Para que no se haga eterno:
1. Trabaja por escenas: 5–8 s perfectos, los enseñas, y sigues.
2. `./tanda.sh 240 2 rapida` para ver el vídeo entero en borrador antes de gastar tiempo en la calidad final.
3. El render final, mejor en el ordenador del usuario si tiene tarjeta gráfica. Con `GPU=1` delante, `nav.mjs` deja de forzar el dibujo por procesador (no está probado en su equipo: que haga antes una tanda corta).

## Por qué ChatGPT tiende a hacerlo lento, y cómo evitarlo
1. **Escribe pocos planos y muy largos.** Calcula primero cuántos hacen falta (segundos ÷ 1,1) y no pares hasta tenerlos.
2. **Anima con interpolación lineal.** Prohibido `lerp` para gestos: claves de `steht`/`spielt`.
3. **Comprueba con fotos sueltas.** Una foto no enseña el ritmo: `pulso.mjs` y las tiras de `beweg.sh`.
4. **Hace una sola pasada.** Aquí hay tres: bloqueo → actuación → cámara y remate ([escena-paso-a-paso.md](escena-paso-a-paso.md)).
5. **Resume o simplifica el motor.** No escribas uno nuevo ni «una versión más sencilla»: usa `motor/actual` tal cual.
