// the doppelt cover: Kevin (a clothes peg on his nose) stands on a mountain of cents and holds up ONE glowing cent; Jonas hugs his open case of millions below and stares up in shock.
// The coin stacks between them double (1, 2, 4, 8 ...), so the story reads without a word. Everything that matters sits in the 3:4 band (layout y 240-1680) and above the grid text (y < 1480).
// usage: node tools/cover.mjs [out.png] [--guides]
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'renders/doppelt-cover.png', guides = process.argv.includes('--guides');
const font = fs.readFileSync('fonts/LuckiestGuy-Regular.ttf').toString('base64');
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } }); p.on('pageerror', (e) => console.error(e.message));
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(async ([font, guides]) => {
  const ff = new FontFace('Lucky', `url(data:font/ttf;base64,${font})`); await ff.load(); document.fonts.add(ff);
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, fg: false, enter: 'none', cam: [[0, 540, 960, 1.0]],
    draw() {
      burstBg('#22d3e6', '#0b5fc4', { cy: 900, spin: 0 }); glow(790, 800, 760, '#ffffff', 0.55); glow(230, 1150, 560, '#a8ffb8', 0.55);
      // the doubling stacks: 1, 2, 4, 8 coins, then the mountain
      [[60, 1], [175, 2], [290, 4], [405, 8]].forEach(([x, n]) => { for (let i = 0; i < n; i++) cent(x * 0.68 + 24, 912 - i * 22, 47, 3); });
      for (const [x, y, w, r] of [[420, 1010, 120, 0.5], [60, 1010, 120, 0.3], [500, 1230, 120, -0.4]]) bill(x, y, w, r, 0.9);
      // Kevin on his mountain
      kn(790, { noShadow: true, turn: -0.25, pose: [[0, P(HA(205, -300), HA(70, -40), { hl: 'hold', hr: 'fist', lean: 0.02 })]], tilt: 0.05, emo: [[0, { eye: 1.05, brow: 0.35, browA: 0.3, smile: 1, open: 0.55, wide: 1.4, teeth: 1, asym: 0.6 }]], look: [-0.35, 0.2], face: (tx) => FX.pin(tx) }, 1.28, 1700);
      const CX = 500, CY = 800; for (let i = 0; i < 16; i++) { const an = i / 16 * TAU + 0.1, q = i % 2 ? 178 : 146; line(CX + Math.cos(an) * 118, CY + Math.sin(an) * 118, CX + Math.cos(an) * q, CY + Math.sin(an) * q, i % 2 ? 12 : 8, '#fff6c0'); } glow(CX, CY, 260, '#ffe27a', 1); spinCent(CX, CY, 100, 0, -0.12); sparkle(CX + 62, CY - 66, 64, '#ffffff', 0.2);
      heap(790, 1990, 1300, 760, { r: 50, seed: 8 });
      // Jonas hugs the case
      jo(258, { noShadow: true, noLegs: true, turn: 0.3, pose: [[0, P(HA(150, -300), HA(150, -300), { hl: 'open', hr: 'open', lean: -0.05 })]], front: 1, tilt: -0.05, emo: [[0, 'shock']], look: [0.8, -0.75], face: (tx) => FX.sweat(tx, 3) }, 1.12, 1880);
      koffer(285, 1715, 0.86, -0.04, 1);
      for (const [x, y, w, r] of [[110, 1455, 170, -0.5], [270, 1425, 170, 0.15], [430, 1460, 170, 0.5]]) bill(x, y, w, r, 1);
    },
    ui() {} });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(1.2);
  const src = document.getElementById('c'), cv = document.createElement('canvas'); cv.width = src.width; cv.height = src.height; const g = cv.getContext('2d');
  g.filter = 'saturate(1.16) contrast(1.06)'; g.drawImage(src, 0, 0); g.filter = 'none'; g.scale(cv.width / 1080, cv.width / 1080);
  function title(str, x, y, size, top, mid, side, rot, mx) {
    g.save(); g.translate(x, y); g.rotate(rot); g.font = `${size}px Lucky`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const mw = g.measureText(str).width; if (mw > mx) g.scale(mx / mw, mx / mw);
    g.strokeStyle = '#0a1440'; g.lineWidth = size * 0.24; for (let k = 20; k >= 0; k -= 2) g.strokeText(str, 0, k); g.strokeStyle = '#ffffff'; g.lineWidth = size * 0.09; g.strokeText(str, 0, 0);
    g.fillStyle = side; for (let k = 8; k > 0; k--) g.fillText(str, 0, k); const q = g.createLinearGradient(0, -size * 0.4, 0, size * 0.35); q.addColorStop(0, top); q.addColorStop(1, mid); g.fillStyle = q; g.fillText(str, 0, 0); g.restore();
  }
  title('200 MIO. €', 540, 372, 180, '#8dff7a', '#12b83c', '#0a7a2a', -0.025, 860);
  title('ODER 1 CENT?', 540, 530, 138, '#ffd23a', '#ff7a12', '#b8420a', -0.025, 860);
  title('× 2', 160, 700, 105, '#ffffff', '#ffe08a', '#c88a1a', -0.12, 300);
  if (guides) { g.fillStyle = 'rgba(255,0,0,0.25)'; g.fillRect(0, 0, 1080, 240); g.fillRect(0, 1680, 1080, 240); g.fillRect(0, 1480, 1080, 6); }
  return cv.toDataURL('image/png'); }, [font, guides]);
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
