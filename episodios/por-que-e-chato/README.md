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
- `nascer-em-agosto/` — "Por que é chato nascer em agosto." Vídeo: `pieces/nascer-em-agosto/` (quando chegar o MP3).
  Referência: vídeo em inglês "Why it sucks to be born in August" (85 s), transcrição em `referencia-en.txt`.
  Fiel à referência (Inglaterra e EUA). Fontes a conferir: CDC/NCHS (agosto, mês com mais nascimentos nos EUA);
  DfE, admissão de nascidos no verão (≈95% dos pedidos de adiar o início aceitos, 2025);
  IFS, Crawford, Dearden & Greaves 2013 (diferenças somem na vida adulta).
