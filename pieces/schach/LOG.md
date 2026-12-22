# schach — LOG
- 22-12-2026: referencia recibida (3:57, Carlsen contra Fischer con «expansión de dominio»). Análisis, transcripción y guion v1 (DE, ES, ElevenLabs). Rama `claude/funny-fermi-fdb884`, creada desde `walze` (motor más reciente). Espera: aprobación del guion y voz del usuario.
- Checkout parcial: `git sparse-checkout add pieces/<otra>` para ver otras piezas.
- 22-12-2026: el usuario pide «In dieser Welt» en vez de «In dieser Stadt» en el gancho (como el original). Cambiado en los tres guiones.
- 22-12-2026: voz recibida (167,7 → 156,3 s sin silencios, ninguna frase saltada). Música elegida por el usuario: «MONTAGEM SETHRON (alt, super slowed)», montada con `musica.py` (cortes en 88,9 / 128,7 / 139,55 / 153,75 s), a −22 LUFS.
- Mundo `src/scwelt.js`, reparto `src/scvolk.js`, 164 planos (`src/p/a…d.js`), revisados todos al 12 % y al 60 %. 512 efectos, 17 campanitas, mezcla −12,6 LUFS (`renders/mezcla-final.wav`; se rehace con cues.mjs → sfx.py → marca.py).
- Render: `nohup ./watchdog.sh > renders/watchdog.log` (4692 fotogramas, 4 procesos; si se para, relanzar: es idempotente) → `renders/schach.mp4`. Faltan portadas (`src/p/z_cover.js`) y `tiktok.md`.
- 22-12-2026: render terminado y revisado (156,4 s, 4692 fotogramas, −12,6 LUFS). Entregado: `schach.mp4` (227 MB), 2 portadas y descripción.

## Mejoras respecto a `walze`
1. Piezas de ajedrez torneadas y tablero con posiciones reales (el mate es el de Carlsen–Kariakin 2016).
2. 14 escenarios nuevos; estadio con 724 espectadores con cara, pelo y brazos que se mueven.
3. Cielos con shader: tormenta roja, auroras y choque de los dos mundos.
4. Física nueva: fortaleza que revienta, estatua rota en esquirlas, piezas que se barajan y se disuelven.
5. Luz por escenario con dos focos de color y contraluz; todo nítido, sin desenfoque.
6. Trajes con solapas, corbata, puños, alfiler y pañuelo; ojos más grandes y marcados.
