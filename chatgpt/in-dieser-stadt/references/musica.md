# Música de fondo

Van dentro **todas las canciones usadas en los vídeos «In dieser Stadt»** (y su versión brasileña). En los proyectos había 30 archivos, pero son solo estas canciones repetidas, recortadas o en bucle. Están en `recursos/musica/`.

| Archivo | Qué es | Dura | Dónde se usó | Va bien con |
|---|---|---|---|---|
| `canal.ogg` | la canción del canal, **la de por defecto** | 4:13 | más de 40 vídeos: `kreis`, `statist`, `blume`, `stern`, `kerzen`, `haare`, `herzschlag`… | todo; misterio con humor |
| `numbers.ogg` | TEMPOREX – Numbers, a velocidad original | 3:05 | `kette`, `hase`, `fenster`, `platz`, `zwillinge` | infancia, ternura, comedia triste |
| `numbers-rapida.ogg` | la misma canción en la versión corta de los primeros vídeos | 2:15 | más de 60 vídeos de noviembre y diciembre: `meins`, `adrian`, `mauern`, `dampf`, `kevin`… | ritmo alto, humor |
| `sethron.ogg` | MONTAGEM SETHRON | 2:21 | `schach`, `gertrud`, `pfeile`, `domaene`, `riese` | duelo, tensión, acción |
| `achou.ogg` | la que mandó el usuario para `achou` | 2:01 | `achou` | drama familiar |

Son canciones de otros artistas que eligió el usuario. No digas que son libres de derechos: en TikTok, los avisos de copyright los gestiona él.

## Elegir y poner
```bash
./musica.sh canal              # en la pieza: la convierte y la deja en audio/musica-fondo.mp3
./musica.sh sethron 20         # empieza en el segundo 20 de la canción
./musica.sh lista
```
Di siempre qué canción vas a usar antes de mezclar. Si el usuario manda otra, ponla en `audio/musica-fondo.mp3`.

## Volumen
- Normal: **−24 LUFS**, con la voz a −16. Se aparta sola mientras habla la voz.
- Si pide «con buen volumen»: −20 LUFS (quinto argumento de `mezclar.sh`), con un hueco de −5 dB en 1100 y 2600 Hz.
- Si el vídeo dura más que la canción, `musica.sh` la repite con un cruce de 2 s.
- **La bajada de la canción en el giro**: busca su momento más fuerte y haz que caiga en la revelación (segundo argumento). Medio segundo de casi silencio antes del giro vale más que otro golpe.
