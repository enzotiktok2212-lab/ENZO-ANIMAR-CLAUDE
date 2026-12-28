// fast resumable frame export: node tools/render90.mjs <worker k> <workers n> [from] [to] -> frames/f00000.jpg (quality 0.98); frames that exist are kept
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import path from 'node:path'; import fs from 'node:fs';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const [k, n, from = 0, to = 8028] = process.argv.slice(2).map(Number), BL = +(process.env.BL || 90); fs.mkdirSync('frames', { recursive: true });
let b, p; const page = path.resolve(process.env.PAGE || 'index.html'); const open = async () => { if (b) await b.close(); b = await pw.chromium.launch(); p = await b.newPage(); p.setDefaultTimeout(0); p.on('pageerror', (e) => console.error('PAGE ERROR', e.message)); await p.goto('file://' + page); await p.waitForFunction(() => window.renderFrame); }; await open();
let done = 0, t0 = Date.now(); for (let blk = 0; blk * BL < to; blk++) { if (blk % n !== k) continue; if (done && done % (BL * 8) === 0) await open();
  for (let i = Math.max(from, blk * BL); i < Math.min(to, (blk + 1) * BL); i++) { const f = `frames/f${String(i).padStart(5, '0')}.jpg`; if (fs.existsSync(f)) continue;
    const d = await p.evaluate((t) => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.98).slice(23); }, i / 90); fs.writeFileSync(f + '.tmp', Buffer.from(d, 'base64')); fs.renameSync(f + '.tmp', f); if (++done % 30 === 0) console.log(done, Math.round((Date.now() - t0) / done), 'ms/frame'); } }
console.log('worker', k, 'finished', done, 'frames in', Math.round((Date.now() - t0) / 1000), 's'); await b.close();
