// node camdbg.mjs <url> "63,77" [frac]: posición de cámara (tras colisión) de cada plano
import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [url, list, frac = '.55'] = process.argv.slice(2);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
await p.goto(url); await p.waitForFunction('window.__ready === true', null, { timeout: 120000 });
const shots = await p.evaluate('window.SHOTS');
for (const n of list.split(',').map(Number)) { const [a, b] = shots[n - 1]; await p.evaluate(t => window.renderAt(t), a + (b - a) * +frac); console.log(n, JSON.stringify(await p.evaluate('window.CAM()'))); }
await br.close();
