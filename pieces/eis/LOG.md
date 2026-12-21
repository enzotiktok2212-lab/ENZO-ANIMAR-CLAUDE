# eis — registro
- 20-12-2026: referencia (inglés, 2:50, suelo de cristal con zombis) analizada en `analisis.md`. Guion v1 «glas» → v2 **«eis»** (pedido del usuario: original con la misma estructura): ciudad sobre lago helado, «Geister» bajo el hielo, nieve como tapa, Schneekanone 12 m, giro: nuestro cielo también es hielo. `skript.txt`, `skript_es.txt`, `skript_elevenlabs.txt`.
- 20-12-2026: voz recibida (202 s → 178,5 s con `prep_audio.py … .055`, sin frases saltadas). `tiempos.txt`. Plantilla: scripts y `src/` de `weihnacht` (planos viejos en `src/p_weihnacht/`, no se arman).
- 20-12-2026: mundo `src/eiswelt.js` (hielo transparente de una cara + `ICEUNDER` para verlo desde abajo, ciudad de abajo = segundo `marktplatz` a y = −36 teñido gris-azul, grieta del hombre gordo, Metzgerei, Schneekanone con chorro de partículas, Bootshaus con tapa de hierro «ANNO 1899», Kirchturm con campanario, `himmelDecke` a y = 88,6 con nubes pintadas, juntas, grieta, agujero con alphaMap, rayo de luz y barrena; habitaciones con suelo de hielo apiladas ZI/ZU/ZD; dormitorio del alcalde con Entchen-Nachtlicht; baño; vaho dibujable `fogPad` (Käsekästchen / LICHT)). Reparto `src/eisvolk.js`.
- 20-12-2026: pedido del usuario: **hielo transparente y fantasmas claramente visibles, con rasgos de monstruo, nada amigables** → `monsterFace` (cuencas negras, pupilas cian brillantes, boca negra con dientes, venas), brazos largos, ropa harapienta, piel gris-azul; hielo con escarcha muy suave.
- Planos A (0–35 s, 26 planos) en `src/p/a.js`; revisión 2 hecha. Pendiente en A: barriga de Wamsler (apron menos «pelota»), plano 15 (cámara bajo el hielo), 17 (Lehrerin cortada), 20–22 (golpes), 26 (Mats no se ve).

## Mejoras respecto a `weihnacht`
1. Mundo de dos capas: suelo de hielo transparente con una ciudad entera debajo (técnica nueva).
2. Cielo-techo de hielo con nubes estáticas, juntas del patrón, grieta y agujero con rayo de luz.
3. Personajes nuevos con más detalle: Mats con parka de capucha de piel; Geister monstruosos con ojos que brillan; Metzger gordo / Metzger esquelético.
4. Efecto nuevo: dibujar en el vaho del hielo (texturas vivas Käsekästchen / «LICHT» espejado).
5. Física nueva: esquirlas de hielo con rebote, chorro de nieve del cañón con gravedad, nieve que cubre la plaza por franjas.
6. Escarcha 2D en los bordes del encuadre en las escenas de frío.
- 20/21-12-2026: planos B–E (148 en total), Geister orgánicos (cráneo esculpido, piel con venas y grietas, garras, túnica rota, contorno), revisión completa al 12 %, cues + 70 alias de efectos, mezcla −12,7 LUFS con 20 campanitas. Render local 4 procesos (≈47 fotogramas/min, 5358 fotogramas) → `./finish.sh` → `renders/eis.mp4` (178,6 s, 271 MB). Portadas `src/p/z_cover.js` → `renders/portada-1/2.png`. Descripción en `tiktok.md`. Entregado.
