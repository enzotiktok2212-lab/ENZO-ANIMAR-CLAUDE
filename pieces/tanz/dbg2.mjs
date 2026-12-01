import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', e => console.log('pageerror:', e.message)); await p.goto('http://pieza/index.html?ss=1&ao=0'); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
console.log(await p.evaluate(src => eval(src), process.argv[2])); await br.close();
