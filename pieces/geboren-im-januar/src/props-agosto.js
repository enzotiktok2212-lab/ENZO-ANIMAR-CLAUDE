// =====================================================================
//  PROPS for "nascer em agosto": cakes and candles, wind (leaves, swirls, kites), the party hat, the wall clock,
//  the history portraits, the broom, the black cat, the price tag, the broken heart, the tie, the cane, the month grid.
// =====================================================================
// push a subject (screen space) for the auto-framing camera when a shot has no head (cards, cakes, calendars)
function focusAt(x, y, r, key = 'obj') { if (globalThis.FOCUS) { const m = ctx.getTransform(); FOCUS.push({ key, x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, r: r * Math.hypot(m.a, m.b) }); } }

// a candle flame: lit 0..1 (shrinks out), lean = wind (radians); when out, a curl of smoke
function cbFlame(x, y, s = 1, lit = 1, lean = 0, seed = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lit > 0.02) {
    const fl = (1 + 0.15 * Math.sin(TT * 22 + seed * 3)) * lit;
    ctx.save(); ctx.rotate(lean); cbGlow(0, -16, 46 * fl, '#ffd27a', 0.55 * lit);
    cbShape(cbP.smooth([[0, -46 * fl], [11 * fl, -14 * fl], [0, 2], [-11 * fl, -14 * fl]]), '#ffb11f', { flat: true, shade: 0, lw: 3 });
    cbShape(cbP.ell(0, -10 * fl, 4 * fl, 8 * fl), '#fff4c2', { flat: true, shade: 0, line: false }); ctx.restore();
  } else {
    for (let i = 0; i < 3; i++) { const u = mod(TT * 0.9 + i / 3 + seed * 0.13, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.7; cbShape(cbP.ell(Math.sin(u * 7 + i) * 12, -10 - u * 90, 8 + u * 12, 7 + u * 10), '#d9d4cf', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); }
  }
  ctx.restore();
}
// a two-tier birthday cake, base centre (x, y); o.lines = text on the front [[str, size, color]], o.candles, o.lit, o.lean
function cbCake(x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.ell(0, 6, 270, 38), '#f4f6f8', { bb: [-30, 44], shade: 5 });   // plate
  const c1 = o.c1 || '#ffb4c8', c2 = o.c2 || '#fff1f5';
  cbShape(cbP.rr(-230, -230, 460, 230, 30), c1, { bb: [-230, 0], shade: 12 });
  cbShape(cbP.smooth([[-232, -232], [-180, -186], [-130, -226], [-70, -180], [-10, -224], [50, -182], [110, -226], [170, -184], [232, -230]]), c2, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(-150, -380, 300, 160, 26), c2, { bb: [-380, -220], shade: 10 });
  for (let i = 0; i < 7; i++) cbShape(cbP.ell(-120 + i * 40, -380, 18, 14), ['#ff5f8f', CB.yellow, CB.mint][i % 3], { flat: true, shade: 0, lw: 3 });
  (o.lines || []).forEach(([str, size, col], i, A) => cbText(str, 0, -150 + (i - (A.length - 1) / 2) * size * 1.1 + size * 0.35, size, { color: col || '#ffffff', stroke: Math.max(6, size * 0.16) }));
  const n = o.candles ?? 1;
  for (let i = 0; i < n; i++) { const cx = (i - (n - 1) / 2) * 56; cbShape(cbP.rr(cx - 9, -470, 18, 92, 5), ['#5bc0ff', CB.yellow, '#ff5f8f', CB.mint, CB.purple][i % 5], { flat: true, shade: 0, lw: 3.5 });
    for (let k = 0; k < 3; k++) cbLine([[cx - 9, -455 + k * 28], [cx + 9, -445 + k * 28]], { w: 3, c: 'rgba(255,255,255,0.8)' });
    cbFlame(cx, -470, 1.1, typeof o.lit === 'function' ? o.lit(i) : (o.lit ?? 1), o.lean || 0, i); }
  ctx.restore();
}
// bolo de fubá: a golden ring cake with powdered sugar, one candle on top
function cbFuba(x, y, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.ell(0, 6, 250, 40), '#e9e2d6', { bb: [-34, 46], shade: 5 });
  cbShape(cbP.smooth([[-220, 0], [-230, -90], [-170, -190], [0, -220], [170, -190], [230, -90], [220, 0]]), '#e8a93c', { bb: [-220, 0], shade: 14 });
  for (let i = 0; i < 8; i++) cbLine([[-190 + i * 54, -30], [-200 + i * 56, -170 + Math.abs(i - 3.5) * 12]], { w: 4, c: 'rgba(160,90,20,0.35)' });
  cbShape(cbP.ell(0, -205, 70, 22), '#a86a1e', { flat: true, shade: 0, lw: 4 });   // the hole
  const R = RNG('sugar'); ctx.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.arc(R.r(-180, 180), R.r(-215, -150), R.r(2, 5), 0, TAU); ctx.fill(); }
  cbShape(cbP.rr(-110, -300, 20, 100, 5), '#ffffff', { flat: true, shade: 0, lw: 3.5 }); cbLine([[-110, -280], [-90, -270]], { w: 3, c: '#ff5f8f' }); cbLine([[-110, -250], [-90, -240]], { w: 3, c: '#ff5f8f' });
  cbFlame(-100, -300, 1.2, o.lit ?? 1, o.lean || 0, 7);
  ctx.restore();
}
// a cone party hat; (x, y) = brim centre
function cbPartyHat(x, y, s = 1, rot = 0, c = '#ff5f8f') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.poly([[-62, 0], [62, 0], [0, -150]]), c, { bb: [-150, 0], shade: 8 });
  for (let i = 0; i < 3; i++) cbShape(cbP.ell(-26 + i * 26, -36 - (i % 2) * 40, 10, 10), CB.yellow, { flat: true, shade: 0, lw: 2.5 });
  cbShape(cbP.ell(0, -152, 20, 20), CB.yellow, { flat: true, shade: 0, lw: 3.5 });
  ctx.restore();
}
// wind: leaves blowing across (strength 0..1), and white swirl lines
function cbLeaves(lt, n = 14, a = 1, seed = 'lv') {
  const R = RNG(seed);
  for (let i = 0; i < n; i++) { const sp = R.r(700, 1300) * a, x = mod(R.r(0, W + 300) + lt * sp, W + 400) - 200, y = R.r(200, 1500) + Math.sin(lt * 4 + i) * 60;
    ctx.save(); ctx.translate(x, y); ctx.rotate(lt * R.r(4, 9) + i); cbShape(cbP.smooth([[0, -22], [14, 0], [0, 22], [-14, 0]]), ['#e8a93c', '#d9622b', '#9bbf4a', '#c9822b'][i % 4], { flat: true, shade: 0, lw: 3 }); cbLine([[0, -20], [0, 20]], { w: 2.5, c: 'rgba(60,30,10,0.5)' }); ctx.restore(); }
}
function cbWindLines(lt, a = 1, seed = 'wl') {
  const R = RNG(seed); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const y = R.r(300, 1400), x = mod(R.r(0, W) + lt * 1500 * a, W + 800) - 400, L = R.r(180, 360);
    ctx.strokeStyle = `rgba(255,255,255,${0.75 * a})`; ctx.lineWidth = R.r(6, 11); ctx.beginPath(); ctx.moveTo(x - L, y); ctx.bezierCurveTo(x - L * 0.4, y - 30, x, y + 20, x + 30, y - 30); ctx.arc(x + 10, y - 30, 22, 0, -Math.PI * 1.4, true); ctx.stroke(); }
  ctx.restore();
}
// a kite (pipa) on a string, (x, y) = kite centre
function cbKite(x, y, s = 1, c = '#ff5f8f', rot = 0, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbLine([[0, 90], [-40 + Math.sin(lt * 6) * 20, 170], [10, 250], [-30 + Math.sin(lt * 6 + 1) * 20, 330]], { w: 4, curve: true });
  for (let i = 0; i < 3; i++) cbShape(cbP.poly([[-18, 160 + i * 70], [18, 150 + i * 70], [0, 185 + i * 70]]), [CB.yellow, '#5bc0ff', CB.coral][i], { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.poly([[0, -110], [80, 0], [0, 90], [-80, 0]]), c, { bb: [-110, 90], shade: 8 });
  cbLine([[0, -110], [0, 90]], { w: 4 }); cbLine([[-80, 0], [80, 0]], { w: 4 });
  ctx.restore();
}
// a round wall clock; h, m in hours/minutes (fractions ok)
function cbClock(x, y, s = 1, h = 12, m = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.ell(0, 0, 150, 150), o.rim || '#8a6143', { bb: [-150, 150], shade: 10 });
  cbShape(cbP.ell(0, 0, 124, 124), '#fffaf0', { flat: true, shade: 0, lw: 4 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; cbLine([[Math.sin(a) * 100, -Math.cos(a) * 100], [Math.sin(a) * 114, -Math.cos(a) * 114]], { w: i % 3 ? 4 : 8 }); }
  if (o.num !== false) cbText('12', 0, -64, 34, { color: CB.line });
  const am = m / 60 * TAU, ah = (h % 12 + m / 60) / 12 * TAU;
  cbLine([[0, 0], [Math.sin(ah) * 62, -Math.cos(ah) * 62]], { w: 12 }); cbLine([[0, 0], [Math.sin(am) * 96, -Math.cos(am) * 96]], { w: 8, c: o.hand || CB.red });
  cbShape(cbP.ell(0, 0, 12, 12), CB.line, { flat: true, shade: 0, line: false });
  ctx.restore();
}
// a gilded portrait frame with a sepia caricature: who = 'getulio' | 'janio' | 'jk'
function cbPortrait(x, y, s = 1, who = 'getulio', o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 14; cbShape(cbP.rr(-200, -250, 400, 500, 26), '#d8a63a', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbShape(cbP.rr(-200, -250, 400, 500, 26), '#d8a63a', { bb: [-250, 250], shade: 12 });
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; cbShape(cbP.ell(Math.cos(a) * 186, Math.sin(a) * 236, 16, 16), '#f2cf6a', { flat: true, shade: 0, lw: 3 }); }
  ctx.save(); ctx.beginPath(); ctx.roundRect(-160, -210, 320, 420, 14); ctx.clip();
  const g = ctx.createRadialGradient(0, -40, 20, 0, 0, 300); g.addColorStop(0, '#f3e2c0'); g.addColorStop(1, '#c9a674'); ctx.fillStyle = g; ctx.fillRect(-160, -210, 320, 420);
  // body: a dark suit, white collar, tie
  cbShape(cbP.rr(-150, 90, 300, 200, [90, 90, 0, 0]), '#3b3330', { bb: [90, 290], shade: 10 });
  cbShape(cbP.poly([[-40, 90], [40, 90], [0, 160]]), '#fffaf0', { flat: true, shade: 0, lw: 3.5 });
  if (who === 'jk') cbShape(cbP.multi(cbP.poly([[-34, 100], [0, 116], [-34, 132]]), cbP.poly([[34, 100], [0, 116], [34, 132]])), '#2a2a3a', { flat: true, shade: 0, lw: 3 });
  else cbShape(cbP.poly([[-12, 102], [12, 102], [18, 200], [0, 220], [-18, 200]]), who === 'janio' ? '#6b2c2c' : '#2a3550', { flat: true, shade: 0, lw: 3 });
  const H = { getulio: { skin: '#e6b48c', hair: { style: 'short', color: '#2b211c' }, mouth: 'smile', eyes: 'open', glasses: false },
    janio: { skin: '#e8be98', hair: { style: 'messy', color: '#3a2b24' }, mouth: 'flat', eyes: 'wide', glasses: true },
    jk: { skin: '#e2ad84', hair: { style: 'short', color: '#1f1814' }, mouth: 'grin', eyes: 'happy', glasses: false } }[who];
  cbHead(0, -30, 112, { ...H, key: 'pt' + who, blush: 0.1, look: o.look || 0 });
  if (who === 'janio') { cbShape(cbP.smooth([[-46, 26], [0, 14], [46, 26], [30, 40], [0, 32], [-30, 40]]), '#3a2b24', { flat: true, shade: 0, lw: 3 }); for (const sx of [-1, 1]) cbShape(cbP.ell(sx * 40, -54, 34, 30), 'rgba(255,255,255,0.15)', { flat: true, shade: 0, lw: 9 }); }
  if (who === 'getulio') { cbShape(cbP.rr(30, 30, 70, 14, 6), '#8a5530', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(100, 37, 6, 6), '#ff7a3a', { flat: true, shade: 0, lw: 2 }); for (let i = 0; i < 2; i++) { const u = mod(TT * 0.8 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(104 + Math.sin(u * 6) * 10, 24 - u * 90, 10 + u * 10, 8 + u * 8), '#e9e4dd', { flat: true, shade: 0, lw: 2 }); ctx.restore(); } }
  ctx.fillStyle = 'rgba(120,80,30,0.16)'; ctx.fillRect(-160, -210, 320, 420);   // sepia
  ctx.restore();
  ctx.restore();
}
// Jânio's broom (his campaign symbol)
function cbBroom(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-10, -360, 20, 300, 8), '#a2714b', { bb: [-360, -60], shade: 4 });
  cbShape(cbP.poly([[-30, -70], [30, -70], [90, 60], [-90, 60]]), '#e8c15d', { bb: [-70, 60], shade: 8 });
  for (let i = 0; i < 9; i++) cbLine([[-24 + i * 6, -60], [-80 + i * 20, 56]], { w: 3, c: '#b98a2e' });
  cbShape(cbP.rr(-34, -80, 68, 22, 6), CB.red, { flat: true, shade: 0, lw: 3.5 });
  ctx.restore();
}
// a black cat walking (bad luck); feet at (x, y)
function cbBlackCat(x, y, s = 1, lt = 0, flip = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (flip ? -1 : 1), s);
  const step = Math.sin(lt * 14), k = '#2b2530';
  ctx.save(); ctx.translate(-110, -110); ctx.rotate(-0.4 + Math.sin(lt * 5) * 0.3); cbShape(cbP.cap(0, 0, -30, -120, 14), k, { flat: true, shade: 0, lw: 4 }); ctx.restore();
  for (const [lx, ph] of [[-80, 0], [-40, 1], [40, 1], [80, 0]]) cbShape(cbP.rr(lx - 12, -70 + (ph ? step : -step) * 6, 24, 72, 10), k, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, -100, 120, 52), k, { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.translate(120, -160);
  for (const sx of [-1, 1]) cbShape(cbP.poly([[sx * 14, -40], [sx * 54, -96], [sx * 60, -30]]), k, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, 0, 64, 56), k, { flat: true, shade: 0, lw: 4 });
  for (const sx of [-1, 1]) { cbShape(cbP.ell(sx * 24, -6, 14, 16), '#f7e04b', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(sx * 24, -6, 4, 13), '#1b1414', { flat: true, shade: 0, line: false }); }
  cbShape(cbP.poly([[-6, 14], [6, 14], [0, 22]]), '#ff9fb5', { flat: true, shade: 0, line: false });
  for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) cbLine([[sx * 30, 18 + i * 10], [sx * 80, 10 + i * 18]], { w: 2.5, c: '#d9d4cf' });
  ctx.restore(); ctx.restore();
}
// a price tag: the old price slashed (u 0..1) and the new one popping
function cbPriceTag(x, y, s, old, nw, u, rot = 0.06) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(TT * 4) * 0.03); ctx.scale(s, s);
  cbLine([[-300, -80], [-380, -180]], { w: 5 });
  cbShape(cbP.poly([[-300, -120], [260, -120], [260, 140], [-300, 140], [-360, 10]]), '#fffaf0', { bb: [-120, 140], shade: 10 });
  cbShape(cbP.ell(-300, 10, 16, 16), '#c9c2b8', { flat: true, shade: 0, lw: 4 });
  cbText('SALÃO DE FESTAS', -20, -60, 40, { color: '#8a7f75' });
  cbText(old, -20, 30, 80, { color: CB.line });
  if (u > 0) { cbLine([[-200, 6], [-200 + 360 * clamp(u * 2), 6 - 20 * clamp(u * 2)]], { w: 12, c: CB.red }); }
  if (u > 0.5) { const k = EZ.back(clamp((u - 0.5) / 0.4)); ctx.save(); ctx.translate(0, 110); ctx.scale(k, k); ctx.rotate(-0.06); cbShape(cbP.rr(-220, -54, 440, 108, 30), '#3fbf6a', { flat: true, shade: 0, lw: 6 }); cbText(nw, 0, 26, 70, { color: '#fff' }); ctx.restore(); }
  ctx.restore();
}
// a heart that cracks and splits (u 0..1)
function cbBrokenHeart(x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const crack = [[0, -70], [-18, -30], [16, 0], [-12, 40], [0, 90]];
  for (const sx of [-1, 1]) {
    ctx.save(); ctx.translate(sx * 70 * EZ.o3(clamp((u - 0.4) / 0.6)), 40 * EZ.i2(clamp((u - 0.4) / 0.6))); ctx.rotate(sx * 0.35 * EZ.o3(clamp((u - 0.4) / 0.6)));
    ctx.beginPath(); if (sx < 0) { ctx.moveTo(0, 90); ctx.bezierCurveTo(-130, 0, -120, -120, 0, -70); } else { ctx.moveTo(0, 90); ctx.bezierCurveTo(130, 0, 120, -120, 0, -70); }
    for (let i = 0; i < crack.length; i++) ctx.lineTo(crack[i][0], crack[i][1]);
    ctx.closePath(); ctx.fillStyle = '#ff4d6d'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(sx * 50, -40, 16, 10, sx * 0.6, 0, TAU); ctx.fill();
    ctx.restore();
  }
  if (u > 0.05 && u < 0.45) cbLine(crack, { w: 6 });
  ctx.restore();
}
// a necktie on a chest (x, y = knot)
function cbTie(x, y, s = 1, c = '#e0403a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.poly([[-16, -14], [16, -14], [10, 12], [-10, 12]]), c, { flat: true, shade: 0, lw: 3.5 });
  cbShape(cbP.poly([[-10, 12], [10, 12], [22, 110], [0, 136], [-22, 110]]), c, { bb: [12, 136], shade: 6 });
  for (let i = 0; i < 3; i++) cbLine([[-16, 40 + i * 30], [16, 30 + i * 30]], { w: 4, c: 'rgba(255,255,255,0.6)' });
  ctx.restore();
}
// a walking cane (bottom at x, y)
function cbCane(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, -330], [10, -360], [40, -366], [60, -350]], { w: 14, c: '#7a4a2a', curve: true }); ctx.restore(); }
// a calendar page "AGOSTO" with a stamp (u 0..1) and an optional day
function cbAgosto(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? -0.03);
  cbShape(cbP.rr(-230, -260, 460, 520, 26), '#fffaf0', { bb: [-260, 260], shade: 12 });
  cbShape(cbP.rr(-230, -260, 460, 130, [26, 26, 0, 0]), o.head || '#e8742b', { bb: [-260, -130], shade: 0 });
  for (const sx of [-1, 1]) cbShape(cbP.rr(sx * 120 - 12, -290, 24, 60, 12), '#b9c7d6', { flat: true, shade: 0, lw: 4 });
  cbText(o.month || 'AGOSTO', 0, -172, 74, { color: '#fff' });
  // a tiny month grid, the day circled
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const d = r * 7 + c - 4; if (d < 1 || d > 31) continue; const gx = -195 + c * 65, gy = -80 + r * 62, hit = d === o.day;
    if (c === 0) { ctx.save(); ctx.fillStyle = 'rgba(224,64,58,0.12)'; ctx.fillRect(gx - 28, gy - 38, 56, 54); ctx.restore(); }
    cbText(String(d), gx, gy, 34, { color: c === 0 ? CB.red : CB.line, weight: 800 });
    if (hit && o.circle) { ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = CB.red; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(gx, gy - 12, 38, 32, 0, -1.4, -1.4 + TAU * 1.05 * o.circle); ctx.stroke(); ctx.restore(); }
    if (hit && o.icon) o.icon(gx, gy - 12);
  }
  if (o.stamp > 0) { const k = 1 + 1.6 * (1 - EZ.o3(clamp(o.stamp))); ctx.save(); ctx.globalAlpha = clamp(o.stamp * 3); ctx.translate(0, 40); ctx.rotate(-0.22); ctx.scale(k, k);
    ctx.lineWidth = 12; ctx.strokeStyle = o.stampColor || CB.red; ctx.beginPath(); ctx.roundRect(-220, -66, 440, 132, 20); ctx.stroke(); cbText(o.stampText || 'DESGOSTO', 0, 30, 84, { color: o.stampColor || CB.red, weight: 900 }); ctx.restore(); }
  ctx.restore();
}
// a grey rain cloud over something (x, y), raining when rain > 0
function cbRainCloud(x, y, s = 1, rain = 1, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (rain > 0) { ctx.save(); ctx.strokeStyle = 'rgba(120,170,230,0.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const u = mod(lt * 2.2 + i * 0.37, 1); const rx = -150 + i * 38; ctx.globalAlpha = rain * (1 - u); ctx.beginPath(); ctx.moveTo(rx, 40 + u * 260); ctx.lineTo(rx - 8, 70 + u * 260); ctx.stroke(); } ctx.restore(); }
  cbShape(cbP.multi(cbP.ell(0, 0, 180, 66), cbP.ell(-90, -36, 96, 72), cbP.ell(80, -50, 110, 84)), '#8b93a3', { bb: [-130, 66], shade: 10, outer: true });
  ctx.restore();
}
// twelve month tiles (the final question); hi = index highlighted
function cbMonthGrid(x, y, s, hi, k = 1) {
  const M = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'], C = ['#5bc0ff', '#ff9fb5', '#9be37a', '#ffd23f', '#b89cff', '#ff9f43'];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  M.forEach((m, i) => { const c = i % 3, r = Math.floor(i / 3), kk = EZ.back(clamp(k * 1.6 - i * 0.05)); if (kk <= 0) return; const on = i === hi;
    ctx.save(); ctx.translate(-250 + c * 250, -270 + r * 180); ctx.scale(kk * (on ? 1.12 : 1), kk * (on ? 1.12 : 1)); ctx.rotate(on ? -0.05 : 0);
    cbShape(cbP.rr(-110, -72, 220, 144, 24), on ? CB.yellow : C[i % C.length], { bb: [-72, 72], shade: 6, lw: on ? 8 : 5 }); cbText(m, 0, 24, 66, { color: on ? CB.line : '#fff', stroke: on ? 0 : 10 }); ctx.restore(); });
  ctx.restore();
}
