// node lab.mjs <escena> <out.png> [t] [pagina]
import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [n, out, t = '1', pg = 'lab.html'] = process.argv.slice(2);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('console:', m.text()); });
await p.goto('http://pieza/' + pg); await p.waitForFunction('window.__ready === true', null, { timeout: 120000 });
for (const [i, nn] of n.split(',').entries()) { await p.evaluate(([a, b]) => window.LAB(a, b), [nn, +t]); await (await p.$('#stage')).screenshot({ path: n.includes(',') ? out.replace('.png', `_${nn}.png`) : out }); }
await br.close();
