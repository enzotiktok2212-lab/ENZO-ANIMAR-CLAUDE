// node tools/still.mjs out.png t1 [t2 ...]  → frames at those times (s), tiled side by side if several (scale 0.5)
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright'); import fs from 'fs'; import path from 'path';
const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const [out, ...ts] = process.argv.slice(2); const times = ts.map(Number);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('console', (m) => { if (m.type() === 'error' || m.type()==='warning') console.log('PAGE', m.text()); }); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('file://' + root + '/index.html'); await p.evaluate(() => window.ready);
const sc = times.length > 1 ? 0.5 : 1;
const urls = [];
for (const t of times) urls.push(await p.evaluate((t) => { window.renderFrame(Math.round(t * 30)); return document.getElementById('c').toDataURL('image/png'); }, t));
const html = `<body style="margin:0;background:#222;display:flex">${urls.map((u) => `<img src="${u}" style="width:${1080 * sc}px;height:${1920 * sc}px;margin-right:4px">`).join('')}</body>`;
await p.setViewportSize({ width: Math.round((1080 * sc + 4) * times.length), height: Math.round(1920 * sc) });
await p.setContent(html); await p.waitForTimeout(100); await p.screenshot({ path: out }); await b.close(); console.log(out);
