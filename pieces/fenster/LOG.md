# fenster — registro para retomar
Referencia del 07-12-2026 (español, 62,2 s, 45 planos, 1,52 s/plano): «en este pueblo a todos los dejan salir menos a mí»; el niño de la ventana encuentra al hermanito perdido de su amigo.
- [x] Análisis (analisis.md) y guion v1: skript.txt, skript_elevenlabs.txt (Eleven v3), skript_es.txt. Cambios: Tevan → Malte, plaza/río → Spielplatz/See, hermanito → hermanita, callejón → Gasse detrás de la Bäckerei, árbol viejo → alte Weide am Bach, 7 → 8 Uhr; CTA final quitado.
- [ ] Voz del usuario (ElevenLabs) → prep_audio .055 → words.json. Plantilla: scripts y src de `hase`.
- Pendiente de decisión del usuario: usar Blender (modelos/portadas) — el skill lo prohibía.
- [x] Guion v2 (pedido del usuario 07-12): sin «In dieser Stadt» → «In diesem Dorf»; situaciones cambiadas con la misma estructura y desenlace: Linus, Freibad + Bolzplatz, ordenar el cuarto, Fernglas, «Fenster-Linus», Emil (hermano de Hanna) perdido de noche, búsqueda con linternas, agujero en la valla tras la Scheune → Hochsitz am Waldrand, atajo por el maizal, dormido en el Hochsitz, remate «wenn die Laternen angehen, bin ich zu Hause».
- [x] Voz (07-12): audio/voz-original.mp3 (66,7 s) → HUSS ×1,2 con ../huss/acelerar_huss.py → audio/voz-huss12.wav → Whisper (raw_huss.json) → prep_audio .055 → audio/voz-sin-silencios.wav **63,48 s** (el usuario quiere >1 min; no recortar más), words.json (205). DUR = 63.5.
- [x] Plantilla copiada de `hase` (scripts, src/, audio de música y campanita, enlace recursos). Subtítulos con **Titan One** (fuente 'Sub' en index.html; muestra enviada al usuario: fredoka, luckiest, titan, lilita, bangers, baloo, rubik, poppins, chewy, bungee).
- Pedidos del usuario (07-12): calidad mucho mejor (luces, personajes), puede usar **Blender** (OK dado), hasta ~6 h de trabajo, tareas programadas cada 1 h 30 (trig_012rfR4wwbRzuK3gm8M5ttU7 A :17 cada 3 h, trig_01N1ns7bBmj68H9D9mVpL5Ud B :47 desplazada) — desactivarlas al entregar.
- [ ] Mundo (dorfwelt.js) + modelos Blender (Hochsitz, Scheune…) + reparto (dorfvolk.js)
- [ ] Planos (src/p/a–c.js), revisión al 12 % y 60 %, mezcla, render, portadas, descripción, entrega.

## 07-12 · mundo, reparto y planos 1–19
- Modelos de Blender (`blender/modelos.py` → `modelos/*.glb`): Hochsitz, granero, maíz, prismáticos.
- `src/dorfwelt.js`: pueblo de entramado LINDENBACH (casa de Linus con la ventana hueca y su cuarto), Freibad, Bolzplatz, cuarto, pasillo, campo con valla/agujero/maizal/Hochsitz.
- `src/dorfvolk.js`: Linus, Mama, Hanna, Emil (sudadera de dinosaurio), Ben, Mila, Förster, Bäuerin.
- `main.js` adaptado (focos de linterna con haz visible, subtítulo en Titan One). Planos 1–19 (`src/p/a.js`) escritos y revisados al 12 % y 60 %.
- Pendiente: planos 20–58 (b.js, c.js), revisión, mezcla, render, portadas, descripción, entrega; desactivar las 2 programaciones.

## 07-12 · mezcla, portadas y render
- Mezcla: `node cues.mjs` → `python3 sfx.py audio/cues.json audio/voz-sin-silencios.wav audio/musica-fondo.wav renders/mezcla.wav` (222 efectos, hueco máx. 1,09 s) → `marca.py` (7 campanitas: 0, 8,51, 18,26, 28,62, 37,49, 47,53, 56,46) → fundido 0,3 s desde 63,2 → renders/mezcla-final.wav (−12,7 LUFS, 63,5 s).
- Portadas: escenas propias `src/cover/fenster.js` (t 190,5 día / 200,5 noche) → `PAGE=index_cover.html node cover.mjs …` → `python3 portadas.py` → entrega/portada-1/2. Descripción: entrega/descripcion.md.
- Render 62 planos (ss 1,25, sin AO) en marcha → finish.sh → renders/fenster.mp4 (no se sube).
- (07-12, 04:19) Entrega hecha: vídeo (63,5 s) + portadas + descripción (SendUserFile attach). Tareas programadas A y B desactivadas.

## 07-12 · portada 3 (pedido del usuario: distinta a todas)
- Vista POR LOS PRISMÁTICOS: dos lentes con Emil dormido en el Hochsitz (escena `src/cover/fenster.js` t 210,5) sobre el pueblo de noche desenfocado (t 200,5), círculo rojo de rotulador y texto a mano en **Permanent Marker** (nueva; `recursos/roblox/fonts/PermanentMarker-Regular.ttf`): «Ich darf nie raus… / ABER ICH SEHE ALLES.» → `python3 portada3.py [--zonas out.png]` → entrega/portada-3.png. Zonas seguras revisadas.
