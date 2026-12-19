// node cvtry.mjs v '[[cam],[target],fov]' ... : pruebas rápidas de encuadre de portada (ss=1) -> /tmp/.../try_v_i.jpg
import { createRequire } from 'module'; import fs from 'fs'; import { serve } from './serve.mjs'; const { chromium } = createRequire(import.meta.url)('playwright');
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
await serve(p, process.cwd()); await p.goto('http://pieza/index.html?ss=1'); await p.waitForFunction('window.__ready === true', null, { timeout: 300000 });
const v = +process.argv[2]; const out = process.env.OUT;
for (const [i, c] of process.argv.slice(3).entries()) { const r = await p.evaluate(([v, c]) => { window.__cam = JSON.parse(c); const pts = window.renderCover(v); const g = [...document.querySelectorAll('canvas')].sort((a, b) => b.width - a.width)[0]; return { pts, b64: g.toDataURL('image/jpeg', .8).split(',')[1] }; }, [v, c]);
  fs.writeFileSync(`${out}/try_${v}_${i}.jpg`, Buffer.from(r.b64, 'base64')); console.log(i, c, JSON.stringify(r.pts)); } await br.close();
