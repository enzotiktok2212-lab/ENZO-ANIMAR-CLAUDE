# hochzeit — LOG
- 26-12-2026: referencia analizada; guion v1 DE / ES / ElevenLabs. Base prevista: motor de `wachstag`.
- [x] Análisis [x] Guion v1 [ ] Aprobación y voz [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render

## Producción (26-12-2026)
- Voz del usuario recortada: 92,37 s, 377 palabras, ninguna frase falta. Guion aprobado. 91 planos (media ≈1 s), 347 efectos (hueco máximo 0,77 s), 13 campanitas, pista de tensión en `drama.py`.
- Peticiones del usuario: motor de `haare`/`schach` mejorado, 90 fps, más detalle en trajes, pelo, caras y gestos, cuerpo con más acción (nada robótico), todo nítido y sin difuminados.
- **Mejoras frente a `haare`/`schach`** (comparadas con 3 fotogramas de `haare` antes del render): 1) cara nueva por parámetros continuos (ojos, cejas, párpados, boca que habla); 2) baile orgánico: la cadera manda y cada parte llega con su retraso, un mismo paso para Henrik, Marla y Piet; 3) capilla con sol real, vidrieras, velas y pétalos; 4) invitados que reaccionan uno a uno; 5) 90 fps nativos (8316 fotogramas); 6) tarta que tiembla y se agrieta al compás; 7) viñedos, pueblo, cerezos y nubes detalladas; 8) transiciones nuevas (pétalos, velo, glaseado, puertas, corazón); 9) trajes con solapas, chaleco, botones, gemelos, corona de flores y encaje; 10) sin desenfoques de ningún tipo.
- Revisiones: hojas al 14 %, 50 % y 85 % de cada plano, tiras de movimiento de los 91 planos, `encuadre.mjs` (tapado/cortado/subtítulo), `ordenq.mjs` (cada plano sale igual en cualquier orden).
- Truco nuevo: `KLIP`/`klipp` recorta solo bancos, faroles y ramos que se meten entre la cámara y la escena; el suelo no se toca.
- Mezcla −13,6 LUFS, pico −1,9 dB (`./ton.sh`).
- Render repartido a 90 fps: `./hijo.sh N A B` en sesiones hijas → ramas `claude/hochzeit-render-N`; `./recoger.sh` las junta; `./finish.sh` monta. Tramos: N=1..8 → [924·(N−1), 924·N); aquí [7392, 8316).

## Revisión con los fotogramas definitivos (26-12-2026)
Fallos vistos en las hojas de `kontrolle.py` y corregidos con `korr.sh` (2476 fotogramas repartidos entre las 8 sesiones; plan en `renders/korr-plan.json`):
- **Sombra fantasma de bancos recortados:** la pasada de AO dibuja todo con un solo material y no conoce el recorte. Ahora `klipp()` pone el recorte también en esa pasada. `geist.mjs k/n` dice en qué fotogramas hay algo recortado delante (1 min con 4 procesos): pasarlo ANTES de renderizar.
- **Reloj manchado:** un plano transparente no entra en la AO y se le marca la sombra de lo de detrás. Superficies opacas = `transparent: false` (círculo con su geometría, no un PNG).
- **Rayas de luz en la entrada de Marla:** el sol se colaba por las rendijas del techo → tapa invisible desde dentro con `kirche({ dicht: 1 })`.
- Falda que atravesaba el banco (P56) y farol cortado por la mitad (P59).
- **Para el próximo:** renderizar 3 fotogramas por plano CON AO a tamaño completo antes de repartir el render; las hojas rápidas sin AO no enseñan estos fallos.
- 26-12-2026 05:35 UTC: **HECHO**. `renders/hochzeit.mp4` (92,4 s, 8316 fotogramas, 90 fps, 189 MB, −13,6 LUFS, pico −2,0 dB) entregado con 2 portadas y `tiktok.md`. 91 planos vistos con los fotogramas definitivos; uniones sin salto. Las 8 sesiones de render están archivadas.
- `ersetzen.py` tarda ~20 s por corrección: con muchas, lanzarlo en segundo plano (si se corta a mitad, el original está en `renders/partes-antes`).
