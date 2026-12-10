# Nomes 4 — estado e plano (retomar daqui)

Roteiro: `episodios/nomes-4/ROTEIRO.md` (v7: os nomes masculinos mais usados do Brasil, na ordem do Censo, molde do
Silva, fecho «E qual é o teu nome?»): José (gancho, vendido), João (Batista: gafanhoto com mel), Antônio (ninguém
sabe; Santo Antônio de cabeça pra baixo), Francisco (o Papa era argentino), Carlos + Paulo (homenzinho), Pedro (Dom
Pedro, dor de barriga), Daniel (leões em jejum), Marcelo (deus da guerra de bolso), Raimundo (Drummond), Guilherme
(não coube no caixão), «E os fortes?» (-ardo), fecho que volta ao José (5 milhões… vendidos).
Voz Will (ElevenLabs, enviada pelo usuário): `voice/narracao-original.mp3` → `voice/voice.wav` (71,8 s, pausas
cortadas, tempo 1.05). Palavras: parakeet v3 (sherpa-onnx, modelo do GitHub) → `voice/words.json` → `src/words.js`.

Motor e estilo = Nomes 3 (copiado). Novo: `src/n4-props.js` (elenco N4 e objetos: poço, mel, gafanhoto, Santo
Antônio, copo, baguete, Torre Eiffel, bandeiras AR/FR, martelo de juiz, leão, urso, caixão, elmo, Marte, etiqueta
VENDIDO), `src/n4-scenes-a.js` (José → Carlos/Paulo), `src/n4-scenes-b.js` (Pedro → fecho). Batidas em
`src/timeline.js`, golpes em `src/n3-energy.js`, sons em `tools/sfx.py`, música `src/score.js` (= a do Silva).

## Pipeline
node plugins/animate/skills/animate/tools/build.mjs pieces/nomes-4 → (na pasta) node tools/dump_cuts.mjs →
node plugins/animate/skills/animate/tools/export.mjs pieces/nomes-4 --workers 4 --no-captions →
python3 tools/sfx.py → python3 tools/mix_dynamic.py (2 -10 4) → mux vídeo + renders/mix.wav → renders/entrega/nomes-4.mp4.
Capa: node tools/cover.mjs.
