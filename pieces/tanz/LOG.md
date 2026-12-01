# tanz — registro para retomar
Rama `claude/optimistic-carson-xb5tln`. Skill `.claude/skills/in-dieser-stadt/SKILL.md`.
- Referencia Download_64 (inglés, 70,7 s, 57 cortes ≈ 1,22 s/plano): gigante de un ojo que copia los bailes; si se aburre, come. Análisis en `analisis.md`.
- [x] Análisis y guion (`skript.txt`, `skript_es.txt`, `skript_elevenlabs.txt`).
- [x] Guion con más conectores (petición del usuario).
- [ ] Bailes copiados pose a pose del original en el motor (src/tbaile.js, en curso): árbitro, dentista, dackel, niño (5.º), gigante salto y gigante copia; monstruo parecido al original.
- [ ] Voz de ElevenLabs del usuario → `audio/voz-original.mp3`.
- [x] Voz (01-12): `audio/voz-original.mp3` (71,3 s; dice «Rechter Fuß vor.») → `prep_audio.py … .08` (recorte suave: 68,1 s) → `canciones.py` (REF=ruta del mp4 de referencia; los trozos ya están en `audio/canciones.wav`) inserta las 6 canciones del original en los huecos de baile → `audio/voz-final.wav` + `audio/words-final.json` + `audio/canciones.json`. **DUR = 90.9 s.**
  Canciones: gancho 0,87–4,57 (gigante bailando), savage1 18,56–22,26 (árbitro), zahnarzt 31,08–36,28, dackel 39,97–44,02, rightfoot 68,54–71,16 (niño, 5.º baile), savage2 77,42–80,99 (gigante copia).
- Tarea programada cada hora `trig_01B4zwiuDR5voceqiGJtSpKt` (retomar si se para; borrarla al entregar).
