// contact sheet of the sets of src/s5-sets.js (and cast lineups): node tools/sets_sheet.mjs out.png "setA,setB(lt,arg)" [scale]
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const [out, list, sc = '0.3'] = process.argv.slice(2);
const b = await pw.chromium.launch(); const pg = await b.newPage();
pg.on('pageerror', (e) => console.error('PAGE ERROR', e.message));
await pg.goto('file://' + path.resolve('index.html') + '?export=1'); await pg.waitForFunction('typeof window.renderFrame === "function"');
const url = await pg.evaluate(([list, k]) => {
  const items = list.split('||'), cols = Math.min(5, items.length), rows = Math.ceil(items.length / cols), w = Math.round(1080 * k), h = Math.round(1920 * k);
  const s = document.createElement('canvas'); s.width = cols * w; s.height = rows * h; const g = s.getContext('2d');
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
  items.forEach((it, i) => { const saved = ctx; ctx = c.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); TT = 2; DEFER = [];
    try { new Function(it)(); } catch (e) { ctx.fillStyle = 'red'; ctx.font = '40px sans-serif'; ctx.fillText(e.message, 20, 900); }
    const q = DEFER; DEFER = null; ctx.setTransform(1, 0, 0, 1, 0, 0); (q || []).forEach((f) => f());
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.font = 'bold 50px sans-serif'; ctx.fillText(it.slice(0, 40), 20, 1880);
    ctx = saved; g.drawImage(c, (i % cols) * w, Math.floor(i / cols) * h, w, h); });
  return s.toDataURL('image/png'); }, [list, Number(sc)]);
fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); console.log('sheet', out); await b.close();
