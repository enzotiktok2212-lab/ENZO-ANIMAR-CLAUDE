# verstecken — LOG
- 23-12-2026: referencia analizada; guion v1 DE / ES / ElevenLabs. Base prevista: `tresor`.
- [x] Análisis [x] Guion v1 [ ] Aprobación y voz [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render

## Corrección del usuario (23-12-2026) — MANDA
«Se ve muy simple.» Cinematográfico y muy detallado; el Sucher más alto y ancho que todos, aterrador, con presencia; coches, barco y todo lo que salga, mejor detallado; SIN luces, halos ni reflejos que quiten nitidez; todo nítido y claro; todo centrado; buen cielo y buen ambiente.

### Mejoras frente a `tresor` (compromiso)
1. Cielo por shader: nubes con volumen y luz, luna con cráteres nítida, Vía Láctea (antes: degradado + sprites).
2. Sin bloom, sin desenfoque, sin halos: imagen nítida; la luz roja son charcos reales de luz de las farolas.
3. Árboles con ramas y hojas recortadas, abetos de agujas, hiedra, hierba instanciada.
4. Sucher 1,6× un vecino: capucha en punta, máscara esculpida agrietada, tela rasgada en capas que ondea, garras, cadena con llaves.
5. Vehículos y barco modelados con curvas (casco de tablas, jarcias, cañones, mascarón de lobo, velas con costuras).
6. Interiores vestidos: vigas, parqué en espiga, vajilla, libros, plantas, cuadros.
7. Página del Dienstbuch viva (círculo rojo que se dibuja).

## Revisión y render (23-12-2026)
- 171 planos vistos al 15 %, 50 % y 85 %; corregidos los que tenían a alguien tapado, cortado o de espaldas; cristales sin reflejo (vista pintada tras la ventana); delantal de mamá; última toma de Frieda de frente en la escalera.
- Comparado con `tresor` en 3 planos: más detalle, sin velos ni destellos.
- Mezcla: 659 efectos (hueco máx. 1,06 s), 27 campanitas (≤ 9 s), −12,2 LUFS.
- Portadas en `portadas/`, textos en `tiktok.md`.
- Render en 7 sesiones (`claude/verstecken-render-1…7`) + local: 5.993 fotogramas; uniones sin salto; `fallos.py` solo marca transiciones. CRF 20 para no pasar de 400 MB.
