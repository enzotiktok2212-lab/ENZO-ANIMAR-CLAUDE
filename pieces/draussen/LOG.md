# draussen — registro para retomar
Rama `claude/cool-tesla-r5fhqb`. Skill `.claude/skills/in-dieser-stadt/SKILL.md`. Plantilla: `pieces/klatschen/` (última terminada).
- Referencia (inglés, 62,4 s, 81 cortes ≈ 0,77 s/plano): los padres echan a los niños cada noche y «husseen»; los niños abren todas las puertas a la vez. Análisis en `analisis.md`. El vídeo de referencia no se sube.
- [x] Análisis y guion (`skript.txt`, `skript_es.txt`, `skript_elevenlabs.txt`).
- [x] Voz (`audio/voz-bruta.mp3`) con los HUSS a 1,2× (`../huss/acelerar_huss.py`) → `audio/voz-original.wav` → `prep_audio.py … .055` → 86,3 s; DUR 87,3.
- [x] Mundo propio «Sonnenfeld» (`src/dwelt.js`: casas de madera de colores con porche y persianas, Spielplatz con Wippe, gatos, cochecitos, Milka, walkie…), niños en pijama (`svolk.js` makeIch/Leon/Mia/BenK/Kind), Küche, Treppe, Flur, Wohnzimmer.
- [x] 84 planos (`src/p/0h.js` ayudas, a–d), revisión al 12, 50 y 60 % corregida. Las casas tiemblan en todos los HUSS (`sfS` + `hussAmt`).
- [x] Mezcla: `node cues.mjs; python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav; python3 huss_pista.py renders/mezcla.wav renders/mezcla-k.wav; python3 marca.py renders/mezcla-k.wav audio/campanita-recortada.wav renders/mezcla-marca.wav; ffmpeg -y -i renders/mezcla-marca.wav -af afade=t=out:st=86.3:d=1 renders/mezcla-final.wav` (−11,7 LUFS; palmadas de klatschen al nivel de la voz en los HUSS).
- [x] Portadas (`python3 armar_cover.py && node cover.mjs`) y `descripcion.md`.
- [x] Render: `setsid nohup ./watchdog.sh >> renders/watchdog.log 2>&1 < /dev/null &` (idempotente; al acabar llama a finish.sh → renders/draussen.mp4). Contenedor nuevo: rehacer la mezcla antes (renders/ no está en git).
- Reintento programado cada hora (tarea «Reintento draussen (cada hora)», trig_019VgxRsvWfcu2fB2D9sTwiG): borrarla al entregar.
- (`tanz` queda en pausa: el usuario mandó otro vídeo.)
- [x] Entregado 01-12 04:45 UTC: renders/draussen.mp4 (87,3 s, 2619 fotogramas, −11,8 LUFS) + portadas + descripción (copia en entrega/, fuera de git). Reintento programado borrado.
