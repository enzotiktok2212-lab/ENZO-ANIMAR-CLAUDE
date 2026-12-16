// ===================== skeleton rig: proportions, poses, IK, limb shapes =====================
// A character stands at (x, y) = ground point, height s px, face = +1 (turned toward screen right) or -1.
// Poses are authored for face = +1 in units of s, relative to the ground point (y up is negative).
// "N" = near side (toward the viewer, screen-left when face=+1), "F" = far side.
const PROP = {
  man:   { hipY: 0.50, thigh: 0.245, shin: 0.235, ankle: 0.035, spine: 0.30, neck: 0.012, head: 0.128, sh: 0.125, hp: 0.085, up: 0.175, fore: 0.15, hand: 0.065, limb: 1 },
  hero:  { hipY: 0.51, thigh: 0.25, shin: 0.24, ankle: 0.035, spine: 0.295, neck: 0.04, head: 0.118, sh: 0.15, hp: 0.09, up: 0.178, fore: 0.152, hand: 0.068, limb: 1.25 },
  woman: { hipY: 0.51, thigh: 0.25, shin: 0.235, ankle: 0.035, spine: 0.285, neck: 0.02, head: 0.128, sh: 0.105, hp: 0.095, up: 0.165, fore: 0.14, hand: 0.058, limb: 0.82 },
  child: { hipY: 0.45, thigh: 0.21, shin: 0.2, ankle: 0.04, spine: 0.27, neck: 0.0, head: 0.185, sh: 0.11, hp: 0.075, up: 0.16, fore: 0.13, hand: 0.06, limb: 0.9 },
  teen:  { hipY: 0.49, thigh: 0.24, shin: 0.23, ankle: 0.035, spine: 0.29, neck: 0.012, head: 0.142, sh: 0.115, hp: 0.08, up: 0.17, fore: 0.145, hand: 0.062, limb: 0.92 },
};
const POSE0 = { hip: [0, 0], lean: 0, head: 0, fN: [-0.07, 0], fF: [0.07, 0], hN: [-0.035, 0.31], hF: [0.03, 0.31], bN: 1, bF: -1, kN: 1, kF: 1, hand: 'relax', expr: 'neutral', look: [1, 0], blink: 0, mouth: 0 };
const POSES = {
  stand: {},
  proud: { lean: -0.03, head: -0.06, fN: [-0.1, 0], fF: [0.1, 0], hN: [0.0, 0.22], hF: [-0.03, 0.22], hand: 'fist' },        // fists on hips
  fistsUp: { hN: [-0.06, -0.3], hF: [0.06, -0.3], hand: 'fist', head: -0.15, lean: -0.05 },
  point: { hF: [0.32, -0.02], bF: 1, hand: 'point', lean: 0.04 },
  pointUp: { hF: [0.12, -0.32], hand: 'point', head: -0.2 },
  reach: { hF: [0.3, 0.05], hN: [0.2, 0.08], lean: 0.08, hand: 'open' },
  cast: { hF: [0.3, -0.12], hN: [0.15, -0.05], lean: 0.05, hand: 'open', fN: [-0.12, 0], fF: [0.12, 0] },
  castUp: { hF: [0.1, -0.33], hN: [-0.12, -0.3], hand: 'open', head: -0.25, lean: -0.06 },
  armsOpen: { hN: [-0.28, 0.0], hF: [0.28, 0.0], hand: 'open', head: -0.1, fN: [-0.11, 0], fF: [0.11, 0] },
  cross: { hN: [0.2, 0.15], hF: [-0.14, 0.14], bN: 1, bF: -1, hand: 'fist' },                                                          // arms crossed
  think: { hF: [-0.03, -0.01], bF: 1, hN: [0.12, 0.13], hand: 'fist', head: 0.12 },
  walk1: { fN: [-0.17, -0.0], fF: [0.15, -0.02], hN: [0.08, 0.28], hF: [-0.1, 0.28], hip: [0, 0.012], lean: 0.05 },
  walk2: { fN: [0.15, -0.02], fF: [-0.17, 0], hN: [-0.12, 0.28], hF: [0.1, 0.28], hip: [0, 0.012], lean: 0.05 },
  run1: { fN: [-0.26, -0.03], fF: [0.22, -0.12], hN: [0.16, 0.12], hF: [-0.2, 0.18], hip: [0, 0.04], lean: 0.2, hand: 'fist', head: 0.05 },
  run2: { fN: [0.22, -0.12], fF: [-0.26, -0.03], hN: [-0.2, 0.18], hF: [0.16, 0.12], hip: [0, 0.04], lean: 0.2, hand: 'fist', head: 0.05 },
  kneel: { hip: [0.02, 0.24], fN: [-0.16, 0], fF: [0.16, 0], kN: 1, kF: 1, lean: 0.12, hN: [0.05, 0.25], hF: [0.06, 0.24], head: 0.25 },
  kneelHold: { hip: [0, 0.25], fN: [-0.2, 0], fF: [0.17, 0], lean: 0.18, hN: [0.18, 0.1], hF: [0.2, 0.06], head: 0.3, hand: 'open' },
  slump: { hip: [0, 0.32], fN: [0.18, 0], fF: [0.26, -0.01], lean: 0.35, head: 0.45, hN: [0.08, 0.24], hF: [0.12, 0.25] },
  sit: { hip: [0, 0.22], fN: [0.12, 0], fF: [0.2, 0], hN: [0.13, 0.15], hF: [0.16, 0.14], lean: -0.04 },
  throne: { hip: [0, 0.23], fN: [0.06, 0], fF: [0.17, 0], hN: [-0.12, 0.17], hF: [0.16, 0.16], lean: -0.06, head: -0.05, hand: 'fist' },
  hold: { hN: [0.14, 0.13], hF: [0.16, 0.12], hand: 'open', head: 0.15 },                       // holds something at chest
  cradle: { hN: [0.13, 0.16], hF: [0.18, 0.1], hand: 'open', head: 0.32, lean: 0.06 },
  shield: { hN: [0.1, -0.12], hF: [0.18, -0.06], hand: 'open', lean: -0.1, head: -0.1, fN: [-0.15, 0], fF: [0.08, 0] },  // recoil
  grieve: { hN: [0.07, -0.08], hF: [0.1, -0.1], hand: 'open', head: 0.35, lean: 0.12 },        // hands to face
  hammer: { hF: [0.12, -0.3], hN: [0.18, 0.12], hand: 'fist', lean: -0.05, head: 0.15 },
  mask: { hN: [0.1, -0.2], hF: [0.14, -0.19], hand: 'open', head: 0.0, lean: 0.0 },              // hands at face height
  shrug: { hN: [-0.18, 0.06], hF: [0.18, 0.06], hand: 'open', head: 0.12 },
  wave: { hF: [0.18, -0.3], hand: 'open', head: -0.05 },
  write: { hF: [0.28, -0.1], bF: 1, hN: [0.06, 0.24], hand: 'point' },
  fall: { hip: [0.02, 0.06], lean: -0.3, hN: [-0.25, -0.15], hF: [0.25, -0.2], fN: [-0.15, -0.05], fF: [0.12, 0], hand: 'open', head: -0.3 },
  float: { fN: [-0.04, 0.02], fF: [0.05, 0.03], hN: [-0.26, 0.05], hF: [0.26, 0.02], hand: 'open', head: -0.1 },
  scepter: { hF: [0.14, 0.12], bF: -1, hN: [-0.12, 0.2], hand: 'fist', head: -0.05 },
};
function pose(name, extra) { return Object.assign({}, POSE0, typeof name === 'string' ? POSES[name] : name, extra || {}); }
// blend two poses (numbers and [x,y] pairs; strings/discrete values switch at 0.5)
function blendPose(a, b, u) {
  const o = {};
  for (const k in POSE0) {
    const va = a[k], vb = b[k];
    if (Array.isArray(va)) o[k] = [lerp(va[0], vb[0], u), lerp(va[1], vb[1], u)];
    else if (typeof va === 'number') o[k] = lerp(va, vb, u);
    else o[k] = u < 0.5 ? va : vb;
  }
  return o;
}
// keys: [[t, poseName|obj, extra?], ...] in shot time → pose at ST, eased; adds breathing / sway
function animPose(keys, seed = 1, o = {}) {
  let p = pose(keys[0][1], keys[0][2]);
  for (let i = 1; i < keys.length; i++) {
    const [t, n, ex, d] = keys[i];
    const dd = d ?? 0.32;
    if (ST >= t) { const u = clamp((ST - t) / dd); p = blendPose(p, pose(n, ex), t === 0 ? 1 : EZ.back(u)); }
  }
  // idle life: breathing, weight shift, head drift
  const b = Math.sin((T + seed) * 2.1) * 0.006, sw = noise1(T * 0.9, seed) * 0.012;
  p.hip = [p.hip[0] + sw, p.hip[1] + b * (o.calm ? 0.5 : 1)];
  p.head += noise1(T * 1.1, seed + 7) * 0.07; p.lean += noise1(T * 0.9, seed + 11) * 0.025;
  p.hN = [p.hN[0] + noise1(T * 1.3, seed + 3) * 0.018, p.hN[1] + b + noise1(T * 1.2, seed + 13) * 0.015];
  p.hF = [p.hF[0] + noise1(T * 1.3, seed + 5) * 0.018, p.hF[1] + b + noise1(T * 1.2, seed + 17) * 0.015];
  // blinks every ~3 s
  const bl = ((T + seed * 1.37) % 3.1); p.blink = bl < 0.09 ? 1 : 0;
  return p;
}
// two-bone IK: from A with lengths l1,l2 toward target Tg; bend = +1/-1 picks the side of the middle joint
function ik(A, Tg, l1, l2, bend) {
  let d = dist(A, Tg); const maxd = (l1 + l2) * 0.999; let Tt = Tg;
  if (d > maxd) { Tt = add(A, mul(norm2(sub(Tg, A)), maxd)); d = maxd; }
  d = Math.max(d, Math.abs(l1 - l2) + 0.01);
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const base = ang(A, Tt);
  const m = add(A, mul([Math.cos(base + bend * a), Math.sin(base + bend * a)], l1));
  return [m, Tt];
}
// joints in screen space
function skeleton(ch, p) {
  const R = PROP[ch.prop || 'man']; R.hipY = (R.thigh + R.shin) * 0.993 + R.ankle; const s = ch.s, f = ch.face, X = (v) => [ch.x + v[0] * s * f, ch.y + v[1] * s];
  const hip = X([p.hip[0], -R.hipY + p.hip[1]]);
  const lean = p.lean * f;
  const spineV = rot([0, -R.spine * s], lean);
  const chest = add(hip, mul(spineV, 0.62));
  const neck = add(hip, spineV);
  const headA = lean + p.head * f * 0.6;
  const headC = add(neck, rot([0, -(R.neck + R.head * 0.5) * s], lean * 0.5 + p.head * f * 0.4));
  const across = rot([1, 0], lean);
  // near side is -f in x; far shoulder foreshortened
  const shN = add(neck, add(mul(across, -f * R.sh * 0.92 * s), rot([0, R.sh * 0.32 * s], lean)));
  const shF = add(neck, add(mul(across, f * R.sh * 0.68 * s), rot([0, R.sh * 0.36 * s], lean)));
  const hpN = add(hip, mul(rot([1, 0], lean * 0.3), -f * R.hp * s));
  const hpF = add(hip, mul(rot([1, 0], lean * 0.3), f * R.hp * 0.75 * s));
  const ftN = X([p.fN[0], p.fN[1] - R.ankle]), ftF = X([p.fF[0], p.fF[1] - R.ankle]);
  const [knN, anN] = ik(hpN, ftN, R.thigh * s, R.shin * s, -f * p.kN);
  const [knF, anF] = ik(hpF, ftF, R.thigh * s, R.shin * s, -f * p.kF);
  const hdN = add(shN, [p.hN[0] * s * f, p.hN[1] * s]), hdF = add(shF, [p.hF[0] * s * f, p.hF[1] * s]);
  const [elN, wrN] = ik(shN, hdN, R.up * s, R.fore * s, f * p.bN);
  const [elF, wrF] = ik(shF, hdF, R.up * s, R.fore * s, f * p.bF);
  return { R, s, f, hip, chest, neck, headC, headA, lean, shN, shF, hpN, hpF, knN, knF, anN, anF, elN, elF, wrN, wrF, p, ground: ch.y };
}
// polygon around a bone a→b with a radius profile (array of radii along the bone), bulge pushes one side
function limbPoly(a, b, prof, bulge = 0) {
  const v = sub(b, a), L = Math.hypot(v[0], v[1]) || 1, d = [v[0] / L, v[1] / L], n = perp(d), n2 = prof.length - 1;
  const left = [], right = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12, fi = t * n2, i0 = Math.floor(fi), i1 = Math.min(n2, i0 + 1), r = lerp(prof[i0], prof[i1], fi - i0);
    const bu = bulge * Math.sin(Math.PI * t) * r;
    const c = add(a, mul(v, t));
    left.push(add(c, mul(n, r + bu))); right.push(add(c, mul(n, -r + bu * 0.3)));
  }
  // round caps: around b from +n to -n through +d, around a from -n to +n through -d
  const capA = [], capB = [], r0 = prof[0], r1 = prof[n2];
  for (let i = 1; i < 6; i++) { const t = (Math.PI * i) / 6; capB.push(add(b, add(mul(n, Math.cos(t) * r1), mul(d, Math.sin(t) * r1)))); }
  for (let i = 1; i < 6; i++) { const t = (Math.PI * i) / 6; capA.push(add(a, add(mul(n, -Math.cos(t) * r0), mul(d, -Math.sin(t) * r0)))); }
  return [...left, ...capB, ...right.reverse(), ...capA];
}
// simple capsule
const capsule = (a, b, ra, rb) => limbPoly(a, b, [ra, rb]);

// ---- hands ----
function drawHand(wr, el, J, col, kind, style = 'relax', o = {}) {
  const s = J.s, R = J.R, d = norm2(sub(wr, el)), n = perp(d), L = R.hand * s, w = L * 0.42 * (R.limb > 1 ? 1.1 : 1);
  const tip = add(wr, mul(d, L));
  const mk = (pts) => mat(pts, col, kind, { lw: 2, smooth: true, rimW: 3 });
  if (style === 'fist') {
    const c = add(wr, mul(d, L * 0.45));
    mk([add(c, mul(n, w)), add(c, add(mul(d, L * 0.42), mul(n, w * 0.7))), add(c, mul(d, L * 0.5)), add(c, add(mul(d, L * 0.42), mul(n, -w * 0.8))), add(c, mul(n, -w * 1.05)), add(c, mul(d, -L * 0.42))]);
    ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1.6; for (let k = -1; k <= 1; k++) { const q = add(c, add(mul(d, L * 0.25), mul(n, k * w * 0.4))); ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + d[0] * L * 0.2, q[1] + d[1] * L * 0.2); ctx.stroke(); } ctx.restore();
    return;
  }
  // open / relax / point: palm + fingers
  const palm = [add(wr, mul(n, w * 0.8)), add(wr, add(mul(d, L * 0.55), mul(n, w * 0.95))), add(wr, add(mul(d, L * 0.6), mul(n, -w * 0.9))), add(wr, mul(n, -w * 0.75))];
  mk(palm);
  const spread = style === 'open' ? 0.22 : style === 'point' ? 0 : 0.08, curl = style === 'relax' ? 0.6 : 1;
  for (let k = 0; k < 4; k++) {
    if (style === 'point' && k > 0) continue;
    const off = (k - 1.5) / 1.5, base = add(wr, add(mul(d, L * 0.55), mul(n, off * w * 0.75)));
    const dir = rot(d, off * spread), len = L * (k === 0 || k === 3 ? 0.42 : 0.5) * curl * (style === 'point' ? 1.15 : 1);
    mk(capsule(base, add(base, mul(dir, len)), w * 0.2, w * 0.17));
  }
  const tb = add(wr, add(mul(d, L * 0.2), mul(n, w * (style === 'point' ? -0.9 : 0.95))));
  mk(capsule(tb, add(tb, mul(rot(d, style === 'point' ? -0.6 : 0.7), L * 0.38)), w * 0.22, w * 0.17));
}
