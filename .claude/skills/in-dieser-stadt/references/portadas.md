# Portadas, descripción y comentario

## Portadas: dos por vídeo
`src/cover/z_cover.js` → `python3 armar_cover.py && node cover.mjs 0,1` → `renders/portada-1.png` y `-2.png`. Ejemplos: las `portada-*.jpg` de `../ejemplos/`.

**La receta que gusta** (tras varios rechazos en `blume`):
- **Un protagonista grande y nítido**: cara bonita, ojos grandes y abiertos. Nada de ancianos raros ni ojos entrecerrados. Mira antes una hoja con las caras de todo el reparto.
- **La imagen cuenta la historia sin leer**: 2 personas nítidas que reaccionan al objeto (una lo señala, otra se asusta) o una nube de pensamiento con él. Fondo desenfocado detrás.
- **Texto e imagen tienen que explicar de qué trata el vídeo** a quien no sabe nada (en `kerzen` rechazó «1 KERZE = 1 JAHR» y «WOHIN SCHWIMMT ER?» con el gato solo: «tienes que explicar de qué trata el video», también en lo visual). Una portada enseña la **regla** en acción (quién da, quién recibe, placas −10 / +10 JAHRE) y la otra el **conflicto** del protagonista («ER HAT 7 LEBEN, ICH 1 WOCHE!», con un cabo de vela frente a siete enteras). Prueba: tapa el texto y mira si se entiende; tapa la imagen y lee si se entiende. Sin destripar el giro.
- **Texto muy directo**: dice la regla, 2 líneas y ≤5 palabras. «UMRUNDET = DEINS!», «WER RETTET, VERGISST ES!»
- **Letras propias en cada vídeo, y distintas entre las 2 portadas** (el usuario se quejó: «todo el tiempo el color de las letras es el mismo y el mismo estilo»). Prohibido repetir la fórmula línea blanca + línea dorada en `Bowlby One`. La letra sale del tema: fuente, color, material y colocación. Ejemplos en `haelfte`: media palabra de cubos de hierba y media de plástico rojo (`partido`), y letras de hielo que crecen como si se acercaran (`naeher`). Antes de diseñarlas, mira juntas las portadas de los últimos vídeos y no repitas ni fuente ni colores.
- **Letra limpia, nada de disfraces** (en `kerzen` rechazó las letras de cera que gotea y las atigradas: «esas fuentes de texto están horribles»). Fuente gorda y sencilla (`Lilita`, `Lucky`, `Paytone`, `Rubik`), colores casi planos sacados de la escena, contorno liso y relieve corto. La variedad viene del color y de la fuente, no de goteos, rayas ni texturas. Función `klar()` en `motor/modulos/kerzen/z_cover.js`. Prueba antes 5–6 fuentes juntas sobre el fondo sin texto.
- **Que se lea**: letra clara y viva → borde oscuro y grueso; letra oscura o muy saturada → borde blanco. Verde o marrón claro sobre blanco no se lee (lo rechazó). Con textura, poco moteado.
- **Todo entre y = 300 y 1500**, con aire libre arriba y abajo: TikTok tapa esas zonas y el perfil recorta a 3:4.
- Escena propia, no un fotograma del vídeo. Colores vivos, algo de viñeta, sin destripar el final.
- Evita los collages con mucha gente y los círculos rojos.

Compruébalas en miniatura (~120 px de ancho) y en recorte 3:4.

## Descripción (`tiktok.md`)
- Empieza por «In dieser Stadt…», cuenta la regla y deja la intriga abierta. Sin destripar. 1–3 emojis.
- `#indieserstadt #storytime #roblox #animation` + 1–2 del tema.
- **Comentario fijado**: un detalle gracioso o una pista para verlo otra vez («Schau beim zweiten Mal genau hin, wer im Eis ein Spiegelbild hat»). Sin spoiler. Aquí sí puede ir una pregunta.
- Todo con su traducción al español debajo, y el texto de cada portada también.

**Pedido en `pfeile`**: la cabeza del protagonista queda cerca del título (sin hueco vacío en medio), con el objeto repetido muchas veces a su alrededor y estelas de velocidad; puede pasar por debajo de las letras.
