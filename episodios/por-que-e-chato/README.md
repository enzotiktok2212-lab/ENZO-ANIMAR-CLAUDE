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
- `nascer-em-janeiro/` — "Nascer em janeiro não é tão ruim." Vídeo: `pieces/nascer-em-janeiro/` (61,5 s).
  Referência: vídeo em espanhol (México) "Nacer en enero no es tan malo" (62 s), transcrição em `referencia-es.txt`.
  Tradução fiel, frase por frase, com paráfrases ao longo do texto (o gancho fica idêntico). Nada adaptado nem trocado.
  Som: todos os efeitos são gravações reais (CC0 + Oculus Audio Pack CC BY 4.0, créditos em `descricao.md`), colocados por
  `tools/sfx.py` nos cortes e nas palavras; `tools/mix_dynamic.py` mantém a voz sempre acima (efeitos e música baixam quando ela fala).
  Gancho: bebê chorando no centro, boca sincronizada com o choro (`CRY_ENV`), zoom rápido no primeiro quadro.
- `nascer-em-marco/` — "Nascer em março não é tão ruim." Vídeo: `pieces/nascer-em-marco/` (62 s).
  Referência: vídeo em espanhol (México) "Nacer en marzo no es tan malo" (61 s), mesma série de janeiro; transcrição em `referencia-es.txt`.
  Tradução fiel frase por frase, como janeiro (gancho idêntico): jacarandás roxos, desfile da primavera, Chichén Itzá no equinócio,
  dia e noite de 12 horas. "Puente" virou "feriadão"; "kínder" virou "prezinho".
- `nascer-em-julho/` — "Nascer em julho não é tão ruim." Vídeo: `pieces/nascer-em-julho/`.
  Referência: vídeo em espanhol (México) "Nacer en julio no es tan malo" (72 s), transcrição em `referencia-es.txt`.
  Parafraseado frase por frase (gancho idêntico) e com valor comercial leve, dentro da história: nota de cinquenta do avô,
  valores concretos em reais (vó: R$ 20 por nota dez; tios: notas de 50; Azul por R$ 200; terço de férias R$ 1.500), Kibon, Caloi, Azul; dado de César trocado (o usuário não gostou) por "quem nasce nas férias junta o primeiro milhão mais cedo" (o usuário quer o milhão no roteiro e no visual). Gancho: "não é tão horrível".
  "Alberca" virou "piscina"; "boleta" virou "boletim"; férias de julho do Brasil no lugar das férias de verão do México.
