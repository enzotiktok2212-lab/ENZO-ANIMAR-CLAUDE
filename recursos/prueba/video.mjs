// node recursos/prueba/video.mjs <pagina> <salida.mp4> <segundos>   (desde la raíz)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { execSync } from 'child_process';
const { chromium } = createRequire(path.resolve('pieces/spuren/') + '/')('playwright');
const [page, out, secs] = process.argv.slice(2), root = process.cwd(), dir = out + '.frames'; fs.mkdirSync(dir, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.json': 'application/json' };
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
await p.route('http://pieza/**', r => { const f = path.join(root, decodeURIComponent(new URL(r.request().url()).pathname));
  if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' }); r.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) }); });
p.on('pageerror', e => console.log('pageerror:', e.message)); p.on('console', m => m.type() === 'error' && console.log('console:', m.text()));
await p.goto('http://pieza/recursos/prueba/' + page); await p.waitForFunction('window.READY === true', null, { timeout: 180000 });
const t0 = Date.now();
for (let f = 0; f < secs * 30; f++) { const b64 = await p.evaluate(t => { window.renderAt(t); return document.querySelector('#stage canvas').toDataURL('image/jpeg', .92).split(',')[1]; }, f / 30);
  fs.writeFileSync(`${dir}/f${String(f).padStart(4, '0')}.jpg`, Buffer.from(b64, 'base64')); if (f % 30 === 0) console.log(f, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
await br.close();
execSync(`ffmpeg -y -loglevel error -framerate 30 -i ${dir}/f%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 ${out}`);
console.log('hecho', out);
