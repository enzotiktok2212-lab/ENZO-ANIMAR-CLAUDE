#!/bin/bash
# ./tt.sh salida.jpg "t1 t2…" [columnas] [ancho] [sets] : hoja de src/t (banco de pruebas de lugares y personajes)
cd "$(dirname "$0")"; python3 armar.py test; cp src/index_t.js /tmp/_t.mjs; node --check /tmp/_t.mjs 2>&1 | head -5
SEITE=index_t Q="&test=1&sm=2048${5:+&sets=$5}" TO=${TO:-110} ./alle.sh "$1" "$2" ${3:-6} ${4:-330} 2>&1 | grep -v '^$' | grep -iE 'error|not |undefined' | cut -c1-500 | sort -u | head -6
