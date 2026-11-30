# LOG — serie «Por que é chato…» (PT-BR, estilo @born.likethis)

Rama de trabajo actual: `claude/tender-turing-riabxv` (incluye todo lo de `claude/wizardly-brahmagupta-7pzqz6`, `claude/great-pasteur-b4x6ql` y `claude/happy-johnson-c48ake`). Guiones de cara-de-brava, agosto y janeiro: `episodios/por-que-e-chato/`.

| Pieza | Estado | Dónde |
|---|---|---|
| nascer-em-setembro | ✅ terminado (vídeo, portada, descripción) | `pieces/nascer-em-setembro/` |
| nascer-em-2010 | ✅ terminado (vídeo móvil, portada, descripción) | `pieces/nascer-em-2010/` |
| cara-de-brava | ✅ terminado (98 s); el MP4 no está en el repo (se vuelve a renderizar desde la pieza) | `pieces/cara-de-brava/` |
| nascer-em-agosto | ✅ terminado (112 s, portada, descripción); MP4 no está en el repo | `pieces/nascer-em-agosto/` |
| nascer-em-janeiro | ✅ terminado (61,5 s, portada, descripción); MP4 no está en el repo | `pieces/nascer-em-janeiro/` |
| nascer-em-marco | ✅ terminado (62 s, `nascer-em-marco.mp4`, portada `capa.png`, `descricao.md`) | `pieces/nascer-em-marco/` |
| cilios-grandes | ✍️ guion listo — **falta el MP3 de la voz** (Will Brasil) | `docs/guiones/cilios-grandes.md` |

## 2026-11-30
- Guion «Por que é chato ter cílios grandes» (n.º 1 más viral de la referencia), ~255 palabras, ~75 s, sin CTA final. Siguiente paso: el usuario genera la voz en ElevenLabs con el bloque «Texto para o ElevenLabs» y sube el MP3 a `pieces/cilios-grandes/voice/narracao.mp3`; luego tiempos por palabra, planos (kit chibi, corte ~1,4 s), música, mezcla, portada y descripción.
- Unida la rama `claude/happy-johnson-c48ake` (cara-de-brava, nascer-em-agosto, nascer-em-janeiro).
- Referencia nueva subida por el usuario: «Nacer en marzo no es tan malo» (61 s). Transcrita y traducida al PT-BR (roteiro.txt + roteiro-elevenlabs.txt), mismo método que enero.
- nascer-em-marco montado con la voz del usuario (ElevenLabs «Will», 70 s → 60,6 s tras cortar pausas y +7 % de velocidad, igual que enero): 31 escenas, 60 cortes, protagonista Lu (sudadera lila), jacarandás, desfile de primavera con disfraz de flor, feriadão en la hamaca, fiesta en el jardín, Chichén Itzá con la serpiente de sombra, reloj día/noche, balanza 12 h/12 h, sol con gafas, cumpleaños 25 y pregunta final. Efectos reales (sfx/), mezcla dinámica a −14 LUFS. Vídeo: `pieces/nascer-em-marco/nascer-em-marco.mp4`.
- Para rehacer el render: `node plugins/animate/skills/animate/tools/build.mjs pieces/nascer-em-marco` → `export.mjs pieces/nascer-em-marco --workers 4 --no-captions` → en la pieza: `node tools/dump_cuts.mjs && python3 tools/sfx.py && python3 tools/mix_dynamic.py` → ffmpeg frames + renders/mix.wav (el ASR de sherpa-onnx va en voice/asr/, no se sube).
- 2026-11-30 (corrección del usuario): la 1.ª escena vuelve a ser el **bebé llorando** con la boca sincronizada al llanto (sin música debajo), como en enero; **portada nueva** sin fondo de rayos: avenida de jacarandás en perspectiva al atardecer, tarjeta blanca de título y cinta amarilla.
