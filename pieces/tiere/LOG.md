# tiere — registro para retomar
Referencia 08-12-2026 (inglés, 176 s, ~0,7 s/plano): espadachín en un mundo donde humanos e insectos gigantes se odian; su alumno sale con una mantis que se lo come; emboscada, pelea, la mata y quema los huevos. Usuario pidió **animales** en vez de insectos.
- [x] analisis.md, guion v2 (animales: Löwin Zara, Jonas, Wolf, Steinbruch, Kran), skript_es.txt, skript_elevenlabs.txt
- [x] Voz (audio/voz-original.mp3, 224,4 s) → Whisper (raw_words.json) → prep_audio .055 → voz-sin-silencios.wav **213,7 s**, words.json (680, 20 sin pareja interpoladas). DUR = 213.8
- [ ] Plantilla (fenster), mundo, reparto, planos, revisión, mezcla, render, portadas, descripción.

## Estado (08-12-2026, 03:05 UTC)
- Voz recortada y sincronizada (audio/words.json, 213,71 s). Motor y mundo: src/twelt.js, src/tvolk.js, main.js, p/0h.js.
- p/a.js (0–36,3 s, 28 planos): hecho y revisado.
- p/b.js (36,3–80,42 s, 42 planos): escrito; falta revisar con mids.mjs (planos 29–70) + hoja.py y corregir.
- Pendiente: p/c.js (80,4–115,3), p/d.js (115,3–166,5), p/e.js (166,5–213,8) según plan; luego cues/sfx/marca (campanitas cada ≤10 s), render.sh, finish.sh, portada y descripción.
- Efectos: usar solo nombres de sfx.LIB (no existen: martillo, espada, aplauso… → hammer, golpe_metal, crowd_cheer_small).
- 03:35 UTC: e.js revisado (vacío 155/156 y cachorros arreglados). Siguiente: audio (cues → sfx → marca → mezcla), render, portada, descripción.
- 04:38 UTC: mezcla lista (renders/mezcla-final.wav, −12,8 LUFS, 26 campanitas). Render en marcha: ./render.sh && ./finish.sh. Luego portada y descripción.
- 04:40 UTC: portada (src/cover/portadas.js, node cover2.mjs 0 → renders/portada-1.png) y descripción (renders/descripcion.txt) hechas. Render en curso; al acabar ./finish.sh → renders/tiere.mp4 y entregar los tres.
- 05:43 UTC: render terminado (renders/tiere.mp4, 213,8 s) y entregado con portada y descripción. HECHO.
