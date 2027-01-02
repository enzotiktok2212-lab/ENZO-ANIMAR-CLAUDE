#!/bin/bash
# sintaxis + hoja de prueba: ./chk.sh hoja.jpg "t t t" cols ancho
python3 armar.py && cp src/index.js /tmp/idx.mjs && node --check /tmp/idx.mjs 2>&1 | grep -v '^Node' | cut -c1-300 | head -8; [ ${PIPESTATUS[0]} -ne 0 ] && exit 1
for f in src/orte*.js src/bau.js src/elenco.js src/espada.js; do cp $f /tmp/x.mjs; node --check /tmp/x.mjs >/tmp/e.txt 2>&1 || { echo $f; cut -c1-300 /tmp/e.txt | head -6; exit 1; }; done
timeout 115 ./alle.sh "$@" 2>&1 | grep -v "^ *at \|^Node\|^node:\|triggerUnc\|^ *^$" | cut -c1-500 | sort -u | head -12
