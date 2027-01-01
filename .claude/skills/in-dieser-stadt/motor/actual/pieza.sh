# Datos de la pieza para los guiones .sh (se carga con «. ./pieza.sh»): salen de pieza.json. PIEZA = nombre, DUR = segundos, T = fotogramas (fps por segundo, 60 aquí).
eval "$(python3 -c "import json,math; p=json.load(open('pieza.json')); print(f\"PIEZA={p['nombre']} DUR={p['dur']} FPS={p.get('fps',30)} T={math.ceil(p['dur']*p.get('fps',30))}\")")"
