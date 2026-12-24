#!/bin/bash
# ./rv2.sh ini fin : revisión rápida (12 % y 62 %) de un tramo de planos en 4 procesos → rvh/hNNN.jpg
cd "$(dirname "$0")"; A=(); i=0; for n in $(seq $1 $2); do B[$((i%2))]+="$n,"; i=$((i+1)); done
for k in 0 1; do for f in .12 .62; do D=rv_a; [ $f = .62 ] && D=rv_b; node mids.mjs "http://pieza/index.html?ss=1&ao=0" $D "${B[$k]%,}" $f & done; done; wait; python3 hoja2.py rv_a rv_b rvh $1 $2
