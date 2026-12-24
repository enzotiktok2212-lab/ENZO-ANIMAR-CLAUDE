#!/usr/bin/env bash
# contact sheets in parallel: tools/psheet.sh <offset 0..1 | t1 t2 ...> ; frames at that fraction of every shot (4 browsers)
cd "$(dirname "$0")/.."; mkdir -p review; rm -f review/s_*.jpg
if [ $# -eq 1 ]; then T=$(node -e '
const fs=require("fs");const {execSync}=require("child_process");let pw;try{pw=require("playwright")}catch{pw=require(execSync("npm root -g").toString().trim()+"/playwright")}
(async()=>{const b=await pw.chromium.launch();const p=await b.newPage();await p.goto("file://"+process.cwd()+"/index.html");await p.waitForFunction(()=>window.TIMELINE);const f=+process.argv[1];console.log((await p.evaluate((f)=>TIMELINE.shots.map(s=>(s.t0+0.02+(s.t1-s.t0-0.04)*f).toFixed(2)),f)).join(" "));await b.close()})()' $1); else T="$*"; fi
i=0; declare -a L; for t in $T; do L[$((i%4))]+=" $t"; i=$((i+1)); done
for k in 0 1 2 3; do [ -n "${L[$k]:-}" ] && node tools/sheet.mjs ${L[$k]} & done; wait
