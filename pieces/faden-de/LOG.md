# faden-de · «Der rote Faden» (alemán, 50–60 s, stickman)
- Guion v1 escrito (skript.txt, skript_elevenlabs.txt). Espera el visto bueno y la voz del usuario (ElevenLabs).
- Al llegar la voz: `src/voz.py propia toma.mp3` y `src/voz.py mide` → audio/palabras.json (tiempos por palabra).
- Plan visual: ~33 planos de ~1,7 s, un escenario y una acción por plano, sobre el motor de stickman-cine (skia).
- Voz del usuario (Tristan) en audio/voz_original.mp3; recortada a 60,35 s (src/recorta.py) → audio/voz.wav; tiempos en audio/palabras.json.
- Motor v1: src/rig.py, mundo.py, planos.py (41 planos), film.py. Falta revisar, sonido, render y portada.
