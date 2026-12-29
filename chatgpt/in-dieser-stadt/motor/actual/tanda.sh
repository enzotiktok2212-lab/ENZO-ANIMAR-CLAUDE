#!/bin/bash
# Render por tandas, para entornos que cortan los comandos largos: hace lo que pueda en S segundos y sale. Repite el MISMO comando hasta que diga COMPLETO: sigue donde estaba.
# uso: ./tanda.sh [segundos=240] [procesos=mitad de las CPU] [final|media|hd|rapida] [A B]     (A B = solo esos fotogramas)
#   final: 1080×1920 con sobremuestreo y sombra de contacto · media: 1080×1920 sin sobremuestreo · hd: dibuja a 720×1280 con toda la luz y amplía a 1080 (la mejor relación; para ChatGPT) · rapida: para comprobar el montaje
cd "$(dirname "$0")"; . ./pieza.sh; S=${1:-240}; C=$(nproc 2>/dev/null || echo 2); P=${2:-$((C > 7 ? 4 : C > 3 ? C / 2 : 1))}; Q=${3:-hd}; A=${4:-0}; B=${5:-$T}
case $Q in final) U="ss=1.5";; media) U="ss=1&sm=2048";; hd) U="ss=.667&sm=2048";; rapida) U="ss=.5&ao=0&sm=1024";; *) echo "calidad: final, media, hd o rapida"; exit 1;; esac
mkdir -p renders/frames renders/partes; V="$Q $(cat src/index.js audio/words.json 2>/dev/null | md5sum | cut -c1-12)"; O=$(cat renders/version 2>/dev/null)
if [ -n "$O" ] && [ "$O" != "$V" ] && [ -z "$SEGUIR" ]; then echo "AVISO: los planos o la calidad han cambiado desde la última tanda ($O → $V)."; echo "  Todo de nuevo:  rm -rf renders/frames renders/partes renders/version"; echo "  Solo cambiaste unos planos: borra sus fotogramas (renders/frames/fNNNNN.jpg) y repite con SEGUIR=1 delante"; exit 1; fi; echo "$V" > renders/version
falta() { python3 - $A $B <<'PY'
import os,sys
a,b=map(int,sys.argv[1:]); print(' '.join(str(f) for f in range(a,b) if not os.path.exists(f'renders/frames/f{f:05d}.jpg')))
PY
}
L=($(falta)); N=${#L[@]}; t0=$(date +%s)
if [ $N -gt 0 ]; then for ((i = 0; i < P; i++)); do R=$(python3 - $i $P ${L[@]} <<'PY'
import sys
i,p,*L=map(int,sys.argv[1:]); q=-(-len(L)//p); M=L[i*q:(i+1)*q]; R=[]
for f in M:
    if R and R[-1][1]==f: R[-1][1]=f+1
    else: R.append([f,f+1])
print(','.join(f'{a}-{b}' for a,b in R))
PY
); [ -n "$R" ] && timeout -k 5 $S node render2.mjs "http://pieza/index.html?$U" renders/frames "$R" > renders/tanda$i.log 2>&1 & done; wait; fi
F=($(falta)); H=$((N - ${#F[@]})); t=$(($(date +%s) - t0)); grep -h "pageerror\|FALTA\|NO ARRANCA" renders/tanda*.log 2>/dev/null | sort -u | head -3
if [ ${#F[@]} -gt 0 ]; then echo "hechos $((B - A - ${#F[@]}))/$((B - A)) (+$H en ${t}s). $([ $H -gt 0 ] && echo "Quedan ~$(( ${#F[@]} * t / H / 60 + 1 )) min: repite ./tanda.sh $S $P $Q" || echo "Ninguno nuevo: la primera imagen de cada tanda puede tardar más de un minuto; repite con 240 s o más. Si sigue igual, mira renders/tanda0.log o usa 1 proceso")"; exit 0; fi
if [ $A = 0 ] && [ $B = $T ]; then rm -f renders/partes/p*.mp4; ./trozos.sh 0 $T && echo "COMPLETO: $T fotogramas. Ahora: ./ton.sh && ./finish.sh"; else echo "COMPLETO el tramo $A-$B"; fi
