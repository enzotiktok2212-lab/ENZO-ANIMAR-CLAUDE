# Sonido

`./ton.sh` hace toda la cadena (~40 s): lee los efectos de los planos → efectos → tensión → ambiente → música → campanitas → cierre. Sale `renders/mezcla-final.wav`. Con `./ton.sh nocues` no vuelve a leer los planos.

| Pista | Nivel | Nota |
|---|---|---|
| voz | −16 LUFS, nivelada | siempre delante |
| música | −24 LUFS | `audio/musica-fondo.mp3`, la del canal, en todo el vídeo |
| voz | −16 LUFS | siempre delante |
| música | −24 LUFS | `audio/musica-fondo.mp3`, la del canal, en todo el vídeo. Si el usuario pide otra «con buen volumen» (`gertrud`, 29-12: MONTAGEM SETHRON, la de `schach`), −20 LUFS con un hueco de −5 dB en 1100 y 2600 Hz (`mezclar.sh`), y se comprueba la voz transcribiendo la mezcla |
| tensión | −27 LUFS | `drama.py`: risers, golpes, cuerdas, pulso, coro |
| efectos | −30 LUFS | se apartan solos mientras habla la voz |
| ambiente | −43 LUFS | calle, campo, interior, noche, lluvia… por tramos |
| **mezcla** | **≈ −13,7 LUFS** | pico ≈ −2 dB |

## Efectos
- En cada plano: `[[segundos desde el corte, 'nombre', volumen], …]`. Uno por acción, realista. Los huecos de más de ~1 s se rellenan solos.
- Nombres: los de `LIB` en `sfx.py`, más `r_<archivo>` y los alias en español de `../recursos/sfxlib.py` (`pasos correr puerta_abre portazo cristal_roto monedas chapoteo lluvia trueno viento gente latido reloj risa grito jadeo campana…`). Lista de grabaciones: `../recursos/sfx/indice.tsv`.
- Si falta uno, crea un alias en `sfx.py` a partir de una grabación, no de un pitido.

## Tensión (`drama.py`)
Se escribe al final, con los planos cerrados: `(segundo, capa, volumen, {'d': duración})`.
- El `d_riser` **acaba justo en el corte** de la revelación, y ahí cae el `d_hit`.
- Capas: `d_riser d_hit d_rueck d_puls d_streicher d_traurig d_chor d_wunder d_herz d_uhr d_blech d_fall taiko`.
- Un momento de casi silencio antes de la frase importante vale más que otro golpe.

`AMB` = `(desde, hasta, ambiente)`: `wiese gasse zimmer pool himmel abend regen`.

## Trucos
- Bajo el agua, la música se apaga (paso bajo por tramos en el `mezclar.sh` de `stern`).
- Un sonido puede contar la regla: en `pfeifer`, el silbido sube y baja con la distancia.
- Cambiar de canción a mitad: `../motor/modulos/schach/musica.py`.
- Cambiar de canción a mitad: `../motor/modulos/schach/musica.py`; mejor `../motor/modulos/gertrud/musica.py`: tabla de cortes con silencios y volumen por tramo, golpes de la canción en los momentos fuertes. La canción está en `pieces/gertrud/audio/musica-sethron.mp3`.
- **Campanita** del canal: automática en 0 s y cada ≤10 s al empezar frase (`marca.py`).
- Tú no puedes oírlo: comprueba niveles, huecos y que no haya cortes, y **pide al usuario que lo escuche**.

## Lecciones de `pfeile`
- Antes de escribir los planos no hace falta que el efecto exista: al final, compara los nombres usados con `sfx.LIB` (`import sfx`) y crea los que falten. Un nombre desconocido no suena y no avisa.
- `sfx.py` de `pieces/pfeile` tiene arco y flechas propios: `bow_shot`, `bow_many`, `arrow_vib`, `arrows_up`, `arrows_fall`, `knock_long`.
- Cuando algo se detiene ante una cara, deja hueco visible: cámara a 30–45° de lado; de frente parece que lo atraviesa.
- **La mezcla caduca**: si después de `ton.sh` se mueve un plano, cambia un efecto o se toca la voz, hay que volver a pasar `./ton.sh` antes de `./finish.sh` (si el vídeo ya está montado, basta con cambiarle el audio sin recodificar la imagen). En `sorry` el silbido de la bola sonaba 66 segundos antes.
- **La voz se nivela siempre** (pedido el 29-12-2026 en `gemeos`: «hay partes de la narración que se habla bajo»). ElevenLabs susurra las frases tristes: había hasta 20 dB entre palabras. `nivel_voz.py` (lo llama `ton.sh`) sube cada palabra hasta el nivel común, primero por frase y luego por palabra, y comprime suave; escribe `audio/voz-nivelada.wav` con la misma duración. Lo normal al acabar: palabras entre −2,5 y +1,5 dB y ninguna frase por debajo de −2,5 dB. Subir solo el volumen general no lo arregla. `nivel_mezcla.py renders/mezcla-final.wav audio/voz-nivelada.wav` dice, frase a frase, cuánto queda la voz por encima del fondo. Si el vídeo ya está montado: `ffmpeg -i video.mp4 -i renders/mezcla-final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k salida.mp4`, sin `-shortest` (corta los últimos fotogramas).

## Lecciones de `tutorial`
- El mezclador **ignora los `d_*` escritos en los planos** salvo que `drama.py` los recoja de `audio/cues.json`: usa el de `motor/modulos/tutorial/drama.py` (también pone risers que acaban en cada revelación).
- Separación mínima entre efectos: 0,42 s (si se juntan más, gana el más fuerte).
- Vídeos de más de 3 minutos con una canción corta: `musica.py` la monta con las bajadas en los giros.

## Música que ha pedido el usuario
- `zwillinge` y `platz` (29-12-2026): **TEMPOREX – Numbers** (184,5 s, a velocidad original), no la de la plantilla. Está en `pieces/platz/audio/musica-fondo.mp3`. Antes de mezclar, mira en el `LOG.md` del último vídeo qué música pidió y dile cuál vas a usar.
- El usuario ha pedido **MONTAGEM SETHRON** ya en `pfeile`, `tutorial`, `gertrud`, `hunger`, `fangen` y `deckel` (aquí, «a un volumen más alto de lo normal»: −18 LUFS, recorte en 1100 y 2600 Hz y `duck` 2; la voz queda igual de clara): propónla de entrada. Montaje más completo en `motor/modulos/hunger/musica.py` (bajadas medidas solas: 20,9 · 44,4 · 99,2 s; silencios en lo más triste).
- **Música**: el usuario pide TEMPOREX – Numbers. `audio/musica-fondo.mp3` de la plantilla es otra pista (101 s); la buena está en `pieces/julia/audio/musica-fondo.mp3` (184,5 s), igual que la de `kette`.
- `sfx.py` de `pieces/julia` trae sintetizados `pum_fino` (piiii), `pum_grosso` (prrrr) y `sneeze`.

- **En los vídeos en portugués, la música es TEMPOREX – Numbers** (pedido en `julia` y otra vez en `porquinho`, 31-12-2026, donde se puso SETHRON por error). SETHRON la ha pedido para los alemanes. Mira siempre el LOG del último vídeo **del mismo idioma**. Numbers va a volumen constante: `pieces/porquinho/musica.py` la deja seguida y solo mueve el volumen (baja en lo triste y antes de cada golpe). Nivel: −22 LUFS (la voz queda ≥8 dB por encima).
- `himmelstuer` (31-12-2026): dudaba entre SETHRON y «Numbers». «Numbers» no tiene graves ni golpes (nivel plano): mejor para historias tiernas; SETHRON, para acción. Con las imágenes hechas, dar las dos versiones cuesta 2 minutos (`motor/modulos/himmelstuer/musica.py numbers`).
- Transcribe la mezcla con `transcribir.py` y compárala con `words.json`. Si falta algo, transcribe también la voz sola: puede que no esté grabado.
- **Al recibir la voz, compárala palabra por palabra con `skript.txt`** antes de animar: ElevenLabs a veces se salta una frase corta y deja un suspiro (himmelstuer, «Sechzig Schwerter»). Si dos palabras del guion caben en menos de 0,5 s, sospecha. Se pide al usuario esa frase suelta. No lo confundas con música que tapa: transcribe también la voz sola.
- **La música va SEGUIDA desde el segundo 0 de la canción, sin cortes ni silencios** (corrección del usuario, `himmelstuer`, 31-12-2026: «no empieza donde normalmente empieza», «en algunas partes se corta», «se debería repetir como un bucle»). Manda sobre los montajes por trozos de `hunger`, `gertrud` y `deckel`. Usa `motor/modulos/himmelstuer/musica.py [sethron|numbers]`: volumen con curvas suaves (nunca menos de ×0,6), los huecos propios de SETHRON (42 y 66 s) rellenos con el compás anterior a tempo, y bucle si el vídeo es más largo. En `mezclar.sh`, ducking de la música 1,35 con 900 ms.
- `schneekugel` (31-12-2026): pidió **Numbers** cuando ya estaba montada con SETHRON. Archivo y montaje en `pieces/schneekugel` (`audio/musica-numbers.mp3`, `musica.py`: la canción sigue sin cortes y solo se mueve el volumen, porque no tiene bajadas). **Dile qué música llevará antes de mezclar.**

## Voz hecha aquí, sin ElevenLabs (`vorsatz`, 1-1-2027)
Solo si el usuario dice «genera tú la voz»; avisa de que no es su narrador de siempre.
- Chatterbox Multilingual en ONNX (MIT, `huggingface.co`, CPU) con una voz Piper libre de referencia por personaje (Thorsten, Kerstin). Guiones en `pieces/vorsatz/stimme/`.
- 2–5 tomas por frase con semillas distintas; se eligen con Whisper (texto exacto) y el tono f0. `ex` .5 narrador, .95–1.0 diálogos.
- `ausricht.py` alinea toma a toma: `voz.sh` junta mal las palabras cuando cambia el hablante.
- Corto en bucle: nada de cierre suave; `ton.sh` con fundido de .06 s.

## Lecciones de `stirn` (2-1-2027)
- Con SETHRON a −20 LUFS y tensión a −27, la voz quedaba 7,2 dB por encima; con música −21, efectos −30 y tensión −29, 8,3 dB (mezcla −13,4 LUFS). En frases de 2–3 palabras, baja el `d_hit` que cae encima.
- Efectos propios en `motor/modulos/stirn/sfx.py`: dragón, puerta de piedra, cinta adhesiva, marca mágica, estornudo enorme, esponja, pato.
