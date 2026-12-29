# morgen — LOG

- [x] Análisis [x] Guion (v2) [x] Aprobación y voz (132,2 s) [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render [ ] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. Los mismos dos personajes en seis edades: se reconocen siempre por el rojo/naranja y las gafas de él y la diadema roja y el azul de ella.
2. La pregunta se repite con el mismo encuadre en cada época («Frag mich morgen», «Willst du mich heiraten?»): el corte cuenta el paso del tiempo.
3. Diez escenarios propios con luz distinta (mañana, tormenta, noche, atardecer en la noria, gris del olvido, dorado del recuerdo).
4. El cristal empañado se escribe letra a letra y vuelve en el bus, la cocina, la portada y el último plano.
5. La cámara nunca atraviesa taquillas, puertas ni muebles: tiras de movimiento de los 132 planos, no solo fotos sueltas.
6. Los relojes de pared marcan la hora que dice la historia (23:56 las dos noches, 00:00).
7. Contador real en pantalla (1× → 412×) cambiando de lugar cada 0,25 s en el gancho.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)

- 27-12-2026: referencia analizada y guion v1. Espera aprobación y voz.
- 27-12-2026: guion v2. Pedido del usuario: gancho como el original (412 veces, sin regla ni «In dieser Stadt» delante), quitar lo flojo y algo inesperado cada ≤18 s. Espera aprobación y voz.
- 27-12-2026: voz recibida. Mundo, reparto, 132 planos, sonido y dos portadas hechos. Render repartido lanzado.
- Ayudas nuevas: `src/p/0_szene.js` (girasol en mano, de rodillas, beso en la mejilla, vapor, billetes), `zeig.mjs` (capturas rápidas con errores), `hoja_t.py` (tiempos por plano), `covmini.py` (portadas en miniatura).
- Ojo: la transición de `shot(t, tr)` es la del FINAL de ese plano. Una cara `{wie: …}` suelta falla: usarla solo dentro de una lista y no en la primera entrada.
- 27-12-2026: render completo (3972 fotogramas, 8 partes), revisado plano a plano; rehechos los planos 49, 52 y 121. Skill, catálogo y motor al día. Entregado.
- 28-12-2026: portada 1 rehecha a petición del usuario (otra fuente y color; la anterior no daba a entender de qué va el vídeo): Jonas de rodillas entre girasoles, Lotte de brazos cruzados, bocadillo ♥?, «412× GEFRAGT, NIE EIN JA!» en Carter One, blanco y lima con borde morado.
