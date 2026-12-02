#!/bin/bash
# ./rvall.sh dir frac : captura TODOS los planos en 4 procesos (ss=1, sin AO) y hace hojas de 10
D=$1; F=${2:-.5}; mkdir -p $D; N=$(node -e "
const s=require('fs').readFileSync('src/index.js','utf8');console.log((s.match(/^shot\(/gm)||[]).length)")
P=4; S=$(( (N + P - 1) / P ))
for i in $(seq 0 $((P-1))); do a=$((i*S+1)); b=$(( (i+1)*S < N ? (i+1)*S : N )); L=$(seq -s, $a $b); node mids.mjs "http://pieza/index.html?ss=1&ao=0" $D $L $F > $D/log$i.txt 2>&1 & done; wait
python3 sheet.py $D; echo $N
