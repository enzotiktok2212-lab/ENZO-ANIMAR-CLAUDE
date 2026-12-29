# Render, control y retoques

## Render por tandas
```bash
python3 armar.py && node pulso.mjs            # tiene que decir APRUEBA
./tanda.sh 240                                # repite el mismo comando hasta COMPLETO (calidad hd, 2 procesos)
./tanda.sh 240 2 rapida                       # borrador para ver el montaje
./tanda.sh 240 2 hd 0 300                     # solo los fotogramas 0–299
./tanda.sh 600 4 final                        # máxima calidad: solo en un ordenador potente
./ton.sh && ./finish.sh                       # sonido y montaje: renders/<pieza>.mp4
```
- `tanda.sh` avisa si has cambiado los planos o la calidad desde la tanda anterior: los fotogramas viejos no valen.
- Calidades y tiempos medidos: [chatgpt.md](chatgpt.md). Cada proceso ocupa hasta ~2,4 GB en calidad final; si el navegador se cierra solo («Target closed»), usa 1.
- `ordenq.mjs` limpio antes de empezar: cada proceso arranca en un fotograma cualquiera, así que ningún plano puede depender del anterior.
- Repartir en varios ordenadores: cada uno hace su tramo `A B` y se juntan las carpetas `renders/frames`.

## Control final
```bash
python3 kontrolle.py renders/k                # 3 fotogramas definitivos por plano: míralos TODOS
python3 fallos.py                             # destellos de color y negros
python3 saltos.py                             # algo cruza y tapa la cámara
python3 band.py renders/band.jpg 1 40         # franja del subtítulo: ¿tapa algo?
```

## Retocar después
```bash
rm renders/frames/f00{420..455}.jpg           # borra solo los fotogramas de ese plano (el segundo × 30)
SEGUIR=1 ./tanda.sh 240                       # los rehace y vuelve a unir
./finish.sh
```
Si se movió un plano o un efecto, repite también `./ton.sh`: la mezcla vieja ya no encaja.

## Antes de entregar
- Duración del MP4 = `pieza.json`. Mezcla ≈ −13,7 LUFS: `ffmpeg -i renders/<p>.mp4 -af ebur128 -f null -`.
- Tú no oyes el audio: pide al usuario que escuche la mezcla.
- Si pesa demasiado para subirlo: `./finish.sh 23`.
- Vuelve a pasar la vista por el MP4 final: `ffmpeg -i renders/<p>.mp4 -vf "fps=4,scale=180:-2,tile=8x8" -frames:v 3 renders/ver%d.jpg`.
