# Nomes 2 — estado e plano (retomar daqui)

Roteiro: `episodios/nomes-2/ROTEIRO.md` (v3, 12 nomes: Jéssica, Maria, José, Ana, João, Antônio, Pedro, Marcos,
André, Anderson, Rodrigo, Ricardo). Voz Will (ElevenLabs): `voice/voice.wav` (97,8 s; o final «que eu te respondo…»
foi cortado, termina em «Comenta aqui embaixo.»). Palavras `voice/words.json` → `src/words.js`.

ESTILO (pedido do usuário): o dos SOBRENOMES, não o da câmera viajando do Nomes 1.
- Planos de ≥1,5 s (cada beat dividido em planos de 1,5–2,8 s nas palavras), transições calmas a cada plano,
  sem repetir as últimas 5 (`src/timeline.js`). Enquadramento automático nas cabeças (`focus`), personagens grandes
  (z1 × 1,1), movimento de câmera suave por plano.
- FÍSICA (`src/n2-engine.js`): cada quadro grava as poses do mesmo plano em t-0,04…0,27 s e filtra braços e
  inclinação (sem pulos robóticos); a velocidade move cabelo comprido, coque, cachos, barra do vestido, capa e cabeça.
  Determinístico (os workers do export renderizam fora de ordem).
- Elenco novo `src/n2-cast.js` (C2) + objetos (macaco, anel, xícara, pedra→gelatina, coroa…).
- Cenas: `src/n2-scenes-a.js` (Jéssica, Maria, José), `-b` (Ana, João, Antônio, Pedro), `-c` (Marcos, André,
  Anderson, dinheiro, Rodrigo, Ricardo, pergunta).
- Música: a mesma do vídeo Silva (`src/score.js` copiado de `pieces/sobrenomes`, seções ajustadas).
- SFX `tools/sfx.py`: lista nova de sons por cena; usa as gravações já convertidas em `../*/sfx/` (não precisa do clone).
- Capa `src/cover.js` (v2, a v1 laranja com «PARTE 2» foi rejeitada): a imagem inteira são cenários — três fatias com o cenário de cada um (Veneza de noite, padaria, sala do tesouro), título em Titan One (`fonts/TitanOne-Regular.ttf`, instalar em
  /usr/share/fonts antes de `node tools/cover.mjs`), três painéis JÉSSICA = LADRA / MARIA = AMARGA / RICARDO = RICO.

ESTADO 2026-12-08: exportado, mixado e ENTREGUE (renders/entrega/nomes-2.mp4, 99 s + capa-vertical.png v2).

## Pipeline
node plugins/animate/skills/animate/tools/build.mjs pieces/nomes-2 → (na pasta) node tools/dump_cuts.mjs →
node plugins/animate/skills/animate/tools/export.mjs pieces/nomes-2 --workers 4 --no-captions →
python3 tools/sfx.py (depois do export, que sobrescreve stem-sfx) → python3 tools/mix_dynamic.py →
mux vídeo + renders/mix.wav → renders/entrega/nomes-2.mp4 (x264 crf 19). Revisão: ./tools/review.sh <de> <até> <n>.
