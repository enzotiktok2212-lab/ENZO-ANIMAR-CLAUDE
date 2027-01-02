# Guion

Ejemplos completos en `../ejemplos/<vídeo>/`: `skript.txt` (alemán), `skript_es.txt` (español), `skript_elevenlabs.txt` (con etiquetas), `analisis.md`.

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
- **Una sorpresa cada ≤10 s** (petición del 29-12-2026, `gertrud`; antes eran 15): algo dramático, emotivo, gracioso o raro que no se vea venir. Compruébalo con números: marca cada una con «^» en `gen.py` y calcula los huecos (`pieces/gertrud/gen.py`).
- **Algo que retenga cada 5–7 s** (petición, `pflicht`): sorpresa cada ≤9 s y, entre medias, un mini-gancho o una duda. `pieces/pflicht/gen.py` mide las dos cosas («^» sorpresa, «°» gancho).
- **Mete al espectador dentro** en 3–5 momentos (petición, `pflicht`): «Stell dir die Wand neben deinem Bett vor», «Jetzt sitzt du auf diesem Stuhl». En afirmación, nunca como pregunta.
- **Dos giros al final** (petición, `pflicht`): el primero malo, para que crean lo peor; el último bueno y devastador, sin salirse de la historia. Mejor si los dos salen del mismo objeto y le cambian el sentido a una frase del principio.
- **Un giro duro a mitad y otro al final** (petición, `hunger`): el de la mitad (≈60 %) cambia quién es alguien querido, el del final cambia el sentido de un gesto repetido desde el principio (mamá siempre aparta el plato: «Hab schon gegessen»). Las pistas se ven antes sin subrayarlas y el objeto pequeño guardado (media golosina) cierra la historia.
- **El ejemplo del gancho tiene que doler o impactar, no ser cotidiano** (petición, `stoere-ich`, 2-1-2027): la v2 abría con «¿tiene tarjeta de cliente?» y no transmitía nada; la v3, con «Mama? Kommt Papa wieder?» «Nein.». Mejor si es una escena del propio narrador y el final la repite con el sentido contrario.
- **Un giro fuerte cada ≤30 s**, además de las sorpresas (misma petición): márcalos con «#»; `pieces/stoere-ich/gen.py` mide los dos huecos.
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
- Si hay varios personajes: cada diálogo en su línea, con una etiqueta de voz fija por personaje y `[normal voice]` al volver al narrador (`../ejemplos/riese/`).
- Gritos repetidos: `[excited][shouting][very fast]`, y repetir `[very fast]` cada dos (`../ejemplos/huss/`).
- Muchas etiquetas alargan la voz.
- **Un solo bloque, nunca en partes** («todo tiene que ir junto», `tutorial`): las etiquetas que se repiten sobran.

## 7. Qué se entrega
Alemán en un bloque para copiar, su traducción al español y la versión de ElevenLabs en otro bloque. Guarda los tres archivos en la pieza y espera la aprobación y la voz.

## El gancho copia también la IMAGEN de la referencia (petición del usuario, «hunger», 30-12-2026)
- No basta con traducir la primera frase: la **primera escena** debe calcar la del original en qué se ve, encuadre, luz y orden de planos (con nuestros personajes y decorado). Antes de animar, saca una tira del original (`fps=3`, primeros 9 s) y pon la nuestra al lado.
- En «hunger» el original abre con el protagonista a oscuras, ojos encendidos y poder en las manos (cuerpo entero desde abajo → cara). Nosotros abríamos con un bebé: hubo que rehacerlo. Ejemplo hecho: `pieces/hunger/src/p/1_haken.js`, planos 0 y 1,23 (gesto `macht` con `gl: 1` = ojos encendidos, en `gesicht.js`; `ladung`, `augenL`).
- Adelantar una imagen del minuto fuerte de la historia (sin explicar nada) sirve de gancho y no destripa el giro.

## Lecciones de `porquinho` (31-12-2026)
- **Peticiones (like, comentar, compartir, guardar) lo antes posible sin que suenen forzadas**: like y comentario hacia el segundo 16, compartir «con todas las personas que puedas» hacia el 20, guardar hacia el 34. Entran porque la historia las necesita (el cerdito tiene hambre de monedas y él solo no lo llena), repartidas y cada una con su chiste.
- **Antes de enseñar el guion, compáralo con el original**: segundo de la primera petición, duración, dónde harían scroll y por qué. Suele ganar el original en los primeros 30 s (va más directo) y el nuestro después (tiene causa); se une lo mejor de los dos.
- `pieces/porquinho/gen.py` mide sorpresas («^») e interacciones («@»). Portugués con esta voz: 1324 caracteres = 92 s sin silencios (14,4 por segundo).
- **La primera escena tiene que ser un suceso, no una vista general** (corregido tras la entrega: «un mejor gancho, más llamativo»). La v1 abría con el decorado desde lejos. La v2 abre con el protagonista en peligro en el fotograma 0 (sale volando agarrado al vídeo mientras el cerdito lo aspira, con la mano tendida a cámara) y encadena: cifras que caen de una en una con la palabra «2027», dedos que resbalan, y se estampa en el hocico en «some!». Receta en `motor/modulos/porquinho/p/1_gancho.js` (`sopro`, `bandeira`).
## Un segundo personaje con aura (petición del usuario, `himmelstuer`, 31-12-2026)
Además del protagonista, alguien que parezca no valer nada y que al final impresione. Se siembra pronto con una frase corta y se paga al final con la misma palabra (`skript_v5.txt`: «Dabei war er nur Koch. Ohne ein einziges Schwert.» → «Der Koch ohne Schwert. Ganz allein hielt er … ein riesiges Tor zu.»).
