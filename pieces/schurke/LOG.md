# schurke — LOG
- 24-12-2026: referencia analizada; guion v1 DE / ES / ElevenLabs. Base prevista: `riese`.
- [x] Análisis [x] Guion v1 [x] Aprobación y voz [x] Mundo y reparto [x] Planos (162) [x] Revisión (10-50-90 %) [x] Mezcla [x] Portadas y descripción [x] Render

- 24-12-2026: voz recibida (148,46 s → 136,67 s sin silencios, 563 palabras; la grabación omite «Dann vier.», quitado de los tres guiones; en la imagen los ojos pasan 2 → 4 → 6). Tiempo de cada palabra: `tiempos.txt`. Motor y utilidades copiados de `verstecken`.

## Mejoras respecto a `verstecken` / `riese`
1. Mundo nuevo: HELDENSTADT de día (fachadas Gründerzeit, estatua, Heldenhaus con pantalla gigante, tráfico de héroes en el cielo), nada de entramado ni farolas rojas.
2. Personajes que VUELAN de verdad: pose de vuelo, capas con viento simulado por fotograma, estela.
3. Criaturas de sombra propias (malla deformada por fotograma, brazos largos, ojos rojos que se abren, jirones de humo) y un Schattenkönig con corona de esquirlas flotantes, en su sala del trono.
4. Oscuridad que avanza de verdad: las lámparas del callejón se apagan una a una (luz real) y los ojos rojos crecen.
5. Kit de poder: auras de llamas con shader, rayos, haces de energía, ondas de choque, invisibilidad con shader (Emmi).
6. Más escenarios distintos por minuto: 13 decorados nuevos; en los primeros 5 s, 5 escenas distintas.
7. La corona negra como atrezo de cristal con luz propia que ilumina la cara de Jannik.

- 24-12-2026: render final 4101 fotogramas (136,7 s). Corregido el plano 15: la cámara arrancaba dentro del coche azul aparcado en (-6.4, 47) de la ciudad. Lección: revisar también 5 fotogramas después del inicio y antes del final de cada plano.
