// the cover: its own composition (not a frame of the film): Jonas on his cash (10 MIO. SOFORT) vs Kevin with a giant
// 5-cent coin (5 CENT / SEK.), the golden Lambo with a bow in the middle, "10 JAHRE" big. Everything inside the 3:4 crop.
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] || 'renders/zehn-cover.png';
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } });
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(() => {
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, cam: [[0, 540, 960, 1]],
    draw() {
      // two halves: green money (left) vs copper cents (right), split by a slanted line
      ctx.save(); ctx.beginPath(); ctx.moveTo(-600, -400); ctx.lineTo(620, -400); ctx.lineTo(460, 2400); ctx.lineTo(-600, 2400); ctx.closePath(); ctx.clip(); rays('#0f5a2a', '#24a24c', { cy: 900, spin: 0 }); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.moveTo(620, -400); ctx.lineTo(1700, -400); ctx.lineTo(1700, 2400); ctx.lineTo(460, 2400); ctx.closePath(); ctx.clip(); rays('#6a3010', '#c8743a', { cy: 900, spin: 0 }); ctx.restore();
      line(620, -400, 460, 2400, 16, '#ffffff');
      cashMountain(270, 1330, 0.55, 1);
      jn(270, 1260, 0.62, { pose: [[0, 'cheer']], emo: [[0, 'laugh']] });
      glow(820, 860, 300, '#ffd0a0', 0.4); cent5(820, 860, 160, { sx: 1 });
      kv(820, 1500, 0.62, { pose: [[0, 'armsCross']], emo: [[0, 'smug']] });
      glow(540, 1380, 520, '#ffd23f', 0.45); supercar(540, 1490, 0.72, { col: '#ffb800' }); bigBow(540, 1360, 0.8);
    },
    ui() {
      tText('10 JAHRE', 540, 400, 140, { color: '#ffffff', stroke: '#1b0f2e', strokeW: 26 });
      fact('10 MIO. SOFORT', 0, 270, 590, { size: 58, bg: '#18a34a', rot: -0.05 });
      fact('5 CENT / SEK.', 0, 820, 620, { size: 58, bg: '#e8742a', rot: 0.04 });
      tText('VS', 540, 1000, 110, { color: '#ffe14d', stroke: '#e8262f', strokeW: 30 });
      fact('WER HAT MEHR? 🤔', 0, 540, 1600, { size: 60, bg: '#1b1530', rot: -0.03 });
    } });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(0.9); return document.getElementById('c').toDataURL('image/png'); });
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
