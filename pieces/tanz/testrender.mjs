// node testrender.mjs out a b  → fotogramas de test.html
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, a, b] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.message)); p.on('console', m => { if (/ready|rror/.test(m.text())) console.log(m.text()); });
await p.goto('http://pieza/test.html?ss=1&ao=0'); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
console.log('DUR', await p.evaluate(() => window.DUR));
for (let f = +a; f < +b; f++) { const path = `${out}/f${String(f).padStart(5, '0')}.jpg`; if (fs.existsSync(path)) continue;
  const b64 = await p.evaluate(t => { window.renderAt(t); return document.querySelector('#stage canvas').toDataURL('image/jpeg', .9).split(',')[1]; }, f / 30); fs.writeFileSync(path, Buffer.from(b64, 'base64')); }
await br.close();
