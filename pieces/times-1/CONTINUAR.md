# Times 1 — estado e plano (retomar daqui)

Formato novo depois que a série de nomes cansou (RPM caiu): «O que o nome do seu time queria dizer» — significado +
uma polêmica/zoeira pro torcedor, origem só curta. Roteiro v3 em `episodios/times-1/ROTEIRO.md`.
Voz Will (enviada pelo usuário, sem a última frase): `voice/voice.wav` (78,36 s). Palavras: parakeet → `src/words.js`.

Motor = Nomes 5 (copiado). Novo: `src/t1-props.js` (kits, torcedores, estádio, raposa, galo, papagaio, moinho…),
`src/t1-scenes.js` (29 cenas, 13 capítulos + escudos reais por cima: `drawLogos`), `src/t1-logos.js` (escudos em
base64, gerado de `logos/*.png`), `src/t1-font.js` (Titan One da capa), camisas listradas em `src/s5-body.js`.

## Escudos
Tem: pal, san, fla, bot, gre, int, cru, cfc, flu (Wikimedia Commons, 500 px).
FALTAM: spf (São Paulo), cor (Corinthians), vas (Vasco), cam (Atlético-MG), cea (Ceará) — pedidos ao usuário.
Quando chegarem: pôr em `logos/{spf,cor,vas,cam,cea}.png`, regerar `src/t1-logos.js` (thumbnail 320 px, base64),
build, export só dos frames (`--no-audio`), mux com o `renders/mix.wav` existente.

## Pipeline
node plugins/animate/skills/animate/tools/build.mjs pieces/times-1 →
node plugins/animate/skills/animate/tools/export.mjs pieces/times-1 --workers 4 --no-captions --no-mux →
python3 tools/sfx.py → python3 tools/mix_dynamic.py 2 -10 4 → mux → renders/entrega/times-1.mp4.
Capa: node tools/cover.mjs → renders/entrega/capa-vertical.png → capa-vertical.jpg.

## Entregue
renders/entrega/times-1.mp4 (79 s, −14 LUFS) + capa-vertical.jpg + descricao.md.
