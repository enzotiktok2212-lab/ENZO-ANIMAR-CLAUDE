// Flat-vector person in profile (realistic ~7.5-head proportions, curves, tapered limbs, hair with secondary motion).
// Local units: height ≈ 1000, hip at (0,0), y down. Angles in radians from straight down, positive = forward (facing).
const BODY = { thigh: 240, shin: 222, upper: 172, fore: 150, torso: 300, neck: 40, ankle: 18 };
const POSE0 = { lean: 0, head: 0, hN: 0, kN: 0, hF: 0, kF: 0, sN: 0.05, eN: 0.12, sF: -0.05, eF: 0.12, fist: 0 };
function P(o) { return Object.assign({}, POSE0, o); }
function mixPose(a, b, k) { const o = {}; for (const key in POSE0) o[key] = lerp(a[key] ?? POSE0[key], b[key] ?? POSE0[key], k); return o; }
// keyed pose timeline: [[t, pose, easeFn?], ...]
function poseAt(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, p0] = keys[i], [t1, p1, e] = keys[i + 1];
    if (t < t1) { const k = (t - t0) / (t1 - t0); return mixPose(p0, p1, (e || ease)(k)); }
  }
  return keys[keys.length - 1][1];
}
// named poses
const PS = {
  stand: P({}),
  standRelax: P({ sN: 0.08, eN: 0.25, sF: -0.06, eF: 0.2, hF: 0.06, kF: 0.12 }),
  tired: P({ lean: 0.12, head: 0.32, sN: 0.02, eN: 0.05, sF: 0.0, eF: 0.05 }),
  sitChair: P({ hN: 1.5, kN: 1.45, hF: 1.42, kF: 1.35, sN: 0.55, eN: 0.95, sF: 0.5, eF: 1.0, lean: 0.08 }),
  sitType: P({ hN: 1.5, kN: 1.4, hF: 1.45, kF: 1.3, sN: 0.75, eN: 0.85, sF: 0.7, eF: 0.9, lean: 0.14, head: 0.05 }),
  sitChin: P({ hN: 1.5, kN: 1.4, hF: 1.45, kF: 1.3, sN: 0.55, eN: 2.55, sF: 0.7, eF: 0.9, lean: 0.2, head: -0.12 }),
  sitSlump: P({ hN: 1.45, kN: 1.5, hF: 1.4, kF: 1.45, sN: 0.25, eN: 0.6, sF: 0.2, eF: 0.6, lean: 0.35, head: 0.4 }),
  sitHeadDesk: P({ hN: 1.5, kN: 1.4, hF: 1.45, kF: 1.35, sN: 0.9, eN: 0.9, sF: 0.85, eF: 1.0, lean: 0.62, head: 0.55 }),
  sitPhone: P({ hN: 1.5, kN: 1.45, hF: 1.42, kF: 1.35, sN: 0.35, eN: 1.75, sF: 0.3, eF: 1.6, lean: 0.12, head: 0.38 }),
  sitRub: P({ hN: 1.5, kN: 1.45, hF: 1.42, kF: 1.35, sN: 0.85, eN: 2.45, sF: 0.8, eF: 2.4, lean: 0.25, head: 0.25 }),
  sitWindow: P({ hN: 1.5, kN: 1.5, hF: 1.45, kF: 1.45, sN: 0.4, eN: 1.1, sF: 0.35, eF: 1.2, lean: -0.05, head: -0.1 }),
  sitHug: P({ hN: 1.5, kN: 1.5, hF: 1.45, kF: 1.45, sN: 0.35, eN: 1.5, sF: 0.6, eF: 1.3, lean: -0.12, head: -0.25 }),
  phoneLook: P({ sN: 0.35, eN: 1.8, sF: 0.25, eF: 1.75, head: 0.38, lean: 0.05 }),
  phoneOne: P({ sN: 0.3, eN: 1.85, sF: -0.05, eF: 0.15, head: 0.35, lean: 0.04 }),
  touchEar: P({ sN: 0.25, eN: 2.65, sF: -0.05, eF: 0.15, head: -0.05 }),
  bothEars: P({ sN: 0.3, eN: 2.7, sF: 0.25, eF: 2.6, head: -0.08 }),
  holdUp: P({ sN: 0.4, eN: 0.0, sF: 0.0, eF: 0.15 }),
  touchMirror: P({ sN: 1.45, eN: 0.25, sF: 0.0, eF: 0.15, lean: 0.05 }),
  toast: P({ sN: 1.1, eN: 1.3, sF: 0.1, eF: 0.4, head: -0.1, lean: -0.05 }),
  laugh: P({ sN: 0.4, eN: 1.4, sF: 0.3, eF: 1.5, head: -0.3, lean: -0.12 }),
  wave: P({ sN: 2.4, eN: 0.6, sF: 0.0, eF: 0.2, head: -0.05 }),
  armsOpen: P({ sN: 1.2, eN: 0.25, sF: 1.0, eF: 0.3, head: -0.25, lean: -0.08 }),
  dance1: P({ sN: 2.7, eN: 0.35, sF: 1.6, eF: 0.9, hN: 0.35, kN: 0.5, hF: -0.1, kF: 0.1, lean: -0.1, head: -0.2 }),
  dance2: P({ sN: 1.0, eN: 1.6, sF: 2.6, eF: 0.4, hN: -0.1, kN: 0.15, hF: 0.4, kF: 0.6, lean: 0.06, head: 0.1 }),
  sing: P({ sN: 0.9, eN: 1.9, sF: 1.9, eF: 0.3, head: -0.35, lean: -0.1 }),
  kneel: P({ hN: 1.45, kN: 1.5, hF: -0.35, kF: 2.6, sN: 0.9, eN: 0.6, sF: 0.6, eF: 0.8, lean: 0.05, head: -0.15 }),
  lieSide: P({ hN: 0.55, kN: 0.9, hF: 0.45, kF: 0.8, sN: 1.1, eN: 1.2, sF: 0.9, eF: 1.5, lean: 0, head: 0.05 }),
  lieBack: P({ hN: 0.05, kN: 0.1, hF: 0.15, kF: 0.35, sN: 0.15, eN: 0.3, sF: 0.1, eF: 0.5, head: -0.1 }),
  bench: P({ hN: 1.45, kN: 1.35, hF: 1.4, kF: 1.3, sN: 0.45, eN: 0.9, sF: 0.4, eF: 0.95, lean: 0.25, head: 0.35 }),
};
function walkPose(ph, amp = 1, run = 0) {
  const s = Math.sin(ph), c = Math.cos(ph), a = amp * (0.42 + run * 0.25);
  return P({
    hN: a * s, kN: Math.max(0, -c) * (0.75 + run * 0.6) * amp + 0.06, hF: -a * s, kF: Math.max(0, c) * (0.75 + run * 0.6) * amp + 0.06,
    sN: -0.38 * s * amp * (1 + run), eN: 0.3 + 0.2 * amp + run * 0.9, sF: 0.38 * s * amp * (1 + run), eF: 0.3 + 0.2 * amp + run * 0.9,
    lean: 0.04 + run * 0.2, head: 0.02,
  });
}
// characters
const CAST = {
  bia: { skin: '#e7b393', hair: '#3a2420', hairHi: '#5b3a30', top: '#e48a62', top2: '#c9714f', pants: '#2f3550', shoes: '#ece6f2', phones: 1, long: 1, fem: 1, bun: 0 },
  biaHome: { skin: '#e7b393', hair: '#3a2420', hairHi: '#5b3a30', top: '#b9a7d9', top2: '#9c8bbd', pants: '#4b3f6b', shoes: '#d6cbe6', phones: 1, long: 1, fem: 1 },
  biaWork: { skin: '#e7b393', hair: '#3a2420', hairHi: '#5b3a30', top: '#f0c34e', top2: '#d4a73a', pants: '#2b2f45', shoes: '#2a2230', phones: 0, long: 1, fem: 1 },
  biaBed: { skin: '#e7b393', hair: '#3a2420', hairHi: '#5b3a30', top: '#c6b2e8', top2: '#a893cf', pants: '#c6b2e8', shoes: '#e7b393', phones: 1, long: 1, fem: 1, bare: 1 },
  leo: { skin: '#a8724f', hair: '#1d1512', hairHi: '#33241d', top: '#6c8fd8', top2: '#5574b8', pants: '#3a3340', shoes: '#f2efe9', fem: 0, short: 1, beard: 1 },
  caio: { skin: '#f0c7a6', hair: '#c79a5b', hairHi: '#dcb57a', top: '#d9585c', top2: '#b9474b', pants: '#2b3a4a', shoes: '#3a2a2a', fem: 0, short: 1 },
  lara: { skin: '#7a4c35', hair: '#160e0c', hairHi: '#2b1c16', top: '#4fb39a', top2: '#3e927e', pants: '#2c2240', shoes: '#f0e9f5', fem: 1, curly: 1 },
  nina: { skin: '#f3d0b5', hair: '#a54b3a', hairHi: '#c96a52', top: '#f2e6d8', top2: '#d8c8b6', pants: '#5a4a7a', shoes: '#2a2230', fem: 1, long: 1, bun: 1 },
  ze: { skin: '#c48b66', hair: '#5a5560', hairHi: '#78727e', top: '#7a6a5a', top2: '#64574a', pants: '#2e2a36', shoes: '#1f1a22', fem: 0, short: 1, beard: 1, old: 1 },
  ana2: { skin: '#d9a07d', hair: '#2a1c18', hairHi: '#43302a', top: '#6a5acd', top2: '#5747ad', pants: '#262033', shoes: '#ece6f2', fem: 1, long: 1 },
  boss: { skin: '#e2b08e', hair: '#2a2420', hairHi: '#443a34', top: '#3c4660', top2: '#2f374c', pants: '#2a2e3c', shoes: '#141018', fem: 0, short: 1, tie: 1 },
};
const GHOST = { skin: '#e6d8ff', hair: '#b996ff', hairHi: '#d4bfff', top: '#cdb6ff', top2: '#b59bf5', pants: '#a688f0', shoes: '#e9ddff', ghost: 1 };
function ghostOf(c) { return Object.assign({}, c, GHOST, { phones: c.phones && 0 }); }

// draw person. o: {x, y (ground or hip), scale (px per 1000 units), f (±1), pose, t, mode:'stand'|'hip', rot, blink, mouth, eyes, phone, hairWind}
function drawPerson(c, o) {
  const p = o.pose, f = o.f || 1, s = (o.scale || 600) / 1000, t = o.t || 0;
  const dir = (a) => [f * Math.sin(a), Math.cos(a)];
  // leg chains in local units (hip at 0,0)
  const leg = (hA, kA) => { const [ax, ay] = dir(hA), [bx, by] = dir(hA - kA); const knee = [ax * BODY.thigh, ay * BODY.thigh]; const ank = [knee[0] + bx * BODY.shin, knee[1] + by * BODY.shin]; return { knee, ank, shinA: hA - kA }; };
  const LN = leg(p.hN, p.kN), LF = leg(p.hF, p.kF);
  let hipY = 0;
  if ((o.mode || 'stand') === 'stand') hipY = -(Math.max(LN.ank[1], LF.ank[1]) + BODY.ankle);
  ctx.save();
  ctx.translate(o.x, o.y); ctx.scale(s, s);
  if (o.rot) ctx.rotate(o.rot);
  ctx.translate(0, hipY);
  const [tx, ty] = [f * Math.sin(p.lean), -Math.cos(p.lean)];
  const neck = [tx * BODY.torso, ty * BODY.torso];
  const sh = [tx * (BODY.torso - 22), ty * (BODY.torso - 22)];
  const arm = (sA, eA, side) => { const a = sA + p.lean * 0.6, [ax, ay] = dir(a), [bx, by] = dir(a + eA); const o2 = side * 6; const S = [sh[0] + o2 * f, sh[1]]; const el = [S[0] + ax * BODY.upper, S[1] + ay * BODY.upper]; const wr = [el[0] + bx * BODY.fore, el[1] + by * BODY.fore]; return { S, el, wr, foreA: a + eA }; };
  const AN = arm(p.sN, p.eN, 1), AF = arm(p.sF, p.eF, -1);
  const headA = p.lean + p.head;
  const hc = [neck[0] + f * Math.sin(p.lean) * BODY.neck + f * Math.sin(headA) * 62, neck[1] - Math.cos(p.lean) * BODY.neck - Math.cos(headA) * 62];
  const g = c.ghost;
  const far = (col) => (g ? mix(col, '#8f6be0', 0.25) : shade(col, 0.28));
  const sway = (o.hairWind || 0) + Math.sin(t * 2.1) * 0.04 + noise1(t * 0.9 + 3) * 0.05;
  // --- back hair (behind everything)
  if (c.long && !c.bun) drawLongHairBack(c, hc, headA, f, sway, p);
  if (c.curly) { for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.42; circ(hc[0] - f * 20 + Math.cos(a) * 70, hc[1] + Math.sin(a) * 66 - 4, 34, c.hair); } }
  // --- far arm & leg
  drawLeg(LF, c, far, true); drawArm(AF, c, far, true, o, f);
  // --- torso + near leg
  drawLeg(LN, c, (x) => x, false);
  drawTorso(c, neck, p, f);
  // --- head
  drawHead(c, hc, headA, f, o, t, sway);
  // --- near arm (front)
  drawArm(AN, c, (x) => x, false, o, f);
  ctx.restore();
  // world positions of hands for props
  const toW = (pt) => { let x = pt[0], y = pt[1] + hipY; if (o.rot) { const cs = Math.cos(o.rot), sn = Math.sin(o.rot); [x, y] = [x * cs - y * sn, x * sn + y * cs]; } return [o.x + x * s, o.y + y * s]; };
  return { handN: toW(AN.wr), handF: toW(AF.wr), head: toW(hc), neck: toW(neck), hip: toW([0, 0]) };
}
function drawLeg(L, c, col, isFar) {
  // pants: thigh + shin
  const pc = col(c.pants);
  if (c.bare) { limb(0, 0, L.knee[0], L.knee[1], 92, 66, pc); limb(L.knee[0], L.knee[1], L.ank[0], L.ank[1], 64, 40, col(c.skin)); }
  else { limb(0, 0, L.knee[0], L.knee[1], 96, 70, pc); limb(L.knee[0], L.knee[1], L.ank[0], L.ank[1], 68, 50, pc); }
  // shoe
  const sc = col(c.shoes);
  const toeX = L.ank[0] + (c.bare ? 52 : 64) * dirSign(), toeY = L.ank[1] + 16;
  ctx.beginPath(); ctx.moveTo(L.ank[0] - 26 * dirSign(), L.ank[1] - 14); ctx.quadraticCurveTo(L.ank[0] - 34 * dirSign(), L.ank[1] + 24, L.ank[0] - 14 * dirSign(), L.ank[1] + 26);
  ctx.lineTo(toeX, toeY + 10); ctx.quadraticCurveTo(toeX + 14 * dirSign(), toeY - 2, toeX - 8 * dirSign(), toeY - 18); ctx.lineTo(L.ank[0] + 10 * dirSign(), L.ank[1] - 18); ctx.closePath();
  ctx.fillStyle = c.bare ? col(c.skin) : sc; ctx.fill();
  if (!c.bare && !c.ghost) limb(L.ank[0] - 30 * dirSign(), L.ank[1] + 24, toeX + 4 * dirSign(), toeY + 8, 8, 8, shade(sc, 0.3));
}
let _DIRS = 1; function dirSign() { return _DIRS; }
function drawArm(A, c, col, isFar, o, f) {
  const tc = col(c.top), tc2 = col(c.top2), sk = col(c.skin);
  limb(A.S[0], A.S[1], A.el[0], A.el[1], c.fem ? 58 : 66, c.fem ? 48 : 54, tc);
  limb(A.el[0], A.el[1], A.wr[0] - (A.wr[0] - A.el[0]) * 0.12, A.wr[1] - (A.wr[1] - A.el[1]) * 0.12, c.fem ? 48 : 54, c.fem ? 42 : 46, tc2);
  // hand
  const ang = A.foreA; const hx2 = A.wr[0] + f * Math.sin(ang) * 26, hy2 = A.wr[1] + Math.cos(ang) * 26;
  limb(A.wr[0] - f * Math.sin(ang) * 10, A.wr[1] - Math.cos(ang) * 10, hx2, hy2, c.fem ? 34 : 38, c.fem ? 26 : 30, sk);
  ell(A.wr[0] + f * Math.sin(ang) * 12 + f * Math.cos(ang) * 8, A.wr[1] + Math.cos(ang) * 12 - Math.sin(ang) * 8, 12, 9, sk, -f * ang);
  // cuff
  limb(A.wr[0] - f * Math.sin(ang) * 30, A.wr[1] - Math.cos(ang) * 30, A.wr[0] - f * Math.sin(ang) * 14, A.wr[1] - Math.cos(ang) * 14, c.fem ? 46 : 52, c.fem ? 46 : 52, shade(tc2, 0.1));
  if (!isFar && o.phone && o.phone.hand !== 'far') drawPhoneInHand(hx2, hy2, ang, f, o.phone);
  if (isFar && o.phone && o.phone.hand === 'far') drawPhoneInHand(hx2, hy2, ang, f, o.phone);
  if (!isFar && o.glass) drawGlass(hx2, hy2 - 10, o.glass);
}
function drawPhoneInHand(x, y, ang, f, ph) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-f * ang + (ph.tilt || 0) + f * 0.9);
  fillRR(-16, -40, 32, 62, 7, '#1b1626');
  fillRR(-13, -36, 26, 54, 5, ph.lit === 0 ? '#2b2440' : '#cfc0ff');
  if (ph.lit !== 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(0, -8, 0, 140, [[0, 'rgba(190,170,255,0.35)'], [1, 'rgba(190,170,255,0)']]); ctx.fillRect(-140, -150, 280, 280); }
  ctx.restore();
}
function drawGlass(x, y, g) {
  ctx.save(); ctx.translate(x, y);
  poly([-18, -50, 18, -50, 14, 14, -14, 14], 'rgba(230,220,255,0.35)');
  poly([-16, -26, 16, -26, 13, 12, -13, 12], g.c || '#f2b632');
  rect(-16, -30, 32, 6, '#fff7e0');
  ctx.restore();
}
function drawTorso(c, neck, p, f) {
  // body outline along torso axis: front/back offsets (units) at fractions u
  const ax = neck[0], ay = neck[1];
  const L = Math.hypot(ax, ay), ux = ax / L, uy = ay / L, nx = -uy * f, ny = ux * f; // n points "forward"
  const fr = c.fem ? [[0, 62], [0.18, 58], [0.42, 48], [0.66, 74], [0.82, 66], [1, 34]] : [[0, 60], [0.2, 58], [0.45, 60], [0.7, 68], [0.86, 62], [1, 38]];
  const bk = c.fem ? [[0, 70], [0.2, 58], [0.45, 46], [0.7, 56], [0.9, 52], [1, 34]] : [[0, 62], [0.25, 56], [0.5, 56], [0.75, 62], [0.92, 56], [1, 38]];
  const pt = (u, d, side) => [ux * L * u + nx * d * side, uy * L * u + ny * d * side];
  const path = () => {
    ctx.beginPath();
    const F = fr.map(([u, d]) => pt(u, d, 1)), B = bk.map(([u, d]) => pt(u, d, -1)).reverse();
    const all = [...F, ...B];
    ctx.moveTo(all[0][0], all[0][1]);
    for (let i = 1; i < all.length; i++) { const a = all[i - 1], b = all[i]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    ctx.closePath();
  };
  // pants hip block
  if (!c.bare) { ctx.save(); path(); ctx.clip(); ctx.fillStyle = c.pants; ctx.fillRect(-300, -60, 600, 200); ctx.restore(); }
  // top (sweater) – covers from slightly below hip
  ctx.save(); path(); ctx.clip();
  ctx.fillStyle = c.top; ctx.fillRect(-400, -500, 800, 470 + (c.bare ? 120 : 0));
  // hem
  if (!c.bare) { ctx.fillStyle = c.top2; const h = pt(0.1, 0, 1); ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(Math.atan2(uy, ux) + PI / 2); ctx.fillRect(-120, -14, 240, 16); ctx.restore(); }
  // soft shading: back side darker, top light
  const b0 = pt(0.5, 70, -1), b1 = pt(0.5, 70, 1);
  ctx.fillStyle = lg(b0[0], b0[1], b1[0], b1[1], [[0, rgba('#120a24', c.ghost ? 0.05 : 0.28)], [0.45, 'rgba(0,0,0,0)'], [1, rgba('#ffffff', c.ghost ? 0.1 : 0.06)]]);
  ctx.fillRect(-400, -500, 800, 600);
  if (c.tie && !c.ghost) { const a = pt(0.95, 34, 1), b = pt(0.45, 54, 1); limb(a[0], a[1], b[0], b[1], 14, 22, '#a33a3a'); }
  // rib/knit lines on the sweater
  if (!c.ghost) { ctx.strokeStyle = rgba('#000000', 0.07); ctx.lineWidth = 3; for (let u = 0.25; u < 0.9; u += 0.22) { const a = pt(u, 70, 1), b = pt(u + 0.04, 60, -1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
  ctx.restore();
  // neck
  const nk = pt(1, 0, 1); limb(nk[0] - nx * 6, nk[1] - ny * 6, nk[0] + ux * 46, nk[1] + uy * 46, 40, 36, c.skin);
  // collar
  limb(nk[0] - nx * 30, nk[1] - ny * 30, nk[0] + nx * 26, nk[1] + ny * 26, 18, 18, c.top2);
}
function drawLongHairBack(c, hc, ha, f, sway, p) {
  // long hair falling behind the head down to the shoulder blades, with sway
  const bx = hc[0] - f * 40, by = hc[1] - 30;
  const len = 230, sw = sway * 120 - f * 10 + Math.sin(p.lean) * -40 * f;
  ctx.beginPath();
  ctx.moveTo(hc[0] + f * 30, hc[1] - 70);
  ctx.quadraticCurveTo(bx - f * 95, by - 40, bx - f * 78 + sw * 0.4, by + len * 0.45);
  ctx.quadraticCurveTo(bx - f * 66 + sw, by + len * 0.9, bx - f * 30 + sw, by + len);
  ctx.quadraticCurveTo(bx + f * 10 + sw * 0.6, by + len * 0.7, bx + f * 26, by + len * 0.2);
  ctx.lineTo(hc[0] + f * 10, hc[1] + 10);
  ctx.closePath(); ctx.fillStyle = c.hair; ctx.fill();
  // strand highlight
  ctx.strokeStyle = c.hairHi; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(bx - f * 52, by + 10); ctx.quadraticCurveTo(bx - f * 66 + sw * 0.6, by + len * 0.55, bx - f * 40 + sw, by + len * 0.85); ctx.stroke();
}
function drawHead(c, hc, ha, f, o, t, sway) {
  ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate(f * ha * 0.85); ctx.scale(f, 1);
  const sk = c.skin;
  // skull + jaw (facing +x)
  ell(-4, -6, 60, 70, sk);
  ctx.beginPath(); ctx.moveTo(-30, 30); ctx.quadraticCurveTo(-6, 72, 30, 64); ctx.quadraticCurveTo(52, 58, 56, 40); ctx.lineTo(58, 10); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fillStyle = sk; ctx.fill();
  // nose & lips profile
  ctx.beginPath(); ctx.moveTo(52, -14); ctx.quadraticCurveTo(72, 10, 68, 16); ctx.quadraticCurveTo(64, 20, 56, 20); ctx.closePath(); ctx.fill();
  if (!c.ghost) {
    // cheek
    circ(30, 26, 14, rgba('#ff7d7d', 0.16));
    // eye
    const bl = o.blink ?? (((t * 0.37 + (o.seed || 0)) % 1) > 0.965 ? 1 : 0);
    const eyeC = '#1d1424';
    if (o.eyes === 'closed' || bl) { ctx.strokeStyle = eyeC; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(36, -4, 9, 0.2, PI - 0.2); ctx.stroke(); }
    else { ell(37, -6, 6.5, 8.5, eyeC); circ(39, -9, 2.2, '#ffffff'); ctx.strokeStyle = eyeC; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(30, -14); ctx.quadraticCurveTo(38, -17, 46, -13); ctx.stroke(); }
    // brow
    ctx.strokeStyle = shade(c.hair, 0.1); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(26, -26 + (o.browUp || 0)); ctx.quadraticCurveTo(38, -31 + (o.browUp || 0), 50, -26); ctx.stroke();
    // mouth
    ctx.strokeStyle = '#8a4a4a'; ctx.lineWidth = 3.5;
    const m = o.mouth || 'neutral';
    ctx.beginPath();
    if (m === 'smile') { ctx.moveTo(44, 38); ctx.quadraticCurveTo(52, 44, 60, 36); }
    else if (m === 'open') { ell(56, 40, 6, 7 + Math.abs(Math.sin(t * 12)) * 3, '#5a2a30'); }
    else if (m === 'sad') { ctx.moveTo(46, 42); ctx.quadraticCurveTo(52, 37, 59, 41); }
    else { ctx.moveTo(47, 39); ctx.lineTo(59, 39); }
    ctx.stroke();
    if (c.beard) { ctx.beginPath(); ctx.moveTo(-18, 26); ctx.quadraticCurveTo(-2, 76, 30, 68); ctx.quadraticCurveTo(54, 62, 58, 46); ctx.lineTo(44, 48); ctx.quadraticCurveTo(28, 56, 12, 40); ctx.closePath(); ctx.fillStyle = rgba(shade(c.hair, 0.1), 0.85); ctx.fill(); }
    // ear
    ell(-8, 4, 12, 16, shade(sk, 0.08));
  }
  // hair cap
  ctx.fillStyle = c.hair;
  ctx.beginPath();
  if (c.short) { ctx.moveTo(-58, 14); ctx.quadraticCurveTo(-70, -60, -10, -78); ctx.quadraticCurveTo(46, -86, 58, -36); ctx.quadraticCurveTo(40, -44, 24, -40); ctx.quadraticCurveTo(-10, -36, -22, -10); ctx.quadraticCurveTo(-30, 8, -40, 22); ctx.closePath(); }
  else { ctx.moveTo(-62, 40); ctx.quadraticCurveTo(-76, -64, -8, -80); ctx.quadraticCurveTo(52, -88, 60, -30); ctx.quadraticCurveTo(52, -14, 44, -20); ctx.quadraticCurveTo(30, -46, 4, -36); ctx.quadraticCurveTo(-18, -26, -24, 0); ctx.quadraticCurveTo(-30, 30, -50, 52); ctx.closePath(); }
  ctx.fill();
  if (c.bun) { circ(-50, -60, 32, c.hair); circ(-56, -66, 12, c.hairHi); }
  ctx.strokeStyle = c.hairHi; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, -50); ctx.quadraticCurveTo(-4, -76, 36, -60); ctx.stroke();
  // headphones
  if (c.phones && !o.noPhones) {
    const off = o.phonesOff || 0; // 0 on ears, 1 removed (lifted & down)
    ctx.save(); ctx.translate(-off * 18, off * 168); ctx.scale(1, 1 - off * 0.25);
    ctx.strokeStyle = '#4a3a78'; ctx.lineWidth = 15; ctx.beginPath(); ctx.arc(-6, -6, 74, PI * 1.08, PI * 1.96); ctx.stroke();
    ctx.strokeStyle = '#7d64c8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(-6, -6, 76, PI * 1.15, PI * 1.6); ctx.stroke();
    fillRR(-34, -18, 46, 58, 18, '#3c2e66'); fillRR(-28, -12, 34, 46, 14, '#8f6be0');
    const pulse = o.music ? 0.5 + 0.5 * Math.abs(Math.sin(t * 4.2)) : 0.3;
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(-11, 11, 0, 60, [[0, `rgba(190,150,255,${0.55 * pulse})`], [1, 'rgba(190,150,255,0)']]); ctx.fillRect(-80, -50, 140, 120);
    ctx.restore();
  }
  ctx.restore();
}
// Person with glow (imaginary): draws into a layer and composites additively with bloom
function drawGhost(c, o, alpha = 1, bloom = 1) {
  if (alpha <= 0.01) return;
  const L = layer('ghost'); let r; const m = ctx.getTransform();
  withCtx(L.getContext('2d'), () => { ctx.setTransform(m); r = drawPerson(ghostOf(c), o); });
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = alpha * 0.9 * bloom; ctx.filter = 'blur(22px)'; ctx.drawImage(L, 0, 0);
  ctx.globalAlpha = alpha * 0.45; ctx.filter = 'blur(4px)'; ctx.drawImage(L, 0, 0);
  ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = alpha * 0.55; ctx.drawImage(L, 0, 0);
  ctx.restore();
  return r;
}
// wrapper that keeps the foot direction sign consistent
function person(c, o) { _DIRS = o.f || 1; return o.ghost ? drawGhost(c, o, o.alpha ?? 1, o.bloom ?? 1) : drawPerson(c, o); }
