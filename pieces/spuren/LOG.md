# klatschen — registro para retomar
Rama `claude/focused-euler-8ol9jj`. Skill `.claude/skills/in-dieser-stadt/SKILL.md`. Contenedor nuevo: `cd /home/user/ENZO-ANIMAR-CLAUDE && ./preparar-entorno.sh pieces/koenigin && ln -sfn ../koenigin/node_modules pieces/klatschen/node_modules`.
Reintento programado cada hora (tarea «Reintento klatschen (cada hora)», trig_019EBroC1zAmaHHZw4fLUub1): borrarla al entregar.

## Encargo
- Referencia Download_62 (64,5 s, ~1 s/plano): aplausos de noche → son los padres («será la lavadora»). Análisis en `analisis.md`.
- Voz: `audio/voz-bruta.mp3` trae OTRA historia delante; la nuestra empieza en 96,80 s → `audio/voz-original.mp3` → `prep_audio.py … .055` → `audio/voz-sin-silencios.wav` (71,1 s), `audio/words.json`. DUR ≈ 71.8.
- `audio/klatsch-sonido.mp3` (10 s de palmadas rítmicas, del usuario): AL MISMO VOLUMEN QUE LA VOZ, sonando desde que dice el primer «KLATSCH» hasta el último de cada ráfaga, y cuando la casa se sacude (p. ej. «Dann ging es wieder los. Schneller!»).
- Campanita al principio (solo campanita en 0 s), ritmo 1,2–1,3 s, 4 cambios en 5 s, transiciones distintas con sonido, todo centrado, nítido.
- Plantilla: scripts de `letzte`, motor `src/` de letzte (main.js) con sets reutilizados: lwelt.stadt (calle noche), swelt kinderzimmer/schlafzimmer/kueche, ksets.treppe, hsets stadion/saal/cake, props.washer; reparto svolk makeBen (niño pijama), makeMama, makePapa, makeBaecker (Udo).

## Estado
- [x] Guion, voz recortada y sincronizada.
- [x] 59 planos escritos (src/p/0h.js ayudas, a.js…d.js). Mundo extra: src/kwelt.js (pasillo con puerta MAMA & PAPA, lavadero, detector, carteles, linterna).
- [x] Revisión de los 59 planos al 12, 50 y 85 % y corrección.
- [x] Mezcla: `node cues.mjs; python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav; python3 klatsch_pista.py renders/mezcla.wav renders/mezcla-k.wav; python3 marca.py renders/mezcla-k.wav audio/campanita-recortada.wav renders/mezcla-marca.wav; ffmpeg -y -i renders/mezcla-marca.wav -af afade=t=out:st=70.8:d=1 renders/mezcla-final.wav` (−11,8 LUFS).
- [ ] Render en marcha: `setsid nohup ./watchdog.sh >> renders/watchdog.log 2>&1 < /dev/null & disown` (idempotente; al acabar llama a finish.sh → renders/klatschen.mp4). Contenedor nuevo: rehacer la mezcla antes.
- [x] Portadas (src/cover/portadas.js; `python3 armar_cover.py && node cover.mjs`) y descripcion.md hechas.
- Render repartido: aquí `./rango.sh 0 240 4`; sesiones «klatschen render 1…8» suben renders/partes a claude/klatschen-render-1…8 (tramos de 240 desde 240). Al acabar: para N en 1..8 `git fetch origin claude/klatschen-render-N && git checkout FETCH_HEAD -- pieces/klatschen/renders/partes`; `./juntar.sh renders/partes`; comprobar 2154 fotogramas; `./finish.sh`.
- [x] Entrega 30-11 06:50 UTC: renders/klatschen.mp4 (71,8 s, 2154 fotogramas, −11,9 LUFS) + portadas + descripción (copia en entrega/, fuera de git). (vídeo + portada + descripción); borrar el reintento programado.
- Tareas programadas de reintento (cada 1,5 h, pedido del usuario 01-12 que se fue a dormir y quiere el vídeo por la mañana): trig_0154DSdTRUDeE23evYJazMEz (A, :07 cada 3 h) y trig_01L6LzCCZ2wMVWjYVpmcPbo8 (B, :37 de 1-23/3). **Borrarlas al entregar.**
- Usuario aprobó las 18 reglas de los últimos vídeos (01-12): ritmo 1,2–1,3 s, 4 cambios en 5 s, escena 1 con golpe de zoom + zoom lento y acción clara (huellas de colores), todo centrado, gancho movido, nítido, ambiente realista y variado, escenas como el original con otro ángulo, físicas, multitudes Roblox, subtítulos #E2FD07, solo campanita en 0 s y cada ~10 s, transiciones distintas con sonido, efectos ≥1/1,5 s, música −24 LUFS, mezcla −12,5, revisión 12/50/85 %, render máxima calidad (repartido si hace falta), entrega vídeo + 2 portadas + descripción, commit+push a cada paso.
- Plantilla copiada de klatschen (scripts + src/), node_modules → ../klatschen/node_modules.
