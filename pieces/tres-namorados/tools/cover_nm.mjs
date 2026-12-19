// cover: Bia big in the middle with a sly smile, the three boys behind her (blurred, each with his tag), the phone with
// «Ei… quem é Diego?» glowing at her side, and a two-line title in the lower band. node tools/cover_nm.mjs -> capa.png
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"');
const url = await pg.evaluate(async () => {
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const saved = ctx; TT = 3.1; E0 = -5;
  const layer = (draw) => { const c = mk(); ctx = c.getContext('2d'); DEFER = []; draw(); const q = DEFER; DEFER = null; if (q) q.forEach((f) => f()); ctx = saved; return c; };
  const bg = layer(() => nmRestaurant(3.1, { seed: 7 }));
  const boys = layer(() => { [[200, N_RAFA], [540, N_DIEGO], [880, N_LEO]].forEach(([x, B], i) => { ctx.save(); ctx.translate(x, i === 1 ? 980 : 1040); ctx.scale(0.9, 0.9); ctx.translate(-x, -1400); hum(x, 1400, 1.0, NM(B, { arms: ['down', 'down'], mouth: 'smile', eyes: 'happy', look: (1 - i) * 0.4, focus: null })); ctx.restore(); }); });
  const her = layer(() => nmBust(540, 860, 250, N_BIA_DRESS, { eyes: 'narrow', narrow: true, mouth: 'smirk', look: 0.7, brows: -0.3, blush: 0.6, tilt: -0.05 }));
  const phone = layer(() => nmPhone(860, 1060, 0.62, { rot: 0.14, glow: 1, screen: () => nmLock('00:15', '13 de junho', [{ who: 'Rafa', txt: 'Ei… quem é Diego?', c: NM_C.rafa }], 1) }));
  const out = mk(); const g = out.getContext('2d');
  g.save(); g.filter = 'blur(8px)'; g.drawImage(bg, 0, 0); g.restore();
  g.save(); g.filter = 'blur(5px)'; g.globalAlpha = 0.95; g.drawImage(boys, 0, 0); g.restore();
  // name pills over the boys
  const pill = (t, x, y, c) => { g.save(); g.translate(x, y); g.font = '900 40px Inter, Arial Black'; const w = g.measureText(t).width + 80; g.fillStyle = '#1c1a22'; g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.roundRect(-w / 2, -32, w, 64, 32); g.fill(); g.stroke(); g.fillStyle = c; g.beginPath(); g.arc(-w / 2 + 34, 0, 11, 0, Math.PI * 2); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(t, 16, 14); g.restore(); };
  pill('RAFA', 200, 330, '#2a9d8f'); pill('DIEGO', 540, 270, '#3f6fc4'); pill('LÉO', 880, 330, '#8a5ad8');
  const tint = (src, col) => { const c = mk(), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; };
  g.save(); g.filter = 'blur(18px)'; g.globalAlpha = 0.8; g.drawImage(tint(her, '#ffd9a0'), 0, 0); g.restore();
  g.drawImage(her, 0, 0); g.drawImage(phone, 0, 0);
  { const gr = g.createLinearGradient(0, 1150, 0, 1600); gr.addColorStop(0, 'rgba(18,8,12,0)'); gr.addColorStop(0.45, 'rgba(18,8,12,0.85)'); gr.addColorStop(1, 'rgba(18,8,12,0.97)'); g.fillStyle = gr; g.fillRect(0, 1150, W, 770); }
  const title = (y, size, parts) => { g.save(); g.translate(540, y); g.rotate(-0.02); g.font = `900 ${size}px Inter, Arial Black`; g.textAlign = 'left'; g.lineJoin = 'round';
    const ws = parts.map(([t]) => g.measureText(t).width), tot = ws.reduce((a, b) => a + b, 0), k = Math.min(1, 980 / tot); g.scale(k, k); let x = -tot / 2;
    parts.forEach(([t, c], i) => { g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowOffsetY = 10; g.shadowBlur = 12; g.lineWidth = size * 0.17; g.strokeStyle = '#140a10'; g.strokeText(t, x, 0); g.shadowColor = 'transparent'; g.fillStyle = c; g.fillText(t, x, 0); x += ws[i]; }); g.restore(); };
  title(1380, 104, [['3 NAMORADOS', '#ffd23f']]);
  title(1490, 88, [['E NENHUM ', '#ffffff'], ['SABE', '#ff4f7a']]);
  return out.toDataURL('image/png');
});
fs.writeFileSync('capa.png', Buffer.from(url.split(',')[1], 'base64')); console.log('capa.png'); await br.close();
