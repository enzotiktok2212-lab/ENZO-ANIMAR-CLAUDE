// the cover (thumbnail): node tools/cover.mjs -> capa.png (1080x1920)
// Professional thumbnail: the awards stage blurred behind (depth), Lana big in front with a pink rim light,
// a 3-line title in Bungee with 3D relief and gradient fills, one hook tag, vignette and dark bands.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e))); pg.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
const font = 'file://' + path.resolve('fonts/Bungee-Regular.ttf');
const url = await pg.evaluate(async (font) => {
  const ff = new FontFace('Bungee', `url(${font})`); await ff.load(); document.fonts.add(ff);
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const saved = ctx; TT = 1.2; E0 = 0;
  const layer = (draw) => { const c = mk(); ctx = c.getContext('2d'); DEFER = []; draw(); const q = DEFER; DEFER = null; q.forEach((f) => f()); ctx = saved; return c; };

  // 1 — background: the awards stage, zoomed on the trophy screen, then blurred
  const bg = layer(() => { ctx.translate(540, 820); ctx.scale(1.25, 1.25); ctx.translate(-540, -700); setAwards(1.2);
    cbGlow(540, 450, 520, '#ff4f9a', 0.35); });
  // 2 — Lana, big: pink top, «LANA» necklace, gold hoops; holding the trophy, shocked
  const LS = 1.8, LX = 540, LY = 2330;
  const lana = layer(() => { ctx.translate(LX, LY); ctx.scale(LS, LS); ctx.translate(-540, -G);
    hum(540, G, 1.0, P2(LANA, { arms: ['hip', 'up'], eyes: 'wide', mouth: 'o', brows: 0.7, look: 0.15, focus: null,
      hold: (hx, hy) => cbBill(hx + 6, hy + 14, 0.68, 0.22) })); });
  // 3 — flying bills (the $12,000 hook)
  const bills = layer(() => { const B = [[150, 1180, 1.25, -0.5], [940, 1130, 1.1, 0.45], [110, 1540, 1.0, 0.3], [990, 1480, 1.2, -0.35], [150, 790, 0.8, 0.2]];
    for (const [x, y, s, r] of B) cbBill(x, y, s, r); });

  const out = mk(); const g = out.getContext('2d');
  g.filter = 'blur(10px) saturate(1.25)'; g.drawImage(bg, -30, -30, W + 60, H + 60); g.filter = 'none';
  // bokeh lights over the blurred stage
  const R = (i) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
  for (let i = 0; i < 34; i++) { const x = R(i) * W, y = 300 + R(i + 50) * 1100, r = 18 + R(i + 99) * 46, c = ['#ffd23f', '#ff4f9a', '#ffffff', '#ff8fc0'][i % 4];
    const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c + 'cc'); gr.addColorStop(0.7, c + '55'); gr.addColorStop(1, c + '00');
    g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
  g.globalCompositeOperation = 'source-over';
  // camera-flash bursts
  for (const [x, y, r] of [[120, 820, 150], [980, 680, 170], [70, 1300, 120]]) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.25, 'rgba(255,240,250,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.save(); g.translate(x, y); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 5; for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(-r * 0.75, 0); g.lineTo(r * 0.75, 0); g.stroke(); } g.restore(); }
  // a soft warm spotlight cone on Lana
  { const gr = g.createRadialGradient(560, 1250, 60, 560, 1250, 760); gr.addColorStop(0, 'rgba(255,214,235,0.45)'); gr.addColorStop(1, 'rgba(255,214,235,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  // Lana: pink rim light (a blurred, tinted silhouette behind) + a soft drop shadow, then her sharp
  const tint = (src, col) => { const c = mk(), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; };
  const rim = tint(lana, '#ff5fa8');
  g.save(); g.filter = 'blur(22px)'; g.globalAlpha = 0.95; g.drawImage(rim, 0, 0); g.drawImage(rim, 0, 0); g.restore();
  g.save(); g.filter = 'blur(4px)'; g.drawImage(tint(lana, '#ffe0ef'), 0, 0); g.restore();
  g.drawImage(lana, 0, 0);
  g.save(); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 18; g.shadowOffsetY = 10; g.drawImage(bills, 0, 0); g.restore();
  // vignette + dark bands top and bottom
  { const gr = g.createRadialGradient(540, 1050, 380, 540, 1050, 1250); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(8,0,12,0.78)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  { const gr = g.createLinearGradient(0, 0, 0, 800); gr.addColorStop(0, 'rgba(14,2,16,0.95)'); gr.addColorStop(0.7, 'rgba(14,2,16,0.75)'); gr.addColorStop(1, 'rgba(14,2,16,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, 800); }
  { const gr = g.createLinearGradient(0, 1500, 0, H); gr.addColorStop(0, 'rgba(14,2,16,0)'); gr.addColorStop(1, 'rgba(14,2,16,0.7)'); g.fillStyle = gr; g.fillRect(0, 1500, W, H - 1500); }

  // title: thick outline, 3D relief, gradient fill
  function title(txt, x, y, size, stops, o = {}) {
    g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.font = `${size}px Bungee`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    let s = size; while (g.measureText(txt).width > (o.max || 980)) { s -= 2; g.font = `${s}px Bungee`; }
    const d = Math.round(s * 0.09);
    g.lineJoin = 'round';
    g.save(); g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 30; g.shadowOffsetY = 14; g.fillStyle = '#1a0612'; g.fillText(txt, d, d); g.restore();
    for (let k = d; k > 0; k--) { g.lineWidth = s * 0.16; g.strokeStyle = o.deep || '#3a0820'; g.strokeText(txt, k, k); g.fillStyle = o.deep || '#3a0820'; g.fillText(txt, k, k); }
    g.lineWidth = s * 0.16; g.strokeStyle = '#14040d'; g.strokeText(txt, 0, 0);
    const m = g.measureText(txt), top = -m.actualBoundingBoxAscent, bot = m.actualBoundingBoxDescent;
    const gr = g.createLinearGradient(0, top, 0, bot); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); g.fillStyle = gr; g.fillText(txt, 0, 0);
    // glossy top highlight
    g.save(); g.beginPath(); g.rect(-W, top, 2 * W, (bot - top) * 0.42); g.clip(); g.globalAlpha = 0.35; g.fillStyle = '#ffffff'; g.fillText(txt, 0, 0); g.restore();
    g.restore();
  }
  title('SE VOCÊ FOSSE', 540, 335, 76, ['#ffffff', '#ffe6f1'], { deep: '#5a1030', rot: -0.03, max: 860 });
  title('LANA', 540, 505, 168, ['#ffc2de', '#ff4f9a', '#d81b6e'], { deep: '#4a0624', rot: -0.03 });
  title('RHOADES', 540, 655, 138, ['#fff6b8', '#ffd23f', '#f09a1a'], { deep: '#5a3204', rot: -0.03, max: 900 });

  // the one hook tag: a tilted sticker near the bottom
  g.save(); g.translate(540, 1412); g.rotate(-0.035);
  g.font = '50px Bungee'; const t1 = 'GANHOU SÓ', t2 = '12 MIL?!';
  const wd = 720, ht = 164;
  g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 26; g.shadowOffsetY = 12;
  g.fillStyle = '#14040d'; g.beginPath(); g.roundRect(-wd / 2 - 10, -ht / 2 - 10, wd + 20, ht + 20, 34); g.fill(); g.shadowColor = 'transparent';
  const gr = g.createLinearGradient(0, -ht / 2, 0, ht / 2); gr.addColorStop(0, '#ff2e63'); gr.addColorStop(1, '#c8103e'); g.fillStyle = gr; g.beginPath(); g.roundRect(-wd / 2, -ht / 2, wd, ht, 28); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.roundRect(-wd / 2 + 10, -ht / 2 + 8, wd - 20, ht * 0.36, 22); g.fill();
  g.textAlign = 'center'; g.lineJoin = 'round';
  g.lineWidth = 12; g.strokeStyle = '#4a0618'; g.strokeText(t1, 0, -22); g.fillStyle = '#ffffff'; g.fillText(t1, 0, -22);
  g.font = '74px Bungee'; g.strokeText(t2, 0, 58); const gy = g.createLinearGradient(0, 0, 0, 58); gy.addColorStop(0, '#fff6b8'); gy.addColorStop(1, '#ffd23f'); g.fillStyle = gy; g.fillText(t2, 0, 58);
  g.restore();
  return out.toDataURL('image/png');
}, font);
fs.writeFileSync('capa.png', Buffer.from(url.split(',')[1], 'base64')); console.log('capa.png'); await br.close();
