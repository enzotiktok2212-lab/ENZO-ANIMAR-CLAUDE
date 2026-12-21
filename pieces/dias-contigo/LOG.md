# LOG · «Días contigo» (10 s, vertical)

- Idea elegida por el usuario. Guion en `GUION.md`.
- La voz la graba el usuario en ElevenLabs. Pendiente de recibirla; los tiempos se ajustan a esos audios.
- Estilo rehecho a petición del usuario para seguir la referencia (canal TOI): cabeza-bola blanca, contorno violeta, ojos ovalados, sin nariz, manos blancas; fondos 3D con sol y sombras.
- Hecho: reparto (`src/actores.js`), casa en 3D con three.js (`src/mundo.js`), render (`render.js`). Muestras en `revision/` (se generan con `EXTRA=revision/estilo.js node render.js fotos salida 1`).
- Corregido a petición del usuario: brazos más cortos (muñeca a la cadera) y manos más pequeñas; piernas rectas al estar de pie.
- Pendiente de aprobación del estilo y de los audios.
- Falta: calle, parque y jardín en 3D, planos (`src/planos.js`), música, efectos y montaje.
- `src/voz.py` (Piper) queda solo como voz provisional.
