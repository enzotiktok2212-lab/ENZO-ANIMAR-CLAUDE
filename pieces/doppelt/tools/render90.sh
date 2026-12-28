#!/usr/bin/env bash
# all frames with 4 workers, each restarted if it dies (frames on disk are kept)
cd "$(dirname "$0")/.."; for k in 0 1 2 3; do (for i in 1 2 3 4 5; do PAGE=export.html node tools/render90.mjs $k 4 >> renders/r$k.log 2>&1 && break; sleep 3; done) & done; wait; ls frames/*.jpg | wc -l
