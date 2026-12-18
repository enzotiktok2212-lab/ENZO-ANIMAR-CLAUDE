# LOG — Devaneio excessivo (PT-BR)

- 2026-12-17: referência do usuário (ES, canal de psicologia, 73 s, «ensoñación desadaptativa», vetor plano roxo com figuras de luz). Roteiro em `episodios/devaneio-excessivo/`.
- Voz do usuário (Will, ElevenLabs v3): 89,6 s → só as pausas longas encurtadas → 88,3 s (tools/trim_silences.py); palavras por faster-whisper small + tools/align.py.
- Pedido do usuário: mais dinâmico que a referência, personagens tão bons quanto os dela, cortes a cada ~1,8 s, ação concisa em cada cena, câmera com zoom/aproximação, apoios que entram na cena, música de fundo, vídeo chamativo.
- Motor novo: src/01-core, 02-person (perfil com proporções reais, curvas, membros afinados, cabelo com movimento, fones roxos, versão «luz»), 03-sets (13 cenários), 04-fx, 05-ui (legendas em cima como a referência, notificações, player, chat, balão), 06-engine (câmera com punch de zoom, 5 transições, planos >2,45 s divididos em dois enquadramentos), 07-front (frente/costas para o espelho), 10–12-shots (48 planos → 53 cortes, média 1,67 s), 30-cover.
- Som: tools/score.py (lo-fi emocional 80 BPM sintetizado, seções pela história, queda nos fones), tools/mix.py (voz na frente, música com ducking, ~120 efeitos CC0 de free-sfx-download, −14 LUFS).
- Render: node tools/export.mjs 6; mux com renders/audio.wav.
- Vídeo final entregue (88,6 s, 53 cortes), cópia em `episodios/devaneio-excessivo/` com capa e descrição.
- 2026-12-18: capa v2 pedida pelo usuário (melhor e centralizada): Bia de frente com fones brilhando, bolha de sonho com o casal dançando em cima da cabeça, skyline simétrico, título centralizado.
