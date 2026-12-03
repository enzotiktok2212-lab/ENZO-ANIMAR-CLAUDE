import { createRequire } from 'module'; import { serve } from './serve.mjs'; const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.message)); await p.goto('http://pieza/index.html?ss=1&hq=0'); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
const shots = await p.evaluate('window.SHOTS');
for (let i = 0; i < shots.length; i++) { const [a, b] = shots[i]; const out = [];
  for (const f of [.15, .5, .85]) { const r = await p.evaluate(t => { window.renderAt(t); return window.AUDIT(); }, a + (b - a) * f); out.push(r); }
  console.log(JSON.stringify([i + 1, +a.toFixed(2), out.map(o => [o.r.map(x => x.join(':')).join(' '), o.big])])); }
await br.close();
