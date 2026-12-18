# LOG — Se você fosse… 4: Neymar

- 2026-12-15: roteiro v3 curto (`episodios/se-voce-fosse-neymar/`); voz do usuário recebida (130 s).
- Voz: silêncios encurtados → 115,5 s; alinhamento palavra por palavra (parakeet v3 + tools/align_ney.py, 0 interpoladas).
- Personagem (src/neymar-cast.js): rosto fino, sorriso largo, barba curta + bigode fino, brinco de diamante que brilha,
  cabelo por época (moicano 2009, topete descolorido 2014–2018, degradê escuro hoje), camisa amarela 10; uniformes só
  com as cores dos clubes (sem escudos). Versões: bebê, menino, Santos 09, Seleção 14, Barcelona, PSG, Al Hilal, Santos,
  terno, casual. Coadjuvantes genéricos (pai, mãe, Davi, Messi, Suárez, Haaland, Ancelotti, xeique, advogados…).
- Cenários (src/neymar-sets.js): estádio paramétrico (céu, arquibancadas, torcida, teto, refletores, placar, placas) usado
  como lugares diferentes (São Vicente, Copa 2014, Camp Nou, Catar com teto de tenda, Riad, Vila Belmiro, Morumbi à noite,
  MetLife com bandeiras), serra na chuva, maternidade, sala de TV, sala de reunião em Paris, palácio no deserto, túnel.
- Cenas: 13 ações, 69 planos de 1,3–2,0 s (média 1,7 s) cortados nas palavras; personagem sempre se mexendo (tronco +
  braços); ajoelhado (nyKneel) no fim prometido.
- Som: tools/sfx_ney.py — 140 efeitos CC0 nas palavras (chute, rede, torcida, apito, caixa registradora, moedas, chuva,
  derrapagem, osso, notificação…), transições com som; biblioteca em SFX_LIB (clone de free-sfx-download/sounds).
  Música (src/score.js): pop por seções (sobe no Madrid/Santos, escuro em 2014, brilhante na virada e no PSG, triste no
  6 a 0, final que sobe). Mix: tools/mix_dynamic.py (voz na frente, -14 LUFS).
- Capa (tools/cover_ney.mjs): estádio à noite com flashes, ele segurando a placa NEYMAR, etiqueta € 222 MI, poucas notas,
  título «A SUA VIDA SE VOCÊ FOSSE / NEYMAR» entre y 1280–1480.
- Vídeo final 116,5 s, 1080x1920 30 fps: original renders/se-voce-fosse-neymar.mp4 (117 MB, fora do repo); cópia
  comprimida (42 MB) + capa + descrição em episodios/se-voce-fosse-neymar/.
