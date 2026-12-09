import { createRequire } from 'node:module'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const b = await pw.chromium.launch(); const pg = await b.newPage();
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"');
const r = await pg.evaluate(() => BEAT_SRC.map(([t, sc]) => { const i = WORDS.findIndex((w) => w.t0 >= t + 0.03); return t.toFixed(2) + ' ' + sc.padEnd(12) + ' | ' + WORDS.slice(i, i + 6).map((w) => w.w).join(' '); }));
console.log(r.join('\n')); await b.close();
