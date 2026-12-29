#!/bin/bash
# Tiras de movimiento: ./beweg.sh carpeta A B [fotogramas por plano=8] [procesos=2] → carpeta/hojaNN.jpg (una fila por plano, el tiempo corre hacia la derecha)
[ $# -ge 3 ] || { echo "uso: ./beweg.sh carpeta A B [fotogramas] [procesos]"; exit 1; }
cd "$(dirname "$0")"; mkdir -p "$1"; P=${5:-2}; T0=$(date +%s); for ((k = 0; k < P; k++)); do node bewegung.mjs "$1" $2 $3 $k/$P ${4:-8} & done; wait
python3 - "$1" $2 $3 ${4:-8} $T0 <<'PY'
import sys, os
from PIL import Image
d, a, b, n, t0 = sys.argv[1], *map(int, sys.argv[2:]); F = [f'{d}/m{i:03d}.jpg' for i in range(a, b + 1)]; F = [f for f in F if os.path.exists(f) and os.path.getmtime(f) >= t0]   # solo las de ahora
for p in range(0, len(F), 6):
    G = F[p:p + 6]; im = Image.new('RGB', (180 * n, 320 * len(G)))
    for i, f in enumerate(G): im.paste(Image.open(f), (0, i * 320))
    im.save(f'{d}/hoja{p // 6 + 1:02d}.jpg', quality=84); print(f'{d}/hoja{p // 6 + 1:02d}.jpg')
if len(F) < b - a + 1: print('OJO: faltan', b - a + 1 - len(F), 'planos; repite con menos procesos')
PY
