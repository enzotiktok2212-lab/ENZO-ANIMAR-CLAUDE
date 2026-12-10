// renders stills of shots: node tools/stills.mjs <from> <to> [samples per shot=3]  -> review/st/sNN_k.jpg (540x960)
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const [a = 1, b = 99, n = 3] = process.argv.slice(2).map(Number);
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e))); pg.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
fs.mkdirSync('review/st', { recursive: true });
const shots = await pg.evaluate(() => SHOT_LIST.map(([t0, sc], i) => [t0, ERA_LIST[i][1], sc]));
for (let i = a - 1; i < Math.min(b, shots.length); i++) {
  const [t0, t1, sc] = shots[i];
  for (let k = 0; k < n; k++) {
    const t = t0 + 0.3 + (t1 - t0 - 0.45) * (n === 1 ? 0.6 : k / (n - 1));
    const url = await pg.evaluate((t) => { window.renderFrame(t); const c = document.getElementById('c'); const d = document.createElement('canvas'); d.width = 540; d.height = 960; d.getContext('2d').drawImage(c, 0, 0, 540, 960); return d.toDataURL('image/jpeg', 0.85); }, t);
    fs.writeFileSync(`review/st/s${String(i + 1).padStart(2, '0')}_${k}_${sc}.jpg`, Buffer.from(url.split(',')[1], 'base64'));
  }
}
console.log('done'); await br.close();
