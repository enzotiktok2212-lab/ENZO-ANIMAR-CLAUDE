# Guion: cómo se escribe y cómo está estructurado

## A. La forma, en números (28 guiones reales)

| Qué | Valor real |
|---|---|
| Palabras | 380–660 (lo normal, 430–550) |
| Duración | 1:15–2:35 · **≈4,25 palabras por segundo** con la voz habitual |
| Palabras por frase | media 5–7,5; el 80–95 % tiene 10 o menos |
| Frase más larga | 14–18 palabras, y solo una o dos |
| Conectores de causa (denn, deshalb, also, doch, aber…) | uno cada 15–25 palabras |
| Sorpresa | cada ≤10 s · duda o mini-gancho cada 5–7 s |
| Preguntas al espectador | ninguna (dentro de un diálogo sí valen) |

## B. El esqueleto

Todos los guiones siguen este orden. Es la plantilla para rellenar:

| # | Bloque | Seg. aprox. (vídeo de 2 min) | Frase tipo |
|---|---|---|---|
| 1 | **Regla** | 0–3 | «In dieser Stadt [algo imposible], [cuándo o con quién].» |
| 2 | **Tres ejemplos que escalan**, el último inquietante | 3–6 | «Eisdielen. Freibäder. Sogar Menschen.» |
| 3 | **Peligro de hoy** | 6–12 | «Und heute …» |
| 4 | **Yo, la excepción**, con un defecto y un secreto | 12–18 | «Ich bin hier der Langsamste. Aber ich bin auch der Einzige, der weiß, …» |
| 5 | **Cómo funciona la regla**: 2 o 3 leyes, cada una mostrada con una acción | 18–40 | «Denn wem ein Läufer gehört, dem gehört auch seine Linie.» |
| 6 | **Siembra**: un detalle gracioso que luego será la solución | 40–55 | «Letztes Jahr bin ich mal um einen Kürbis herumgelaufen.» |
| 7 | **Giro de mitad**: lo que creíamos no era así, o confieso algo | ~60 | «Weil ich ihm die Stelle gezeigt habe.» |
| 8 | **Callejón sin salida**: cualquier opción es mala | 60–75 | «Berührt er sie, … Geht sie weg, …» |
| 9 | **Mi defecto es el plan** | 75–90 | «Denn auf den Langsamen achtet keiner.» |
| 10 | **Clímax con cuenta atrás** | 90–105 | «Noch drei Schritte.» «Noch zwei Schritte.» |
| 11 | **Falsa victoria** | 105–110 | «Sie dachten, es ist vorbei.» |
| 12 | **Último giro**, que reutiliza la regla con otro sentido | 110–120 | «Aber es klingt immer noch nicht echt.» |

## C. Los tres vídeos de referencia, por dentro

**`kreis`** (659 palabras, 2:34) — final oscuro. Regla → ejemplos → amenaza → secreto · tres leyes enseñadas con la caza de Svea · siembra: la calabaza dorada · cuenta atrás de callejones (5, 3, 1) · confesión a mitad · línea dorada a escondidas · la amiga queda dentro · falsa victoria · el débil se vuelve el villano. *Truco*: la cuenta atrás empieza en el segundo 40 y no para.

**`statist`** (497 palabras, 1:57) — final abierto. La regla se ve sobre cada cabeza · «la tuya no la ves» (semilla del final) · humor del invisible · el villano · accidente: el héroe se hace un selfi y salva el villano · la palabra crece y se pone roja · revelación: solo dice lo que otros piensan · un perro lo demuestra · todos miran encima de mí y **no se dice qué pone**. *Truco*: cada espectador escribe su palabra en los comentarios.

**`pfeile`** (537 palabras, 2:15) — final emotivo. Regla + 10.000 arqueros apuntándome · injusticia (yo las hago, él firma) · siembras escondidas: marca bajo la pluma, golpes en el suelo, 9.999 frente a 10.000 · prueba de la reina · me usa de escudo · pruebas que crecen: 1 → 3 → 10.000 · una flecha no se para · era de papá. *Truco*: tres detalles que parecían chiste resultan ser la misma pista.

## D. De la idea al guion en 7 pasos
1. **Regla** en una frase de ≤16 palabras. Prueba: ¿se puede dibujar?, ¿alguien piensa «y yo qué haría»?
2. **Último giro** antes que nada: ¿qué significado nuevo puede tener esa misma regla?
3. **Mi defecto**: algo que en la frase 4 sea vergonzoso y en el bloque 9 sea la solución.
4. **Dos o tres siembras** disfrazadas de chiste.
5. Escribe los 12 bloques, una línea cada uno, con el segundo aproximado.
6. Redacta en alemán con frases cortas. Cada frase tiene que darle al menos un plano: si no se puede ver, bórrala.
7. Pasa el medidor, corrige y enseña la versión con su traducción:

```bash
python3 guion.py guion.txt
```
En `guion.txt`, cada bloque lleva el alemán con etiquetas, `^` donde cae una sorpresa y `°` donde nace una duda, y debajo `ES:` con la traducción:
```
[mysteriously] In dieser Stadt gehört dir alles, was du einmal ^komplett umrundest.
ES: En esta ciudad es tuyo todo lo que rodeas por completo una vez.
```
Escribe él solo `skript.txt`, `skript_es.txt` y `skript_elevenlabs.txt`, y calcula duración, planos necesarios y huecos sin sorpresa.

## E. Del guion a los planos
Una frase = 1 a 3 planos. Añade al lado de cada frase la acción y la cámara antes de programar:

| Frase | Planos | Se ve |
|---|---|---|
| «Vito drehte eine enge Runde um sie.» | 2 | desde arriba, la línea roja se cierra · cara de Svea que se da cuenta |
| «Da wurde Svea rot.» | 1 | el rojo le sube por el cuerpo, de pies a cabeza |
| «Und dann auch ihre Linie.» | 1 | la línea verde se vuelve roja, corriendo hacia cámara |

---

# Reglas de trabajo

Ejemplos completos en `../ejemplos/<vídeo>.md`: guion en alemán, español y ElevenLabs, análisis, descripción y código de los primeros planos.

## 1. Analizar la referencia → `analisis.md`
1. Datos: duración, palabras, nº de cortes y segundos por plano. Vistas, si el usuario las da.
2. Tabla de tramos: tiempo → qué pasa → para qué sirve.
3. **Por qué funciona**, la razón principal primero. Marca lo que es valoración tuya y no dato.
4. Sorpresas y mini-ganchos, con su segundo.
5. RPM esperado por el tema (ver [catalogo.md](catalogo.md)).
6. **Qué se conserva y qué se cambia.**

Mira los fotogramas, no solo la transcripción: hoja a 1–2 imágenes por segundo, y los 6 primeros segundos a 4 por segundo.

## 2. Qué se conserva y qué se cambia
- Se conserva la **mecánica**: la regla, el orden de los giros y la energía del gancho.
- Se cambian **situaciones, ejemplos, nombres, ciudad, edades, cifras, comidas, objetos, chistes, reparto, ropa y encuadres**. En `stern` el usuario pidió expresamente cambiar también las situaciones y no solo los datos.
- **No inventes otra historia** (petición del usuario, `haelfte`, 27-12-2026): mismos hechos y mismos giros, en el mismo orden, parafraseados. Antes de escribir, busca qué frena la retención en el original (frases gemelas, inventarios, explicaciones repetidas, epílogo largo) y recórtalo; pon la causalidad donde empuja y un mini-hook antes de cada bloque.
- Al menos una idea propia que mejore la historia: una pista sembrada, un final mejor (`hochzeit`: la abuela nota que la tarta se tambalea; `stern`: la niña lo mira a los ojos).
- **Cambiar objetos y nombres no basta** (petición repetida: `stern`, `sorry`): los giros se quedan, pero la mayoría de las escenas se cuentan de otra manera. Haz la tabla «original → nuestra escena» antes de enseñar la v1. Lo mejor es un gesto propio que se repita y cambie de sentido (la reverencia de `sorry`).
- Si el resultado se puede poner al lado del original y parece una traducción, falta trabajo (pasó con la v1 de `haelfte`).

## 3. Estructura
| Tramo | % | Qué pasa |
|---|---|---|
| Gancho | 0–8 | «In dieser Stadt…» + regla + hasta 3 ejemplos que escalan |
| Yo | 8–18 | soy la excepción, tengo un defecto o un secreto |
| Cómo vive la ciudad | 18–32 | consecuencias graciosas o inquietantes de la regla |
| Problema | 32–50 | alguien abusa de la regla, o la regla me toca a mí |
| Giro | ~50 | lo que creíamos no era así |
| Plan | 50–70 | mi defecto es la solución (sembrado antes dos veces) |
| Clímax | 70–90 | cuenta atrás, repetición o persecución |
| Final | 90–100 | reutiliza la regla del principio, con otro sentido |

## 4. Reglas de escritura (del usuario)
- Frases **cortas**, 3–10 palabras. Una idea por frase.
- **Conectores de causa y consecuencia**: denn, deshalb, weil, also, damit, trotzdem, seitdem, doch. Sin abusar.
- **Una sorpresa cada ≤10 s** (petición del 29-12-2026, `gertrud`; antes eran 15): algo dramático, emotivo, gracioso o raro que no se vea venir. Compruébalo con números: marca cada una con «^» y mide los huecos con `python3 guion.py guion.txt`.
- **Algo que retenga cada 5–7 s** (petición, `pflicht`): sorpresa cada ≤9 s y, entre medias, un mini-gancho o una duda. `guion.py` mide las dos cosas («^» sorpresa, «°» gancho).
- **Mete al espectador dentro** en 3–5 momentos (petición, `pflicht`): «Stell dir die Wand neben deinem Bett vor», «Jetzt sitzt du auf diesem Stuhl». En afirmación, nunca como pregunta.
- **Dos giros al final** (petición, `pflicht`): el primero malo, para que crean lo peor; el último bueno y devastador, sin salirse de la historia. Mejor si los dos salen del mismo objeto y le cambian el sentido a una frase del principio.
- **Palabras débiles y fuertes** (petición, `pflicht`): antes de enseñar el guion, repasa cada párrafo, quita lo que explica o repite y deja la palabra fuerte al final de la frase.
- **Mini-ganchos que siembren una duda** y hagan esperar lo siguiente, como afirmación y nunca como pregunta: «Komisch war nur: Sie sah dabei gar nicht nach oben», «Genau deshalb hätte ich am nächsten Tag fast alles verloren».
- **Escenas originales que digan lo mismo**: el usuario quiere que se cambien hasta el protagonista y el lugar, no solo los objetos (en `gertrud`, la v1 pasaba de colegio a fútbol y aun así pidió una chica en vez del niño y más escenas nuevas).
- **Busca las fugas antes de enseñar el guion** (petición, `tutorial`): léelo como espectador. Si a la mitad hay una escena que parece el final, la frase siguiente abre un misterio nuevo; si hay pruebas en fila, una se resuelve de forma inesperada; y el giro final cambia el sentido de una frase del principio.
- **Recortar no es vaciar** (`tutorial`: «le estás quitando mucho»): de una referencia larga (7 min) se conservan todas las escenas clave y los mejores chistes, dichos en una o dos frases. Se quitan repeticiones y peleas largas, no escenas buenas. 700 palabras fueron pocas; la versión siguiente tiene unas 900.
- **Fuera todo lo que no aporta.** El usuario casi siempre pide recortar: en `wachstag` se pasó de 678 a 430 palabras; en `blume`, de 587 a 485. Es mejor llegar ya corto.
- **Escenas emotivas que no se vean venir** (petición, `kerzen`): además de los giros del original, 2–3 momentos propios que salgan de una pista ya sembrada (el cumpleaños adelantado, la frase cariñosa que luego duele).
- Ejemplos en serie: **tres como máximo**, de menos a más, y que vuelvan después.
- Cada número dicho saldrá en pantalla: escribe números concretos.
- **Nada de preguntas al espectador ni llamadas a la acción.**
- Marcas reales, solo en positivo («Wer will denn bitte keinen Porsche?»).
- Un nombre alemán muy común para el personaje clave ayuda a que lo manden a un amigo (`riese`: Lukas).

## 5. Duración
- Con la voz habitual en alemán, ya sin silencios: **≈4,2–4,3 palabras por segundo** (430 palabras ≈ 1:42–1:55; 500 ≈ 2:00; 650 ≈ 2:35).
- En portugués, ≈13–14 caracteres por segundo.

## 6. ElevenLabs
- Modelo **Eleven v3** (las etiquetas solo funcionan ahí). Números en letra.
- **Etiquetas en todo el guion**: una emoción por frase o cambio de tono: `[excited] [serious] [whispers] [sad] [mischievously] [shouting] [laughs] [sighs]`.
- Si hay varios personajes: cada diálogo en su línea, con una etiqueta de voz fija por personaje y `[normal voice]` al volver al narrador (`../ejemplos/riese.md`).
- Gritos repetidos: `[excited][shouting][very fast]`, y repetir `[very fast]` cada dos (`../ejemplos/huss.md`).
- Muchas etiquetas alargan la voz.
- **Un solo bloque, nunca en partes** («todo tiene que ir junto», `tutorial`): las etiquetas que se repiten sobran.

## 7. Qué se entrega
Alemán en un bloque para copiar, su traducción al español y la versión de ElevenLabs en otro bloque. Guarda los tres archivos en la pieza y espera la aprobación y la voz.
