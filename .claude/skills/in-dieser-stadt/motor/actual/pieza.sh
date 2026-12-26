# Datos de la pieza para los guiones .sh (se carga con «. ./pieza.sh»): salen de pieza.json. PIEZA = nombre, DUR = segundos, T = fotogramas (30 por segundo).
eval "$(python3 -c "import json,math; p=json.load(open('pieza.json')); print(f\"PIEZA={p['nombre']} DUR={p['dur']} T={math.ceil(p['dur']*30)}\")")"
