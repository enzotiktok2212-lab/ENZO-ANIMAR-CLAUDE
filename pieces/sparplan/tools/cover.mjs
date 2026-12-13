// the sparplan cover: its own composition, everything inside the 3:4 band (layout y 240–1680).
// Sunset terrace at 67: the two depot towers behind (Jonas' blue one higher), old Kevin in front, shocked, phone in hand;
// old Jonas behind him, relaxed. Title in Bungee (new font for this piece) with a 3D extrusion and a gold gradient.
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] || 'renders/sparplan-cover.png', guides = process.argv.includes('--guides');
const font = fs.readFileSync('fonts/Bungee-Regular.ttf').toString('base64');
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } });
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(async ([font, guides]) => {
  const ff = new FontFace('Bungee', `url(data:font/ttf;base64,${font})`); await ff.load(); document.fonts.add(ff);
  function title(str, x, y, size, c0, c1, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Bungee`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; const mw = ctx.measureText(str).width; if (mw > 800) ctx.scale(800 / mw, 800 / mw);
    for (let k = 14; k > 0; k--) { ctx.fillStyle = '#1a0b2e'; ctx.fillText(str, k * 0.6, k); }
    ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#1a0b2e'; ctx.strokeText(str, 0, 0);
    const g = ctx.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
    ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff'; ctx.save(); ctx.beginPath(); ctx.rect(-600, -size / 2, 1200, size * 0.32); ctx.clip(); ctx.fillText(str, 0, 0); ctx.restore(); ctx.restore();
  }
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, cam: [[0, 540, 1060, 1.0]],
    draw() {
      setTerrace(); glow(540, 1150, 800, '#ffcf80', 0.25);
      coinTower(300, FY - 120, 210269, 230000, '#3b6fd4', '', { h: 700, w: 230, noVal: 1 }); coinTower(800, FY - 120, 199625, 230000, '#2e8a4a', '', { h: 700, w: 230, noVal: 1 });
      ctx.save(); ctx.translate(300, FY - 120 - 700 * 210269 / 230000 - 70); fillRR(-150, -44, 300, 88, 44, '#3b6fd4'); tText('10 JAHRE', 0, 2, 46, { color: '#ffffff', shadow: false }); ctx.restore();
      ctx.save(); ctx.translate(800, FY - 120 - 700 * 199625 / 230000 - 70); fillRR(-150, -44, 300, 88, 44, '#2e8a4a'); tText('37 JAHRE', 0, 2, 46, { color: '#ffffff', shadow: false }); ctx.restore();
      jnA(300, FY - 60, 0.88, 67, { pose: [[0, 'armsCross']], emo: [[0, 'smug']], turn: 0.3, enter: false });
      kvA(740, FY + 40, 1.05, 67, { pose: [[0, { la: [0.12, -0.14], ra: [0.7, -2.05], hr: 'hold', nod: 0.05 }]], emo: [[0, 'shock']], turn: -0.25, holdR: () => { ctx.save(); ctx.rotate(-0.15); fillRR(-30, -10, 60, 110, 12, '#111'); fillRR(-25, -4, 50, 96, 8, '#1f6fff'); ctx.restore(); }, enter: false });
      let g = ctx.createLinearGradient(0, 1600, 0, 1960); g.addColorStop(0, 'rgba(26,11,46,0)'); g.addColorStop(0.45, 'rgba(26,11,46,0.92)'); g.addColorStop(1, '#1a0b2e'); ctx.fillStyle = g; ctx.fillRect(-700, 1600, 2500, 1400);
      g = ctx.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#1a0b2e'); g.addColorStop(1, 'rgba(26,11,46,0)'); ctx.fillStyle = g; ctx.fillRect(-700, -400, 2500, 730);
    },
    ui() {
      title('FAST 4× MEHR', 540, 360, 120, '#ffffff', '#c9d6ff', -0.04);
      title('EINGEZAHLT', 540, 520, 118, '#ffe27a', '#ff9d2e', -0.04);
      title('& VERLOREN?!', 540, 680, 112, '#ff8f8f', '#ff3b4a', -0.04);
      fact('💸 5 € IM MONAT ZU WENIG', 0, 540, 1560, { size: 58, bg: '#ffd23f', fg: '#1a0b2e', rot: -0.02 });
      if (guides) { ctx.save(); ctx.fillStyle = 'rgba(255,0,0,0.25)'; ctx.fillRect(0, 0, 1080, 240); ctx.fillRect(0, 1680, 1080, 240); ctx.fillRect(940, 0, 140, 1920); ctx.restore(); }
    } });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(1.2); return document.getElementById('c').toDataURL('image/png'); }, [font, guides]);
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
