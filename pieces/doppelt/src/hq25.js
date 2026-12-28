// =====================================================================
//  hq25.js — monat: Kevin & Jonas in 2.5D, driven by a full skeleton.
//  * every joint (shoulders, elbows, hips, knees, spine lean, head tilt/turn/nod, crouch, shrug) is a spring
//    channel simulated from the start of the shot: poses are targets, the body eases in, overshoots a hair,
//    settles; forearms trail the upper arm (follow-through), the head trails the body.
//  * secondary motion on top: breathing, weight shift from foot to foot, arm sway, beat gestures and nods
//    on the stressed syllables while a character talks, blinks.
//  * limbs are ONE continuous tube each (shoulder -> soft elbow -> tapering forearm -> cuff), lit like a
//    cylinder (light from the upper left: lit side, terminator, core shadow, reflected rim), with a cast
//    shadow on the chest when an arm crosses the body; hands have a palm, four fingers and a thumb in
//    six shapes (relaxed, open, fist, point, hold, thumb).
//  char(id, x, y, s, T)  — same call as before. T.pose keys: [[t, name|obj], ...]; a pose object may set
//    la/ra [shoulder, elbow], ll/rl [hip, knee], lean, tilt, turn, nod, crouch, shrug, hl/hr (hand shape), g (talk gestures 0..1)
//    T.walk = [[t, amount]] (in-place walk cycle), T.sit = 1 (seated: thighs toward the camera), T.lie = angle.
// =====================================================================
Object.assign(LOOKS, {
  kevin: { skin: '#f0c19c', skinD: '#d39872', skinL: '#fbd9bc', hair: '#2e1f16', hairD: '#1a110b', hairL: '#5c4130',
    top: '#2c8a5a', topD: '#1b5e3c', topL: '#5cc08b', tee: '#f4f1ea', pants: '#262b3a', pantsD: '#171b26', pantsL: '#454d66',
    shoe: '#f6f6f6', shoeD: '#cfd4de', sole: '#e9e2d2', iris: '#5c7a3c', lip: '#b8605a', brow: '#24170f', kind: 'hoodie', hairKind: 'hoodie', beanie: '#18181e', badge: 'K' },
  jonas: { skin: '#f3c8a6', skinD: '#d8a07c', skinL: '#ffe0c6', hair: '#c88a3c', hairD: '#94601f', hairL: '#efc070',
    top: '#3b6fd4', topD: '#26489a', topL: '#76a1f2', tee: '#ffffff', pants: '#5a5f6e', pantsD: '#3c404c', pantsL: '#7d8394',
    shoe: '#1f1f26', shoeD: '#111116', sole: '#f2f2f2', iris: '#3d6fa8', lip: '#b85d55', brow: '#8a5622', kind: 'crew', hairKind: 'hoodie', glasses: '#17171c', stripe: '#ffd34a' },
});
Object.assign(POSES, {
  idle:     { la: [0.12, -0.14], ra: [0.12, -0.14], g: 1 },
  relax:    { la: [0.1, -0.1], ra: [0.1, -0.1], g: 0.5 },
  explain:  { la: [0.55, -1.35], ra: [0.55, -1.35], hl: 'open', hr: 'open', g: 1, lean: 0.03 },
  explainR: { la: [0.12, -0.14], ra: [0.62, -1.5], hr: 'open', g: 1 },
  explainL: { la: [0.62, -1.5], ra: [0.12, -0.14], hl: 'open', g: 1 },
  count:    { la: [0.5, -1.6], ra: [0.62, -1.7], hl: 'open', hr: 'point', g: 0.6 },
  pointR:   { la: [0.15, -0.2], ra: [1.55, -0.05], hr: 'point', lean: 0.03 },
  pointL:   { la: [1.55, -0.05], ra: [0.15, -0.2], hl: 'point', lean: 0.03 },
  pointCam: { la: [0.15, -0.2], ra: [0.9, -0.5], hr: 'point', lean: 0.06 },
  hips:     { la: [0.75, -2.15], ra: [0.75, -2.15], hl: 'fist', hr: 'fist' },
  armsCross:{ la: [0.55, -2.3], ra: [0.55, -2.35], hl: 'fist', hr: 'fist' },
  shrug:    { la: [0.6, 1.25], ra: [0.6, 1.25], hl: 'open', hr: 'open', shrug: 1, tilt: 0.12 },
  cheer:    { la: [2.35, 0.55], ra: [2.35, 0.55], hl: 'fist', hr: 'fist', crouch: -0.02 },
  fistPump: { la: [0.15, -0.2], ra: [1.2, -2.2], hr: 'fist', crouch: 0.12, lean: 0.06 },
  thumbsUp: { la: [0.15, -0.2], ra: [0.7, -1.9], hr: 'thumb' },
  wave:     { la: [0.12, -0.14], ra: [2.35, 0.55], hr: 'open' },
  headGrab: { la: [2.45, 1.75], ra: [2.45, 1.75], hl: 'open', hr: 'open', crouch: 0.08 },
  facepalm: { la: [0.12, -0.14], ra: [2.05, -4.1], hr: 'open', nod: 0.18 },
  thinkR:   { la: [0.55, -2.0], ra: [1.9, -3.95], hl: 'fist', hr: 'fist', tilt: -0.08 },
  laugh:    { la: [0.5, -1.45], ra: [0.5, -1.45], hl: 'open', hr: 'open', lean: 0.1, crouch: 0.05 },
  watchLook:{ la: [0.85, -1.85], ra: [0.12, -0.14], hl: 'fist', nod: 0.22, tilt: 0.05 },     // left wrist up in front of the chest, looking down at it
  watchShow:{ la: [1.5, -0.35], ra: [0.12, -0.14], hl: 'fist', lean: 0.04 },                // the watch held out to the other one
  watchTap: { la: [0.85, -1.85], ra: [0.7, -2.0], hl: 'fist', hr: 'point', nod: 0.2 },
  phone:    { la: [0.12, -0.14], ra: [0.7, -2.05], hr: 'hold', nod: 0.16 },
  phoneEar: { la: [0.12, -0.14], ra: [1.95, -3.95], hr: 'hold', tilt: 0.1 },
  brush:    { la: [0.12, -0.14], ra: [1.75, -3.85], hr: 'hold' },
  stretch:  { la: [2.75, 0.2], ra: [2.75, 0.2], hl: 'open', hr: 'open', lean: -0.06 },
  wheel:    { la: [0.75, -1.25], ra: [0.75, -1.25], hl: 'fist', hr: 'fist' },
  leanCar:  { la: [0.4, -0.3], ra: [0.65, -2.2], hl: 'open', hr: 'fist', lean: -0.05 },
  keys:     { la: [0.12, -0.14], ra: [1.3, -0.9], hr: 'hold' },
  toast:    { la: [0.12, -0.14], ra: [1.45, -1.6], hr: 'hold' },
  sleep:    { la: [0.2, -0.3], ra: [0.2, -0.3] },
  sneer:    { la: [0.75, -2.15], ra: [0.75, -2.15], hl: 'fist', hr: 'fist', lean: -0.05, tilt: -0.08 },
  calm:     { la: [0.3, -1.95], ra: [0.3, -1.95], hl: 'relaxed', hr: 'relaxed' },             // hands folded in front
  open:     { la: [1.0, -0.6], ra: [1.0, -0.6], hl: 'open', hr: 'open', g: 0.5 },
});
Object.assign(EMOS, {
  smug: { eye: 0.62, brow: 0.1, browA: 0.2, smile: 0.7, open: 0, wide: 1.1, asym: 1 },
  sly: { eye: 0.7, brow: 0.05, browA: 0.32, smile: 0.8, open: 0.1, wide: 1.15, asym: 1, teeth: 1 },
  focus: { eye: 0.85, brow: -0.1, browA: 0.3, smile: 0.1, open: 0, wide: 0.95 },
  proud: { eye: 0.8, brow: 0.2, browA: -0.05, smile: 0.9, open: 0.05, wide: 1.2, teeth: 1 },
  realize: { eye: 1.25, brow: 0.8, browA: -0.3, smile: -0.4, open: 0.3, wide: 0.7 },
});

// ---------------------------------------------------------------- the skeleton (springs)
const CH = ['la0', 'la1', 'ra0', 'ra1', 'll0', 'll1', 'rl0', 'rl1', 'lean', 'tilt', 'turn', 'nod', 'crouch', 'shrug', 'gl', 'gr'];
const LAG = [0.03, 0.065, 0.03, 0.065, 0, 0.01, 0, 0.01, 0, 0.045, 0.02, 0.05, 0, 0.02, 0, 0];
const SPR = { la0: [150, 0.62], la1: [105, 0.58], ra0: [150, 0.62], ra1: [105, 0.58], ll0: [170, 0.8], ll1: [170, 0.8], rl0: [170, 0.8], rl1: [170, 0.8],
  lean: [90, 0.7], tilt: [110, 0.6], turn: [120, 0.7], nod: [120, 0.6], crouch: [140, 0.6], shrug: [160, 0.55], gl: [60, 0.9], gr: [60, 0.9] };
function poseVec(p) {
  const la = p.la || [0.12, -0.14], ra = p.ra || [0.12, -0.14], ll = p.ll || [0.06, 0], rl = p.rl || [0.06, 0];
  const g = p.g ?? 0;
  return [la[0], la[1], ra[0], ra[1], ll[0], ll[1], rl[0], rl[1], p.lean || 0, p.tilt || 0, p.turn || 0, p.nod || 0, p.crouch || 0, p.shrug || 0, p.gl ?? g, p.gr ?? g];
}
function keyedPose(keys, t) { let k = keys[0]; for (const x of keys) if (t + 1e-6 >= x[0]) k = x; const p = typeof k[1] === 'string' ? POSES[k[1]] : k[1]; return p || POSES.idle; }
function skel(id, T) {
  const keys = T.pose || [[0, 'idle']], t0 = Math.min(TT, Math.max(E0, keys[0][0]) - 0.05), dt = 1 / 120;
  // every channel follows the pose keys with its own small delay (hips and spine lead, shoulders, elbows and the head trail),
  // and winds up against the coming move for a tenth of a second before each key: anticipation -> action -> overshoot -> settle
  const KV = keys.map(([kt, p]) => [kt, poseVec((typeof p === 'string' ? POSES[p] : p) || POSES.idle)]);
  const tgt = (t) => { const v = KV[0][1].slice();
    for (let i = 0; i < v.length; i++) { const tt = t - LAG[i]; let j = 0; while (j + 1 < KV.length && tt + 1e-6 >= KV[j + 1][0]) j++; v[i] = KV[j][1][i];
      const nx = KV[j + 1]; if (nx && tt > nx[0] - 0.12) v[i] -= clamp((nx[1][i] - v[i]) * 0.17, -0.4, 0.4) * Math.sin(Math.PI * clamp((tt - nx[0] + 0.12) / 0.12) * 0.5); }
    // overrides that come from the shot (turn toward someone, tilt) are absolute keys too
    if (T.turn != null) v[10] += typeof T.turn === 'number' ? T.turn : trackAt(T.turn, t);
    if (T.tilt != null) v[9] += typeof T.tilt === 'number' ? T.tilt : trackAt(T.tilt, t);
    if (T.lean != null) v[8] += typeof T.lean === 'number' ? T.lean : trackAt(T.lean, t);
    return v; };
  let x = tgt(t0), v = x.map(() => 0);
  // entrance: unless the shot says otherwise, every cut starts from a gathered, relaxed stance (knees bent, arms low, head down)
  // and the springs carry the body into the shot's action with a little overshoot — no frame starts frozen in a pose
  if (T.enter !== false && T.lie == null && !T.noLegs && !T.sit && t0 <= E0 + 0.01) {
    const base = poseVec(POSES.idle), ph = (hash(id, Math.floor(E0 * 10)) % 1000) / 1000;
    x = x.map((g, i) => (i < 4 ? lerp(g, base[i], 0.55) : g));
    x[12] += 0.22; x[11] += 0.12; x[8] -= 0.04 * (ph > 0.5 ? 1 : -1); x[13] -= 0.3;
    v[0] = v[2] = -0.6; v[9] = (ph - 0.5) * 0.8;
  }
  for (let t = t0; t < TT - 1e-9; t += dt) {
    const g = tgt(t);
    for (let i = 0; i < x.length; i++) { const [k, z] = SPR[CH[i]]; const a = k * (g[i] - x[i]) - 2 * Math.sqrt(k) * z * v[i]; v[i] += a * dt; x[i] += v[i] * dt; }
  }
  const o = {}; CH.forEach((c, i) => (o[c] = x[i])); o.pose = keyedPose(keys, TT); return o;
}
function trackAt(keys, t) { if (typeof keys === 'number') return keys; if (typeof keys === 'function') return keys(t); let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const u = EZ.io(clamp((t - keys[i][0]) / (keys[i][2] ?? 0.3))); v += (keys[i][1] - keys[i - 1][1]) * u; } return v; }
const venvAt = venvI;
const speakingAt = (id, t) => SPEAK.some(([who, a, b]) => who === id && t >= a && t <= b);
function talkSmooth(id) {   // smoothed loudness (≈ syllable stresses) for beat gestures and nods
  if (!speakingAt(id, TT)) return 0; let s = 0; for (let i = 0; i < 6; i++) s += venvAt(TT - i / VF) * (1 - i / 6); return s / 3.5;
}

// ---------------------------------------------------------------- shading helpers
const LTO = [-0.55, -0.83];   // towards the light (upper left)
const _rgb = (c) => { if (c[0] === '#') { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; } return c.match(/\d+/g).slice(0, 3).map(Number); };
const _mix = (a, b, u) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;
function crPts(P, n = 26) {   // Catmull-Rom through P (with mirrored ends)
  const Q = [[2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]], ...P, [2 * P[P.length - 1][0] - P[P.length - 2][0], 2 * P[P.length - 1][1] - P[P.length - 2][1]]], out = [];
  const segs = P.length - 1;
  for (let i = 0; i <= n; i++) {
    const u = (i / n) * segs, k = Math.min(segs - 1, Math.floor(u)), t = u - k, [p0, p1, p2, p3] = [Q[k], Q[k + 1], Q[k + 2], Q[k + 3]];
    const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
    out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
  }
  return out;
}
// a lit tube along pts with radius r(u): cylindrical Lambert in bands, specular stripe, rim on the dark side
function tube25(pts, r, c, cD, cL, o = {}) {
  const n = pts.length, N = [];
  for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1; N.push([-dy / L, dx / L]); }
  // orient normals so +1 faces the light (use the middle of the tube)
  const m = N[n >> 1], sg = m[0] * LTO[0] + m[1] * LTO[1] >= 0 ? 1 : -1;
  const R = pts.map((_, i) => r(i / (n - 1))), A = _rgb(c), D = _rgb(cD), Lc = _rgb(cL || c);
  const band = (u0, u1, col, alpha = 1) => {
    ctx.beginPath();
    for (let i = 0; i < n; i++) { const k = R[i] * u0 * sg; i ? ctx.lineTo(pts[i][0] + N[i][0] * k, pts[i][1] + N[i][1] * k) : ctx.moveTo(pts[i][0] + N[i][0] * k, pts[i][1] + N[i][1] * k); }
    for (let i = n - 1; i >= 0; i--) { const k = R[i] * u1 * sg; ctx.lineTo(pts[i][0] + N[i][0] * k, pts[i][1] + N[i][1] * k); }
    ctx.closePath(); ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = col; ctx.fill(); ctx.restore();
  };
  // caps: round ends so the tube reads as one soft shape
  circ(pts[0][0], pts[0][1], R[0] * 0.98, _mix(A, D, 0.35)); circ(pts[n - 1][0], pts[n - 1][1], R[n - 1] * 0.98, _mix(A, D, 0.25));
  const B = 11;
  for (let b = 0; b < B; b++) {
    const u0 = -1 + (2 * b) / B, u1 = -1 + (2 * (b + 1)) / B, x = (u0 + u1) / 2;
    const lam = clamp(x * 0.62 + Math.sqrt(Math.max(0, 1 - x * x)) * 0.62 + 0.05, 0, 1);   // light from the side and the front
    band(u0 - 0.004, u1 + 0.004, lam < 0.55 ? _mix(D, A, lam / 0.55) : _mix(A, Lc, (lam - 0.55) / 0.45 * 0.55));
  }
  band(0.38, 0.62, `rgb(${Lc.join(',')})`, 0.35);                         // soft specular stripe
  band(-0.97, -0.8, RIM.c, RIM.a * (o.rim ?? 0.75));                       // reflected rim on the dark side
  if (o.folds) for (const [u, w] of o.folds) {                              // cloth folds (darker arcs across the tube)
    const i = Math.round(u * (n - 1)), p = pts[i], q = N[i], rr = R[i] * 0.8;
    ctx.save(); ctx.globalAlpha *= 0.28; ctx.beginPath(); ctx.moveTo(p[0] + q[0] * rr, p[1] + q[1] * rr);
    ctx.quadraticCurveTo(p[0] + (pts[Math.min(n - 1, i + 2)][0] - p[0]) * w, p[1] + (pts[Math.min(n - 1, i + 2)][1] - p[1]) * w, p[0] - q[0] * rr, p[1] - q[1] * rr);
    ctx.lineWidth = 4; ctx.strokeStyle = cD; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  }
}

// ---------------------------------------------------------------- hands
// drawn with fingers pointing down local +y; side mirrors the thumb toward the body
function hand25(L, side, shape) {
  const sk = L.skin, sd = L.skinD, sl = L.skinL;
  const finger = (x, y, a, len, w, bend = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    const k = len * 0.55; line(0, 0, 0, k, w, sd); line(-w * 0.08, 0, -w * 0.08, k - 1, w * 0.8, sk);
    ctx.translate(0, k); ctx.rotate(bend); line(0, 0, 0, len - k, w * 0.9, sd); line(-w * 0.08, 0, -w * 0.08, len - k - 1, w * 0.72, sk);
    circ(-w * 0.15, len - k, w * 0.12, 'rgba(255,240,230,0.55)'); ctx.restore();
  };
  ctx.save(); ctx.scale(side, 1);   // local: +x = outer side of the hand
  // palm
  ctx.beginPath(); ctx.moveTo(-19, -6); ctx.quadraticCurveTo(-22, 22, -14, 32); ctx.lineTo(16, 32); ctx.quadraticCurveTo(23, 18, 19, -6); ctx.quadraticCurveTo(0, -12, -19, -6);
  ctx.fillStyle = lin(-20, 0, 22, 0, [[0, sl], [0.45, sk], [1, sd]]); ctx.fill();
  if (shape === 'fist' || shape === 'hold' || shape === 'thumb' || shape === 'point') {
    // curled fingers: a row of knuckles
    for (let i = 0; i < 4; i++) { const x = -13 + i * 9.5, y = 33 + Math.sin(i * 0.9) * 2; ell(x, y, 6.5, 9, sd); ell(x - 1, y - 1.5, 5.2, 7.2, sk); circ(x - 2, y - 4, 2, sl); }
    if (shape === 'point') finger(-13, 26, 0.05, 40, 11, 0.05);
    if (shape === 'thumb') finger(-20, 8, Math.PI + 0.25, 30, 12, 0);   // thumb up (local -y = away from the wrist)
    else { ctx.save(); ctx.translate(-19, 8); ctx.rotate(0.6); line(0, 0, 0, 22, 12, sd); line(-1, 0, -1, 21, 9.5, sk); ctx.restore(); }
  } else {
    const spread = shape === 'open' ? 0.16 : 0.05, bend = shape === 'open' ? 0.05 : 0.45;
    const lens = [30, 34, 32, 26];
    for (let i = 0; i < 4; i++) finger(-13 + i * 9.5, 28, (i - 1.5) * spread, lens[i], 10.5 - (i === 3 ? 1.5 : 0), bend);
    ctx.save(); ctx.translate(-18, 4); ctx.rotate(shape === 'open' ? 0.85 : 0.45); line(0, 0, 0, 24, 12, sd); line(-1, 0, -1, 23, 9.5, sk); ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- limbs
function arm25(L, side, [a1, a2], prop, shape, ex, shadow) {
  const sh = ex._shrug || 0, sx = side * 92, sy = -207 - sh * 16, l1 = 136, l2 = 126;
  const d1 = [side * Math.sin(a1), Math.cos(a1)], exx = sx + d1[0] * l1, eyy = sy + d1[1] * l1;
  const tot = a1 + a2, d2 = [side * Math.sin(tot), Math.cos(tot)], hx = exx + d2[0] * l2, hy = eyy + d2[1] * l2;
  const wx = hx - d2[0] * 16, wy = hy - d2[1] * 16;
  const pts = crPts([[sx - side * 8, sy - 6], [(sx + exx) / 2, (sy + eyy) / 2], [exx, eyy], [(exx + wx) / 2, (eyy + wy) / 2], [wx, wy]], 30);
  if (shadow) { ctx.save(); ctx.translate(14, 16); ctx.globalAlpha = 0.2; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineWidth = 52; ctx.strokeStyle = '#140818'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  tube25(pts, (u) => (u < 0.15 ? 31 : lerp(31, 24.5, EZ.io(clamp((u - 0.15) / 0.85)))) + Math.sin(u * Math.PI) * 1.5, L.top, L.topD, L.topL, { folds: [[0.47, 0.5], [0.55, 0.4], [0.86, 0.6]] });
  // ribbed cuff
  ctx.save(); ctx.translate(wx, wy); ctx.rotate(Math.atan2(d2[1], d2[0]) - Math.PI / 2);
  fillRR(-25, -10, 50, 22, 9, L.topD); for (let k = -3; k <= 3; k++) line(k * 6.5, -7, k * 6.5, 9, 2, 'rgba(0,0,0,0.18)');
  ctx.restore();
  // watch (Jonas, left wrist)
  if (ex.watch && side === -1) {
    ctx.save(); ctx.translate(wx + d2[0] * 4, wy + d2[1] * 4); ctx.rotate(Math.atan2(d2[1], d2[0]) - Math.PI / 2);
    fillRR(-14, -18, 28, 36, 6, '#1b1b22'); fillRR(-17, -12, 34, 26, 8, '#2a2a33'); fillRR(-14, -9, 28, 20, 6, '#06140c');
    const k = ex.watchGlow ?? 1; ctx.globalAlpha = 0.6 + 0.4 * k; fillRR(-11, -6, 22, 14, 4, '#32ff8a'); ctx.restore();
  }
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(d2[1], d2[0]) - Math.PI / 2 - side * 0.08);
  hand25(L, side, shape || 'relaxed');
  ctx.restore();
  if (prop) { ctx.save(); ctx.translate(hx, hy); prop(side, tot); ctx.restore(); }
  return [hx, hy];
}
function leg25(L, side, [a1, a2], hipY, lift = 0, sit = 0) {
  const hx = side * 44, hy = hipY, l1 = 168 * (1 - sit * 0.62), l2 = 160;
  const d1 = [side * Math.sin(a1), Math.cos(a1)], kx = hx + d1[0] * l1, ky = hy + d1[1] * l1 * (1 - 0.5 * lift);
  const d2 = [side * Math.sin(a1 - a2), Math.cos(a1 - a2)], fx = kx + d2[0] * l2 - side * lift * 12, fy = ky + d2[1] * l2 * (1 - 0.8 * lift);
  const pts = crPts([[hx - side * 6, hy - 14], [(hx + kx) / 2, (hy + ky) / 2], [kx, ky], [(kx + fx) / 2, (ky + fy) / 2], [fx, fy - 22]], 30);
  tube25(pts, (u) => lerp(38, 29, EZ.io(u)) + (u > 0.88 ? (u - 0.88) * 30 : 0), L.pants, L.pantsD, L.pantsL, { folds: [[0.48, 0.4], [0.9, 0.5]], rim: 0.5 });
  if (sit) ell(kx, ky - 4, 40 , 30, L.pants);
  // shoe (sneaker with sole, laces, toe highlight)
  ctx.save(); ctx.translate(fx, fy); ctx.scale(side, 1 - 0.4 * lift);
  ctx.beginPath(); ctx.moveTo(-34, 14); ctx.quadraticCurveTo(-40, -24, -6, -26); ctx.quadraticCurveTo(32, -22, 54, 2); ctx.quadraticCurveTo(64, 14, 56, 20); ctx.closePath();
  ctx.fillStyle = lin(0, -26, 0, 20, [[0, L.shoe], [1, L.shoeD]]); ctx.fill();
  fillRR(-38, 10, 100, 15, 7, L.sole); line(-30, 18, 54, 18, 2, 'rgba(0,0,0,0.14)');
  for (let i = 0; i < 3; i++) line(-6 + i * 10, -20 + i * 3, 4 + i * 10, -10 + i * 3, 3, L.shoeD);
  ell(18, -14, 13, 4, 'rgba(255,255,255,0.5)', -0.2);
  ctx.restore();
  return fy;
}

// ---------------------------------------------------------------- torso extras for the new outfits
function torsoPath() { const P = [[-94, -4], [-104, -150], [-100, -205], [-64, -230], [64, -230], [100, -205], [104, -150], [94, -4]];
  ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) ctx.lineTo(P[i][0], P[i][1]); ctx.quadraticCurveTo(0, 16, -94, -4); }
function torso25(L, id, ex) {
  torso(L, id, ex);
  // extra volume: a cylindrical core shadow on the right and ambient occlusion at the hips
  ctx.save(); torsoPath(); ctx.clip();
  ctx.fillStyle = lin(-104, 0, 104, 0, [[0, 'rgba(255,255,255,0.10)'], [0.3, 'rgba(255,255,255,0)'], [0.7, 'rgba(0,0,0,0)'], [1, 'rgba(10,0,30,0.28)']]); ctx.fillRect(-110, -240, 220, 260);
  ctx.fillStyle = lin(0, -40, 0, 10, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(10,0,30,0.25)']]); ctx.fillRect(-110, -40, 220, 60);
  ctx.restore();
  if (L.kind === 'crew') {
    // crew-neck sweater: ribbed collar, two stripes across the chest, a small chest logo, ribbed hem
    ctx.beginPath(); ctx.ellipse(0, -228, 46, 15, 0, 0, TAU); ctx.fillStyle = L.topD; ctx.fill(); ell(0, -230, 36, 10, L.skinD);
    for (let k = -4; k <= 4; k++) line(k * 9, -238 + Math.abs(k) * 0.5, k * 9.5, -218, 2, 'rgba(0,0,0,0.15)');
    ctx.save(); torsoPath(); ctx.clip(); fillRR(-120, -150, 240, 12, 0, L.stripe); fillRR(-120, -130, 240, 6, 0, '#ffffff'); ctx.restore();
    fillRR(-82, -196, 36, 26, 7, '#ffffff'); tText('J', -64, -183, 18, { color: L.topD, shadow: false });
    fillRR(-98, -30, 196, 28, 10, L.topD); for (let i = -9; i <= 9; i++) line(i * 10, -28, i * 10, -4, 2, 'rgba(0,0,0,0.18)');
  }
}
function headwear(L, tx) {
  const R = 118;
  if (L.age) {   // ageing: forehead lines, crow's feet, smile folds, under-eye bags (L.age 0..1)
    ctx.save(); ctx.globalAlpha = 0.55 * L.age; ctx.lineCap = 'round'; const wc = L.skinD;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-46 + tx * 0.5, -62 - i * 15); ctx.quadraticCurveTo(tx * 0.5, -70 - i * 15, 46 + tx * 0.5, -62 - i * 15); ctx.lineWidth = 4; ctx.strokeStyle = wc; ctx.stroke(); }
    for (const sd of [-1, 1]) { const ex = sd * 86 + tx; for (let i = -1; i <= 1; i++) line(ex, -6 + i * 4, ex + sd * 20, -10 + i * 13, 3.5, wc);
      ctx.beginPath(); ctx.arc(sd * 41 + tx, 10, 24, 0.25 * Math.PI, 0.75 * Math.PI); ctx.lineWidth = 3.5; ctx.strokeStyle = wc; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sd * 30 + tx, 22); ctx.quadraticCurveTo(sd * 46 + tx, 48, sd * 40 + tx, 70); ctx.lineWidth = 4.5; ctx.strokeStyle = wc; ctx.stroke(); }
    ctx.restore();
  }
  if (L.beard) {   // short grey stubble beard along the jaw and chin, the mouth left free
    ctx.save(); const cx = tx * 0.3; ctx.beginPath(); ctx.moveTo(-R * 0.9, 0); ctx.quadraticCurveTo(-R * 0.86, R * 0.98, cx, R * 1.04); ctx.quadraticCurveTo(R * 0.86, R * 0.98, R * 0.9, 0);
    ctx.lineTo(R * 0.7, 10); ctx.quadraticCurveTo(R * 0.62, R * 0.62, cx + 52, R * 0.78); ctx.quadraticCurveTo(cx, R * 0.9, cx - 52, R * 0.78); ctx.quadraticCurveTo(-R * 0.62, R * 0.62, -R * 0.7, 10); ctx.closePath();
    ctx.globalAlpha = 0.82; ctx.fillStyle = L.beard; ctx.fill(); ctx.clip(); ctx.globalAlpha = 0.35; const Rb = RNG('beard');
    for (let i = 0; i < 90; i++) { const x = (Rb.f() - 0.5) * 2 * R, y = Rb.f() * R * 1.05; circ(x, y, 2.5, '#ffffff'); } ctx.restore();
  }
  if (L.beanie) {   // black beanie with a folded cuff and knit ribs
    ctx.save(); ctx.translate(tx * 0.35, 0);
    ctx.beginPath(); ctx.moveTo(-R * 1.0, -R * 0.42); ctx.bezierCurveTo(-R * 1.05, -R * 1.45, R * 1.05, -R * 1.45, R * 1.0, -R * 0.42); ctx.closePath();
    ctx.fillStyle = lin(-R, -R * 1.3, R, -R * 0.4, [[0, '#3a3a46'], [0.45, L.beanie], [1, '#0b0b0f']]); ctx.fill();
    ctx.save(); ctx.clip(); ctx.globalAlpha = 0.25; for (let i = -8; i <= 8; i++) line(i * 14, -R * 1.4, i * 12, -R * 0.4, 3, '#000'); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-R * 1.04, -R * 0.62); ctx.quadraticCurveTo(0, -R * 0.78, R * 1.04, -R * 0.62); ctx.lineTo(R * 1.02, -R * 0.3); ctx.quadraticCurveTo(0, -R * 0.44, -R * 1.02, -R * 0.3); ctx.closePath();
    ctx.fillStyle = lin(0, -R * 0.8, 0, -R * 0.3, [[0, '#2c2c36'], [1, '#121217']]); ctx.fill();
    ctx.save(); ctx.clip(); ctx.globalAlpha = 0.35; for (let i = -14; i <= 14; i++) line(i * 8, -R * 0.8, i * 8, -R * 0.25, 2.5, '#000'); ctx.restore();
    fillRR(R * 0.35, -R * 0.62, 30, 18, 4, '#f2c94c');
    ctx.save(); ctx.globalAlpha = RIM.a * 0.7; ctx.beginPath(); ctx.ellipse(0, -R * 0.6, R * 1.0, R * 0.72, 0, -1.2, -0.2); ctx.lineWidth = 6; ctx.strokeStyle = RIM.c; ctx.stroke(); ctx.restore();
    ctx.restore();
  }
  if (L.glasses) {   // rounded rectangular frames, tinted lenses with a reflection streak
    for (const sd of [-1, 1]) {
      const x = sd * 41 + tx, y = -4;
      ctx.save(); rrPath(x - 33, y - 26, 66, 50, 16); ctx.fillStyle = 'rgba(200,230,255,0.16)'; ctx.fill();
      ctx.clip(); ctx.globalAlpha = 0.45; line(x - 30, y + 10, x - 6, y - 30, 7, '#ffffff'); line(x - 12, y + 18, x + 8, y - 22, 3, '#ffffff'); ctx.restore();
      rrPath(x - 33, y - 26, 66, 50, 16); ctx.lineWidth = 7; ctx.strokeStyle = L.glasses; ctx.stroke();
      line(x + sd * 33, y - 14, sd * 108 + tx * 0.4, y - 18, 6, L.glasses);
    }
    ctx.beginPath(); ctx.moveTo(-8 + tx, -12); ctx.quadraticCurveTo(tx, -20, 8 + tx, -12); ctx.lineWidth = 6; ctx.strokeStyle = L.glasses; ctx.stroke();
  }
}

// ---------------------------------------------------------------- the character
function char(id, x, y, s, T = {}) {
  const ex = { ...(T.extras || {}) }, L0 = ex.look ? { ...LOOKS[id], ...ex.look } : LOOKS[id], L = L0;
  if (id === 'jonas') ex.watch = ex.watch ?? 1;
  const K = skel(id, T), P = K.pose, E = blendKeys(T.emo || [[0, 'neutral']], EMOS, 0.18);
  const ph = (hash(id) % 100) / 17, talk = talkSmooth(id);
  // secondary motion
  const breath = Math.sin(TT * 2.1 + ph) * 0.012, sway = Math.sin(TT * 0.9 + ph);
  const gl = K.gl, gr = K.gr;
  let la = [K.la0 + sway * 0.025 + gl * talk * 0.18, K.la1 + Math.sin(TT * 1.3 + ph) * 0.05 - gl * talk * 0.55];
  let ra = [K.ra0 - sway * 0.025 + gr * talk * 0.2 * Math.sin(TT * 2.3 + 1), K.ra1 + Math.sin(TT * 1.2 + ph + 1) * 0.05 - gr * talk * 0.7];
  const wk = T.walk ? trackAt(T.walk, TT) : 0, wph = TT * 8.5;
  let ll = [K.ll0 + Math.sin(wph) * 0.4 * wk, K.ll1 + Math.max(0, -Math.sin(wph)) * 0.55 * wk], rl = [K.rl0 - Math.sin(wph) * 0.4 * wk, K.rl1 + Math.max(0, Math.sin(wph)) * 0.55 * wk];
  la[0] -= Math.sin(wph) * 0.3 * wk; ra[0] += Math.sin(wph) * 0.3 * wk;
  // crouch bends both knees; weight shift drops one hip a little
  const cr = K.crouch, shift = sway * 0.035 * (1 - wk);
  ll = [ll[0] + cr * 0.55 + shift, ll[1] + cr * 1.1]; rl = [rl[0] + cr * 0.55 - shift, rl[1] + cr * 1.1];
  const legH = ([a1, a2]) => 168 * Math.cos(a1) + 160 * Math.cos(a1 - a2);
  const sit = T.sit ? 1 : 0, hipY = sit ? -230 : -Math.max(legH(ll), legH(rl)) - 2;
  const jump = T.jump ? trackAt(T.jump, TT) : 0, bob = -Math.abs(Math.sin(wph)) * 12 * wk;
  ctx.save(); ctx.translate(x, y);
  // ground: soft contact shadow + a long cast shadow away from the light
  if (!T.noShadow) {
    ctx.save(); ctx.transform(1, 0, 0.9, 1, 0, 0); shadowEll(60 * s, 4, 190 * s, 26 * s, 0.18); ctx.restore();
    shadowEll(0, 6, 150 * s * (1 - clamp(jump / 600) * 0.4), 26 * s, 0.36);
  }
  ctx.translate(0, -jump * s); ctx.scale(s, s);
  if (T.lie != null) ctx.rotate(T.lie);
  if (T.flip) ctx.scale(-1, 1);
  if (!T.noLegs) { leg25(L, -1, ll, hipY + 330 - 330, 0, sit); leg25(L, 1, rl, hipY + 330 - 330, 0, sit); }
  // pelvis / waistband bridging the legs into the torso
  ctx.translate(0, hipY + 330 + bob); ctx.translate(0, -330);
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -6, 98, 34, 0, 0, TAU); ctx.fillStyle = lin(-98, 0, 98, 0, [[0, L.pantsL], [0.4, L.pants], [1, L.pantsD]]); ctx.fill(); ctx.restore();
  ctx.rotate(K.lean + Math.sin(TT * 1.1 + ph) * 0.01 + shift * 0.4); ctx.scale(1 + breath * 0.5, 1 + breath);
  ex._shrug = K.shrug;
  const shapeL = P.hl || 'relaxed', shapeR = P.hr || 'relaxed';
  const front = [];
  for (const [side, a] of [[-1, la], [1, ra]]) { const inFront = (a[0] > 1.6 && a[1] < -3) || (a[0] > 0.25 && a[1] < -1.0) || P.front; if (inFront) front.push([side, a]); else arm25(L, side, a, side < 0 ? T.holdL : T.holdR, side < 0 ? shapeL : shapeR, ex); }
  torso25(L, id, ex);
  // head: trails the body, nods on stresses while talking
  ctx.save(); ctx.translate(0, -255 - K.shrug * 6);
  const nod = K.nod + talk * 0.05 * Math.sin(TT * 9.5), tilt = K.tilt + Math.sin(TT * 1.6 + ph) * 0.02 - K.lean * 0.4;
  ctx.rotate(tilt); ctx.translate(0, nod * 30); ctx.scale(1, 1 - nod * 0.06);
  const turn = clamp(K.turn, -1, 1), HL = { ...L, kind: L.hairKind || L.kind };
  head(HL, id, E, { turn, look: T.look ?? [turn * 0.6, nod * 1.5] }, ex);
  headwear(L, turn * 26);
  ctx.restore();
  for (const [side, a] of front) arm25(L, side, a, side < 0 ? T.holdL : T.holdR, side < 0 ? shapeL : shapeR, ex, true);
  ctx.restore();
}
