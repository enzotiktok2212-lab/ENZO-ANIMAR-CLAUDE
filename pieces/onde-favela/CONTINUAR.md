# Onde você vai nascer · FAVELA — estado (para retomar)

Pedido (2026-12-02): vídeo PT-BR de la serie «Onde você vai nascer dessa vez?» a partir de la referencia en inglés
«The Favelas, Rio de Janeiro» (61 s). Guion parafraseado con la misma estructura y valor comercial (reales, Honda, iFood,
Spotify), cada frase con un dato nuevo. Estilo: el chibi de setembro/janeiro fusionado con el formato de la serie
(globo + pin, tarjetas de números, títulos grandes). Protagonista nuevo: Kauã (gorra roja hacia atrás; de 16 años, amarilla).
Guion: `episodios/onde-voce-vai-nascer/favela/ROTEIRO.md` (+ `referencia-en.txt`).

## Hecho — ENTREGADO
- Voz «Will» (ElevenLabs) `voice/narracao-original.mp3` → `voice/voice.wav` (75,9 s: pausas recortadas + 7 % más rápida),
  tiempos por palabra con faster-whisper alineados a `voice/script.txt` → `src/words.js`.
- Mundo nuevo `src/props-favela.js` (morro con casas apiladas y cajas de agua azules, Rio con el Cristo, globo con pin,
  moto, poste con «gatos», paredão del baile funk, turistas…), 25 escenas `src/scenes.js`, `src/timeline.js` (66 cortes,
  ~1,2 s por plano, transición distinta en cada corte). `tools/check.mjs --stills`: 0 avisos.
- Música sintetizada de funk carioca (`src/score.js`), 217 efectos reales (`tools/sfx.py`, librería CC0 en SFX_LIB),
  mezcla `tools/mix_dynamic.py` (-14 LUFS).
- `onde-voce-vai-nascer-favela.mp4` (76,6 s, 1080×1920), `capa-vertical.jpg`, `capa-quadrada.jpg`, `descricao.md`.

## Reconstruir
node ../../plugins/animate/skills/animate/tools/build.mjs . ; node ../../plugins/animate/skills/animate/tools/export.mjs pieces/onde-favela --no-captions
(desde la raíz), luego `SFX_LIB=<free-sfx-download>/sounds python3 tools/sfx.py` (¡export sobrescribe stem-sfx!),
`python3 tools/mix_dynamic.py` y mux de renders/final.mp4 + renders/mix.wav.

## Abertura igual à série (2026-12-02)
- A abertura e o fecho agora são os mesmos dos episódios do HYPERFRAMES (Butão, Singapura…): globo d3 real
  (`src/geo-favela.js`: d3-geo + Natural Earth 1:110m + Brasil, fonte Lilita do título), pin fixo, roleta com
  tique a cada 30°, para no Brasil, bandeira, zoom Brasil → Rio, flash e panorama «RIO DE JANEIRO».
- Cena `opening` (substitui hookGlobe + zoomRio) e `outro` com `{ fixed: true }`: câmera parada, sem a etiqueta da série.
