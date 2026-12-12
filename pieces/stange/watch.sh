#!/bin/bash
# Back up finished shots every 10 min; exit after ~28 min or when the render stops.
cd "$(dirname "$0")"
for i in 1 2 3; do
  for j in $(seq 1 56); do pgrep -f "blender/render.py all" >/dev/null || break 2; sleep 10; done
  python3 backup.py 2>&1 | tail -1
done
echo "frames: $(find frames -name 'f_*.png' -size +0 | wc -l)/3686  last: $(tail -1 render.log)"
pgrep -f "blender/render.py all" >/dev/null && echo RUNNING || { echo STOPPED; tail -5 render.out; }
