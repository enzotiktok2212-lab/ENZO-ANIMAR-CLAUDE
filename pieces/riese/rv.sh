#!/bin/bash
# ./rv.sh dir "1 2 3"|a-b frac : revisión rápida en 4 procesos
cd "$(dirname "$0")"; D=$1; F=${3:-.5}; if [[ "$2" == *-* ]]; then L=$(seq ${2%-*} ${2#*-}); else L=$2; fi; mkdir -p $D; i=0; for n in $L; do A[$((i%4))]+="$n,"; i=$((i+1)); done
P=${4:-s}; for k in 0 1 2 3; do [ -n "${A[$k]}" ] && node mids.mjs "http://pieza/index.html?ss=1&ao=0" $D "${A[$k]%,}" $F $P & done; wait
