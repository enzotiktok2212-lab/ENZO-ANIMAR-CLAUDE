// node tempo.mjs <ss> <dir> "t1,t2,…" : mide segundos por fotograma y guarda las capturas (para elegir la resolución interna)
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); const [ss, dir, L] = process.argv.slice(2); fs.mkdirSync(dir, { recursive: true });
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd()); p.on('pageerror', e => console.log('pageerror:', e.message));
await p.goto('http://pieza/index.html?ss=' + ss); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 }); const Z = [];
for (const t of L.split(',').map(Number)) { const t0 = Date.now(); const b = await p.evaluate(t => { window.renderAt(t); return document.querySelector('#stage canvas:not([style*="none"])').toDataURL('image/jpeg', .95).split(',')[1]; }, t); Z.push(((Date.now() - t0) / 1000).toFixed(1)); fs.writeFileSync(`${dir}/t${t.toFixed(2)}_${ss}.jpg`, Buffer.from(b, 'base64')); }
console.log('ss', ss, Z.join(' ')); await br.close();
