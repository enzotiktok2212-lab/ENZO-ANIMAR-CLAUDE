# Geboren im September — estado (para retomar)

Versión alemana de `nascer-em-setembro` (rama `claude/great-pasteur-b4x6ql`), mismo estilo chibi y mismos 74 planos.
Guion: `voice/script.txt` (= `episodios/geboren-im/september/roteiro-elevenlabs.txt`).

## Hecho
- Textos en pantalla, calendario, meses, nota, tarjetas de datos y portada (`capa.png`) en alemán.
- Halloween → súper alemán en septiembre (Lebkuchen, Spekulatius, Papá Noel de chocolate); araña → Lebkuchenherz en la tarta.
- Bandera de EE. UU. en el dato de EE. UU.; banderines británicos y enfermera azul en el dato de Inglaterra.
- Cada plano está anclado a un ÍNDICE de palabra del guion (`SHOT_WORDS` en `src/head.html`); efectos y música también (`AT()` en `src/timeline.js`).
- Voz PROVISIONAL (Piper, thorsten) para cuadrar tiempos: `python3 tools/words.py temp`.

## Para la voz definitiva (ElevenLabs)
1. Copiar el MP3 a `voice/narracao-original.mp3`.
2. `pip install faster-whisper` y `python3 tools/words.py align voice/narracao-original.mp3` (reescribe voice.wav, words.json, src/words.js y la duración).
3. `node ../../plugins/animate/skills/animate/tools/build.mjs .` y exportar con `node plugins/animate/skills/animate/tools/export.mjs pieces/geboren-im-september --workers 6 --no-captions`.
