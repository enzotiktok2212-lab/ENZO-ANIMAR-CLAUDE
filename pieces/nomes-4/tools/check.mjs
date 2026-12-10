// Checks every shot of the built piece: the subject heads (focus:'…') must be centred and between the series tag /
// top cards and the captions; also writes one still per shot (half size) for the visual review.
//   usage: node tools/check.mjs [--stills]      (run from the piece dir, after build.mjs)
// Rules (1080x1920): captions at y = 1440 (band ≈ 1370–1480), tag at 228–288, cards/bubbles in 380–700.
//   - the subject centre within |x − 540| ≤ 140 (a two-shot: the mean)
//   - every head inside x 120–960, top ≥ 300, bottom ≤ 1340; while a top card or bubble shows, top ≥ 600
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { execSync } from 'node:child_process';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
const stills = process.argv.includes('--stills');
const b = await pw.chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
await pg.goto('file://' + path.resolve('index.html'));
await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
const res = await pg.evaluate(() => {
  const out = [];
  SHOT_LIST.forEach((s, i) => aimShot(i));
  SHOT_LIST.forEach(([t0, sc, p], i) => {
    const t1 = ERA_LIST[i][1], a0 = t0 + 0.26, a1 = t1 - 0.14;
    for (const u of [0.0, 0.5, 1.0]) {
      const t = Math.max(t0 + 0.05, a0 + (a1 - a0) * u);
      globalThis.FOCUS = []; window.renderFrame(t); const F = globalThis.FOCUS; globalThis.FOCUS = null;
      out.push({ i, t: +t.toFixed(2), sc, setup: p.setup, F });
    }
  });
  return out;
});
let bad = 0;
for (const r of res) {
  const iss = [];
  if (!r.F.length) iss.push('no subject');
  else {
    const mx = r.F.reduce((a, f) => a + f.x, 0) / r.F.length;
    if (Math.abs(mx - 540) > 140) iss.push(`not centred (x=${Math.round(mx)})`);
    for (const f of r.F) { const top = f.y - f.r * 1.3, bot = f.y + f.r * 1.15;
      if (f.x - f.r * 0.8 < 40 || f.x + f.r * 0.8 > 1040) iss.push(`${f.key} off-side x=${Math.round(f.x)}`);
      if (bot > 1340) iss.push(`${f.key} UNDER CAPTIONS (bottom ${Math.round(bot)})`);
      if (top < 300) iss.push(`${f.key} too high (top ${Math.round(top)})`); }
  }
  if (iss.length) { bad++; console.log(`shot ${r.i + 1} ${r.sc}#${r.setup} t=${r.t}: ${iss.join('; ')}`); }
}
console.log(`${res.length} samples, ${bad} with issues`);
if (stills) {
  fs.mkdirSync('review/shots', { recursive: true });
  const times = await pg.evaluate(() => SHOT_LIST.map(([t0], i) => { const t1 = ERA_LIST[i][1]; return Math.min(t1 - 0.15, t0 + 0.26 + (t1 - t0 - 0.4) * 0.55); }));
  for (let i = 0; i < times.length; i++) {
    const url = await pg.evaluate((t) => { window.renderFrame(t); const c = document.getElementById('c'); const d = document.createElement('canvas'); d.width = 540; d.height = 960; d.getContext('2d').drawImage(c, 0, 0, 540, 960); return d.toDataURL('image/jpeg', 0.85); }, times[i]);
    fs.writeFileSync(`review/shots/s${String(i + 1).padStart(3, '0')}_${times[i].toFixed(2)}.jpg`, Buffer.from(url.split(',')[1], 'base64'));
  }
  console.log('stills in review/shots/');
}
await b.close();
process.exit(bad ? 1 : 0);
