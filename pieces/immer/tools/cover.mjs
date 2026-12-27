// the immer cover: Jonas with his open case of millions stares in shock at the single glowing cent Kevin holds up; each in his own room (blurred), split by a slanted line.
// The title is drawn on the finished picture (after the scene's light and bloom), so its colours stay pure. Everything that matters sits in the 3:4 band (layout y 240–1680).
// usage: node tools/cover.mjs [out.png] [--guides]
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'renders/immer-cover.png', guides = process.argv.includes('--guides');
const font = fs.readFileSync('fonts/BowlbyOne-Regular.ttf').toString('base64');
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } });
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(async ([font, guides]) => {
  const ff = new FontFace('Bowlby', `url(data:font/ttf;base64,${font})`); await ff.load(); document.fonts.add(ff);
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, fg: false, cam: [[0, 540, 960, 1.0]],
    draw() {
      const half = (pts, fn) => { ctx.save(); ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip(); fn(); ctx.restore(); };
      const L = [[-10, -10], [640, -10], [440, 1930], [-10, 1930]], R = [[640, -10], [1090, -10], [1090, 1930], [440, 1930]];
      half(L, () => { ctx.save(); ctx.translate(-250, 60); setSalon({ blur: 9, noLamp: 1 }); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = '#1a9a68'; ctx.fillRect(-10, -10, 1100, 1950); ctx.restore(); ctx.fillStyle = 'rgba(0,70,50,0.42)'; ctx.fillRect(-10, -10, 1100, 1950); glow(270, 1000, 660, '#a8ff8a', 0.75); });
      half(R, () => { ctx.save(); ctx.translate(250, 60); setAttic1({ blur: 9 }); ctx.restore(); ctx.fillStyle = 'rgba(70,10,150,0.38)'; ctx.fillRect(-10, -10, 1100, 1950); glow(800, 980, 640, '#ff9a3a', 0.8); });
      ctx.save(); ctx.shadowColor = '#fff2b0'; ctx.shadowBlur = 50; line(640, -10, 440, 1930, 14, '#ffffff'); ctx.restore();
      // falling coins on Kevin's side, bills on Jonas's
      for (const [x, y, r, p, q] of [[1000, 760, 46, 0.5, 0.3], [745, 700, 34, 1.1, 0.2], [992, 1120, 48, 1.0, -0.3]]) { ctx.save(); ctx.globalAlpha = 0.28; for (let k = 1; k < 5; k++) spinCent(x, y - k * r * 0.5, r * (1 - k * 0.06), p, q); ctx.restore(); spinCent(x, y, r, p, q); }
      const bill = (x, y, s, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); relief(-90, -50, 90, 50, () => { fillRR(-80, -40, 160, 80, 8, '#2fae5a'); fillRR(-70, -31, 140, 62, 5, '#7fe39a'); circ(0, 0, 24, '#2fae5a'); tText('€', 0, 2, 36, { color: '#eaffef', shadow: false }); }, { r: 10 }); ctx.restore(); };
      light('#0a2a18', '#fff4e0', '#b8ffb0', 1, 0.1);
      jn(268, 1790, 1.24, { noShadow: true, enter: false, noLegs: true, turn: 0.35, pose: [[0, { la: [0.7, -1.4], ra: [0.7, -1.4], hl: 'open', hr: 'open', tilt: 0.06, lean: -0.03 }]], emo: [[0, 'shock']], look: [1.3, -0.25] });
      cashMountain(270, 1960, 0.72); euroCase(272, 1690, 0.84, 1);
      for (const [x, y, s, a2] of [[110, 1385, 0.85, -0.5], [260, 1352, 0.85, 0.2], [415, 1385, 0.85, 0.5], [180, 1415, 0.95, 0.15], [345, 1420, 0.95, -0.2], [78, 790, 0.7, 0.5], [72, 1190, 0.65, -0.4]]) bill(x, y, s, a2);
      light('#1a0a30', '#fff0d8', '#ffc060', 1, 0.1);
      const CX = 556, CY = 896; for (let i = 0; i < 16; i++) { const an = i / 16 * TAU + 0.1, r = i % 2 ? 215 : 172; line(CX + Math.cos(an) * 142, CY + Math.sin(an) * 142, CX + Math.cos(an) * r, CY + Math.sin(an) * r, i % 2 ? 13 : 9, '#fff3b0'); } glow(CX, CY, 300, '#ffd27a', 1);
      kv(800, 1830, 1.3, { noShadow: true, enter: false, noLegs: true, turn: -0.2, pose: [[0, { la: [1.05, -4.0], ra: [0.75, -2.15], hl: 'hold', hr: 'fist', tilt: 0.05 }]], emo: [[0, { eye: 0.95, brow: 0.35, browA: 0.12, smile: 1, open: 0.4, wide: 1.35, teeth: 1, asym: 1 }]], look: [-0.15, 0.1], holdL: () => {} });
      spinCent(CX, CY, 122, 0, -0.12); sparkle(CX + 70, CY - 82, 80, '#ffffff', 0.2); for (let i = 0; i < 4; i++) { const fx = CX - 24 + i * 23, fy = CY + 112 - Math.abs(i - 1.5) * 4; line(fx, fy - 14, fx + 2, fy + 22, 25, '#d99a72'); line(fx, fy - 14, fx + 2, fy + 22, 20, '#f6c8a4'); ell(fx - 2, fy - 17, 6, 7, 'rgba(255,245,235,0.75)'); }
      heap(830, 1980, 1100, 640, { r: 50, seed: 8, p: 0.8 });
    },
    ui() {} });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(1.2);
  const src = document.getElementById('c'), cv = document.createElement('canvas'); cv.width = src.width; cv.height = src.height; const g = cv.getContext('2d');
  g.filter = 'saturate(1.18) contrast(1.06)'; g.drawImage(src, 0, 0); g.filter = 'none'; g.scale(cv.width / 1080, cv.width / 1080);
  function title(str, x, y, size, top, bottom, rot, mx) {
    g.save(); g.translate(x, y); g.rotate(rot); g.font = `${size}px Bowlby`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const mw = g.measureText(str).width; if (mw > mx) g.scale(mx / mw, mx / mw);
    g.strokeStyle = '#22042e'; g.lineWidth = size * 0.2; for (let k = 22; k >= 0; k -= 2) g.strokeText(str, 0, k);
    g.fillStyle = bottom; for (let k = 9; k > 0; k--) g.fillText(str, 0, k); g.fillStyle = top; g.fillText(str, 0, 0); g.restore();
  }
  title('10 MIO. €', 540, 372, 190, '#ffffff', '#22b45a', -0.03, 880);
  title('ODER 1 CENT?', 540, 560, 150, '#ffd91a', '#e07a00', -0.03, 940);
  if (guides) { g.fillStyle = 'rgba(255,0,0,0.25)'; g.fillRect(0, 0, 1080, 240); g.fillRect(0, 1680, 1080, 240); }
  return cv.toDataURL('image/png'); }, [font, guides]);
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
