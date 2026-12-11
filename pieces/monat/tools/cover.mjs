// the monat cover: its own composition, everything inside the 3:4 band (layout y 240–1680).
// Night Berlin, the silver 911 in the middle; Kevin (proud, keys up) left with the cash, Jonas (sly) right showing his watch "+1 €/s".
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] || 'renders/monat-cover.png';
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } });
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(() => {
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, cam: [[0, 540, 1080, 1.0]],
    draw() {
      setBerlinNight(); glow(540, 1200, 700, '#ffcf80', 0.3);
      char('kevin', 250, FY - 70, 0.82, { pose: [[0, 'keys']], emo: [[0, 'proud']], turn: 0.35, holdR: () => { ctx.save(); ctx.rotate(0.3); line(0, 10, 0, 40, 4, '#c9ced8'); fillRR(-22, 40, 44, 64, 14, '#16161c'); fillRR(-14, 50, 28, 10, 4, '#ffd23f'); ctx.restore(); } });
      char('jonas', 830, FY - 70, 0.82, { pose: [[0, 'watchShow']], emo: [[0, 'sly']], turn: -0.35, extras: { watchGlow: 1 } });
      car911(540, FY + 10, 0.95, { col: '#c9ced8', lights: 1 });
      let g = ctx.createLinearGradient(0, 1640, 0, 1960); g.addColorStop(0, 'rgba(6,8,22,0)'); g.addColorStop(0.4, 'rgba(6,8,22,0.92)'); g.addColorStop(1, '#060816'); ctx.fillStyle = g; ctx.fillRect(-700, 1640, 2500, 1400);
      g = ctx.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, '#060816'); g.addColorStop(1, 'rgba(6,8,22,0)'); ctx.fillStyle = g; ctx.fillRect(-700, -400, 2500, 700);
    },
    ui() {
      ctx.save(); ctx.translate(540, 390); ctx.rotate(-0.03); fillRR(-480 + 10, -100 + 14, 960, 200, 32, 'rgba(0,0,0,0.5)'); fillRR(-480, -100, 960, 200, 32, '#2c8a5a');
      tText('3 MIO. SOFORT', 0, 4, 124, { color: '#ffffff', stroke: '#0d3a22', strokeW: 12, maxW: 900 }); ctx.restore();
      ctx.save(); ctx.translate(540, 545); ctx.rotate(-0.03); tText('oder', 0, 0, 56, { color: '#ffffff', stroke: '#0b0912', strokeW: 12 }); ctx.restore();
      ctx.save(); ctx.translate(540, 680); ctx.rotate(-0.03); fillRR(-480 + 10, -90 + 14, 960, 180, 32, 'rgba(0,0,0,0.5)'); fillRR(-480, -90, 960, 180, 32, '#3b6fd4');
      tText('1 € PRO SEKUNDE?', 0, 4, 100, { color: '#ffd23f', stroke: '#0b0912', strokeW: 12, maxW: 900 }); ctx.restore();
      ctx.save(); ctx.translate(820, 858); ctx.rotate(0.05); fillRR(-140, -40, 280, 80, 40, '#0b0912'); tText('+1 € / s', 0, 2, 48, { color: '#2bff88', shadow: false }); ctx.restore();
      fact('🕒 +1 STUNDE = SIEG?', 0, 540, 1620, { size: 66, bg: '#ffd23f', fg: '#141026', rot: -0.03 });
    } });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(0.6); return document.getElementById('c').toDataURL('image/png'); });
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
