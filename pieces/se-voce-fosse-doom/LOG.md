# LOG — Se você fosse… 5: Doutor Destino

- 2026-12-16: referência nova do usuário (ES, @pudoser1, «Tu vida, si fueras el Doctor Doom»): análise em `episodios/se-voce-fosse-referencia-doom/`.
- Roteiro PT-BR v2 (`episodios/se-voce-fosse-doutor-destino/`): fim com a morte por Valéria (One World Under Doom #9) e o filme nos cinemas; gancho sem repetir o nome.
- Voz do usuário (Will, ElevenLabs v3): 231,3 s → silêncios encurtados → 213,5 s (tools/trim_silences.py); palavras por faster-whisper small + tools/align.py (1 interpolada de 645).
- Pedido do usuário: personagens de muita qualidade, Doom quase igual ao real (corpulência), ambientes muito detalhados com luzes e sombras, cinemático;
  tudo centrado (personagem no centro, legendas numa faixa própria embaixo), ações claras (lutas, poderes, mover coisas).
- Motor novo (não o chibi): src/01-util (matemática), 02-light (materiais: tecido/metal/pele/couro/ouro com luz principal, contraluz, AO, especular),
  03-rig (esqueleto com IK, proporções reais: man/hero/woman/teen/child, 35 poses, piscadas e respiração), 04-doom (capuz/capa, máscara com grade,
  armadura), 07-humans (cabeças semi-realistas com expressões), 08-cast (25 personagens), 05-sets-a..e (30 cenários + objetos + primeiro plano),
  06-fx (raios de luz, neblina, partículas, chamas, explosões, sigilos, raios), 09-ui (legendas palavra a palavra y=1400, etiqueta «VOCÊ É …», adesivos, carimbo),
  10-engine (planos, câmera que enquadra sozinha, transições), 19-fxhelp, 20–22-shots (124 planos cortados nas palavras), 30-cover.
- Som: tools/score.py (trilha sintetizada por seções), tools/mix.py (voz na frente, música com ducking, ~380 efeitos CC0 de free-sfx-download, −14 LUFS).
- Render: tools/export.mjs (4 workers, ~10 min), capa tools/cover.mjs.
