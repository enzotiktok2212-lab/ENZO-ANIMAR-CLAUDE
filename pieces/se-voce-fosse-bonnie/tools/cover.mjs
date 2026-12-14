// the cover: node tools/cover.mjs -> capa.png (1080x1920). The series scheme (she holds up a name sign, her name big
// below in white + yellow) on HER selfie set: white curtains and the crowd in blue balaclavas behind her (reference
// photo 1, redrawn), the blue sequin top (reference photo 2), a «1.057» sticker and money. Nothing implied.
// Everything that matters between y=240 and y=1500 (TikTok safe zone).
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
const url = await pg.evaluate(() => {
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const saved = ctx; TT = 1.3; E0 = 0;
  const layer = (draw) => { const c = mk(); ctx = c.getContext('2d'); DEFER = []; draw(); const q = DEFER; DEFER = null; q.forEach((f) => f()); ctx = saved; return c; };
  const bg = layer(() => {
    bCurtains(1.3);
    [[60, 1300, 1.0], [260, 1230, 0.92], [470, 1180, 0.86], [700, 1180, 0.86], [900, 1230, 0.92], [1060, 1300, 1.0], [370, 1120, 0.8], [800, 1120, 0.8]]
      .forEach(([x, y, s], i) => hum(x, y, s, P2(MASKED(i), { arms: [['cross', 'cross'], ['hold', 'down'], ['down', 'down'], ['hip', 'hold'], ['down', 'down'], ['cross', 'cross'], ['hold', 'down'], ['down', 'hold']][i], look: (540 - x) / 900, focus: null, hold: [1, 6].includes(i) ? bPhoneHold(1.3, false) : null })));
    const g = ctx.createRadialGradient(540, 1000, 200, 540, 1000, 900); g.addColorStop(0, 'rgba(47,99,216,0)'); g.addColorStop(1, 'rgba(20,40,120,0.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  });
  let HAND = null;
  const her = layer(() => { ctx.translate(540, 1820); ctx.scale(1.5, 1.5); ctx.translate(-540, -G);
    const r = hum(540, G, 1.0, B2({ arms: ['hip', 'up'], eyes: 'happy', mouth: 'grin', look: 0, focus: null })); HAND = r.hand(1); });
  const out = mk(); const g = out.getContext('2d'); g.drawImage(bg, 0, 0);
  const tint = (src, col) => { const c = mk(), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; };
  g.save(); g.filter = 'blur(18px)'; g.drawImage(tint(her, '#6fa8ff'), 0, 0); g.restore(); g.save(); g.filter = 'blur(3px)'; g.drawImage(tint(her, '#e8f2ff'), 0, 0); g.restore(); g.drawImage(her, 0, 0);
  // the name sign held up
  const sy = Math.max(330, HAND[1] - 80); g.save(); g.translate(540, sy); g.rotate(-0.03); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 30; g.shadowOffsetY = 16;
  g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-380, -95, 760, 190, 22); g.fill(); g.shadowColor = 'transparent';
  g.save(); g.beginPath(); g.roundRect(-380, -95, 760, 190, 22); g.clip(); g.fillStyle = '#2f63d8'; g.fillRect(-380, -95, 760, 54); g.restore();
  g.lineWidth = 8; g.strokeStyle = '#1e1416'; g.beginPath(); g.roundRect(-380, -95, 760, 190, 22); g.stroke();
  g.font = '900 96px Inter, Arial Black, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#2f63d8'; g.fillText('BONNIE BLUE', 0, 62, 700); g.restore();
  // stickers: 1.057 and the money
  const sticker = (x, y, r, t1, t2, bgc, fg) => { g.save(); g.translate(x, y); g.rotate(r); g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 16; g.shadowOffsetY = 8; g.font = '900 78px Inter, Arial Black'; const w = Math.max(g.measureText(t1).width, 200) + 60;
    g.fillStyle = bgc; g.beginPath(); g.roundRect(-w / 2, -70, w, 150, 24); g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 7; g.strokeStyle = '#1e1416'; g.stroke(); g.textAlign = 'center'; g.fillStyle = fg; g.fillText(t1, 0, 18); g.font = '900 30px Inter, Arial Black'; g.fillText(t2, 0, 60); g.restore(); };
  sticker(230, 820, -0.12, '1.057', 'HOMENS · 1 DIA', '#ffffff', '#e0303a'); sticker(860, 900, 0.1, 'US$ 1 MI', 'POR MÊS', '#2a8a4a', '#ffffff');
  // the title: «A SUA VIDA SE VOCÊ FOSSE» white + yellow, as in the series
  g.save(); g.textAlign = 'center'; g.lineJoin = 'round'; g.font = '900 92px Inter, Arial Black, sans-serif';
  for (const [t, y, c] of [['A SUA VIDA', 1300, '#ffffff'], ['SE VOCÊ FOSSE', 1410, '#ffd23f']]) { g.lineWidth = 22; g.strokeStyle = '#1e1416'; g.strokeText(t, 540, y); g.fillStyle = c; g.fillText(t, 540, y); }
  g.restore();
  { const gr = g.createRadialGradient(540, 900, 520, 540, 900, 1250); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,16,50,0.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  return out.toDataURL('image/png');
});
fs.writeFileSync('capa.png', Buffer.from(url.split(',')[1], 'base64')); console.log('wrote capa.png'); await br.close();
