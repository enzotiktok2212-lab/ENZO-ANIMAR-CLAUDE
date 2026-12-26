#!/bin/bash
# Corrección repartida (sesión hija): ./korr.sh N A-B [A-B …] → vuelve a renderizar esos fotogramas con el código actual y sube partes-korr/pAAAAA.mp4 a claude/hochzeit-render-N (sin forzar). Idempotente.
# Aquí se recoge con ./korr-recoger.sh "N A" … y se mete en su sitio con ersetzen.py A B.
cd "$(dirname "$0")"; N=$1; shift; R=claude/hochzeit-render-$N; mkdir -p partes-korr renders/neu
[ "$(git branch --show-current)" = $R ] || { echo "HIJO $N ERROR: rama $(git branch --show-current)"; exit 1; }
F=(); for r in "$@"; do F+=($(seq ${r%-*} $((${r#*-} - 1)))); done
da() { [ -s renders/neu/f$(printf %05d $1).jpg ]; }
for try in 1 2 3 4 5; do O=(); for f in "${F[@]}"; do da $f || O+=($f); done; [ ${#O[@]} -eq 0 ] && break; q=$(((${#O[@]} + 3) / 4)); P=()
  for i in 0 1 2 3; do L=""; for f in "${O[@]:$((i * q)):$q}"; do L="$L,$f-$((f + 1))"; done; [ -n "$L" ] && { node render2.mjs "http://pieza/index.html" renders/neu "${L#,}" > renders/nlog$i.txt 2>&1 & P+=($!); }; done; wait "${P[@]}"; done
V="scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv:flags=bicubic+accurate_rnd+full_chroma_int,format=yuv420p"
for r in "$@"; do A=${r%-*}; B=${r#*-}; for f in $(seq $A $((B - 1))); do da $f || { echo "HIJO $N ERROR: falta $f"; exit 1; }; done; o=partes-korr/p$(printf %05d $A).mp4
  ffmpeg -nostdin -loglevel error -y -framerate 90 -start_number $A -i renders/neu/f%05d.jpg -frames:v $((B - A)) -vf "$V" -c:v libx264 -preset slow -crf 12 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -f mp4 $o.tmp && mv $o.tmp $o || { echo "HIJO $N ERROR: ffmpeg"; exit 1; }; git add -f $o; done
git diff --cached --quiet || git commit -qm "hochzeit: corrección $*

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017B1yBpk45G36bdfJYBqxC8"
for i in 1 2 3 4 5; do git push -q origin $R 2> renders/push.log && break; sleep $((i * 5)); done
[ "$(git ls-remote origin refs/heads/$R | cut -f1)" = "$(git rev-parse HEAD)" ] && { echo "HIJO $N KORR LISTO"; exit 0; }; echo "HIJO $N ERROR: sin subir"; tail -3 renders/push.log; exit 1
