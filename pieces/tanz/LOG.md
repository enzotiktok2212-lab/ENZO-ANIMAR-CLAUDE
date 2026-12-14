# tanz — registro para retomar
Rama `claude/optimistic-carson-xb5tln`. Skill `.claude/skills/in-dieser-stadt/SKILL.md`.
- Referencia Download_64 (inglés, 70,7 s, 57 cortes ≈ 1,22 s/plano): gigante de un ojo que copia los bailes; si se aburre, come. Análisis en `analisis.md`.
- [x] Análisis y guion (`skript.txt`, `skript_es.txt`, `skript_elevenlabs.txt`).
- [x] Guion con más conectores (petición del usuario).
- [ ] Bailes copiados pose a pose del original en el motor (src/tbaile.js, en curso): árbitro, dentista, dackel, niño (5.º), gigante salto y gigante copia; monstruo parecido al original.
- [ ] Voz de ElevenLabs del usuario → `audio/voz-original.mp3`.
- [x] Voz (01-12): `audio/voz-original.mp3` (71,3 s; dice «Rechter Fuß vor.») → `prep_audio.py … .08` (recorte suave: 68,1 s) → `canciones.py` (REF=ruta del mp4 de referencia; los trozos ya están en `audio/canciones.wav`) inserta las 6 canciones del original en los huecos de baile → `audio/voz-final.wav` + `audio/words-final.json` + `audio/canciones.json`. **DUR = 90.9 s.**
  Canciones: gancho 0,87–4,57 (gigante bailando), savage1 18,56–22,26 (árbitro), zahnarzt 31,08–36,28, dackel 39,97–44,02, rightfoot 68,54–71,16 (niño, 5.º baile), savage2 77,42–80,99 (gigante copia).
- Niveles (pedido 01-12): `nivelar.py` → voz −16 LUFS, cada canción −14,5 LUFS (algo más alta que la voz, sin exceso) → `audio/voz-final-n.wav`, `audio/canciones-n.wav`.
- Tarea programada cada hora `trig_01B4zwiuDR5voceqiGJtSpKt` (retomar si se para; borrarla al entregar).
- [x] Bailes en el motor (`src/tbaile.js`): savage (árbitro y gigante copia), zahnarzt, dackel, rightfoot (niño), gigante (gancho; al bajar a 4 patas se pone DE LADO como en el original). Interpolación Catmull-Rom (fluida, sin parones). `fx()` corrige poses de mano a la cara/ojos/cabeza.
- [x] Monstruo `src/tmonster.js` (`makeMonster`, `M.face({jaw,tongue,pupil,look,blink})`, `M.dance`). Reparto `src/tvolk.js`: makeLeo, makeOpa, makeSchiri, makeZahnarzt, makeHelferin, makeMetzger, makeDackel, makeSchicht(i), makeLeute(i).
- Prueba de bailes: `test.html` + `src/ttest.js`; `node testrender.mjs out a b`; fotos sueltas `node shot.mjs out.jpg t1 t2…`. Enviada al usuario (01-12).
- [x] Mundo hecho.
- [x] Planos: `src/p/0h.js` (ayudas: dz/dput/crowdDance/grid/giant/eyeAt/gc/quake/notes, DCHAIR, OCAP), `a.js` 0–22,5, `b.js` 22,5–44, `c.js` 44–67,6, `d.js` 67,6–90,9 (72 planos). Revisados al 12 % y 60 % (`mids.mjs`).
- [x] Mezcla (rehacer en contenedor nuevo): `node cues.mjs; python3 - (musica-tanz: música de fondo al 12 % durante las canciones); python3 sfx.py audio/cues.json audio/voz-final-n.wav audio/musica-tanz.wav renders/mezcla.wav; ffmpeg mezcla + audio/canciones-n.wav (+1,2 dB) → renders/mezcla-c.wav; python3 marca.py renders/mezcla-c.wav audio/campanita-recortada.wav renders/mezcla-marca.wav; fundido 89,9 → renders/mezcla-final.wav`. Canciones ≈1–2 dB por encima de la voz.
- Render (01-12): `setsid nohup ./watchdog.sh >> renders/watchdog.log 2>&1 < /dev/null & disown` (2727 fotogramas, calidad máxima ss1.5+AO; idempotente; al acabar `finish.sh` → renders/tanz.mp4). Contenedor nuevo: `python3 armar.py` y rehacer la mezcla antes.
- [x] ENTREGADO 01-12 ~03:50 UTC: renders/tanz.mp4 (90,9 s, 2727 fotogramas, calidad máxima) + portadas (`src/cover/portadas.js`; `python3 armar_cover.py && node cover.mjs`) + `descripcion.md`. Copia en `entrega/` (fuera de git). Tarea programada horaria borrada.
- [x] Cambios 01-12 (rama `claude/wonderful-archimedes-7mbgss`): plano 1 rehecho (ES al fondo de la calle, se ve entero, sin casas delante); plano 19 (21 s) cámara centrada en el árbitro; plano 30 (34 s) cámara más atrás y centrada en dentista y ayudante. Render rápido `?ss=1&ao=0` (pedido: ~20 min).
- [x] ENTREGADO 01-12 11:45 UTC con los arreglos (render rápido ss=1 sin AO).
