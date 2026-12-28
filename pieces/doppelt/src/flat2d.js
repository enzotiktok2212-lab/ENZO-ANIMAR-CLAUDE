// =====================================================================
//  flat2d.js — the ORIGINAL look of the series (flat 2D toon: zwei / tokenrennen / zehn), improved.
//  Loaded after hq.js / hq25.js, so these declarations win: heads, faces, torsos, legs and arms are the original flat drawings
//  (Jonas: spiky orange hair, round glasses, blazer; Kevin: simple face, black beanie, hoodie).
//  Improved without changing the look: hq25's spring skeleton moves the flat body (follow-through, weight, talk gestures, head turns),
//  mitten hands can point / thumb-up / open, arms crossing the body get an edge and a soft shadow, sets blur behind close-ups.
// =====================================================================
Object.assign(LOOKS, {
  mia: { skin: '#f1c19a', skinD: '#d9a07a', top: '#ff4fa3', topD: '#c92d7d', topL: '#ff8fc0', pants: '#2b2240', pantsD: '#1d1730', skirt: '#2b2240',
    shoe: '#ff4fa3', shoeD: '#c92d7d', sole: '#ffffff', hair: '#3a2216', hairD: '#2a170f', girl: 1, lip: '#d6336c' },
  lea: { skin: '#c98b62', skinD: '#a96f4a', top: '#ffd23f', topD: '#c9a20f', topL: '#ffe58a', pants: '#1b1b24', pantsD: '#111', skirt: '#1b1b24',
    shoe: '#ffd23f', shoeD: '#c9a20f', sole: '#ffffff', hair: '#1b1210', hairD: '#0e0907', girl: 1, lip: '#b8325a' },
  zoe: { skin: '#f6d2b5', skinD: '#e2b394', top: '#f4f4fb', topD: '#d8dbe6', topL: '#ffffff', pants: '#3a6ea5', pantsD: '#28507c', skirt: '#3a6ea5',
    shoe: '#f4f4fb', shoeD: '#d8dbe6', sole: '#c0c4d4', hair: '#e8c46a', hairD: '#c9a24a', girl: 1, lip: '#e05a7a' },
  kevin: { skin: '#f3c9a5', skinD: '#dda482', top: '#2f6df6', topD: '#1d48b8', topL: '#5b8dff', pants: '#1f2537', pantsD: '#151a28',
    shoe: '#ffffff', shoeD: '#cfd3e2', sole: '#e9e9f2', hair: '#2a1c16', beanie: '#1d1d27', beanieD: '#2e2e3c' },
  jonas: { skin: '#f6cfaa', skinD: '#e2aa86', top: '#e2453c', topD: '#b22f2b', topL: '#ff7466', pants: '#2a2f45', pantsD: '#1c2033',
    shoe: '#f4f4f4', shoeD: '#cfd3e2', sole: '#8a8fa6', hair: '#b8763c', hairD: '#8d5426' },
  mech: { skin: '#c98b62', skinD: '#a96f4a', top: '#3a6ea5', topD: '#28507c', topL: '#5f92c8', pants: '#3a6ea5', pantsD: '#28507c',
    shoe: '#2b2b2b', shoeD: '#111', sole: '#555', hair: '#2a1c16', cap: '#f08a24', capD: '#c96b10', capB: '#c96b10' },
  dani: { skin: '#e2a77c', skinD: '#c78358', top: '#2f6df6', topD: '#1d48b8', topL: '#5b8dff', pants: '#232a45', pantsD: '#171c30',
    shoe: '#ffffff', shoeD: '#cfd3e2', sole: '#ef3b3b', hair: '#2a1c16', cap: '#f6f6fa', capD: '#d4d6e3', capB: '#ef3b3b' },
  leo: { skin: '#f6caa6', skinD: '#e2a585', top: '#e8483c', topD: '#b6302b', topL: '#ff7466', pants: '#4a5368', pantsD: '#363d50',
    shoe: '#7a4a2a', shoeD: '#5a331b', sole: '#f1e7d6', hair: '#8a4b22', hairD: '#663414', collar: '#ffffff' },
  jonasPJ: { skin: '#f6cfaa', skinD: '#e2aa86', top: '#7aa8ff', topD: '#5a86e0', topL: '#a6c4ff', pants: '#7aa8ff', pantsD: '#5a86e0',
    shoe: '#f4f4f4', shoeD: '#cfd3e2', sole: '#8a8fa6', hair: '#b8763c', hairD: '#8d5426' },
  lucia: { skin: '#c98b62', skinD: '#a96f4a', top: '#f6f6f2', topD: '#d8d8d2', topL: '#ffffff', pants: '#3f6aa8', pantsD: '#2d4f80', skirt: '#3f6aa8',
    shoe: '#1b1b24', shoeD: '#111', sole: '#f2f2f2', hair: '#1b1210', hairD: '#0e0907', girl: 1, lip: '#b8325a' },
  jason: { skin: '#e8b48c', skinD: '#c9926a', top: '#6b7a52', topD: '#4f5c3b', topL: '#8a9a6a', pants: '#3a3f52', pantsD: '#262a38',
    shoe: '#5a3a24', shoeD: '#3a2414', sole: '#d9c9a8', hair: '#3a2618', hairD: '#24170e' },
  bote: { skin: '#b5744d', skinD: '#975a37', top: '#26a24c', topD: '#18793a', topL: '#4cc56d', pants: '#2b313f', pantsD: '#1d222c',
    shoe: '#222', shoeD: '#111', sole: '#666', hair: '#1d1410', cap: '#26a24c', capD: '#18793a', capB: '#147033' },
});
Object.assign(EMOS, {
  neutral: { eye: 1, brow: 0, browA: 0, smile: 0.15, open: 0, wide: 1 },
  happy: { eye: 0.95, brow: 0.25, browA: -0.05, smile: 0.85, open: 0.15, wide: 1.15 },
  grin: { eye: 0.9, brow: 0.15, browA: 0.05, smile: 1, open: 0.35, wide: 1.35, teeth: 1 },
  laugh: { eye: 0.0, brow: 0.35, browA: -0.1, smile: 1, open: 0.75, wide: 1.3, squint: 1 },
  smug: { eye: 0.62, brow: 0.1, browA: 0.2, smile: 0.7, open: 0, wide: 1.1, asym: 1 },
  angry: { eye: 1.05, brow: -0.2, browA: 0.55, smile: -0.55, open: 0.25, wide: 1.1 },
  shock: { eye: 1.35, brow: 0.9, browA: -0.1, smile: -0.2, open: 0.85, wide: 0.75, round: 1 },
  sad: { eye: 0.8, brow: 0.15, browA: -0.55, smile: -0.7, open: 0, wide: 0.9 },
  calm: { eye: 0.72, brow: 0.05, browA: 0, smile: 0.4, open: 0, wide: 1 },
  confused: { eye: 1.05, brow: 0.3, browA: 0.3, smile: -0.15, open: 0.2, wide: 0.7, asym: -1, round: 0.6 },
  serious: { eye: 0.82, brow: -0.1, browA: 0.28, smile: -0.12, open: 0, wide: 0.95 },
  scared: { eye: 1.25, brow: 0.6, browA: -0.45, smile: -0.5, open: 0.4, wide: 1.2 },
  sleepy: { eye: 0.06, brow: -0.05, browA: -0.1, smile: -0.05, open: 0.12, wide: 0.9 },
  love: { eye: 0.9, brow: 0.4, browA: -0.2, smile: 0.9, open: 0.1, wide: 1 },
});
Object.assign(LOOKS.kevin, { top: '#e9a41c', topD: '#b87708', topL: '#ffd36e', pants: '#23283a', pantsD: '#171b28' });                  // this piece: mustard hoodie
Object.assign(LOOKS.jonas, { top: '#0f8f74', topD: '#0a6552', topL: '#3fc7a8', blazer: 1, pants: '#2b2f40', pantsD: '#1c1f2c', glasses: null, beanie: null });   // emerald blazer, red tie
Object.assign(LOOKS.wales, { skin: '#eec3a3', skinD: '#d3a180', hair: '#6b6b74', hairD: '#4a4a52', top: '#2f6fb8', topD: '#1d4878', topL: '#74aee6', blazer: 0, pants: '#3a4a3a', pantsD: '#243024', shoe: '#2f6a3a', shoeD: '#1d4726', sole: '#143019', beanie: null, beard: null, glasses: null });
Object.assign(EMOS, { sly: { eye: 0.7, brow: 0.05, browA: 0.3, smile: 0.8, open: 0, wide: 1.1, asym: 1 }, focus: { eye: 0.9, brow: -0.1, browA: 0.28, smile: 0.1, open: 0, wide: 0.95 }, proud: { eye: 0.85, brow: 0.2, browA: -0.05, smile: 0.95, open: 0.05, wide: 1.2 }, realize: { eye: 1.3, brow: 0.8, browA: -0.3, smile: -0.4, open: 0.2, wide: 0.7 } });
function leg(L, side, [a1, a2], lift = 0, hy = -330) {
  const hx = side * 40, l1 = 168, l2 = 160;
  const d1 = [side * Math.sin(a1), Math.cos(a1)], kx = hx + d1[0] * l1, ky = hy + d1[1] * l1 * (1 - 0.5 * lift);
  const d2 = [side * Math.sin(a1 - a2), Math.cos(a1 - a2)], fx = kx + d2[0] * l2 - side * lift * 12, fy = ky + d2[1] * l2 * (1 - 0.8 * lift);
  line(hx, hy, kx, ky, 64, L.pants); line(kx, ky, fx, fy, 58, L.pants);
  line(hx + side * 14, hy + 20, kx + side * 12, ky, 14, L.pantsD);
  // shoe
  ctx.save(); ctx.translate(fx, fy); ctx.scale(side, 1 - 0.4 * lift);
  fillRR(-34, -16, 86, 38, 18, L.shoe); fillRR(-34, 10, 88, 14, 7, L.sole); fillRR(-20, -14, 26, 22, 8, L.shoeD); line(14, -12, 22, -4, 4, L.shoeD); line(24, -8, 32, 0, 4, L.shoeD);
  ctx.restore();
}

function arm(L, side, [a1, a2], prop, id, ex, shape, front, shrug = 0) {
  const sx = side * 96, sy = -205 - shrug * 16, l1 = 138, l2 = 128, d1 = [side * Math.sin(a1), Math.cos(a1)], ex0 = sx + d1[0] * l1, ey0 = sy + d1[1] * l1;
  const tot = a1 + a2, d2 = [side * Math.sin(tot), Math.cos(tot)], hx = ex0 + d2[0] * l2, hy = ey0 + d2[1] * l2, wx = hx - d2[0] * 18, wy = hy - d2[1] * 18;
  if (front) { ctx.save(); ctx.globalAlpha *= 0.2; line(sx + 10, sy + 14, ex0 + 10, ey0 + 14, 54, '#140818'); line(ex0 + 10, ey0 + 14, wx + 10, wy + 14, 50, '#140818'); ctx.restore(); line(sx, sy, ex0, ey0, 60, L.topD); line(ex0, ey0, wx, wy, 54, L.topD); }
  line(sx, sy, ex0, ey0, 52, L.top); line(ex0, ey0, wx, wy, 46, L.top); line(sx + side * 6, sy + 10, ex0 + side * 6, ey0, 14, L.topD);
  circ(hx - d2[0] * 16, hy - d2[1] * 16, 25, L.blazer ? '#ffffff' : L.topD);
  // the mitten hand, with a finger or a thumb when the pose asks for it
  const n = [-d2[1], d2[0]];
  if (shape === 'point') { line(hx, hy, hx + d2[0] * 52, hy + d2[1] * 52, 19, L.skin); }
  if (shape === 'thumb') { line(hx, hy, hx, hy - 48, 20, L.skin); }
  if (shape === 'open') for (const k of [-1, 0, 1]) line(hx, hy, hx + d2[0] * (40 - Math.abs(k) * 5) + n[0] * k * 17, hy + d2[1] * (40 - Math.abs(k) * 5) + n[1] * k * 17, 15, L.skin);
  circ(hx, hy, 27, L.skin); circ(hx + side * 10, hy - 8, 11, L.skin); ell(hx - side * 5, hy + 6, 14, 10, L.skinD);
  if (prop) { ctx.save(); ctx.translate(hx, hy); prop(side, tot); ctx.restore(); }
}
function torso(L, id, ex) {
  // body from hips (y=0) to shoulders (y=-215)
  const P = [[-92, -6], [-100, -150], [-96, -205], [-60, -228], [60, -228], [96, -205], [100, -150], [92, -6]];
  ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]);
  for (let i = 1; i < P.length; i++) ctx.lineTo(P[i][0], P[i][1]);
  ctx.quadraticCurveTo(0, 14, -92, -6); ctx.fillStyle = L.top; ctx.fill();
  // shading on the right, waistband
  ctx.save(); ctx.clip(); ctx.fillStyle = L.topD; ctx.fillRect(55, -240, 60, 260); ctx.fillRect(-110, -26, 230, 30); ctx.restore();
  if (!L.blazer && (id === 'dani' || id === 'kevin' || (id === 'jonas' || id === 'jonasPJ') || id === 'wales')) {   // hoodie: hood collar, strings, pocket
    ell(0, -222, 80, 26, L.topD); ell(0, -226, 52, 16, L.skinD);
    line(-24, -210, -28, -140, 7, '#f2f2f2'); line(24, -210, 28, -140, 7, '#f2f2f2'); circ(-28, -136, 7, '#f2f2f2'); circ(28, -136, 7, '#f2f2f2');
    fillRR(-62, -96, 124, 58, 20, L.topD); line(-88, -150, -84, -40, 7, L.topL ?? L.top);
  } else if (id === 'seller' || L.blazer) { // suit: white shirt, red tie, lapels, buttons
    poly([[-46, -230], [0, -140], [46, -230]], '#ffffff'); fillRR(-13, -226, 26, 20, 7, '#a3161f');
    poly([[-12, -208], [12, -208], [18, -128], [0, -104], [-18, -128]], '#c8202c');
    poly([[-48, -232], [-6, -140], [-64, -186]], L.topD); poly([[48, -232], [6, -140], [64, -186]], L.topD);
    line(-90, -150, -84, -40, 7, L.topL ?? L.top); circ(0, -84, 7, '#0e1428'); circ(0, -52, 7, '#0e1428'); fillRR(40, -170, 34, 8, 3, '#ffffff');
  } else if (id === 'leo') { // sweater with a shirt collar
    poly([[-40, -226], [0, -196], [40, -226], [30, -236], [0, -214], [-30, -236]], L.collar);
    for (let i = 0; i < 4; i++) line(-80, -170 + i * 40, 80, -170 + i * 40, 5, 'rgba(0,0,0,0.08)');
    if (ex.freckleBadge) circ(55, -150, 10, '#ffd23f');
  } else if (L.girl) {   // fitted top with a neckline, a necklace, a short skirt
    poly([[-40, -228], [0, -175], [40, -228]], L.skin); line(-34, -214, 34, -214, 0.01, L.skin);
    ctx.beginPath(); ctx.moveTo(-36, -224); ctx.quadraticCurveTo(0, -190, 36, -224); ctx.lineWidth = 4; ctx.strokeStyle = PAL.gold; ctx.stroke(); circ(0, -196, 7, PAL.gold);
    poly([[-98, -30], [98, -30], [128, 70], [-128, 70]], L.skirt); line(-98, -28, 98, -28, 10, shade(L.skirt, 0.2));
  } else {               // courier jacket: zip, chest logo
    line(0, -222, 0, -10, 6, L.topD); fillRR(-78, -175, 56, 34, 8, '#ffd23f'); tText('LIEFER', -50, -158, 13, { color: '#18793a', shadow: false });
    poly([[-60, -228], [0, -200], [60, -228], [50, -236], [-50, -236]], L.topD);
  }
  if (ex.chain) {   // gold chain with a € pendant, swings a little
    const sw = Math.sin(TT * 3) * 4;
    ctx.beginPath(); ctx.moveTo(-58, -222); ctx.quadraticCurveTo(0 + sw, -110, 58, -222); ctx.lineWidth = 11; ctx.strokeStyle = PAL.gold; ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = '#fff3a0'; ctx.stroke();
    circ(sw, -150, 30, PAL.gold); circ(sw, -150, 22, '#ffd75a'); tText('€', sw, -149, 30, { color: PAL.goldD, shadow: false });
    sparkle(sw + 18, -168, 12 * (0.5 + 0.5 * Math.sin(TT * 7)), '#fff');
  }
}
function head(L, id, E, T, ex) {
  const R = 118, turn = T.turn ?? 0, tx = turn * 26;
  // neck
  fillRR(-28, 0, 56, 50, 12, L.skinD);
  ctx.translate(0, -60);
  // ears
  ell(-R * 0.93 + tx * 0.4, 8, 20, 30, L.skin); ell(R * 0.93 + tx * 0.4, 8, 20, 30, L.skin);
  ell(-R * 0.93 + tx * 0.4, 8, 10, 18, L.skinD); ell(R * 0.93 + tx * 0.4, 8, 10, 18, L.skinD);
  // back hair / cap brim behind
  if (id === 'lucia') { circ(0, -R * 1.05, R * 0.42, L.hairD); circ(0, -R * 1.08, R * 0.34, L.hair); }
  if (id === 'leo') { const R2 = RNG('curl'); for (let i = 0; i < 16; i++) { const a = Math.PI + (i / 15) * Math.PI; circ(Math.cos(a) * R * 0.98, Math.sin(a) * R * 0.95 + 4, 34 + R2.f() * 10, L.hairD); } }
  if (id === 'dani') { fillRR(-54, -196, 108, 64, 20, L.capB); }
  if ((id === 'jonas' || id === 'jonasPJ')) { for (let i = 0; i < 9; i++) { const a = Math.PI * 1.08 + (i / 8) * Math.PI * 0.84; poly([[Math.cos(a - 0.17) * R * 0.92, Math.sin(a - 0.17) * R * 0.92 - 10], [Math.cos(a) * R * 1.32, Math.sin(a) * R * 1.32 - 10], [Math.cos(a + 0.17) * R * 0.92, Math.sin(a + 0.17) * R * 0.92 - 10]], L.hairD); } }
  if (L.girl) { fillRR(-R * 1.08, -R * 0.95, R * 2.16, R * 2.15, R * 0.95, L.hairD); fillRR(-R * 1.0, -R * 0.9, R * 2.0, R * 2.05, R * 0.9, L.hair); }
  ell(0, 0, R * 0.95, R, ex.pale ? mixHex(L.skin, '#e4e6dc', Math.min(1, +ex.pale)) : L.skin);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, R * 0.95, R, 0, 0, TAU); ctx.clip();
  ell(R * 0.95, 20, R * 0.45, R * 1.1, 'rgba(160,80,50,0.16)');
  if (ex.pale) { ctx.fillStyle = `rgba(150,200,255,${0.3 * Math.min(1, +ex.pale)})`; ctx.fillRect(-R, -R, R * 2, R * 2); }
  if (ex.red) { ctx.fillStyle = `rgba(255,50,30,${0.34 * Math.min(1, +ex.red)})`; ctx.fillRect(-R, -R, R * 2, R * 2); }
  if (id === 'wales') { ctx.globalAlpha = 0.45; ell(tx, 78, R * 0.8, R * 0.46, '#77777f'); ctx.globalAlpha = 1; }
  ctx.restore();
  if (id === 'lucia') for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * R * 0.95 + tx * 0.4, 52, 24, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = PAL.gold; ctx.stroke(); }
  if (id === 'jason') { ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, R * 0.95, R, 0, 0, TAU); ctx.clip(); ctx.globalAlpha = 0.35; ell(tx, 70, R * 0.75, R * 0.45, L.hairD); ctx.restore(); }
  // hair / caps
  if (id === 'dani') {
    ell(-R * 0.86, -R * 0.2, 18, 34, L.hair); ell(R * 0.86, -R * 0.2, 18, 34, L.hair);
    ctx.beginPath(); ctx.ellipse(0, -84, R * 1.02, R * 0.66, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = L.cap; ctx.fill();
    ctx.save(); ctx.clip(); ell(R * 0.7, -110, R * 0.5, R * 0.6, L.capD); ctx.restore();
    fillRR(-R * 1.02, -96, R * 2.04, 22, 10, L.capD);
    fillRR(-24, -132, 48, 18, 8, '#2a1c16'); circ(0, -84 - R * 0.66 + 6, 9, L.capB);
  } else if (id === 'kevin') {   // black beanie pulled down to the brows
    ctx.beginPath(); ctx.ellipse(0, -76, R * 1.04, R * 0.82, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = L.beanie; ctx.fill();
    ctx.save(); ctx.clip(); for (let i = -6; i <= 6; i++) line(i * 18, -190, i * 16, -70, 5, L.beanieD); ell(R * 0.55, -140, R * 0.35, R * 0.5, 'rgba(255,255,255,0.06)'); ctx.restore();
    fillRR(-R * 1.05, -100, R * 2.1, 34, 14, L.beanieD); for (let i = -8; i <= 8; i++) line(i * 14, -96, i * 14, -70, 4, L.beanie);
    ell(-R * 0.9, -40, 12, 22, L.hair); ell(R * 0.9, -40, 12, 22, L.hair);
  } else if ((id === 'jonas' || id === 'jonasPJ')) {   // light-brown spiky hair
    ctx.beginPath(); ctx.ellipse(0, -62, R * 0.98, R * 0.62, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = L.hair; ctx.fill();
    for (let i = 0; i < 8; i++) { const x = -R * 0.85 + i * R * 0.245, h = 50 + (i % 3) * 18 + Math.sin(TT * 2 + i) * 2; poly([[x - 26, -100], [x + 6 + (i % 2 ? 8 : -6), -100 - h - 40], [x + 30, -100]], L.hair); }
    poly([[-R * 0.8, -70], [-R * 0.45, -110], [-R * 0.1, -72], [R * 0.25, -112], [R * 0.55, -74], [R * 0.85, -100], [R * 0.95, -60], [-R * 0.95, -60]], L.hair);
  } else if (L.girl) {
    ctx.beginPath(); ctx.ellipse(0, -60, R * 1.0, R * 0.66, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = L.hair; ctx.fill();
    poly([[-R * 0.95, -60], [-R * 0.2, -112], [R * 0.4, -70], [R * 0.95, -60], [R * 0.95, -20], [R * 0.5, -66], [-R * 0.3, -80], [-R * 0.96, -10]], L.hair);
    ell(-R * 0.95, 30, 22, 90, L.hair); ell(R * 0.95, 30, 22, 90, L.hair);
  } else if (id === 'leo') {
    const R2 = RNG('curlF');
    for (let i = 0; i < 13; i++) { const a = Math.PI * 1.05 + (i / 12) * Math.PI * 0.9; circ(Math.cos(a) * R * 0.86, Math.sin(a) * R * 0.86 - 6, 30 + R2.f() * 8, L.hair); }
    circ(-30, -R * 0.62, 34, L.hair); circ(28, -R * 0.66, 30, L.hair);
    for (const [fx, fy] of [[-50, 40], [-38, 50], [-60, 52], [50, 40], [38, 50], [60, 52]]) circ(fx + tx, fy, 4, 'rgba(170,90,50,0.55)');
  } else if (id === 'seller' || id === 'wales') {   // slicked-back dark hair with a side part
    ctx.beginPath(); ctx.ellipse(0, -70, R * 1.0, R * 0.74, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = L.hair; ctx.fill();
    for (const sd of [-1, 1]) fillRR(sd * R * 0.93 - 14, -78, 28, 70, 12, L.hair);
    line(-R * 0.35, -R * 0.68, -R * 0.2, -R * 1.2, 6, L.hairD); for (let i = 0; i < 4; i++) line(-R * 0.1 + i * 26, -R * 0.75, i * 30 + 20, -R * 1.15, 4, 'rgba(255,255,255,0.12)');
  } else {
    ctx.beginPath(); ctx.ellipse(0, -82, R * 1.02, R * 0.66, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = L.cap; ctx.fill();
    fillRR(-R * 0.3 + tx, -98, R * 1.35, 28, 14, L.capB);
    fillRR(-16, -150, 32, 22, 8, '#ffd23f');
  }
  face(L, id, E, T, ex, R, tx);
}
function face(L, id, E, T, ex, R, tx) {
  const talk = speaking(id) ? venv() : 0;
  const look = T.look ? (Array.isArray(T.look[0]) ? [track(T.look.map(([t, v]) => [t, v[0]])), track(T.look.map(([t, v]) => [t, v[1]]))] : T.look) : [0, 0];
  // blink: 3 frames every ~3.3 s, phase per character
  const per = 3.3 + (hash(id) % 7) * 0.13, bl = ((TT + (hash(id) % 50) / 17) % per) < 0.1 ? 0.05 : 1;
  const eyeY = -6, ex0 = 40, eo = E.eye * bl;
  // brows
  for (const sd of [-1, 1]) {
    const a = E.browA * sd * -1 + (E.asym ? sd * E.asym * 0.12 : 0), by = eyeY - 50 - E.brow * 26 - (E.asym && sd > 0 ? E.asym * 10 : 0);
    ctx.save(); ctx.translate(sd * ex0 + tx, by); ctx.rotate(a);
    fillRR(-24, -7, 48, 14, 7, id === 'wales' || id === 'leo' || (id === 'jonas' || id === 'jonasPJ') ? L.hairD : '#2a1c16'); ctx.restore();
  }
  // eyes
  for (const sd of [-1, 1]) {
    const x = sd * ex0 + tx, y = eyeY;
    if (E.squint && E.squint > 0.5) { ctx.beginPath(); ctx.arc(x, y + 8, 16, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 8; ctx.strokeStyle = '#1b1530'; ctx.lineCap = 'round'; ctx.stroke(); continue; }
    const ry = 24 * Math.max(0.06, eo), rx = 19 * (E.eye > 1.2 ? 1.12 : 1);
    ell(x, y, rx, ry, '#ffffff');
    if (eo > 0.15) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.clip();
      const pr = E.eye > 1.2 ? 8 : 11;
      circ(x + look[0] * 8 + tx * 0.15, y + look[1] * 8 + 2, pr, '#1b1530'); circ(x + look[0] * 8 - 4, y + look[1] * 8 - 4, 4, '#fff');
      if (E.eye < 0.8) { ctx.fillStyle = L.skin; ctx.fillRect(x - rx, y - ry - 2, rx * 2, ry * (1 - E.eye) * 1.4); }
      ctx.restore();
    } else line(x - 16, y, x + 16, y, 6, '#1b1530');
  }
  if (L.girl) for (const sd of [-1, 1]) { const x = sd * ex0 + tx; for (let k = -1; k <= 1; k++) line(x + k * 10 + sd * 6, eyeY - 22 * eo, x + k * 14 + sd * 12, eyeY - 34 * eo, 4, '#1b1530'); }
  // nose
  ell(tx * 1.2, 24, 12, 9, L.skinD);
  // mouth: open amount = emotion + voice
  const open = clamp(E.open + talk * 0.75 * (0.8 + 0.4 * Math.sin(TT * 31)), 0, 1.1), smile = E.smile, wd = 34 * (E.wide ?? 1) * (1 - open * 0.15);
  const my = 62, mx = tx * 1.1 + (E.asym ? E.asym * 6 : 0);
  if (open < 0.08) {
    ctx.beginPath(); ctx.moveTo(mx - wd, my - smile * 6 + (E.asym || 0) * -6); ctx.quadraticCurveTo(mx, my + smile * 24, mx + wd, my - smile * 6 - (E.asym || 0) * 8);
    ctx.lineWidth = 8; ctx.strokeStyle = L.lip || '#7a2a2a'; ctx.lineCap = 'round'; ctx.stroke();
  } else {
    const h = 10 + open * 40, rnd = E.round ?? 0;
    ctx.beginPath();
    if (rnd > 0.5) ctx.ellipse(mx, my + 6, wd * 0.6, h * 0.62, 0, 0, TAU);
    else { ctx.moveTo(mx - wd, my - smile * 4); ctx.quadraticCurveTo(mx, my - smile * 6 + 2, mx + wd, my - smile * 4); ctx.quadraticCurveTo(mx, my + h + smile * 10, mx - wd, my - smile * 4); }
    ctx.fillStyle = '#5a1420'; ctx.fill();
    ctx.save(); ctx.clip();
    if (E.teeth || smile > 0.5) { ctx.fillStyle = '#fff'; ctx.fillRect(mx - wd, my - 14, wd * 2, 14); }
    ell(mx, my + h * 0.75, wd * 0.5, h * 0.35, '#e0566a'); ctx.restore();
  }
  // cheeks, sweat, tears
  if (smile > 0.6 || ex.blush) { ell(-66 + tx, 44, 18, 10, 'rgba(255,90,110,0.35)'); ell(66 + tx, 44, 18, 10, 'rgba(255,90,110,0.35)'); }
  if (ex.sweat) { const k = (TT * 0.8) % 1; ctx.save(); ctx.translate(R * 0.75, -40 + k * 60); poly([[0, -16], [10, 4], [0, 12], [-10, 4]], '#9fd8ff'); ctx.restore(); }
  if (ex.tear) { const k = (TT * 1.1) % 1; ell(-ex0 + tx - 6, eyeY + 26 + k * 70, 7, 11, '#8fd0ff'); fillRR(-ex0 + tx - 10, eyeY + 18, 8, 26 + k * 70, 4, 'rgba(143,208,255,0.6)'); }
  if (ex.glasses) {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * ex0 + tx, eyeY, 30, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = '#1b1530'; ctx.stroke(); ctx.fillStyle = 'rgba(200,240,255,0.18)'; ctx.fill(); }
    line(-10 + tx, eyeY, 10 + tx, eyeY, 6, '#1b1530');
  }
  if (ex.shades) {
    const k = ex.shades === true ? 1 : clamp(ex.shades);
    ctx.save(); ctx.translate(0, -40 * (1 - k)); ctx.globalAlpha = k;
    fillRR(-82 + tx, eyeY - 24, 72, 46, 16, '#0f0c1c'); fillRR(10 + tx, eyeY - 24, 72, 46, 16, '#0f0c1c'); line(-12 + tx, eyeY - 12, 12 + tx, eyeY - 12, 8, '#0f0c1c');
    line(-70 + tx, eyeY - 10, -46 + tx, eyeY - 18, 6, 'rgba(255,255,255,0.55)'); line(22 + tx, eyeY - 10, 46 + tx, eyeY - 18, 6, 'rgba(255,255,255,0.55)');
    ctx.restore();
  }
  if (ex.headset) {
    ctx.beginPath(); ctx.arc(0, -10, R * 1.1, Math.PI * 1.06, Math.PI * 1.94); ctx.lineWidth = 18; ctx.strokeStyle = '#1b1b24'; ctx.lineCap = 'round'; ctx.stroke();
    for (const sd of [-1, 1]) { fillRR(sd * R * 0.98 - 26, -30, 52, 90, 20, '#1b1b24'); fillRR(sd * R * 0.98 - 16, -18, 32, 66, 14, `hsl(${(TT * 60 + (sd > 0 ? 180 : 0)) % 360},90%,60%)`); }
    ctx.beginPath(); ctx.moveTo(-R * 0.98, 40); ctx.quadraticCurveTo(-R * 0.8, 90, -40, 84); ctx.lineWidth = 8; ctx.strokeStyle = '#1b1b24'; ctx.stroke(); circ(-36, 84, 12, '#1b1b24');
  }
  if (ex.helmet) {   // astronaut bubble helmet: glass dome, rim, reflections
    ctx.save(); ctx.globalAlpha = 0.22; circ(0, -6, R * 1.55, '#bfe6ff'); ctx.restore();
    ctx.beginPath(); ctx.arc(0, -6, R * 1.55, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(230,245,255,0.85)'; ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.arc(0, -6, R * 1.38, Math.PI * 1.08, Math.PI * 1.45); ctx.lineWidth = 16; ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
    ell(R * 0.62, -R * 0.9, 16, 26, 'rgba(255,255,255,0.7)', 0.5);
    fillRR(-R * 1.25, R * 1.18, R * 2.5, 46, 20, '#e9edf6'); fillRR(-R * 1.25, R * 1.18 + 30, R * 2.5, 16, 8, '#b9c0d2');
  }
  if (id === 'bote') { ctx.beginPath(); ctx.moveTo(-36 + tx, 46); ctx.quadraticCurveTo(tx, 30, 36 + tx, 46); ctx.quadraticCurveTo(tx, 56, -36 + tx, 46); ctx.fillStyle = '#1d1410'; ctx.fill(); }
}

// the character: same call as before (T.pose / emo / turn / walk / jump / sit / lie / holdL / holdR / extras)
function char(id, x, y, s, T = {}) {
  const ex = { ...(T.extras || {}) }, L = ex.look ? { ...LOOKS[id], ...ex.look } : LOOKS[id]; if (id === 'jonas') ex.glasses = ex.glasses ?? true;
  const K = skel(id, T), P = K.pose, E = blendKeys(T.emo || [[0, 'neutral']], EMOS, 0.18), ph = (hash(id) % 100) / 17, talk = talkSmooth(id);
  const breath = Math.sin(TT * 2.2 + ph) * 0.012, sway = Math.sin(TT * 0.9 + ph);
  let la = [K.la0 + sway * 0.03 + K.gl * talk * 0.2, K.la1 + Math.sin(TT * 1.3 + ph) * 0.05 - K.gl * talk * 0.5], ra = [K.ra0 - sway * 0.03 + K.gr * talk * 0.2, K.ra1 + Math.sin(TT * 1.2 + ph + 1) * 0.05 - K.gr * talk * 0.6];
  const wk = T.walk ? trackAt(T.walk, TT) : 0, wph = TT * 9, cr = K.crouch;
  la[0] -= Math.sin(wph) * 0.3 * wk; ra[0] += Math.sin(wph) * 0.3 * wk;
  const ll = [K.ll0 + Math.sin(wph) * 0.42 * wk + cr * 0.55, K.ll1 + Math.max(0, -Math.sin(wph)) * 0.5 * wk + cr * 1.1], rl = [K.rl0 - Math.sin(wph) * 0.42 * wk + cr * 0.55, K.rl1 + Math.max(0, Math.sin(wph)) * 0.5 * wk + cr * 1.1];
  const legH = ([a1, a2]) => 168 * Math.cos(a1) + 160 * Math.cos(a1 - a2), hipY = T.sit ? -230 : -Math.max(legH(ll), legH(rl)) - 2, jump = T.jump ? trackAt(T.jump, TT) : 0;
  ctx.save(); ctx.translate(x, y); if (!T.noShadow) shadowEll(0, 6, 150 * s * (1 - clamp(jump / 600) * 0.4), 28 * s, 0.32);
  ctx.translate(0, -jump * s); ctx.scale(s, s); if (T.lie != null) ctx.rotate(T.lie); if (T.flip) ctx.scale(-1, 1);
  ctx.translate(0, -Math.abs(Math.sin(wph)) * 14 * wk);
  if (!T.noLegs) { leg(L, -1, ll, 0, hipY); leg(L, 1, rl, 0, hipY); fillRR(-72, hipY - 26, 144, 52, 22, L.pants); }
  ctx.translate(0, hipY); ctx.rotate(K.lean + Math.sin(TT * 1.3 + ph) * 0.012); ctx.scale(1 + breath * 0.5, 1 + breath);
  const front = [];
  for (const [side, a] of [[-1, la], [1, ra]]) { const f = (a[0] > 1.6 && a[1] < -3) || (a[0] > 0.25 && a[1] < -1.0 && a[1] > -3 && !(a[0] > 0.68 && a[0] < 0.82 && a[1] < -2)); if (f) front.push([side, a]); else arm(L, side, a, side < 0 ? T.holdL : T.holdR, id, ex, side < 0 ? P.hl : P.hr, false, K.shrug); }
  torso(L, id, ex);
  ctx.save(); ctx.translate(0, -255 - K.shrug * 6); const nod = K.nod + talk * 0.05 * Math.sin(TT * 9.5); ctx.rotate(K.tilt + Math.sin(TT * 1.7 + ph) * 0.02 - K.lean * 0.4); ctx.translate(0, nod * 30);
  const turn = clamp(K.turn, -1, 1); head(L, id, E, { turn, look: T.look ?? [turn * 0.6, nod * 1.4] }, ex); ctx.restore();
  for (const [side, a] of front) arm(L, side, a, side < 0 ? T.holdL : T.holdR, id, ex, side < 0 ? P.hl : P.hr, true, K.shrug);
  ctx.restore();
}
function withBlur(px, fn) {
  if (!px || px < 0.6) return fn();
  const key = ctx.canvas.width + 'x' + ctx.canvas.height; if (!BLURCV[key]) { BLURCV[key] = document.createElement('canvas'); BLURCV[key].width = ctx.canvas.width; BLURCV[key].height = ctx.canvas.height; }
  const sc = BLURCV[key], g = sc.getContext('2d'), T = ctx.getTransform(), prev = ctx;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, sc.width, sc.height); g.filter = 'none'; g.globalAlpha = 1; g.setTransform(T); ctx = g; try { fn(); } finally { ctx = prev; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(sc, 0, 0); ctx.filter = `blur(${Math.round(px * SC)}px)`; ctx.drawImage(sc, 0, 0); ctx.restore();
}
const autoBlur = () => clamp((CAMZ - 1.18) * 16, 0, 10);
const blurSet = (fn) => (o = {}) => withBlur(o.blur ?? autoBlur(), () => fn(o));
