// =====================================================================
//  hd.js — the original series look, taken up a level. Same designs (Jonas: orange spikes, round glasses, suit; Kevin: black beanie, hoodie),
//  but everything has volume and light:
//   · relief(): every part is painted on its own layer and lit from its own silhouette (key light upper left, core shadow, coloured rim,
//     drop shadow on what lies behind) — used for heads, hair, clothes, limbs AND the props, so the whole world shares one light
//   · detailed drawing: knit beanie, hair strands, irises and lids, lens reflections, fabric folds and stitching, five-finger hands, sneakers
//   · lip-sync by letters (visemes) over the voice loudness; floor reflections and cast shadows; bloom, haze, blurred foregrounds, glossy type
//  Loaded last of the drawing files: these declarations win.
// =====================================================================
const HLAY = {}; let HDEPTH = 0;
let HPX = 0; const HBK = (v) => { let b = 64; while (b < v + 2) b = Math.ceil(b * 1.3 / 8) * 8; return b; };   // layers come in size steps: a small object never copies a full-frame canvas
function hlay(key, w, h) { const bw = HBK(w), bh = HBK(h); key += '|' + bw + 'x' + bh; let c = HLAY[key]; if (!c) { if ((HPX += bw * bh) > 5e7) { for (const k in HLAY) delete HLAY[k]; HPX = bw * bh; } c = HLAY[key] = document.createElement('canvas'); c.width = bw; c.height = bh; } if (c.width < w || c.height < h) { c.width = Math.max(c.width, Math.ceil(w)); c.height = Math.max(c.height, Math.ceil(h)); }
  const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.imageSmoothingEnabled = true; g.clearRect(0, 0, Math.ceil(w) + 2, Math.ceil(h) + 2); return [c, g]; }
let GLQ = [], OFX = 0, OFY = 0; const glowFlat = glow;
glow = function (x, y, r, c, a = 0.6) { if (HDEPTH > 0) { const T = ctx.getTransform(); T.e += OFX; T.f += OFY; GLQ.push([T, x, y, r, c, a * ctx.globalAlpha]); } else glowFlat(x, y, r, c, a); };
const paintGlows = (g, q, k) => { const pv = ctx; ctx = g; for (const [T, x, y, r, c, a] of q) { g.save(); g.setTransform(T); g.globalAlpha = k; glowFlat(x, y, r, c, a); g.restore(); } ctx = pv; };
const AMB = { dark: '#1c0a3c', light: '#fff2d8', refl: 0, cast: 0.2 };   // the light of the current set
function relief(x0, y0, x1, y1, fn, o = {}) {
  const T = ctx.getTransform(), P = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => [T.a * x + T.c * y + T.e, T.b * x + T.d * y + T.f]);
  const MG = HDEPTH ? 0 : 56, bx = Math.floor(Math.max(-MG, Math.min(...P.map((p) => p[0])))), by = Math.floor(Math.max(-MG, Math.min(...P.map((p) => p[1])))), w = Math.ceil(Math.min(ctx.canvas.width + MG, Math.max(...P.map((p) => p[0])))) - bx, h = Math.ceil(Math.min(ctx.canvas.height + MG, Math.max(...P.map((p) => p[1])))) - by;   // the margin keeps the rim light off the frame edge
  if (w < 3 || h < 3) return; const sc = Math.hypot(T.a, T.b), key = 'r' + HDEPTH, [A, g] = hlay(key, w, h), prev = ctx, R = (o.r ?? 40) * sc, ga = prev.globalAlpha;
  HDEPTH++; OFX += bx; OFY += by; g.setTransform(T.a, T.b, T.c, T.d, T.e - bx, T.f - by); ctx = g; try { fn(); } finally { ctx = prev; HDEPTH--; OFX -= bx; OFY -= by; } const gq = HDEPTH === 0 ? GLQ : null; if (gq) GLQ = [];
  const q = R > 26 ? 0.2 : R > 10 ? 0.35 : 0.6, mw = Math.max(2, Math.ceil(w * q)), mh = Math.max(2, Math.ceil(h * q)), [Mk, gm] = hlay(key + 'm', mw, mh); gm.drawImage(A, 0, 0, w, h, 0, 0, mw, mh);
  const lit = (col, a, r, off) => { if (a <= 0) return; const [S, gs] = hlay(key + 's', mw, mh); gs.fillStyle = col; gs.fillRect(0, 0, mw, mh); gs.globalCompositeOperation = 'destination-out'; gs.filter = `blur(${Math.max(0.4, r * q).toFixed(2)}px)`; gs.drawImage(Mk, 0, 0, mw, mh, -0.6 * off * q, -0.8 * off * q, mw, mh); gs.filter = 'none';
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.drawImage(S, 0, 0, mw, mh, 0, 0, w, h); };
  const k = o.k ?? 1; lit(o.dark ?? AMB.dark, (o.ka ?? 0.62) * k, R * 0.5, R * 0.85); lit(o.light ?? AMB.light, (o.kl ?? 0.36) * k, R * 0.5, -R * 0.62); if (o.rim !== 0) {   // the rim is a thin line: it gets its own, finer mask
    const q2 = q >= 0.6 ? q : 0.6, rw = Math.max(2, Math.ceil(w * q2)), rh = Math.max(2, Math.ceil(h * q2)), [S, gs] = hlay(key + 'e', rw, rh); gs.fillStyle = RIM.c; gs.fillRect(0, 0, rw, rh); gs.globalCompositeOperation = 'destination-out'; gs.filter = `blur(${Math.max(0.5, 1.4 * sc * q2).toFixed(2)}px)`; gs.drawImage(A, 0, 0, w, h, -2.8 * sc * q2, -3.7 * sc * q2, rw, rh); gs.filter = 'none';
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 0.55 * RIM.a * (o.rim ?? 1); g.drawImage(S, 0, 0, rw, rh, 0, 0, w, h); }
  prev.save(); prev.setTransform(1, 0, 0, 1, 0, 0);
  if (o.drop) { const [S, gs] = hlay(key + 's', mw, mh); gs.filter = `blur(${Math.max(0.5, 9 * sc * q).toFixed(2)}px)`; gs.drawImage(Mk, 0, 0, mw, mh, 0, 0, mw, mh); gs.filter = 'none'; gs.globalCompositeOperation = 'source-in'; gs.fillStyle = AMB.dark; gs.fillRect(0, 0, mw, mh); prev.globalCompositeOperation = 'source-atop'; prev.globalAlpha = ga * 0.5 * (o.drop === true ? 1 : o.drop); prev.drawImage(S, 0, 0, mw, mh, bx + 9 * sc, by + 15 * sc, w, h); prev.globalCompositeOperation = 'source-over'; }
  if (gq && gq.length) paintGlows(prev, gq, 1); prev.setTransform(1, 0, 0, 1, 0, 0); if (o.before) o.before(A, Mk, bx, by, w, h, mw, mh, sc, key); prev.globalAlpha = ga; prev.drawImage(A, 0, 0, w, h, bx, by, w, h); if (gq && gq.length) paintGlows(prev, gq, 0.4); prev.restore();
}
const relWrap = (fn, B, r, o = {}) => (x, y, s, ...a) => relief(x + B[0] * s, y + B[1] * s, x + B[2] * s, y + B[3] * s, () => fn(x, y, s, ...a), { r: r * s, ...o });

// ---------------------------------------------------------------- colours
for (const k of Object.keys(LOOKS)) { const L = LOOKS[k]; if (/^#/.test(L.skin)) L.skinL = mixHex(L.skin, '#fff4e4', 0.55); if (L.hair && /^#/.test(L.hair)) L.hairL = mixHex(L.hair, '#ffe9b8', 0.45); if (!L.topL) L.topL = L.top; }
Object.assign(LOOKS.jonas, { shoe: '#f7f8fc', shoeD: '#b4bdd2', sole: '#dfe4ef', skin: '#fbd0a6', skinD: '#e0a077', skinL: '#ffe9cf', hair: '#d9731f', hairD: '#9c4712', hairL: '#ffb45a', iris: '#2f86d6' });
Object.assign(LOOKS.kevin, { shoe: '#f7f8fc', shoeD: '#b4bdd2', sole: '#ffcf5a', skin: '#f8cba2', skinD: '#d99a72', skinL: '#ffe6cc', hair: '#2e1f1a', hairD: '#1b110d', hairL: '#5a4034', iris: '#7a4a22' });
Object.assign(LOOKS.wales, { iris: '#4a7a8a', skinL: '#ffe2ca', hairL: '#a9a9b4' });
const pathOf = (d) => new Path2D(d);

// ---------------------------------------------------------------- legs + sneakers
function legHD(L, side, [a1, a2], hipY, id) {
  const hx = side * 42, l1 = 168, l2 = 160, d1 = [side * Math.sin(a1), Math.cos(a1)], kx = hx + d1[0] * l1, ky = hipY + d1[1] * l1, d2 = [side * Math.sin(a1 - a2), Math.cos(a1 - a2)], fx = kx + d2[0] * l2, fy = ky + d2[1] * l2;
  relief(Math.min(hx, kx, fx) - 70, hipY - 60, Math.max(hx, kx, fx) + 80, Math.max(ky, fy) + 40, () => {
    const pts = crPts([[hx - side * 4, hipY - 20], [(hx + kx) / 2, (hipY + ky) / 2], [kx, ky], [(kx + fx) / 2, (ky + fy) / 2], [fx, fy - 14]], 24); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineWidth = 70; ctx.strokeStyle = L.pants; ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.5; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x + side * 17, y) : ctx.moveTo(x + side * 17, y))); ctx.lineWidth = 3; ctx.strokeStyle = L.blazer ? L.pantsD : mixHex(L.pants, '#ffffff', 0.25); if (!L.blazer) ctx.setLineDash([9, 6]); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    if (L.blazer) { ctx.save(); ctx.globalAlpha = 0.35; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x - side * 3, y) : ctx.moveTo(x - side * 3, y))); ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); }
    for (const [u, w] of [[-14, 0.9], [6, 1], [22, 0.7]]) { ctx.beginPath(); ctx.moveTo(kx - 26 * w, ky + u); ctx.quadraticCurveTo(kx, ky + u + 11, kx + 24 * w, ky + u - 3); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.28)'; ctx.stroke(); }
    ctx.save(); ctx.translate(fx, fy - 20); ctx.rotate(Math.atan2(d2[1], d2[0]) - Math.PI / 2); fillRR(-37, -12, 74, 20, 9, L.pantsD); ctx.restore();
  }, { r: 34, drop: 0.7 });
  relief(fx - 80, fy - 50, fx + 90, fy + 36, () => { ctx.save(); ctx.translate(fx, fy); ctx.scale(side, 1);
    ctx.fillStyle = L.shoe; ctx.fill(pathOf('M-36 12 C-44 -14 -38 -34 -14 -34 C6 -34 14 -24 30 -16 C50 -8 64 -4 62 14 Z')); ctx.fillStyle = L.shoeD; ctx.fill(pathOf('M30 -16 C50 -8 64 -4 62 14 L38 14 C40 2 36 -8 30 -16 Z')); ctx.fill(pathOf('M-37 10 C-42 -6 -40 -20 -32 -28 L-20 -10 L-18 12 Z'));
    for (let i = 0; i < 4; i++) { line(-4 + i * 10, -29 + i * 5, 6 + i * 10, -15 + i * 4, 4, '#ffffff'); line(-4 + i * 10, -27 + i * 5, 6 + i * 10, -13 + i * 4, 1.5, 'rgba(0,0,0,0.25)'); } if (id !== 'wales') { ctx.beginPath(); ctx.moveTo(-18, 4); ctx.quadraticCurveTo(8, 8, 30, -8); ctx.lineWidth = 6; ctx.strokeStyle = L.top; ctx.stroke(); }
    fillRR(-41, 8, 108, 18, 9, L.sole ?? '#eeeeee'); line(-34, 17, 58, 17, 2, 'rgba(0,0,0,0.25)'); for (let i = 0; i < 9; i++) line(-32 + i * 11, 21, -32 + i * 11, 25, 2, 'rgba(0,0,0,0.25)'); ctx.restore(); }, { r: 16, drop: 0.5 });
}
// ---------------------------------------------------------------- hands: five fingers, six shapes
function handHD(L, side, shape) {
  const sk = L.skin, sd = L.skinD, fing = (x, y, a, len, w, b = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); const k = len * 0.52; line(0, 0, 0, k, w + 2.5, sd); line(0, 0, 0, k, w, sk); ctx.translate(0, k); ctx.rotate(b); line(0, 0, 0, len - k, w + 1.5, sd); line(0, 0, 0, len - k, w - 1, sk); ell(0, len - k + 1, w * 0.26, w * 0.32, 'rgba(255,245,235,0.65)'); ctx.restore(); };
  ctx.save(); ctx.scale(side * 1.12, 1.12); const palm = () => { ctx.fillStyle = sk; ctx.fill(pathOf('M-20 -10 C-26 12 -22 30 -13 35 L15 35 C24 28 25 8 19 -10 C6 -16 -8 -16 -20 -10 Z')); };
  if (shape === 'open') { for (let i = 0; i < 4; i++) fing(-14 + i * 9.6, 29, (i - 1.5) * -0.17, [31, 37, 35, 27][i], 11.5 - (i === 3 ? 1.5 : 0), 0.04); palm(); fing(-17, 6, 0.95, 32, 13, -0.15); }
  else if (shape === 'fist' || shape === 'hold' || shape === 'point' || shape === 'thumb') { if (shape === 'point') fing(-12, 24, 0.02, 47, 13, 0.02); palm(); for (let i = 0; i < 4; i++) { const x = -14 + i * 9.6, y = 31; if (shape === 'point' && i === 0) continue; ell(x, y, 7.6, 12, sd); ell(x - 0.6, y - 1.5, 6.4, 10.4, sk); } if (shape === 'thumb') fing(-13, 4, Math.PI + 0.12, 36, 14, 0); else fing(-19, 9, -0.75, 26, 12.5, -0.3); }
  else { for (let i = 0; i < 4; i++) fing(-13 + i * 9, 27, (i - 1.5) * -0.05, [27, 31, 30, 24][i], 11.5 - (i === 3 ? 1.5 : 0), 0.32); palm(); fing(-17, 4, 0.42, 28, 12.5, -0.2); }
  ctx.restore();
}
function armHD(L, side, [a1, a2], prop, id, ex, shape, front, shrug = 0) {
  const sx = side * 90, sy = -200 - shrug * 16, l1 = 138, l2 = 126, d1 = [side * Math.sin(a1), Math.cos(a1)], x1 = sx + d1[0] * l1, y1 = sy + d1[1] * l1, tot = a1 + a2, d2 = [side * Math.sin(tot), Math.cos(tot)], hx = x1 + d2[0] * l2, hy = y1 + d2[1] * l2, wx = hx - d2[0] * 20, wy = hy - d2[1] * 20, ang = Math.atan2(d2[1], d2[0]) - Math.PI / 2;
  relief(hx - 90, hy - 90, hx + 90, hy + 90, () => { ctx.save(); ctx.translate(hx - d2[0] * 6, hy - d2[1] * 6); ctx.rotate(ang); handHD(L, side, shape); ctx.restore(); }, { r: 15, drop: front ? 1 : 0.6, rim: 0.6, dark: '#8a2f22', light: '#fff0d6', ka: 0.5, kl: 0.42 });
  relief(Math.min(sx, x1, wx) - 60, Math.min(sy, y1, wy) - 60, Math.max(sx, x1, wx) + 60, Math.max(sy, y1, wy) + 60, () => {
    const pts = crPts([[sx, sy], [(sx + x1) / 2, (sy + y1) / 2], [x1, y1], [(x1 + wx) / 2, (y1 + wy) / 2], [wx, wy]], 26), n = pts.length; ctx.lineCap = 'round';
    for (let i = 0; i < n - 1; i++) { const u = i / (n - 1); line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], lerp(62, 47, u) + Math.sin(u * Math.PI) * 4 - (L.jersey && u > 0.42 ? 14 : 0), L.jersey && u > 0.42 ? L.skin : L.top); }
    const bend = Math.sign(a2 || 1) * side; for (const [u, w, al] of [[0.5, 20, 0.26]]) { const i = Math.round(u * (n - 1)), p = pts[i], q0 = pts[i - 1], q1 = pts[i + 1], L2 = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) || 1, nx = -(q1[1] - q0[1]) / L2, ny = (q1[0] - q0[0]) / L2; ctx.save(); ctx.globalAlpha = al * clamp(Math.abs(a2) * 1.2 + 0.25); ctx.beginPath(); ctx.moveTo(p[0] - nx * (w + 6) * bend, p[1] - ny * (w + 6) * bend); ctx.lineTo(p[0] - nx * w * 0.1 * bend, p[1] - ny * w * 0.1 * bend); ctx.lineWidth = 6; ctx.strokeStyle = L.topD; ctx.stroke(); ctx.restore(); }
    if (!L.jersey) { ctx.save(); ctx.translate(wx, wy); ctx.rotate(ang); if (L.blazer) { fillRR(-24, 2, 48, 18, 6, '#ffffff'); fillRR(-27, -12, 54, 18, 6, L.topD); for (let i = 0; i < 2; i++) circ(side * 15, -8 + i * 9, 3.4, '#ffd76a'); } else { fillRR(-27, -12, 54, 27, 10, L.topD); for (let i = -3; i <= 3; i++) line(i * 7, -9, i * 7, 12, 2.4, 'rgba(0,0,0,0.25)'); } ctx.restore(); }
  }, { r: 27, drop: front ? 1 : 0.8 });
  if (prop) { ctx.save(); ctx.translate(hx, hy); prop(side, tot); ctx.restore(); if (shape === 'hold' || shape === 'fist') relief(hx - 60, hy - 60, hx + 60, hy + 70, () => { ctx.save(); ctx.translate(hx - d2[0] * 6, hy - d2[1] * 6); ctx.rotate(ang); ctx.scale(side * 1.12, 1.12); for (let i = 0; i < 4; i++) { ell(-14 + i * 9.6, 31, 7.6, 12, L.gloveD || L.skinD); ell(-14.6 + i * 9.6, 29.5, 6.4, 10.4, L.glove || L.skin); } ctx.restore(); }, { r: 10, drop: 0.6, dark: '#8a2f22', light: '#fff0d6', ka: 0.5, kl: 0.42 }); }
}
// ---------------------------------------------------------------- torso
const TORSO = pathOf('M-90 0 C-101 -50 -106 -112 -101 -158 C-98 -204 -80 -222 -48 -231 L48 -231 C80 -222 98 -204 101 -158 C106 -112 101 -50 90 0 C50 13 -50 13 -90 0 Z');
function torsoHD(L, id, ex, K) {
  relief(-125, -262, 125, 34, () => {
    ctx.fillStyle = L.top; ctx.fill(TORSO); ctx.save(); ctx.clip(TORSO);
    ctx.lineCap = 'round'; const fold = (x0, y0, cx, cy, x1, y1, w = 6, a = 0.55) => { ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.lineWidth = w; ctx.strokeStyle = L.topD; ctx.stroke(); ctx.globalAlpha = a * 0.5; ctx.translate(-3, -5); ctx.lineWidth = w * 0.5; ctx.strokeStyle = L.topL; ctx.stroke(); ctx.restore(); };
    fold(-98, -150, -70, -128, -52, -92); fold(98, -150, 72, -126, 56, -88); fold(-92, -58, -60, -44, -34, -50); fold(92, -60, 62, -44, 38, -50); fold(-96, -100, -76, -86, -66, -66, 4); fold(96, -104, 78, -88, 70, -70, 4);
    if (L.blazer) {
      ctx.fillStyle = '#fbfcff'; ctx.fill(pathOf('M-50 -236 L0 -96 L50 -236 Z')); for (let i = 0; i < 2; i++) line(-22 + i * 44, -190, -8 + i * 16, -130, 2, 'rgba(60,80,120,0.18)');
      ctx.fillStyle = '#c9152a'; ctx.fill(pathOf('M-14 -222 L14 -222 L9 -202 L-9 -202 Z')); ctx.fill(pathOf('M-9 -202 L9 -202 L21 -128 L0 -100 L-21 -128 Z')); ctx.save(); ctx.clip(pathOf('M-14 -222 L14 -222 L9 -202 L21 -128 L0 -100 L-21 -128 L-9 -202 Z')); for (let i = 0; i < 6; i++) line(-30, -200 + i * 22, 30, -222 + i * 22, 6, 'rgba(255,200,120,0.55)'); ctx.restore();
      ctx.fillStyle = '#ffffff'; ctx.fill(pathOf('M-46 -240 L-8 -214 L-26 -186 L-58 -222 Z')); ctx.fill(pathOf('M46 -240 L8 -214 L26 -186 L58 -222 Z')); line(-8, -214, -26, -186, 2.5, 'rgba(60,80,120,0.35)'); line(8, -214, 26, -186, 2.5, 'rgba(60,80,120,0.35)');
      line(0, -92, 0, 6, 4, L.topD); for (const sd of [-1, 1]) { ctx.save(); ctx.scale(sd, 1); ctx.fillStyle = mixHex(L.top, L.topD, 0.45); ctx.fill(pathOf('M52 -236 C72 -226 86 -206 84 -188 L58 -180 L70 -166 L2 -88 L-2 -96 Z')); ctx.lineWidth = 3; ctx.strokeStyle = L.topL; ctx.globalAlpha = 0.7; ctx.stroke(pathOf('M84 -188 L58 -180 L70 -166 L2 -88')); ctx.restore(); }
      for (const y of [-72, -36]) { circ(12, y + 2, 9, 'rgba(0,0,0,0.3)'); circ(12, y, 8.5, '#d9a52c'); circ(12, y, 5.5, '#ffdf86'); circ(10, y - 2, 2, '#ffffff'); }
      line(38, -146, 78, -150, 5, L.topD); ctx.fillStyle = '#ffffff'; ctx.fill(pathOf('M42 -147 L46 -166 L58 -159 L68 -169 L76 -150 Z')); line(58, -159, 59, -149, 1.6, 'rgba(60,80,120,0.4)'); for (const sd of [-1, 1]) { fillRR(sd * 58 - 22, -52, 44, 9, 3, L.topD); }
    } else if (L.jersey) {
      if (L.jersey === 'ref') { for (const x of [-66, -22, 22, 66]) fillRR(x - 9, -240, 18, 250, 0, 'rgba(20,20,26,0.88)'); fillRR(26, -160, 46, 50, 6, '#17181f'); circ(49, -135, 13, '#ffffff'); } else { for (const x of [-70, 70]) fillRR(x - 13, -240, 26, 250, 0, '#ffffff'); tText(L.jersey, 0, -100, 104, { color: '#ffffff', shadow: false }); }
      ctx.fillStyle = L.skin; ctx.fill(pathOf('M-40 -238 L0 -186 L40 -238 Z')); ctx.lineWidth = 9; ctx.strokeStyle = '#ffffff'; ctx.stroke(pathOf('M-42 -238 L0 -184 L42 -238'));
    } else {
      line(0, -205, 0, -96, 3, 'rgba(0,0,0,0.12)');
      ctx.fillStyle = mixHex(L.top, L.topD, 0.3); ctx.fill(pathOf('M-52 -104 L52 -104 L74 -62 L70 -34 L-70 -34 L-74 -62 Z')); ctx.save(); ctx.setLineDash([8, 6]); ctx.lineWidth = 3; ctx.strokeStyle = L.topL; ctx.globalAlpha = 0.8; ctx.stroke(pathOf('M-47 -98 L47 -98 L67 -61 L64 -40 L-64 -40 L-67 -61 Z')); ctx.restore(); ctx.lineWidth = 6; ctx.strokeStyle = L.topD; ctx.stroke(pathOf('M-52 -104 L-74 -62')); ctx.stroke(pathOf('M52 -104 L74 -62'));
      fillRR(-104, -24, 208, 34, 8, L.topD); for (let i = -12; i <= 12; i++) line(i * 8, -21, i * 8, 8, 2.6, 'rgba(0,0,0,0.22)');
    }
    ctx.restore();
  }, { r: 58, drop: 0.8 });
  if (!L.blazer && !L.jersey) {   // the hood lying on the shoulders + drawstrings that swing
    relief(-120, -275, 120, -90, () => { ctx.fillStyle = L.top; ctx.fill(pathOf('M-92 -214 C-88 -250 -52 -262 0 -262 C52 -262 88 -250 92 -214 C78 -190 44 -184 26 -176 L0 -150 L-26 -176 C-44 -184 -78 -190 -92 -214 Z')); ctx.fillStyle = mixHex(L.topD, '#000000', 0.35); ctx.fill(pathOf('M-56 -230 C-50 -250 50 -250 56 -230 C44 -204 18 -196 0 -176 C-18 -196 -44 -204 -56 -230 Z')); ctx.lineWidth = 4; ctx.strokeStyle = L.topD; ctx.globalAlpha = 0.8; ctx.stroke(pathOf('M-70 -212 C-54 -198 -30 -190 -14 -170')); ctx.stroke(pathOf('M70 -212 C54 -198 30 -190 14 -170')); ctx.globalAlpha = 1; }, { r: 26, drop: 0.7 });
    for (const sd of [-1, 1]) { const sw = Math.sin(TT * 3.1 + sd) * 5 - (K?.lean ?? 0) * 60; relief(sd * 24 - 40, -196, sd * 24 + 40, -96, () => { ctx.beginPath(); ctx.moveTo(sd * 20, -180); ctx.quadraticCurveTo(sd * 27, -150, sd * 26 + sw, -122); ctx.lineWidth = 7; ctx.strokeStyle = '#fbfbfb'; ctx.stroke(); fillRR(sd * 26 + sw - 5, -126, 10, 20, 4, '#cfd6e4'); }, { r: 7, drop: 0.7, rim: 0 }); }
  }
}
// ---------------------------------------------------------------- visemes: the mouth follows the letters of the spoken word
const VIS = { a: [0.95, 1.05, 0], ä: [0.8, 1.1, 0], e: [0.55, 1.15, 0], i: [0.32, 1.3, 0], o: [0.78, 0.66, 1], ö: [0.6, 0.6, 1], u: [0.42, 0.5, 1], ü: [0.36, 0.5, 1], m: [0, 1, 0], b: [0, 1, 0], p: [0, 1, 0], f: [0.12, 1, 0], v: [0.12, 1, 0], w: [0.18, 0.9, 0], s: [0.2, 1.15, 0], z: [0.2, 1.15, 0], l: [0.4, 1, 0], r: [0.38, 0.95, 0] };
function visAt(t) { const w = WORDS.find((x) => t >= x.s && t < x.e); if (!w) return [0, 1, 0]; const s = w.w.toLowerCase().replace(/[^a-zäöüß0-9]/g, '') || 'a', c = s[Math.min(s.length - 1, Math.floor((t - w.s) / Math.max(0.05, w.e - w.s) * s.length))]; return VIS[c] || (/\d/.test(c) ? [0.6, 1, 0] : [0.34, 1, 0]); }
function viseme() { const v = [0, 0, 0]; for (const d of [-0.035, 0, 0.035]) { const q = visAt(TT + d); for (let i = 0; i < 3; i++) v[i] += q[i] / 3; } return v; }
// ---------------------------------------------------------------- head
function spike(x, by, dx, h, w, c0, c1, cl, cd) { const g = ctx.createLinearGradient(x, by, x + dx, by - h); g.addColorStop(0, c0); g.addColorStop(0.5, c1); g.addColorStop(1, cl); const P = new Path2D(); P.moveTo(x - w, by); P.quadraticCurveTo(x - w * 0.55 + dx * 0.15, by - h * 0.55, x + dx, by - h); P.quadraticCurveTo(x + w * 0.75 + dx * 0.3, by - h * 0.42, x + w, by); P.closePath(); ctx.fillStyle = g; ctx.fill(P);
  ctx.save(); ctx.clip(P); ctx.lineCap = 'round'; if (cd) { ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.moveTo(x + dx, by - h); ctx.quadraticCurveTo(x + w * 0.75 + dx * 0.3, by - h * 0.42, x + w, by - h * 0.12); ctx.lineWidth = w * 0.62; ctx.strokeStyle = cd; ctx.stroke(); }
  for (const [o, c, a] of [[-0.5, cl, 0.6], [-0.12, cd ?? c0, 0.28], [0.2, cl, 0.3]]) { ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x + w * o * 0.9, by - h * 0.14); ctx.quadraticCurveTo(x + w * o * 0.6 + dx * 0.3, by - h * 0.5, x + dx * 0.95, by - h * 0.93); ctx.lineWidth = 3.5; ctx.strokeStyle = c; ctx.stroke(); } ctx.restore(); }
function headHD(L, id, E, T, ex) {
  const R = 118, tx = (T.turn ?? 0) * 28, jo = id === 'jonas', wob = (i) => Math.sin(TT * 2.6 + i * 1.7) * 3.5;
  relief(-40, -30, 40, 62, () => fillRR(-30, -10, 60, 62, 18, L.skinD), { r: 22, rim: 0.4, dark: '#8a2f22', light: '#fff0d6', ka: 0.5, kl: 0.42 });
  ctx.translate(0, -60);
  if (jo) relief(-210, -290, 210, 40, () => { for (let i = 0; i < 11; i++) { const a = Math.PI * 1.04 + (i / 10) * Math.PI * 0.92, c = Math.cos(a), s = Math.sin(a), bx = c * R * 0.86, by = s * R * 0.86 - 8; ctx.save(); ctx.translate(bx, by); ctx.rotate(a + Math.PI / 2); spike(0, 14, wob(i), 72 + (i % 3) * 14, 27, L.hairD, L.hairD, mixHex(L.hairD, L.hair, 0.6)); ctx.restore(); } }, { r: 22, drop: 0.6 });
  // ears
  for (const sd of [-1, 1]) relief(sd * R * 0.95 + tx * 0.35 - 40, -36, sd * R * 0.95 + tx * 0.35 + 40, 54, () => { const ex0 = sd * R * 0.95 + tx * 0.35; ell(ex0, 8, 23, 33, L.skin, sd * 0.12); ell(ex0 + sd * 2, 9, 12, 20, L.skinD, sd * 0.12); ell(ex0 - sd * 2, 12, 7, 11, mixHex(L.skinD, '#7a3020', 0.35), sd * 0.12); }, { r: 15, drop: 0.4, dark: '#8a2f22', light: '#fff0d6', ka: 0.5, kl: 0.42 });
  // the face: a slightly squarer jaw than a plain circle, cheeks, chin light
  relief(-R - 12, -R - 14, R + 12, R + 16, () => {
    const F = pathOf(`M0 ${-R} C68 ${-R} ${R * 0.97} -70 ${R * 0.96} -6 C${R * 0.95} 56 72 ${R * 1.02} 0 ${R * 1.02} C-72 ${R * 1.02} ${-R * 0.95} 56 ${-R * 0.96} -6 C${-R * 0.97} -70 -68 ${-R} 0 ${-R} Z`);
    ctx.fillStyle = ex.pale ? mixHex(L.skin, '#dfe6e0', Math.min(1, +ex.pale)) : L.skin; ctx.fill(F); ctx.save(); ctx.clip(F);
    ctx.fillStyle = rad(tx - 30, -30, 10, R * 1.3, [[0, L.skinL], [0.5, 'rgba(255,236,214,0)'], [1, 'rgba(255,236,214,0)']]); ctx.fillRect(-R, -R, 2 * R, 2 * R);
    for (const sd of [-1, 1]) { const c = E.smile > 0.5 ? 0.62 : 0.34; ctx.fillStyle = rad(sd * 66 + tx, 40, 2, 34, [[0, `rgba(255,92,96,${c})`], [1, 'rgba(255,92,96,0)']]); ctx.fillRect(sd * 66 + tx - 40, 0, 80, 80); }
    ctx.fillStyle = 'rgba(120,50,20,0.20)'; ctx.fillRect(-R, -R, 2 * R, jo || id === 'wales' ? 56 : 66); if (ex.red) { ctx.fillStyle = `rgba(255,40,20,${0.36 * Math.min(1, +ex.red)})`; ctx.fillRect(-R, -R, R * 2, R * 2.2); }
    if (id === 'wales' && !L.nobeard) { ctx.save(); ctx.globalAlpha = 0.75; ctx.fillStyle = L.hair; ctx.fill(pathOf('M-118 2 C-104 48 -78 40 -52 40 C-30 34 30 34 52 40 C78 40 104 48 118 2 L118 140 L-118 140 Z')); ctx.restore(); const Q = RNG('bd'); for (let i = 0; i < 70; i++) { const x = (Q.f() - 0.5) * 210, y = 44 + Q.f() * 76; line(x, y, x + Q.n(3), y + 8, 2, i % 2 ? L.hairL : L.hairD); } }
    ctx.restore();
  }, { r: 74, drop: 0.7, dark: '#8a2f22', light: '#fff0d6', ka: 0.5, kl: 0.42 });
  faceHD(L, id, E, T, ex, R, tx);
  // hair / beanie in front
  if (jo) relief(-190, -330, 190, 20, () => {
    ctx.fillStyle = L.hair; ctx.fill(pathOf(`M${-R * 1.0} -34 C${-R * 1.06} -110 -70 -148 0 -148 C70 -148 ${R * 1.06} -110 ${R * 1.0} -34 C${R * 0.9} -62 60 -84 0 -86 C-60 -84 ${-R * 0.9} -62 ${-R * 1.0} -34 Z`));
    [[-98, -92, -26, 84, 26], [-66, -108, -20, 116, 31], [-28, -116, -6, 138, 33], [14, -118, 12, 132, 33], [54, -110, 22, 122, 31], [92, -94, 30, 90, 26], [-48, -112, 6, 92, 24], [34, -114, 2, 100, 24], [74, -102, 6, 78, 22]].forEach(([x, y, dx, h, w], i) => spike(x, y + 14, dx + wob(i), h + 14, w, L.hair, L.hair, L.hairL, L.hairD));
    [[-94, -84, 6, 30], [-60, -92, 12, 34], [-20, -94, -8, 32], [20, -94, 12, 36], [58, -90, -4, 32], [92, -80, -8, 28]].forEach(([x, y, dx, h], i) => { const P = new Path2D(); P.moveTo(x - 25, y); P.quadraticCurveTo(x - 10, y + h * 0.7, x + dx + wob(i + 4) * 0.5, y + h); P.quadraticCurveTo(x + 14, y + h * 0.5, x + 25, y); P.closePath(); ctx.fillStyle = L.hair; ctx.fill(P); line(x - 14, y + 2, x + dx * 0.8, y + h * 0.8, 3, 'rgba(120,50,10,0.35)'); });
  }, { r: 30, drop: 0.9 });
  else if (id === 'wales') relief(-150, -190, 150, 20, () => { ctx.fillStyle = L.hair; ctx.fill(pathOf(`M${-R} -6 C${-R * 1.12} -120 -70 -152 4 -150 C82 -150 ${R * 1.12} -110 ${R} -6 C${R * 0.92} -44 ${R * 0.8} -66 52 -78 C6 -62 -40 -96 -66 -84 C${-R * 0.8} -70 ${-R * 0.92} -44 ${-R} -6 Z`)); for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-92 + i * 16, -78 - Math.sin(i * 0.3) * 14); ctx.quadraticCurveTo(-60 + i * 13, -130, -20 + i * 9, -146); ctx.lineWidth = 4; ctx.strokeStyle = i % 2 ? L.hairL : L.hairD; ctx.globalAlpha = 0.6; ctx.stroke(); } ctx.globalAlpha = 1; }, { r: 30, drop: 0.9 });
  else {   // black knit beanie
    for (const sd of [-1, 1]) relief(sd * 104 - 24, -66, sd * 104 + 24, 14, () => { ctx.fillStyle = L.hair; ctx.fill(pathOf(`M${sd * 92} -62 L${sd * 118} -58 L${sd * 113} -4 L${sd * 101} 6 Z`)); }, { r: 9 });
    relief(-150, -215, 150, -50, () => { const D = pathOf(`M${-R * 1.03} -76 C${-R * 1.1} -178 -66 -204 0 -204 C66 -204 ${R * 1.1} -178 ${R * 1.03} -76 Z`); ctx.fillStyle = '#2a2a36'; ctx.fill(D); ctx.save(); ctx.clip(D); for (let i = -9; i <= 9; i++) { ctx.beginPath(); ctx.moveTo(i * 14, -66); ctx.quadraticCurveTo(i * 15.5, -150, i * 3.5, -208); ctx.lineWidth = 8.5; ctx.strokeStyle = i % 2 ? '#353544' : '#1b1b25'; ctx.stroke(); for (let k = 0; k < 9; k++) { const u = k / 9, x = lerp(i * 14, i * 3.5, u * u) + i * 1.5 * Math.sin(u * 3), y = -76 - u * 122; line(x - 3, y, x, y - 4, 1.8, 'rgba(255,255,255,0.10)'); line(x + 3, y, x, y - 4, 1.8, 'rgba(255,255,255,0.10)'); } } ctx.restore(); }, { r: 52, drop: 0.5, light: '#cfd8ff' });
    relief(-150, -118, 150, -34, () => { const C = pathOf(`M${-R * 1.1} -98 C-60 -116 60 -116 ${R * 1.1} -98 C${R * 1.15} -80 ${R * 1.13} -64 ${R * 1.06} -52 C60 -70 -60 -70 ${-R * 1.06} -52 C${-R * 1.13} -64 ${-R * 1.15} -80 ${-R * 1.1} -98 Z`); ctx.fillStyle = '#30303e'; ctx.fill(C); ctx.save(); ctx.clip(C); for (let i = -16; i <= 16; i++) line(i * 8.4, -120, i * 8.2, -44, 4.2, i % 2 ? '#3d3d4d' : '#20202b'); ctx.restore(); fillRR(36 + tx * 0.5, -98, 46, 28, 5, '#ffcf3a'); tText('K', 59 + tx * 0.5, -83, 20, { color: '#5a3a00', shadow: false }); }, { r: 20, drop: 1, light: '#cfd8ff' });
  }
  browsHD(L, id, E, tx, speaking(id) ? venv() : 0);
  if (ex.shades) { fillRR(-82 + tx, -30, 72, 46, 16, '#0f0c1c'); fillRR(10 + tx, -30, 72, 46, 16, '#0f0c1c'); line(-12 + tx, -18, 12 + tx, -18, 8, '#0f0c1c'); }
}
function browsHD(L, id, E, tx, talk) {
  for (const sd of [-1, 1]) {   // brows: tapered, with hair strokes
    const a = E.browA * sd * -1 + (E.asym ? sd * E.asym * 0.12 : 0), by = Math.max(id === 'kevin' ? -64 : -200, -58 - E.brow * 24 - (E.asym && sd > 0 ? E.asym * 10 : 0) + talk * -4), c = id === 'kevin' ? '#241612' : L.hairD; ctx.save(); ctx.translate(sd * 41 + tx, by); ctx.rotate(a); ctx.scale(sd, 1); ctx.fillStyle = c; ctx.fill(pathOf('M-27 6 C-22 -9 2 -13 30 -3 C14 0 -6 3 -25 10 Z')); ctx.globalAlpha = 0.35; for (let i = 0; i < 6; i++) line(-20 + i * 8, 3 - i * 0.6, -14 + i * 8, -6 + i * 0.7, 2, id === 'kevin' ? '#6a4a3a' : L.hairL); ctx.restore();
  }
}
function faceHD(L, id, E, T, ex, R, tx) {
  const talk = speaking(id) ? venv() : 0, look = T.look || [0, 0], per = 3.3 + (hash(id) % 7) * 0.13, bp = (TT + (hash(id) % 50) / 17) % per, bl = bp < 0.13 ? Math.abs(bp - 0.065) / 0.065 : 1, eo = E.eye * Math.max(0.05, bl), gl = ex.glasses;
  for (const sd of [-1, 1]) {   // eyes
    const x = sd * 41 + tx, y = -6, rx = 23 * (E.eye > 1.2 ? 1.08 : 1), ry = 27 * Math.min(1.25, bl < 0.99 ? Math.max(0.06, eo) : E.eye < 0.4 ? Math.max(0.06, eo) : Math.max(0.88, eo));
    ctx.fillStyle = rad(x, y + 4, 8, 40, [[0, 'rgba(150,70,40,0.30)'], [1, 'rgba(150,70,40,0)']]); ctx.fillRect(x - 42, y - 40, 84, 84);
    if (E.squint > 0.5) { ctx.beginPath(); ctx.arc(x, y + 12, 19, Math.PI * 1.12, Math.PI * 1.88); ctx.lineWidth = 9; ctx.strokeStyle = '#2a1512'; ctx.lineCap = 'round'; ctx.stroke(); for (let k = 0; k < 2; k++) line(x + sd * (19 + k * 3), y + 4 + k * 7, x + sd * (28 + k * 3), y + 1 + k * 9, 3, 'rgba(150,70,40,0.45)'); continue; }
    if (eo > 0.14) { ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = lin(0, y - ry, 0, y + ry, [[0, '#c9d3e6'], [0.4, '#ffffff'], [1, '#ffffff']]); ctx.fill(); ctx.clip();
      const px = x + look[0] * 9 + tx * 0.12, py = y + look[1] * 7 + 2, ir = E.eye > 1.2 ? 12.5 : 15; circ(px, py, ir + 1.5, mixHex(L.iris ?? '#5a3a20', '#000000', 0.55)); ctx.fillStyle = rad(px, py + 5, 2, ir, [[0, mixHex(L.iris ?? '#5a3a20', '#ffffff', 0.45)], [1, L.iris ?? '#5a3a20']]); ctx.beginPath(); ctx.arc(px, py, ir, 0, TAU); ctx.fill(); circ(px, py, ir * 0.58, '#120a14'); circ(px - 5, py - 6, 4.6, '#ffffff'); circ(px + 5, py + 6, 2.2, 'rgba(255,255,255,0.8)');
      if (E.eye < 0.86) { const ly = y - ry + 2 * ry * (1 - E.eye) * 0.72; ctx.fillStyle = lin(0, y - ry, 0, ly, [[0, L.skinD], [1, L.skin]]); ctx.fillRect(x - rx - 2, y - ry - 4, rx * 2 + 4, ly - y + ry + 4); ctx.beginPath(); ctx.moveTo(x - rx, ly + 1); ctx.quadraticCurveTo(x, ly - 5, x + rx, ly + 1); ctx.lineWidth = 6; ctx.strokeStyle = '#2a1512'; ctx.stroke(); } ctx.restore();
      if (E.eye >= 0.86) { ctx.beginPath(); ctx.ellipse(x, y, rx + 1, ry + 1, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 6; ctx.strokeStyle = '#2a1512'; ctx.lineCap = 'round'; ctx.stroke(); } }
    else { ctx.beginPath(); ctx.moveTo(x - 21, y + 2); ctx.quadraticCurveTo(x, y + 10, x + 21, y + 2); ctx.lineWidth = 7; ctx.strokeStyle = '#2a1512'; ctx.lineCap = 'round'; ctx.stroke(); }
  }
  // nose
  const nx = tx * 1.25; ell(nx + 4, 32, 15, 7, 'rgba(150,70,40,0.28)'); ctx.fillStyle = rad(nx - 5, 16, 1, 18, [[0, L.skinL], [0.55, L.skin], [1, L.skinD]]); ctx.beginPath(); ctx.ellipse(nx, 22, 15, 12.5, 0, 0, TAU); ctx.fill(); ell(nx - 5, 16, 4, 2.6, 'rgba(255,255,255,0.75)', -0.4);
  // mouth
  const v = viseme(), sp = clamp(talk * 1.5), op = clamp(E.open * (sp > 0.05 ? 0.35 : 1) + v[0] * sp * 0.95, 0, 1.1), wd = 36 * (E.wide ?? 1) * lerp(1, v[1], sp), rnd = Math.max((E.round ?? 0) * (1 - sp), v[2] * sp), sm = E.smile, mx = tx * 1.1 + (E.asym || 0) * 5, my = 64;
  if (op < 0.07) { ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx - wd, my - sm * 7 - (E.asym || 0) * 5); ctx.quadraticCurveTo(mx, my + sm * 23, mx + wd, my - sm * 7 - (E.asym || 0) * 9); ctx.lineWidth = 7.5; ctx.strokeStyle = '#7a2420'; ctx.stroke(); if (sm > 0.3) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(mx + sd * (wd + 1), my - sm * 8 - (sd > 0 ? (E.asym || 0) * 9 : 0), 8, sd > 0 ? -0.6 : Math.PI - 0.5, sd > 0 ? 0.8 : Math.PI + 0.7); ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(150,60,40,0.55)'; ctx.stroke(); } ell(mx, my + 27, 15, 4, 'rgba(150,70,40,0.22)'); }
  else { const h = 12 + op * 42; const P = new Path2D(); if (rnd > 0.45) P.ellipse(mx, my + 8, wd * lerp(1, 0.72, rnd), h * 0.62, 0, 0, TAU); else { P.moveTo(mx - wd, my - sm * 6); P.quadraticCurveTo(mx, my - 6 - sm * 2 + (sm < 0 ? -sm * -14 : 0), mx + wd, my - sm * 6); P.bezierCurveTo(mx + wd * 0.86, my + h * 0.95 + sm * 8, mx - wd * 0.86, my + h * 0.95 + sm * 8, mx - wd, my - sm * 6); P.closePath(); }
    ctx.lineWidth = 8; ctx.strokeStyle = mixHex(L.skinD, '#a03028', 0.55); ctx.lineJoin = 'round'; ctx.stroke(P); ctx.fillStyle = lin(0, my - 10, 0, my + h, [[0, '#3a0a12'], [1, '#7a1a26']]); ctx.fill(P); ctx.save(); ctx.clip(P); ell(mx, my + h * 0.92, wd * 0.62, h * 0.42, '#ef6a78'); ell(mx - 4, my + h * 0.72, wd * 0.24, h * 0.09, 'rgba(255,255,255,0.4)'); if (rnd < 0.6) { fillRR(mx - wd, my - 18 - sm * 4, wd * 2, 27 + sm * 2, 7, '#ffffff'); for (let i = -3; i <= 3; i++) line(mx + i * 13, my - 10, mx + i * 13, my + 8, 1.4, 'rgba(120,130,160,0.35)'); ctx.fillStyle = 'rgba(40,10,40,0.18)'; ctx.fillRect(mx - wd, my - 20, wd * 2, 11); } ctx.restore(); }
  if (gl) {   // round glasses: shadow on the skin, metal rims, tinted lenses with streaks
    ctx.save(); ctx.globalAlpha = 0.22; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 41 + tx + 5, 3, 36, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = '#5a2010'; ctx.stroke(); } ctx.restore();
    relief(-140, -56, 140, 48, () => { for (const sd of [-1, 1]) line(sd * 76 + tx, -10, sd * 112 + tx * 0.35, -12, 7, '#1d1a3a'); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 41 + tx, -5, 36, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = '#231f48'; ctx.stroke(); } ctx.beginPath(); ctx.arc(tx, -6, 9, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 8; ctx.strokeStyle = '#231f48'; ctx.stroke(); }, { r: 5, light: '#8fa4ff', k: 0.8, rim: 0.5 });
    for (const sd of [-1, 1]) { const x = sd * 41 + tx; ctx.save(); ctx.beginPath(); ctx.arc(x, -5, 32, 0, TAU); ctx.clip(); ctx.fillStyle = lin(x - 30, -40, x + 30, 30, [[0, 'rgba(190,225,255,0.34)'], [0.5, 'rgba(190,225,255,0.03)'], [1, 'rgba(190,225,255,0.14)']]); ctx.fillRect(x - 34, -40, 68, 70); ctx.globalAlpha = 0.5; line(x - 28, 6, x - 4, -34, 7, '#ffffff'); ctx.globalAlpha = 0.35; line(x - 14, 14, x + 12, -30, 3.5, '#ffffff'); ctx.restore(); }
  }
}
// ---------------------------------------------------------------- the character
function char(id, x, y, s, T = {}) {
  const ex = { ...(T.extras || {}) }, L = ex.look ? { ...LOOKS[id], ...ex.look } : LOOKS[id]; if (id === 'jonas') ex.glasses = ex.glasses ?? true;
  if (!['jonas', 'kevin', 'wales'].includes(id)) return;
  const K = skel(id, T), P = K.pose, E = blendKeys(T.emo || [[0, 'neutral']], EMOS, 0.18), ph = (hash(id) % 100) / 17, talk = talkSmooth(id), breath = Math.sin(TT * 2.2 + ph) * 0.013, sway = Math.sin(TT * 0.9 + ph);
  let la = [K.la0 + sway * 0.03 + K.gl * talk * 0.2, K.la1 + Math.sin(TT * 1.3 + ph) * 0.05 - K.gl * talk * 0.5], ra = [K.ra0 - sway * 0.03 + K.gr * talk * 0.2, K.ra1 + Math.sin(TT * 1.2 + ph + 1) * 0.05 - K.gr * talk * 0.6];
  const wk = T.walk ? trackAt(T.walk, TT) : 0, wph = TT * 9, cr = K.crouch; const dir = (T.turn ?? 0) < 0 ? -1 : 1, rph = TT * (wk > 1.2 ? 14 : 10), rb = clamp((wk - 0.9) / 0.4), amp = Math.min(0.85, 0.46 * wk);
  const gait = (sd, base) => { const f = rph + (sd > 0 ? Math.PI : 0), th = Math.sin(f) * amp, bend = clamp(wk) * (0.15 + 1.25 * Math.max(0, Math.cos(f)) * (0.4 + 0.6 * rb)); return [lerp(base[0] + cr * 0.55, sd * dir * th, clamp(wk)), lerp(base[1] + cr * 1.1, sd * dir * bend, clamp(wk))]; };   // a real stride: the legs swing in opposite directions, the knee folds backwards
  for (const [sd, a] of [[-1, la], [1, ra]]) { const th = -Math.sin(rph + (sd > 0 ? Math.PI : 0)) * 0.85; if (rb > 0) { a[0] = lerp(a[0], sd * dir * th, rb); a[1] = lerp(a[1], sd * dir * 1.6, rb); } else a[0] += sd * dir * th * 0.4 * wk; }
  const ll = T.sit ? [1.12, 1.12] : gait(-1, [K.ll0, K.ll1]), rl = T.sit ? [1.12, 1.12] : gait(1, [K.rl0, K.rl1]);
  const legH = ([a1, a2]) => 168 * Math.cos(a1) + 160 * Math.cos(a1 - a2), hipY = T.sit ? -230 : -Math.max(legH(ll), legH(rl)) - 2, jump = T.jump ? trackAt(T.jump, TT) : 0, vj = T.jump ? (trackAt(T.jump, TT + 0.03) - trackAt(T.jump, TT - 0.03)) / 900 : 0, sq = clamp(vj, -0.12, 0.12);
  ctx.save(); ctx.translate(x, y); const fT = ctx.getTransform(); if (!T.noShadow) { shadowEll(0, 8, 175 * s * (1 - clamp(jump / 600) * 0.4), 34 * s, 0.5); shadowEll(0, 6, 95 * s, 15 * s, 0.45); }
  ctx.translate(0, -jump * s); ctx.scale(s * (1 - sq * 0.5), s * (1 + sq)); if (T.lie != null) ctx.rotate(T.lie); if (T.rot) { const pv = T.pivot ?? 0; ctx.translate(0, pv); ctx.rotate(track(T.rot)); ctx.translate(0, -pv); } if (T.sq) { const q = track(T.sq); ctx.scale(1 + q * 0.6, 1 - q); } if (T.flip) ctx.scale(-1, 1); ctx.translate(sway * 5 * (1 - clamp(wk)) + (T.tremble ? Math.sin(TT * 71) * track(T.tremble) : 0), -Math.abs(Math.sin(rph)) * 16 * wk);
  const paint = () => {
    ctx.save(); if (!T.noLegs) { legHD(L, -1, ll, hipY, id); legHD(L, 1, rl, hipY, id); relief(-90, hipY - 45, 90, hipY + 45, () => fillRR(-76, hipY - 32, 152, 62, 26, L.pants), { r: 26, rim: 0 }); }
    ctx.translate(0, hipY); ctx.rotate(K.lean + Math.sin(TT * 1.3 + ph) * 0.012); ctx.scale(1 + breath * 0.5, 1 + breath);
    const front = []; for (const [side, a] of [[-1, la], [1, ra]]) { const F = P.front ?? T.front, f = F ? F === 1 || (F === 2 && side > 0) || (F === 3 && side < 0) : rb > 0.5 ? side === -dir : (a[0] > 1.6 && a[1] < -3) || (a[0] > 0.25 && a[1] < -1.0 && a[1] > -3 && !(a[0] > 0.68 && a[0] < 0.82 && a[1] < -2)); if (f) front.push([side, a]); else armHD(L, side, a, side < 0 ? T.holdL : T.holdR, id, ex, side < 0 ? P.hl : P.hr, false, K.shrug); }
    torsoHD(L, id, ex, K);
    ctx.save(); ctx.translate(0, -255 - K.shrug * 6); const nod = K.nod + talk * 0.05 * Math.sin(TT * 9.5); ctx.rotate(K.tilt + Math.sin(TT * 1.7 + ph) * 0.02 - K.lean * 0.4); ctx.translate(0, nod * 30); const turn = clamp(K.turn, -1, 1); headHD(L, id, E, { turn, look: T.look ? lookAt(T.look) : [turn * 0.7 + Math.sin(TT * 0.8 + ph) * 0.12, nod * 1.4] }, ex); if (T.face) T.face(turn * 28); ctx.restore();
    for (const [side, a] of front) armHD(L, side, a, side < 0 ? T.holdL : T.holdR, id, ex, side < 0 ? P.hl : P.hr, true, K.shrug); ctx.restore();
  };
  // the whole figure on one layer: a last soft light from the set over it, its cast shadow and its reflection on the floor
  relief(-430, -1090, 430, 44, paint, { r: 120, k: 0.34, rim: 1.1, before: (A, Mk, bx, by, w, h, mw, mh, sc, key) => { if (T.noShadow || T.lie != null) return; const fy = fT.f, g = ctx;
    if (AMB.cast) { const [S, gs] = hlay(key + 's', mw, mh); gs.filter = 'blur(1.6px)'; gs.drawImage(Mk, 0, 0, mw, mh, 0, 0, mw, mh); gs.filter = 'none'; gs.globalCompositeOperation = 'source-in'; gs.fillStyle = AMB.dark; gs.fillRect(0, 0, mw, mh); g.save(); g.globalAlpha = AMB.cast; g.setTransform(1, 0, -0.62, 0.2, 0.62 * fy, fy * 0.8); g.drawImage(S, 0, 0, mw, mh, bx, by, w, h); g.restore(); }
    if (AMB.refl) { g.save(); g.globalAlpha = AMB.refl; g.filter = `blur(${(3 * sc).toFixed(1)}px)`; g.setTransform(1, 0, 0, -0.86, 0, fy * 1.86 + 10 * sc); g.drawImage(A, 0, 0, w, h, bx, by, w, h); g.filter = 'none'; g.restore(); } } });
  ctx.restore();
}
function head(L, id, E, T, ex) { headHD(L, id, E, T, ex); }
// gaze: a fixed [x, y], or keys [[t, [x, y]], ...] with quick saccades between them
function lookAt(k) { if (typeof k === 'function') return k(TT); if (!Array.isArray(k[0])) return k; return [0, 1].map((i) => trackAt(k.map(([t, v]) => [t, v[i], 0.12]), TT)); }

// ---------------------------------------------------------------- props: the same light on everything
podium = relWrap(podium, [-195, -470, 195, 24], 46); briefcase = relWrap(briefcase, [-260, -260, 260, 60], 22); parcel = relWrap(parcel, [-420, -560, 420, 130], 52, { drop: 0.6 }); bin = relWrap(bin, [-300, -1010, 300, 50], 56); postBox = relWrap(postBox, [-240, -890, 240, 30], 60); crt = relWrap(crt, [-215, -175, 215, 200], 30, { k: 0.8 });
cup = relWrap(cup, [-190, -390, 190, 20], 40, { k: 1.25 }); usbStick = relWrap(usbStick, [-270, -270, 270, 270], 26); hardDrive = relWrap(hardDrive, [-330, -330, 330, 330], 30); digger = relWrap(digger, [-230, -560, 620, 60], 30); supercar = relWrap(supercar, [-640, -300, 640, 110], 40, { k: 0.75 }); cashMountain = relWrap(cashMountain, [-620, -560, 640, 40], 90, { k: 0.7, rim: 0.3 });
fan = relWrap(fan, [-150, -150, 150, 420], 34, { drop: 0.6 }); vuvuzela = relWrap(vuvuzela, [-290, -290, 290, 290], 16); cardBox = ((f) => (x, y, w, h, o) => relief(x - w * 0.8, y - h * 1.5, x + w * 0.8, y + 40, () => f(x, y, w, h, o), { r: 28 }))(cardBox); bigBow = relWrap(bigBow, [-330, -230, 330, 260], 26); football = ((f) => (x, y, r, rot) => relief(x - r * 1.2, y - r * 1.2, x + r * 1.2, y + r * 1.2, () => f(x, y, r, rot), { r: r * 0.6, k: 1.1 }))(football);
btc = ((f) => (x, y, r, o) => relief(x - r * 1.3, y - r * 1.3, x + r * 1.3, y + r * 1.3, () => f(x, y, r, o), { r: r * 0.24, k: 1.1, drop: 0.5 }))(btc); junk = ((f) => (seed, x, y, w, n, s = 1, k0 = 0) => relief(x - w / 2 - 110 * s, y - 170 * s, x + w / 2 + 110 * s, y + 70 * s, () => f(seed, x, y, w, n, s, k0), { r: 17 * s }))(junk);
euro100 = ((f) => (x, y, w, rot = 0, flip = 1) => relief(x - w * 0.62, y - w * 0.62, x + w * 0.62, y + w * 0.62, () => f(x, y, w, rot, flip), { r: w * 0.05, k: 0.7, drop: 0.6 }))(euro100); phoneShot = relWrap(phoneShot, [-230, -370, 230, 370], 18, { k: 0.8, drop: 0.8 }); bugatti = ((f) => f)(bugatti);

// ---------------------------------------------------------------- type: glossy, with depth
function tText(str, x, y, size, o = {}) {
  ctx.save(); ctx.font = `${o.weight ?? 900} ${size}px ${FONT}`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'middle'; if (o.letter) ctx.letterSpacing = o.letter + 'px';
  let s = 1; if (o.maxW) { const w = ctx.measureText(str).width; if (w > o.maxW) s = o.maxW / w; } ctx.translate(x, y); ctx.scale(s, s); const big = o.stroke && size >= 56, sw = o.strokeW ?? size * 0.16, c = o.color ?? '#ffffff';
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = sw; ctx.strokeStyle = o.stroke; if (big) { const d = Math.min(16, size * 0.1); ctx.save(); ctx.globalAlpha *= 0.4; ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = size * 0.2; ctx.strokeText(str, 0, d); ctx.restore(); for (let k = 3; k >= 1; k--) ctx.strokeText(str, 0, d * k / 3); } else if (o.shadow !== false) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillText(str, 0, size * 0.07); } ctx.strokeText(str, 0, 0); }
  else if (o.shadow !== false) { ctx.fillStyle = o.shadowC ?? 'rgba(0,0,0,0.45)'; ctx.fillText(str, 0, size * 0.07); }
  if (big && /^#[0-9a-f]{6}$/i.test(c)) { const wh = c.toLowerCase() === '#ffffff'; ctx.fillStyle = lin(0, -size * 0.42, 0, size * 0.42, [[0, mixHex(c, '#ffffff', 0.75)], [0.47, mixHex(c, '#ffffff', 0.18)], [0.53, wh ? '#dfe5f5' : c], [1, mixHex(c, wh ? '#8f9cc4' : '#5a1400', wh ? 0.5 : 0.28)]]); } else ctx.fillStyle = c;
  ctx.fillText(str, 0, 0); ctx.restore();
}
function sticker(str, x, y, t0, o = {}) {
  if (TT < t0) return; const k = springEase(TT - t0, 300, 13), size = o.size ?? 46, w = textW(str, size, 900) + size * 1.2, h = size * 1.65, bg = o.bg ?? PAL.red; ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot ?? -0.04) * (2 - k)); ctx.scale(k, k);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 18; fillRR(-w / 2, -h / 2, w, h, h * 0.3, bg); ctx.restore(); fillRR(-w / 2, -h / 2 + 7, w, h, h * 0.3, /^#[0-9a-f]{6}$/i.test(bg) ? mixHex(bg, '#000000', 0.45) : '#111'); rrPath(-w / 2, -h / 2, w, h, h * 0.3); ctx.fillStyle = /^#[0-9a-f]{6}$/i.test(bg) ? lin(0, -h / 2, 0, h / 2, [[0, mixHex(bg, '#ffffff', 0.34)], [0.5, bg], [1, mixHex(bg, '#000000', 0.16)]]) : bg; ctx.fill(); rrPath(-w / 2 + 6, -h / 2 + 6, w - 12, h * 0.42, h * 0.2); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill(); rrPath(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, h * 0.27); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.stroke();
  tText(str, 0, 3, size, { color: o.fg ?? '#ffffff', shadowC: o.fg ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)' }); ctx.restore();
}

// ---------------------------------------------------------------- sets: light, haze, depth
let CURSET = '';
function bokeh(seed, n, cols, o = {}) { const R = RNG('bk', seed); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const x = (R.f() * 1500 - 210 + TT * (6 + R.f() * 12)) % 1500 - 210, y = (o.y0 ?? -100) + R.f() * (o.h ?? 1500) + Math.sin(TT * 0.7 + i) * 18, r = 14 + R.f() * (o.r ?? 46), c = cols[i % cols.length], a = (0.05 + 0.09 * R.f()) * (0.6 + 0.4 * Math.sin(TT * 1.4 + i * 2)); ctx.globalAlpha = a * 1.6; ctx.fillStyle = rad(x, y, r * 0.55, r, [[0, c], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); } ctx.restore(); }
function beam(x, y, a, len, w, c, al) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = al; ctx.fillStyle = lin(0, 0, 0, len, [[0, c], [0.25, c], [1, 'rgba(0,0,0,0)']]); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(w, len); ctx.lineTo(-w, len); ctx.closePath(); ctx.fill(); ctx.globalAlpha = al * 0.8; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(w * 0.45, len); ctx.lineTo(-w * 0.45, len); ctx.closePath(); ctx.fill(); ctx.restore(); }
const raysFlat = rays; rays = function (c0, c1, o = {}) { raysFlat(c0, c1, o); const cx = o.cx ?? 540, cy = o.cy ?? 800; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(cx, cy, 20, 760, [[0, 'rgba(255,255,235,0.42)'], [0.4, 'rgba(255,240,200,0.12)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-900, -600, 2900, 3300); ctx.restore(); ctx.fillStyle = rad(cx, cy, 500, 1500, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(4,0,16,0.62)']]); ctx.fillRect(-900, -600, 2900, 3300); if (!o.quiet) bokeh('rays', 22, ['#ffffff', '#fff0b0', c1]); };
function setStudio(o = {}) {   // the show stage: LED fan, bulb arch, moving heads, a lit round stage, a mirror floor, the audience
  RIM.c = '#ff9df0'; RIM.a = 0.8; Object.assign(AMB, { dark: '#1a0850', light: '#fff0dc', refl: 0.2, cast: 0.18 }); CURSET = 'studio';
  withBlur((o.blur ?? 0) * 0.8, () => {
    raysFlat('#2a0f86', '#4a1fc4', { cy: 760, n: 26, spin: 0.03 }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(540, 860, 40, 900, [[0, 'rgba(255,170,255,0.45)'], [0.45, 'rgba(150,90,255,0.18)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-900, -600, 2900, 2600); ctx.restore();
    for (let k = 0; k < 3; k++) { const r = 560 + k * 105; ctx.beginPath(); ctx.arc(540, 1290, r, Math.PI, TAU); ctx.lineWidth = 40; ctx.strokeStyle = ['#2c1484', '#241070', '#1c0b5c'][k]; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = ['#c58bff', '#8f5bff', '#6a3ce0'][k]; ctx.stroke(); }
    for (let i = 0; i < 19; i++) { const a = Math.PI + (i / 18) * Math.PI, on = (Math.floor(TT * 6) + i) % 3 !== 0, bx = 540 + Math.cos(a) * 612, by = 1290 + Math.sin(a) * 612; circ(bx, by, 19, '#1a0b52'); ctx.fillStyle = rad(bx - 4, by - 4, 1, 15, [[0, '#ffffff'], [0.4, on ? '#fff0a8' : '#8f7ad0'], [1, on ? '#ffb31a' : '#4a3a90']]); ctx.beginPath(); ctx.arc(bx, by, 14, 0, TAU); ctx.fill(); if (on) glow(bx, by, 74, '#ffc84a', 0.6); }
    for (const [x, t, c] of [[-150, o.ledL ?? '€', PAL.green], [920, o.ledR ?? '1€', PAL.orange]]) { relief(x - 30, 490, x + 320, 930, () => { fillRR(x - 18, 502, 316, 416, 20, '#120a30'); }, { r: 16 }); ctx.save(); rrPath(x, 520, 280, 380, 10); ctx.clip(); ctx.fillStyle = lin(0, 520, 0, 900, [[0, mixHex(c, '#000000', 0.35)], [1, mixHex(c, '#000000', 0.7)]]); ctx.fillRect(x, 520, 280, 380); tText(t, x + 140, 712, 150, { color: '#ffffff', stroke: c, strokeW: 16, shadow: false, maxW: 250 }); ctx.globalAlpha = 0.28; for (let i = 0; i < 280; i += 9) line(x + i, 520, x + i, 900, 2, '#000'); for (let j = 0; j < 380; j += 9) line(x, 520 + j, x + 280, 520 + j, 2, '#000'); ctx.restore(); glow(x + 140, 710, 330, c, 0.32); }
    // truss with moving heads
    for (let x = -200; x < 1300; x += 74) { line(x, 60, x + 74, 118, 6, '#3a3560'); line(x + 74, 60, x, 118, 6, '#2c2850'); } line(-300, 58, 1400, 58, 13, '#5a548a'); line(-300, 120, 1400, 120, 13, '#48427a');
    [[90, '#7fd8ff'], [315, '#ff8df0'], [540, '#fff0c0'], [765, '#ff8df0'], [990, '#7fd8ff']].forEach(([x, c], i) => { const a = Math.sin(TT * 0.8 + i * 1.3) * 0.34 + (540 - x) * -0.0004; ctx.save(); ctx.translate(x, 130); ctx.rotate(a); fillRR(-30, -8, 60, 74, 16, '#1a1638'); circ(0, 62, 25, '#0d0a22'); circ(0, 62, 19, c); circ(0, 62, 9, '#ffffff'); ctx.restore(); beam(x - Math.sin(a) * 66, 196, a, 1560, 230, c, 0.17); glow(x - Math.sin(a) * 66, 194, 120, c, 0.8); });
    // the stage
    ctx.fillStyle = lin(0, 1370, 0, 2100, [[0, '#2f138c'], [0.5, '#190a52'], [1, '#0a0426']]); ctx.fillRect(-900, 1375, 2900, 1400); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.35; for (const [x, c] of [[90, '#7fd8ff'], [315, '#ff8df0'], [540, '#fff0c0'], [765, '#ff8df0'], [990, '#7fd8ff']]) { ctx.fillStyle = rad(x, 1500, 10, 260, [[0, c], [1, 'rgba(0,0,0,0)']]); ctx.save(); ctx.translate(0, 1500); ctx.scale(1, 0.34); ctx.translate(0, -1500); ctx.fillRect(x - 260, 1240, 520, 520); ctx.restore(); } ctx.restore();
    ell(540, 1712, 800, 176, '#130744'); ell(540, 1690, 800, 172, '#3c1bb0'); ctx.beginPath(); ctx.ellipse(540, 1690, 790, 168, 0, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = '#ff8df0'; ctx.stroke(); ctx.save(); ctx.beginPath(); ctx.ellipse(540, 1682, 760, 156, 0, 0, TAU); ctx.fillStyle = rad(540, 1650, 30, 760, [[0, '#8a5cff'], [0.5, '#5a2de0'], [1, '#3414a4']]); ctx.fill(); ctx.clip(); ctx.globalAlpha = 0.14; for (let i = -9; i <= 9; i++) line(540 + i * 60, 1500, 540 + i * 130, 1860, 4, '#ffffff'); ctx.restore();
    for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, on = (Math.floor(TT * 8) + i) % 4 === 0; circ(540 + Math.cos(a) * 795, 1694 + Math.sin(a) * 171, 6, on ? '#ffffff' : '#ffb8f6'); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(0, 1100, 0, 1500, [[0, 'rgba(190,120,255,0)'], [1, 'rgba(190,120,255,0.20)']]); ctx.fillRect(-900, 1100, 2900, 420); ctx.restore(); bokeh('st', 30, ['#ff9df0', '#9fe0ff', '#ffe08a']);
  });
}
const PORCH = { setFanzone: ['fan', '#24324e', '#fff4d8', '#fff0b8', 0.05, 0.3], setBetShop: ['shop', '#2e0f08', '#ffe9c4', '#ffcf7a', 0.06, 0.2], setPark: ['park', '#1b0850', '#ffe4f6', '#ff7ae8', 0.22, 0.16], setAttic: ['attic', '#26100a', '#fff0c8', '#ffd98a', 0, 0.26], setYard: ['yard', '#10143c', '#e6ecff', '#ffb08a', 0.1, 0.2], setRoom10: ['room', '#1c2a34', '#fff6df', '#ffd0a0', 0.05, 0.22], setPost10: ['post', '#2a3a5a', '#fffbe8', '#fff2b8', 0.04, 0.28], setDump: ['dump', '#3a1030', '#ffe6bc', '#ffb35a', 0, 0.26] };
function lightSet(name, fn) { const [key, dark, light, rim, refl, cast] = PORCH[name]; return (o = {}) => { Object.assign(AMB, { dark, light, refl, cast }); if (o.wales) Object.assign(AMB, { dark: '#18242e', light: '#eaf4ff', cast: 0.14 }); fn(o); RIM.c = o.wales ? '#d6ecff' : rim; RIM.a = 0.85; CURSET = o.wales ? 'wales' : key;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const H = { fan: ['255,236,190', 0.22], shop: ['255,190,110', 0.18], park: ['255,90,220', 0.24], attic: ['255,214,130', 0.26], yard: ['255,150,130', 0.16], room: ['255,232,190', 0.16], post: ['255,246,210', 0.24], dump: ['255,170,80', 0.30], wales: ['200,220,235', 0.12] }[CURSET]; ctx.fillStyle = lin(0, 700, 0, FLOOR + 60, [[0, `rgba(${H[0]},0)`], [1, `rgba(${H[0]},${H[1]})`]]); ctx.fillRect(-900, 700, 2900, FLOOR - 640); ctx.restore();
  if (['fan', 'attic', 'room', 'post', 'dump'].includes(CURSET)) for (let i = 0; i < 3; i++) beam(-160 + i * 190, -260, -0.42 - i * 0.05 + Math.sin(TT * 0.3 + i) * 0.03, 2300, 150, `rgba(${H[0]},1)`, 0.075);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.16; ctx.scale(5, 5); ctx.fillStyle = ctx.createPattern(grainTile(), 'repeat'); ctx.fillRect(-180, -120, 580, 660); ctx.restore();
  bokeh(CURSET, 20, { park: ['#ff7ae8', '#7ae8ff', '#ffe07a'], shop: ['#ffcf7a', '#ff9a4a'], yard: ['#ffb08a', '#9fb8ff'], wales: ['#dff0ff'] }[CURSET] || ['#fff3c8', '#ffe0a0']); }; }
// big out-of-focus shapes close to the lens, only in the lower corners and the edges (cached, they just drift)
const FGC = {};
function foreground() {
  const k = CURSET; if (!k || CAMZ > 2.0) return; if (!FGC[k]) { const c = FGC[k] = document.createElement('canvas'); c.width = 540; c.height = 960; const g = c.getContext('2d'), pv = ctx; ctx = g; g.filter = 'blur(13px)'; const B = (x, y, rx, ry, col, r = 0) => ell(x, y, rx, ry, col, r);
    if (k === 'studio') { for (const [x, y] of [[10, 905], [86, 940], [452, 935], [532, 900]]) { circ(x, y, 46, '#0c0430'); fillRR(x - 62, y + 26, 124, 120, 40, '#0c0430'); } line(60, 930, 26, 820, 22, '#0c0430'); line(496, 930, 520, 826, 22, '#0c0430'); }
    else if (k === 'fan') { circ(8, 900, 62, '#5a3626'); circ(536, 908, 66, '#2a1a14'); fillRR(-60, 940, 130, 80, 30, '#e9ebf2'); fillRR(470, 948, 130, 80, 30, '#e9ebf2'); }
    else if (k === 'park') { B(0, 930, 120, 60, '#1a0a4a'); B(540, 940, 130, 60, '#1a0a4a'); for (let i = 0; i < 6; i++) { circ(20 + i * 100, 24 + Math.sin(i) * 14, 13, ['#ffe07a', '#ff7ae8', '#7ae8ff'][i % 3]); } }
    else if (k === 'attic') { fillRR(-60, 830, 190, 190, 10, '#5a3416'); fillRR(440, 870, 180, 160, 10, '#4a2a12'); }
    else if (k === 'dump' || k === 'wales') { circ(6, 940, 84, '#14121e'); circ(120, 972, 56, '#221c2c'); circ(530, 944, 88, '#14121e'); circ(424, 976, 54, '#2a2030'); }
    else if (k === 'post') { for (const [x, y, c2] of [[14, 900, '#e8354f'], [66, 940, '#ffd23f'], [500, 930, '#ff8ab0'], [536, 884, '#ffffff'], [110, 962, '#3f9a4a'], [446, 962, '#3f9a4a']]) circ(x, y, 40, c2); }
    else if (k === 'room') { for (let i = 0; i < 5; i++) B(-14 + i * 12, 935 - i * 8, 22, 90, i % 2 ? '#1f6a3a' : '#2f8a4a', -0.5 + i * 0.28); B(540, 950, 110, 46, '#5a3416'); }
    else if (k === 'shop') { B(0, 950, 120, 50, '#2e1408'); B(540, 950, 120, 50, '#2e1408'); circ(500, 60, 26, '#ffdf8a'); }
    else if (k === 'yard') { B(0, 930, 110, 80, '#152a2a'); B(540, 945, 120, 60, '#152a2a'); }
    g.filter = 'none'; ctx = pv; }
  ctx.save(); ctx.globalAlpha = 0.94; const z = 1.04 + (CAMZ - 1) * 0.25, dx = Math.sin(TT * 0.7) * 16 - (CAMX - 540) * 0.25, dy = Math.cos(TT * 0.55) * 8; ctx.translate(W / 2 + dx, H + dy); ctx.scale(z, z); ctx.drawImage(FGC[k], -W / 2, -H, W, H); ctx.restore();
}
// ---------------------------------------------------------------- the last pass: bloom + a soft light wrap
function bloom(out, M) { const [S, g] = hlay('bloom', 270, 480); g.filter = 'brightness(0.8) contrast(3) saturate(1.5)'; g.drawImage(M, 0, 0, 270, 480); const [S2, g2] = hlay('bloom2', 270, 480); g2.filter = 'blur(7px)'; g2.drawImage(S, 0, 0, 270, 480, 0, 0, 270, 480); out.save(); out.setTransform(1, 0, 0, 1, 0, 0); out.globalCompositeOperation = 'screen'; out.globalAlpha = 0.26; out.imageSmoothingEnabled = true; out.drawImage(S2, 0, 0, 270, 480, 0, 0, PW, PH); out.restore(); }
function mirrorY(y, a, fn) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, 2 * y); ctx.scale(1, -1); fn(); ctx.restore(); }
function setShowroom(o = {}) {
  RIM.c = '#9fc4ff'; RIM.a = 0.9; Object.assign(AMB, { dark: '#0a0c2a', light: '#f2f6ff', refl: 0.22, cast: 0.12 }); CURSET = 'show';
  withBlur((o.blur ?? 0) * 0.5, () => { ctx.fillStyle = lin(0, -200, 0, 1330, [[0, '#070918'], [0.6, '#141b3e'], [1, '#2a3a78']]); ctx.fillRect(-900, -600, 2900, 2000);
    for (let i = 0; i < 9; i++) { const x = -300 + i * 210; fillRR(x, 330, 176, 900, 12, 'rgba(120,150,255,0.07)'); fillRR(x + 82, 360, 12, 840, 6, i % 2 ? '#6fa0ff' : '#c9dcff'); glow(x + 88, 780, 210, '#6fa0ff', 0.2); }
    for (let i = 0; i < 5; i++) { const x = 60 + i * 240; fillRR(x - 62, 34, 124, 30, 10, '#eef3ff'); glow(x, 50, 190, '#cfe0ff', 0.7); beam(x, 64, Math.sin(TT * 0.6 + i) * 0.1, 1500, 210, '#a9c4ff', 0.12); }
    neonSign(540, 250, 'SUPERCARS', '#ffc21a'); ctx.fillStyle = lin(0, 1240, 0, 2100, [[0, '#3a4c94'], [0.3, '#1a2250'], [1, '#080a1c']]); ctx.fillRect(-900, 1240, 2900, 1500); ctx.save(); ctx.globalAlpha = 0.3; for (let i = 0; i < 9; i++) { ctx.fillStyle = lin(0, 1240, 0, 1700, [[0, '#8fb4ff'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-222 + i * 210, 1240, 20, 460); } ctx.restore();
    ell(540, 1372, 640, 142, '#070a1c'); ell(540, 1352, 640, 140, '#25326c'); ctx.beginPath(); ctx.ellipse(540, 1352, 632, 136, 0, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = '#9fd0ff'; ctx.stroke(); ctx.fillStyle = rad(540, 1330, 20, 600, [[0, '#5f7ad0'], [1, '#1c2658']]); ctx.beginPath(); ctx.ellipse(540, 1346, 604, 124, 0, 0, TAU); ctx.fill(); bokeh('show', 24, ['#9fd0ff', '#ffffff', '#ffd98a']); });
}
function fact(str, t0, x, y, o = {}) { if (TT < t0) return; sticker(str, x, y, t0, { size: o.size ?? 60, bg: o.bg ?? PAL.blue, fg: o.fg, rot: o.rot ?? -0.045 }); }
for (const [n, r] of [['yearHUD', 9], ['konto', 10]]) { const f = n === 'yearHUD' ? yearHUD : konto, B = n === 'yearHUD' ? [30, 140, 330, 350] : [540, 150, 1060, 350], g = (...a) => relief(...B, () => f(...a), { r, k: 0.55, rim: 0, drop: 0 }); if (n === 'yearHUD') yearHUD = g; else konto = g; }
const setDarkFlat = setDark; setDark = function (a, b, o = {}) { Object.assign(AMB, { dark: '#1a0a08', light: '#fff4dc', refl: 0.14, cast: 0 }); RIM.c = '#ffe2a0'; RIM.a = 0.7; setDarkFlat(a, b, o); if (o.cone) { beam(540, -120, 0, 1750, 330, '#fff0c8', 0.16); const Q = RNG('drk'); for (let i = 0; i < 46; i++) { const x = 300 + Q.f() * 480 + Math.sin(TT * 0.8 + i) * 16, y = (Q.f() * 1700 + TT * (14 + Q.f() * 26)) % 1700; circ(x, y, 1.5 + Q.f() * 3.5, `rgba(255,244,210,${0.2 + 0.5 * Q.f()})`); } } };
