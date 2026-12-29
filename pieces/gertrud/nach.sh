#!/bin/bash
# Corrección de un plano después del render: vuelve a renderizar solo los fotogramas [A, B) en renders/neu (4 procesos). uso: ./nach.sh A B
cd "$(dirname "$0")"; A=$1; B=$2; q=$(((B - A + 3) / 4)); mkdir -p renders/neu; rm -f $(for f in $(seq $A $((B - 1))); do echo renders/neu/f$(printf %05d $f).jpg; done)
for i in 0 1 2 3; do a=$((A + i * q)); b=$((a + q < B ? a + q : B)); [ $a -lt $b ] && node render2.mjs "http://pieza/index.html" renders/neu "$a-$b" > renders/nlog$i.txt 2>&1 & done; wait
n=0; for f in $(seq $A $((B - 1))); do [ -s renders/neu/f$(printf %05d $f).jpg ] || n=$((n + 1)); done; echo "nuevos $A-$B: faltan $n"
