// node grab.mjs t1,t2,... : fotogramas limpios (sin subtítulos ni insignias) a 2160×3840 para montar portadas -> renders/cov/g<t>.png
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs'; const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.log('pageerror:', e.message)); await serve(p, process.cwd()); await p.goto('http://pieza/index.html?ss=2'); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
for (const t of process.argv[2].split(',').map(Number)) { const b64 = await p.evaluate(t => { window.renderAt(t); const cs = [...document.querySelectorAll('canvas')]; const g = cs.find(c => c.getContext && c.width > 1080 && !c.getContext('2d')) || cs.sort((a, b) => b.width - a.width)[0]; return g.toDataURL('image/png').split(',')[1]; }, t);
  fs.writeFileSync(`renders/cov/g${t}.png`, Buffer.from(b64, 'base64')); console.log('ok', t); } await br.close();
