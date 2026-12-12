// node st2.mjs <t> <expr> : evalúa una expresión tras renderAt(t)
import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.stack));
await p.goto('http://pieza/index.html?ss=1'); await p.waitForFunction('window.__ready === true', null, { timeout: 200000 });
console.log(await p.evaluate(([t, e]) => { window.renderAt(+t); return JSON.stringify(eval(e)); }, process.argv.slice(2)));
await br.close();
