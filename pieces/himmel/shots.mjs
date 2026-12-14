// node shots.mjs out.jpg t1 t2 ... : hoja con los instantes (ss=1, sin AO)
import { createRequire } from 'module'; import { serve } from './serve.mjs'; import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, ...ts] = process.argv.slice(2);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.message, e.stack)); p.on('console', m => console.log('console:', m.text().slice(0, 300))); p.on('requestfailed', r => console.log('failed', r.url()));
await p.goto('http://pieza/index.html?ss=1&ao=0' + (process.env.Q || '')); await p.waitForFunction('window.__ready === true', null, { timeout: 120000 });
const el = await p.$('#stage'); const fsn = [];
for (const [i, t] of ts.entries()) { await p.evaluate(t => window.renderAt(+t), t); const f = `${out}_${i}.png`; await el.screenshot({ path: f }); fsn.push(f); }
await br.close();
const { execSync } = await import('child_process'); execSync(`python3 -c "
import sys;from PIL import Image
fs=sys.argv[1:];S=Image.new('RGB',(270*min(5,len(fs)),480*((len(fs)+4)//5)))
for j,f in enumerate(fs):S.paste(Image.open(f).convert('RGB').resize((270,480)),((j%5)*270,(j//5)*480))
S.save('${out}',quality=85)" ${fsn.join(' ')}`); fsn.forEach(f => fs.unlinkSync(f));
