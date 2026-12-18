# LOG — Por que os homens são tão atraídos por bumbum? (PT-BR)

- 2026-12-18: referência ES de divulgação científica (157 s); roteiro em `episodios/por-que-bumbum/` (dados conferidos).
- Voz do usuário (Will): 186,3 s → pausas encurtadas → 176,2 s; palavras por faster-whisper + tools/align_fw.py.
- Pedido do usuário: mesmo estilo dos vídeos de sobrenomes / nomes / «Se você fosse» (motor copiado de `se-voce-fosse-neymar`),
  muito fluido, personagens com física, ações claras, nada estático mas sem abuso, transições lentas e rápidas, efeitos e música.
- src/bumbum-cast.js (Rafa, Ju, a moça, a mulher, homens das cavernas, Devendra Singh, cientistas, o cego + silhuetas,
  transferidor 45°, cofre, bateria, peixe, cérebro, manequins, programa antigo), src/bumbum-scenes-1/2.js (22 ações, 99 planos).
- timeline.js: transição a cada ação nova (1 em cada 3 lenta, 0,28 + 0,55 s), cortes secos dentro da ação. score.js: seções novas.
- Som: tools/sfx_bm.py (151 efeitos CC0 nas palavras + 21 transições), tools/mix_dynamic.py (−14 LUFS).
- Export: frames com plugins/animate export.mjs; o passo de stems travou, usei renders/audio.wav (trilha) como stem-music;
  vídeo final codificado com ffmpeg (frames + renders/mix.wav). Capa: tools/cover_bm.mjs.
- 2026-12-18 v2 (pedido do usuário: ver a forma e o tamanho do bumbum, personagens de lado, mais profundidade, sem parecer boneca articulada): src/bumbum-side.js (perfil como uma silhueta contínua, curva natural), src/bumbum-scenes-3.js (cenas refeitas de perfil + gente ao fundo, névoa, primeiro plano desfocado), capa nova com a moça de perfil. Áudio igual (mesma voz e tempos).
- 2026-12-18 v3: pedido do usuário (mais centrado, as legendas cobriam parte deles): timeline.js shotCam — planos abertos cabem da cabeça aos pés entre y≈470 e y≈1355, planos fechados com o rosto no meio.
