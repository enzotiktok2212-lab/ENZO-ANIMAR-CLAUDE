#!/bin/bash
# ./vista.sh dir "1-14" [fracs] : construye y captura en segundo plano; deja hoja(s) y avisos
cd "$(dirname "$0")"; python3 armar.py; node --check src/index.js 2>&1 | head -5; rm -rf "$1"; T=${T:-420} ./sicht.sh "$1" "$2" "${3:-.2,.8}" 1 2>&1 | grep "^P\|pageerror\|ERR\|rror" | grep -v "OK$\|sin muss" | sort -u | cut -c1-260; python3 hoja.py "$1" 270 7 28 >/dev/null; ls "$1"/hoja*
