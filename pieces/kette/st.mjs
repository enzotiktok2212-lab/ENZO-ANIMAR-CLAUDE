// node st.mjs <t...> : evalúa renderAt(t) y muestra la pila si falla
import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.stack));
await p.goto('http://pieza/index.html?ss=1'); await p.waitForFunction('window.__ready === true', null, { timeout: 200000 });
for (const t of process.argv.slice(2)) console.log(t, await p.evaluate(t => { try { window.renderAt(+t); return 'ok'; } catch (e) { return e.stack; } }, t));
await br.close();
