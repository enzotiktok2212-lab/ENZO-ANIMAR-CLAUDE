#!/bin/bash
# Baja HDRI 1k de Poly Haven (CC0) del espejo de Hugging Face leodriesch/open-hdri-1k y los guarda como Radiance .hdr
# en recursos/hdri/ph/<nombre>.hdr (≈1,5 MB cada uno). uso: recursos/tools/bajar_hdri.sh nombre1 nombre2 ...
set -e; cd "$(dirname "$0")/../hdri"; mkdir -p ph; T=$(mktemp -d)
B=https://huggingface.co/datasets/leodriesch/open-hdri-1k/resolve/main/data/polyhaven
for n in "$@"; do
  [ -s ph/$n.hdr ] && continue
  if curl -sfL -m 180 -o $T/x.exr "$B/$n/${n}_1k.exr"; then ffmpeg -v error -y -i $T/x.exr -c:v hdr ph/$n.hdr && echo "ok $n"; else echo "falta $n"; fi
done; rm -rf $T
