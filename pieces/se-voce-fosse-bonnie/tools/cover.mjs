// the cover v3 (user: the series' logic — centred, detailed, the name big — but NOT the same layout as the earlier covers):
// her selfie room at night in blue neon, her name as a neon sign, her big in the centre taking the selfie, the crowd
// behind in soft focus, a red hook banner «DORMIU COM 1.057 EM 1 DIA?!». (older notes below)
// the cover: node tools/cover.mjs -> capa.png (1080x1920). The structure of the Mia Khalifa cover (a dark stage, two
// spotlights in the top corners, her in the CENTRE holding up the name sign, the crowd cheering behind her, sparkles,
// light rays, the name below in white + yellow) — here with the crowd of her stunts in blue balaclavas (always
// dressed), money in the air, and a cinematic finish: rim light, depth of field on the crowd, a floor light pool,
// a vignette and a little grain. Everything that matters between y=240 and y=1500, centred on x=540.
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
const url = await pg.evaluate(() => {
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const saved = ctx; TT = 0.9; E0 = 0;
  const layer = (draw) => { const c = mk(); ctx = c.getContext('2d'); DEFER = []; draw(); const q = DEFER; DEFER = null; q.forEach((f) => f()); ctx = saved; return c; };
  // 1 — her room at night (the selfie set): white curtains washed in blue neon, a wooden floor
  const bg = layer(() => {
    bCurtains(0.9);
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2a3c8a'); gr.addColorStop(0.55, '#5a6ab8'); gr.addColorStop(1, '#1a1f4a'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 420, 700, '#3f8fff', 0.55); cbGlow(80, 1100, 420, '#ff4fb0', 0.25); cbGlow(1000, 1100, 420, '#4fd0ff', 0.3); ctx.restore();
  });
  // 2 — the crowd behind her: dressed, blue balaclavas, phones up (soft focus)
  const crowd = layer(() => {
    const P = [[60, 1900, 1.25, 0], [1020, 1900, 1.25, 3], [250, 1760, 1.12, 1], [830, 1760, 1.12, 2], [130, 1620, 0.98, 4], [950, 1620, 0.98, 5], [380, 1560, 0.92, 6], [700, 1560, 0.92, 7]];   // packed right behind her, as in her selfie
    [...P].sort((a, b) => a[1] - b[1]).forEach(([x, y, s, i]) => hum(x, y, s, P2(MASKED(i), { arms: [['cheer', 'hold'], ['hold', 'cheer'], ['up', 'cheer'], ['hold', 'up']][i % 4], look: (540 - x) / 800, flip: x > 540, focus: null, hold: bPhoneHold(0.9 + i, true) })));
  });
  // 3 — her, centred and big: the selfie, phone up
  const her = layer(() => { ctx.translate(540, 1985); ctx.scale(1.35, 1.35); ctx.translate(-540, -G); hum(540, G, 1.0, B2({ arms: ['down', 'up'], eyes: 'happy', mouth: 'grin', look: 0, focus: null, hold: bPhoneHold(0.31) })); });
  const out = mk(); const g = out.getContext('2d');
  g.drawImage(bg, 0, 0);
  const tint = (src, col) => { const c = mk(), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; };
  // the neon sign on the wall
  const neon = (t, y, size, col) => { g.save(); g.textAlign = 'center'; g.font = `900 ${size}px Inter, Arial Black, sans-serif`; g.lineJoin = 'round';
    for (const [bl, a] of [[60, 0.7], [30, 0.8], [12, 0.9]]) { g.shadowColor = col; g.shadowBlur = bl; g.globalAlpha = a; g.lineWidth = 10; g.strokeStyle = col; g.strokeText(t, 540, y); }
    g.globalAlpha = 1; g.shadowBlur = 8; g.shadowColor = '#ffffff'; g.lineWidth = 4; g.strokeStyle = '#ffffff'; g.strokeText(t, 540, y); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillText(t, 540, y); g.restore(); };
  // the series name sign (the Mia Khalifa cover's lettering): a white card, a coloured band on top, the name in heavy black
  const signCard = () => { g.save(); g.translate(540, 435); g.rotate(-0.025); g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 34; g.shadowOffsetY = 18;
    g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-410, -110, 820, 220, 26); g.fill(); g.shadowColor = 'transparent';
    g.save(); g.beginPath(); g.roundRect(-410, -110, 820, 220, 26); g.clip(); g.fillStyle = '#2f63d8'; g.fillRect(-410, -110, 820, 62); g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(-410, 72, 820, 38); g.restore();
    g.lineWidth = 9; g.strokeStyle = '#1e1416'; g.beginPath(); g.roundRect(-410, -110, 820, 220, 26); g.stroke();
    g.font = '900 108px Inter, Arial Black, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#1e1416'; g.fillText('BONNIE BLUE', 0, 74, 740); g.restore();
    g.save(); g.textAlign = 'center'; g.lineJoin = 'round'; g.font = '900 62px Inter, Arial Black, sans-serif'; g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 18; g.shadowOffsetY = 8; g.lineWidth = 14; g.strokeStyle = '#1e1416'; g.strokeText('SE VOCÊ FOSSE', 540, 285); g.shadowColor = 'transparent'; g.fillStyle = '#ffffff'; g.fillText('SE VOCÊ FOSSE', 540, 285); g.restore(); };
  g.save(); g.filter = 'blur(1.4px) brightness(0.82)'; g.drawImage(crowd, 0, 0); g.restore();
  g.save(); g.filter = 'blur(30px)'; g.drawImage(tint(her, '#3f7fff'), 0, 0); g.restore();
  g.save(); g.filter = 'blur(6px)'; g.drawImage(tint(her, '#dfeaff'), 0, 0); g.restore();
  g.drawImage(her, 0, 0);
  signCard();
  // camera flash burst from her phone
  { const fl = g.createRadialGradient(730, 700, 10, 730, 700, 220); fl.addColorStop(0, 'rgba(255,255,255,0.85)'); fl.addColorStop(1, 'rgba(255,255,255,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = fl; g.fillRect(0, 0, W, H); g.restore(); }
  // the hook banner, centred
  g.save(); g.translate(540, 1390); g.rotate(-0.03); g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 30; g.shadowOffsetY = 16;
  const bw = 900, bh = 200; const bgr = g.createLinearGradient(0, -bh / 2, 0, bh / 2); bgr.addColorStop(0, '#ff4a5a'); bgr.addColorStop(1, '#c81e3a'); g.fillStyle = bgr; g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, 34); g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 9; g.strokeStyle = '#1e1416'; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.roundRect(-bw / 2 + 12, -bh / 2 + 10, bw - 24, 60, 26); g.fill();
  g.textAlign = 'center'; g.lineJoin = 'round'; g.font = '900 54px Inter, Arial Black'; g.lineWidth = 12; g.strokeStyle = '#1e1416'; g.strokeText('DORMIU COM', 0, -18); g.fillStyle = '#ffffff'; g.fillText('DORMIU COM', 0, -18);
  g.font = '900 86px Inter, Arial Black'; g.lineWidth = 16; g.strokeText('1.057 EM 1 DIA?!', 0, 72, 840); g.fillStyle = '#ffd23f'; g.fillText('1.057 EM 1 DIA?!', 0, 72, 840); g.restore();
  // sparkles
  const spark = (x, y, r) => { g.save(); g.translate(x, y); g.fillStyle = '#ffffff'; g.shadowColor = '#9fd0ff'; g.shadowBlur = 18; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.25 : r; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fill(); g.restore(); };
  for (const [x, y, r] of [[90, 260, 20], [990, 260, 20], [150, 640, 14], [930, 900, 16], [110, 1000, 12]]) spark(x, y, r);
  { const v = g.createRadialGradient(540, 860, 420, 540, 860, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(4,6,24,0.78)'); g.fillStyle = v; g.fillRect(0, 0, W, H); }
  { const id = g.getImageData(0, 0, W, H), d = id.data; let s = 777; for (let i = 0; i < d.length; i += 4) { s = (s * 1103515245 + 12345) & 0x7fffffff; const n = ((s >> 16) % 13) - 6; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(id, 0, 0); }
  return out.toDataURL('image/png');
});
fs.writeFileSync('capa.png', Buffer.from(url.split(',')[1], 'base64')); console.log('wrote capa.png'); await br.close();
