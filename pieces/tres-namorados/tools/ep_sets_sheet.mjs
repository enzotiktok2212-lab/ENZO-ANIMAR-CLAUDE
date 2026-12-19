// node tools/ep_sets_sheet.mjs "setConey(1)" "setKitchenE(1)" ... -> review/sets.jpg (thumbnails 270x480, 4 per row)
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e))); pg.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
const calls = process.argv.slice(2);
const url = await pg.evaluate((calls) => {
  const cols = 4, rows = Math.ceil(calls.length / cols), out = document.createElement('canvas'); out.width = 270 * cols; out.height = 500 * rows; const o = out.getContext('2d'); o.fillStyle = '#fff'; o.fillRect(0, 0, out.width, out.height);
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const saved = ctx;
  calls.forEach((call, i) => { ctx = c.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, 1080, 1920); TT = 2; E0 = 0; DEFER = [];
    try { eval(call); } catch (e) { console.error(call + ': ' + e); } const q = DEFER; DEFER = null; q.forEach((f) => f());
    o.drawImage(c, (i % cols) * 270, Math.floor(i / cols) * 500, 270, 480); o.fillStyle = '#000'; o.font = 'bold 16px sans-serif'; o.fillText(call.slice(0, 30), (i % cols) * 270 + 4, Math.floor(i / cols) * 500 + 496); });
  ctx = saved; return out.toDataURL('image/jpeg', 0.85); }, calls);
fs.writeFileSync('review/sets.jpg', Buffer.from(url.split(',')[1], 'base64')); console.log('review/sets.jpg'); await br.close();
