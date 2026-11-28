# wolke — registro para retomar
Rama `claude/elegant-tesla-78bsem`. Skill `.claude/skills/in-dieser-stadt/SKILL.md`. Contenedor nuevo: `cd /home/user/ENZO-ANIMAR-CLAUDE && ./preparar.sh && cd pieces/wolke && ln -sfn ../schutzengel/node_modules node_modules`.
- Guion: vape a los 18 (adultos). `skript*.txt`. Voz `audio/voz-original.mp3` → `prep_audio.py … .055` → `audio/voz-sin-silencios.wav` (115,4 s), `audio/words.json`. DUR = 116.1.
- Motor: el de namen (cielo, AO, DOF, ss 1.5) + humo de dampf (vape.js). Ojo: el GTAO pintaba los sprites de humo de negro → se esconden durante el pase AO (main.js).
- Mundo: Rufingen (RATHAUS, escenario del Vape-Tag en z=-26, sin fuente), casa con ventana (FX) con calle, mi cuarto (KX), cuarto de Marlon (MX), cocina (UX), cueva (HX, en a.js), calle (SX; valla de Marlon en z=-40). Reparto: wvolk.js (Flocke, Bruder, Marlon) + Papa/Oma (gvolk), Mama/Genau (nvolk).
- Planos: src/p/a.js (0–39), b.js (39–70), c.js (70–116): 104 planos. `python3 armar.py`; revisión `N=110 ./rv.sh rv .5`.
- Entregado 28-11 14:45: renders/wolke.mp4 (116,1 s, render repartido en 7 sesiones con ?ss=1&ao=0), portadas portada-1/2.png, descripcion.md. Ojo: no pasar `up` a vapePhase (retrasaba la calada; ya corregido en vaper).
- 28-11 15:20: escenas 1 y 2 rehechas (padre mete el vape en la boca, plano más abierto con golpe de zoom; los tres abren el regalo y vapean sin desaparecer). Solo se renderizaron los fotogramas 0–64; el resto sale de las ramas wolke-render-* (`partes-old/`). Portada nueva portada-3.png. `vaper` acepta `rise` (subida del brazo).
