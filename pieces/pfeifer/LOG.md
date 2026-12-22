# pfeifer — LOG
- 22-12-2026: referencia analizada (`analisis.md`). Guion v1 DE / ES / ElevenLabs. Base prevista: `haare`.
- [x] Análisis  [x] Guion v1  [ ] Aprobación y voz  [ ] Mundo y reparto  [ ] Planos  [ ] Revisión  [ ] Mezcla  [ ] Render  [ ] Portadas y descripción
- 22-12-2026: el usuario pide mantener el nombre **El Silbón** (no «Moorpfeifer»). Guion v2.
- 22-12-2026: voz recibida (114,5 s → 104,9 s; vídeo de 105,3 s). Motor de `haare`; mundo `src/pfwelt.js`, gigante `src/silbon.js` (rig propio + cinemática inversa `greif`), reparto `src/pfvolk.js`, ayudas `src/p/0_h.js`, 107 planos en `src/p/a…e.js` (0,98 s de media).
- 22-12-2026: gancho rehecho a petición del usuario: parecido al original (el gigante viene de frente, pasa junto a la cámara, silueta contra el disco), con viñeta que late (`rand`), pisotones (`stampf`), risers y golpes. Las ondas del silbido nunca pisan la cara (`wellen`: radio mínimo = cabeza + sombrero).
- Revisados todos los planos al 15 %, 40–50 % y 85 %. Sonido: `./ton.sh` (señales → efectos → silbido propio `pfeif.py` → campanitas).
- Render HQ: `nohup ./watchdog.sh > renders/watchdog.log &` (3159 fotogramas, idempotente) → `finish.sh` → `renders/pfeifer.mp4`.

## Mejoras respecto a `haare`
1. Gigante orgánico con rig propio: harapos, pelo y saco con movimiento secundario, dedos con tres falanges, manos con cinemática inversa.
2. Pantano con miles de juncos al viento, charcas, abedules y niebla baja a la deriva.
3. Pueblo nuevo de casas de caña con puertas, contraventanas y campana que se mueven de verdad.
4. Seis perros articulados y Krümel (orejas, cola, lengua, collar con chapa).
5. Sonido que cuenta la regla: silbido sintetizado cuyo volumen sube y baja con la historia, y silencio real al final.
6. Tensión: viñeta que late, sacudidas por pisada y cámara inclinada.
- [x] Voz [x] Mundo y reparto [x] Planos [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render y entrega
- 22-12-2026: el usuario aprobó el gancho.
- 22-12-2026: **ENTREGADO** (3159 fotogramas, 105,3 s, −12,5 LUFS; 2 portadas; descripción). Render repartido: `lokal.sh` aquí + 9 sesiones hijas (ramas `claude/pfeifer-render-1…9`). Lección: las sesiones hijas arrancan en segundos con `sparse_checkout_paths` y `clone_depth 1`; repartir desde el principio en 9 deja el render en ~15 min. El MP4 no se sube.
