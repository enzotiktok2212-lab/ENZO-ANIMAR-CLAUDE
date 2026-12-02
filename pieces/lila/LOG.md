# lila — registro para retomar
Rama `claude/friendly-carson-oc86i1` (une tanz, spuren, draussen, nachbarn y todo lo anterior). Skill `.claude/skills/in-dieser-stadt/SKILL.md`.
- Referencia Download_69 (inglés, 153,2 s, 84 cortes ≈ 1,82 s/plano): monstruo que solo ve el lila; chico de pelo lila; pozo con grietas = raíces de una bestia lila. Análisis en `analisis.md`. El vídeo de referencia no se sube.
- [x] Análisis y guion v1 (lila).
- [x] Guion v2 (pedido 02-12): color ROJO (pelo pelirrojo) en vez de lila; más conectores y causalidad; sin frases repetidas; promesa a los ~15 s («Heute weiß ich, warum es jede Nacht ausgerechnet vor meinem Fenster stehen bleibt»); más valor comercial: Coca-Cola (latas plateadas), gorra Ferrari 89 €, tinte 120 €, Cube, Samsung. Nombre de carpeta sigue siendo `lila`.
- [ ] Voz de ElevenLabs del usuario → `audio/voz-original.mp3`.
- [ ] Plantilla (copiar de `pieces/tanz/` o `spuren/`), mundo (pueblo de noche, plaza con pozo, ayuntamiento, peluquería, casa con armario), reparto (chico de pelo lila, Jonas, Krämer, alcalde), monstruo velado de ojos lila, bestia lila, grietas que se extienden, planos, revisión, mezcla, render, portadas, descripción.
- [x] Voz (02-12): audio/voz-original.mp3 (234 s) → prep_audio.py .055 → audio/voz-sin-silencios.wav (222,1 s), audio/words.json. DUR = 222.2.
- Pedido 02-12: pueblo NUEVO (no reutilizar sets), más detalle, mejores personajes, más física y acciones.
- [x] Plantilla: scripts de spuren; motor src/ (engine, vivo, ebwelt…). Mundo propio `src/rwelt.js` (GRAUWALD: casas hanseáticas de gablete escalonado/alero, pizarra, plaza con Brunnen, Rathaus con reloj, Kirchturm, Hauptstraße con guirnaldas, mi casa con ventana a mi cuarto, Stadtrand; interiores meinZimmer con Kleiderschrank, salon, amtszimmer, schacht; `crackify` = grietas rojas por shader con centro/radio). Monstruo y bestia `src/rmonster.js` (makeWaechter, makeBestie, ferrariKappe, kochtopf, fahrrad CUBE). Reparto `src/rvolk.js` (makeFinn pelo rojo con capucha y paintHair, makeJonasR, makeKraemer, makeMeister, makeFriseur, makeLeute sin rojo).
- Prueba rápida: `node shots.mjs rv/x.jpg t1 t2 …` (ss=1 sin AO). `python3 armar.py` antes.
