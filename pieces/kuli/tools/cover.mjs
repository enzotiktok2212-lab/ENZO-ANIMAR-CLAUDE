// the kuli cover: its own composition. Free space above and below (TikTok UI); everything inside the 3:4 band (layout y 240–1680).
// The scribbled sheet with your pen in the middle, your friend grinning on the left, you in shock on the right, "2 JAHRE?" above, "für 1 Cent" below.
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] || 'renders/kuli-cover.png';
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } });
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(() => {
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, cam: [[0, 540, 960, 1]],
    draw() {
      setClassroom({ blur: 12 }); ctx.fillStyle = 'rgba(10,8,24,0.45)'; ctx.fillRect(-700, -400, 2500, 2900);
      glow(540, 1000, 640, '#ffb347', 0.35);
      // you, shocked, right; your friend, sly, left — both waist-up, cut off at the bottom of the band
      char('du', 860, 1960, 1.12, { pose: [[0, 'headGrab']], emo: [[0, 'shock']], look: [-0.7, 0.2], extras: { sweat: 1 } });
      char('kumpel', 220, 1970, 1.12, { pose: [[0, 'scribble']], emo: [[0, 'sly']], look: [0.7, 0.2], extras: { cap: 1 } });
      // the sheet with the scribble and your pen on top
      sheet(540, 960, 0.62, { rot: -0.06, scrib: 1 }); kPen(615, 1045, 0.62, -0.7);
      // fade the empty bands so they stay calm
      let g = ctx.createLinearGradient(0, 1560, 0, 1920); g.addColorStop(0, 'rgba(10,8,24,0)'); g.addColorStop(0.35, 'rgba(10,8,24,0.92)'); g.addColorStop(1, '#0a0818'); ctx.fillStyle = g; ctx.fillRect(-700, 1560, 2500, 1400);
      g = ctx.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#0a0818'); g.addColorStop(0.6, 'rgba(10,8,24,0.9)'); g.addColorStop(1, 'rgba(10,8,24,0)'); ctx.fillStyle = g; ctx.fillRect(-700, -400, 2500, 730);
    },
    ui() {
      ctx.save(); ctx.translate(540, 400); ctx.rotate(-0.035); fillRR(-470 + 10, -92 + 14, 940, 184, 30, 'rgba(0,0,0,0.5)'); fillRR(-470, -92, 940, 184, 30, '#ff2e4d');
      tText('2 JAHRE KNAST?', 0, 4, 112, { color: '#ffffff', stroke: '#7a0012', strokeW: 12, maxW: 900 }); ctx.restore();
      ctx.save(); ctx.translate(540, 540); ctx.rotate(-0.035); tText('WEGEN EINEM KULI 🖊️', 0, 0, 70, { color: '#ffd23f', stroke: '#0b0912', strokeW: 16, maxW: 960 }); ctx.restore();
      fact('ES GEHT UM 1 CENT', 0, 540, 1530, { size: 68, bg: '#d9a520', fg: '#141026', rot: -0.03 });
      tText('§ 303 StGB', 540, 640, 50, { color: '#ffffff', stroke: '#0b0912', strokeW: 12 });
    } });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(0.6); return document.getElementById('c').toDataURL('image/png'); });
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
