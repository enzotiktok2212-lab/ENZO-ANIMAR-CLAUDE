# kreis — LOG
- 26-12-2026: referencia analizada; guion v1 DE / ES / ElevenLabs (659 palabras, ~2:35; la referencia dura 2:42). Base prevista: `wachstag` (motor más reciente). Espera aprobación y voz.
- [x] Análisis [x] Guion v1 [x] Voz [x] Mundo y reparto [x] Planos (153) [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render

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

- **Fondo vivo pero discreto**: hojas, viento, gente lejana; nunca distrae de la acción. En los planos de cara, `leben: 0`.
- **Las caras no se cambian radicalmente** (gustan las de antes; solo un poco mejoradas).
- **Protagonista rebelde y competitivo** (pulgar al pecho, manos en los bolsillos, ceja partida, sudadera del caracol en llamas, botas amarillas).
- **Buena ropa con buenos colores para cada uno**: Vito rojo/blanco/oro, Svea verde lima, Marit violeta/turquesa/mostaza, yo azul eléctrico/naranja/amarillo.

Estado: los 153 planos montados (media 1,09 s, máximo 1,61 s) en `src/p/1_gancho.js` … `6_ende.js`. Revisar rápido: `./schau.sh dir "13-26" "0.6"` (una hoja, solo avisa de lo que falla; nunca dos a la vez, se queda sin memoria). 24 efectos nuevos hechos con grabaciones reales en `sfx.py`; tensión y ambientes en `drama.py`. Portadas en `src/cover/z_cover.js`, textos en `tiktok.md`.
Hecho: tiras de movimiento de todos los planos, prueba de orden limpia, mezcla −13,8 LUFS, portadas. Render: hijas 1–8 con 505 fotogramas cada una (0–4040) y 4040–4608 en la sesión principal; `recoger.sh` junta los trozos. Control de los 152 planos finales hecho; repetidos P14 (sombra en la cara), P123 (cartel de 1 cm) y P126 (farola).

**ENTREGADO** 26-12-2026: `renders/kreis.mp4` (153,6 s, 4608 fotogramas, 1080×1920, 30 fps, 312 MB, −13,8 LUFS; no va en git) + `portadas/` + `tiktok.md`. Pendiente: lo que diga el usuario tras verlo y escuchar la mezcla.
