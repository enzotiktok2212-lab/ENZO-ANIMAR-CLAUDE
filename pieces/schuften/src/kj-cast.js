// =====================================================================
//  CAST and PROPS of «Schuften vs Zocken» — Kevin and Jonas in the Nomes «chibi» look (ink outline, gradient
//  fills, cel shadow, rim light, grain), modern clothes: Jonas in his supermarket uniform (polo, yellow work vest
//  with a reflective stripe, name badge, glasses), Kevin in a hoodie, black beanie and a gaming headset.
// =====================================================================
const KJ = {
  jonas: { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.brown }, glasses: true, cloth: { type: 'tunic', color: '#2f6fb3', trim: false, belt: false, vest: '#ffc53a', stripe: '#e8f0f8', badge: 'JONAS', badgeC: '#e0403a' }, pants: '#2b3140', boots: '#2b2b30', key: 'jon' },
  kevin: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.black }, hat: 'beanie', hatC: '#1d1d22', cloth: { type: 'tunic', color: '#ff7a3d', trim: false, belt: false, pocket: true, strings: '#fff3e6', hood: '#e8662c' }, pants: '#5a5f6e', boots: '#f2f2f2', headset: { c: '#1d1d22', led: '#39ff88' }, key: 'kev' },
  kevinBed: { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.black }, hat: 'beanie', hatC: '#1d1d22', key: 'kev' },
  cust: (i) => [
    { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, cloth: { type: 'tunic', color: '#8a5a3a', trim: false, belt: false, vest: '#5a6a4a' }, pants: '#4a4a52', boots: '#5a3a26', hat: 'flatcap', hatC: '#6a5a4a', key: 'c0' },
    { skin: CB.skin.brown, hair: { style: 'bun', color: CB.hair.black }, cloth: { type: 'tunic', color: '#e85a8a', trim: false, belt: false }, pants: '#2b3a5a', boots: '#ffffff', key: 'c1' },
    { skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, cloth: { type: 'tunic', color: '#4a8a5a', trim: false, belt: false, pocket: true, strings: '#ffffff' }, pants: '#3a3a44', boots: '#2b2b30', key: 'c2' },
    { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#7fb0e0', trim: false, belt: false }, pants: '#5a4a6a', boots: '#e8dcc0', key: 'c3' },
    { skin: CB.skin.dark, hair: { style: 'curly', color: CB.hair.black }, cloth: { type: 'tunic', color: '#ffd23f', trim: false, belt: false }, pants: '#3b5f9e', boots: '#ffffff', key: 'c4' },
    { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.auburn }, beard: CB.hair.auburn, cloth: { type: 'tunic', color: '#6a4a8a', trim: false, belt: false }, pants: '#2b2b30', boots: '#5a3a26', key: 'c5' },
  ][i % 6],
  karen: { skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.blond }, cloth: { type: 'tunic', color: '#c4302a', trim: false, belt: false }, pants: '#2b2b30', boots: '#2b2b30', key: 'kar' },
  sick: (i) => [{ skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, key: 'sk0' }, { skin: CB.skin.brown, hair: { style: 'curly', color: CB.hair.black }, key: 'sk1' }][i],
};
// ---- hats and head gear
const _svHat0 = svHat;
svHat = function (kind, x, y, r, P) {
  if (kind === 'beanie') {
    const c = P.hatC || '#1d1d22';
    cbShape(cbP.smooth([[x - r * 1.06, y - r * 0.38], [x - r * 1.0, y - r * 0.95], [x - r * 0.5, y - r * 1.34], [x + r * 0.2, y - r * 1.42], [x + r * 0.8, y - r * 1.18], [x + r * 1.08, y - r * 0.7], [x + r * 1.06, y - r * 0.38]]), c, { bb: [y - r * 1.42, y - r * 0.38], shade: 8 });
    ctx.save(); ctx.globalAlpha = 0.5; for (let k = -4; k <= 4; k++) cbLine([[x + k * r * 0.2, y - r * 0.62], [x + k * r * 0.17, y - r * (1.2 - Math.abs(k) * 0.05)]], { w: 3, c: cbTone(c, 0.25) }); ctx.restore();
    cbShape(cbP.rr(x - r * 1.12, y - r * 0.66, r * 2.24, r * 0.34, r * 0.16), cbTone(c, 0.08), { bb: [y - r * 0.66, y - r * 0.32], shade: 4 });
    for (let k = -5; k <= 5; k++) { ctx.save(); ctx.globalAlpha = 0.35; cbLine([[x + k * r * 0.19, y - r * 0.62], [x + k * r * 0.19, y - r * 0.36]], { w: 2.5, c: cbTone(c, 0.35) }); ctx.restore(); }
    return;
  }
  if (kind === 'flatcap') {
    const c = P.hatC || '#6a5a4a';
    cbShape(cbP.smooth([[x - r * 1.05, y - r * 0.5], [x - r * 0.9, y - r * 1.08], [x + r * 0.1, y - r * 1.22], [x + r * 1.0, y - r * 0.95], [x + r * 1.42, y - r * 0.55], [x + r * 1.0, y - r * 0.42]]), c, { bb: [y - r * 1.22, y - r * 0.42], shade: 6 });
    return;
  }
  return _svHat0(kind, x, y, r, P);
};
function kjHeadset(x, y, r, o) {
  const c = o.c || '#1d1d22', led = o.led || '#39ff88';
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = CB.line; ctx.lineWidth = r * 0.26; ctx.beginPath(); ctx.arc(x, y - r * 0.05, r * 1.12, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.strokeStyle = c; ctx.lineWidth = r * 0.17; ctx.stroke(); ctx.restore();
  for (const sx of [-1, 1]) {
    cbShape(cbP.rr(x + sx * r * 1.05 - r * 0.2, y - r * 0.3, r * 0.4, r * 0.62, r * 0.18), c, { bb: [y - r * 0.3, y + r * 0.32], shade: 5 });
    cbShape(cbP.rr(x + sx * r * 1.05 - r * 0.07, y - r * 0.18, r * 0.14, r * 0.38, r * 0.07), led, { flat: true, shade: 0, lw: 2.5 });
    cbGlow(x + sx * r * 1.05, y, r * 0.35, led, 0.35);
  }
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = CB.line; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(x - r * 1.05, y + r * 0.2); ctx.quadraticCurveTo(x - r * 0.95, y + r * 0.75, x - r * 0.35, y + r * 0.66); ctx.stroke();
  ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  cbShape(cbP.ell(x - r * 0.3, y + r * 0.66, r * 0.11, r * 0.1), '#3a3a42', { flat: true, shade: 0, lw: 3 });
}
function kjSweat(x, y, r, k, lt) {
  const n = k > 1 ? 4 : 2;
  for (let i = 0; i < n; i++) {
    const u = mod(lt * 1.4 + i * 0.37, 1), sx = i % 2 ? 1 : -1, px = x + sx * r * (0.9 + 0.1 * i), py = y - r * 0.5 + u * r * 0.9;
    ctx.save(); ctx.globalAlpha = 1 - u * 0.6;
    cbShape(cbP.smooth([[px, py - 18], [px + 10, py + 2], [px, py + 12], [px - 10, py + 2]]), '#8fd4ff', { flat: true, shade: 0, lw: 3.5 });
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(px - 3, py, 3, 0, TAU); ctx.fill(); ctx.restore();
  }
  if (k > 1) for (let i = 0; i < 3; i++) { const u = mod(lt * 0.9 + i / 3, 1); ctx.save(); ctx.globalAlpha = 0.5 * (1 - u); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); const bx = x + (i - 1) * r * 0.45; ctx.moveTo(bx, y - r * 1.4 - u * 120); ctx.bezierCurveTo(bx + 18, y - r * 1.55 - u * 120, bx - 18, y - r * 1.7 - u * 120, bx, y - r * 1.85 - u * 120); ctx.stroke(); ctx.restore(); }
}

// ---------------------------------------------------------------- products (drawn small, lots of them)
const KJ_PROD = ['#e0403a', '#ffd23f', '#3f8fb8', '#3f9a5a', '#ff9f43', '#7b5cff', '#ff7a9a', '#f2efe6', '#2b3140', '#9be37a'];
function kjCan(x, y, w, h, c) { cbShape(cbP.rr(x - w / 2, y - h, w, h, w * 0.18), c, { bb: [y - h, y], shade: 3, lw: 3 }); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(x - w / 2 + 3, y - h * 0.62, w - 6, h * 0.26); ctx.restore(); cbLine([[x - w / 2 + 4, y - h + 6], [x + w / 2 - 4, y - h + 6]], { w: 2.5, c: cbTone(c, 0.4) }); }
function kjBottle(x, y, w, h, c) { cbShape(cbP.smooth([[x - w / 2, y], [x - w / 2, y - h * 0.62], [x - w * 0.18, y - h * 0.8], [x - w * 0.18, y - h], [x + w * 0.18, y - h], [x + w * 0.18, y - h * 0.8], [x + w / 2, y - h * 0.62], [x + w / 2, y]]), c, { bb: [y - h, y], shade: 3, lw: 3 }); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(x - w / 2 + 3, y - h * 0.48, w - 6, h * 0.24); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.5; cbLine([[x - w * 0.28, y - h * 0.58], [x - w * 0.28, y - h * 0.1]], { w: 3, c: '#ffffff' }); ctx.restore(); }
function kjBoxP(x, y, w, h, c, c2) { cbShape(cbP.rr(x - w / 2, y - h, w, h, 4), c, { bb: [y - h, y], shade: 4, lw: 3 }); cbShape(cbP.ell(x, y - h * 0.55, w * 0.3, h * 0.18), c2 || '#fffaf0', { flat: true, shade: 0, lw: 2 }); ctx.save(); ctx.fillStyle = cbTone(c, -0.25); ctx.fillRect(x - w / 2 + 6, y - h + 8, w - 12, 8); ctx.restore(); }
function kjJar(x, y, w, h, o = {}) {   // a pickle jar: glass, green pickles inside, a gold lid, a label
  cbShape(cbP.rr(x - w / 2, y - h, w, h, w * 0.22), '#d9f0e0', { bb: [y - h, y], shade: 3, lw: 3, alpha: 0.95 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(x - w / 2 + 3, y - h + 3, w - 6, h - 6, w * 0.2); ctx.clip(); ctx.fillStyle = '#c8e07a'; ctx.fillRect(x - w, y - h * 0.82, w * 2, h); ctx.fillStyle = '#5f9a3a';
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(x - w * 0.28 + (i % 3) * w * 0.28, y - h * 0.3 - Math.floor(i / 3) * h * 0.32, w * 0.12, h * 0.17, 0.2 * (i % 2 ? 1 : -1), 0, TAU); ctx.fill(); }
  ctx.restore();
  cbShape(cbP.rr(x - w / 2 - 2, y - h - h * 0.16, w + 4, h * 0.18, 5), '#e8b84a', { bb: [y - h * 1.16, y - h], shade: 2, lw: 3 });
  cbShape(cbP.rr(x - w / 2 + 2, y - h * 0.62, w - 4, h * 0.26, 3), '#fffaf0', { flat: true, shade: 0, lw: 2 });
  ctx.save(); ctx.globalAlpha = 0.6; cbLine([[x - w * 0.3, y - h * 0.9], [x - w * 0.3, y - h * 0.68]], { w: 4, c: '#ffffff' }); ctx.restore();
}
function kjPriceTag(x, y, str) { cbShape(cbP.rr(x - 34, y, 68, 30, 4), '#ffe14a', { flat: true, shade: 0, lw: 2.5 }); cbText(str, x, y + 23, 19, { color: '#c4302a', stroke: 0, weight: 900 }); }
// a supermarket shelf unit: side posts, 5 shelves, each filled with one kind of product; seed changes the mix
function kjShelf(x, y, w, h, seed = 's', o = {}) {
  const R = RNG('shelf' + seed), rows = o.rows || 5, rh = h / rows;
  cbShape(cbP.rr(x, y, w, h, 6), '#e9e4da', { bb: [y, y + h], shade: 0, lw: 5 });
  ctx.save(); ctx.fillStyle = '#d6cfc2'; ctx.fillRect(x + 4, y + 4, w - 8, h - 8); ctx.fillStyle = 'rgba(0,0,0,0.05)'; for (let i = 0; i < w; i += 22) ctx.fillRect(x + i, y + 4, 3, h - 8); ctx.restore();
  for (let r = 0; r < rows; r++) {
    const by = y + (r + 1) * rh - 14, kind = o.kind || ['can', 'bottle', 'box', 'jar', 'box', 'can'][Math.floor(R.r(0, 6))];
    const pw = { can: 42, bottle: 40, box: 62, jar: 50 }[kind], ph = { can: 70, bottle: rh * 0.78, box: rh * 0.7, jar: 66 }[kind];
    const c1 = KJ_PROD[Math.floor(R.r(0, KJ_PROD.length))], c2 = KJ_PROD[Math.floor(R.r(0, KJ_PROD.length))];
    const gaps = o.empty && r === o.empty ? 0.6 : 0;
    for (let px = x + 12 + pw / 2; px < x + w - pw / 2 - 6; px += pw + 6) {
      if (gaps && R.r(0, 1) < gaps) continue;
      const c = R.r(0, 1) < 0.75 ? c1 : c2;
      if (kind === 'can') { kjCan(px, by, pw, ph, c); if (ph < rh * 0.45 && R.r(0, 1) < 0.7) kjCan(px, by - ph - 2, pw, ph, c); }
      else if (kind === 'bottle') kjBottle(px, by, pw, Math.min(ph, rh - 30), c);
      else if (kind === 'box') kjBoxP(px, by, pw, Math.min(ph, rh - 24), c, c2);
      else kjJar(px, by, pw, Math.min(ph, rh - 34));
    }
    cbShape(cbP.rr(x - 6, by, w + 12, 18, 3), '#f4f1ea', { bb: [by, by + 18], shade: 2, lw: 4 });   // the shelf lip
    for (let px = x + 50; px < x + w - 30; px += 150) kjPriceTag(px, by + 2, (R.r(0.49, 4.99)).toFixed(2).replace('.', ','));
  }
  cbShape(cbP.rr(x - 10, y + h - 6, w + 20, 40, 4), '#c9c2b4', { bb: [y + h, y + h + 40], shade: 0, lw: 5 });
}
// the store: back wall with signs, two shelf runs in perspective, ceiling light panels, a glossy tile floor
function setAisle(o = {}) {
  const night = o.night || 0;
  s5Grad(night ? ['#2a3350', '#3a4466', '#4a5577'] : ['#f6efe2', '#efe6d4', '#e8dcc8']);
  // ceiling with light panels
  ctx.save(); ctx.fillStyle = night ? '#1e2436' : '#fbf8f1'; ctx.fillRect(-900, -900, W + 1800, 1180); ctx.restore();
  for (let r = 0; r < 3; r++) for (let k = -2; k <= 2; k++) { const yy = 120 + r * 90, ww = 220 - r * 50, xx = 540 + k * (360 - r * 90); const on = night ? (k === 0 && r === 1) : 1; cbShape(cbP.rr(xx - ww / 2, yy, ww, 28 - r * 6, 6), on ? '#ffffff' : '#5a6070', { flat: true, shade: 0, lw: 3 }); if (on) cbGlow(xx, yy + 20, 160 - r * 30, '#fff6dc', night ? 0.6 : 0.35); }
  // back wall far away: a big department sign
  cbShape(cbP.rr(160, 300, 760, 520, 10), night ? '#39425e' : '#e6dccb', { bb: [300, 820], shade: 0, lw: 5 });
  cbShape(cbP.rr(330, 330, 420, 90, 16), o.dept || '#3f9a5a', { flat: true, shade: 0, lw: 5 });
  cbText(o.label || 'OBST & GEMÜSE', 540, 392, 44, { color: '#ffffff', stroke: 8 });
  for (let i = 0; i < 6; i++) kjShelf(190 + i * 120, 470, 110, 330, 'far' + i + (o.seed || ''), { rows: 4 });
  // left and right shelf runs in perspective (trapezoids holding a shelf drawn with a skew)
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd < 0 ? 160 : 920, 300); ctx.transform(1, sd * -0.32, 0, 1, 0, 0); ctx.scale(sd, 1);
    kjShelf(-560, 0, 560, 1060, 'side' + sd + (o.seed || ''), { empty: o.empty });
    ctx.restore();
  }
  // floor: glossy tiles with reflections of the light panels
  const fy = 1330; const g = ctx.createLinearGradient(0, fy, 0, H + 200); g.addColorStop(0, night ? '#4a5470' : '#e9e3d8'); g.addColorStop(1, night ? '#2e3550' : '#cfc6b6'); ctx.fillStyle = g; ctx.fillRect(-900, fy, W + 1800, 1400);
  ctx.save(); ctx.strokeStyle = night ? 'rgba(255,255,255,0.08)' : 'rgba(80,60,40,0.12)'; ctx.lineWidth = 3; for (let k = -10; k <= 10; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 60, fy); ctx.lineTo(540 + k * 260, H + 200); ctx.stroke(); } for (let yy = fy + 30, d = 30; yy < H + 200; d *= 1.35, yy += d) { ctx.beginPath(); ctx.moveTo(-900, yy); ctx.lineTo(W + 900, yy); ctx.stroke(); } ctx.restore();
  for (let k = -1; k <= 1; k++) { ctx.save(); ctx.globalAlpha = night ? 0.12 : 0.25; const gg = ctx.createLinearGradient(0, fy, 0, fy + 420); gg.addColorStop(0, '#ffffff'); gg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(540 + k * 200 - 50, fy); ctx.lineTo(540 + k * 200 + 50, fy); ctx.lineTo(540 + k * 420 + 120, fy + 420); ctx.lineTo(540 + k * 420 - 120, fy + 420); ctx.fill(); ctx.restore(); }
  cbLine([[-900, fy], [W + 900, fy]], { w: 5 });
  // a hanging aisle sign
  ctx.save(); ctx.translate(540, 250); ctx.rotate(Math.sin(TT * 1.4) * 0.02); cbLine([[-120, -200], [-120, 0]], { w: 4 }); cbLine([[120, -200], [120, 0]], { w: 4 }); cbShape(cbP.rr(-190, 0, 380, 80, 14), '#2f6fb3', { flat: true, shade: 0, lw: 5 }); cbText(o.aisle || 'GANG 4', 0, 56, 44, { color: '#ffffff', stroke: 0 }); ctx.restore();
  if (night) { ctx.save(); ctx.fillStyle = 'rgba(20,24,48,0.25)'; ctx.fillRect(-900, -900, W + 1800, H + 1800); ctx.restore(); }
}
// a stack of cardboard boxes, tape and a label (w, h of one box), n high
function kjCarton(x, y, w, h, o = {}) {
  cbShape(cbP.rr(x - w / 2, y - h, w, h, 6), o.c || '#c99a62', { bb: [y - h, y], shade: 6, lw: 4 });
  ctx.save(); ctx.fillStyle = 'rgba(255,240,200,0.55)'; ctx.fillRect(x - 10, y - h, 20, h * 0.45); ctx.restore();
  cbLine([[x - w / 2, y - h * 0.55], [x + w / 2, y - h * 0.55]], { w: 2.5, c: cbTone(o.c || '#c99a62', -0.3) });
  if (o.label !== false) { cbShape(cbP.rr(x - w * 0.32, y - h * 0.42, w * 0.38, h * 0.24, 3), '#fffaf0', { flat: true, shade: 0, lw: 2 }); for (let i = 0; i < 3; i++) cbLine([[x - w * 0.28, y - h * 0.36 + i * h * 0.06], [x, y - h * 0.36 + i * h * 0.06]], { w: 2, c: '#9a8a7a' }); }
  if (o.arrow) { ctx.save(); ctx.fillStyle = '#5a3a26'; ctx.translate(x + w * 0.25, y - h * 0.3); ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(10, -4); ctx.lineTo(4, -4); ctx.lineTo(4, 12); ctx.lineTo(-4, 12); ctx.lineTo(-4, -4); ctx.lineTo(-10, -4); ctx.closePath(); ctx.fill(); ctx.restore(); }
}
function kjPallet(x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbFloorShadow(0, 0, 230, 26, 0.35);
  cbShape(cbP.rr(-220, -40, 440, 22, 3), '#c9a26a', { bb: [-40, -18], shade: 3, lw: 4 });
  for (const bx of [-200, -20, 160]) cbShape(cbP.rr(bx, -18, 40, 18, 2), '#a8804a', { flat: true, shade: 0, lw: 3.5 });
  cbShape(cbP.rr(-220, -6, 440, 8, 2), '#b8905a', { flat: true, shade: 0, lw: 3 });
  const rows = o.rows ?? 3, cols = 3, bw = 140, bh = 100;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) kjCarton(-150 + c * 148 + (r % 2) * 6, -40 - r * (bh + 2), bw, bh, { c: o.c || (r % 2 ? '#c99a62' : '#d4a86e'), label: (r + c) % 2 === 0, arrow: c === 2 });
  if (o.wrap !== false) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff'; ctx.fillRect(-230, -40 - rows * 102, 460, rows * 102); ctx.globalAlpha = 0.5; cbLine([[-200, -40 - rows * 102 + 20], [-120, -60]], { w: 6, c: '#ffffff' }); ctx.restore(); }
  ctx.restore();
}
function kjPalletJack(x, y, s = 1, lean = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-260, -34, 300, 24, 6), '#e0403a', { bb: [-34, -10], shade: 3, lw: 4 });
  for (const wx of [-240, 20]) cbShape(cbP.ell(wx, -8, 16, 16), '#2b2b30', { flat: true, shade: 0, lw: 3 });
  ctx.save(); ctx.translate(40, -30); ctx.rotate(-0.5 + lean); cbShape(cbP.rr(-10, -300, 20, 300, 8), '#e0403a', { bb: [-300, 0], shade: 3, lw: 4 }); cbShape(cbP.rr(-50, -330, 100, 40, 18), '#2b2b30', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  ctx.restore();
}
// the delivery truck, side view, trailer doors open toward the dock (x = rear end)
function kjTruck(x, y, s = 1, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbFloorShadow(-520, 0, 640, 40, 0.4);
  cbShape(cbP.rr(-1060, -620, 960, 540, 18), '#f4f4f0', { bb: [-620, -80], shade: 14, lw: 6 });   // trailer
  cbShape(cbP.rr(-1060, -330, 960, 60, 0), '#e0403a', { flat: true, shade: 0, lw: 0, line: false });
  cbText('FRISCH · JEDEN TAG', -580, -410, 64, { color: '#2f6fb3', stroke: 0 });
  cbShape(cbP.rr(-120, -600, 40, 520, 6), '#cfcfca', { flat: true, shade: 0, lw: 5 });   // open door edge
  cbShape(cbP.rr(-1380, -520, 330, 440, [60, 18, 8, 8]), '#2f6fb3', { bb: [-520, -80], shade: 12, lw: 6 });   // cab (far left, often off frame)
  cbShape(cbP.rr(-1340, -490, 200, 150, 18), '#bfe3ff', { flat: true, shade: 0, lw: 5 });
  for (const wx of [-1250, -900, -760, -300, -170]) { cbShape(cbP.ell(wx, -70, 74, 74), '#2b2b30', { bb: [-144, 4], shade: 6, lw: 5 }); cbShape(cbP.ell(wx, -70, 32, 32), '#b8b8b8', { flat: true, shade: 0, lw: 4 }); }
  const bl = (Math.sin(lt * 9) > 0) ? 1 : 0.2; cbShape(cbP.rr(-100, -200, 26, 50, 6), '#ffa53a', { flat: true, shade: 0, lw: 3 }); cbGlow(-87, -175, 70, '#ffa53a', 0.6 * bl);
  ctx.restore();
}
// a loading dock at dawn: brick wall, roller door, a lamp, the sky behind
function setDock(lt, o = {}) {
  s5Grad(['#3b3f78', '#a8608a', '#ffae7a', '#ffd9a0']);
  s5Sun(820, 1000, 130, lt);
  // far city silhouette
  ctx.save(); ctx.fillStyle = '#6a4a7a'; const R = RNG('city'); let xx = -300; while (xx < W + 300) { const w = R.r(60, 140), h = R.r(120, 360); ctx.fillRect(xx, 1100 - h, w, h + 400); xx += w + R.r(4, 18); } ctx.restore();
  ctx.save(); ctx.fillStyle = 'rgba(255,214,150,0.6)'; const R2 = RNG('win'); for (let i = 0; i < 60; i++) ctx.fillRect(R2.r(-300, W + 300), R2.r(820, 1080), 10, 14); ctx.restore();
  // the store's back wall (brick) on the right part
  const wx = o.wallX ?? 380;
  ctx.save(); ctx.fillStyle = '#b8644a'; ctx.fillRect(wx, 260, 1400, 1300); ctx.strokeStyle = 'rgba(70,30,20,0.35)'; ctx.lineWidth = 3;
  for (let yy = 260, r = 0; yy < 1560; yy += 40, r++) { ctx.beginPath(); ctx.moveTo(wx, yy); ctx.lineTo(wx + 1400, yy); ctx.stroke(); for (let x2 = wx + (r % 2) * 45; x2 < wx + 1400; x2 += 90) { ctx.beginPath(); ctx.moveTo(x2, yy); ctx.lineTo(x2, yy + 40); ctx.stroke(); } } ctx.restore();
  cbLine([[wx, 260], [wx, 1560]], { w: 6 });
  // roller door (half open, warm light inside)
  const dx = wx + 120, dw = 520;
  cbShape(cbP.rr(dx, 560, dw, 840, 0), '#3a2f2a', { flat: true, shade: 0, lw: 6 });
  cbGlow(dx + dw / 2, 1200, 360, '#ffe3a0', 0.55);
  ctx.save(); ctx.fillStyle = '#ffe9b8'; ctx.globalAlpha = 0.5; ctx.fillRect(dx + 10, 980, dw - 20, 420); ctx.restore();
  cbShape(cbP.rr(dx, 560, dw, 400, 0), '#9aa2ac', { bb: [560, 960], shade: 0, lw: 6 });
  for (let yy = 590; yy < 960; yy += 34) cbLine([[dx, yy], [dx + dw, yy]], { w: 3, c: '#6f7781' });
  cbShape(cbP.rr(dx + dw / 2 - 160, 600, 320, 70, 10), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbText('ANLIEFERUNG', dx + dw / 2, 650, 40, { color: CB.line, stroke: 0 });
  // lamp over the door
  cbShape(cbP.rr(dx + dw / 2 - 60, 470, 120, 40, 12), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbGlow(dx + dw / 2, 520, 220, '#fff1c0', 0.5);
  // dock floor (concrete) with yellow marking
  s5Ground(1400, '#9a9aa2', '#6a6a74', {});
  ctx.save(); ctx.fillStyle = '#ffd23f'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 160, 1400); ctx.lineTo(-240 + i * 160, 1400); ctx.lineTo(-200 + i * 160, 1440); ctx.lineTo(-260 + i * 160, 1440); ctx.fill(); } ctx.restore();
  s5Dust(lt, -200, 1280, 300, 1400, 24);
}
// Kevin's room: purple LED strip, a window with the city, posters, a shelf with figures, a plant, the gaming desk
function setGameRoom(lt, o = {}) {
  const day = o.day ?? 0.6, dark = o.dark || 0;
  const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, cbMix('#3a2f6a', '#8a7ac8', day)); g.addColorStop(1, cbMix('#241d4a', '#6a5aa8', day)); ctx.fillStyle = g; ctx.fillRect(-900, -900, W + 1800, 2400);
  // acoustic foam panels
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 620 + c * 110, y = 340 + r * 110; cbShape(cbP.rr(x, y, 100, 100, 8), (r + c) % 2 ? '#2b2440' : '#352d52', { flat: true, shade: 0, lw: 3 }); for (let k = 0; k < 4; k++) cbLine([[x + 12, y + 18 + k * 22], [x + 88, y + 18 + k * 22]], { w: 2, c: 'rgba(0,0,0,0.25)' }); }
  // window with the city (day / night)
  cbWindow(80, 260, 380, 420, (x, y, w, h) => {
    const sg = ctx.createLinearGradient(0, y, 0, y + h); sg.addColorStop(0, day > 0.4 ? '#8fd0ff' : '#1d2350'); sg.addColorStop(1, day > 0.4 ? '#d8f0ff' : '#4a3a7a'); ctx.fillStyle = sg; ctx.fillRect(x, y, w, h);
    const R = RNG('kwin'); ctx.fillStyle = day > 0.4 ? '#8a9ab8' : '#2a2448'; let xx = x; while (xx < x + w) { const bw = R.r(40, 80), bh = R.r(80, 260); ctx.fillRect(xx, y + h - bh, bw, bh); xx += bw + 6; }
    if (day <= 0.4) { ctx.fillStyle = '#ffe9a0'; for (let i = 0; i < 30; i++) ctx.fillRect(R.r(x, x + w), R.r(y + h - 240, y + h), 6, 8); }
  });
  if (day > 0.4 && !dark) cbLightWash(270, 470, 900, '', 0.22);
  // posters
  cbShape(cbP.rr(140, 760, 220, 300, 8), '#ff4d8a', { bb: [760, 1060], shade: 0, lw: 5 }); cbText('LEVEL', 250, 880, 48, { color: '#ffffff', stroke: 6 }); cbText('UP', 250, 950, 64, { color: '#ffd23f', stroke: 8 }); cbStar(250, 1010, 26, '#ffffff');
  cbShape(cbP.rr(430, 260, 140, 200, 8), '#3fd0c0', { bb: [260, 460], shade: 0, lw: 5 }); cbShape(cbP.ell(500, 350, 40, 40), '#ffd23f', { flat: true, shade: 0, lw: 4 });
  // shelf with figures and cans
  cbShape(cbP.rr(600, 700, 400, 22, 4), '#6a4a3a', { bb: [700, 722], shade: 2, lw: 4 });
  for (let i = 0; i < 4; i++) { const fx = 650 + i * 90; cbShape(cbP.rr(fx - 18, 640, 36, 60, 10), ['#e0403a', '#3f8fb8', '#ffd23f', '#9be37a'][i], { bb: [640, 700], shade: 3, lw: 3 }); cbShape(cbP.ell(fx, 628, 22, 22), CB.skin.light, { flat: true, shade: 2, lw: 3 }); }
  // LED strip along the ceiling and behind the desk
  const ledC = o.led || '#c04dff';
  ctx.save(); ctx.shadowColor = ledC; ctx.shadowBlur = 40; ctx.fillStyle = cbTone(ledC, 0.3); ctx.fillRect(-900, 236, W + 1800, 10); ctx.restore();
  cbGlow(540, 240, 700, ledC, 0.35 * (1 - dark * 0.5));
  // floor (dark boards) + rug
  s5Ground(1400, '#4a3a5a', '#2a2238', {});
  ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 3; for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 90, 1400); ctx.lineTo(540 + k * 260, H + 200); ctx.stroke(); } ctx.restore();
  cbShape(cbP.ell(540, 1560, 520, 110), '#5a3a8a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(540, 1560, 420, 80), '#6a4aa0', { flat: true, shade: 0, lw: 0, line: false });
  if (dark) { ctx.save(); ctx.fillStyle = `rgba(10,8,30,${0.55 * dark})`; ctx.fillRect(-900, -900, W + 1800, H + 1800); ctx.restore(); }
}
// the gaming desk: two monitors (game on screen), RGB keyboard, mic arm, PC tower with fans, energy cans
function kjDesk(x, y, s, lt, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // PC tower (right)
  cbShape(cbP.rr(330, -420, 160, 420, 12), '#1d1d26', { bb: [-420, 0], shade: 6, lw: 5 });
  ctx.save(); ctx.globalAlpha = 0.85; for (let i = 0; i < 3; i++) { const cy = -340 + i * 110, hue = (lt * 120 + i * 60) % 360; ctx.strokeStyle = `hsl(${hue},100%,60%)`; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(410, cy, 36, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; for (let b = 0; b < 5; b++) { const a = b / 5 * TAU + lt * 12; ctx.beginPath(); ctx.moveTo(410, cy); ctx.lineTo(410 + Math.cos(a) * 30, cy + Math.sin(a) * 30); ctx.stroke(); } } ctx.restore();
  // desk top + legs
  cbShape(cbP.rr(-520, -40, 840, 40, 8), '#2b2b36', { bb: [-40, 0], shade: 3, lw: 5 });
  for (const lx of [-490, 280]) cbShape(cbP.rr(lx, 0, 26, 300, 4), '#1d1d26', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.shadowColor = '#39ff88'; ctx.shadowBlur = 24; ctx.fillStyle = '#39ff88'; ctx.fillRect(-516, -4, 832, 5); ctx.restore();
  // monitors
  const scr = o.screen || kjGameScreen;
  for (const [mx, mw, mh, rot] of [[-260, 420, 260, 0.04], [150, 300, 220, -0.05]]) {
    ctx.save(); ctx.translate(mx, -330); ctx.rotate(rot);
    cbShape(cbP.rr(-mw / 2 - 12, -mh / 2 - 12, mw + 24, mh + 24, 12), '#15151c', { flat: true, shade: 0, lw: 5 });
    ctx.save(); ctx.beginPath(); ctx.rect(-mw / 2, -mh / 2, mw, mh); ctx.clip(); scr(-mw / 2, -mh / 2, mw, mh, lt, mx < 0 ? 'main' : 'side'); ctx.restore();
    cbShape(cbP.rr(-14, mh / 2 + 12, 28, 120, 4), '#2b2b36', { flat: true, shade: 0, lw: 4 });
    ctx.restore();
    cbGlow(mx, -330, mw * 0.8, mx < 0 ? '#5bc0ff' : '#ff6ad5', 0.3);
  }
  // keyboard (RGB) + mouse
  cbShape(cbP.rr(-360, -70, 300, 34, 8), '#1d1d26', { flat: true, shade: 0, lw: 4 });
  for (let k = 0; k < 12; k++) { ctx.fillStyle = `hsl(${(lt * 200 + k * 30) % 360},100%,60%)`; ctx.fillRect(-350 + k * 24, -62, 18, 8); ctx.fillRect(-350 + k * 24, -50, 18, 8); }
  cbShape(cbP.ell(-10, -52, 26, 16), '#1d1d26', { flat: true, shade: 0, lw: 4 });
  // energy cans
  for (const [cx, c] of [[60, '#39ff88'], [110, '#39ff88'], [250, '#ff5b5b']]) kjCan(cx, -40, 40, 70, c);
  // mic arm + mic
  cbLine([[-470, -40], [-440, -300], [-300, -420]], { w: 10, c: '#1d1d26' });
  cbShape(cbP.rr(-330, -500, 70, 130, 32), '#2b2b36', { bb: [-500, -370], shade: 5, lw: 5 }); for (let k = 0; k < 4; k++) cbLine([[-322, -480 + k * 26], [-268, -480 + k * 26]], { w: 2.5, c: '#5a5a6a' });
  ctx.restore();
}
// the game on a monitor: an island battle-royale look of our own (sea, island, a storm circle, a tiny hero, HUD)
function kjGameScreen(x, y, w, h, lt, which = 'main', o = {}) {
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#5bc8ff'); g.addColorStop(1, '#a8e6ff'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#2f8fd8'; ctx.fillRect(x, y + h * 0.62, w, h * 0.38);
  ctx.fillStyle = '#7fd05a'; ctx.beginPath(); ctx.ellipse(x + w * 0.5, y + h * 0.66, w * 0.42, h * 0.16, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#5fb03a'; ctx.beginPath(); ctx.moveTo(x + w * 0.2, y + h * 0.62); ctx.lineTo(x + w * 0.36, y + h * 0.36); ctx.lineTo(x + w * 0.5, y + h * 0.6); ctx.fill(); ctx.beginPath(); ctx.moveTo(x + w * 0.45, y + h * 0.62); ctx.lineTo(x + w * 0.62, y + h * 0.3); ctx.lineTo(x + w * 0.8, y + h * 0.62); ctx.fill();
  ctx.save(); ctx.strokeStyle = 'rgba(200,80,255,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x + w * 0.5, y + h * 0.55, w * (0.34 + 0.03 * Math.sin(lt)), h * 0.3, 0, 0, TAU); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#ff7a3d'; ctx.beginPath(); ctx.arc(x + w * (0.5 + 0.08 * Math.sin(lt * 2)), y + h * 0.56, h * 0.05, 0, TAU); ctx.fill();
  if (which === 'main') { ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(x + 8, y + 8, w * 0.3, h * 0.1); ctx.fillStyle = '#ffffff'; ctx.font = `900 ${Math.round(h * 0.07)}px ${CB.font}`; ctx.fillText(o.hud || '87 ÜBRIG', x + 14, y + 8 + h * 0.08); }
  else { ctx.fillStyle = '#18182a'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#9146ff'; ctx.fillRect(x, y, w, h * 0.12); ctx.fillStyle = '#ffffff'; ctx.font = `900 ${Math.round(h * 0.08)}px ${CB.font}`; ctx.fillText('CHAT', x + 10, y + h * 0.09); const R = RNG('ch' + Math.floor(lt * 3)); for (let i = 0; i < 6; i++) { ctx.fillStyle = KJ_PROD[Math.floor(R.r(0, 8))]; ctx.fillRect(x + 10, y + h * 0.18 + i * h * 0.13, R.r(30, 60), h * 0.06); ctx.fillStyle = '#cfcfe0'; ctx.fillRect(x + 80, y + h * 0.18 + i * h * 0.13, R.r(60, w - 100), h * 0.06); } }
}
// Kevin's bed with a duvet (Kevin can be drawn in it with kjInBed)
function kjBed(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-460, -360, 60, 360, 10), '#4a3a5a', { bb: [-360, 0], shade: 4, lw: 5 });
  cbShape(cbP.rr(-440, -170, 900, 150, 20), '#5a4a6a', { bb: [-170, -20], shade: 6, lw: 5 });
  cbShape(cbP.rr(-420, -260, 220, 110, 40), '#fff4f0', { bb: [-260, -150], shade: 6, lw: 5 });
  ctx.restore();
}
function kjDuvet(x, y, s, lt, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const br = Math.sin(lt * 2.2) * 6 * (o.breath ?? 1);
  cbShape(cbP.smooth([[-400, -110 - br], [-330, -175 - br], [-60, -215 - br], [180, -200 - br * 0.6], [440, -170], [470, -40], [-410, -40]]), o.c || '#ff7a3d', { bb: [-210, -40], shade: 10, lw: 5 });
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 5; i++) cbLine([[-150 + i * 120, -190 - br * 0.6], [-120 + i * 120, -60]], { w: 4, c: '#ffffff' }); ctx.restore();
  ctx.restore();
}
// a phone (screen content via fn(x, y, w, h)), held or standing
function kjPhone(x, y, s, fn, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.rr(-110, -210, 220, 420, 34), '#1d1d26', { bb: [-210, 210], shade: 4, lw: 6 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-96, -192, 192, 384, 22); ctx.clip(); ctx.fillStyle = '#f4f2ee'; ctx.fillRect(-96, -192, 192, 384); if (fn) fn(-96, -192, 192, 384); ctx.restore();
  cbShape(cbP.rr(-30, -200, 60, 12, 6), '#1d1d26', { flat: true, shade: 0, lw: 0, line: false });
  ctx.restore();
}
// screen-space cards: a donation alert, a DM, a payslip, an earnings dashboard, a live counter
function kjAlert(x, y, k, title, msg, o = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || -0.02);
  const w = o.w || 760, h = o.h || 240;
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowOffsetY = 14; ctx.shadowBlur = 20;
  cbShape(cbP.rr(-w / 2, -h / 2, w, h, 34), o.bg || '#1d1b2e', { flat: true, shade: 0, lw: 7 }); ctx.shadowColor = 'transparent';
  cbShape(cbP.rr(-w / 2, -h / 2, w, 74, [34, 34, 0, 0]), o.top || '#9146ff', { flat: true, shade: 0, lw: 0, line: false });
  cbText(title, 0, -h / 2 + 54, 46, { color: '#ffffff', stroke: 0 });
  if (o.icon) o.icon(-w / 2 + 90, 30);
  cbText(msg, o.icon ? 50 : 0, 60, o.msgSize || 50, { color: o.msgC || '#ffd23f', stroke: 0 });
  ctx.restore();
}
function kjCoinBill(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-90, -46, 180, 92, 10), '#8fd18a', { bb: [-46, 46], shade: 4, lw: 4 }); cbShape(cbP.ell(0, 0, 32, 32), '#5fae5a', { flat: true, shade: 0, lw: 3 }); cbText('€', 0, 14, 40, { color: '#ffffff', stroke: 0 }); cbText('50', -58, -18, 22, { color: '#2f6a2a', stroke: 0 }); ctx.restore(); }
function kjMoneyRain(lt, t0, n = 24, seed = 'mr') { if (lt < t0) return; const R = RNG(seed); for (let i = 0; i < n; i++) { const st = t0 + R.r(0, 0.8), u = lt - st; if (u < 0) continue; const x0 = R.r(-60, 1140), y = -150 + u * R.r(500, 800), rot = R.r(-1, 1) + u * R.r(-2, 2); if (y > 2000) continue; kjCoinBill(x0 + Math.sin(u * 3 + i) * 60, y, R.r(0.7, 1.1), rot); } }
// broken glass + pickles + brine puddle
function kjMess(x, y, s, k, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.75 * k; cbShape(cbP.smooth([[-420 * k, 0], [-300 * k, -40], [0, -60], [340 * k, -30], [440 * k, 10], [200 * k, 60], [-200 * k, 50]]), '#d8e690', { flat: true, shade: 0, lw: 3 }); ctx.restore();
  const R = RNG('mess'); for (let i = 0; i < 26; i++) { const px = R.r(-380, 380) * k, py = R.r(-40, 40), a = R.r(0, TAU);
    if (i % 2) { ctx.save(); ctx.translate(px, py); ctx.rotate(a); cbShape(cbP.ell(0, 0, 28, 13), '#5f9a3a', { bb: [-13, 13], shade: 2, lw: 3 }); ctx.restore(); }
    else { ctx.save(); ctx.translate(px, py); ctx.rotate(a); cbShape(cbP.poly([[0, -16], [14, 8], [-10, 12]]), '#e6f6ff', { flat: true, shade: 0, lw: 2.5, alpha: 0.9 }); ctx.restore(); } }
  ctx.restore();
}
function kjWetSign(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.poly([[-70, 0], [-20, -260], [20, -260], [70, 0]]), '#ffd23f', { bb: [-260, 0], shade: 6, lw: 5 }); cbShape(cbP.poly([[0, -200], [30, -150], [-30, -150]]), '#2b2b30', { flat: true, shade: 0, lw: 3 }); cbText('NASS!', 0, -90, 30, { color: CB.line, stroke: 0 }); ctx.restore(); }
function kjMop(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-8, -420, 16, 420, 8), '#c9a26a', { bb: [-420, 0], shade: 2, lw: 4 }); for (let i = -4; i <= 4; i++) cbShape(cbP.rr(i * 14 - 7, -10, 14, 70, 7), '#e8e2d6', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
function kjRoll(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.ell(0, 0, 62, 40), '#d89a4a', { bb: [-40, 40], shade: 6, lw: 4 }); cbLine([[-30, -20], [30, -20]], { w: 5, c: '#a86a2a' }); cbShape(cbP.rr(-70, 4, 140, 22, 8), '#ffefc8', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
// the checkout: counter, conveyor belt, card terminal, screen
function kjCheckout(x, y, s, lt, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-520, -300, 1040, 300, 14), '#e8e2d6', { bb: [-300, 0], shade: 8, lw: 6 });
  cbShape(cbP.rr(-520, -330, 1040, 46, 10), '#3a3a44', { bb: [-330, -284], shade: 2, lw: 5 });
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 4; for (let i = 0; i < 22; i++) { const xx = -510 + mod(i * 50 - lt * (o.belt ? 80 : 0), 1020); ctx.beginPath(); ctx.moveTo(xx, -326); ctx.lineTo(xx, -290); ctx.stroke(); } ctx.restore();
  cbShape(cbP.rr(-520, -150, 1040, 40, 0), '#2f6fb3', { flat: true, shade: 0, lw: 0, line: false });
  // screen on a pole
  cbShape(cbP.rr(300, -620, 18, 300, 4), '#3a3a44', { flat: true, shade: 0, lw: 4 });
  const err = o.err && Math.sin(lt * 10) > -0.3;
  cbShape(cbP.rr(200, -760, 240, 160, 14), '#1d1d26', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(214, -746, 212, 132, 8), err ? '#e0403a' : '#bfe3ff', { flat: true, shade: 0, lw: 0, line: false });
  cbText(o.err ? 'FEHLER' : 'KASSE 1', 320, -665, 38, { color: '#ffffff', stroke: 6 });
  // card terminal
  cbShape(cbP.rr(-360, -460, 120, 170, 16), '#2b2b30', { bb: [-460, -290], shade: 4, lw: 5 }); cbShape(cbP.rr(-346, -446, 92, 60, 6), o.err ? '#ff6a5a' : '#9be37a', { flat: true, shade: 0, lw: 3 }); if (o.err) cbText('✕', -300, -400, 40, { color: '#ffffff', stroke: 0 });
  // groceries on the belt
  kjBoxP(-120, -330, 70, 90, '#ffd23f', '#e0403a'); kjBottle(-30, -330, 40, 110, '#3f9a5a'); kjCan(40, -330, 44, 70, '#e0403a'); kjJar(110, -330, 54, 70);
  ctx.restore();
}
// a wall calendar page and a payslip / dashboard drawn in world space
function kjPaper(x, y, s, rot, lines, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-260, -340, 520, 680, 14), o.bg || '#fffdf6', { bb: [-340, 340], shade: 6, lw: 6 });
  cbShape(cbP.rr(-260, -340, 520, 100, [14, 14, 0, 0]), o.top || '#2f6fb3', { flat: true, shade: 0, lw: 0, line: false }); cbText(o.title || 'GEHALT', 0, -272, 50, { color: '#ffffff', stroke: 0 });
  lines.forEach((l, i) => { const yy = -170 + i * 92; if (l[2]) cbShape(cbP.rr(-230, yy - 54, 460, 78, 10), l[2], { flat: true, shade: 0, lw: 3 }); cbText(l[0], -215, yy, 34, { color: '#4a4a52', stroke: 0, align: 'left' }); cbText(l[1], 215, yy, 44, { align: 'right', color: l[3] || CB.line, stroke: 0 }); if (0) cbText(l[1], 120, yy, 44, { color: l[3] || CB.line, stroke: 0 }); });
  ctx.restore();
}
// the hanging wooden clock sign of each part of the day (the Nomes motif)
const clockSign = (str, sub, lt, t0 = 0, o = {}) => cbDefer(() => svHangSign(540 + (o.dx || 0), o.y ?? 330, str, sub, inK(lt, t0, 0.4), { seed: str.length, ...o }));
