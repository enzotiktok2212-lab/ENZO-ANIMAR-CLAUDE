#!/bin/bash
# ./sicht.sh dir "1-14" [".12,.6"] [ss] [solo] : 4 procesos a la vez + hoja(s) de 8 capturas
cd "$(dirname "$0")"; D=$1; L=$2; rm -f $D.[0-9].log; F=${3:-.12,.6}; for i in $(seq 0 $((${NP:-4}-1))); do timeout ${T:-280} node sicht.mjs $D "$L" "$F" $i/${NP:-4} ${4:-1} $5 > $D.$i.log 2>&1 & done; wait; cat $D.[0-9].log | sort -t P -k2 -n; [ -z "$5" ] && python3 hoja.py $D
