// =====================================================================
//  hq.js — kuli: the characters, redrawn with more volume (replaces leg/arm/torso/head/face of rig.js).
//  Light from the upper left: every limb has a lit side, a core shadow and a thin highlight; torso and head
//  are shaded with gradients, ambient occlusion under the chin and collar, and a warm rim light on the right.
//  Faces: coloured irises, two catch-lights, upper lids with a lash line, a shaded nose, two-tone lips.
//  Cast: du (teal zip hoodie, dark side-swept hair), kumpel (mustard bomber, auburn curls, freckles), cop.
// =====================================================================
Object.assign(LOOKS, {
  du: { skin: '#f0c4a0', skinD: '#d39a74', skinL: '#fbdcc0', hair: '#3a2a20', hairD: '#21160f', hairL: '#6d4d38',
    top: '#1f7391', topD: '#135069', topL: '#45a3c2', tee: '#f2efe8', pants: '#2c3b5e', pantsD: '#1c2742', pantsL: '#4a5d88',
    shoe: '#f6f6f6', shoeD: '#cfd4de', sole: '#e9e2d2', iris: '#5c8a3c', lip: '#b8605a', brow: '#2a1d15', kind: 'hoodie' },
  kumpel: { skin: '#eab38b', skinD: '#c98b63', skinL: '#f8cfac', hair: '#b85a28', hairD: '#7f3a15', hairL: '#e48b52',
    top: '#d98a2b', topD: '#a35f15', topL: '#f3b45c', tee: '#24242c', rib: '#2a2a33', pants: '#454a33', pantsD: '#2d3021', pantsL: '#626a49',
    shoe: '#2a2a33', shoeD: '#17171d', sole: '#efefef', iris: '#3f73b0', lip: '#b35a4c', brow: '#7a3a18', kind: 'bomber', freckles: 1 },
  cop: { skin: '#dba27c', skinD: '#b9805b', skinL: '#efc09c', hair: '#8d8f98', hairD: '#5d606b', hairL: '#c3c6cf',
    top: '#2a4677', topD: '#1a2d52', topL: '#4a6aa3', tee: '#e9edf5', pants: '#1f2b45', pantsD: '#141c30', pantsL: '#36476b',
    shoe: '#18181e', shoeD: '#0c0c10', sole: '#2a2a30', iris: '#5a4030', lip: '#a05a4a', brow: '#5d606b', kind: 'uniform', moustache: 1 },
});
Object.assign(POSES, {
  scribble: { la: [0.35, -1.2], ra: [0.62, -1.35] },
  write: { la: [0.38, -1.25], ra: [0.55, -1.3] },
  pocketsOut: { la: [0.55, 0.25], ra: [0.55, 0.25] },
  palmUp: { la: [0.16, -0.12], ra: [0.85, -1.2] },
  tapTemple: { la: [0.16, -0.12], ra: [2.15, -3.75] },
  stop: { la: [0.16, -0.12], ra: [1.45, -1.05] },
  bothPalms: { la: [0.95, -1.0], ra: [0.95, -1.0] },
  bars: { la: [2.05, -0.55], ra: [2.05, -0.55] },
});
Object.assign(EMOS, {
  sly: { eye: 0.7, brow: 0.05, browA: 0.32, smile: 0.8, open: 0.1, wide: 1.15, asym: 1, teeth: 1 },
  gulp: { eye: 1.2, brow: 0.7, browA: -0.35, smile: -0.35, open: 0.12, wide: 0.6 },
  determined: { eye: 0.85, brow: -0.15, browA: 0.45, smile: 0.25, open: 0, wide: 1.05, asym: -0.4 },
  relief: { eye: 0.15, brow: 0.45, browA: -0.25, smile: 0.7, open: 0.25, wide: 1.1, squint: 1 },
});
const RIM = { c: '#ffd9a8', a: 0.55 };   // rim light colour (sets may change it)

// a limb with volume: core shadow on the right, lit band, a thin highlight
function limb(x0, y0, x1, y1, w, c, cD, cL) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1; let nx = -dy / L, ny = dx / L; if (nx > 0) { nx = -nx; ny = -ny; }
  line(x0, y0, x1, y1, w, cD);
  line(x0 + nx * w * 0.1, y0 + ny * w * 0.1, x1 + nx * w * 0.1, y1 + ny * w * 0.1, w * 0.8, c);
  ctx.save(); ctx.globalAlpha *= 0.55; line(x0 + nx * w * 0.27, y0 + ny * w * 0.27, x1 + nx * w * 0.27, y1 + ny * w * 0.27, w * 0.16, cL || shade(c, 0.35)); ctx.restore();
  ctx.save(); ctx.globalAlpha *= RIM.a * 0.7; line(x0 - nx * w * 0.42, y0 - ny * w * 0.42, x1 - nx * w * 0.42, y1 - ny * w * 0.42, w * 0.08, RIM.c); ctx.restore();
}
function leg(L, side, [a1, a2], lift = 0) {
  const hx = side * 42, hy = -330, l1 = 168, l2 = 160;
  const d1 = [side * Math.sin(a1), Math.cos(a1)], kx = hx + d1[0] * l1, ky = hy + d1[1] * l1 * (1 - 0.5 * lift);
  const d2 = [side * Math.sin(a1 - a2), Math.cos(a1 - a2)], fx = kx + d2[0] * l2 - side * lift * 12, fy = ky + d2[1] * l2 * (1 - 0.8 * lift);
  limb(hx, hy, kx, ky, 70, L.pants, L.pantsD, L.pantsL); limb(kx, ky, fx, fy - 10, 62, L.pants, L.pantsD, L.pantsL);
  ell(kx - side * 4, ky + 6, 18, 6, 'rgba(0,0,0,0.12)');   // knee crease
  if (L.kind === 'bomber') { fillRR(kx - 34 + side * 10, ky - 70, 30, 42, 6, L.pantsD); line(kx - 34 + side * 10, ky - 70, kx - 4 + side * 10, ky - 70, 5, L.pantsL); }   // cargo pocket
  if (L.kind === 'hoodie') { ctx.save(); ctx.globalAlpha = 0.35; line(kx + side * 22, ky - 120, kx + side * 18, ky + 120, 3, '#d9b46a'); ctx.restore(); }   // jeans seam
  fillRR(fx - 34, fy - 30, 68, 18, 8, L.pantsD);   // hem
  ctx.save(); ctx.translate(fx, fy); ctx.scale(side, 1 - 0.4 * lift);
  shadowEll(8, 22, 60, 10, 0.25);
  ctx.beginPath(); ctx.moveTo(-36, 16); ctx.quadraticCurveTo(-40, -22, -6, -24); ctx.quadraticCurveTo(30, -22, 52, 2); ctx.quadraticCurveTo(62, 14, 56, 20); ctx.closePath();
  ctx.fillStyle = lin(0, -24, 0, 20, [[0, L.shoe], [1, L.shoeD]]); ctx.fill();
  fillRR(-38, 12, 98, 14, 7, L.sole); line(-30, 19, 52, 19, 2, 'rgba(0,0,0,0.12)');
  for (let i = 0; i < 3; i++) line(-6 + i * 10, -18 + i * 3, 4 + i * 10, -8 + i * 3, 3, L.shoeD);   // laces
  ell(14, -14, 12, 4, 'rgba(255,255,255,0.5)', -0.2);
  ctx.restore();
}
function arm(L, side, [a1, a2], prop, id, ex) {
  const sx = side * 98, sy = -205, l1 = 138, l2 = 128;
  const d1 = [side * Math.sin(a1), Math.cos(a1)], ex0 = sx + d1[0] * l1, ey0 = sy + d1[1] * l1;
  const tot = a1 + a2, d2 = [side * Math.sin(tot), Math.cos(tot)], hx = ex0 + d2[0] * l2, hy = ey0 + d2[1] * l2;
  limb(sx, sy, ex0, ey0, 58, L.top, L.topD, L.topL); limb(ex0, ey0, hx - d2[0] * 20, hy - d2[1] * 20, 52, L.top, L.topD, L.topL);
  ell(ex0, ey0, 14, 8, 'rgba(0,0,0,0.14)', Math.atan2(d1[1], d1[0]));   // elbow fold
  // cuff (ribbed on the bomber)
  const cx = hx - d2[0] * 18, cy = hy - d2[1] * 18;
  circ(cx, cy, 27, L.kind === 'bomber' ? L.rib : L.topD);
  if (L.kind === 'bomber') for (let k = -2; k <= 2; k++) line(cx - d2[1] * k * 8 - d2[0] * 10, cy + d2[0] * k * 8 - d2[1] * 10, cx - d2[1] * k * 8 + d2[0] * 10, cy + d2[0] * k * 8 + d2[1] * 10, 2.5, '#3c3c48');
  if (L.kind === 'bomber' && side < 0) { ctx.save(); ctx.translate((sx + ex0) / 2, (sy + ey0) / 2); ctx.rotate(Math.atan2(d1[1], d1[0]) - Math.PI / 2); fillRR(-16, -22, 32, 40, 6, L.topD); line(-12, -16, 12, -16, 3, '#c9c9d0'); ctx.restore(); }   // sleeve pocket
  // hand: palm with a shaded side, a thumb, knuckle line
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(d2[1], d2[0]) - Math.PI / 2);
  ell(0, 4, 26, 30, L.skinD); ell(-3, 1, 23, 27, L.skin); ell(side * 22, -6, 10, 15, L.skin, side * 0.5); ell(side * 24, -4, 5, 9, L.skinD, side * 0.5);
  ctx.save(); ctx.globalAlpha = 0.5; line(-14, 14, 12, 16, 3, L.skinD); ctx.restore(); ell(-9, -8, 6, 9, L.skinL);
  ctx.restore();
  if (prop) { ctx.save(); ctx.translate(hx, hy); prop(side, tot); ctx.restore(); }
}
function torso(L, id, ex) {
  const P = [[-94, -4], [-104, -150], [-100, -205], [-64, -230], [64, -230], [100, -205], [104, -150], [94, -4]];
  const path = () => { ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) ctx.lineTo(P[i][0], P[i][1]); ctx.quadraticCurveTo(0, 16, -94, -4); };
  path(); ctx.fillStyle = lin(-110, 0, 110, 0, [[0, L.topL], [0.35, L.top], [0.78, L.top], [1, L.topD]]); ctx.fill();
  ctx.save(); path(); ctx.clip();
  ctx.fillStyle = lin(0, -230, 0, -150, [[0, 'rgba(0,0,0,0.25)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-120, -240, 240, 100);   // AO under the head
  ctx.globalAlpha = 0.18; for (const [a, b, c2] of [[-60, -130, -30], [50, -110, 70], [-20, -60, 10]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(a + 18, b + 30, c2, b + 70); ctx.lineWidth = 6; ctx.strokeStyle = L.topD; ctx.stroke(); }   // folds
  ctx.globalAlpha = RIM.a; ctx.fillStyle = lin(80, 0, 108, 0, [[0, 'rgba(0,0,0,0)'], [1, RIM.c]]); ctx.fillRect(80, -240, 40, 260); ctx.globalAlpha = 1;
  ctx.restore();
  if (L.kind === 'hoodie') {
    // hood lying on the shoulders, white tee at the neck, zip, drawstrings with aglets, kangaroo pocket with stitching, ribbed hem
    ctx.beginPath(); ctx.moveTo(-86, -226); ctx.quadraticCurveTo(-96, -268, -40, -262); ctx.quadraticCurveTo(0, -252, 40, -262); ctx.quadraticCurveTo(96, -268, 86, -226); ctx.quadraticCurveTo(0, -196, -86, -226);
    ctx.fillStyle = lin(0, -270, 0, -200, [[0, L.topL], [1, L.topD]]); ctx.fill();
    poly([[-34, -232], [0, -196], [34, -232]], L.tee); ell(0, -230, 36, 10, L.skinD);
    line(0, -200, 0, -10, 7, L.topD); line(0, -200, 0, -10, 2, '#c9d6de'); fillRR(-6, -196, 12, 26, 4, '#d9dde3'); fillRR(-4, -172, 8, 14, 3, '#aab2bd');
    for (const sd of [-1, 1]) { const sw = Math.sin(TT * 3 + sd) * 3; line(sd * 26, -214, sd * 30 + sw, -132, 6, '#f2efe8'); fillRR(sd * 30 + sw - 5, -136, 10, 22, 4, '#c9cdd6'); }
    ctx.beginPath(); ctx.moveTo(-70, -40); ctx.lineTo(-56, -104); ctx.lineTo(56, -104); ctx.lineTo(70, -40); ctx.closePath(); ctx.fillStyle = L.topD; ctx.globalAlpha = 0.55; ctx.fill(); ctx.globalAlpha = 1;
    ctx.save(); ctx.setLineDash([7, 7]); ctx.beginPath(); ctx.moveTo(-62, -44); ctx.lineTo(-50, -98); ctx.lineTo(50, -98); ctx.lineTo(62, -44); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke(); ctx.restore();
    fillRR(-98, -30, 196, 28, 10, L.topD); for (let i = -9; i <= 9; i++) line(i * 10, -28, i * 10, -4, 2, 'rgba(0,0,0,0.18)');
    if (L.badge !== ' ') { fillRR(-82, -176, 30, 18, 5, '#ffb43a'); tText('K', -67, -167, 13, { color: '#13506a', shadow: false }); }
  } else if (L.kind === 'bomber') {
    // open bomber over a dark tee: ribbed collar, zip edges, ribbed waistband with stripes, a chest patch
    poly([[-44, -230], [44, -230], [38, -6], [-38, -6]], L.tee); ell(0, -230, 40, 12, L.skinD);
    ctx.save(); ctx.globalAlpha = 0.5; tText('NO', 0, -150, 30, { color: '#e8e8ee', shadow: false }); tText('RULES', 0, -118, 22, { color: '#e8e8ee', shadow: false }); ctx.restore();
    for (const sd of [-1, 1]) { line(sd * 44, -224, sd * 38, -10, 9, L.topD); line(sd * 48, -224, sd * 42, -8, 3, '#c9c9d2'); }
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 80, -236); ctx.quadraticCurveTo(sd * 54, -206, sd * 46, -228); ctx.lineWidth = 18; ctx.strokeStyle = L.rib; ctx.stroke(); }
    fillRR(-104, -34, 62, 32, 8, L.rib); fillRR(42, -34, 62, 32, 8, L.rib); for (const y of [-24, -14]) { line(-102, y, -44, y, 3, '#d98a2b'); line(44, y, 102, y, 3, '#d98a2b'); }
    fillRR(56, -184, 34, 34, 8, '#2a2a33'); circ(73, -167, 11, '#ff4f6d'); circ(73, -167, 5, '#ffd23f');
  } else if (L.kind === 'uniform') {
    // police-blue shirt: placket with buttons, breast pockets, a star badge, epaulettes, a belt
    line(0, -226, 0, -16, 4, L.topD); for (let i = 0; i < 5; i++) circ(0, -196 + i * 40, 5, '#d9dde8');
    for (const sd of [-1, 1]) { fillRR(sd * 54 - 26, -176, 52, 50, 6, L.topD); line(sd * 54 - 26, -164, sd * 54 + 26, -164, 3, L.top); fillRR(sd * 84 - 22, -234, 44, 16, 4, L.topD); }
    sparkle(-54, -148, 16, '#f2c94c'); circ(-54, -148, 6, '#f2c94c');
    poly([[-30, -232], [0, -206], [30, -232]], L.tee); fillRR(-100, -26, 200, 24, 6, '#151515'); fillRR(-16, -26, 32, 24, 4, '#c9a64a');
  }
}
function head(L, id, E, T, ex) {
  const R = 118, turn = T.turn ? track(T.turn) : 0, tx = turn * 26;
  // neck with a shadow under the jaw
  fillRR(-30, -6, 60, 58, 14, L.skinD); ctx.save(); ctx.globalAlpha = 0.25; fillRR(-30, -6, 60, 22, 10, '#5a2a1a'); ctx.restore();
  ctx.translate(0, -60);
  // back hair (curls behind the head) / hood
  if (L.kind === 'bomber') { const R2 = RNG('curlB'); for (let i = 0; i < 11; i++) { const a = Math.PI * 1.08 + (i / 10) * Math.PI * 0.84; circ(Math.cos(a) * R * 0.98, Math.sin(a) * R * 0.92 - 24, 32 + R2.f() * 8, L.hairD); } }
  // ears
  for (const sd of [-1, 1]) { ell(sd * R * 0.93 + tx * 0.4, 8, 21, 31, sd > 0 ? L.skinD : L.skin); ell(sd * R * 0.93 + tx * 0.4, 8, 11, 19, shade(L.skinD, -0.08)); ell(sd * R * 0.96 + tx * 0.4, -4, 6, 10, L.skinL); }
  // head volume: radial skin gradient, jaw shadow, warm subsurface on the right
  const sk = ex.pale ? mixHex(L.skin, '#e2e6dc', Math.min(1, +ex.pale)) : L.skin;
  ctx.beginPath(); ctx.ellipse(0, 0, R * 0.95, R, 0, 0, TAU); ctx.fillStyle = rad(-R * 0.35, -R * 0.35, R * 0.1, R * 1.35, [[0, L.skinL], [0.45, sk], [1, L.skinD]]); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, R * 0.95, R, 0, 0, TAU); ctx.clip();
  ell(R * 0.25 + tx, R * 1.02, R * 0.9, R * 0.32, 'rgba(120,50,30,0.16)');
  ctx.globalAlpha = RIM.a * 0.8; ctx.beginPath(); ctx.ellipse(0, 0, R * 0.95, R, 0, -1.0, 1.0); ctx.lineWidth = 9; ctx.strokeStyle = RIM.c; ctx.stroke(); ctx.globalAlpha = 1;
  if (ex.pale) { ctx.fillStyle = `rgba(150,200,255,${0.3 * Math.min(1, +ex.pale)})`; ctx.fillRect(-R, -R, R * 2, R * 2); }
  if (ex.red) { ctx.fillStyle = `rgba(255,60,40,${0.3 * Math.min(1, +ex.red)})`; ctx.fillRect(-R, -R, R * 2, R * 2); }
  ctx.restore();
  // hair
  if (L.kind === 'hoodie') {   // short dark hair, a side-swept fringe, textured strands, a highlight band
    ctx.beginPath(); ctx.moveTo(-R * 0.97, -10); ctx.quadraticCurveTo(-R * 1.08, -R * 1.12, -R * 0.05, -R * 1.18); ctx.quadraticCurveTo(R * 1.02, -R * 1.16, R * 0.98, -6);
    ctx.quadraticCurveTo(R * 0.86, -R * 0.55, R * 0.4, -R * 0.62); ctx.quadraticCurveTo(-R * 0.15, -R * 0.42, -R * 0.62, -R * 0.66); ctx.quadraticCurveTo(-R * 0.85, -R * 0.5, -R * 0.97, -10);
    ctx.fillStyle = lin(-R, -R * 1.2, R, -R * 0.2, [[0, L.hairL], [0.4, L.hair], [1, L.hairD]]); ctx.fill();
    if (!L.beanie) for (let i = 0; i < 9; i++) { const x = -R * 0.8 + i * R * 0.2; ctx.beginPath(); ctx.moveTo(x, -R * 1.05 + Math.abs(i - 4) * 6); ctx.quadraticCurveTo(x + 40, -R * 0.9, x + 58 + Math.sin(TT * 2 + i) * 2, -R * 0.6 + (i % 3) * 6); ctx.lineWidth = 7; ctx.strokeStyle = i % 2 ? L.hairD : L.hairL; ctx.lineCap = 'round'; ctx.stroke(); }
    ctx.save(); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(-R * 0.6, -R * 1.0); ctx.quadraticCurveTo(-R * 0.1, -R * 1.12, R * 0.4, -R * 1.02); ctx.lineWidth = 10; ctx.strokeStyle = '#a98466'; ctx.stroke(); ctx.restore();
    ell(-R * 0.9, -28, 12, 26, L.hair); ell(R * 0.9, -28, 12, 26, L.hairD);
  } else if (L.kind === 'bomber') {   // auburn curls on top, darker underneath, highlights on each curl
    const R2 = RNG('curlF');
    for (let i = 0; i < 13; i++) { const a = Math.PI * 1.1 + (i / 12) * Math.PI * 0.8, rr = 28 + R2.f() * 9, x = Math.cos(a) * R * 0.88, y = Math.sin(a) * R * 0.86 - 30 + Math.sin(TT * 2.2 + i) * 1.5;
      circ(x, y, rr, L.hairD); circ(x - 4, y - 4, rr * 0.86, L.hair); ctx.beginPath(); ctx.arc(x - 6, y - 6, rr * 0.5, Math.PI * 1.1, Math.PI * 1.7); ctx.lineWidth = 5; ctx.strokeStyle = L.hairL; ctx.stroke(); }
    for (const [x, y, r] of [[-40, -R * 0.86, 30], [14, -R * 0.94, 32], [62, -R * 0.82, 26]]) { circ(x, y, r, L.hair); ctx.beginPath(); ctx.arc(x - 5, y - 5, r * 0.55, Math.PI * 1.1, Math.PI * 1.7); ctx.lineWidth = 5; ctx.strokeStyle = L.hairL; ctx.stroke(); }
    if (ex.cap) {   // a black cap worn backwards
      ctx.beginPath(); ctx.ellipse(0, -78, R * 1.03, R * 0.7, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = lin(0, -170, 0, -78, [[0, '#3a3a46'], [1, '#16161c']]); ctx.fill();
      fillRR(-R * 1.05, -92, R * 2.1, 22, 10, '#101014'); fillRR(R * 0.55, -104, R * 0.62, 26, 12, '#101014'); fillRR(-20, -100, 40, 16, 6, '#ffd23f');
    }
  } else if (L.kind === 'uniform') {   // short grey hair, a police cap
    ctx.beginPath(); ctx.ellipse(0, -40, R * 0.98, R * 0.7, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = L.hair; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-R * 1.0, -78); ctx.lineTo(-R * 1.12, -150); ctx.quadraticCurveTo(0, -200, R * 1.12, -150); ctx.lineTo(R * 1.0, -78); ctx.closePath(); ctx.fillStyle = lin(0, -200, 0, -78, [[0, '#f2f4f8'], [1, '#c9ced9']]); ctx.fill();
    fillRR(-R * 1.02, -96, R * 2.04, 26, 6, '#1a2d52'); ctx.beginPath(); ctx.ellipse(0, -72, R * 0.95, 18, 0, 0, Math.PI); ctx.fillStyle = '#0e0e14'; ctx.fill();
    sparkle(0, -128, 20, '#f2c94c'); circ(0, -128, 8, '#2a4677');
  }
  face(L, id, E, T, ex, R, tx);
}
function face(L, id, E, T, ex, R, tx) {
  const talk = speaking(id) ? venv() : 0;
  const look = T.look ? (Array.isArray(T.look[0]) ? [track(T.look.map(([t, v]) => [t, v[0]])), track(T.look.map(([t, v]) => [t, v[1]]))] : T.look) : [0, 0];
  const per = 3.3 + (hash(id) % 7) * 0.13, bl = ((TT + (hash(id) % 50) / 17) % per) < 0.1 ? 0.05 : 1;
  const eyeY = -4, ex0 = 41, eo = E.eye * bl;
  // brows: tapered hair strokes
  for (const sd of [-1, 1]) {
    const a = E.browA * sd * -1 + (E.asym ? sd * E.asym * 0.12 : 0), by = eyeY - 50 - E.brow * 26 - (E.asym && sd > 0 ? E.asym * 10 : 0);
    ctx.save(); ctx.translate(sd * ex0 + tx, by); ctx.rotate(a); ctx.scale(sd, 1);
    ctx.beginPath(); ctx.moveTo(-26, 6); ctx.quadraticCurveTo(-4, -12, 26, -2); ctx.quadraticCurveTo(-2, -2, -26, 6); ctx.lineWidth = 9; ctx.strokeStyle = L.brow; ctx.lineJoin = 'round'; ctx.stroke(); ctx.fillStyle = L.brow; ctx.fill(); ctx.restore();
  }
  // eyes
  for (const sd of [-1, 1]) {
    const x = sd * ex0 + tx, y = eyeY;
    if (E.squint && E.squint > 0.5) { ctx.beginPath(); ctx.arc(x, y + 8, 17, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 8; ctx.strokeStyle = '#2a1712'; ctx.lineCap = 'round'; ctx.stroke(); continue; }
    const ry = 25 * Math.max(0.06, eo), rx = 20 * (E.eye > 1.2 ? 1.1 : 1);
    ell(x, y + 2, rx + 4, ry + 4, 'rgba(120,60,40,0.18)');   // socket
    ell(x, y, rx, ry, '#fbfaf7');
    if (eo > 0.15) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.clip();
      const pr = E.eye > 1.2 ? 9 : 13, ix = x + look[0] * 8 + tx * 0.15, iy = y + look[1] * 8 + 2;
      ctx.fillStyle = rad(ix, iy - 3, 2, pr, [[0, shade(L.iris, 0.35)], [0.7, L.iris], [1, shade(L.iris, -0.45)]]); ctx.beginPath(); ctx.arc(ix, iy, pr, 0, TAU); ctx.fill();
      circ(ix, iy, pr * 0.48, '#120c0a'); circ(ix - pr * 0.4, iy - pr * 0.45, pr * 0.3, '#ffffff'); circ(ix + pr * 0.35, iy + pr * 0.3, pr * 0.13, 'rgba(255,255,255,0.8)');
      ctx.fillStyle = 'rgba(80,40,30,0.18)'; ctx.fillRect(x - rx, y - ry, rx * 2, ry * 0.45);   // lid shadow on the eyeball
      if (E.eye < 0.8) { ctx.fillStyle = L.skin; ctx.fillRect(x - rx, y - ry - 2, rx * 2, ry * (1 - E.eye) * 1.4); }
      ctx.restore();
      const lidY = E.eye < 0.8 ? y - ry + ry * (1 - E.eye) * 1.4 : y - ry * 0.55;   // upper lid + lash line
      ctx.beginPath(); ctx.ellipse(x, E.eye < 0.8 ? lidY + ry * 0.5 : y, rx + 2, E.eye < 0.8 ? ry * 0.5 : ry, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 6; ctx.strokeStyle = '#2a1712'; ctx.lineCap = 'round'; ctx.stroke();
      line(x + sd * (rx + 1), y - ry * 0.45, x + sd * (rx + 8), y - ry * 0.7, 4, '#2a1712');
      ctx.save(); ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.ellipse(x, y + 2, rx, ry, 0, Math.PI * 0.2, Math.PI * 0.8); ctx.lineWidth = 3; ctx.strokeStyle = '#7a4030'; ctx.stroke(); ctx.restore();
    } else line(x - 17, y, x + 17, y, 6, '#2a1712');
  }
  // nose: a shaded wedge, nostril, highlight
  ctx.beginPath(); ctx.moveTo(tx * 1.2 - 4, 0); ctx.quadraticCurveTo(tx * 1.2 + 16, 22, tx * 1.2 + 10, 32); ctx.quadraticCurveTo(tx * 1.2 - 2, 36, tx * 1.2 - 14, 30); ctx.fillStyle = 'rgba(150,70,45,0.28)'; ctx.fill();
  ell(tx * 1.2 - 2, 28, 13, 9, L.skinD); ell(tx * 1.2 - 5, 24, 6, 4, L.skinL);
  if (L.freckles) { const R2 = RNG('frk'); for (let i = 0; i < 14; i++) circ(tx + (i < 7 ? -1 : 1) * (40 + R2.f() * 34), 26 + R2.f() * 22, 3 + R2.f() * 1.6, 'rgba(160,80,40,0.45)'); }
  if (L.moustache) { ctx.beginPath(); ctx.moveTo(tx - 44, 50); ctx.quadraticCurveTo(tx - 20, 30, tx, 42); ctx.quadraticCurveTo(tx + 20, 30, tx + 44, 50); ctx.quadraticCurveTo(tx, 52, tx - 44, 50); ctx.fillStyle = L.hairD; ctx.fill(); }
  // mouth
  const open = clamp(E.open + talk * 0.75 * (0.8 + 0.4 * Math.sin(TT * 31)), 0, 1.1), smile = E.smile, wd = 34 * (E.wide ?? 1) * (1 - open * 0.15);
  const my = 64, mx = tx * 1.1 + (E.asym ? E.asym * 6 : 0);
  if (open < 0.08) {
    ctx.beginPath(); ctx.moveTo(mx - wd, my - smile * 6 + (E.asym || 0) * -6); ctx.quadraticCurveTo(mx, my + smile * 24, mx + wd, my - smile * 6 - (E.asym || 0) * 8);
    ctx.lineWidth = 8; ctx.strokeStyle = L.lip; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#4a1a14'; ctx.stroke();
    ell(mx, my + 14 + smile * 8, wd * 0.4, 5, 'rgba(255,220,200,0.35)');
  } else {
    const h = 10 + open * 40, rnd = E.round ?? 0;
    ctx.beginPath();
    if (rnd > 0.5) ctx.ellipse(mx, my + 6, wd * 0.6, h * 0.62, 0, 0, TAU);
    else { ctx.moveTo(mx - wd, my - smile * 4); ctx.quadraticCurveTo(mx, my - smile * 6 + 2, mx + wd, my - smile * 4); ctx.quadraticCurveTo(mx, my + h + smile * 10, mx - wd, my - smile * 4); }
    ctx.fillStyle = '#4a1018'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = L.lip; ctx.stroke();
    ctx.save(); ctx.clip();
    if (E.teeth || smile > 0.5) { ctx.fillStyle = '#fbf8f2'; ctx.fillRect(mx - wd, my - 14, wd * 2, 15); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(mx - wd, my - 1, wd * 2, 3); }
    ell(mx, my + h * 0.78, wd * 0.5, h * 0.35, '#d9566a'); ctx.restore();
  }
  if (smile > 0.6 || ex.blush) { ell(-68 + tx, 42, 20, 11, 'rgba(255,100,110,0.3)'); ell(68 + tx, 42, 20, 11, 'rgba(255,100,110,0.3)'); }
  if (ex.sweat) { const k = (TT * 0.8) % 1; ctx.save(); ctx.translate(R * 0.75, -40 + k * 60); poly([[0, -16], [10, 4], [0, 12], [-10, 4]], '#9fd8ff'); circ(-2, 2, 3, '#fff'); ctx.restore(); }
  if (ex.tear) { const k = (TT * 1.1) % 1; ell(-ex0 + tx - 6, eyeY + 26 + k * 70, 7, 11, '#8fd0ff'); }
  if (ex.angerMark) { ctx.save(); ctx.translate(R * 0.6, -R * 0.75); ctx.scale(1 + 0.1 * Math.sin(TT * 14), 1 + 0.1 * Math.sin(TT * 14)); for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(6, 6); ctx.quadraticCurveTo(6, 22, 22, 22); ctx.lineWidth = 8; ctx.strokeStyle = '#ff3b3b'; ctx.stroke(); } ctx.restore(); }
}
