#!/bin/bash
# ./t.sh dir "1-12" [".3"] : prueba con src/t/*.js (página index_t.html)
cd "$(dirname "$0")"; python3 armar.py test; sed 's/index\.js/index_t.js/' index.html > index_t.html; node --check src/index_t.js 2>&1 | head -5; rm -rf "$1"; SEITE=index_t NP=${NP:-4} T=${T:-200} ./sicht.sh "$1" "$2" "${3:-.3}" 1 2>&1 | grep "^P\|pageerror\|ERR\|rror\|404" | grep -v "OK$\|sin muss" | sort -u | cut -c1-400; python3 hoja.py "$1" ${W:-480} ${C:-4} 8 > /dev/null; ls "$1"/hoja*
