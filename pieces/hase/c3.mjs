// node c3.mjs out.png '<json de ajustes para window.__CP>' [query] : captura la portada 3 (src/cover/hase3.js) sin subtítulos
import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, js, q] = process.argv.slice(2);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.message));
await p.goto('http://pieza/index_cover.html?nocap=1&dof=0&' + (q || 'ss=1&ao=0')); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
await p.evaluate(js => { Object.assign(window.__CP, JSON.parse(js || '{}')); window.renderAt(200); }, js);
await (await p.$('#stage')).screenshot({ path: out }); await br.close();
