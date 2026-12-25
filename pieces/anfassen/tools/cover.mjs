// the anfassen cover: Kevin huge, eyes wide open, one bare finger on the golden case (spark); behind him the tower block and the stadium already turned to gold.
// Everything that matters sits inside the 3:4 band (layout y 240–1680). usage: node tools/cover.mjs [out.png] [--guides]
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'renders/anfassen-cover.png', guides = process.argv.includes('--guides');
const font = fs.readFileSync('fonts/LilitaOne-Regular.ttf').toString('base64');
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } });
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(async ([font, guides]) => {
  const ff = new FontFace('Lilita', `url(data:font/ttf;base64,${font})`); await ff.load(); document.fonts.add(ff);
  function title(str, x, y, size, stops, rot, mx, edge = '#2a0636') {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Lilita`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; const mw = ctx.measureText(str).width; if (mw > mx) ctx.scale(mx / mw, mx / mw);
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 26; ctx.lineWidth = size * 0.26; ctx.strokeStyle = edge; ctx.strokeText(str, 0, 8); ctx.shadowColor = 'transparent';
    for (let k = 20; k > 0; k--) { ctx.lineWidth = size * 0.2; ctx.strokeStyle = edge; ctx.strokeText(str, 0, k); }
    ctx.lineWidth = size * 0.1; ctx.strokeStyle = '#ffffff'; ctx.strokeText(str, 0, 0);
    const g = ctx.createLinearGradient(0, -size * 0.45, 0, size * 0.45); stops.forEach(([o, c]) => g.addColorStop(o, c)); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
    ctx.save(); ctx.beginPath(); ctx.rect(-1200, -size, 2400, size * 0.92); ctx.clip(); ctx.globalAlpha = 0.28; ctx.fillStyle = '#ffffff'; ctx.fillText(str, 0, 0); ctx.restore(); ctx.restore();
  }
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, fg: false, cam: [[0, 540, 960, 1.0]],
    draw() {
      setStadExt({ blur: 2 }); glow(480, 950, 900, '#ffb84a', 0.3);
      tower(960, 1520, 0.62, 1); for (const a of [-0.5, -0.2, 0.15, 0.45]) beam(540, 1500, Math.PI + a, 1900, 260, '#ffe9a0', 0.13);
      cash('cv', -2.2, 16);
      kv(420, 2310, 1.85, { noShadow: true, enter: false, pose: [[0, { la: [0.75, -2.15], ra: [0.75, -2.15], hl: 'fist', hr: 'fist', tilt: -0.06 }]], emo: [[0, { eye: 1.28, brow: 0.75, browA: -0.1, smile: 1, open: 0.6, wide: 1.25, teeth: 1 }]], look: [0.55, 0.85], turn: 0.2 });
      goldCase(560, 1690, 1.2, 0, {}); bigHand(985, 905, 6.0, 0.2, { shape: 'point', side: 1 });
      const X = 838, Y = 1385; glow(X, Y, 300, '#fff3b0', 0.85); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + 0.1; line(X + Math.cos(a) * 70, Y + Math.sin(a) * 70, X + Math.cos(a) * (i % 2 ? 230 : 160), Y + Math.sin(a) * (i % 2 ? 230 : 160), i % 2 ? 13 : 9, '#fff8d0'); } sparkle(X, Y, 120, '#ffffff', 0.2);
      const g = ctx.createLinearGradient(0, 1660, 0, 1920); g.addColorStop(0, 'rgba(40,10,40,0)'); g.addColorStop(1, 'rgba(24,4,30,0.92)'); ctx.fillStyle = g; ctx.fillRect(-700, 1660, 2500, 1400);
    },
    ui() {
      title('ANFASSEN', 540, 365, 236, [[0, '#fffbd0'], [0.5, '#ffd21f'], [1, '#ff8a00']], -0.035, 940);
      title('= DEINS!', 540, 560, 190, [[0, '#ffffff'], [0.5, '#8ffcff'], [1, '#12b8c8']], -0.035, 700);
      if (guides) { ctx.save(); ctx.fillStyle = 'rgba(255,0,0,0.25)'; ctx.fillRect(0, 0, 1080, 240); ctx.fillRect(0, 1680, 1080, 240); ctx.restore(); }
    } });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(1.2); return document.getElementById('c').toDataURL('image/png'); }, [font, guides]);
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
