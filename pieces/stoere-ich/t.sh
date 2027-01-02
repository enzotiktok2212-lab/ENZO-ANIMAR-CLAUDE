#!/bin/bash
# ./t.sh salida.jpg t1,t2,… columnas ancho : monta y saca una hoja rápida
cd "$(dirname "$0")"; python3 armar.py; node --check src/index.js 2>&1 | head -5; timeout 290 node zeig.mjs $1 $2 ${3:-4} "${Q:-}" ${4:-420} 2>&1 | grep -v "^listo\|THREE.WebGL" | tail -12
