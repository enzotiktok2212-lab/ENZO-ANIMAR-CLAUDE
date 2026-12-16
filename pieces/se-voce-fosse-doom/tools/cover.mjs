import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'fs'; import path from 'path';
const root = path.dirname(path.dirname(new URL(import.meta.url).pathname)); const out = process.argv[2] || root + '/capa.png';
const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('file://' + root + '/index.html'); await p.evaluate(() => window.ready);
const u = await p.evaluate(() => { drawCover(); return document.getElementById('c').toDataURL('image/png'); });
fs.writeFileSync(out, Buffer.from(u.split(',')[1], 'base64')); await b.close(); console.log(out);
