# ballon — registro para retomar
Rama: `claude/busy-archimedes-gsn6im` (une la rama del chat «In dieser Stadt» + `loving-cerf` con `hirte`, el último vídeo). Skill: `.claude/skills/in-dieser-stadt/SKILL.md`.
Contenedor nuevo: `./preparar-entorno.sh`; en la pieza `ln -sfn ../schutzengel/node_modules node_modules` y `ln -sfn ../../recursos recursos`.

## Estado
- Referencia: storytime inglés (pelo/trenzas, 1:47). El usuario pidió misma trama con otro elemento: **globos** atados a la muñeca. Guion final en `skript.txt` (+ `_es`, `_elevenlabs`).
- Voz: `audio/voz-original.m4a` → `prep_audio.py … .055` → `audio/voz-sin-silencios.wav` (139,5 s), `audio/words.json`. DUR = 140.3.
- Mundo `src/bawelt.js` (globos, cuerdas, nudo, Kirmes con Kettenkarussell, casa con garaje, pasillo, atrezo) + `xwelt.js` (Marktplatz, cocina, cuarto); reparto `src/bavolk.js`. Globos automáticos para todos (`autoBal` en main.js).
- 99 planos en `src/p/a…d.js` (`python3 armar.py`), revisados (rv1–rv3).
- Mezcla: voz −16, música −19 (el usuario la quiso un poco más alta que en hirte, −21), efectos −30, tensión −27; 16 campanitas; `renders/mezcla-final.wav` (−12,4 LUFS).
## Hecho (14-12)
- Render repartido (aquí 0-1053 + ramas claude/ballon-render-1..3), renders/ballon.mp4 (140,3 s, 4209 fotogramas), portadas y tiktok.md entregados.
## Pendiente (ya no)
- Render: `./render.sh` (o repartido con `rango.sh`/`trozos.sh`/`juntar.sh`) → `./finish.sh` → `renders/ballon.mp4`.
- Entregar vídeo + 2 portadas + descripción (skill §0).
