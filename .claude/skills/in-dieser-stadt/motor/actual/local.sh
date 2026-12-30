#!/bin/bash
# Renderiza aquí, por orden, los trozos que todavía no hayan traído las hijas (mismos cortes que hijo.sh). Se para si existe renders/PARA. uso: ./local.sh [desde el tramo N]
cd "$(dirname "$0")"; . ./pieza.sh; while pgrep -f "rango.sh 0 542" > /dev/null; do sleep 4; done
for n in $(seq ${1:-1} 7); do A=$((542 + 544 * (n - 1))); B=$((A + 544 < T ? A + 544 : T)); for ((s = A; s < B; s += 101)); do e=$((s + 101 < B ? s + 101 : B)); [ -e renders/PARA ] && exit 0; [ -s renders/partes/p$(printf %05d $s).mp4 ] && continue; ./rango.sh $s $e 4 101 > /dev/null; ./trozos.sh $s $e && echo "$(date +%T) local $s-$e"; done; done; echo LOCAL FIN
