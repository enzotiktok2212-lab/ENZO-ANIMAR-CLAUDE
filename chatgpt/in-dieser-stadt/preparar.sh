#!/bin/bash
# Prepara la skill en un entorno nuevo: descomprime recursos y librerías (van dentro, no hace falta internet) y comprueba node, navegador, ffmpeg y Python.
# uso: bash preparar.sh            → la última línea dice K=<carpeta que hay que usar>
K="$(cd "$(dirname "$0")" && pwd)"; F=0; ok() { echo "  bien   $1"; }; mal() { echo "  FALTA  $1"; F=1; }; ojo() { echo "  ojo    $1"; }
if ! ( : > "$K/.w" ) 2>/dev/null; then N="${IDS_DIR:-$PWD/skill-in-dieser-stadt}"; [ -f "$N/SKILL.md" ] || { mkdir -p "$N" && cp -r "$K/." "$N/" && chmod -R u+rwX "$N"; } || { echo "no puedo copiar la skill a $N (IDS_DIR=otra carpeta)"; exit 1; }; K="$N"; echo "la skill era de solo lectura: copiada a $K"; fi; rm -f "$K/.w"
python3 - "$K" <<'P' || exit 1
import sys, os, zipfile
K = sys.argv[1]; z = zipfile.ZipFile(K + '/recursos/paquete.zip'); D = {'recursos/': K + '/recursos/', 'himmel/': K + '/motor/actual/himmel/', 'vendor/': K + '/motor/actual/'}; n = 0
for i in z.infolist():
    p = next(x for x in D if i.filename.startswith(x)); d = D[p] + i.filename[len(p):]
    if '..' in i.filename or i.is_dir(): continue
    if os.path.exists(d) and os.path.getsize(d) == i.file_size: continue
    os.makedirs(os.path.dirname(d), exist_ok=True); open(d, 'wb').write(z.read(i)); n += 1
print(f'  bien   recursos ({n} archivos nuevos)')
P
find "$K" -name '*.sh' -exec chmod +x {} + 2>/dev/null
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null && ok ffmpeg || mal "ffmpeg y ffprobe (con internet: apt-get install ffmpeg)"
if command -v node >/dev/null; then ok "node $(node -v)"; else P=$(python3 -c "import playwright,os;print(os.path.join(os.path.dirname(playwright.__file__),'driver'))" 2>/dev/null); [ -x "$P/node" ] && { export PATH="$P:$PATH"; ojo "node viene dentro de Playwright. Pon antes de cada comando:  export PATH=\"$P:\$PATH\""; } || mal "node 18 o superior"; fi
for m in numpy:numpy PIL:pillow scipy:scipy numba:numba; do python3 -c "import ${m%%:*}" 2>/dev/null && continue; pip install -q --break-system-packages ${m##*:} >/dev/null 2>&1 || pip install -q ${m##*:} >/dev/null 2>&1; python3 -c "import ${m%%:*}" 2>/dev/null && continue; case ${m##*:} in numba|scipy) ojo "sin ${m##*:}: el sonido tarda más, pero sale";; *) mal "python: ${m##*:}";; esac; done; ok "python $(python3 -V | cut -d' ' -f2)"
python3 -c "import faster_whisper" 2>/dev/null && [ -f "${WHISPER_MODEL:-/home/user/whisper-small/model}/model.bin" ] && ok whisper || ojo "sin Whisper: voz.sh reparte los tiempos solo (error típico 0,1 s)"
if command -v node >/dev/null; then T=$(mktemp -d); cat > "$T/t.mjs" <<J
process.chdir('$K/motor/actual'); const { chromium } = await import('$K/motor/actual/nav.mjs'); const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage(); console.log(await p.evaluate(() => document.createElement('canvas').getContext('webgl2') ? 'WEBGL' : 'SIN')); await b.close();
J
  R=$(timeout 60 node "$T/t.mjs" 2>&1); rm -rf "$T"; [[ "$R" == *WEBGL* ]] && ok "navegador con WebGL2" || { mal "navegador con WebGL2: $(echo "$R" | head -2 | cut -c1-240)"; }; fi
echo "  $(nproc 2>/dev/null || echo '?') CPU, $(free -g 2>/dev/null | awk '/Mem/ {print $2" GB de memoria"}'), $(df -h "$PWD" | awk 'NR==2 {print $4}') libres"
[ $F = 0 ] && echo "LISTO" || echo "FALTAN COSAS: mira references/chatgpt.md, no inventes otro motor"; echo "K=$K"
