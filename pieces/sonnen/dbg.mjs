import { createRequire } from 'module'; import { serve } from './serve.mjs'; const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd()); await p.goto('http://pieza/index.html?ss=1&ao=0'); await p.waitForFunction('window.__ready === true', null, { timeout: 200000 });
console.log(JSON.stringify(await p.evaluate(process.argv[2]))); await br.close();
