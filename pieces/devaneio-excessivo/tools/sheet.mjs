// node tools/sheet.mjs out.png [from] [to] → one frame per shot (at 60% of the shot), 8 per row, scaled
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'path';
const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const [out, a = 0, b = 999, frac = 0.6] = process.argv.slice(2);
const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', (e) => console.log('ERR', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('PAGE', m.text()); });
await p.goto('file://' + root + '/index.html'); await p.evaluate(() => window.ready);
const shots = await p.evaluate(() => { drawFrame(0); return SHOTS.map((s) => [s.t, s.dur, s.set]); });
const sel = shots.map((s, i) => [i, ...s]).filter(([i]) => i >= +a && i <= +b);
const imgs = [];
for (const [i, t, d, set] of sel) imgs.push([i, set, t, await p.evaluate((t) => { window.renderFrame(Math.round(t * 30)); const c = document.createElement('canvas'); c.width = 270; c.height = 480; c.getContext('2d').drawImage(document.getElementById('c'), 0, 0, 270, 480); return c.toDataURL('image/jpeg', 0.85); }, t + d * +frac)]);
const cols = 8, rows = Math.ceil(imgs.length / cols);
await p.setViewportSize({ width: cols * 274, height: rows * 500 });
await p.setContent(`<body style="margin:0;background:#111;display:flex;flex-wrap:wrap;width:${cols * 274}px">${imgs.map(([i, s, t, u]) => `<div style="position:relative;margin:2px"><img src="${u}" width=270 height=480><div style="position:absolute;top:2px;left:4px;color:#0f0;font:bold 15px sans-serif;text-shadow:0 0 3px #000">${i} ${s} ${t.toFixed(1)}</div></div>`).join('')}</body>`);
await p.waitForTimeout(200); await p.screenshot({ path: out, fullPage: true }); await br.close(); console.log(out, imgs.length, 'shots of', shots.length);
