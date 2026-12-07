# Sobrenomes 5 — estado e plano (retomar daqui)

Roteiro: `episodios/sobrenomes-5/ROTEIRO.md` (v2: só sobrenomes conhecidos — Farias no gancho, «castelo lá no Brasil»).
Voz Will (ElevenLabs): `voice/voice.wav` (110,4 s, pausas cortadas, tempo 1.06), palavras `voice/words.json` → `src/words.js`.

FEITO:
- `src/s5-body.js`: corpo novo (svHuman substituído) — braços e pernas como membros contínuos e arredondados (união de
  discos + Chaikin), manga com punho, dobra do cotovelo, mãos com polegar (aberta / punho / aceno). Mesma altura do 4.
- `src/s5-sets.js`: 28 cenários novos; `src/s5-cast.js`: elenco C5 (45 personagens) + objetos; `src/scenes-5.js`: 44 cenas.
- `src/timeline.js`: 44 beats → 68 planos de ~1,65 s (1,2–2,5 s) cortados nas palavras.
- `src/trans-5.js`: 12 transições novas (ribbon, lens, scroll5, brush, smoke, clapper, spiral, bars, shutter5, tiles5,
  rain5, peel).
- `src/score.js`: ukulele + assobio pop 124 BPM em Sol, «tiptoe» no caldeirão do bispo, rufo de palmas + riser na pergunta.
- `tools/sfx.py`: ~108 gravações, quase todas novas; tensão: coração acelerado na fuga de Toledo, coração lento até
  «foi comido», shepard antes da pergunta. Biblioteca: clone esparso de github.com/mydevspace2/free-sfx-download
  (`SFX_LIB=<clone>/sounds`); os usados ficam em `sfx/`.
- Capa `src/cover.js` (bispo no caldeirão, praia desfocada, «O QUE O SEU / SOBRENOME / QUERIA DIZER?», etiqueta
  «BISPO = FOI COMIDO») → `node tools/cover.mjs` → `renders/entrega/capa-vertical.png`. `descricao.md`.

## Pipeline
node plugins/animate/skills/animate/tools/build.mjs pieces/sobrenomes-5 → (na pasta) node tools/dump_cuts.mjs →
node plugins/animate/skills/animate/tools/export.mjs pieces/sobrenomes-5 --workers 4 --no-captions →
SFX_LIB=… python3 tools/sfx.py (o export sobrescreve stem-sfx.wav: rodar depois) → python3 tools/mix_dynamic.py →
mux vídeo + renders/mix.wav → renders/entrega/sobrenomes-5.mp4 (x264 crf 19).

ESTADO 2026-12-07: exportado, mixado e ENTREGUE ao usuário (sobrenomes-5.mp4 + capa-vertical.png). Próximo: só ajustes pedidos.
Folhas de contato: tools/sets_sheet.mjs (cenários); para planos, renderizar SHOT_LIST no meio de cada plano.
