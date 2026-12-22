// node nach.mjs <k> <P> : rellena los fotogramas que falten en renders/frames, repartidos entre P procesos
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); const [k, P] = process.argv.slice(2).map(Number), N = 3292;
const F = JSON.parse(fs.readFileSync('renders/faltan.json')).filter((_, i) => i % P === k);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd()); p.on('pageerror', e => console.log('pageerror:', e.message));
await p.goto('http://pieza/index.html'); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
for (const f of F) { const path = `renders/frames/f${String(f).padStart(5, '0')}.jpg`; if (fs.existsSync(path)) continue; const b = await p.evaluate(t => { window.renderAt(t); return document.querySelector('#stage canvas:not([style*="none"])').toDataURL('image/jpeg', .95).split(',')[1]; }, f / 30); fs.writeFileSync(path, Buffer.from(b, 'base64')); }
await br.close();
