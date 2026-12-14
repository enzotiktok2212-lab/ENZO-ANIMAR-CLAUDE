# LOG — Se você fosse… 4: Bonnie Blue

- 2026-12-14: roteiro v4 (`episodios/se-voce-fosse-bonnie-blue/ROTEIRO.md`); voz do usuário recebida (181,5 s).
- Motor: o do episódio do Jeffrey Epstein (painéis cortados nas palavras, câmera fixa nos painéis de objeto).
- Voz: silêncios encurtados (sem mudar o ritmo da fala) → 159,9 s; alinhamento palavra por palavra (parakeet v3,
  0 interpoladas; tools/align_bonnie.py).
- Personagem (das duas fotos de referência do usuário, redesenhadas no estilo da série): cabelo loiro longo e
  ondulado, olhos azuis grandes, top azul de lantejoulas de gola alta que brilha, calça preta. Versões: criança,
  adolescente, NHS (blazer com crachá), noiva, casa, presa (macacão laranja), mãe.
- A multidão dos desafios: roupas do dia a dia e balaclava azul (como na selfie famosa), sempre vestidos.
- Cenas: 42 ações, 108 planos (src/bonnie-scenes-1..2.js); nada explícito: os desafios são números, relógios,
  contadores, uma porta fechada e uma fila de homens vestidos. Mapas com o litoral real (Natural Earth / d3-geo).
- Som: ~436 efeitos CC0 nas palavras (tools/sfx_bonnie.py, biblioteca Free SFX Download); música por seções
  (triste no salário → sobe no OnlyFans → escura em Bali → final que sobe); mix dinâmico (voz na frente).
- Capa (tools/cover.mjs): a selfie com a multidão de balaclava azul, ela segurando a placa com o nome,
  adesivos «1.057» e «US$ 1 MI POR MÊS».
- v2 (pedidos do usuário): 5 cortes no gancho; nenhum painel acima de ~1,5 s (155 planos, src/bonnie-scenes-3.js);
  nenhum fundo liso: estúdio de foto, cobertura, palco, academia, praia da Gold Coast, aeroporto, Sydney, camarim,
  imigração, rua, cela, tribunal; transição com som em cada ação nova (41) + swish suave em 60 cortes secos;
  zoom lento (entrando ou saindo) nos planos fixos. Capa nova (quarto da selfie à noite, a multidão de balaclava
  colada atrás dela, a placa do nome no estilo da série, faixa vermelha «DORMIU COM 1.057 EM 1 DIA?!»).
- Vídeo final 160,4 s, 1080x1920 30 fps: original (~99 MB, fora do repo) entregue; cópia comprimida em
  episodios/se-voce-fosse-bonnie-blue/.
