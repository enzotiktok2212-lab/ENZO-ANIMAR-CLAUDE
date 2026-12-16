// ===================== DOCTOR DOOM: green hooded cowl & cape, tunic, steel armour and mask =====================
const DOOM = { green: '#2f7a3c', greenD: '#173f20', greenL: '#4f9a52', steel: '#9aa3ab', steelD: '#5d656e', leather: '#5a3a22', gold: '#c9a13a' };
// body-frame point: u across (+ = far side, foreshortened), v up the spine from the hip (units of s)
function BP(J, u, v) {
  const a = rot([1, 0], J.lean), up = rot([0, -1], J.lean), uu = J.f * u * (u > 0 ? 0.74 : 1);
  return add(J.hip, add(mul(a, uu * J.s), mul(up, v * J.s)));
}
function doomLeg(J, hp, kn, an, far) {
  const s = J.s, c = far ? shade(DOOM.steel, -0.22) : DOOM.steel;
  mat(limbPoly(hp, kn, [0.062 * s, 0.064 * s, 0.047 * s], 0.08), c, 'metal', { lw: 2.6, smooth: false });
  mat(limbPoly(kn, an, [0.047 * s, 0.05 * s, 0.034 * s], 0.12 * J.f), c, 'metal', { lw: 2.6 });
  // knee cop
  const kd = norm2(sub(an, hp));
  mat(() => ell(kn[0] + J.f * 0.01 * s, kn[1], 0.036 * s, 0.03 * s, Math.atan2(kd[1], kd[0])), shade(c, 0.05), 'metal', { bb: [kn[0] - 0.04 * s, kn[1] - 0.04 * s, kn[0] + 0.04 * s, kn[1] + 0.04 * s] });
  rivet(kn[0] + J.f * 0.012 * s, kn[1], 0.006 * s);
  ctx.save(); ctx.strokeStyle = 'rgba(12,14,18,0.45)'; ctx.lineWidth = 2;
  for (const u of [0.22, 0.5]) { const q = mix2(hp, kn, u), dd = norm2(sub(kn, hp)), nn = perp(dd); ctx.beginPath(); ctx.moveTo(...add(q, mul(nn, 0.055 * s))); ctx.quadraticCurveTo(...add(q, mul(dd, 0.012 * s)), ...add(q, mul(nn, -0.055 * s))); ctx.stroke(); }
  ctx.restore();
  // greave ridge
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; ctx.beginPath(); const m1 = mix2(kn, an, 0.2), m2 = mix2(kn, an, 0.85); ctx.moveTo(m1[0] + J.f * 0.01 * s, m1[1]); ctx.lineTo(m2[0] + J.f * 0.008 * s, m2[1]); ctx.stroke(); ctx.restore();
  // sabaton (armoured boot) pointing the way he faces
  const toe = [an[0] + J.f * 0.085 * s, J.ground + 0.002 * s], heel = [an[0] - J.f * 0.03 * s, J.ground];
  const by = Math.min(an[1] + 0.035 * s, J.ground);
  mat([[an[0] - J.f * 0.035 * s, an[1] - 0.012 * s], [an[0] + J.f * 0.03 * s, an[1] - 0.01 * s], [toe[0] - J.f * 0.02 * s, by - 0.022 * s], toe, heel], shade(c, -0.08), 'metal', { lw: 2.6, smooth: 0.6 });
  ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(an[0] + J.f * 0.015 * s, an[1] + 0.006 * s); ctx.lineTo(toe[0] - J.f * 0.03 * s, by - 0.008 * s); ctx.stroke(); ctx.restore();
}
function doomArm(J, sh, el, wr, far, hand) {
  const s = J.s, c = far ? shade(DOOM.steel, -0.24) : DOOM.steel;
  mat(limbPoly(sh, el, [0.054 * s, 0.052 * s, 0.042 * s], 0.1), c, 'metal', { lw: 2.6 });
  // forearm with flared gauntlet cuff
  mat(limbPoly(el, wr, [0.042 * s, 0.044 * s, 0.05 * s, 0.035 * s], 0.05), c, 'metal', { lw: 2.6 });
  const cuff = mix2(el, wr, 0.58), d = norm2(sub(wr, el)), n = perp(d);
  ctx.save(); ctx.strokeStyle = 'rgba(10,10,14,0.5)'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(...add(cuff, mul(n, 0.042 * s))); ctx.lineTo(...add(cuff, mul(n, -0.042 * s))); ctx.stroke(); ctx.restore();
  // elbow cop
  mat(() => ell(el[0], el[1], 0.03 * s, 0.026 * s), shade(c, 0.04), 'metal', { bb: [el[0] - 0.03 * s, el[1] - 0.03 * s, el[0] + 0.03 * s, el[1] + 0.03 * s] });
  drawHand(wr, el, J, shade(c, -0.05), 'metal', hand);
}
function doomCape(J, front) {
  const s = J.s, g = J.ground, sw = noise1(T * 0.7, 3) * 0.03 + J.lean * 0.6 + (J.p.capeWind || 0);
  const tN = BP(J, -0.17, 0.3), tF = BP(J, 0.18, 0.3);
  const bN = [tN[0] - J.f * (0.07 + sw * 0.5) * s, g - 0.02 * s], bF = [tF[0] + J.f * (0.06 - sw * 0.4) * s, g - 0.035 * s];
  const hem = []; for (let i = 0; i <= 8; i++) { const u = i / 8; hem.push([lerp(bF[0], bN[0], u) + noise1(u * 3 + T * 0.9, 9) * 0.012 * s, lerp(bF[1], bN[1], u) + Math.sin(u * TAU * 2 + T * 1.6) * 0.012 * s]); }
  const midN = [lerp(tN[0], bN[0], 0.5) - J.f * 0.02 * s, lerp(tN[1], bN[1], 0.5)], midF = [lerp(tF[0], bF[0], 0.5) + J.f * 0.015 * s, lerp(tF[1], bF[1], 0.5)];
  const pts = [tF, midF, ...hem, midN, tN, BP(J, 0, 0.33)];
  // lining (darker inside of the cape) peeking at the edges
  mat([add(tF, [J.f * 0.01 * s, 0]), add(midF, [J.f * 0.025 * s, 0]), add(bF, [J.f * 0.03 * s, 0.01 * s]), add(bN, [-J.f * 0.03 * s, 0.01 * s]), add(midN, [-J.f * 0.025 * s, 0]), tN], DOOM.greenD, 'cloth', { smooth: 0.8, lw: 2.4 });
  mat(pts, DOOM.green, 'cloth', {
    smooth: 0.85, lw: 2.6, tex: () => {
      for (let k = 0; k < 9; k++) { const u = (k + 0.5) / 9, top = mix2(tF, tN, u), bot = hem[Math.round(u * 8)];
        const w = 0.022 * s, c1 = mix2(top, bot, 0.25), c2 = bot;
        ctx.fillStyle = lg(c2[0] - w, 0, c2[0] + w, 0, [[0, 'rgba(0,0,0,0)'], [0.5, k % 2 ? 'rgba(0,0,0,0.22)' : rgba(LIGHT.keyC, 0.08)], [1, 'rgba(0,0,0,0)']]);
        P([top, [c1[0] - w * 0.5, c1[1]], [c2[0] - w, c2[1] + 4], [c2[0] + w, c2[1] + 4], [c1[0] + w * 0.5, c1[1]]]); ctx.fill(); }
    },
  });
}
function doomTorso(J) {
  const s = J.s;
  // tunic: shoulders → lats → waist → skirt hem (just above the knee)
  const pts = [
    BP(J, -0.15, 0.29), BP(J, -0.17, 0.22), BP(J, -0.15, 0.13), BP(J, -0.122, 0.06), BP(J, -0.13, 0.0), BP(J, -0.16, -0.16),
    BP(J, -0.05, -0.175), BP(J, 0.0, -0.15), BP(J, 0.05, -0.175), BP(J, 0.16, -0.16), BP(J, 0.13, 0.0), BP(J, 0.122, 0.06), BP(J, 0.15, 0.13), BP(J, 0.17, 0.22), BP(J, 0.15, 0.29), BP(J, 0, 0.305)];
  mat(pts, DOOM.green, 'cloth', {
    smooth: 0.5, lw: 2.8, tex: () => {
      crease([BP(J, 0.0, -0.01), BP(J, 0.005, -0.08), BP(J, 0.0, -0.15)], 0.45, 0.009 * s);       // skirt split
      crease([BP(J, -0.08, -0.02), BP(J, -0.1, -0.1), BP(J, -0.12, -0.16)], 0.3, 0.007 * s);
      crease([BP(J, 0.07, -0.02), BP(J, 0.09, -0.1), BP(J, 0.11, -0.16)], 0.3, 0.007 * s);
      crease([BP(J, -0.07, 0.2), BP(J, -0.03, 0.15), BP(J, 0.02, 0.17)], 0.25, 0.007 * s);           // pectoral fold
      crease([BP(J, -0.1, 0.12), BP(J, -0.05, 0.085), BP(J, 0.03, 0.09)], 0.22, 0.006 * s);
    },
  });
  // belt with pouches and a brass buckle
  const b = [BP(J, -0.135, 0.035), BP(J, 0.135, 0.035), BP(J, 0.132, -0.012), BP(J, -0.133, -0.012)];
  mat(b, DOOM.leather, 'leather', { lw: 2.4 });
  for (const u of [-0.1, -0.065, 0.07]) { const c = BP(J, u, 0.0); mat([[c[0] - 0.014 * s, c[1] - 0.012 * s], [c[0] + 0.014 * s, c[1] - 0.012 * s], [c[0] + 0.013 * s, c[1] + 0.028 * s], [c[0] - 0.013 * s, c[1] + 0.028 * s]], shade(DOOM.leather, 0.06), 'leather', { lw: 2, smooth: 0.3 }); }
  const bk = BP(J, 0.0, 0.012); mat(() => ell(bk[0], bk[1], 0.024 * s, 0.02 * s), DOOM.gold, 'gold', { bb: [bk[0] - 0.025 * s, bk[1] - 0.02 * s, bk[0] + 0.025 * s, bk[1] + 0.02 * s] });
  ell(bk[0], bk[1], 0.011 * s, 0.009 * s); ctx.fillStyle = shade(DOOM.gold, -0.45); ctx.fill();
}
function doomHood(J, part) {
  const s = J.s, h = J.headC, a = J.headA, f = J.f;
  const HS = 1.22, Hp = (x, y) => add(h, rot([x * s * f * HS, y * s * HS], a * 0.7));
  if (part === 'back') {
    // cowl: wraps the head and drapes over shoulders & chest
    const pts = [Hp(-0.01, -0.108), Hp(0.06, -0.092), Hp(0.084, -0.03), Hp(0.075, 0.05), BP(J, 0.22, 0.29), BP(J, 0.25, 0.2), BP(J, 0.2, 0.17), BP(J, 0.1, 0.165), BP(J, 0.0, 0.15), BP(J, -0.1, 0.165), BP(J, -0.2, 0.17), BP(J, -0.255, 0.2), BP(J, -0.225, 0.3), Hp(-0.08, 0.05), Hp(-0.088, -0.03), Hp(-0.07, -0.085)];
    mat(pts, DOOM.green, 'cloth', { smooth: 0.9, lw: 2.8, tex: () => { crease([BP(J, -0.16, 0.25), BP(J, -0.08, 0.22), BP(J, -0.02, 0.2)], 0.3, 0.008 * s); crease([BP(J, 0.14, 0.25), BP(J, 0.07, 0.22)], 0.25, 0.007 * s); crease([Hp(-0.05, 0.07), BP(J, -0.04, 0.24), BP(J, 0.0, 0.19)], 0.28, 0.007 * s); } });
    // hood opening: deep shadow around the mask
    ctx.save(); const c = Hp(0.012, 0.005);
    ctx.fillStyle = rg(c[0], c[1], 0.02 * s, 0.07 * s, [[0, '#050507'], [0.7, '#0b0f0c'], [1, 'rgba(10,25,14,0)']]);
    ell(c[0], c[1], 0.064 * s, 0.083 * s, a * 0.7); ctx.fill(); ctx.restore();
  } else {
    // hood rim highlight over the forehead (front edge of the hood)
    const pts = [Hp(-0.075, -0.02), Hp(-0.06, -0.085), Hp(0.0, -0.103), Hp(0.06, -0.085), Hp(0.075, -0.02), Hp(0.058, -0.06), Hp(0.0, -0.08), Hp(-0.052, -0.06)];
    mat(pts, DOOM.greenL, 'cloth', { smooth: 0.9, lw: 2.2 });
  }
}
function doomMask(J, o = {}) {
  const s = J.s, h = J.headC, a = J.headA, f = J.f, tq = 0.22;   // 3/4 shift of the features toward the facing side
  const HS = 1.22, M = (x, y) => add(h, rot([(x + tq * 0.05) * s * f * HS, y * s * HS], a * 0.7));
  // face plate (wider brow, tapering jaw, squared chin)
  const plate = [M(-0.05, -0.06), M(-0.012, -0.07), M(0.04, -0.064), M(0.056, -0.03), M(0.054, 0.015), M(0.044, 0.05), M(0.02, 0.072), M(-0.008, 0.075), M(-0.034, 0.064), M(-0.05, 0.035), M(-0.058, -0.01), M(-0.058, -0.04)];
  mat(plate, DOOM.steel, 'metal', { smooth: 0.55, lw: 2.6, axis: Math.PI / 2, rimW: 0.006 * s, tex: () => {
    // facets: darker side plane on the far cheek
    ctx.fillStyle = 'rgba(20,24,30,0.28)'; P([M(0.02, -0.06), M(0.056, -0.03), M(0.054, 0.015), M(0.044, 0.05), M(0.02, 0.072), M(0.024, 0.02)]); ctx.fill();
    ctx.fillStyle = lg(...M(0, -0.03), ...M(0, -0.005), [[0, 'rgba(0,0,0,0.42)'], [1, 'rgba(0,0,0,0)']]); P([M(-0.06, -0.03), M(0.06, -0.03), M(0.06, -0.002), M(-0.06, -0.002)]); ctx.fill();
    ctx.fillStyle = lg(...M(0, 0.03), ...M(0, 0.078), [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.35)']]); P([M(-0.06, 0.03), M(0.06, 0.03), M(0.06, 0.08), M(-0.06, 0.08)]); ctx.fill();
    // nose ridge
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 0.005 * s; ctx.beginPath(); ctx.moveTo(...M(0.012, -0.03)); ctx.lineTo(...M(0.014, 0.022)); ctx.stroke();
    ctx.strokeStyle = 'rgba(15,18,24,0.55)'; ctx.lineWidth = 0.004 * s; ctx.beginPath(); ctx.moveTo(...M(0.02, -0.03)); ctx.lineTo(...M(0.024, 0.024)); ctx.lineTo(...M(0.012, 0.03)); ctx.stroke();
    // cheek seams
    ctx.strokeStyle = 'rgba(15,18,24,0.5)'; ctx.lineWidth = 0.003 * s;
    ctx.beginPath(); ctx.moveTo(...M(-0.05, 0.0)); ctx.quadraticCurveTo(...M(-0.035, 0.03), ...M(-0.03, 0.062)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(...M(0.05, 0.0)); ctx.quadraticCurveTo(...M(0.04, 0.03), ...M(0.034, 0.058)); ctx.stroke();
  } });
  // heavy brow ridge
  mat([M(-0.056, -0.034), M(-0.02, -0.044), M(0.006, -0.035), M(0.03, -0.044), M(0.056, -0.034), M(0.054, -0.022), M(0.03, -0.028), M(0.008, -0.018), M(-0.016, -0.028), M(-0.056, -0.02)], shade(DOOM.steel, 0.06), 'metal', { lw: 2, smooth: 0.4, axis: 0 });
  // eye slits (with the eyes glowing faintly behind)
  const eg = o.eyes ?? 0.35;
  for (const [x0, x1] of [[-0.044, -0.008], [0.017, 0.047]]) {
    P([M(x0, -0.019), M(x1, -0.014), M(x1 - 0.002, -0.004), M(x0 + 0.002, -0.008)]); ctx.fillStyle = '#07080a'; ctx.fill();
    if (eg > 0) { const c = M((x0 + x1) / 2, -0.011); glow(c[0], c[1], 0.03 * s * (0.6 + eg), o.eyeC || '#7dff9a', 0.55 * eg); ell(c[0], c[1], 0.007 * s, 0.003 * s); ctx.fillStyle = rgba(o.eyeC || '#bfffcc', 0.8 * eg); ctx.fill(); }
  }
  // mouth slit with grille
  P([M(-0.028, 0.04), M(0.034, 0.042), M(0.033, 0.049), M(-0.027, 0.047)]); ctx.fillStyle = '#08090b'; ctx.fill();
  ctx.strokeStyle = shade(DOOM.steel, -0.1); ctx.lineWidth = 0.0035 * s;
  for (let k = 0; k < 7; k++) { const x = -0.024 + k * 0.009; ctx.beginPath(); ctx.moveTo(...M(x, 0.039)); ctx.lineTo(...M(x, 0.05)); ctx.stroke(); }
  // rivets at temples and jaw
  for (const [x, y] of [[-0.05, -0.05], [0.05, -0.05], [-0.046, 0.04], [0.046, 0.04]]) { const r = M(x, y); rivet(r[0], r[1], 0.0045 * s); }
  if (o.hot) { // red-hot mask (forged & put on)
    ctx.save(); smoothPath(plate, true, 0.55); ctx.clip(); ctx.globalCompositeOperation = 'screen'; const c = M(0, 0); ctx.fillStyle = rg(c[0], c[1], 0, 0.09 * s, [[0, rgba('#ffd36a', o.hot)], [0.5, rgba('#ff5a1a', o.hot * 0.85)], [1, rgba('#a01a05', o.hot * 0.6)]]); ctx.fillRect(c[0] - 0.1 * s, c[1] - 0.1 * s, 0.2 * s, 0.2 * s); ctx.restore();
    glow(M(0, 0)[0], M(0, 0)[1], 0.16 * s, '#ff6a1a', 0.5 * o.hot);
  }
}
function drawDoom(ch, J) {
  const o = ch.o || {}, s = J.s;
  groundShadow(J.hip[0], J.ground, 0.2 * s);
  doomCape(J);
  doomArm(J, J.shF, J.elF, J.wrF, true, J.p.hand);
  doomLeg(J, J.hpF, J.knF, J.anF, true);
  doomLeg(J, J.hpN, J.knN, J.anN, false);
  doomTorso(J);
  mat(limbPoly(J.shN, J.elN, [0.054 * s, 0.052 * s, 0.042 * s], 0.1), DOOM.steel, 'metal', { lw: 2.6 });
  doomHood(J, 'back');
  doomMask(J, o);
  doomHood(J, 'front');
  if (ch.hold) ch.hold(J);
  doomArm(J, J.shN, J.elN, J.wrN, false, J.p.hand);
  if (ch.holdFront) ch.holdFront(J);
}
