# letzte — registro para retomar

Rama de esta sesión: `claude/practical-cannon-y6825l`. Lee primero `.claude/skills/in-dieser-stadt/SKILL.md` y este archivo.
Contenedor nuevo: `cd /home/user/ENZO-ANIMAR-CLAUDE && ./preparar-entorno.sh && cd pieces/letzte && ln -sfn ../schutzengel/node_modules node_modules`.

## Encargo
- Réplica de la referencia (Greta, última mujer del mundo), estilo Roblox 3D, escenas como el original pero movidas, cortes rápidos (más rápidos en listas), ambiente MUY realista y detallado (cielo incluido), personajes detallados, todo nítido.
- Transiciones variadas con su efecto; efectos realistas. Plantilla: `pieces/ebbe/` (motor realista).
- El usuario duerme: si se corta por el límite de uso, retomar sin preguntar (tarea programada cada 2 h).
- Entregar JUNTO con el vídeo: descripción de TikTok (con traducción) y una portada excelente (2 versiones).

## Hecho
- Voz: `audio/voz-original.mp3` (gancho corto: «Heute Nacht sind alle anderen gestorben») → `audio/voz-sin-silencios.wav` 105,48 s, `audio/words.json`.

## Pendiente
1. Mundo `src/lwelt.js`, reparto `src/lvolk.js`, planos `src/p/a..d.js` → `python3 armar.py`.
2. Revisión de todos los planos (12 % y 60 %).
3. Audio: cues → sfx → marca (sonido-inicio en 0) → fundido.
4. Render (`watchdog.sh` o repartido) → `finish.sh` → mandar SOLO el vídeo.
