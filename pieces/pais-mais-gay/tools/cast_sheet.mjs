// node tools/cast_sheet.mjs -> review/cast.png : the cast side by side (1080x1920 pages of 6)
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e))); pg.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
fs.mkdirSync('review', { recursive: true });
const names = process.argv.slice(2).length ? process.argv.slice(2) : ['EP_KID', 'EP_YOUNG', 'EP_BANK', 'EP', 'EP_ISLAND', 'EP_JAIL'];
const url = await pg.evaluate((names) => {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const saved = ctx; ctx = c.getContext('2d'); TT = 1; E0 = 0; DEFER = [];
  ctx.fillStyle = '#eef0f4'; ctx.fillRect(0, 0, 1080, 1920);
  names.forEach((n, i) => { const P = eval(n); const x = 180 + (i % 3) * 360, y = 900 + Math.floor(i / 3) * 920;
    hum(x, y, 0.95, P2(P, { arms: ['hip', 'wave'], eyes: 'open', focus: null })); cbText(n, x, y + 70, 40, { color: '#222', stroke: 0 }); });
  const q = DEFER; DEFER = null; q.forEach((f) => f()); ctx = saved; return c.toDataURL('image/png');
}, names);
fs.writeFileSync('review/cast.png', Buffer.from(url.split(',')[1], 'base64')); console.log('review/cast.png'); await br.close();
