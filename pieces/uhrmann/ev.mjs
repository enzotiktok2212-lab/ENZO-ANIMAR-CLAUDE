// node ev.mjs out.png "<js antes de cada captura>" t1 t2 … : capturas con código de depuración (ss=1, sin AO)
import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, js, ...ts] = process.argv.slice(2);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.message)); p.on('console', m => { if (m.text().startsWith('DBG')) console.log(m.text()); });
await p.goto('http://pieza/index.html?ss=1&ao=0' + (process.env.Q || '') + ''); await p.waitForFunction('window.__ready === true', null, { timeout: 200000 });
const el = await p.$('#stage');
for (const [i, t] of ts.entries()) { await p.evaluate(([t, js]) => { window.__HOOK = new Function(js); window.renderAt(+t); }, [t, js]); await el.screenshot({ path: out.replace('.png', `_${i}.png`) }); }
await br.close();
