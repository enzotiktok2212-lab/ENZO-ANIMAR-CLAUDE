// node cover.mjs out.png "<js hook>" t [query] : captura de portada (calidad alta, sin subtítulos)
import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, js, t, q] = process.argv.slice(2);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.message)); p.on('console', m => { if (m.text().startsWith('DBG')) console.log(m.text()); });
await p.goto('http://pieza/' + (process.env.PAGE || 'index.html') + '?nocap=1&dof=0&' + (q || 'ss=1&ao=0')); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
await p.evaluate(([t, js]) => { window.__HOOK = new Function(js); window.renderAt(+t); }, [t, js]);
await (await p.$('#stage')).screenshot({ path: out }); await br.close();
