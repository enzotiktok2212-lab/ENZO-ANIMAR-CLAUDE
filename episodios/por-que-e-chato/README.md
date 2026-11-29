# Série PT-BR: "Por que é chato…"

Remake em português do formato em inglês "Why it sucks…": a vida de uma pessoa contada por idades,
uma situação chata por idade, um bordão que volta ("Tá brava comigo?"), um dado científico perto do fim
e a virada final na geração seguinte.

Estilo e fluxo: os mesmos de «Por que é chato nascer em setembro» e «nascer em 2010» (estilo chibi, `styles/chibi/`,
peças em `pieces/<nome>/`, construídas com `plugins/animate/skills/animate/tools/build.mjs` e `export.mjs`).
1. Vídeo de referência em inglês → roteiro PT-BR (`roteiro.txt`, uma frase por linha) → aprovação.
2. MP3 do ElevenLabs → silêncios cortados (`tools/trim_silences.py`), tempo de cada palavra por reconhecimento de voz
   (`tools/word_times.py` + `align_words.py`), cenas, render 1080×1920, mix da voz (`tools/mix.sh`), capa e descrição.
3. `tools/check.mjs` confere cada plano: o personagem centrado e acima das legendas.

## Episódios
- `cara-de-brava/` — "Por que é chato ter cara de brava… sem estar brava." Vídeo: `pieces/cara-de-brava/`.
  Referência: vídeo em inglês "Why it sucks to look angry when you're not" (72 s).
  Fontes: Willis & Todorov, Psychological Science, 2006 (julgamento em 0,1 s);
  Said, Sebe & Todorov, Emotion, 2009 (rosto neutro com sobrancelha baixa lido como raiva).
- `nascer-em-agosto/` — "Por que é chato nascer em agosto." Vídeo: `pieces/nascer-em-agosto/` (voz cortada com `tools/trim_silences.py`: pausas de 0,14–0,28 s e 7% mais rápida, mesmo tom).
  Referência: vídeo em inglês "Why it sucks to be born in August" (85 s), transcrição em `referencia-en.txt`.
  Adaptado ao Brasil: no Brasil o corte escolar é 31 de março, então o "caçula da turma" da referência (Inglaterra/EUA)
  virou o "agosto, mês do desgosto"; bordão: "Logo em agosto…". Mantidos da referência: idades, velas apagadas
  antes do pedido, a mãe/vó esperando acordada com uma vela, dado no meio, virada na filha aos 30.
  Fatos: Dia dos Pais no 2º domingo de agosto; Getúlio Vargas (24/8/1954), renúncia de Jânio (25/8/1961),
  morte de JK (22/8/1976); crendices populares "mês do cachorro louco" e "casar em agosto dá azar".
- `nascer-em-janeiro/` — "Por que é chato nascer em janeiro… ou não." (roteiro aguardando aprovação)
  Referência: vídeo em espanhol (México) "Nacer en enero no es tan malo" (62 s), transcrição em `referencia-es.txt`.
  Adaptado ao Brasil: o frio de enero virou o calor e as férias ("tá todo mundo na praia" como bordão); "la cuesta de enero"
  virou IPVA, IPTU e material escolar; rebajas → liquidação de janeiro. No Brasil o corte escolar é 31 de março (quem é de
  janeiro não é o mais velho da sala), então a vantagem de idade foi para o futebol, onde as categorias de base são por ano
  de nascimento. A carteira de motorista aos 18 saiu (com o corte de março não é verdade no Brasil).
  Dado: efeito da idade relativa no futebol — Helsen, Van Winckel & Williams, Journal of Sports Sciences, 2005;
  também observado em categorias de base brasileiras.
