// the cover: node tools/cover_ney.mjs -> capa.png (1080x1920). The series' scheme (him holding up a name sign, a big
// two-colour title below) in a night stadium full of flashes, euros raining, the 222-million tag and the empty-cup
// outline behind him. Everything that matters between y=280 and y=1480 (TikTok's grid and buttons).
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
const url = await pg.evaluate(async () => {
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const saved = ctx; TT = 1.37; E0 = 0;
  const layer = (draw) => { const c = mk(); ctx = c.getContext('2d'); DEFER = []; draw(); const q = DEFER; DEFER = null; q.forEach((f) => f()); ctx = saved; return c; };
  const bg = layer(() => { ctx.translate(540, 700); ctx.scale(0.9, 0.9); ctx.translate(-540, -700); setStadium(1.37, { seed: 'cover', flash: true, crowd: ['#ffd23f', '#1f8a4a', '#ffffff', '#1f4fb0'] }); });
  const props = layer(() => { for (const [x, y, r] of [[110, 560, -0.5], [970, 520, 0.4], [150, 1060, 0.3], [960, 980, -0.3], [880, 1230, 0.6], [90, 1240, -0.2]]) cbBill(x, y, 1.1, r); });
  let HAND = null; const man = layer(() => { ctx.translate(540, 1640); ctx.scale(1.4, 1.4); ctx.translate(-540, -G);
    const r = hum(540, G, 1.0, N2(NEY, { arms: ['up', 'up'], eyes: 'happy', mouth: 'smile', look: 0, focus: null })); HAND = r && r.hand ? r.hand(1) : [640, 600]; });
  const out = mk(); const g = out.getContext('2d'); g.drawImage(bg, 0, 0);
  { const gr = g.createRadialGradient(540, 900, 200, 540, 900, 1100); gr.addColorStop(0, 'rgba(255,220,120,0.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  g.drawImage(props, 0, 0);
  const tint = (src, col) => { const c = mk(), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; };
  g.save(); g.filter = 'blur(18px)'; g.drawImage(tint(man, '#ffd23f'), 0, 0); g.restore(); g.save(); g.filter = 'blur(3px)'; g.drawImage(tint(man, '#fff6d8'), 0, 0); g.restore(); g.drawImage(man, 0, 0);
  // the 222 million tag
  g.save(); g.translate(870, 820); g.rotate(0.1); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 20; g.shadowOffsetY = 10; g.fillStyle = '#1f8a4a'; g.beginPath(); g.roundRect(-190, -70, 380, 140, 30); g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 7; g.strokeStyle = '#10200f'; g.stroke(); g.font = '900 64px Inter, Arial Black'; g.textAlign = 'center'; g.fillStyle = '#ffe58a'; g.fillText('€ 222 MI', 0, 24); g.restore();
  // the name sign held up
  const sy = Math.max(330, HAND[1] - 80); g.save(); g.translate(540, sy); g.rotate(-0.03); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 30; g.shadowOffsetY = 16;
  g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-360, -95, 720, 190, 22); g.fill(); g.shadowColor = 'transparent';
  g.save(); g.beginPath(); g.roundRect(-360, -95, 720, 190, 22); g.clip(); g.fillStyle = '#1f8a4a'; g.fillRect(-360, -95, 720, 54); g.fillStyle = '#ffd23f'; g.fillRect(-360, 52, 720, 43); g.restore();
  g.lineWidth = 8; g.strokeStyle = '#1e1416'; g.beginPath(); g.roundRect(-360, -95, 720, 190, 22); g.stroke();
  g.font = '900 96px Inter, Arial Black, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#1e1416'; g.fillText('NEYMAR', 0, 52, 680); g.restore();
  { const gr = g.createLinearGradient(0, 1200, 0, 1620); gr.addColorStop(0, 'rgba(6,10,28,0)'); gr.addColorStop(1, 'rgba(6,10,28,0.75)'); g.fillStyle = gr; g.fillRect(0, 1200, W, 420); }
  g.save(); g.translate(540, 1330); g.rotate(-0.02); g.textAlign = 'center'; g.lineJoin = 'round'; g.font = '900 58px Inter, Arial Black'; g.lineWidth = 16; g.strokeStyle = '#1a0e12'; g.strokeText('A SUA VIDA SE VOCÊ FOSSE', 0, 0); g.fillStyle = '#ffffff'; g.fillText('A SUA VIDA SE VOCÊ FOSSE', 0, 0); g.restore();
  g.save(); g.translate(540, 1460); g.rotate(-0.02); g.font = '900 150px Inter, Arial Black, sans-serif'; g.textAlign = 'left'; g.lineJoin = 'round';
  const w1 = g.measureText('NEY').width, w2 = g.measureText('MAR').width, k = Math.min(1, 980 / (w1 + w2)); g.scale(k, k); let x = -(w1 + w2) / 2;
  for (const [t, c] of [['NEY', '#ffffff'], ['MAR', '#ffd23f']]) { g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowOffsetY = 12; g.shadowBlur = 12; g.lineWidth = 28; g.strokeStyle = '#1a0e12'; g.strokeText(t, x, 0); g.shadowColor = 'transparent'; g.fillStyle = c; g.fillText(t, x, 0); x += g.measureText(t).width; }
  g.restore();
  return out.toDataURL('image/png');
});
fs.writeFileSync('capa.png', Buffer.from(url.split(',')[1], 'base64')); console.log('capa.png'); await br.close();
