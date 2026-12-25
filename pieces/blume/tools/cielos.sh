#!/bin/bash
# cielos de «blume»: ./cielos.sh binario carpeta W H [nombres]
B=$1; O=$2; W=$3; H=$4; N=${5:-"morgen abend glut nacht"}
for n in $N; do case $n in
morgen) PAL=d6e6f2,fff0cf,a4cdf0,5a9cdf,2c6cc0,fff2cc,fff0d8,b6c8e6,a4b2cc GLUT=.9 SCK=1.45 CIR=.9 $B sky $O/$n $W $H -4 86 100 26 ${COV:-.38} 1.4 3.4 .05 1.0 1.2 ${SEED:-28} 38 .1;;
abend) PAL=ffdcae,ffc478,e6d2bc,86a9cc,4474b4,ffe6b0,ffcf8e,a9aed0,9088ac GLUT=1.1 SCK=1.5 CIR=1.1 $B sky $O/$n $W $H -4 86 100 11 .40 1.7 3.9 .05 1.0 1.2 74 38 .15;;
glut) PAL=f59a72,ff9a3e,dd7288,75539a,2b3478,ffcf74,ff9a54,8a6aa8,5c4a86 GLUT=1.15 SCK=1.7 CIR=1.5 $B sky $O/$n $W $H -4 86 100 4 .37 2.0 4.2 .05 1.0 1.2 47 36 .2;;
nacht) PAL=2c3a86,b0688e,23306f,111a4a,070b26,e08a78,8a5a90,2a3468,1a2048 GLUT=.32 SCK=.8 CIR=.4 $B sky $O/$n $W $H -4 86 100 1 .30 2.0 4.0 .05 1.0 1.2 93 34 .2;;
esac; done
