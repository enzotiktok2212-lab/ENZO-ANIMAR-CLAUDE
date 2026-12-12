# Papa Frita — análisis de la referencia («Petryk», 85 s)

Vídeo de 85 s, 576×1024, 102 cortes (~0,83 s por plano; ráfagas de 0,3 s en el gancho y en los «PETRYK!»). Doblaje alemán de un original inglés (subtítulos en inglés). Mundo Roblox muy saturado: césped verde, casas de colores, lluvia de billetes en casi todos los planos, cueva en la colina.

## Por qué se hizo viral
1. **Regla mágica + número desde el fotograma 0**: gritar una palabra = 1 $ que cae del cielo. Gancho con el grito «PETRYK!» y la ciudad bajo la lluvia de billetes.
2. **Giro emocional a mitad**: «nadie preguntó de dónde sale el dinero» → el dinero lo paga un conejo gigante y triste que lo ha vendido todo (zanahorias, manta, piedra favorita). Pasa de comedia de dinero a historia con corazón.
3. **El niño diferente se vuelve héroe**: hace lo que nadie hace — devolver 1 $ — y arrastra a todo el pueblo (callback de la abuela, el cartero y Kevin devolviendo lo suyo).
4. **Final feliz con nueva regla y remate**: ahora el conejo dice su propio nombre y es el conejo más rico del mundo.
5. Repetición del grito (≈ 15 veces) = ritmo y gancho sonoro.

## Estructura
| tramo | s | contenido |
|---|---|---|
| gancho | 0–9 | grito, regla, 1 $, el dinero cae del cielo, la abuela lo dice mientras teje |
| ejemplos (3+1) | 9–22 | abuela → fábrica de lana; cartero → reparte en helicóptero; Kevin en sueños → 2 m de dinero; alcalde 9 h en cada discurso |
| yo | 22–30 | lo digo en todas partes; lunes dinero a las rodillas, viernes el colegio desaparece; mar de dinero |
| giro | 30–41 | el conejo ya no sonríe; nadie preguntó de dónde sale; sigo los billetes colina arriba; cueva: sin zanahorias, sin cama, conejo gigante y triste |
| verdad | 41–51 | cada dólar lo pagó él: zanahorias, manta, piedra favorita; me mira, «PETRYK!», un dólar más le cae en la cabeza; era el mejor amigo y lo explotamos |
| acción | 51–65 | bajo corriendo: «¡Paren!» nadie escucha, ni el alcalde; devuelvo 1 $ colina arriba; abuela devuelve la fábrica, cartero el helicóptero, Kevin 2 m; río de dinero colina arriba |
| final | 65–85 | esa noche zanahorias otra vez y manta nueva de dinero; nueva regla: decirlo = darle 1 $; abuela arruinada, cartero a pie; el conejo dice su propio nombre ×3; el conejo más rico del mundo |

## Palabras clave / conectores
jedes Mal · Dollar · Geld fällt vom Himmel · Dann merkte ich · Niemand hat je gefragt · Ich folgte · Stopp! · Also · Dann · Jetzt haben wir eine neue Regel.

## Mini-ganchos
«Dann merkte ich etwas» (30 s), «Niemand hat je gefragt, woher das Geld kommt» (34 s), la cueva (38 s), «Stopp!» (52 s).

## RPM previsto
Fantasía con regla mágica + número, criatura sobrenatural, niño héroe y final emotivo → patrón de ≈ 3 $. Contra: dura solo 85 s (los mejores duran 2:15–3:00) y el tema se parece al de Patrick (el vídeo anterior).

## Cambios de nuestra versión
Palabra «Papa Frita!» (nombre del conejo), euros en vez de dólares, Oma hornea → cadena de panaderías, cartero → globo aerostático, Lukas → 3 m, alcalde → 11 h, lugares del narrador (bañera, desayuno, clase), miércoles/sábado, almohada en vez de manta, piedra brillante favorita.

## Cambio del usuario (12-12)
En vez de gritar un nombre: **bailar el baile de Papa Frita** da 1 €. El conejo pasa a ser **Papa Frita** (la patata de `linie`, modelo en `lhasen.js`). Los gritos se sustituyen por insertos del audio original (rama `claude/ecstatic-ritchie-o9t8r9`, `pieces/linie/audio/original/`):
- A = `o6_mezcla.wav` 0,00–1,12 s «Papa Fritas»
- B = `o6_mezcla.wav` entero (3,5 s) «Papa Fritas, Papa Papa Fritas, una, dos»
- C = `o2.wav` (2,6 s) «Ah, Papa Frita's bien saladita»
Plantilla: `pieces/goldberg/` / `pieces/linie/` (ya tienen a Papa Frita).

## Insertos v3 (12-12, pedido del usuario)
Después de la frase de Papa Frita suena **siempre la canción con su música**, y la canción suena en cada momento de baile: inicio, abuela, «ich tanze ihn überall», versión triste en «Dann merkte ich etwas», cima (frase + canción), «Dann sah sie mich an» (alguien baila abajo), río de euros (frase + canción) y final (frase + canción). ≈ 29 s de insertos → vídeo ≈ 1:50.
