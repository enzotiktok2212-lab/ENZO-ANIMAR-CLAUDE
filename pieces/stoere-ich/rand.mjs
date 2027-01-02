// Márgenes de TODO lo que importa (obligatorios + gigante, protagonistas y manos, con «+»): avisa si algo se sale del cuadro o casi (x < .012, x > .988, y < .012) o pisa los subtítulos.
// uso: node rand.mjs "1-14,20"|all [".1,.3,.5,.7,.9"] [parte/total]
import { createRequire } from 'module'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'); const [list = 'all', fr = '.1,.3,.5,.7,.9', part = '0/1'] = process.argv.slice(2);
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); await serve(p, process.cwd());
p.on('pageerror', async e => { console.log('pageerror:', e.message); await br.close(); process.exit(1); });
await p.goto('http://pieza/index.html?ss=.5'); await p.waitForFunction('window.__ready === true', null, { timeout: 200000 }); await p.evaluate('window.ALLES = 1'); const S = await p.evaluate('window.SHOTS'); const [a, b] = part.split('/').map(Number);
const ns = (list === 'all' ? S.map((_, i) => i + 1) : list.split(',').flatMap(x => { const [u, v] = x.split('-').map(Number); return Array.from({ length: (v || u) - u + 1 }, (_, i) => u + i); })).filter((_, i) => i % b === a);
for (const n of ns) { const [t0, t1] = S[n - 1], out = []; for (const k of fr.split(',').map(Number)) { const r = await p.evaluate(t => { try { return window.pruefe(t).E; } catch (e) { return [{ name: 'ERR ' + e.message }]; } }, t0 + (t1 - t0) * k);
  for (const q of r) { if (!q.box) { if (q.name?.startsWith('ERR')) out.push(q.name); continue; } const [x0, y0, x1, y1] = q.box, m = []; if (x0 < .012) m.push('IZQ ' + x0); if (x1 > .988) m.push('DER ' + x1); if (y0 < .012) m.push('ARR ' + y0); if (y1 > .988) m.push('ABA ' + y1); if (q.cap > .04) m.push('SUBT ' + q.cap); if (m.length) out.push(`${k} ${q.name}: ${m.join(' ')} (fuera ${q.aus}, visible ${q.sicht})`); } }
  console.log(`P${n} ${out.length ? '\n   ' + out.join('\n   ') : 'bien'}`); }
await br.close();
