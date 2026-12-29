#!/bin/bash
# ./schau.sh dir "13-26" [".25,.8"] : sicht + una sola hoja pequeña (320 px, 6 columnas)
cd "$(dirname "$0")"; python3 armar.py; node --check src/index.js 2>&1 | head -5; rm -rf "$1"; timeout ${T:-115} ./sicht.sh "$1" "$2" "${3:-.25,.8}" 1 2>&1 | grep "^P\|pageerror\|ERR" | grep -v "OK$\|sin muss" | sort -u | cut -c1-260; python3 hoja.py "$1" ${W:-320} ${C:-6} ${N:-24} >/dev/null; ls "$1"/hoja*
