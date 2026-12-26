// the anfassen cover: Kevin behind a red G-class that turns to gold from the exact spot his bare finger touches; night-blue stage so red, gold and the white title stand out.
// The title is drawn on the finished picture (after the scene's light and bloom), so its colours stay pure. Everything that matters sits in the 3:4 band (layout y 240–1680).
// usage: node tools/cover.mjs [out.png] [--guides]
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'renders/anfassen-cover.png', guides = process.argv.includes('--guides');
const font = fs.readFileSync('fonts/LilitaOne-Regular.ttf').toString('base64');
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } });
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(async ([font, guides]) => {
  const ff = new FontFace('Lilita', `url(data:font/ttf;base64,${font})`); await ff.load(); document.fonts.add(ff);
  const HX = 725, HY = 1112;   // where the finger touches the roof
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, fg: false, cam: [[0, 540, 960, 1.0]],
    draw() {
      light('#0a1a5e', '#ffffff', '#ffd98a', 0.9, 0.1);
      const bg = ctx.createRadialGradient(560, 980, 80, 560, 980, 1250); bg.addColorStop(0, '#3f8dff'); bg.addColorStop(0.45, '#1b45c8'); bg.addColorStop(1, '#0a1250'); ctx.fillStyle = bg; ctx.fillRect(-700, -700, 2500, 3400);
      for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; ctx.fillStyle = 'rgba(120,190,255,0.16)'; ctx.beginPath(); ctx.moveTo(560, 980); ctx.lineTo(560 + Math.cos(a) * 2200, 980 + Math.sin(a) * 2200); ctx.lineTo(560 + Math.cos(a + 0.15) * 2200, 980 + Math.sin(a + 0.15) * 2200); ctx.fill(); }
      const fl = ctx.createLinearGradient(0, 1500, 0, 1860); fl.addColorStop(0, '#16339a'); fl.addColorStop(1, '#070c38'); ctx.fillStyle = fl; ctx.fillRect(-700, 1520, 2500, 900);
      kv(385, 2160, 1.82, { noShadow: true, enter: false, pose: [[0, { la: [0.75, -2.15], ra: [0.75, -2.15], hl: 'fist', hr: 'fist', tilt: -0.07 }]], emo: [[0, { eye: 1.28, brow: 0.35, browA: -0.1, smile: 1, open: 0.7, wide: 1.25, teeth: 1 }]], look: [0.7, 0.5], turn: 0.2 });
      const car = () => benz(515, 1610, 1.0, { col: '#f01828' }); car();
      ctx.save(); ctx.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, r = 400 + 26 * Math.sin(a * 9); ctx.lineTo(HX + 40 + Math.cos(a) * r, HY + 60 + Math.sin(a) * r * 1.5); } ctx.clip(); goldize(() => benz(515, 1610, 1.0, { col: '#8a8a8a' }), 1, HX, HY, 1300); ctx.restore();
      const dk = ctx.createLinearGradient(0, 1600, 0, 1800); dk.addColorStop(0, 'rgba(6,10,50,0)'); dk.addColorStop(1, 'rgba(6,10,50,0.96)'); ctx.fillStyle = dk; ctx.fillRect(-700, 1600, 2500, 900);
      bigHand(868, 650, 5.6, 0.16, { shape: 'point', side: 1 });
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.13, r = i % 2 ? 190 : 130; line(HX + Math.cos(a) * 66, HY + Math.sin(a) * 66, HX + Math.cos(a) * r, HY + Math.sin(a) * r, i % 2 ? 14 : 10, '#fff3a0'); }
      for (const [x, y, z] of [[610, 1360, 46], [960, 1350, 40], [560, 1475, 34]]) sparkle(x, y, z, '#ffffff', 0.1);
      sparkle(HX, HY, 84, '#ffffff', 0.2);
    },
    ui() {} });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(1.2);
  const src = document.getElementById('c'), cv = document.createElement('canvas'); cv.width = src.width; cv.height = src.height; const g = cv.getContext('2d');
  g.filter = 'saturate(1.18) contrast(1.06)'; g.drawImage(src, 0, 0); g.filter = 'none'; g.scale(cv.width / 1080, cv.width / 1080);
  function title(str, x, y, size, top, bottom, rot, mx) {
    g.save(); g.translate(x, y); g.rotate(rot); g.font = `${size}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const mw = g.measureText(str).width; if (mw > mx) g.scale(mx / mw, mx / mw);
    g.strokeStyle = '#050a2c'; g.lineWidth = size * 0.2; for (let k = 22; k >= 0; k -= 2) g.strokeText(str, 0, k);
    g.fillStyle = bottom; for (let k = 9; k > 0; k--) g.fillText(str, 0, k); g.fillStyle = top; g.fillText(str, 0, 0); g.restore();
  }
  title('ANFASSEN', 540, 362, 226, '#ffffff', '#b9c6e8', -0.03, 960);
  title('= DEINS!', 400, 548, 194, '#ffe100', '#f08a00', -0.03, 700);
  if (guides) { g.fillStyle = 'rgba(255,0,0,0.25)'; g.fillRect(0, 0, 1080, 240); g.fillRect(0, 1680, 1080, 240); }
  return cv.toDataURL('image/png'); }, [font, guides]);
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
