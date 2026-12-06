# Sobrenomes 3 — estado

- Voz: Will (ElevenLabs), roteiro v5 → voice/voice.wav (101,4 s, recortada, tempo 1.06).
- Cenas: src/scenes-3.js (19 beats, cenários novos, várias ações por beat); transições novas: src/trans-3.js; música nova (tropical 124 BPM): src/score.js.
- Pipeline: build → node tools/dump_cuts.mjs → export (--no-captions) → python3 tools/sfx.py (o export sobrescreve stem-sfx.wav) → python3 tools/mix_dynamic.py → mux renders/final.mp4.
- Capa: node tools/cover.mjs → renders/entrega/capa-vertical.png (+ jpg). Descrição: descricao.md.
