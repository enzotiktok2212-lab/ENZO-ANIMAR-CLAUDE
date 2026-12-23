// node lab.mjs guion.js outdir — guion: async (foto) => {...} con foto(nombre, w, h, pos, tgt, fov)
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1200, height: 1200 } }); p.on('pageerror', e => console.log('pageerror:', e.message)); p.on('console', m => { if (m.type() === 'error') console.log(m.text().slice(0, 300)); });
await serve(p, process.cwd()); await p.goto('http://pieza/' + (process.argv[4] || 'lab.html')); await p.waitForFunction('window.__ready === true', null, { timeout: 200000 }); fs.mkdirSync(process.argv[3], { recursive: true });
const L = await p.evaluate(fs.readFileSync(process.argv[2], 'utf8')); for (const [n, d] of L) fs.writeFileSync(`${process.argv[3]}/${n}.jpg`, Buffer.from(d.split(',')[1], 'base64')); await br.close();
