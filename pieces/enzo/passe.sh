#!/bin/bash
# ./passe.sh dir "1-20" [".3,.8"] : revisión rápida (un control por plano) + hoja de 7 columnas
cd "$(dirname "$0")"; python3 armar.py; cp src/index.js /tmp/_i.mjs; node --check /tmp/_i.mjs 2>&1 | head -5; rm -rf "$1"; PK=.5 T=${T:-112} ./sicht.sh "$1" "$2" "${3:-.3,.8}" 1 2>&1 | grep "^P\|pageerror\|ERR" | grep -v "sin muss\|OK$" | sort -u | cut -c1-260; python3 hoja.py "$1" 270 7 28 > /dev/null; ls "$1"/hoja*
