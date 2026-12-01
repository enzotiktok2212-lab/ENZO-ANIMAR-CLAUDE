# Nascer em junho — estado (para retomar)

Pedido del usuario: video PT-BR "Nascer em junho não é tão ruim" igual que enero/marzo (estilo chibi), gancho con bebé
llorando (personaje y ambiente distintos: noche de lluvia), transiciones con sonidos reales variados y suaves, música
de fondo baja, voz siempre por encima, todo centrado, expresiones faciales y gestos claros, zooms dinámicos sin abusar.
Entregar: video + portada (vertical y cuadrada) + descripción, todo junto con SendUserFile.

## Hecho
- Base copiada de `pieces/nascer-em-marco` (rama claude/tender-turing-riabxv).
- Voz: `voice/narracao-original.mp3` (sin la última frase vieja "Qual mês eu faço agora?") + `voice/narracao-final.mp3`
  ("E você, quando faz o aniversário?"), cortes de pausas + 7% más rápida → `voice/voice.wav` (87,4 s).
- Palabras: `voice/words.json` y `src/words.js` (faster-whisper, modelo en /home/user/whisper-small/model, ver
  tools/whisper_tokens.py; instalar con el bloque de preparar-entorno.sh de la rama claude/admiring-pascal-tu5043).
- SFX reales nuevos en `sfx/` (lluvia, truenos, charcos, monedas, iglesia, estadio…).

## Hecho también
- Render, mezcla, portadas y descripción: ENTREGADO.

## (antes) Falta
1. `src/props-junho.js`, `src/scenes.js`, `src/timeline.js` (BEAT_WORDS), `src/score.js`, `src/cover.js`, head.html (DURATION 87.5).
2. Build: `node ../../plugins/animate/skills/animate/tools/build.mjs .` → `node tools/check.mjs --stills` → revisar.
3. `node tools/dump_cuts.mjs` → `python3 tools/sfx.py` → export (stems) → `python3 tools/mix_dynamic.py`.
4. Render 1080×1920, portada (`node tools/cover.mjs`), descripción `descricao.md`, entregar.
