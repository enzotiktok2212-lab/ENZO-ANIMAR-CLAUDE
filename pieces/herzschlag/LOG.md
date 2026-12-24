# herzschlag — LOG
- 24-12-2026: guion v1 «Drache» rechazado: el usuario quiere la historia del gigante. Guion v2 (gigante) DE / ES / ElevenLabs. Espera aprobación y voz.
- 24-12-2026: guion v3 a petición del usuario: más corto, más causalidad, mini-ganchos y sorpresa cada <15 s. Sustituye a la v2; espera voz.
- 24-12-2026: el usuario quiere los tags de ElevenLabs en TODO el guion, no solo en gritos y onomatopeyas.
- 24-12-2026: guion v3 **aprobado**; voz recibida (106,75 s → 99,84 s, 401 palabras, completa). `audio/words.json` listo.

## Correcciones del usuario (24-12-2026) — MANDAN
1. Imagen aún más detallada que en vídeos anteriores: personajes, sombras visibles, nitidez, iluminación, cielo.
2. Movimientos coherentes, nunca robóticos; nadie se queda parado en ninguna escena.
3. Transiciones distintas y efectos de sonido dramáticos o de tensión según el momento.
4. Hasta 6 h de trabajo si hace falta: máxima calidad posible.
5. Todo lo importante se ve entero y centrado; nada recortado, nada debajo de los subtítulos ni tapado por ellos. Comprobarlo en TODAS las escenas antes de armar el vídeo.
6. «Realista» no es que parezcan humanos: siguen en su estilo de bloques Roblox, pero mejor hechos (también el gigante).
7. (De `potsdorf`) «va muy rápido»: ~5 escenas en los primeros 5 s, media ≥1,2 s por plano.

## Mejoras frente a `verstecken` (compromiso)
1. Cielos con nubes volumétricas precalculadas (panorama HDR propio) que además iluminan la escena (IBL) con el sol en el mismo sitio que las sombras.
2. Personajes nuevos (`figur.js`): tela PBR con costuras, puños y cuello, manos con dedos que agarran y señalan, pies con talón y punta (se ponen de puntillas de verdad), orejas y nariz 3D.
3. Cara continua a 1024 px (`gesicht.js`): mirada, párpados, cejas y boca se interpolan, sin saltos entre dibujos.
4. Movimiento por muelles: peso, retardo, balanceo de pelo y gorro, acción secundaria siempre; nadie quieto.
5. Gigante propio del mismo estilo de bloques, esculpido: jersey de punto, ojos húmedos con párpados, oreja detallada, manos con cinco dedos y uñas, lágrimas.
6. Cámara con encuadre calculado (`rahmen`): los sujetos caen siempre en la zona segura (x 8–92 %, y 16–69 %) y control automático `encuadre.mjs` en todos los planos.
7. Multitud: vecinos Roblox reales horneados e instanciados (cientos en la calle, miles en la vista aérea), con respiración de puntillas sincronizada.
