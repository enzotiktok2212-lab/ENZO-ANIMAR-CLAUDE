#!/bin/bash
# ./rev.sh <dir> <frac> <ini> <fin> : captura los planos ini..fin en 4 procesos y hace hojas
D=$1; F=$2; A=$3; B=$4; for p in 0 1 2 3; do L=$(python3 -c "print(','.join(str(i) for i in range($A+$p,$B+1,4)))"); [ -n "$L" ] && node mids.mjs "http://pieza/index.html?ss=1&ao=0" $D $L $F 2>&1 | grep -v shots & done; wait; python3 sheet.py $D
