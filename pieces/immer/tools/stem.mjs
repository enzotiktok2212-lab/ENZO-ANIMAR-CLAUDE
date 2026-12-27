// renders ONE sound stem ('sfx' or 'music') without the full mix pass: node tools/stem.mjs sfx  -> renders/stem-sfx.raw.wav (level it in finish.sh / by hand)
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import path from 'node:path'; import fs from 'node:fs';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const which = process.argv[2] || 'sfx', b = await pw.chromium.launch(), p = await b.newPage(); p.setDefaultTimeout(0);
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(async (w) => { const n = Math.round(LOOP_T * 48000); return wavB64(await buildScore(48000, w, { k: 0.5, g: new Float32Array(n).fill(1) })); }, which);
fs.writeFileSync(`renders/stem-${which}.raw.wav`, Buffer.from(d, 'base64')); console.log('stem', which, 'written'); await b.close();
