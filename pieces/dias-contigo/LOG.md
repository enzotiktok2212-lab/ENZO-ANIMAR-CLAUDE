# LOG · «Días contigo» (20 s, horizontal 16:9)

- Idea elegida por el usuario. Guion en `GUION.md`.
- La voz la graba el usuario en ElevenLabs. Pendiente de recibirla; los tiempos se ajustan a esos audios.
- Estilo rehecho a petición del usuario para seguir la referencia (canal TOI): cabeza-bola blanca, contorno violeta, ojos ovalados, sin nariz, manos blancas; fondos 3D con sol y sombras.
- Hecho: reparto (`src/actores.js`), casa en 3D con three.js (`src/mundo.js`), render (`render.js`). Muestras en `revision/` (se generan con `EXTRA=revision/estilo.js node render.js fotos salida 1`).
- Corregido a petición del usuario: brazos más cortos (muñeca a la cadera) y manos más pequeñas; piernas rectas al estar de pie.
- Pedido del usuario: personajes más detallados y ordenados (sin ser realistas), dedos bien hechos, ambiente realista en movimiento y personajes siempre fluidos en cada escena. Hecho en la casa: manos nuevas, costuras y sombras, piedra con relieve, oclusión, viento, pétalos, mariposas y sombras reales de los personajes.
- Prueba de 5 s: `N=150 EXTRA=revision/estilo.js node render.js video salida.mp4` (~1 min 45 s; un navegador por trabajador).
- Pendiente de aprobación del estilo y de los audios.
- Duración nueva pedida por el usuario: 20 s, con giro final (se va el niño, no la mamá).
- Cambio del usuario: formato YouTube 16:9, centrado, cortes cada 1,5–2 s, zooms y cámara siempre en movimiento (plan en `GUION.md`). La casa y las pruebas aún están en vertical.
- Falta: calle, parque y jardín en 3D, planos (`src/planos.js`), música, efectos y montaje.
- `src/voz.py` (Piper) queda solo como voz provisional.
