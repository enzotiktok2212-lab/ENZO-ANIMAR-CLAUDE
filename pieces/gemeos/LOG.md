# gemeos — LOG (PT-BR, «Nesta cidade»)
- 28-12-2026: el usuario manda esta referencia después de `barriga` (que queda con guion v1, sin aprobar). Guion v1 escrito.
- Ojo: mismo giro que `estrela`; recomendado hacer este y dejar `estrela` para más adelante.
- [x] Análisis [x] Guion v1 [x] Aprobación y voz (164 s → 142,3 s; DUR 142,467; 465 palabras) [x] Mejoras [x] Mundo y reparto [x] Planos [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render (8 máquinas, ~33 min) [x] Entrega
- 28-12-2026: el usuario manda la voz (= guion aprobado). Los guiones se llaman ahora `skript*.txt`, como pide el motor.

- 28-12-2026, control final: rehechos el plano 5 (la pierna atravesaba la pata de la mesa) y el 97 (la vela «21» detrás del subtítulo).
- 29-12-2026, correcciones del usuario: portadas nuevas (texto con la regla, otros colores y fuentes, más saturación) y voz nivelada: antes las frases iban de −15,5 a +8,1 dB sobre la mediana; ahora, de −2,3 a +1,0. Vídeo sin tocar, solo audio nuevo (−13,5 LUFS, pico −1,5 dB). Música: la de la plantilla, no «Numbers».

## Mejoras sobre `enzo`
1. Pantalla partida (`zwei`): causa en un gemelo y efecto en el otro a la vez, con dos escenarios distintos.
2. Colgante de medio sol que se enciende (`liga`): la regla se ve siempre, sin explicarla.
3. Fotos reales de la propia historia en los cuadros (`fotos.sh`), y la foto de la careta vuelve en la despedida.
4. 12 decorados propios y tres edades de la protagonista (10, 15, 26) con la regla de alturas en la puerta.
5. Mar, hamaca, nado, manos que se encuentran y el mismo llanto en dos caras con corte igualado.
6. Mareo, rubor y translúcido se reinician solos (`NULL2.f`), así el orden de render no importa.

## Aprendido
- `mexe()` (pelo) también se devuelve en `NULL2.f`; `culpado.mjs t a b` dice qué plano ensucia a otro.
- `geist()` y los muebles que se mueven (`SA.MESA`) hay que devolverlos a su sitio en cada fotograma: `sujo.mjs` enseña qué cambia según el plano anterior.
- En `greif`, `L` es la mano del lado x negativo del muñeco: al mirarse de lado, la mano que se ve no es la que parece.
- `NP`/procesos: 4 navegadores ya llenan la memoria; nunca dos pruebas a la vez.
