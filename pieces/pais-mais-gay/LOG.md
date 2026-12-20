# LOG — Qual é o país mais gay da América Latina? (PT-BR)

- 2026-12-20: referência ES (84 s, ranking sobre mapa); roteiro v5 em `episodios/pais-mais-gay/` (Brasil 1.º, Argentina 2.ª).
- Voz do usuário (Will): 128,3 s → pausas encurtadas (tools/trim_silences.py) → 118,0 s; palavras: faster-whisper small + tools/align_fw.py.
- Estilo pedido: «Sobrenomes» + «Onde você vai nascer». Motor copiado de `pieces/por-que-bumbum` (corpo Sobrenomes/Se você fosse).
- Novo: src/pmg-geo.js (Natural Earth 1:50m, Américas), src/pmg-map.js (mapa com câmera própria, país em 3D com a bandeira, anéis, alfinete,
  cartão do lugar, grade de 100 bonequinhos, contadores, comentários), src/pmg-cast.js (elenco + lugares novos: Andes/Machu Picchu,
  Valparaíso, rua mexicana com papel picado, Avenida Paulista com o MASP), src/pmg-scenes.js (33 ações, 67 planos), src/pmg-ui.js (pílula + selo do lugar).
- Som: tools/sfx_pmg.py (efeitos nas palavras + transições), música: src/score.js (seções novas).
- Revisão: bash tools/review.sh 1 200 1 → review/sheet_*.jpg
- Capa: tools/cover_pmg.mjs (Bowlby One, Brasil escuro com «?» e medalha 1, argentino espantado, drag queen comemorando).
- Export: frames com plugins/animate export.mjs (--no-mux); o passo de stems travou → renders/audio.wav (trilha) usado como stem-music;
  tools/mix_dynamic.py (−14 LUFS) → renders/mix.wav; vídeo com ffmpeg (frames + mix). Final: 118,0 s, cópia em episodios/pais-mais-gay/.
- 2026-12-20 v2 (usuário: o gancho «muito simples», falta movimento, zooms, dinamismo e música de fundo): src/pmg-hook.js (gancho novo:
  palco de show com holofotes, telão de LED, névoa e plateia; 6 concorrentes com bandeiras; «NÃO» vermelho na Argentina; pódio num estádio
  com flashes; cofre escuro com pasta CONFIDENCIAL; coletiva de imprensa com microfones e flashes) + palavras de impacto em todas as ações
  (soco de câmera, tremor, pulo) e entradas dos personagens; src/pmg-cam.js (zoom de impacto em cada corte, empurrão contínuo, giro leve);
  música mais alta (mix_dynamic 2 −4 4) e sem a parte só de pad no final; som: golpes nos impactos e nas entradas.
