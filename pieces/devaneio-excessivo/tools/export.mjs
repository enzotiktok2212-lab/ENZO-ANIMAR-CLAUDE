// node tools/export.mjs [workers=4] [from=0] [to=end]  → renders/seg_k.mp4 (video only), then concat → renders/video.mp4
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn, execSync } from 'child_process'; import fs from 'fs'; import path from 'path';
const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const [nw = 4, f0 = 0, f1 = -1] = process.argv.slice(2).map(Number);
fs.mkdirSync(root + '/renders', { recursive: true });
const br = await chromium.launch({ args: ['--disable-gpu-vsync'] });
const p0 = await br.newPage(); await p0.goto('file://' + root + '/index.html'); await p0.evaluate(() => window.ready);
const total = await p0.evaluate(() => Math.round(DURATION * FPS)); await p0.close();
const end = f1 > 0 ? f1 : total, per = Math.ceil((end - f0) / nw);
const t0 = Date.now();
async function worker(k) {
  const a = f0 + k * per, b = Math.min(end, a + per); if (a >= b) return;
  const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } }); pg.on('pageerror', (e) => console.log('ERR', e.message));
  await pg.goto('file://' + root + '/index.html'); await pg.evaluate(() => window.ready);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', root + `/renders/seg_${String(k).padStart(2, '0')}.mp4`]);
  for (let f = a; f < b; f++) {
    const b64 = await pg.evaluate((f) => { window.renderFrame(f); return document.getElementById('c').toDataURL('image/jpeg', 0.95).split(',')[1]; }, f);
    if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
    if (k === 0 && (f - a) % 150 === 0) console.log(`w0 ${f - a}/${b - a}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await pg.close();
}
await Promise.all(Array.from({ length: nw }, (_, k) => worker(k)));
await br.close();
const segs = fs.readdirSync(root + '/renders').filter((f) => /^seg_\d+\.mp4$/.test(f)).sort();
fs.writeFileSync(root + '/renders/list.txt', segs.map((s) => `file '${s}'`).join('\n'));
execSync(`ffmpeg -y -v error -f concat -safe 0 -i ${root}/renders/list.txt -c copy ${root}/renders/video.mp4`);
console.log('done', ((Date.now() - t0) / 1000).toFixed(0), 's');
