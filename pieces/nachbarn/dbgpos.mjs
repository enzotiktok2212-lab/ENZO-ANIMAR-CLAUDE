import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
await p.goto('http://pieza/index.html?ss=1'); await p.waitForFunction('window.__ready === true', null, { timeout: 200000 });
for (const t of process.argv.slice(2)) console.log(t, await p.evaluate(t => { window.renderAt(+t); const D = window.DBG; const h = D.hp(D.ich); const r = D.ich.root; return JSON.stringify({ head: [h.x, h.y, h.z].map(v => +v.toFixed(2)), root: [r.position.x, r.position.y, r.position.z].map(v => +v.toFixed(2)), vis: r.visible, cam: [D.camera.position.x, D.camera.position.y, D.camera.position.z].map(v => +v.toFixed(1)) }); }, t));
await br.close();
