#!/bin/bash
# Rehace varios tramos sueltos en renders/neu con 4 procesos: ./neu_varios.sh "0-172 640-667 …"   (luego ersetzen.py de cada tramo)
cd "$(dirname "$0")"; mkdir -p renders/neu; python3 - "$1" <<'P' > renders/neu.listas
import sys
F=[f for r in sys.argv[1].split() for f in range(*map(int,r.split('-')))]; q=-(-len(F)//4)
for i in range(4):
    L=F[i*q:(i+1)*q]; o=[]
    for f in L:
        if o and o[-1][1]==f: o[-1][1]=f+1
        else: o.append([f,f+1])
    print(','.join(f'{a}-{b}' for a,b in o))
P
i=0; while read -r L; do i=$((i+1)); (for t in 1 2 3 4; do node render2.mjs http://pieza/index.html renders/neu "$L" > renders/nlog$i.txt 2>&1 && break; done) & done < renders/neu.listas; wait; echo "nuevos: $(ls renders/neu/*.jpg | wc -l)"
