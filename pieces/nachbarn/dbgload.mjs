import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.stack)); p.on('console', m => console.log('console:', m.text().slice(0, 300)));
p.on('requestfailed', r => console.log('fail', r.url()));
p.on('response', r => { if (r.status() >= 400) console.log('404', r.url()); });
await p.goto('http://pieza/index.html?ss=1'); try { await p.waitForFunction('window.__ready === true', null, { timeout: 90000 }); console.log('READY'); } catch (e) { console.log('timeout'); }
await br.close();
