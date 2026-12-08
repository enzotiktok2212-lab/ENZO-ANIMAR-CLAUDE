# Nomes 1 — estado e plano (retomar daqui)

Roteiro: `episodios/nomes/ROTEIRO.md` (v5, 11 nomes: Maria, José, João, Francisco/João, Carlos, Paulo, Bruno, Eduardo,
Mateus, Cláudio, Tiago). Nomes guardados para outros episódios estão no roteiro.
Voz Will (ElevenLabs): `voice/voice.wav` (106,1 s, pausas cortadas, tempo 1.05), palavras `voice/words.json` → `src/words.js`.

FEITO:
- Câmera que VIAJA pela cena: `src/n1-cam.js` — camadas de profundidade `pl(k, fn)` + movimento por cena
  (trackR/L, orbitR/L, craneDown/Up, dollyIn/Out, pushThru) em SCENE_CAM[sc].mv; punch-in rápido no início.
- 39 cenas, todas diferentes (nenhuma se repete): `src/n1-scenes-a.js` … `n1-scenes-d.js`; elenco `src/n1-cast.js` (C1).
- `src/timeline.js`: 1 plano por beat (39), transições suaves `src/n1-trans.js` (glide, glideR, dissolve, zoomThru,
  rise, glow, tiltSwap, iris), sem repetir as últimas 4.
- `src/score.js`: marcha alegre pizzicato + glockenspiel + tuba, 120 BPM em Lá; «tiptoe» em «o próximo…», rufo de
  estalos + riser na pergunta, final em Lá maior.
- `tools/sfx.py`: sons de ação discretos (mordida, trovão, tropeço + ovos, moedas, urso, buzina de erro, corações…) e
  whooshes macios nos cortes (≥1,2 s entre eles).
- Capa `src/cover.js` (Maria mordendo o limão, mercado desfocado, «O QUE O SEU / NOME / QUERIA DIZER?», etiqueta
  «MARIA = AMARGA») → `node tools/cover.mjs`. `descricao.md`.
ESTADO 2026-12-08: exportado, mixado e ENTREGUE (renders/entrega/nomes-1.mp4 + capa-vertical.png). Próximo: ajustes pedidos.
- Revisão: `./tools/review.sh <de> <até> <n>` → review/sheet_N.jpg.

## Pipeline
node plugins/animate/skills/animate/tools/build.mjs pieces/nomes-1 → (na pasta) node tools/dump_cuts.mjs →
node plugins/animate/skills/animate/tools/export.mjs pieces/nomes-1 --workers 4 --no-captions →
SFX_LIB=<clone de github.com/mydevspace2/free-sfx-download>/sounds python3 tools/sfx.py (depois do export) →
python3 tools/mix_dynamic.py → mux vídeo + renders/mix.wav → renders/entrega/nomes-1.mp4 (x264 crf 19).
