# dez-naos — LOG (versión en portugués de Brasil de `zehn-neins` / `uhrmann`)
- 25-12-2026: el usuario pide seguir la serie en portugués de Brasil, sin elegir episodio. Propuesto este: regla + número, RPM ≈3 $ en alemán (`zehn-neins`), y pasa en Nochevieja → publicar antes del 31.
- [x] Guion v1 [x] Aprobación y voz (218,2 s → 185,8 s sin silencios; DUR 186,6; 550 palabras) [x] Motor de `bumbum`, mundo y reparto propios (`dnwelt.js`, `dnvolk.js`) [x] 160 planos (1,17 s de media) [x] Revisión al 10, 60 y 85 % [x] Mezcla [x] Portadas y descripción [ ] Render (en 7 sesiones hijas)
- Se mantiene la mecánica: 10 noes al año, después todo es sí; el villano pregunta, la vecina cae en la trampa y el niño pesado le vacía los noes.
- Datos cambiados: 3.000 → 5.000 veces; 2 de febrero → 9 de enero; Keks → Pastel (caramelo); Herr Brandt → Dona Cida; Käufer → Homem da Maleta; 1 € → 1 real; nieve → lluvia.
- Nuevo: ceia de la abuela (14 síes), telemarketing (9 planes), 86 casas perdidas, factura de la luz, manzana de 1998 con la festa junina aún en marcha, «irmãozinho».
- Contador sobre las cabezas («NÃO 10»): 10 → 7 tras las tres primeras preguntas → 5, 4, 3, 2, 1 → 0 con el susurro.

## Mejoras previstas frente a `bumbum`
1. Calle colonial de noche con lluvia: suelo mojado con reflejos, gotas y charcos.
2. Física: la casa se encoge y entra en el maletín; al final llueven casas que rebotan al caer.
3. Contador 3D sobre cada cabeza, que se rompe al gastar un no.
4. Escenarios nuevos: ceia de Natal, sala del tío llena de routers, espejo de Dona Cida, manzana de 1998 con festa junina.
5. Fuegos artificiales que iluminan la calle y las caras.
6. Personajes nuevos: Homem da Maleta con sonrisa propia de cuatro estados (`homem.props.boca`), Pastel articulado (cola, orejas, boca, patas), Dona Cida con pantuflas de conejo, primo con barriga que crece, seis caipiras.
7. Azulejos portugueses y ladrillo hidráulico dibujados; relámpagos; fuegos artificiales con estelas y resplandor.
- Render: tramos en `tramos.txt` (hijas) y 0–700 aquí; `espero.txt` lista los trozos; `./recoger.sh espero.txt` y `./final.sh`.
- Herramientas nuevas: `ver.sh` (hoja rápida), `full.sh` (calidad final), `tira.mjs` (tira de movimiento), `maos.mjs` (busca la pose de brazos para una mano en un punto de la cabeza).
- [x] Render: 25-12-2026, repartido (700 fotogramas aquí + 7 sesiones hijas `claude/dez-naos-render-1…7`, 36 min en total). 5598 fotogramas, 3:06,6, 277 MB, −13,8 LUFS, pico −2,1 dBFS, sin negros ni congelados; voz a 12 ms de la original en la mezcla. Entregado con 2 portadas y descripción.
