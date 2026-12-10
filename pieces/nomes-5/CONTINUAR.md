# Nomes 5 — estado e plano (retomar daqui)

Roteiro: `episodios/nomes-5/ROTEIRO.md` (v2: metade homens, metade mulheres, molde do Silva, fecho «E qual é o teu
nome?»): Ana (gancho, nome de vó), Lucas (elefante, boi lucano), Márcia (guerreira de Marte, nunca discuta), Luís (rei
com 4 anos), Fernanda (a ousada; Fernando de Noronha nunca pisou lá), Marcos (corpo debaixo de carne de porco),
Gabriel + Rafael (plano de saúde), Bruno + Bruna (metade das Brunas é loira), Eduardo (Eduardo VIII largou a coroa),
Larissa (nome de endereço), Felipe (Filipinas), «E as anas?» (Juliana, Luciana, Mariana = a do Mário), fecho na vó.
Voz Will (ElevenLabs, enviada pelo usuário): `voice/narracao-original.mp3` → `voice/voice.wav` (74,0 s, pausas
cortadas, tempo 1.05). Palavras: parakeet v3 (sherpa-onnx, modelo do GitHub) → `voice/words.json` → `src/words.js`.

Motor e estilo = Nomes 4 (copiado). Novo: `src/n5-props.js` (elenco N5 e objetos: elefante com torre, boi, chinelo,
cadeira de balanço, novelo, asas, cartão do plano de saúde, tinta loira, ilha, mapas, carta, presunto, cesto, crachá,
bandeira da flor-de-lis, bolo com velas, templo grego, pirâmide), `src/n5-scenes-a.js` (Ana → Fernanda),
`src/n5-scenes-b.js` (Marcos → fecho), `src/n5-font.js` (Luckiest Guy da capa). Batidas em `src/timeline.js`, golpes
em `src/n3-energy.js`, sons em `tools/sfx.py`, música `src/score.js` (a mesma do Nomes 4).

## Pipeline
node plugins/animate/skills/animate/tools/build.mjs pieces/nomes-5 → (na pasta) node tools/dump_cuts.mjs →
node plugins/animate/skills/animate/tools/export.mjs pieces/nomes-5 --workers 4 --no-captions →
python3 tools/sfx.py → python3 tools/mix_dynamic.py 2 -10 4 → mux vídeo + renders/mix.wav → renders/entrega/nomes-5.mp4.
Capa: node tools/cover.mjs. Revisão: node tools/stills.mjs 1 99 1 (review/st).

## Estado (2026-12-10)
- ENTREGADO: renders/entrega/nomes-5.mp4 (74,6 s, −14 LUFS) + capa-vertical.jpg (copia na raiz da peça).
- Nota: o export completo leva ~40 min (as stems da música levam ~24 min). Se cair no áudio, os frames ficam em frames/:
  rodar `export.mjs pieces/nomes-5 --only-audio --no-mux --no-captions`, depois `tools/sfx.py`, `tools/mix_dynamic.py 2 -10 4`
  e juntar com ffmpeg (frames → video-only.mp4 + renders/mix.wav).
