// the immer cover: Jonas in shock, buried to the chest in 1-cent coins that keep falling; magenta stage.
// The title is drawn on the finished picture (after the scene's light and bloom), so its colours stay pure. Everything that matters sits in the 3:4 band (layout y 240–1680).
// usage: node tools/cover.mjs [out.png] [--guides]
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'renders/immer-cover.png', guides = process.argv.includes('--guides');
const font = fs.readFileSync('fonts/LuckiestGuy-Regular.ttf').toString('base64');
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } });
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(async ([font, guides]) => {
  const ff = new FontFace('Luckiest', `url(data:font/ttf;base64,${font})`); await ff.load(); document.fonts.add(ff);
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, fg: false, cam: [[0, 540, 960, 1.0]],
    draw() {
      light('#2a0838', '#fff4e0', '#ffd08a', 0.95, 0.1);
      withBlur(5, () => { const bg = ctx.createRadialGradient(540, 900, 60, 540, 900, 1250); bg.addColorStop(0, '#ff5fb0'); bg.addColorStop(0.4, '#b01e86'); bg.addColorStop(1, '#2c0640'); ctx.fillStyle = bg; ctx.fillRect(-700, -700, 2500, 3400); });
      ctx.fillStyle = 'rgba(60,4,70,0.35)'; ctx.fillRect(-700, -700, 2500, 3400); glow(540, 1120, 720, '#ffb060', 0.65);
      for (const [x, y, r, p, q] of [[110, 800, 64, 0.5, 0.3], [965, 800, 74, 1.0, -0.3], [235, 760, 38, 1.2, 0], [850, 750, 38, 0.7, 0.4]]) { ctx.save(); ctx.globalAlpha = 0.25; for (let k = 1; k < 5; k++) spinCent(x, y - k * r * 0.5, r * (1 - k * 0.06), p, q); ctx.restore(); spinCent(x, y, r, p, q); }
      jn(540, 2085, 1.55, { noShadow: true, enter: false, noLegs: true, pose: [[0, { la: [1.25, 1.5], ra: [1.25, 1.5], hl: 'open', hr: 'open', tilt: -0.05 }]], emo: [[0, 'shock']], look: [0, 0.9] });
      heap(540, 2060, 1700, 700, { r: 62, seed: 8, p: 0.7 });
      for (const [x, y, z] of [[250, 1470, 60], [800, 1500, 74], [540, 1560, 50]]) sparkle(x, y, z, '#ffffff', 0.1);
    },
    ui() {} });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(1.2);
  const src = document.getElementById('c'), cv = document.createElement('canvas'); cv.width = src.width; cv.height = src.height; const g = cv.getContext('2d');
  g.filter = 'saturate(1.18) contrast(1.06)'; g.drawImage(src, 0, 0); g.filter = 'none'; g.scale(cv.width / 1080, cv.width / 1080);
  function title(str, x, y, size, top, bottom, rot, mx) {
    g.save(); g.translate(x, y); g.rotate(rot); g.font = `${size}px Luckiest`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const mw = g.measureText(str).width; if (mw > mx) g.scale(mx / mw, mx / mw);
    g.strokeStyle = '#22042e'; g.lineWidth = size * 0.2; for (let k = 22; k >= 0; k -= 2) g.strokeText(str, 0, k);
    g.fillStyle = bottom; for (let k = 9; k > 0; k--) g.fillText(str, 0, k); g.fillStyle = top; g.fillText(str, 0, 0); g.restore();
  }
  title('1 CENT', 540, 398, 226, '#ffe100', '#e88400', -0.03, 860);
  title('FÜR IMMER?', 540, 584, 158, '#ffffff', '#c9b4ea', -0.03, 900);
  if (guides) { g.fillStyle = 'rgba(255,0,0,0.25)'; g.fillRect(0, 0, 1080, 240); g.fillRect(0, 1680, 1080, 240); }
  return cv.toDataURL('image/png'); }, [font, guides]);
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
