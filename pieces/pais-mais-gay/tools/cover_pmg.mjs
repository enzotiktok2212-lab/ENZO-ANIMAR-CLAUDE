// cover: the map of South America at night-blue, BRAZIL raised as a dark mystery silhouette with a «?» and a gold medal «1»;
// the Argentine (shocked, hands on his head) bottom-left, a drag queen cheering with a rainbow flag bottom-right;
// title in Bowlby One (new font for this channel) in the lower-middle band. Everything that matters between y=280 and 1480.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const pw = require('playwright');
const font = fs.readFileSync('fonts/BowlbyOne.ttf').toString('base64');
const br = await pw.chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('pageerror', (e) => console.log('pageerror:', String(e)));
await pg.goto('file://' + path.resolve('index.html')); await pg.waitForFunction('typeof window.renderFrame === "function"');
const url = await pg.evaluate(async (font) => {
  const b = atob(font), u8 = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i);
  const ff = new FontFace('Bowlby', u8.buffer); document.fonts.add(ff); await ff.load();
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const saved = ctx; TT = 2.4; E0 = -1;
  const layer = (draw) => { const c = mk(); ctx = c.getContext('2d'); DEFER = []; draw(); const q = DEFER; DEFER = null; if (q) q.forEach((f) => f()); ctx = saved; return c; };
  let R = null;
  const map = layer(() => { const v = autoView('BRA', { h: 640, w: 760 }); const pr = mapView({ c: [v.c[0] + 1.5, v.c[1] + 2.5], z: v.z }, 2.4); R = mapDraw(2.4, pr, { focus: 'BRA', dark: true, k: 1 }); mapRings(R.cx, R.cy, 330, 0.7, 0.9); });
  const tano = layer(() => { ctx.translate(210, 1500); ctx.scale(0.95, 0.95); ctx.translate(-210, -G);
    hum(210, G, 1.0, P3(TANO, { arms: [armHead, armHead], mouth: 'o', eyes: 'wide', look: 0.6, tilt: -0.1, focus: null, noShadow: true })); });
  const drag = layer(() => { ctx.translate(880, 1500); ctx.scale(0.95, 0.95); ctx.translate(-880, -G);
    hum(880, G, 1.0, P3(DRAG, { arms: ['cheer', 'down'], mouth: 'shout', eyes: 'happy', look: -0.5, focus: null, noShadow: true })); });
  const out = mk(); const g = out.getContext('2d');
  g.drawImage(map, 0, 0);
  { const gr = g.createRadialGradient(R.cx, R.cy, 80, R.cx, R.cy, 520); gr.addColorStop(0, 'rgba(255,220,120,0.35)'); gr.addColorStop(1, 'rgba(255,220,120,0)'); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; }
  // gold medal on Brazil
  g.save(); g.translate(R.cx + 210, R.cy - 230); g.rotate(0.12); g.lineCap = 'round';
  g.lineWidth = 30; g.strokeStyle = '#009c3b'; g.beginPath(); g.moveTo(-60, -210); g.lineTo(0, -70); g.stroke(); g.strokeStyle = '#ffdf00'; g.beginPath(); g.moveTo(60, -210); g.lineTo(0, -70); g.stroke();
  g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 24; g.shadowOffsetY = 10; g.fillStyle = '#ffc21a'; g.beginPath(); g.arc(0, 30, 120, 0, Math.PI * 2); g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 10; g.strokeStyle = '#1e1416'; g.stroke(); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(0, 30, 88, 0, Math.PI * 2); g.fill(); g.stroke();
  g.font = '130px Bowlby'; g.textAlign = 'center'; g.lineWidth = 14; g.strokeStyle = '#1e1416'; g.strokeText('1', 0, 82); g.fillStyle = '#ffffff'; g.fillText('1', 0, 82); g.restore();
  // characters with a white rim
  const tint = (src, col) => { const c = mk(), x = c.getContext('2d'); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return c; };
  for (const L of [tano, drag]) { g.save(); g.filter = 'blur(12px)'; g.globalAlpha = 0.85; g.drawImage(tint(L, '#ffffff'), 0, 0); g.restore(); g.drawImage(L, 0, 0); }
  // a flag in the drag queen's raised hand, a «?!» by the Argentine
  g.save(); g.translate(330, 640); g.rotate(-0.15); g.font = '130px Bowlby'; g.textAlign = 'center'; g.lineWidth = 16; g.strokeStyle = '#1e1416'; g.strokeText('?!', 0, 0); g.fillStyle = '#74acdf'; g.fillText('?!', 0, 0); g.restore();
  // title band
  { const gr = g.createLinearGradient(0, 1080, 0, 1600); gr.addColorStop(0, 'rgba(8,12,40,0)'); gr.addColorStop(0.45, 'rgba(8,12,40,0.82)'); gr.addColorStop(1, 'rgba(8,12,40,0.95)'); g.fillStyle = gr; g.fillRect(0, 1080, W, 840); }
  g.save(); g.translate(540, 1238); g.rotate(-0.03); g.font = '44px Bowlby'; const tw = g.measureText('RANKING').width + 70; const rb = ['#e40303', '#ff8c00', '#ffed00', '#008026', '#004dff', '#750787'];
  g.beginPath(); g.roundRect(-tw / 2, -44, tw, 78, 39); g.save(); g.clip(); rb.forEach((c, i) => { g.fillStyle = c; g.fillRect(-tw / 2 + i * tw / 6, -44, tw / 6 + 1, 78); }); g.restore(); g.lineWidth = 7; g.strokeStyle = '#ffffff'; g.stroke();
  g.textAlign = 'center'; g.lineWidth = 9; g.strokeStyle = '#1e1416'; g.strokeText('RANKING', 0, 14); g.fillStyle = '#ffffff'; g.fillText('RANKING', 0, 14); g.restore();
  const title = (y, size, parts) => { g.save(); g.translate(540, y); g.rotate(-0.03); g.font = `${size}px Bowlby`; g.textAlign = 'left'; g.lineJoin = 'round';
    const ws = parts.map(([t]) => g.measureText(t).width), tot = ws.reduce((a, b) => a + b, 0), k = Math.min(1, 990 / tot); g.scale(k, k); let x = -tot / 2;
    parts.forEach(([t, c], i) => { g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowOffsetY = 12; g.shadowBlur = 10; g.lineWidth = size * 0.2; g.strokeStyle = '#0b0a1a'; g.strokeText(t, x, 0); g.shadowColor = 'transparent';
      if (c === 'rb') { const gr = g.createLinearGradient(x, -size, x + ws[i], 0); rb.forEach((cc, j) => gr.addColorStop(j / 5, cc)); g.fillStyle = gr; } else g.fillStyle = c; g.fillText(t, x, 0); x += ws[i]; }); g.restore(); };
  title(1370, 104, [['O PAÍS MAIS ', '#ffffff'], ['GAY', 'rb']]);
  title(1468, 84, [['DA AMÉRICA LATINA', '#ffd23f']]);
  return out.toDataURL('image/png');
}, font);
fs.writeFileSync('capa.png', Buffer.from(url.split(',')[1], 'base64')); console.log('capa.png'); await br.close();
