# O que o seu sobrenome queria dizer — estado (para retomar)

Pedido (2026-12-03): remake PT-BR da referência em inglês (@supposedlyhistory, significados de sobrenomes numa vila
medieval, uma placa de madeira por nome) mantendo a estrutura e o tipo de significados. Roteiro v3:
`episodios/sobrenomes/ROTEIRO.md` (gancho/fecho Silva + corpo Ferreira→Gonçalves, «-es = filho de»).
Visual: chibi melhorado, elenco com altura humana (`svHuman` articulado em `src/props-sobrenomes.js`), vila portuguesa
detalhada, placas penduradas com o nome + significado em cada cena, corte a cada ~1,1 s, câmera sempre em movimento.
Música: folk alegre de vila (118 BPM, Sol maior, flauta nas pausas) em `src/score.js`.

## Feito
- Voz «Will» (ElevenLabs) v3 → `voice/voice.wav` (67,6 s), palavras em `src/words.js`.
- 26 cenas (`src/scenes.js`), 70 planos / 69 cortes (`src/timeline.js`).
- ~248 efeitos reais (`tools/sfx.py`), mistura -14 LUFS (`tools/mix_dynamic.py`).
- Entrega: `o-que-seu-sobrenome-queria-dizer.mp4`, `capa-vertical.jpg`, `capa-quadrada.jpg`, `descricao.md`.

## Reconstruir (da raiz)
node plugins/animate/skills/animate/tools/build.mjs pieces/sobrenomes
node plugins/animate/skills/animate/tools/export.mjs pieces/sobrenomes --no-captions --workers 6
depois em pieces/sobrenomes: `SFX_LIB=<free-sfx-download>/sounds python3 tools/sfx.py` (o export sobrescreve
renders/stem-sfx.wav!), `python3 tools/mix_dynamic.py`, mux renders/final.mp4 + renders/mix.wav; capa: `node tools/cover.mjs`.
