# haare — LOG
- 22-12-2026: referencia analizada (`analisis.md`). Guion v1 DE / ES / ElevenLabs. Base: `walze`.
- [x] Análisis  [x] Guion  [x] Voz  [x] Mundo y reparto  [x] Planos  [x] Revisión  [x] Mezcla  [x] Render  [x] Portadas y descripción
- 22-12-2026: voz recibida (165,5 s → 151,2 s). Motor de `klinge`; mundo nuevo `src/hawelt.js`, reparto `src/havolk.js`, melena procedural `src/maehne.js`, ayudas `src/p/0_h.js`, 151 planos en `src/p/a…d.js` (1,0 s de media). Gancho rehecho a petición del usuario (con acción): la niña Lotte contra ocho forzudos tirando de la cuerda.
- Revisados los 151 planos al 15 %, 50 % y 85 % (`./rv.sh dir a-b frac`, `montar.py`), y una muestra en calidad final. OJO: con AO, una malla con las caras invertidas sale negra (pasó con el pelo).
- Mezcla `renders/mezcla-final.wav`: 505 efectos, 16 campanitas, −12,6 LUFS.
- Render HQ: `nohup ./watchdog.sh > renders/watchdog.log &` (4536 fotogramas, idempotente) → `finish.sh` → `renders/haare.mp4`. Tarea programada «Retomar haare» cada 2 h (trig_01QbgJRzQ1gve3qZNCMMtV4e): desactivar al entregar.

- 22-12-2026: **ENTREGADO** (vídeo 4536 fotogramas, 151,2 s, −12,6 LUFS; 2 portadas; descripción). El usuario tiene que escuchar la mezcla. Los MP4 no se suben.

## Mejoras respecto a `walze` / `klinge`
1. Melena con física de verdad: crece, se moja, vuela, se desparrama en la cama y revienta bajo la capucha.
2. Ciudad nueva de hastiales escalonados y palacio de cúpulas verdes; siete decorados propios.
3. Ejército de 200 guardias con el personaje real (instanciado por fases de paso) que sale volando.
4. Músculos que se inflan y desinflan con el contador STÄRKE.
5. Texturas calibradas por su color medio: suelos y paredes nunca salen más oscuros de lo previsto.
6. Física: cuerdas que revientan, agua con hielo, mechones que caen y se quedan en el suelo, tapa que salta.
