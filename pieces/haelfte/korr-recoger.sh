#!/bin/bash
# Trae las correcciones de las sesiones hijas a renders/korr: ./korr-recoger.sh "N A" "N A" …   (espera hasta que estén todas; una línea por cada una)
cd "$(dirname "$0")"; . ./pieza.sh; mkdir -p renders/korr; P=$(git rev-parse --show-prefix); L=("$@")
for m in $(seq 1 240); do Q=(); for x in "${L[@]}"; do set -- $x; b=p$(printf %05d $2).mp4; r=claude/$PIEZA-render-$1; h=$(git ls-remote origin refs/heads/$r 2>/dev/null | cut -f1); git fetch -q origin $r 2>/dev/null
    if git cat-file -e $h:${P}partes-korr/$b 2>/dev/null; then git cat-file blob $h:${P}partes-korr/$b > renders/korr/$b.tmp && mv renders/korr/$b.tmp renders/korr/$b && echo "$(date +%T) corrección $b (sesión $1)"; else Q+=("$x"); fi; done
  L=("${Q[@]}"); [ ${#L[@]} -eq 0 ] && { echo "$(date +%T) CORRECCIONES COMPLETAS"; exit 0; }; sleep 10; done; echo "faltan: ${L[*]}"; exit 1
