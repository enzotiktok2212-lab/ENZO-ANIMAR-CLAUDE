# Sobrenomes 4 — estado e plano (retomar daqui)

Roteiro: `episodios/sobrenomes-4/ROTEIRO.md` (v3 + pergunta final). Voz Will: `voice/voice.wav` (72,9 s; take principal +
pergunta «E o seu sobrenome… qual é?» unidos, pausas cortadas, tempo 1.06), palavras em `voice/words.json` → `src/words.js`.
Peça copiada de `pieces/sobrenomes-3`. FEITO: `src/scenes-4.js` (24 cenas novas), `src/s4-props.js` (elenco C4 + objetos),
`src/trans-4.js` (roll90, stamp, split3, polaroid, drip, checker, swing, fold, cloud, tvOff), `src/score.js` (polka-ska
150 BPM em Fá, «tiptoe» na muralha, rufo + riser antes da pergunta), `tools/sfx.py` (sons novos, tensão: coração na
muralha, relógio antes do «Jura», shepard antes da pergunta; transição muda se há som de cena a <0,4 s), capa nova
(`src/cover.js`: Inter Display Black, fita amarela, praça ao pôr do sol, Soares ergue porco, Batista come gafanhoto,
coroa do Marques voa), `descricao.md`. FEITO TAMBÉM: export, sfx (tensão subida: coração −2 dB, relógio +4, shepard +1), mix, mux → `renders/entrega/sobrenomes-4.mp4` + `capa-vertical.png`, entregues ao usuário. Próximo: só ajustes que o usuário pedir.

## Pedidos do usuário (2026-12-07)
- Zoom rápido no começo. Transições NOVAS (nenhuma das do 1/curto/3: whip, slide, zoom, spin, flash, glitch, radial,
  flip, drop, blinds, bounce, iris/star/heart, wipe, curtain, doors, shatter, pixel, dots, diamond, ink, diag, push,
  cube, paper, card). Ideias: slices horizontais, zoom-through no olho/objeto, roll de câmera 90°, «stamp» (carimbo),
  venetian vertical, split em 3 painéis, swirl, polaroid flip, gota/water ripple, livro (page curl), wipe de nuvem.
- SFX distintos dos vídeos anteriores, tensão audível (latido do coração, relógio tenso, shepard riser) sem repetir e
  sem empilhar muitos seguidos. Biblioteca: github.com/mydevspace2/free-sfx-download (`sounds/<cat>/<nome>.wav`).
- Música de fundo MUITO alegre, nova (não o tropical do 3 nem o folk do 1): ex. ska/polka-pop com metais e banjo, ~150 BPM.
- Cenários novos, personagens mais altos com ações claras, sempre com chão; cada imagem na ordem das palavras.
- Capa diferente: outra fonte, outra cor, ambiente novo, vinheta, personagens fazendo a ação do seu papel, zonas
  seguras TikTok (título/rostos entre y≈280 e y≈1480).

## Beats (palavra → cena)
Se→juniorCasa | tinha→doisJoao | E(você)→maisNovo | Jesus?→espelho | Muitas→batismo | Por(isso tem)→ruaJesus |
Soares?→soeiro | que,→porqueiro | Mas(tem Soares)→barbaro | Barreto?→chapelaria | Sua(família vestia)→cabecas |
e(até hoje)→bone | E(Carreira)→estrada | sua(família vivia)→rodas | Por(isso todo)→dirige | E(se for)→muralha |
E(tem Castelo)→celular | Araújo?→araujo | Barbosa?→barbosa | Batista?→batista | Marques?→marques | E(Campos)→campos |
e(hoje é)→serra | E(o seu)→pergunta.  Detalhe das cenas: ROTEIRO.md (tabelas «Cenas»).

## Pipeline
node plugins/animate/skills/animate/tools/build.mjs pieces/sobrenomes-4 → node tools/dump_cuts.mjs → export
(--no-captions? ver sobrenomes-3) → python3 tools/sfx.py → python3 tools/mix_dynamic.py → mux renders/final.mp4.
Capa: node tools/cover.mjs. Descrição: descricao.md.
