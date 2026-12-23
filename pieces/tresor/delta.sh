#!/bin/bash
# repite solo los tramos cambiados (cifras de colores y fotograma del televisor): ./delta.sh  → renders/delta/
cd "$(dirname "$0")"; mkdir -p renders/delta
F=(); for r in "0 66" "105 130" "193 277" "484 521" "1459 1484" "1750 1865" "1966 2043"; do set -- $r; for ((a = $1; a < $2; a += 14)); do b=$((a + 14 < $2 ? a + 14 : $2)); F+=("$a $b"); done; done
export -f 2>/dev/null; printf '%s\n' "${F[@]}" | xargs -P 4 -L 1 bash -c 'for t in 1 2 3 4; do node render2.mjs http://pieza/index.html renders/delta $0 $1 >/dev/null 2>&1; n=0; for f in $(seq $0 $(($1 - 1))); do [ -f renders/delta/f$(printf %05d $f).jpg ] || n=1; done; [ $n = 0 ] && break; done'
ls renders/delta | wc -l
