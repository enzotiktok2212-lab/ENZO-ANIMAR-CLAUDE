# achou — LOG

- [x] Análisis [x] Guion v2 [x] Aprobación y voz (140,7 s → 119,9 s; DUR 120,033; 355 palabras) [x] Mundo y reparto [x] Planos (121) [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render [x] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. **Un gesto con significado** (`esconde`): el mismo «Achou!» en gancho, regla, ventanita y sombra; el giro se entiende sin palabras.
2. **Cielo en llamas pintado con capas** (rojo → ceniza → azul → aurora) y estrella que crece durante 60 s: la luz cuenta el tiempo.
3. **Padre con el hijo en brazos de verdad** (`colo`): el niño va sujeto y rebota con la carrera.
4. **Cámara dentro y fuera del mismo decorado**: puerta que abre, manivela, volante y ventanita reales; se ve al padre a través del cristal.
5. **La chaqueta cambia de dueño**: prenda suelta que vuela, cubre al niño y de adulto le queda bien.
6. **Efectos atmosféricos propios**: vento, palha, cinzas, brasas, líneas de velocidad y barrido de luz.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 29-12-2026, con la referencia: «solo tiene acciones, sin narrador, pero el nuestro sí va a narrar lo que pasa; añadir algunas frases del papá o del hijo; triste y emotivo; y otras escenas relevantes para dar más peso».
- Falta decidir con el usuario: música (la canción triste de la referencia o «Numbers») y 30 o 60 fps (`desafio` fue a 60 a petición suya).

## Continuidad obligatoria
- **El gesto «Achou!» es siempre igual**: manos abiertas a los dos lados de la cara, palmas al frente. Se ve en el gancho, en la regla y en la ventanita, porque es lo que se reconoce en la sombra.
- **En el destello NO se ve si el padre abre las manos.** Lo último que se ve de él es con las manos en los ojos. La sombra se enseña por partes: cuerpo primero, manos después.
- Cuando el bombero sale, la cámara no enseña la puerta por fuera: solo su cara y su mano tapando los ojos de Caio.
- El padre se quita la chaqueta antes de salir: la sombra va sin chaqueta. Caio la lleva desde ahí y también de adulto.
- El narrador es Caio adulto (25 años); de niño tiene 5.
- 29-12-2026, corrección del usuario al guion v1: «cidade no, mundo» → empieza por «Neste mundo,». Se mantiene «reabriram a cidade» (es el lugar que estuvo cerrado). Carteles, portada y descripción: «Neste mundo».
- 29-12-2026, segunda corrección: «creo que tiene mucho relleno». v2 de 355 palabras (antes 478): fuera apagón, hospital, deseo, viento, «ela batia no meu pé», segunda explicación de la rabia y «reabriram a cidade».
- 29-12-2026: el usuario manda la voz (= guion v2 aprobado).
- 29-12-2026: «que todo sea movido, todo con acciones y los efectos visuales; la música de fondo te la mandaré» → NO usar ni la de la referencia ni «Numbers»: esperar su archivo y ponerlo en `audio/musica-fondo.mp3`.
- 29-12-2026: **el usuario mandó la música** (vídeo de 216 s). Pidió: empezarla en **su segundo 20**, sonando desde el primer fotograma, y **a un volumen más alto de lo normal** → `audio/musica-fondo.mp3` ya recortada (20→141 s) y música a −19,5 LUFS en `mezclar.sh` (lo normal, −24). La canción baja sola hacia el segundo 114 del vídeo: encaja con «Só bem na hora do barulho… Achou, pai».

## Final y render (29-12-2026)
- Pedido del usuario: el hijo adulto con más barba (`barba` de mechones instanciados en `elenco.js`; `adulto.barba(v)`, solo desde los 96,5 s) y, cerca del final, que la imagen del hijo haciendo el gesto **se disuelva** en la del padre 20 años antes. Se encajó sin alargar el vídeo, acortando los planos de las manos: 119 (hijo) → transición `D` → 120 (padre, misma cámara `JJ(T)`) → 121 (los dos).
- `D` (en `main.js`): disolución real de dos escenas, 5 fotogramas a cada lado.
- 30 fps, T = 3601. Tramos: 0 450 900 1350 1800 2251 2701 3151 3601; hijas `claude/achou-render-1…7`, el último tramo aquí. Recoger: `./recoger.sh`; control `kontrolle.py`, `fallos.py`, `saltos.py`; final `./finish.sh`.
- Música del usuario desde su s 20, a −19,5 LUFS (normal −24). Voz sobre el fondo: mediana 10,8 dB.
- Retoque: suelo de la casa más largo (planos 5, 6 y 23), con `nach.sh` + `ersetzen.py`. Portadas rehechas a petición del usuario (ver `portadas.md` de la skill). Final: `renders/achou.mp4`, 120,03 s, 30 fps.
