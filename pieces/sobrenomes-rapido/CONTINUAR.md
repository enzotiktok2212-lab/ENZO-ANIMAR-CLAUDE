# Sobrenomes (curto) — estado

Remake PT-BR da referência @mud.and.crowns (21,5 s, um sobrenome por frase) com os sobrenomes mais comuns do Brasil,
mesmo padrão repetido até ~66 s, polêmica em cada um (roteiro v8: `episodios/sobrenomes-rapido/ROTEIRO.md`).
Gancho: Ferreira dentro da tina de xixi esfriando o ferro quente, vizinha vira o penico («ECA!», «XIXI!»), zoom rápido inicial.

## Feito
- Voz Will v8 → `voice/voice.wav` (65,2 s, pausas recortadas, tempo 1.03), palavras em `src/words.js`.
- 18 cenas novas em `src/scenes-rapido.js` (selo «NOME #n» em `render.js` drawTag), 65 planos.
- 173 efeitos reais (`tools/sfx.py`, sons em `sfx/`), música alegre (`src/score.js`), mistura `tools/mix_dynamic.py`.
- Entrega: `sobrenomes-origem-polemica.mp4`, `capa-vertical.jpg`, `capa-quadrada.jpg`, `descricao.md`.

## Reconstruir (da raiz)
node plugins/animate/skills/animate/tools/build.mjs pieces/sobrenomes-rapido
node plugins/animate/skills/animate/tools/export.mjs pieces/sobrenomes-rapido --no-captions --workers 6
em pieces/sobrenomes-rapido: node tools/dump_cuts.mjs; python3 tools/sfx.py; python3 tools/mix_dynamic.py;
ffmpeg -i renders/final.mp4 -i renders/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k renders/master.mp4; capa: node tools/cover.mjs
(whisper: faster-whisper "small", baixado com HF_HUB_DISABLE_XET=1)
