#!/usr/bin/env bash
# builds index.html with src/test_shots.js instead of src/shots.js (character tests), then restores piece.json
cd "$(dirname "$0")/.." && cp piece.json /tmp/pj.bak && python3 -c "
import json;p=json.load(open('piece.json'));p['build']=p['_build_test'];json.dump(p,open('piece.json','w'),indent=2,ensure_ascii=False)" \
 && node ../../plugins/animate/skills/animate/tools/build.mjs . | tail -1; cp /tmp/pj.bak piece.json
