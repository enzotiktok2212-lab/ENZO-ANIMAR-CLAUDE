# LOG — Qual é o país mais gay da América Latina? (PT-BR)

- 2026-12-20: referência ES (84 s, ranking sobre mapa); roteiro v5 em `episodios/pais-mais-gay/` (Brasil 1.º, Argentina 2.ª).
- Voz do usuário (Will): 128,3 s → pausas encurtadas (tools/trim_silences.py) → 118,0 s; palavras: faster-whisper small + tools/align_fw.py.
- Estilo pedido: «Sobrenomes» + «Onde você vai nascer». Motor copiado de `pieces/por-que-bumbum` (corpo Sobrenomes/Se você fosse).
- Novo: src/pmg-geo.js (Natural Earth 1:50m, Américas), src/pmg-map.js (mapa com câmera própria, país em 3D com a bandeira, anéis, alfinete,
  cartão do lugar, grade de 100 bonequinhos, contadores, comentários), src/pmg-cast.js (elenco + lugares novos: Andes/Machu Picchu,
  Valparaíso, rua mexicana com papel picado, Avenida Paulista com o MASP), src/pmg-scenes.js (33 ações, 67 planos), src/pmg-ui.js (pílula + selo do lugar).
- Som: tools/sfx_pmg.py (efeitos nas palavras + transições), música: src/score.js (seções novas).
- Revisão: bash tools/review.sh 1 200 1 → review/sheet_*.jpg
