# faden-de · «Der rote Faden» (alemán, 60,35 s, stickman) — ENTREGADO
- Voz del usuario (Tristan): audio/voz_original.mp3 → src/recorta.py → audio/voz.wav; tiempos: src/voz.py mide.
- 41 planos (src/planos.py), rig con ropa (src/rig.py), decorados (src/mundo.py), subtítulos y cámara (src/film.py), sonido sintetizado (src/sonido.py).
- Render: `src/sonido.py` y `./render.sh <python con skia-python, numpy, scipy>` → salida/faden-de.mp4 (1080x1920, 60 fps). Necesita libegl1.
- Copia a 30 fps en faden-de_1080p30.mp4; portada.png (src/portada.py); beschreibung.txt.
- Ella cuelga en el armario de dos cintas por los hombros: no volver a una línea sobre la cabeza (parecía una soga).
