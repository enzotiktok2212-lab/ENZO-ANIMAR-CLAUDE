#!/bin/bash
# Render idempotente de [A, B) en P procesos: ./rango.sh A B [P] [C]   (C = tamaño de trozo: cada trozo se reparte entre los P procesos, así los trozos se completan por orden)
cd "$(dirname "$0")"; A=$1; B=$2; P=${3:-4}; C=${4:-$((B - A))}; mkdir -p renders/frames
seg() { local i=$1 L="" s e q a b try n r f
  for ((s = A; s < B; s += C)); do e=$((s + C < B ? s + C : B)); q=$(((e - s + P - 1) / P)); a=$((s + i * q)); b=$((a + q < e ? a + q : e)); [ $a -lt $b ] && L="$L,$a-$b"; done; L=${L#,}; [ -z "$L" ] && return
  for try in $(seq 1 12); do node render2.mjs "http://pieza/index.html" renders/frames "$L" >> renders/rlog$i.txt 2>&1
    n=0; for r in ${L//,/ }; do for f in $(seq ${r%-*} $((${r#*-} - 1))); do [ -s renders/frames/f$(printf %05d $f).jpg ] || n=$((n + 1)); done; done
    [ $n -eq 0 ] && return; echo "relanzo $i ($n faltan)" >> renders/rlog$i.txt; sleep 2; done; }
for i in $(seq 0 $((P - 1))); do seg $i & done; wait; echo "tramo $A-$B listo"
