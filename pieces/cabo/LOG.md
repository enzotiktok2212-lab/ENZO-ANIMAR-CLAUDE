# cabo — LOG

- [x] Análisis [x] Guion v1 [x] Aprobación y voz (la grabó el usuario con el guion exacto) [x] Mundo y reparto [x] Planos (130) [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render [x] Entrega (2-1-2027, 2:36, 252 MB)

## Mejoras respecto al vídeo anterior
1. Cada espada es un sistema propio (`espada.js`): hoja, partículas, luz, estela y estallido distintos para fuego, agua, hielo, viento, nieve, frijol, rayo, lendária y lava.
2. Cada espada tiene su propio sonido al aparecer, al cortar y al golpear (`sfx.py`, sección CABO: `fogo_in/_sw/_hit`, `agua_…`), todo sintetizado aquí.
3. Golpes con anticipación, impacto y rebote (`golpe`), y la estela sigue la punta real de la hoja. Manos sin saltos: los agarres entran y salen con peso (`beid` de 0 a 1).
4. Trece decorados con texturas, relieve, profundidad y vida propia (plaza, comedor, cuarto, calle con lluvia, escuela, bosque, cielo de tormenta, masmorra, lava, pozo, andar 99, boca de la masmorra, trío eléctrico).
5. `errores.mjs` repasa las 130 tomas en 7 s sin dibujar; un fotograma malo ya no tumba la hoja entera.
6. Ningún encuadre de más de 1,6 s: los planos largos llevan corte interno en la palabra clave.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 1-1-2027: pieza en PT-BR. Referencia @kaevoanimates (espada en la piedra).
- «todo muy detallado minusiosamente de alta calidad, con un ambiente realista» → texturas, profundidad, sombras y ambiente vivo en todos los decorados; personajes de bloques pieza a pieza; revisión a calidad final antes de renderizar.
- «y efectos especiales para las animaciones de las espadas feugo, agua todo eso, sus sonidos, acciones fluidas» → ver mejoras 1, 2 y 3.

## Decisiones
- Música: Temporex – Numbers, continua desde 0.
