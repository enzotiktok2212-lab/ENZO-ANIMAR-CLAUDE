# LOG — Como ter três namorados sem ninguém descobrir (PT-BR)

- 2026-12-19: referência ES (97 s, história curta); roteiro em `episodios/tres-namorados/`. Voz Will do usuário: 117,5 s → pausas encurtadas → 106,0 s; palavras por faster-whisper + tools/align_fw.py.
- Motor copiado de `por-que-bumbum` (sem os arquivos bumbum-cast/scenes). Pedidos do usuário: ângulos diferentes (frente, perfil, costas, close, mãos, vista de cima), personagens e ambientes mais detalhados e reais, ação sempre, expressões faciais, efeitos visuais, sfx, transições, zooms, tudo centrado, boa música, zoom rápido com som logo no início.
- src/nm-look.js (elenco N_*, nmBack costas, nmBust close com cbHead grande, nmHand, nmPhone realista, luzes), src/nm-sets.js (sala ao pôr do sol, restaurante à noite, academia, escritório, quarto com LED, cozinha da mãe, mesa de madeira vista de cima, drama), src/nm-props.js (caderno de regras, agenda, perfume, casca de banana, telas do celular, presentes), src/nm-scenes-1/2.js (14 ações, 47 painéis, 64 planos).
- timeline.js: transição em cada ação nova e no 2º/4º… painel; nmPunch = punch-in em cada corte, zoom rápido no 1º plano (escala em torno do centro da tela).
- nmBlur desenha numa camada e borra uma vez (o filtro por forma levava 10 s/quadro); média 64 ms/quadro.
- Som: tools/sfx_nm.py (133 sons, 35 transições com som), música do score.js renderizada direto (renderAudioWav, ~5 min), tools/mix_dynamic.py → −14 LUFS. Capa: tools/cover_nm.mjs.
