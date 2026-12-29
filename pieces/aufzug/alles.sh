#!/bin/bash
# ./alles.sh dir fracs : revisa todos los planos en 3 procesos
cd "$(dirname "$0")"; rm -rf $1; for i in 0 1 2; do SEITE=index PK=.5 node sicht.mjs $1 ${3:-all} $2 $i/3 1 > $1.$i.log 2>&1 & done; wait; echo fertig; grep -hi error $1.?.log | head
