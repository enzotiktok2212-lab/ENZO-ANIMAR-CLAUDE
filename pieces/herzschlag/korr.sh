#!/bin/bash
# Corrección repartida (sesión hija): ./korr.sh N A B → vuelve a renderizar los fotogramas [A, B) con el código actual y sube partes-korr/pAAAAA.mp4 a la rama claude/herzschlag-render-N (sin forzar).
# Aquí se recoge con ./korr-recoger.sh y se mete en su sitio con ersetzen.py.
cd "$(dirname "$0")"; N=$1; A=$2; B=$3; R=claude/herzschlag-render-$N; o=partes-korr/p$(printf %05d $A).mp4; mkdir -p partes-korr
[ "$(git branch --show-current)" = $R ] || { echo "HIJO $N ERROR: rama $(git branch --show-current)"; exit 1; }
for t in 1 2 3; do ./nach.sh $A $B | tee renders/nach.log; grep -q "faltan 0" renders/nach.log && break; done; grep -q "faltan 0" renders/nach.log || { echo "HIJO $N ERROR: faltan fotogramas"; exit 1; }
V="scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv:flags=bicubic+accurate_rnd+full_chroma_int,format=yuv420p"
ffmpeg -nostdin -loglevel error -y -framerate 30 -start_number $A -i renders/neu/f%05d.jpg -frames:v $((B - A)) -vf "$V" -c:v libx264 -preset slow -crf 12 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -f mp4 $o.tmp && mv $o.tmp $o || { echo "HIJO $N ERROR: ffmpeg"; exit 1; }
git add -f $o; git diff --cached --quiet || git commit -qm "herzschlag: corrección $A-$B

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01URfvwZUBrBSf6kSzUdH6cC"
for i in 1 2 3 4 5; do git push -q origin $R 2> renders/push.log && break; sleep $((i * 5)); done
[ "$(git ls-remote origin refs/heads/$R | cut -f1)" = "$(git rev-parse HEAD)" ] && { echo "HIJO $N LISTO"; exit 0; }; echo "HIJO $N ERROR: sin subir"; tail -3 renders/push.log; exit 1
