#!/bin/bash
# Deja un contenedor nuevo listo para hacer vídeos «In dieser Stadt» (idempotente; ~1-2 min la primera vez). uso: preparar.sh [solo-motor]
set -e; K="$(cd "$(dirname "$0")" && pwd)"
command -v ffmpeg >/dev/null || { echo "falta ffmpeg"; exit 1; }
node -e "require('playwright')" 2>/dev/null || { echo "falta playwright con Chromium"; exit 1; }
inst() { python3 -c "import $1" 2>/dev/null || uv pip install -q --system --break-system-packages $2 2>/dev/null || pip install -q --break-system-packages $2; }
inst numpy numpy; inst PIL pillow; inst scipy scipy; inst numba numba
# three r170 + fuentes: una sola copia para todas las piezas
[ -f "$K/motor/actual/node_modules/three/build/three.module.js" ] || (cd "$K/motor/actual" && npm install --no-audit --no-fund --silent)
[ "$1" = solo-motor ] && { echo "motor listo (sin Whisper)"; exit 0; }
# Whisper small (tiempos de palabra): el modelo sale de npm porque Hugging Face suele estar bloqueado
inst faster_whisper "faster-whisper av<16"; M=${WHISPER_MODEL:-/home/user/whisper-small/model}
if [ ! -f $M/model.bin ]; then tmp=$(mktemp -d); mkdir -p $M
  for p in 0 1 2 3; do (cd $tmp && npm pack -q @skillninja/shortmovie-telop-model-p$p >/dev/null && mkdir x$p && tar xzf skillninja-shortmovie-telop-model-p$p-*.tgz -C x$p) & done; wait
  cp $tmp/x0/package/{tokenizer.json,vocabulary.json,config.json,preprocessor_config.json} $M/
  cat $tmp/x{0,1,2,3}/package/model.bin.part* > $M/model.bin.tmp
  [ "$(sha256sum $M/model.bin.tmp | cut -d' ' -f1)" = "$(cat $tmp/x0/package/model.sha256)" ] || { echo "model.bin: checksum distinto"; rm -f $M/model.bin.tmp; exit 1; }
  mv $M/model.bin.tmp $M/model.bin; rm -rf $tmp; fi
echo "listo: motor en $K/motor/actual, Whisper en $M"
