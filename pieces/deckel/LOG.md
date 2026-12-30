# deckel — LOG

- [x] Análisis [x] Guion v3 [x] Aprobación y voz [x] Mundo y reparto [x] Planos [x] Revisión [x] Mezcla [x] Portadas y descripción [ ] Render [ ] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. Multitud de verdad: hasta 2.600 vecinos (`MINI`, instanciados, con cara) que llenan la forma exacta del agujero; se inclinan hacia atrás para que se les vea la cara desde arriba.
2. Cielo de piedra con agujeros de cualquier forma (`src/formen.js` + `stein(form)`): 16 formas, cara de abajo pintada como un cielo con nubes, canto en estratos y anillo tallado.
3. Tiza que dibuja de verdad sobre la piedra (`kreide`): la mano sigue la punta, a escala de persona y desde el aire.
4. Pueblo nuevo en anillo alrededor de la plaza, con ayuntamiento, puestos, mosaico y ventanas que se encienden una a una (`FENG`: halo de luz por ventana).
5. Taller del abuelo encima del cielo, sobre un mar de nubes: farol, dibujos tendidos, pared con las noches contadas.
6. Luz como historia: día → sombra → oscuridad casi total → grieta → columna de luz.
7. 133 planos (media 0,99 s), ninguno de más de 2 s.
8. Sonidos nuevos hechos con grabaciones: cincel, piedra que roza, piedra que cae, golpes de siete mil personas.

## Voz
- La grabación unía «Sie zitterten» y la frase siguiente. Se cortó y se dejó «Und er hatte meine Schrift erkannt.» Nadie la ha escuchado con oído humano: avisar al usuario al entregar.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 30-12-2026: el usuario manda la referencia (el cielo de piedra que cae). Guion v1 en `gen.py`. Espera aprobación y voz.
- 30-12-2026: el usuario teme que TikTok frene las vistas por parecerse demasiado al original. Pide más originalidad, causalidad, algo inesperado cada ≤15 s, espectador dentro de la historia solo a ratos, fuera lo que no aporta y mejores palabras. Guion v2: de la referencia quedan la regla y la imagen del gancho; el resto (abuelo cantero, tres golpes, «PARA YA» → cielo sin agujero, martillo) es propio. v1 en `v1/`.
- 30-12-2026: el usuario da por bueno el guion v2 («solo es el guión bien»). Falta la voz.
- 30-12-2026: cambio aprobado: Oskar da cuatro golpes y el cielo responde con cuatro (el usuario comparó los golpes con el juego de dibujos). Guion definitivo; falta la voz.
- 30-12-2026: el usuario no entendía qué cambiaban los golpes: «tiene que seguir esa estructura» (cada dibujo decide la forma). v3: vuelve el dibujo → agujero del día siguiente (perro salchicha con tres patas); los golpes son el sonido de abrir el agujero; «HÖR AUF» → sin golpes → sin agujero. Se quita la respuesta de cuatro golpes.
- 30-12-2026: voz recibida (guion v3 aprobado). Música: MONTAGEM SETHRON «a un volumen más alto de lo normal» → por encima de los −20 LUFS de `gertrud`/`fangen` (objetivo ≈ −18), comprobando que la voz se entiende.

## Entrega (30-12-2026)
- `renders/deckel.mp4`: 131,5 s, 1080×1920, 30 fps, 267 MB, −13,6 LUFS, pico −1,9 dB. Voz sobre el fondo: mediana 11,8 dB, mínimo 5,8 dB.
- 18 planos repetidos tras la revisión: rótulos sobre las figuras, pelo largo, gorras, tiza y manta.
- El reconocedor de voz entiende la frase empalmada del 104 («Und er hatte meine Schrift erkannt»). Falta la opinión del usuario.
