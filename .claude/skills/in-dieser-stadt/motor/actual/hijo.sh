#!/bin/bash
# Sesión hija del render repartido: ./hijo.sh N A B → renderiza los fotogramas [A, B) y sube cada trozo MP4, en cuanto está, a la rama claude/<pieza>-render-N (sin forzar).
# Idempotente: si se corta, se vuelve a lanzar igual y sigue donde estaba. PRUEBA=1 no sube nada.
cd "$(dirname "$0")"; . ./pieza.sh; N=$1; A=$2; B=$3; C=${4:-101}; R=claude/$PIEZA-render-$N; mkdir -p renders partes-v2
[ "$(cat renders/version 2>/dev/null)" = v2 ] || { [ -d renders/frames ] && mv renders/frames renders/frames-antes-$(date +%s); echo v2 > renders/version; } # los fotogramas de otra versión de la cámara no sirven
if [ ! -f node_modules/three/build/three.module.js ]; then [ -L node_modules ] && rm node_modules; npm ci --no-audit --no-fund --silent || npm install --no-audit --no-fund --silent; fi
python3 armar.py || { echo "HIJO $N ERROR: armar.py"; exit 1; } # src/index.js no se sube: se monta aquí
[ -f node_modules/three/build/three.module.js ] || { echo "HIJO $N ERROR: falta three (npm)"; exit 1; }
python3 armar.py  # src/index.js se genera: no está en git
if [ -z "$PRUEBA" ]; then [ "$(git branch --show-current)" = $R ] || git checkout -q -B $R; git config user.email >/dev/null || { git config user.name Claude; git config user.email noreply@anthropic.com; }; fi
falta() { local n=0 f; for f in $(seq $1 $(($2 - 1))); do [ -s renders/frames/f$(printf %05d $f).jpg ] || n=$((n + 1)); done; echo $n; }
./rango.sh $A $B 4 $C > renders/rango.log 2>&1 & G=$!
for ((s = A; s < B; s += C)); do e=$((s + C < B ? s + C : B)); o=partes-v2/p$(printf %05d $s).mp4
  while [ $(falta $s $e) -gt 0 ]; do if ! kill -0 $G 2>/dev/null && [ $(falta $s $e) -gt 0 ]; then echo "HIJO $N ERROR: faltan $(falta $s $e) fotogramas en $s-$e"; tail -3 renders/rlog*.txt; exit 1; fi; sleep 4; done
  [ -s $o ] || ./trozos.sh $s $e partes-v2 || { echo "HIJO $N ERROR: no se pudo codificar $s-$e"; exit 1; }
  [ -n "$PRUEBA" ] && { echo "$(date +%T) trozo $s-$e listo (prueba, sin subir)"; continue; }
  git add -f $o; git diff --cached --quiet || git commit -qm "$PIEZA: render $s-$e

Co-Authored-By: Claude <noreply@anthropic.com>"
  for i in 1 2 3 4 5; do git push -q origin $R 2> renders/push.log && break; sleep $((i * 5)); done; echo "$(date +%T) trozo $s-$e: $(git rev-parse --short HEAD), en remoto $(git ls-remote origin refs/heads/$R | cut -c1-7)"
done; wait $G
[ -n "$PRUEBA" ] && exit 0
[ "$(git ls-remote origin refs/heads/$R | cut -f1)" = "$(git rev-parse HEAD)" ] && { echo "HIJO $N LISTO"; exit 0; }; echo "HIJO $N ERROR: sin subir"; tail -3 renders/push.log; exit 1
