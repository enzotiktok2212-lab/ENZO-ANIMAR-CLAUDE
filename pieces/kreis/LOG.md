# kreis — LOG
- 26-12-2026: referencia analizada; guion v1 DE / ES / ElevenLabs (659 palabras, ~2:35; la referencia dura 2:42). Base prevista: `wachstag` (motor más reciente). Espera aprobación y voz.
- [x] Análisis [x] Guion v1 [ ] Voz [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render

## Mejoras respecto a `wachstag` (compromiso, antes de empezar)
1. **Líneas de luz** que arden en el suelo, iluminan zapatos y fachadas y crecen con el corredor.
2. **Conversión de color** que sube por el cuerpo y recorre casas, patos y tejados (rojo y oro metálico con reflejos).
3. **Ciudad amurallada nueva**: murallas con adarve, torres, molino, carrusel viejo, estanque.
4. **Luz que avanza**: tarde de octubre → atardecer → anochecer iluminado por las líneas.
5. **Vista aérea real** de la ciudad con el círculo casi cerrado, repetida en rojo, en oro y toda dorada.
6. **Carrera** de Vito con inclinación en las curvas, hojas que levanta y vecinos que se lanzan y ruedan.

## 26-12-2026 — producción (voz recibida = guion v1 aprobado; voz sin silencios 153,43 s, 659 palabras)
Pedidos del usuario durante la producción (mandan sobre todo lo demás):
- Personajes más detallados: trajes, cabello, expresiones, gestos y ambientes.
- «Articularidad» = que actúe **todo el cuerpo** (cadera, torso, hombros, cabeza), con peso e inercia; nada robótico y todo coherente con la acción.
- **Primeras escenas parecidas al original o mejores**: carrera pegada a la fuente → cenital → cierre del aro → fuente dorada → tienda → piscina → persona → carrera lateral → de espaldas → subida hasta ver toda la ciudad.
- Efectos de sonido realistas por acción + tensión (**risers**) y golpes dramáticos.
- **Transiciones sobrias** (corte, barrido corto, zoom, destello); aro de luz solo en 2–3 momentos clave.
- **Ninguna escena dura más de 2 s.** Acción clara, todo se ve completo, nada relevante cortado ni debajo de los subtítulos.
Hecho en el motor: `src/ring.js` (zonas de color + líneas), `src/mauerstadt.js` (ciudad), `koerper()` en leben.js (ola cadera→pecho→cabeza, contrapeso, muñecas con arrastre), `haarStil()` (mechones, puntas claras, inercia), pliegues reales en toda la tela, ojos más grandes.
