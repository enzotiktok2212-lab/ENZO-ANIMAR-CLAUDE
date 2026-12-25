#!/bin/bash
# ./test.sh dir "1-5" [".25,.75"] [ss] : escenas sueltas de src/t (TEST=leer sin mundo)
cd "$(dirname "$0")"; python3 armar.py test $LEER && SEITE=index_t PK=.5 ./sicht.sh "$1" "$2" "${3:-.5}" "${4:-1}" 2>&1 | grep -v "^ *$\|^ *at \|^ *^" | cut -c1-400
