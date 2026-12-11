# Patrick (carpeta `kevin`) — estado

**ENTREGADO** (11-12-2026): `renders/patrick.mp4` (78,9 s), portadas (`portada-1.jpg`, `portada-2.jpg`, `src/p/z_cover.js`) y `descripcion.md`.

- Voz: ElevenLabs + 11 «Patrick!» originales del vídeo de referencia (`patrick_insert.py`), aprobada por el usuario. 78,9 s.
- 71 planos en `src/p/a.js` (0–25,8 s), `b.js` (25,8–54 s), `c.js` (54–78,9 s); `python3 armar.py` → `src/index.js`.
- Revisados todos a 15 % y 65 % (`review/`, `review60/`, no se suben).
- Audio hecho: `node cues.mjs` → `python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav`
  → `python3 marca.py renders/mezcla.wav audio/campanita-recortada.wav renders/mezcla-marca.wav` → fundido 1 s → `renders/mezcla-final.wav`.
- Render: `nohup ./watchdog.sh > renders/watchdog.log 2>&1 &` (al acabar ejecuta `finish.sh` → `renders/patrick.mp4`).
- Pendiente: entregar solo el vídeo.
