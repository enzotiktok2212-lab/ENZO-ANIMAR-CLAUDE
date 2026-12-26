#!/bin/bash
# Baja texturas PBR 1k (Poly Haven, CC0) del espejo de Hugging Face hanshuo123i/polyhaven-textures-1k
# a recursos/pbr/<nombre>/{diff,nor,rough}.jpg (diff y rough a 1024, nor a 1024). uso: recursos/tools/bajar_pbr.sh nombre1 nombre2 ...
set -e; cd "$(dirname "$0")/../pbr"
B=https://huggingface.co/datasets/hanshuo123i/polyhaven-textures-1k/resolve/main
for n in "$@"; do
  mkdir -p $n
  for m in diff:diff nor_gl:nor rough:rough; do
    s=${m%%:*}; d=${m##*:}
    [ -s $n/$d.jpg ] || curl -sfL -m 120 -o $n/$d.jpg "$B/$n/${n}_${s}_1k.jpg" || { echo "falta $n $s"; rm -f $n/$d.jpg; }
  done
done
