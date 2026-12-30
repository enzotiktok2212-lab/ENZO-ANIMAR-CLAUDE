// node render2.mjs <url> <outdir> <frameIni> <frameFin>   (fotogramas [ini, fin) a 30 fps; salta los que ya existen)
// node render2.mjs <url> <outdir> a-b,c-d,…               (varios tramos seguidos sin recargar la página)
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [url, out, a, b] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const R = b === undefined ? a.split(',').map(s => s.split('-').map(Number)) : [[+a, +b]];
const FPS = JSON.parse(fs.readFileSync('pieza.json')).fps ?? 30; let last = Date.now(); setInterval(() => { if (Date.now() - last > 300000) { console.log('parado: salgo para que me relancen'); process.exit(3); } }, 5000).unref();
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.message));
await p.goto(url); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
const t0 = Date.now(); let n = 0; last = t0;
for (const [x, y] of R) for (let f = x; f < y; f++) { const path = `${out}/f${String(f).padStart(5, '0')}.jpg`; if (fs.existsSync(path)) continue;
  const b64 = await p.evaluate(t => { window.renderAt(t); return document.querySelector('#stage canvas:not([style*="none"])').toDataURL('image/jpeg', .95).split(',')[1]; }, f / FPS);
  fs.writeFileSync(path + '.tmp', Buffer.from(b64, 'base64')); fs.renameSync(path + '.tmp', path); last = Date.now(); n++;   // de golpe: nunca queda un fotograma a medias
  if (n % 20 === 0) console.log(f, n, ((Date.now() - t0) / 1000).toFixed(0) + 's', ((Date.now() - t0) / 1000 / n).toFixed(1) + ' s/f'); }
await br.close();
