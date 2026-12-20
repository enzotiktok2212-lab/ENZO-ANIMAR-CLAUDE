// cover v3: clean and centred. A blurred beach at golden hour behind; HER in profile, big and in the middle (the natural
// curve of the lower back and glutes, dressed in jeans), a glowing gold line along her back with a 45° tag; HIM peeking
// from the left edge, eyes wide; a two-line title in the lower-middle band. Everything that matters between y=280 and 1480.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"');
const url = await pg.evaluate(async () => {
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const saved = ctx; TT = 2.4; E0 = -1;
  const layer = (draw) => { const c = mk(); ctx = c.getContext('2d'); DEFER = []; draw(); const q = DEFER; DEFER = null; if (q) q.forEach((f) => f()); ctx = saved; return c; };
  const bg = layer(() => { ctx.translate(540, 960); ctx.scale(1.3, 1.3); ctx.translate(-540, -900); setBeach(2.4); });
  let HIP = null;
  const her = layer(() => { ctx.translate(600, 1420); ctx.scale(1.4, 1.4); ctx.translate(-560, -G);
    const h = bmSide(560, G, 1.0, { ...MOCA, cloth: { type: 'top', color: '#ff5a78', trim: '#e03a5a' }, pants: '#3a64b8' }, { f: 1, phase: 0.6, walk: 0, legF: 0.22, kneeF: 0.05, legB: -0.18, kneeB: 0.25, arms: [[-0.25, 0.3], [0.35, 0.35]], mouth: 'smile', eyes: 'open', hairWind: -8, focus: null });
    const m = ctx.getTransform(); HIP = [m.a * h.hip[0] + m.e, m.d * h.hip[1] + m.f]; });
  const him = layer(() => { ctx.translate(140, 1470); ctx.scale(0.85, 0.85); ctx.translate(-150, -G);
    hum(150, G, 1.0, BM(RAFA_BEACH, { arms: [[1.9, -2.6], [0.3, -0.4]], lean: 0.12, mouth: 'o', eyes: 'wide', look: 0.7, tilt: -0.12, focus: null, noShadow: true })); });
  const out = mk(); const g = out.getContext('2d');
  g.save(); g.filter = 'blur(10px) saturate(1.1)'; g.drawImage(bg, 0, 0); g.restore();
  { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(255,150,90,0.35)'); gr.addColorStop(0.55, 'rgba(255,190,120,0.15)'); gr.addColorStop(1, 'rgba(20,10,30,0.2)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  { const gr = g.createRadialGradient(600, 820, 60, 600, 820, 620); gr.addColorStop(0, 'rgba(255,240,200,0.75)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  // a white outline glow behind her so she pops
  const tint = (src, col) => { const c = mk(), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; };
  g.save(); g.filter = 'blur(16px)'; g.globalAlpha = 0.9; g.drawImage(tint(her, '#ffffff'), 0, 0); g.restore();
  g.drawImage(her, 0, 0);
  // the gold curve along her lower back + 45° tag
  const bx = HIP[0] - 30, by = HIP[1] - 215;
  g.save(); g.lineCap = 'round'; g.shadowColor = '#ffd23f'; g.shadowBlur = 25; g.strokeStyle = '#ffd23f'; g.lineWidth = 12; 
  g.beginPath(); g.moveTo(bx - 10, by - 160); g.quadraticCurveTo(bx + 40, by + 40, bx - 70, by + 190); g.stroke(); g.restore();
  g.save(); g.translate(bx - 170, by - 150); g.rotate(-0.08); g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 16; g.shadowOffsetY = 8; g.fillStyle = '#ffd23f'; g.beginPath(); g.roundRect(-95, -54, 190, 108, 28); g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 7; g.strokeStyle = '#1e1416'; g.stroke();
  g.font = '900 66px Inter, Arial Black'; g.textAlign = 'center'; g.fillStyle = '#1e1416'; g.fillText('45°', 0, 23); g.restore();
  g.drawImage(him, 0, 0);
  g.save(); g.translate(170, 760); g.rotate(-0.15); g.font = '900 170px Inter, Arial Black'; g.textAlign = 'center'; g.lineWidth = 16; g.strokeStyle = '#1e1416'; g.strokeText('!', 0, 0); g.fillStyle = '#ffd23f'; g.fillText('!', 0, 0); g.restore();
  // title band
  { const gr = g.createLinearGradient(0, 1130, 0, 1560); gr.addColorStop(0, 'rgba(18,10,24,0)'); gr.addColorStop(0.4, 'rgba(18,10,24,0.78)'); gr.addColorStop(1, 'rgba(18,10,24,0.95)'); g.fillStyle = gr; g.fillRect(0, 1130, W, 790); }
  g.save(); g.translate(540, 1262); g.rotate(-0.02); g.font = '900 44px Inter, Arial Black'; const tw = g.measureText('A CIÊNCIA EXPLICA').width + 64;
  g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-tw / 2, -40, tw, 74, 37); g.fill(); g.fillStyle = '#e0304a'; g.textAlign = 'center'; g.fillText('A CIÊNCIA EXPLICA', 0, 13); g.restore();
  const title = (txt, y, size, parts) => { g.save(); g.translate(540, y); g.rotate(-0.02); g.font = `900 ${size}px Inter, Arial Black`; g.textAlign = 'left'; g.lineJoin = 'round';
    const ws = parts.map(([t]) => g.measureText(t).width), tot = ws.reduce((a, b) => a + b, 0), k = Math.min(1, 980 / tot); g.scale(k, k); let x = -tot / 2;
    parts.forEach(([t, c], i) => { g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowOffsetY = 10; g.shadowBlur = 12; g.lineWidth = size * 0.17; g.strokeStyle = '#140a10'; g.strokeText(t, x, 0); g.shadowColor = 'transparent'; g.fillStyle = c; g.fillText(t, x, 0); x += ws[i]; }); g.restore(); };
  title('', 1378, 96, [['POR QUE ELES ', '#ffffff'], ['OLHAM', '#ffd23f']]);
  title('', 1472, 96, [['TANTO ', '#ffffff'], ['PRA TRÁS?', '#ffd23f']]);
  return out.toDataURL('image/png');
});
fs.writeFileSync('capa.png', Buffer.from(url.split(',')[1], 'base64')); console.log('capa.png'); await br.close();
