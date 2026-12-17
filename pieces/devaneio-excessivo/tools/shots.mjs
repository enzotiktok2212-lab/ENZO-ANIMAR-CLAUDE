// node tools/shots.mjs → voice/shots.json (start time, transition type, set)
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright'); import fs from 'fs'; import path from 'path';
const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file://' + root + '/index.html'); await p.evaluate(() => window.ready);
const s = await p.evaluate(() => { drawFrame(0); return SHOTS.map((x) => ({ t: x.t, tr: x.tr, set: x.set, dur: x.dur })); });
fs.writeFileSync(root + '/voice/shots.json', JSON.stringify(s)); await b.close(); console.log(s.length, 'shots; min', Math.min(...s.map(x=>x.dur)).toFixed(2), 'max', Math.max(...s.map(x=>x.dur)).toFixed(2), 'avg', (88.6/s.length).toFixed(2));
