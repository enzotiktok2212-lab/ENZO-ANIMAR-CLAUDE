# sorry — LOG

- [x] Análisis [x] Guion (v1) [x] Aprobación y voz [x] Mundo y reparto [x] Planos (121) [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render [x] Entrega

## Mejoras respecto al último vídeo (`haelfte`, `sonnen`)
1. Un gigante con el mismo esqueleto y cara que los personajes (escala 6,5): actúa de verdad, se inclina, llora, tiembla, sopla. En `herzschlag` casi solo estaba tumbado.
2. Un muro de miles de rocas sueltas, con agujero que se va tapando con los objetos reales que se lanzan.
3. Física de lanzamiento por fórmula: cada objeto sale de una mano concreta y cae justo donde pega.
4. La luz cuenta la historia: tarde dorada → atardecer rojo → noche con luna → amanecer → tarde dorada otra vez.
5. Un gesto (la reverencia) repetido cuatro veces con sentido distinto; encuadre parecido para que se reconozca.
6. Mar y hierba de duna con viento en todos los exteriores; nada de «puro monte».

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 27-12-2026: referencia analizada y guion v1. Espera aprobación y voz.
- 27-12-2026, sobre la v1: «cambios en algunas escenas, parafraseo, otros momentos mejores y sin relleno». Hecha la v2. Espera aprobación y voz.
- 27-12-2026: guion v2 aprobado (el usuario mandó la voz: 144 s, 131,4 s sin silencios, 543 palabras).
- Render: 3.949 fotogramas en 8 tramos (7 hijas `claude/sorry-render-N` + 1 aquí). Orden de planos comprobado (`ordenq.mjs`) y tiempos en orden de guion.
- Fallo cazado con la tira de movimiento: `wt('daneben', 2)` caía en el segundo 25 y no en el 91. Con palabras repetidas, usar siempre `wt('palabra', 1, segundo)`.
- Plano 85 rehecho después del render: la bola quedaba fuera de cuadro por un retoque sin comprobar. Revisados los 121 planos con fotogramas definitivos; sin negros ni destellos.
- 28-12-2026, sobre el vídeo entregado: «cuando le lanzan cosas al gigante se tiene que ver el impacto y la reacción del gigante, que debería ser triste o herido». Rehechos los planos 1, 3–6, 21, 32, 35, 39, 40, 42, 60, 88 y 90: golpe con destello y trozos, retroceso, cara de dolor que acaba en pena, quejido. Las salchichas del final siguen alegres.
- 28-12-2026: «para las portadas, tiene que explicar mejor el texto o lo visual de qué va a tratar el video». Rehechas las dos: «JEDER BEWIRFT DEN RIESEN!» y «ER BAUT EINE MAUER!».
- 28-12-2026: entregada la v2 del vídeo con las portadas nuevas.
