// the cover: node tools/cover_bm.mjs -> capa.png (1080x1920), centred. Beach; Rafa in the middle caught looking (eyes wide),
// his girlfriend with arms crossed on one side, the caveman ("foi a evolução") on the other; a glowing hourglass outline
// above; a two-colour title. Everything that matters between y=280 and y=1480.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
const url = await pg.evaluate(async () => {
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const saved = ctx; TT = 2.1; E0 = -1;
  const layer = (draw) => { const c = mk(); ctx = c.getContext('2d'); DEFER = []; draw(); const q = DEFER; DEFER = null; q.forEach((f) => f()); ctx = saved; return c; };
  const bg = layer(() => { ctx.translate(540, 900); ctx.scale(1.15, 1.15); ctx.translate(-540, -900); setBeach(2.1); });
  const sil = layer(() => { bmSil(540, 590, 0.55, 0.7, { glow: 1, c: '#ffffff', lw: 10, arrows: 1 }); });
  const cast = layer(() => { ctx.translate(540, 1600); ctx.scale(1.25, 1.25); ctx.translate(-540, -G);
    hum(250, G, 0.95, BM(JU, { arms: ['cross', 'cross'], mouth: 'frown', eyes: 'narrow', look: 0.5, focus: null, noShadow: false }));
    hum(830, G, 0.92, BM(CAVE_M, { arms: [[2.5, 0.4], 'down'], mouth: 'grin', eyes: 'happy', flip: true, look: -0.4, focus: null }));
    hum(540, G + 10, 1.05, BM(RAFA_BEACH, { arms: [[0.3, -0.4], [1.9, -2.6]], lean: -0.08, mouth: 'o', eyes: 'wide', look: -0.2, focus: null })); });
  const out = mk(); const g = out.getContext('2d'); g.drawImage(bg, 0, 0);
  { const gr = g.createRadialGradient(540, 420, 80, 540, 420, 600); gr.addColorStop(0, 'rgba(255,240,180,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  g.drawImage(sil, 0, 0); g.drawImage(cast, 0, 0);
  // the "0,7" tag next to the outline
  g.save(); g.translate(820, 500); g.rotate(0.1); g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 18; g.shadowOffsetY = 8; g.fillStyle = '#e0403a'; g.beginPath(); g.roundRect(-110, -56, 220, 112, 26); g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 7; g.strokeStyle = '#1e1416'; g.stroke();
  g.font = '900 64px Inter, Arial Black'; g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.fillText('-30%', 0, 22); g.restore();
  g.save(); g.translate(300, 640); g.rotate(-0.12); g.font = '900 150px Inter, Arial Black'; g.textAlign = 'center'; g.lineWidth = 14; g.strokeStyle = '#1e1416'; g.strokeText('!', 0, 0); g.fillStyle = '#ffd23f'; g.fillText('!', 0, 0); g.restore();
  { const gr = g.createLinearGradient(0, 1150, 0, 1600); gr.addColorStop(0, 'rgba(10,14,30,0)'); gr.addColorStop(0.45, 'rgba(10,14,30,0.7)'); gr.addColorStop(1, 'rgba(10,14,30,0.85)'); g.fillStyle = gr; g.fillRect(0, 1150, W, 770); }
  g.save(); g.translate(540, 1320); g.rotate(-0.02); g.textAlign = 'center'; g.lineJoin = 'round'; g.font = '900 60px Inter, Arial Black'; g.lineWidth = 16; g.strokeStyle = '#1a0e12'; g.strokeText('POR QUE OS HOMENS AMAM', 0, 0); g.fillStyle = '#ffffff'; g.fillText('POR QUE OS HOMENS AMAM', 0, 0); g.restore();
  g.save(); g.translate(540, 1458); g.rotate(-0.02); g.font = '900 160px Inter, Arial Black, sans-serif'; g.textAlign = 'left'; g.lineJoin = 'round';
  const parts = [['BUM', '#ffffff'], ['BUM?', '#ffd23f']]; const ws = parts.map(([t]) => g.measureText(t).width), k = Math.min(1, 960 / (ws[0] + ws[1])); g.scale(k, k); let x = -(ws[0] + ws[1]) / 2;
  parts.forEach(([t, c], i) => { g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowOffsetY = 12; g.shadowBlur = 12; g.lineWidth = 28; g.strokeStyle = '#1a0e12'; g.strokeText(t, x, 0); g.shadowColor = 'transparent'; g.fillStyle = c; g.fillText(t, x, 0); x += ws[i]; });
  g.restore();
  return out.toDataURL('image/png');
});
fs.writeFileSync('capa.png', Buffer.from(url.split(',')[1], 'base64')); console.log('capa.png'); await br.close();
