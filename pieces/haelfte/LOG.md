# haelfte — LOG
- 26-12-2026: referencia analizada; guion v1 DE / ES / ElevenLabs. Base prevista: motor de `wachstag`. Espera aprobación y voz.
- [x] Análisis [x] Guion v1 [ ] Aprobación y voz [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render

## Mejoras respecto a `wachstag` (compromiso, antes de empezar)
1. **Dos estilos en el mismo plano**: mitad vóxel con texturas de píxel propias, mitad bloques redondeados, con costura limpia en suelo, casas, nubes y sol.
2. **Conversión al cruzar**: pelota, pájaro y manos se rompen en cubitos con física y se rearman.
3. **Dobles vóxel** de cada personaje, con la misma ropa pixelada.
4. **Perro Keks** articulado: cola, orejas, nieve y telarañas que se desprenden.
5. **Luz de antorchas** real en el bosque nevado; de día a noche en el mismo plano.
6. **Recuerdos** con otro tratamiento (marco blanco, luz de verano).

## Prueba de 5 s (26-12-2026, pedida por el usuario)
- `probe.html` + `src/probe.js`: la línea entre los dos mundos (Mika salta y se vuelve de cubos) · casita que cae en su sitio · Keks espera de noche con faroles · reencuentro. Render: `./probe.sh`; sonido: `probe_ton.py`; revisión: `still.mjs`.
- Motor nuevo: `src/block.js` (bloques con texturas propias y oclusión, figuras en vóxeles) y `src/rund.js` (mitad redonda). Mismas articulaciones en `mika()` y `mikaRund()`, así comparten poses.
- **Diseño propio**: ni texturas ni personajes de Minecraft, ni planos calcados de la referencia. Del original se toma el ritmo, la energía, la luz y la idea del mundo partido.
- 26-12-2026: prueba de 5 s renderizada y entregada (1080×1920). Falta la opinión del usuario. El guion v1 sigue demasiado de cerca la historia de la referencia: escribir una v2 con historia propia antes de la voz.
- 27-12-2026: el usuario vuelve a mandar la referencia. Guion **v2** con historia propia (541 palabras, ≈2:07 estimado); sustituye a la v1 (queda en el historial de git). Se añade la skill `in-dieser-stadt` a esta rama. Espera aprobación y voz. Para producir: motor actual de la skill + `block.js` y `rund.js` de la prueba.
- 27-12-2026: el usuario **no quiere historia original**: la de la referencia, parafraseada, más directa, con causalidad y mini-hooks. Guion **v3** hecho así (original: 475 palabras; el nuestro, más corto); sustituye a la v2. Espera aprobación y voz.
- 27-12-2026: guion v3 aprobado y voz recibida (la voz se salta «Drüben wohnen keine Monster»; quitada). Voz sincronizada: 109,3 s, 453 palabras.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- Lado de bloques: **lo más parecido posible a Minecraft**. Lado Roblox: el nuestro de siempre.
- Personajes propios, con otra ropa que los del original.
- Acciones muy animadas y dinámicas, al nivel profesional del original.

## Mejoras respecto a `hochzeit`/`kreis`
1. Dos estilos en el mismo plano, con la costura en suelo, casas, fuente, ayuntamiento, montañas, nubes, cielo y sol.
2. Motor de bloques nuevo (`src/mc.js`): texturas de 16 px, sombreado de esquinas, muñecos de 8×8×8 con capas en relieve y cara pixelada que habla y gesticula, con las mismas poses que los nuestros.
3. Conversión al cruzar: gallina, pelota y manos estallan en cubitos y se rearman.
4. Perro de bloques articulado (cola, orejas, mandíbula, patas), con nieve y telaraña que se desprenden.
5. Luz de antorchas de verdad en bosque y nieve; paso de estaciones en el mismo encuadre.
6. Caída y rearme por piezas con física.
- 27-12-2026: 108 planos (media 1,01 s), render repartido (6 hijas + aquí), 3 planos rehechos con los fotogramas definitivos (25, 45 y 86). Mezcla −13,6 LUFS; Whisper entiende 447 de 453 palabras. **Entregado**: MP4 1080×1920, 109,5 s, 2 portadas y `tiktok.md`.
- Lecciones: `src/index.js` no está en git (las hijas necesitan `armar.py`; ya lo hace `hijo.sh`) · la pose `mund` vista de frente y baja puede parecer un gesto feo: mejor puños al pecho · en planos de suelo, brazos abiertos y cámara alta para que se vea la cara · `wt('Dach')` también encuentra «Dachte»: pasar siempre «después de».
- Portadas rehechas a petición del usuario: letras propias (cubos/plástico y hielo) en vez de blanco + dorado; borde oscuro en la mitad de cubos porque sobre blanco no se leía.
