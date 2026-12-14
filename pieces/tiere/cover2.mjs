// node cover2.mjs [0] → renders/portada-1.png (index_cover.html; renderCover)
import { createRequire } from 'module'; import { serve } from './serve.mjs'; const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('pageerror:', e.message));
await serve(p, process.cwd()); await p.goto('http://pieza/index_cover.html?ss=' + (process.env.SS || 2) + '&ao=' + (process.env.AO || 1)); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
if (process.env.CVJ) await p.evaluate(j => Object.assign(window.CV, JSON.parse(j)), process.env.CVJ);
for (const v of (process.argv[2] ? process.argv[2].split(',').map(Number) : [0])) { await p.evaluate(v => window.renderCover(v), v); const b64 = await p.evaluate(() => document.querySelector('#stage canvas:not([style*="none"])').toDataURL('image/png').split(',')[1]); (await import('fs')).writeFileSync(`renders/portada-${v + 1}.png`, Buffer.from(b64, 'base64')); } await br.close();
