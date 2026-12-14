// the cover: node tools/cover.mjs -> capa.png (1080x1920). The Mia Khalifa cover's idea (him holding up a name
// sign, his name big below in white + yellow) on HIS ISLAND: the island and the striped temple with the gold dome
// big and clear at the top, only the most famous names around him (neutral, with name cards — nothing implied),
// documents and e-mails flying (the files). Everything that matters between y=240 and y=1500.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"', null, { timeout: 30000 });
const url = await pg.evaluate(async () => {
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const saved = ctx; TT = 1.3; E0 = 0;
  const layer = (draw) => { const c = mk(); ctx = c.getContext('2d'); DEFER = []; draw(); const q = DEFER; DEFER = null; q.forEach((f) => f()); ctx = saved; return c; };
  // 1 — sunset sky, sea, the island with the temple BIG at the top
  const bg = layer(() => {
    s5Grad(['#ff7a4a', '#ffa868', '#ffd8a0'], 0, 1060); s5Sun(700, 860, 170, 1.3, '#fff0c0');
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i - 4.5) * 0.22; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,230,180,0.10)'; ctx.beginPath(); ctx.moveTo(700, 860); ctx.lineTo(700 + Math.cos(a - 0.06) * 1600, 860 + Math.sin(a - 0.06) * 1600); ctx.lineTo(700 + Math.cos(a + 0.06) * 1600, 860 + Math.sin(a + 0.06) * 1600); ctx.closePath(); ctx.fill(); ctx.restore(); }
    s5Clouds(1.3, 640, 3, 0.55);
    const sea = ctx.createLinearGradient(0, 1040, 0, 1920); sea.addColorStop(0, '#2aa8c0'); sea.addColorStop(1, '#0a4a6a'); ctx.fillStyle = sea; ctx.fillRect(0, 1040, W, 900);
    ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = '#ffe0b0'; ctx.lineWidth = 4; for (let k = 0; k < 16; k++) { const y = 1080 + k * 60; ctx.beginPath(); for (let x = -100 + (k % 2) * 90; x < 1180; x += 180) { ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 40, y - 8, x + 80, y); } ctx.stroke(); } ctx.restore();
    // the island: sand ring, green hill, palms, the villa, the temple on top
    ctx.save(); ctx.translate(640, 1060); ctx.scale(1.05, 1.05);
    cbShape(cbP.ell(0, 30, 520, 95), '#f4e2b4', { bb: [-70, 130], shade: 6 }); cbShape(cbP.smooth([[-480, 40], [-320, -90], [-110, -170], [140, -160], [360, -80], [500, 40]]), '#3f9a5a', { bb: [-170, 40], shade: 12 });
    cbShape(cbP.rr(-420, -80, 200, 80, 8), '#f4eee2', { bb: [-80, 0], shade: 6 }); cbShape(cbP.poly([[-436, -80], [-204, -80], [-320, -140]]), '#3f8fd8', { bb: [-140, -80], shade: 4 });
    for (const [x, s] of [[-460, 0.34], [-180, 0.3], [300, 0.34], [450, 0.3]]) lPalm(x, 30, s, 1.3);
    epTemple(40, -150, 1.15, 1.3, 1); ctx.restore();
    cbGlow(690, 780, 220, '#ffe080', 0.45);
    ctx.save(); ctx.translate(180, 1180); cbShape(cbP.poly([[-120, 0], [120, 0], [96, 36], [-96, 36]]), '#ffffff', { bb: [0, 36], shade: 5 }); cbShape(cbP.rr(-56, -34, 112, 34, 8), '#e8eef4', { bb: [-34, 0], shade: 4 }); ctx.restore();
  });
  // 2 — only the most famous names, standing at the sides (neutral), with name cards
  const VIPS = [[CLINTON, 95, 'BILL CLINTON'], [TRUMP, 990, 'DONALD TRUMP'], [ANDREW, 250, 'PRÍNCIPE ANDREW'], [GATES, 820, 'BILL GATES']];
  const vip = layer(() => { VIPS.forEach(([P, x, n], i) => { const y = i < 2 ? 1560 : 1700; hum(x, y, i < 2 ? 0.62 : 0.7, P2(P, { arms: ['hip', 'hip'], eyes: 'open', mouth: 'flat', look: x < 540 ? 0.4 : -0.4, flip: x > 540, focus: null, hat: P === ANDREW ? 'crown' : null })); }); });
  // 3 — him, center, holding the sign up
  let HAND = null; const man = layer(() => { ctx.translate(420, 1650); ctx.scale(1.38, 1.38); ctx.translate(-540, -G);
    const r = hum(540, G, 1.0, P2(EP, { outfit: 'sweater', cloth: { ...EP_ISLAND.cloth }, arms: ['hip', 'up'], eyes: 'open', mouth: 'smirk', look: -0.05, focus: null })); HAND = r.hand(1); });
  const out = mk(); const g = out.getContext('2d'); g.drawImage(bg, 0, 0);
  // documents and e-mails flying around (behind the people)
  const doc = (x, y, r, kind) => { g.save(); g.translate(x, y); g.rotate(r); g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 14; g.shadowOffsetY = 8;
    if (kind === 'mail') { g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-120, -70, 240, 140, 12); g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = '#1e1416'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#2f6ab8'; g.beginPath(); g.roundRect(-120, -70, 240, 36, [12, 12, 0, 0]); g.fill(); g.fillStyle = '#ffffff'; g.font = '900 22px Inter, Arial Black'; g.textAlign = 'left'; g.fillText('✉ E-MAIL', -104, -44);
      g.fillStyle = '#1e1416'; g.font = '700 18px Inter, Arial'; g.fillText('De: J. Epstein', -104, -6); g.fillStyle = '#9a9aa4'; for (let k = 0; k < 3; k++) g.fillRect(-104, 12 + k * 16, k === 2 ? 120 : 200, 6); }
    else { g.fillStyle = '#d9b57a'; g.beginPath(); g.roundRect(-110, -140, 220, 280, 10); g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = '#1e1416'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#3a2a1a'; g.font = '900 28px Inter, Arial Black'; g.textAlign = 'center'; g.fillText('EPSTEIN', 0, -90); g.fillStyle = '#a8885a'; for (let k = 0; k < 4; k++) g.fillRect(-80, -60 + k * 30, 160, 6);
      g.save(); g.rotate(-0.2); g.strokeStyle = '#d8202a'; g.lineWidth = 5; g.strokeRect(-95, 60, 190, 46); g.fillStyle = '#d8202a'; g.font = '900 24px Inter, Arial Black'; g.fillText('CONFIDENCIAL', 0, 92); g.restore(); }
    g.restore(); };
  doc(110, 700, -0.2, 'file'); doc(975, 690, 0.2, 'mail'); doc(130, 980, 0.12, 'mail'); doc(1000, 1000, -0.14, 'file');
  g.save(); g.shadowColor = 'rgba(20,10,20,0.45)'; g.shadowBlur = 18; g.shadowOffsetY = 10; g.drawImage(vip, 0, 0); g.restore();
  // name cards over the famous ones
  const card = (x, y, n) => { g.save(); g.translate(x, y); g.rotate(-0.04); g.font = '900 30px Inter, Arial Black'; const w = g.measureText(n).width + 40; g.shadowColor = 'rgba(0,0,0,0.4)'; g.shadowBlur = 10; g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-w / 2, -26, w, 52, 12); g.fill(); g.shadowColor = 'transparent'; g.fillStyle = '#e0303a'; g.beginPath(); g.roundRect(-w / 2, -26, w, 12, [12, 12, 0, 0]); g.fill(); g.strokeStyle = '#1e1416'; g.lineWidth = 4; g.beginPath(); g.roundRect(-w / 2, -26, w, 52, 12); g.stroke(); g.fillStyle = '#1e1416'; g.textAlign = 'center'; g.fillText(n, 0, 20); g.restore(); };
  // him with a warm rim light
  const tint = (src, col) => { const c = mk(), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; };
  g.save(); g.filter = 'blur(16px)'; g.drawImage(tint(man, '#ffcf7a'), 0, 0); g.restore(); g.save(); g.filter = 'blur(3px)'; g.drawImage(tint(man, '#fff2d8'), 0, 0); g.restore(); g.drawImage(man, 0, 0);
  card(95, 1030, 'CLINTON'); card(990, 1030, 'TRUMP'); card(250, 1118, 'ANDREW'); card(820, 1118, 'GATES');
  // the sign held up, under the island
  const sy = Math.max(330, HAND[1] - 70); g.save(); g.translate(540, sy); g.rotate(-0.03); g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 30; g.shadowOffsetY = 16;
  g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(-400, -95, 800, 190, 22); g.fill(); g.shadowColor = 'transparent';
  g.save(); g.beginPath(); g.roundRect(-400, -95, 800, 190, 22); g.clip(); g.fillStyle = '#e0303a'; g.fillRect(-400, -95, 800, 54); g.fillStyle = '#f2f2f4'; g.fillRect(-400, 52, 800, 43); g.restore();
  g.lineWidth = 8; g.strokeStyle = '#1e1416'; g.beginPath(); g.roundRect(-400, -95, 800, 190, 22); g.stroke();
  g.font = '900 84px Inter, Arial Black, sans-serif'; g.textAlign = 'center'; g.fillStyle = '#1e1416'; g.fillText('JEFFREY EPSTEIN', 0, 54, 740); g.restore();
  const spark = (x, y, r) => { g.save(); g.translate(x, y); g.fillStyle = '#fff6c2'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.25 : r; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fill(); g.restore(); };
  for (const [x, y, r] of [[960, 300, 24], [120, 320, 20], [700, 620, 20], [880, 760, 16], [300, 600, 16], [560, 250, 18]]) spark(x, y, r);
  { const gr = g.createRadialGradient(540, 900, 460, 540, 900, 1250); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(20,6,20,0.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  { const gr = g.createLinearGradient(0, 1280, 0, 1600); gr.addColorStop(0, 'rgba(10,20,40,0)'); gr.addColorStop(1, 'rgba(10,20,40,0.55)'); g.fillStyle = gr; g.fillRect(0, 1280, W, 320); }
  g.save(); g.translate(540, 1450); g.rotate(-0.02); g.font = '900 118px Inter, Arial Black, sans-serif'; g.textAlign = 'left'; g.lineJoin = 'round';
  const w1 = g.measureText('JEFFREY ').width, w2 = g.measureText('EPSTEIN.').width, k = Math.min(1, 980 / (w1 + w2)); g.scale(k, k); let x = -(w1 + w2) / 2;
  for (const [t, c] of [['JEFFREY ', '#ffffff'], ['EPSTEIN.', '#ffd23f']]) { g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowOffsetY = 12; g.shadowBlur = 12; g.lineWidth = 26; g.strokeStyle = '#1a0e12'; g.strokeText(t, x, 0); g.shadowColor = 'transparent'; g.fillStyle = c; g.fillText(t, x, 0); x += g.measureText(t).width; }
  g.restore();
  return out.toDataURL('image/png');
});
fs.writeFileSync('capa.png', Buffer.from(url.split(',')[1], 'base64')); console.log('capa.png'); await br.close();
