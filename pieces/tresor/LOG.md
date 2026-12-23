# tresor — LOG
- 23-12-2026: referencia analizada, guion v1 DE / ES / ElevenLabs. Base prevista: `pfeifer`.
- [x] Análisis [x] Guion v1 [ ] Aprobación y voz [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render
- 23-12-2026: guion v2: fuera excavadora, cerradura, párroco y estaciones (relleno); regla del olvido y un motivo para cada petición.
- 23-12-2026: guion v3: el usuario pide el gancho en el mismo orden y sin añadidos; la regla del olvido pasa detrás de «Nicht mal meine Mama».
- 23-12-2026: guion v3 aprobado y voz recibida (78,7 s → 72,3 s sin silencios; vídeo de 73 s). Base: motor de `pfeifer` + plaza nevada de `weihnacht`.

## Mejoras respecto a `pfeifer`
1. Cámara acorazada redonda con puerta articulada (bisagra, rueda, 8 cerrojos, cartel que gira) y archivo interior con cientos de comentarios.
2. El televisor reproduce de verdad un fotograma del propio vídeo.
3. Nieve PBR, copos en varias capas, vaho y huellas de luz dorada sobre la nieve al abrirse la puerta.
4. Física nueva: el 7 gigante que cae y aplasta la nieve, personaje lanzado por los aires, torre de comentarios que se mece, cuencos que se apilan.
5. Reparto nuevo: guardián de la llave, mamá, vecino, tú (el espectador), viajeros de 2027 y comentaristas con barba de un año.
6. Fuegos artificiales y campanario a medianoche; portal del tiempo.
- 23-12-2026: 84 planos revisados al 14, 50 y 86 %; comparado con `pfeifer`; mezcla con 392 efectos y 10 campanitas; portadas y `tiktok.md` listos. Render repartido en 10 tramos de 219 fotogramas (`claude/tresor-render-1…9` + local).
- 23-12-2026 (v2): el usuario pide más movimiento, efectos y que el gancho explique el tema. La cámara acorazada se cierra con alarma y «SCHLIESST!» desde el fotograma 0 y el pueblo corre hacia ella; segunda acción física en ~45 planos (avalanchas del tejado, resbalón del alcalde, amigos despedidos, ondas de choque, rayos, líneas de velocidad, chispas); 470 efectos (195 distintos). Medir el movimiento por plano (diferencia media entre fotogramas) antes del render y reforzar los más quietos.
- 23-12-2026 (v2, revisión del render): el 1.er fotograma recortaba el 2027 por el zoom de entrada → ahora el zoom del plano 1 parte de un encuadre más abierto (×1,45 → ×1). Nieve detrás del alcalde (no le tapa la cara) y «KARTOFFELSALAT» más pequeño. Revisar siempre el fotograma 0: es la miniatura. Sesiones de render: carpeta aparte (`git worktree`) y ramas nuevas, nunca borrar ni forzar.
- 23-12-2026: bloques verdes/azules en el render (NaN en un píxel de brillo → el resplandor lo extiende). Arreglo: pase que limpia NaN/infinito antes de `bokeh` y `bloom` (`src/engine.js`); llevarlo a la próxima pieza. Buscar siempre este fallo en los fotogramas finales antes de montar.
- 23-12-2026: ENTREGADO v2 (73 s, −13,6 LUFS, efectos ≈20 dB bajo la voz en su pico, 0 fotogramas congelados). Portada 1 rehecha con el 2027 de colores en la tele (`cover.mjs` numera desde 0).
