#!/bin/bash
# ./ver.sh "1-25" frac salida.jpg : renderiza planos en 4 procesos y monta una hoja (8 por fila)
cd "$(dirname "$0")"; python3 armar.py; D=rv_t$$; ./rv.sh $D "$1" ${2:-.6} 2>&1 | grep -v '^shots' | cut -c1-300 | head -${N:-12}; python3 hojas.py $D "$3" 1 999; rm -rf $D
