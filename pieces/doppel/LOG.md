# doppel — LOG

- [x] Análisis [x] Guion v2 [x] Aprobación y voz [x] Mundo y reparto [x] Planos [x] Revisión [x] Mezcla [x] Portadas [x] Render [x] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. La regla se ve sin leer: el nombre flota sobre cada personaje y la letra doble va en dorado; cuando Timm pierde su M, el nombre pasa a blanco.
2. Un objeto que cuenta la historia (la página del libro) con siete versiones: TIM, la M fantasma en cuatro pasos, E-M-M-M-A letra a letra.
3. Mundo nuevo al aire libre: puerto con puente, canal, casas y faro con escalera por fuera; en `fangen` casi todo era una calle y salas.
4. Más arco de luz: mediodía, mañana, tarde dorada, ocaso en el faro, noche de inundación y lluvia, uno por acto.
5. Recuerdos con otra luz (borde cálido y tormenta en las ventanas) para que no se confundan con el presente.
6. Dos giros con pista previa (Emma sale en la fila de «alguien de mi edad»; la letra se borra con goma burdeos, el color de Gerda).
7. La música se calla justo antes de las revelaciones y termina con el vídeo.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)

- 30-12: referencia analizada y guion v1 escrito (alemán, español, ElevenLabs). Falta la aprobación y la voz del usuario.
- 30-12, tras la v1 el usuario pidió: cambiar más datos y que sean más interesantes que los del original (la estructura se puede mantener), un giro a mitad y otro al final, fuera todo lo que no aporte, palabras de causa y que cada frase deje con ganas de la siguiente. Guion v2 hecho.
- 30-12: voz recibida (guion v2 aprobado). Música pedida: **Numbers** (TEMPOREX).

## Mundo (30-12)
Ciudad portuaria «Doppelhafen», otoño claro. Puente de piedra con los nombres grabados, muelle, faro por dentro. Nombres flotando con la letra doble en dorado.

## Cierre antes del render (30-12)
- 129 planos, 1,02 s de media. `ordenq` limpio 12/12. `rand`: solo quedan fuera figurantes de paso y primeros planos.
- «Numbers» es pareja (sin graves ni bajadas): va seguida, con silencios en 40,95 · 63,35 · 79,95 · 94,95 · 104,85 · 120,45.
- Mezcla: −13,6 LUFS, pico −1,6; voz sobre el fondo, mediana 13,4 dB.
- `nivel_voz.py` falla si a una palabra de `words.json` le falta el número de frase (pasó al fusionar T-O-M-M-Y).

## Render y entrega (30-12)
- 3957 fotogramas en 55 min: tres hijas (0–1010, 1010–2020, 2020–3030) y local 3030–3957; la 1 iba lenta y las otras dos le hicieron 606–1010.
- Todos los planos revisados con fotogramas definitivos. Rehechos 38, 52 y 102. `fallos.py`: solo transiciones.
- `./finish.sh 22`. La mezcla está medida, no escuchada: tiene que oírla el usuario.
