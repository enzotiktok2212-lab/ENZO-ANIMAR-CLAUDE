// node shot.mjs out.jpg t1 t2 ...  → fotogramas sueltos de test.html en una tira
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs'; import { execSync } from 'child_process';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, ...ts] = process.argv.slice(2); const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd()); p.on('pageerror', e => console.log('pageerror:', e.message));
await p.goto('http://pieza/' + (process.env.PAGE || 'test.html') + '?ss=1&ao=0'); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
const L = []; for (const [i, t] of ts.entries()) { const b64 = await p.evaluate(t => { window.renderAt(t); return document.querySelector('#stage canvas:not([style*="none"])').toDataURL('image/jpeg', .85).split(',')[1]; }, +t); const f = `/tmp/_s${i}.jpg`; fs.writeFileSync(f, Buffer.from(b64, 'base64')); L.push(f); }
await br.close(); execSync(`ffmpeg -v error -y ${L.map(f => '-i ' + f).join(' ')} -filter_complex "${L.map((_, i) => `[${i}]`).join('')}hstack=${L.length},scale=${Math.min(3000, L.length * 400)}:-1" ${out}`);
