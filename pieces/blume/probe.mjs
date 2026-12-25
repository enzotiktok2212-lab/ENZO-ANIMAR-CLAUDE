// node probe.mjs <salida> <variantes.json [{n,t,q}]> [parte/total] : prueba variantes de un plano (window.PQ) en una sola carga
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); const [out, vf, part = '0/1'] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const [a, b] = part.split('/').map(Number);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd()); p.on('pageerror', e => console.log('pageerror', e.message));
await p.goto('http://pieza/index.html?ss=1&ao=0'); await p.waitForFunction('window.__ready === true', null, { timeout: 200000 }); const el = await p.$('#stage');
for (const [i, v] of JSON.parse(fs.readFileSync(vf)).entries()) { if (i % b !== a) continue; const e = await p.evaluate(v => { try { window.PQ = v.q; window.renderAt(v.t); return ''; } catch (e) { return e.message; } }, v); if (e) console.log(v.n, e); await el.screenshot({ path: `${out}/s${v.n}.jpg`, type: 'jpeg', quality: 88 }); }
await br.close();
