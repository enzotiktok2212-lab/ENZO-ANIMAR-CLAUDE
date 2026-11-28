# koenigin — registro para retomar
Rama `claude/gracious-faraday-lxqy46`. Skill `.claude/skills/in-dieser-stadt/SKILL.md` (§0b, §11). Contenedor nuevo: `cd /home/user/ENZO-ANIMAR-CLAUDE && ./preparar.sh && cd pieces/koenigin && ln -sfn ../schutzengel/node_modules node_modules`.
- Referencia: Download_56 (inglés, «In this town women rule the world», 111 s, 97 cortes ≈ 1,13 s/plano). Análisis en `analisis.md`.
- Guion `skript*.txt`. Voz `audio/voz-original.mp3` → `prep_audio.py … .055` → `audio/voz-sin-silencios.wav` (119,7 s), `audio/words.json`. DUR ≈ 120.4.
- Plantilla copiada de `wolke` (motor namen/ebbe/schutzengel). Usuario pide: todo nítido (DOF suave/apagado, bloom bajo), gancho con 4 escenas en 5 s, escena 1 = «In dieser Stadt» con acción clara, todo centrado, efectos para todo.
- Mundo: `src/kgwelt.js` (Kronstadt+palacio, sala del trono con escalera secreta, subterráneo, atrezo). Reparto: `src/kgvolk.js`.
- Planos: `src/p/a.js` (0–30 s, hechos y revisados), `b.js` (30–59 s, hechos y revisados), `c.js` (59–89 s), `d.js` (89–120 s). `python3 armar.py`; revisión de un tramo: `./rvr.sh 1 27` → `rv/all.jpg`; errores: `node st.mjs <t...>`.
