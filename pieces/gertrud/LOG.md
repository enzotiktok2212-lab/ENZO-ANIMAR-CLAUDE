# gertrud — LOG

- [x] Análisis [x] Guion v3 [x] Aprobación y voz [x] Mundo y reparto [x] Planos (108) [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render (3 sesiones, 3996 fotogramas) [x] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. Criatura con sistema propio: patas, cuello y brazos de **metro plegable** (`Zoll`): tramos con marcas y bisagras que se abren de verdad; sirve para asomar, plegarse en el buzón y llegar a la noria.
2. **Parpadeo lateral** dibujado en la cara (`qb`), y manos con cualquier número de dedos (`vielHand`).
3. Apagón por grupos de luces (noria, tiovivo, guirnaldas, puestos) en vez de oscurecer la imagen.
4. Público de 300 personas que asiente a la vez, con ocho colores de pelo.
5. Pistas visibles del giro: Ole nunca parpadea, lleva manoplas en verano, los demás lo miran a él, la libreta pone OLE; remate sin voz con «MERKT NICHTS!».
6. Seis lugares nuevos y la plaza rodada desde cuatro ángulos.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 29-12-2026: el usuario manda la referencia. Guion v1; se edita en `gen.py`. Espera aprobación y voz.
- 29-12-2026, sobre la v1 (equipo de fútbol): «en vez de un niño podría ser un animo» (entendido como **animal**), cambiar partes y escenas por otras originales que digan lo mismo, **palabras de causalidad**, **cada 10 s un momento dramático, emotivo o interesante que no se vea venir** y mini-ganchos que hagan sentir qué viene después o planteen una duda.
- v2: Günther es un perro que no es un perro; el otro «falso» es Ole. Espera aprobación y voz.
- 29-12-2026, sobre la v2: «una chica dije». «Animo» era una **chica**, no un animal. v3: Gertrud; la pieza pasa de `guenther` a `gertrud`. Espera aprobación y voz.
- 29-12-2026: voz recibida: **v3 aprobada**. La voz se saltó «Dann wieder durch die Kamera»; quitada de los guiones. Vídeo 133,2 s (la voz acaba en 131,8; el resto es la libreta de Lotte).
- 29-12-2026: «arreglas las portadas con la actualización que hice» → reglas del 29-12 de `portadas.md` (rama de `zwillinge`): escena propia, luz con dirección, fondo detallado y dos composiciones distintas. Rehechas de cero: 1 la sombra que la delata; 2 la cabeza que baja en arco junto a Ole.
- 29-12-2026: pidió el render **solo en 3 sesiones** («esta vez no necesito 7»). Sesiones A, B y C (ramas `claude/gertrud-render-8`, `-9`, `-10`); de las ramas `-1` a `-7` se aprovechan los trozos ya subidos.
- 29-12-2026: música pedida por el usuario: **la de `schach`, MONTAGEM SETHRON, «con un buen volumen»**. `musica.py` la monta con los golpes en la historia (5,5 nombre · 83,2 se levanta · 88,3 se para · 103,1 trescientas personas · 117,3 salvados · 130,8 giro). −20 LUFS (en schach −22) con hueco de −5 dB en la banda de la voz. Mezcla −13,7 LUFS, pico −2 dB.
- 29-12-2026: reintento programado a las 05:31 UTC por si se agota el límite de 5 horas.
