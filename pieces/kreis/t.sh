#!/bin/bash
# ./t.sh dir "1-5" [fracs] [ss] : escenas de src/t, salida corta
cd "$(dirname "$0")"; python3 armar.py test; SEITE=index_t PK=${PK:-.5} ./sicht.sh "$1" "$2" "${3:-.5}" "${4:-1}" 2>&1 | grep -v "sin muss)$\|^ *\^\|^ *at \|^$\|node:int\|triggerUn\|log: \|^}\|Node.js\|page.wait" | sort -u | cut -c1-600
