#!/bin/bash
# ./rl.sh <dir> <frac> "1 5 9 …" : revisión de una lista de planos en 4 procesos + hojas de 10
cd "$(dirname "$0")"; rm -rf "$1"; i=0; for n in $3; do A[$((i%4))]+="$n,"; i=$((i+1)); done; for k in 0 1 2 3; do [ -n "${A[$k]}" ] && node mids.mjs "http://pieza/index.html?ss=1&ao=0" $1 "${A[$k]%,}" $2 2>&1 | grep -v shots & done; wait; python3 sheet.py $1
