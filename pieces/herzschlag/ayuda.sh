#!/bin/bash
# Mientras trabajan las sesiones hijas, esta máquina adelanta trozos sueltos: ./ayuda.sh "760 866" "2059 2165" …   (si el trozo ya ha llegado, lo salta)
cd "$(dirname "$0")"; for r in "$@"; do set -- $r; p=renders/partes/p$(printf %05d $1).mp4; [ -f $p ] && continue
  ./rango.sh $1 $2 4 >/dev/null; [ -f $p ] || ./trozos.sh $1 $2; echo "$(date +%T) trozo $1-$2 hecho aquí"; done
