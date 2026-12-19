// node cover.mjs [v,...] : escenas de portada (src/p/z_cover.js) a 2160×3840 sin texto -> renders/cov/c<v>.png + renders/cov/c<v>.json (puntos de interés)
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs'; const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.log('pageerror:', e.message)); p.on('console', m => console.log('console:', m.text())); await serve(p, process.cwd()); await p.goto('http://pieza/index.html?ss=2'); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
fs.mkdirSync('renders/cov', { recursive: true });
for (const v of (process.argv[2] ?? '0,1').split(',').map(Number)) { const r = await p.evaluate(v => { const pts = window.renderCover(v); const g = [...document.querySelectorAll('canvas')].sort((a, b) => b.width - a.width)[0]; return { pts, b64: g.toDataURL('image/png').split(',')[1] }; }, v);
  fs.writeFileSync(`renders/cov/c${v}.png`, Buffer.from(r.b64, 'base64')); fs.writeFileSync(`renders/cov/c${v}.json`, JSON.stringify(r.pts)); console.log('ok', v, JSON.stringify(r.pts)); } await br.close();
