# Nomes 3 — estado e plano (retomar daqui)

Roteiro: `episodios/nomes-3/ROTEIRO.md` (v5, ritmo do Silva, sem anúncios nem «fica até o final»): Maria (gancho,
rebelde), Juliana, Luís/Clóvis, Lucas, Felipe, Patrícia, Camila, Jorge, Bárbara, Vanessa, Beatriz, «E os grandes?»
(-el = Deus), Miguel, fecho que volta à Maria (12 milhões… rebeldes) + «E o seu? Comenta aqui.»
Voz Will (ElevenLabs, enviada pelo usuário): `voice/narracao-original.mp3` → `voice/voice.wav` (74,9 s, pausas
cortadas, tempo 1.05). Palavras: parakeet v3 (sherpa-onnx; o huggingface está bloqueado, o modelo vem do GitHub)
→ `voice/words.json` → `src/words.js`.

PEDIDOS DO USUÁRIO PRA ESTE: dinamismo (personagens se mexendo na palavra, cenas que não são lentas), SEM abuso de
transições, efeitos realistas + risers + dramáticos, todo efeito de transição com som, música = a do Silva.
- `src/timeline.js`: planos de 1,2–2 s cortados nas palavras (o ritmo do Silva). Transição SÓ quando o nome muda
  (13 no vídeo), o resto são cortes secos com outro enquadramento (45 cortes no total).
- Elenco e objetos novos `src/n3-props.js` (N3: Maria no deserto, Moisés, César careca, Clóvis, Luís XVI, Lucas,
  cavalos, navio pirata, Camila, dragão, Bárbara, Swift, Vanessa, Beatriz, Dante, banqueiro, os -el, Miguel).
- Cenas `src/n3-scenes-a.js` (Maria, Juliana, Luís, Lucas), `-b` (Felipe, Patrícia, Camila, Jorge, Bárbara),
  `-c` (Vanessa, Beatriz, -el, Miguel, Ninguém, milhões, rebeldes, pergunta). Placa «MARIA = REBELDE?» desde o quadro 0,
  sem zoom de entrada.
- Música: `src/score.js` = a do Silva (`pieces/sobrenomes`), só as seções mudam (suave em Vanessa→Beatriz, cresce em
  «E os grandes?», final a partir de «rebeldes»).
- SFX `tools/sfx.py`: sons reais (vento, cavalo, ondas, moedas, porta, sino), cômicos nas piadas, risers que terminam
  no golpe (guilhotina, «E os grandes?», «rebeldes») + boom/gongo; toda transição com whoosh; cortes secos sem som.
- Capa `src/cover.js`: três fatias (Maria no deserto, Juliana barbuda, Jorge e o dragão), MARIA = REBELDE /
  JULIANA = BARBUDA / JORGE = LAVRADOR.

## Pipeline
node plugins/animate/skills/animate/tools/build.mjs pieces/nomes-3 → (na pasta) node tools/dump_cuts.mjs →
node plugins/animate/skills/animate/tools/export.mjs pieces/nomes-3 --workers 4 --no-captions →
python3 tools/sfx.py (depois do export) → python3 tools/mix_dynamic.py → mux vídeo + renders/mix.wav →
renders/entrega/nomes-3.mp4 (x264 crf 19). Capa: fonte Titan One instalada, node tools/cover.mjs.
