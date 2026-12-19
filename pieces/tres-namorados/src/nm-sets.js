// =====================================================================
//  «Três namorados» — SETS with depth and light: a back wall with detail, a perspective floor, practical lights
//  (lamps, windows, neon, candles) that glow additively, blurred people far behind and blurred foreground pieces.
//  Feet line G (= SV_GROUND 1400). Vanishing point (540, 760).
// =====================================================================
const NV = [540, 760];
function nmFloor(y0, c1, c2, o = {}) {   // floor from y0 to the bottom, planks/tiles converging to NV
  const g = ctx.createLinearGradient(0, y0, 0, 2400); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-900, y0, W + 1800, 2400);
  ctx.save(); ctx.globalAlpha = o.a ?? 0.22; ctx.strokeStyle = o.line || cbTone(c1, -0.45); ctx.lineWidth = 3;
  for (let i = -14; i <= 14; i++) { const xb = 540 + i * (o.step || 150); ctx.beginPath(); ctx.moveTo(lerp(NV[0], xb, (y0 - NV[1]) / (2200 - NV[1])), y0); ctx.lineTo(xb, 2200); ctx.stroke(); }
  if (o.tiles) for (let k = 0; k < 10; k++) { const yy = y0 + (2200 - y0) * (k / 10) ** 1.6; ctx.beginPath(); ctx.moveTo(-900, yy); ctx.lineTo(W + 900, yy); ctx.stroke(); }
  ctx.restore();
  ctx.save(); const sh = ctx.createLinearGradient(0, y0, 0, y0 + 60); sh.addColorStop(0, 'rgba(0,0,0,0.25)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sh; ctx.fillRect(-900, y0, W + 1800, 60); ctx.restore();
}
function nmCity(x, y, w, h, sky, o = {}) {   // a window view: sky gradient, two rows of buildings with lit windows
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); sky.forEach((c, i) => g.addColorStop(i / (sky.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  if (o.sun) { nmGlow(x + w * 0.7, y + h * 0.62, w * 0.5, o.sun, 0.6); cbShape(cbP.ell(x + w * 0.7, y + h * 0.66, 46, 46), '#fff2c0', { flat: true, shade: 0, line: false }); }
  if (o.moon) { cbShape(cbP.ell(x + w * 0.78, y + h * 0.2, 34, 34), '#fff8de', { flat: true, shade: 0, line: false }); nmGlow(x + w * 0.78, y + h * 0.2, 140, 'rgba(255,248,222,1)', 0.35); }
  for (const [row, col, sc] of [[0, o.far || '#6a5a8a', 0.7], [1, o.near || '#3a3058', 1]]) { const R = RNG('city' + row + (o.seed || ''));
    for (let bx = x - 20; bx < x + w + 40;) { const bw = R.r(50, 110) * sc, bh = R.r(h * 0.25, h * 0.62) * (row ? 0.85 : 1);
      ctx.fillStyle = col; ctx.fillRect(bx, y + h - bh, bw, bh);
      if (o.lit) { for (let wy = y + h - bh + 14; wy < y + h - 12; wy += 22 * sc) for (let wx = bx + 8; wx < bx + bw - 10; wx += 18 * sc) if (R.r(0, 1) < o.lit) { ctx.fillStyle = R.r(0, 1) < 0.5 ? '#ffd98a' : '#ffe9b8'; ctx.fillRect(wx, wy, 8 * sc, 11 * sc); } }
      bx += bw + R.r(2, 14); } }
  ctx.restore();
}
function nmWindow(x, y, w, h, draw, frame = '#f4ece0', o = {}) {
  draw(x, y, w, h);
  ctx.save(); ctx.globalAlpha = 0.14; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x + w * 0.1, y); ctx.lineTo(x + w * 0.3, y); ctx.lineTo(x + w * 0.05, y + h); ctx.lineTo(x - w * 0.15, y + h); ctx.fill(); ctx.restore();
  cbShape(() => { ctx.rect(x - 22, y - 22, w + 44, h + 44); ctx.rect(x, y, w, h); }, frame, { flat: true, shade: 0, lw: 6 });
  cbLine([[x + w / 2, y], [x + w / 2, y + h]], { w: 14, c: frame }); cbLine([[x, y + h * 0.42], [x + w, y + h * 0.42]], { w: 12, c: frame });
  cbShape(cbP.rr(x - 40, y + h + 14, w + 80, 26, 8), cbTone(frame, -0.08), { flat: true, shade: 0, lw: 5 });
  if (o.curtain) for (const sd of [-1, 1]) { const cx = sd < 0 ? x - 30 : x + w + 30; cbShape(cbP.smooth([[cx - 70, y - 60], [cx + 70, y - 60], [cx + 50 + Math.sin(TT * 0.8) * 6, y + h * 0.5], [cx + 80, y + h + 60], [cx - 80, y + h + 60], [cx - 50, y + h * 0.5]]), o.curtain, { bb: [y, y + h], shade: 10, lw: 5 });
    ctx.save(); ctx.globalAlpha = 0.25; for (let k = -1; k <= 1; k++) cbLine([[cx + k * 30, y - 40], [cx + k * 34, y + h + 40]], { w: 4, c: cbTone(o.curtain, -0.4) }); ctx.restore(); }
}
function nmPlant(x, y, s, lt = TT, c = '#3f8a4a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 9; i++) { const a = -1.4 + i * 0.35 + Math.sin(lt * 0.9 + i) * 0.03; ctx.save(); ctx.rotate(a); cbShape(cbP.smooth([[0, 0], [-34, -120], [0, -250 - (i % 3) * 30], [34, -120]]), i % 2 ? c : cbTone(c, 0.12), { bb: [-280, 0], shade: 6, lw: 5 }); cbLine([[0, -10], [0, -220]], { w: 3, c: cbTone(c, -0.35) }); ctx.restore(); }
  cbShape(cbP.poly([[-90, -10], [90, -10], [70, 150], [-70, 150]]), '#c8754a', { bb: [-10, 150], shade: 8, lw: 6 }); cbShape(cbP.rr(-100, -26, 200, 34, 10), '#d88a5a', { flat: true, shade: 0, lw: 6 }); ctx.restore(); }
function nmFrame(x, y, w, h, inner, c = '#2a2420') { cbShape(cbP.rr(x, y, w, h, 6), c, { bb: [y, y + h], shade: 4, lw: 5 }); cbShape(cbP.rr(x + 14, y + 14, w - 28, h - 28, 3), '#f4ece0', { flat: true, shade: 0, lw: 3 }); ctx.save(); ctx.beginPath(); ctx.rect(x + 24, y + 24, w - 48, h - 48); ctx.clip(); inner(x + 24, y + 24, w - 48, h - 48); ctx.restore(); }
function nmArt(seed) { return (x, y, w, h) => { const R = RNG('art' + seed); ctx.fillStyle = ['#f2c6a0', '#a8d0e8', '#e8b0c0'][seed % 3]; ctx.fillRect(x, y, w, h); for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#d8344f', '#2a9d8f', '#f2c94c', '#3f6fc4'][(i + seed) % 4]; ctx.beginPath(); ctx.arc(x + R.r(0, w), y + R.r(0, h), R.r(w * 0.1, w * 0.35), 0, TAU); ctx.fill(); } }; }
function nmSofa(x, y, s, c = '#4a6a8a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-460, -330, 920, 230, 60), cbTone(c, -0.05), { bb: [-330, -100], shade: 10, lw: 6 });
  for (const k of [-1, 0, 1]) cbShape(cbP.rr(k * 290 - 140, -190, 280, 130, 34), c, { bb: [-190, -60], shade: 8, lw: 5 });
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 470 - 70, -250, 140, 250, 50), cbTone(c, -0.1), { bb: [-250, 0], shade: 10, lw: 6 });
  cbShape(cbP.rr(-440, -80, 880, 80, 20), cbTone(c, -0.18), { flat: true, shade: 0, lw: 6 });
  cbShape(cbP.rr(-330, -250, 150, 120, 40), '#f2c94c', { bb: [-250, -130], shade: 6, lw: 5 }); cbShape(cbP.rr(190, -240, 140, 110, 40), '#f4ece0', { bb: [-240, -130], shade: 6, lw: 5 });
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 380 - 12, 0, 24, 40, 6), '#2a1e18', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
function nmLamp(x, y, lt, on = 1) { cbLine([[x, y], [x, G + 20]], { w: 10, c: '#2a2420' }); cbShape(cbP.ell(x, G + 20, 70, 16), '#2a2420', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.poly([[x - 90, y + 120], [x + 90, y + 120], [x + 55, y], [x - 55, y]]), '#f4e2c0', { bb: [y, y + 120], shade: 6, lw: 5 });
  if (on) { nmGlow(x, y + 80, 380, 'rgba(255,200,120,1)', 0.45 * on); nmCone(x, y + 120, 560, 900, 'rgba(255,214,150,1)', 0.16 * on); } }
function nmPendant(x, y, lt, c = '#c89a3a') { const sw2 = Math.sin(lt * 0.7 + x) * 0.02; ctx.save(); ctx.translate(x, -300); ctx.rotate(sw2); cbLine([[0, 0], [0, y + 300]], { w: 4, c: '#1a1410' });
  cbShape(cbP.smooth([[-80, y + 380], [-60, y + 320], [0, y + 290], [60, y + 320], [80, y + 380]]), c, { bb: [y + 290, y + 380], shade: 6, lw: 5 }); ctx.restore();
  nmGlow(x, y + 390, 260, 'rgba(255,190,110,1)', 0.55); nmCone(x, y + 380, 620, 1100, 'rgba(255,200,130,1)', 0.12); }
function nmSil(x, y, s, c, o = {}) {   // a soft background person (blurred later), sitting or standing
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = c;
  ctx.beginPath(); ctx.ellipse(0, -300 + Math.sin(TT * 1.3 + x) * 3, 60, 66, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-110, o.sit ? -60 : 200); ctx.quadraticCurveTo(-120, -230, 0, -230); ctx.quadraticCurveTo(120, -230, 110, o.sit ? -60 : 200); ctx.fill(); ctx.restore(); }
function nmCandle(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-18, -90, 36, 90, 8), '#fff4e0', { bb: [-90, 0], shade: 5, lw: 4 });
  const f = 1 + Math.sin(lt * 13) * 0.08 + Math.sin(lt * 7.3) * 0.06; cbShape(cbP.smooth([[0, -150 * f], [14, -104], [0, -90], [-14, -104]]), '#ffb43a', { flat: true, shade: 0, lw: 3, line: '#d0702a' }); ctx.restore();
  nmGlow(x, y - 120 * s, 220 * s, 'rgba(255,170,80,1)', 0.6); }

// ---------------------------------------------------------------- 1 Bia's apartment, golden hour
function nmLiving(lt, o = {}) {
  nmGrad(['#e9cfae', '#ddb88e', '#c9a078']);
  ctx.save(); ctx.globalAlpha = 0.12; for (let i = -8; i < 20; i++) cbShape(cbP.rr(i * 70, -900, 6, 2000, 0), '#8a5a3a', { flat: true, shade: 0, line: false }); ctx.restore();
  cbShape(cbP.rr(-900, G - 420, W + 1800, 24, 0), '#f4e6d0', { flat: true, shade: 0, lw: 4 });   // wainscot rail
  ctx.fillStyle = 'rgba(120,70,40,0.12)'; ctx.fillRect(-900, G - 396, W + 1800, 400);
  nmWindow(560, 250, 430, 560, (x, y, w, h) => nmCity(x, y, w, h, ['#5a6ab0', '#e08a8a', '#ffc27a'], { sun: 'rgba(255,190,110,1)', lit: 0.25, far: '#9a7aa0', near: '#5a4a6a' }), '#f6efe4', { curtain: '#c84a5a' });
  nmGlow(780, 640, 700, 'rgba(255,180,100,1)', 0.35);
  nmFrame(110, 330, 190, 240, nmArt(1)); nmFrame(150, 610, 140, 110, nmArt(2));
  cbShape(cbP.rr(60, 860, 330, 22, 6), '#7a4a2a', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 6; i++) cbShape(cbP.rr(80 + i * 34, 860 - 70 - (i % 3) * 14, 28, 70 + (i % 3) * 14, 4), ['#d8344f', '#2a9d8f', '#f2c94c', '#3f6fc4', '#7d55c7', '#e8e0d0'][i], { flat: true, shade: 0, lw: 4 });
  nmPlant(330, 860, 0.45, lt);
  nmFloor(G - 30, '#a8724a', '#6a4028', { step: 120 });
  cbShape(cbP.ell(540, G + 120, 520, 120), '#c8a888', { flat: true, shade: 0, lw: 0, line: false }); ctx.save(); ctx.globalAlpha = 0.5; cbShape(cbP.ell(540, G + 120, 470, 100), '#b8846a', { flat: true, shade: 0, line: false }); ctx.restore();
  if (o.sofa !== false) nmSofa(540, G - 60, 0.95, o.sofaC || '#4a6a8a');
  nmLamp(960, 560, lt, 1);
  nmVignette(0.35, '60,30,10');
}
// ---------------------------------------------------------------- 2 restaurant at night
function nmRestaurant(lt, o = {}) {
  nmGrad([o.wall || '#3a1820', cbTone(o.wall || '#3a1820', -0.1), '#1a0c10']);
  ctx.save(); ctx.globalAlpha = 0.18; for (let i = -6; i < 16; i++) cbShape(cbP.rr(i * 110, -900, 54, 1900, 0), '#000', { flat: true, shade: 0, line: false }); ctx.restore();
  nmWindow(300, 220, 480, 520, (x, y, w, h) => { nmCity(x, y, w, h, ['#0c1028', '#1a2048', '#3a2a5a'], { moon: true, lit: 0.45, far: '#1c1e3a', near: '#121428', seed: o.seed }); nmBokeh(lt, 'w' + (o.seed || 0), 12, y, y + h, ['rgba(255,200,120,1)', 'rgba(255,120,140,1)'], 30, 0.5); }, '#2a1612');
  cbShape(cbP.rr(-900, G - 520, W + 1800, G, 0), '#4a2418', { bb: [G - 520, G], shade: 0, lw: 5 });   // wood panelling
  ctx.save(); ctx.globalAlpha = 0.3; for (let i = -6; i < 16; i++) cbLine([[i * 120, G - 520], [i * 120, G]], { w: 4, c: '#2a120c' }); ctx.restore();
  nmBlur(5, () => { for (const [x, c] of [[120, '#2a1418'], [930, '#2a1418']]) { nmSil(x - 70, G - 200, 0.75, c, { sit: true }); nmSil(x + 70, G - 200, 0.75, '#22101a', { sit: true }); cbShape(cbP.rr(x - 170, G - 260, 340, 30, 8), '#5a2a1a', { flat: true, shade: 0, line: false }); nmCandle(x, G - 262, 0.6, lt); } });
  for (const x of o.lamps || [200, 540, 880]) nmPendant(x, 120, lt);
  nmFloor(G - 30, '#3a1e14', '#1a0c08', { step: 140 });
  nmBokeh(lt, 'r' + (o.seed || 0), 10, 100, 900, ['rgba(255,180,90,1)', 'rgba(255,140,90,1)'], 70, 0.25);
  nmVignette(0.55);
}
// a dinner table in front (x centre, y top); plates (food 0..1 eaten), candle, glasses
function nmDinner(x, y, w, lt, o = {}) {
  cbShape(cbP.rr(x - w / 2, y, w, 40, 14), '#f4ece0', { bb: [y, y + 40], shade: 4, lw: 6 });
  cbShape(cbP.poly([[x - w / 2 - 10, y + 30], [x + w / 2 + 10, y + 30], [x + w / 2 + 30, y + 330], [x - w / 2 - 30, y + 330]]), '#efe4d2', { bb: [y, y + 330], shade: 8, lw: 6 });
  ctx.save(); ctx.globalAlpha = 0.25; for (let k = -3; k <= 3; k++) cbLine([[x + k * w / 7, y + 40], [x + k * w / 6.4, y + 330]], { w: 4, c: '#b8a080' }); ctx.restore();
  for (const sd of o.plates || [-1, 1]) { cbShape(cbP.ell(x + sd * w * 0.26, y + 8, 120, 34), '#ffffff', { bb: [y - 26, y + 42], shade: 4, lw: 5 }); cbShape(cbP.ell(x + sd * w * 0.26, y + 4, 84, 22), '#f2f2ee', { flat: true, shade: 0, lw: 3 });
    const f = 1 - (o.eaten || 0); if (f > 0) { cbShape(cbP.ell(x + sd * w * 0.26 - 10, y - 4, 56 * f, 20 * f), '#c8642a', { bb: [y - 24, y + 16], shade: 4, lw: 4 }); cbShape(cbP.ell(x + sd * w * 0.26 + 30, y - 2, 30 * f, 14 * f), '#5aa04a', { flat: true, shade: 0, lw: 3 }); }
    ctx.save(); ctx.translate(x + sd * w * 0.42, y - 10); cbShape(cbP.smooth([[-26, -120], [26, -120], [18, -60], [0, -46], [-18, -60]]), 'rgba(255,255,255,0.5)', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.smooth([[-20, -96], [20, -96], [15, -62], [0, -52], [-15, -62]]), '#8a1426', { flat: true, shade: 0, line: false }); cbLine([[0, -46], [0, 0]], { w: 5 }); cbShape(cbP.ell(0, 0, 24, 6), 'rgba(255,255,255,0.6)', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
  if (o.candle !== false) nmCandle(x, y + 4, 0.9, lt);
  if (o.rose) { cbLine([[x + 90, y], [x + 70, y - 120]], { w: 6, c: '#2a7a3a' }); cbShape(cbP.ell(x + 70, y - 130, 26, 22), '#d8203a', { bb: [y - 152, y - 108], shade: 5, lw: 4 }); }
}
// ---------------------------------------------------------------- 3 gym
function nmGym(lt) {
  nmGrad(['#9aa4b0', '#b8c0ca', '#8a929c']);
  ctx.save(); ctx.globalAlpha = 0.18; for (let r = 0; r < 18; r++) for (let c = -6; c < 14; c++) cbShape(cbP.rr(c * 150 + (r % 2) * 75, -300 + r * 70, 146, 66, 2), '#6a727c', { flat: true, shade: 0, line: false }); ctx.restore();   // concrete blocks
  cbShape(cbP.rr(140, 300, 800, 700, 10), '#c8d4e0', { bb: [300, 1000], shade: 0, lw: 8 });   // mirror
  ctx.save(); ctx.beginPath(); ctx.rect(140, 300, 800, 700); ctx.clip(); ctx.globalAlpha = 0.35; nmBlur(4, () => { nmSil(300, 1000, 0.8, '#4a5260'); nmSil(780, 1000, 0.7, '#3a4250'); }); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.moveTo(260, 300); ctx.lineTo(420, 300); ctx.lineTo(240, 1000); ctx.lineTo(80, 1000); ctx.fill(); ctx.restore();
  cbText('FIT', 540, 250, 80, { color: '#ff5a7a', stroke: 0 }); nmGlow(540, 225, 260, 'rgba(255,90,122,1)', 0.45);
  for (let i = 0; i < 6; i++) { const x = 120 + i * 168; cbShape(cbP.rr(x - 60, 1040, 120, 20, 6), '#2a2e36', { flat: true, shade: 0, lw: 4 }); n2Dumbbell(x, 1030, 0.75 + (i % 3) * 0.12, 0); }
  cbShape(cbP.rr(-900, 1060, W + 1800, 30, 0), '#2a2e36', { flat: true, shade: 0, lw: 4 });
  nmFloor(G - 30, '#3a3e46', '#22252b', { step: 180, tiles: true, a: 0.3 });
  for (const x of [100, 540, 980]) { nmGlow(x, 40, 340, 'rgba(220,240,255,1)', 0.35); }
  nmVignette(0.35);
}
// ---------------------------------------------------------------- 4 office
function nmOffice(lt) {
  nmGrad(['#dfe8f2', '#eef3f8', '#cdd6e0']);
  nmCity(40, 180, 1000, 760, ['#8ec6f0', '#c6e4fa', '#eaf6ff'], { far: '#a8bcd4', near: '#7a92b0', lit: 0.0, seed: 'of' });
  for (let i = 0; i < 6; i++) cbShape(cbP.rr(30 + i * 200, 170, 24, 790, 4), '#e8eef4', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(-900, 950, W + 1800, 30, 0), '#e8eef4', { flat: true, shade: 0, lw: 5 });
  nmBlur(4, () => { for (const x of [160, 900]) { nmSil(x, 1180, 0.7, '#5a6a80', { sit: true }); cbShape(cbP.rr(x - 150, 1120, 300, 24, 6), '#f4f4f4', { flat: true, shade: 0, line: false }); cbShape(cbP.rr(x - 70, 1000, 140, 100, 8), '#2a3040', { flat: true, shade: 0, line: false }); } });
  nmPlant(980, 1200, 0.6, lt);
  nmFloor(G - 30, '#b8c0c8', '#8a929c', { step: 200, tiles: true, a: 0.2 });
  for (const x of [200, 540, 880]) cbShape(cbP.rr(x - 120, -40, 240, 24, 8), '#ffffff', { flat: true, shade: 0, lw: 4 });
  nmVignette(0.2);
}
// ---------------------------------------------------------------- 5 Léo's room at night (LED strip, monitor glow)
function nmRoomNight(lt) {
  nmGrad(['#151a3a', '#1e2450', '#10132a']);
  nmWindow(640, 240, 320, 360, (x, y, w, h) => nmCity(x, y, w, h, ['#060818', '#121a40'], { moon: true, lit: 0.4, far: '#141a36', near: '#0a0e22', seed: 'lr' }), '#2a2e50');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const hue = (lt * 30) % 360; ctx.strokeStyle = `hsl(${280 + Math.sin(lt * 0.6) * 30},90%,60%)`; ctx.lineWidth = 12; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 40; ctx.beginPath(); ctx.moveTo(-200, 140); ctx.lineTo(1300, 140); ctx.stroke(); ctx.restore();
  nmGlow(540, 140, 900, 'rgba(170,90,255,1)', 0.25);
  for (const [x, y, c] of [[150, 360, '#ff5a8a'], [330, 420, '#5ac8ff']]) { cbShape(cbP.rr(x, y, 140, 190, 6), c, { bb: [y, y + 190], shade: 6, lw: 5 }); cbStar(x + 70, y + 90, 30, '#fffaf0'); }
  cbShape(cbP.rr(80, 1000, 420, 26, 6), '#2a2e40', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(150, 810, 280, 180, 12), '#0c0e18', { flat: true, shade: 0, lw: 6 }); ctx.fillStyle = '#3a6aff'; ctx.fillRect(166, 826, 248, 148); nmGlow(290, 900, 420, 'rgba(90,140,255,1)', 0.5);
  nmFloor(G - 30, '#2a2440', '#120f20', { step: 140 });
  nmVignette(0.5);
}
// ---------------------------------------------------------------- 6 Mum's kitchen, Sunday noon
function nmKitchenMae(lt) {
  nmGrad(['#fff2dc', '#ffe6c4', '#f0d0a4']);
  ctx.save(); for (let r = 0; r < 8; r++) for (let c = -4; c < 12; c++) cbShape(cbP.rr(c * 110 + 4, 700 + r * 60, 104, 54, 4), (r + c) % 2 ? '#e8f4f0' : '#ffffff', { flat: true, shade: 0, lw: 2 }); ctx.restore();   // tiles
  nmWindow(560, 200, 400, 420, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#8ed0ff'); g.addColorStop(1, '#d8f0ff'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); for (let i = 0; i < 5; i++) cbShape(cbP.ell(x + 40 + i * 90, y + h - 30, 80, 70), i % 2 ? '#5aa04a' : '#4a8a3a', { flat: true, shade: 0, line: false }); nmGlow(x + w * 0.3, y + h * 0.2, 260, 'rgba(255,250,200,1)', 0.5); }, '#ffffff', { curtain: '#f2c94c' });
  cbShape(cbP.rr(80, 300, 380, 22, 6), '#a8743f', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 4; i++) { cbShape(cbP.rr(100 + i * 88, 220, 70, 80, 10), ['#d8344f', '#f2c94c', '#2a9d8f', '#ffffff'][i], { bb: [220, 300], shade: 5, lw: 4 }); }
  cbShape(cbP.rr(-900, 1180, W + 1800, 40, 0), '#c88a4a', { flat: true, shade: 0, lw: 5 });
  nmFloor(G - 30, '#d8a878', '#a87048', { step: 160, tiles: true, a: 0.25 });
  nmGlow(760, 400, 900, 'rgba(255,240,190,1)', 0.35); nmCone(760, 620, 900, 1200, 'rgba(255,240,200,1)', 0.12);
  nmVignette(0.2, '120,70,20');
}
// ---------------------------------------------------------------- 7 dark wood table seen from above, warm spot (for props)
function nmWood(lt, o = {}) {
  nmGrad(['#2a1a10', '#3a2416', '#22140c']);
  ctx.save(); for (let i = -4; i < 12; i++) { const x = i * 150; ctx.fillStyle = i % 2 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.03)'; ctx.fillRect(x, -400, 150, 2800); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, 2400); ctx.stroke();
    const R = RNG('wood' + i); ctx.strokeStyle = 'rgba(255,220,170,0.05)'; ctx.lineWidth = 3; for (let k = 0; k < 6; k++) { const gx = x + R.r(10, 140); ctx.beginPath(); ctx.moveTo(gx, -400); for (let y = -400; y < 2400; y += 80) ctx.lineTo(gx + Math.sin(y * 0.01 + k) * 8, y); ctx.stroke(); } } ctx.restore();
  const sx = o.x ?? 540, sy = o.y ?? 860; nmGlow(sx, sy, 900, o.light || 'rgba(255,190,120,1)', 0.42);
  nmVignette(0.7);
}
// ---------------------------------------------------------------- 8 dramatic: dark with a single top light
function nmDrama(lt, c = '#141018', light = 'rgba(255,220,180,1)') { nmGrad([c, cbTone(c, 0.05), '#050407']); nmCone(540, -100, 900, 1700, light, 0.18); nmGlow(540, G, 500, light, 0.15); nmFloor(G - 30, '#1e1a22', '#08070a', { a: 0.15 }); nmVignette(0.7); }
