# Nascer em Áries — estado (para retomar)

Vídeo PT-BR «Ser de Áries não é tão ruim assim», série de signos (molde dos «Nascer em <mês>», estilo chibi).
Roteiro: `episodios/signos/aries/`. Herói novo: Rafa (moletom vermelho). Props novos em `src/props-aries.js`.

## Feito
- Voz: `voice/narracao-original.m4a` (não versionada) → `voice/voice.wav` (76,5 s, pausas cortadas + 7 % mais rápida),
  palavras com sherpa-onnx parakeet v3 (baixado do GitHub; Hugging Face está bloqueado) → `voice/words.json`, `src/words.js`.
- Cenas (`src/scenes.js`, `src/timeline.js`), `tools/check.mjs --stills` revisado.
- Efeitos reais (`tools/sfx.py`), capa vertical e quadrada, `descricao.md`.

## Falta
- Render (`export.mjs`), mixagem (`tools/mix_dynamic.py`) e entrega.
