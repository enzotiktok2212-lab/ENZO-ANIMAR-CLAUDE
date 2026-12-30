# hunger — LOG

- [x] Análisis [x] Guion v2 [x] Aprobación y voz [x] Mundo y reparto [x] Planos [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render [x] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. Dos giros de verdad (el séptimo nombre es mamá; ella pasa hambre desde antes de que él naciera), pagados con pistas vistas antes: ring, puerta violeta, nevera, plato.
2. El hambre es un personaje: una boca con dientes en la barriga que habla con la voz (`maul`), en Piet, en la heroína y en mamá.
3. Los poderes tienen sabor y objeto: caramelo eléctrico, chicle partido en dos; la mitad guardada cierra la historia.
4. 174 planos, media 1,04 s y ninguno de más de 2 s (en `pflicht`, menos y más largos).
5. Decorados de escala: ciudad a los pies de la fortaleza que se apaga y se enciende por barrios, salón cuyo techo sale volando, montaña rusa parada boca abajo.
6. Polvo que las lágrimas borran de verdad sobre la placa hasta leer el nombre.
7. Copas y sillas ocultables (`SA.KE`, `SA.SES`, `KU.S2`) para que nada tape las caras en los planos clave.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 29-12-2026: el usuario manda la referencia (poderes; el niño que come). Guion v1; se edita en `gen.py`. Espera aprobación y voz.
- 29-12-2026, sobre la v1: buscar las partes aburridas, que cause sentimiento, y «un plot twist duro a mitad del guion y otro al final». v2: fuera la frase larga del plato y el epílogo de explicaciones; Mila ve dientes; «Aber ich bin doch hier»; deseo de la vela y media golosina guardada (se pagan al final). Giro 1: el séptimo nombre es el de mamá. Giro 2: no come desde el día antes de que él naciera, porque su hambre lo huele a él. Espera aprobación y voz.

- 30-12-2026, tras la entrega: «¿te apoyaste del gancho como es la primera escena del original?» (no: abría con un bebé) y «la música de fondo cámbiala por la de MONTAGEM SETHRON». Rehecho: P1 Piet a oscuras con ojos encendidos y rayos (plano bajo), P2 su cara y la mano con el 6, P3 el bebé con el coche; `musica.py` monta la canción.

## Estado (30-12-2026, 00:27 UTC)
- Render v2 repartido (3 sesiones + local) casi completo; retoques con `nach.sh` + `ersetzen.py`: 567–591, 1709–1749, 3859–3899, 4863–4894, 5012–5032, 5196–5239.
- Luego: `kontrolle.py`, `fallos.py`, `saltos.py`, `band.py`, `finish.sh`, entrega con las dos portadas (`renders/portada-1.png`, `-2.png`) y el texto de `tiktok.md`.
- Entregado: MP4 (CRF 23, 224 MB; copia CRF 20 de 341 MB en `renders/`), portadas y texto. Música de la primera entrega: TEMPOREX – Numbers.
- 30-12-2026, segunda entrega: gancho nuevo (fotogramas 0–107) y MONTAGEM SETHRON a −23 LUFS con silencios en «ich bin doch hier», «ganz still in mir» y «Äh … Bio … Björn».
