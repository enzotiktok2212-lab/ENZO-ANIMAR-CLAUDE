#!/bin/bash
# parte local del render repartido: 4 tramos en paralelo (idempotente); el resto lo hacen 5 sesiones hijas
cd "$(dirname "$0")"
for r in "0 462" "790 1288" "1580 2028" "2370 2831"; do (set -- $r; for t in 1 2 3; do node render2.mjs "http://pieza/index.html" renders/frames $1 $2 >> renders/lokal.log 2>&1; done) & done; wait; echo LOKAL LISTO >> renders/lokal.log
