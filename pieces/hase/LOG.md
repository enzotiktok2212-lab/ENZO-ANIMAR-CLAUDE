# hase — registro para retomar
Referencia del 04-12-2026 (inglés, 61,9 s): al morir vuelves como conejo y solo dices tu última palabra; el tío grita «PATRICK!» a una casa tapiada.
- [x] Análisis (analisis.md) y guion v1: skript.txt, skript_elevenlabs.txt (Eleven v3), skript_es.txt.
- [x] Voz (04-12): audio/voz-original.mp3 (84,3 s) → prep_audio .055 (78,1 s) → patrick_insert.py mete los 10 PATRICK → audio/voz-sin-silencios.wav 88,74 s, words.json (263). DUR = 88.74. Plantilla: scripts y src de uhrmann.
- Cambio del usuario (04-12): **Patrick se mantiene** y los 10 «PATRICK!» se insertan con el **audio del original** (fuera del guion de ElevenLabs; aislar con Demucs e insertar con huss_insert.py). Tiempos en la referencia: 7.04, 15.10, 17.44, 19.04, 22.10, 24.94, 27.64, 29.88, 33.22, 57.14.
- [x] Gritos «PATRICK!» del original aislados (Demucs en dos pasadas, puerta, colas recortadas): audio/patrick/patrick01–10.wav, música residual ≈ −47 dB bajo la voz.
- Pedido del usuario (04-12): apoyarse en lo visual del original pero con más calidad, todo centrado, personajes de calidad, acciones claras; tareas programadas cada 1 h 30 para retomar (trig A :18 cada 3 h, B :48 cada 3 h desplazada).
- [x] Mundo nuevo (pueblo, cementerio de conejos, Bingosaal, dormitorio, Amt, Polizei, casa tapiada de noche) y reparto (conejos: Bernd gris con bigote, Oma blanca con gafas; Taube Heinz; familia, policía, cartero)
- [x] Planos a–d (80), revisión al 15 % y al 50 % corregida (salón sin mesa, cama, paloma de perfil, farolas fuera de x=0, quitarDelante() oculta postes/buzones delante, luz sobre la casa abandonada, boca del conejo al gritar).
- [x] Mezcla: `python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav` → `marca.py` (11 campanitas) → fundido 1 s → renders/mezcla-final.wav (−12,7 LUFS).
- [x] Portadas: `python3 portadas.py` (escena-1 = t 10.75, escena-2 = t 0.5 con cover.mjs ss=1.5). Descripción: descripcion.md (copia de entrega/).
- [ ] Render: `P=4 ./render.sh` (lanzado; ~1 h 10). Al acabar: borrar f00000–f00059 (planos 1–2 cambiados tras lanzar) y `node render2.mjs "http://pieza/index.html?dof=0&ss=1.5" renders/frames 0 60`, luego `./finish.sh` → renders/hase.mp4.
- [ ] Entrega: vídeo + portadas + descripción (SendUserFile attach); desactivar las tareas programadas trig_01N1ZMgKoUzLcEUCmbNo9MjB y trig_01CYYeUvK5Pi1c2TjawWYwyv.
