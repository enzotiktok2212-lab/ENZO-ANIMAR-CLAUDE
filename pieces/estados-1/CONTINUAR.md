# Estados 1 — estado e plano (retomar daqui)

Formato novo depois de Sobrenomes / Nomes / Times: «O que o seu estado diz sobre você» — nada de significado do nome:
cada estado = «Se você nasceu em / é de X… você é [RÓTULO]» + uma prova que a pessoa reconhece (pedido do usuário:
dizer QUEM a pessoa é, gerar emoção, comentário «sou eu» / «mentira»). Roteiro v6 em `episodios/estados-1/ROTEIRO.md`.
Voz Will (ElevenLabs, enviada pelo usuário): `voice/narracao-original.m4a` (106,2 s) → pausas cortadas + tempo 1.05 →
`voice/voice.wav` (91,99 s). Palavras: parakeet v3 (sherpa-onnx, modelo do GitHub em voice/asr/) → `voice/words.json`
→ `src/words.js`.

Motor = Times 1 (copiado), sem escudos. Novo: `src/e1-props.js` (elenco: um personagem por estado; objetos: laptop,
chuveiro, nariz de Pinóquio, meia com dinheiro, guarda-roupa, açaí, granola, máscara, saco, roteador e Wi-Fi, casa
enxaimel, bandeira da UE e do RS, sombrinha de frevo, megafone, fogueira, cuia, viola, fones, lágrimas, nariz de
palhaço, espelho, pino do mapa), `src/e1-scenes.js` (28 ações, 61 planos), selo «ESTADO #n» em `src/n2-engine.js`.

## Ritmo (pedido do usuário: mudança a cada ~1,5 s)
`src/timeline.js` BEAT_WORDS: cada frase tem cortes explícitos nas palavras (`at`), planos de ~1,0–2,2 s; cada plano
mostra outra coisa (`p.setup` escolhe o desenho), não só outro enquadramento.

## Pipeline
node plugins/animate/skills/animate/tools/build.mjs pieces/estados-1 → (na pasta) node tools/dump_cuts.mjs →
node plugins/animate/skills/animate/tools/export.mjs pieces/estados-1 --workers 4 --no-captions --no-mux →
python3 tools/sfx.py → python3 tools/mix_dynamic.py 2 -10 4 → mux frames + renders/mix.wav → renders/entrega/estados-1.mp4.
Capa: `src/cover.js` precisa de `src/t1-font.js` (Anton) no build — renderizada numa cópia (`pieces/_tcover`, ignorada
pelo git) → `capa-vertical.jpg`. Revisão: node tools/stills.mjs 1 99 1 (review/st).
