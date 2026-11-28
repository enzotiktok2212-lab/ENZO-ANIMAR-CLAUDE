# koenigin — registro para retomar
Rama `claude/gracious-faraday-lxqy46`. Skill `.claude/skills/in-dieser-stadt/SKILL.md` (§0b, §11). Contenedor nuevo: `cd /home/user/ENZO-ANIMAR-CLAUDE && ./preparar.sh && cd pieces/koenigin && ln -sfn ../schutzengel/node_modules node_modules`.
- Referencia: Download_56 (inglés, «In this town women rule the world», 111 s, 97 cortes ≈ 1,13 s/plano). Análisis en `analisis.md`.
- Guion `skript*.txt`. Voz `audio/voz-original.mp3` → `prep_audio.py … .055` → `audio/voz-sin-silencios.wav` (119,7 s), `audio/words.json`. DUR ≈ 120.4.
- Plantilla copiada de `wolke` (motor namen/ebbe/schutzengel). Usuario pide: todo nítido (DOF suave/apagado, bloom bajo), gancho con 4 escenas en 5 s, escena 1 = «In dieser Stadt» con acción clara, todo centrado, efectos para todo.
- Mundo: `src/kgwelt.js` (Kronstadt+palacio, sala del trono con escalera secreta, subterráneo, atrezo). Reparto: `src/kgvolk.js`.
- Planos: `src/p/a.js` (0–30 s, hechos y revisados), `b.js` (30–59 s, hechos y revisados), `c.js` (59–89 s), `d.js` (89–120 s). `python3 armar.py`; revisión de un tramo: `./rvr.sh 1 27` → `rv/all.jpg`; errores: `node st.mjs <t...>`.
- 28-11: TODOS los planos (100) escritos y revisados al 15/50/85 %. Mezcla `renders/mezcla-final.wav` (−12,5 LUFS; regenerar en contenedor nuevo: `node cues.mjs; python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav; python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-marca.wav; ffmpeg -y -i renders/mezcla-marca.wav -af afade=t=out:st=119.4:d=1 renders/mezcla-final.wav`).
- Render en calidad máxima (ss 1.5 + AO, ≈4 s/fotograma, 3612 fotogramas): `setsid nohup ./watchdog.sh >> renders/watchdog.log 2>&1 < /dev/null & disown` (idempotente; al acabar `finish.sh` → renders/koenigin.mp4).
- Falta: portadas (`src/p/z_cover.js` + `node cover.mjs`) y `descripcion.md`; entregar vídeo + portada + descripción.
