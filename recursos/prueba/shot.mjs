// node recursos/prueba/shot.mjs <salida-prefijo> "query1" "query2" ...   (desde la raíz del repo)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire(path.resolve('pieces/spuren/') + '/')('playwright');
const [out, ...qs] = process.argv.slice(2), root = process.cwd();
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json' };
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
await p.route('http://pieza/**', r => { const f = path.join(root, decodeURIComponent(new URL(r.request().url()).pathname));
  if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
  r.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) }); });
p.on('pageerror', e => console.log('pageerror:', e.message));
let i = 0;
for (const q of qs) { await p.goto((process.env.PAGE || 'http://pieza/recursos/prueba/index.html') + '?' + q); await p.waitForFunction('window.READY === true', null, { timeout: 180000 });
  await (await p.$('#stage')).screenshot({ path: `${out}_${i++}.jpg`, quality: 85 }); console.log('ok', q); }
await br.close();
