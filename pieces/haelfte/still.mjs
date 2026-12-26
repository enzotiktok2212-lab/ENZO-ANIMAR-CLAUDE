// node still.mjs <query> <salida.png> t1,t2,…   hoja de fotogramas sueltos (revisión)
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs'; import { execFileSync } from 'child_process';
const { chromium } = createRequire(import.meta.url)('playwright'); const [q, out, ts] = process.argv.slice(2), T = ts.split(',').map(Number);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => { console.log('ERR', e.message, (e.stack || '').slice(0, 300)); process.exit(1); }); p.on('console', m => { if (m.type() === 'error') console.log(m.text().slice(0, 300)); });
await p.goto('http://pieza/probe.html?' + q); await p.waitForFunction('window.__ready', null, { timeout: 110000 }); const f = []; const t0 = Date.now();
for (const t of T) { const b = await p.evaluate(t => { window.renderAt(t); return document.querySelector('#stage canvas').toDataURL('image/jpeg', .92).split(',')[1]; }, t); const n = `${out}.${t}.jpg`; fs.writeFileSync(n, Buffer.from(b, 'base64')); f.push(n); }
console.log(((Date.now() - t0) / 1000 / T.length).toFixed(1), 's/f'); await br.close();
execFileSync('ffmpeg', ['-v', 'error', '-y', ...f.flatMap(x => ['-i', x]), '-filter_complex', f.map((_, i) => `[${i}]scale=480:-1[a${i}]`).join(';') + ';' + f.map((_, i) => `[a${i}]`).join('') + `hstack=${f.length}`, out]); f.forEach(x => fs.unlinkSync(x));
