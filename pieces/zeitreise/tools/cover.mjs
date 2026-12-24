// the zeitreise cover: everything inside the 3:4 band (layout y 240–1680). Left: Jonas on the cash mountain (100 MIO.);
// right: Kevin half out of the 2010 gate with one 100-euro note; the sealed parcel in the middle as the teaser.
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(import.meta.url); let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const out = process.argv[2] || 'renders/zeitreise-cover.png', guides = process.argv.includes('--guides');
const font = fs.readFileSync('fonts/Bungee-Regular.ttf').toString('base64');
const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 2560 } });
await p.goto('file://' + path.resolve('index.html')); await p.waitForFunction(() => window.renderFrame);
const d = await p.evaluate(async ([font, guides]) => {
  const ff = new FontFace('Bungee', `url(data:font/ttf;base64,${font})`); await ff.load(); document.fonts.add(ff);
  function title(str, x, y, size, c0, c1, rot = 0, mx = 800) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Bungee`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; const mw = ctx.measureText(str).width; if (mw > mx) ctx.scale(mx / mw, mx / mw);
    for (let k = 14; k > 0; k--) { ctx.fillStyle = '#1a0b2e'; ctx.fillText(str, k * 0.6, k); }
    ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#1a0b2e'; ctx.strokeText(str, 0, 0);
    const g = ctx.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
    ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff'; ctx.save(); ctx.beginPath(); ctx.rect(-600, -size / 2, 1200, size * 0.32); ctx.clip(); ctx.fillText(str, 0, 0); ctx.restore(); ctx.restore();
  }
  SHOTS.length = 0;
  S(0, { tr: 'cut', lift: 0, raise: 0, noCap: true, cam: [[0, 540, 1060, 1.0]],
    draw() {
      setChoice(); cashMountain(215, FY - 160, 0.62); portal(850, 1130, 300, {}); cash('cv', -1.5, 12, { x1: 480 });
      jn(270, FY - 90, 0.98, { pose: [[0, 'cheer']], emo: [[0, 'laugh']], turn: 0.1, enter: false }); cashMountain(230, FY + 20, 0.44);
      kv(775, FY - 60, 0.98, { pose: [[0, { la: [0.75, -2.15], ra: [1.45, -1.75], hl: 'fist', hr: 'hold' }]], emo: [[0, 'sly']], turn: -0.15, holdR: () => { ctx.save(); ctx.rotate(0.12); euro100(-50, 0, 235, 0); ctx.restore(); }, enter: false });
      glow(540, 1600, 420, '#ffffff', 0.35); parcel(540, FY + 30, 0.74, { rot: -0.05 });
      let g = ctx.createLinearGradient(0, 1700, 0, 2000); g.addColorStop(0, 'rgba(8,6,24,0)'); g.addColorStop(1, '#080618'); ctx.fillStyle = g; ctx.fillRect(-700, 1700, 2500, 1400);
      g = ctx.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#0a0618'); g.addColorStop(1, 'rgba(10,6,24,0)'); ctx.fillStyle = g; ctx.fillRect(-700, -400, 2500, 730);
    },
    ui() {
      title('100 MIO. €', 275, 350, 104, '#fff3b0', '#ffae1a', -0.04, 470); title('SOFORT', 275, 480, 104, '#fff3b0', '#ffae1a', -0.04, 470);
      title('ZURÜCK INS', 805, 350, 104, '#ffffff', '#5fdcff', 0.04, 470); title('JAHR 2010', 805, 480, 104, '#ffffff', '#5fdcff', 0.04, 470);
      title('ODER?', 540, 650, 128, '#ffffff', '#ff6a6a', -0.05, 520);
      if (guides) { ctx.save(); ctx.fillStyle = 'rgba(255,0,0,0.25)'; ctx.fillRect(0, 0, 1080, 240); ctx.fillRect(0, 1680, 1080, 240); ctx.restore(); }
    } });
  SHOTS[0].t1 = null; finalizeShots(); window.renderFrame(1.2); return document.getElementById('c').toDataURL('image/png'); }, [font, guides]);
fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log('wrote', out); await b.close();
