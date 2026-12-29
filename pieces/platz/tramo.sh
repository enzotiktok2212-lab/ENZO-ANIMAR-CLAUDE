#!/bin/bash
# ./tramo.sh A B : hace aquí el tramo [A, B) con los mismos cortes que hijo.sh y salta los trozos que ya estén. Se para si existe renders/PARA
cd "$(dirname "$0")"; mkdir -p renders/partes; [ "$(cat renders/version 2>/dev/null)" = v2 ] || echo v2 > renders/version
for ((s = $1; s < $2; s += 101)); do e=$((s + 101 < $2 ? s + 101 : $2)); [ -e renders/PARA ] && exit 0; [ -s renders/partes/p$(printf %05d $s).mp4 ] && continue; ./rango.sh $s $e ${P:-4} 101 > /dev/null; ./trozos.sh $s $e && echo "$(date +%T) aquí $s-$e"; done; echo TRAMO FIN
