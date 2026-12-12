// =====================================================================
//  styles/cristal/kit.js — a faceted low-poly crystal world (from the Wiress reference) lit like the
//  neon night of the Beetee reference. Flat silhouettes without faces; the hero is the only figure with
//  an amber rim light. The force field is invisible until something touches it: then a cyan triangle mesh
//  lights up in rings from the point of impact. Motion on 1s; the camera always moves.
//  Prefix: kr…  (never redeclare a kit/core.js name)
// =====================================================================
const KR = {
  night: '#04060b', ink: '#0b1625', steel: '#2a3648', slate: '#585767', fog: '#6f7d8d', ice: '#d3dce0', mist: '#9bacba',
  mauve: '#9e878d', peach: '#d6b7a7', mint: '#9fe3c1', rose: '#f2a7c3', sky: '#bfe3f5', acid: '#b6ff3b',
  amber: '#edb44a', amberHot: '#ffd98a', cyan: '#5fe3ff', cyanHot: '#e6fdff', red: '#ff3b3b', blood: '#b3123a',
  yellow: '#f5c542', white: '#f4f2ea', gold: '#e8b54a', sil: '#020306',
};
const KR_FONT = '"Inter Display", "Montserrat", "Arial Black", "Liberation Sans", sans-serif';
const KR_SERIF = '"Cinzel", "Trajan Pro", "DejaVu Serif", "Liberation Serif", Georgia, serif';
const KR_MONO = '"JetBrains Mono", Consolas, Menlo, "DejaVu Sans Mono", monospace';

// ---- colour helpers
const krRGB = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const krHex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const krMix = (a, b, u) => { const x = krRGB(a), y = krRGB(b); return krHex(...x.map((v, i) => lerp(v, y[i], u))); };
const krShade = (h, k) => (k >= 0 ? krMix(h, '#ffffff', k) : krMix(h, '#000000', -k));

// ---- primitives
function krPoly(P) { ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
function krFill(P, c, a = 1) { ctx.save(); ctx.globalAlpha *= a; krPoly(P); ctx.fillStyle = c; ctx.fill(); ctx.restore(); }
function krSky(stops, y0 = -400, y1 = 2000) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
  ctx.fillStyle = g; ctx.fillRect(-2000, y0 - 2000, 5000, y1 - y0 + 4000);
}
function krGlow(x, y, r, c, a = 1) {
  if (a <= 0 || r <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= clamp(a);
  const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
function krSun(x, y, r, c = '#fff8ec') { krLight(x, y); krRays(x, y); krGlow(x, y, r * 6, 'rgba(255,240,220,0.45)'); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }

// ---- the faceted crystal fill: a jittered triangle mesh clipped to outline P, each facet shaded by a fake normal
function krFacets(P, base, key, o = {}) {
  const bb = bbox(P), cell = o.cell ?? 90, R = RNG('kf', key), lit = o.lit ?? 0.28, dark = o.dark ?? 0.35;
  const cols = Math.ceil((bb.x1 - bb.x0) / cell) + 2, rows = Math.ceil((bb.y1 - bb.y0) / cell) + 2, G = [];
  for (let j = 0; j < rows; j++) { G.push([]); for (let i = 0; i < cols; i++) G[j].push([bb.x0 + (i - 0.5) * cell + R.n(cell * 0.38), bb.y0 + (j - 0.5) * cell + R.n(cell * 0.38)]); }
  ctx.save(); krPoly(P); ctx.fillStyle = base; ctx.fill(); ctx.clip();
  const lx = o.lx ?? -0.6, ly = o.ly ?? -0.8;
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
    const a = G[j][i], b = G[j][i + 1], c = G[j + 1][i], d = G[j + 1][i + 1];
    for (const T of (R.f() < 0.5 ? [[a, b, d], [a, d, c]] : [[a, b, c], [b, d, c]])) {
      const nx = R.n(1), ny = R.n(1), k = (nx * lx + ny * ly) * 0.5 + R.n(0.25);
      const yk = o.vgrad ? ((T[0][1] - bb.y0) / (bb.y1 - bb.y0 + 1)) * o.vgrad : 0;
      ctx.fillStyle = krShade(base, clamp(k - yk, -dark, lit)); krPoly(T); ctx.fill();
      if (o.edges !== false) { ctx.strokeStyle = krShade(base, 0.12); ctx.globalAlpha = o.edgeA ?? 0.18; ctx.lineWidth = 1.2; ctx.stroke(); ctx.globalAlpha = 1; }
    }
  }
  if (o.glint) {   // a travelling sparkle on the crystal
    const R2 = RNG('glint', key); for (let i = 0; i < o.glint; i++) { const gx = R2.r(bb.x0, bb.x1), gy = R2.r(bb.y0, bb.y1), ph = (TT * 0.6 + R2.f()) % 1;
      if (ph < 0.15) { const s = Math.sin(ph / 0.15 * Math.PI); krStar(gx, gy, 26 * s, 'rgba(255,255,255,0.95)'); } }
  }
  ctx.restore();
}
function krStar(x, y, s, c) { if (s <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.18, y - s * 0.18); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.18, y + s * 0.18); ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.18, y + s * 0.18); ctx.lineTo(x - s, y); ctx.lineTo(x - s * 0.18, y - s * 0.18); ctx.closePath(); ctx.fill(); ctx.restore(); krGlow(x, y, s * 2, c, 0.5); }

// a jagged crystal ridge: peaks as prisms between x0 and x1, base at y, heights h (seeded)
function krRidge(x0, x1, y, h, key, n = 7) {
  const R = RNG('ridge', key), P = [[x0, y + 400]]; let x = x0;
  P.push([x0, y]);
  for (let i = 0; i < n; i++) { const w = (x1 - x0) / n, px = x + w * R.r(0.3, 0.7), ph = h * R.r(0.45, 1);
    P.push([x + w * 0.15, y - ph * R.r(0.2, 0.4)]); P.push([px - w * 0.08, y - ph]); P.push([px + w * 0.06, y - ph * R.r(0.85, 0.98)]); x += w; }
  P.push([x1, y]); P.push([x1, y + 400]);
  return P;
}
// a crystal spire (a tall prism) — for forests and shards
function krSpire(x, y, w, h, lean = 0) { return [[x - w / 2, y], [x - w * 0.42 + lean * 0.6, y - h * 0.78], [x + lean, y - h], [x + w * 0.44 + lean * 0.6, y - h * 0.8], [x + w / 2, y]]; }
// the mirror: draw fn reflected below line y, then tint it like still water
function krMirror(y, fn, a = 0.45, tint = 'rgba(10,20,35,0.35)') {
  ctx.save(); ctx.beginPath(); ctx.rect(-2000, y, 5000, 4000); ctx.clip();
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, 2 * y); ctx.scale(1, -1); fn(); ctx.restore();
  ctx.fillStyle = tint; ctx.fillRect(-2000, y, 5000, 4000);
  ctx.globalAlpha = 0.25; ctx.fillStyle = '#ffffff'; const R = RNG('mir'); for (let i = 0; i < 40; i++) ctx.fillRect(R.r(-200, 1300) + Math.sin(TT + i) * 10, y + R.r(4, 900), R.r(40, 220), 2);
  ctx.restore();
}

// ---- light: the key light of the frame (set by krSun / krLight). Figures take their rim and shadow from it.
let KR_LIGHT = null;
function krLight(x, y, c) { KR_LIGHT = { x, y, c }; }
// god rays from a light, slowly turning (additive)
function krRays(x, y, len = 1600, a = 0.07, c = '255,236,205', n = 11) {
  const R = RNG('rays', Math.round(x + y)); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const ang = R.r(0.2, Math.PI - 0.2) + Math.sin(TT * 0.15 + i) * 0.05, w = R.r(0.03, 0.09), k = a * (0.5 + 0.5 * Math.sin(TT * 0.7 + i * 1.7));
    const g = ctx.createRadialGradient(x, y, 0, x, y, len); g.addColorStop(0, `rgba(${c},${k})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang - w) * len, y + Math.sin(ang - w) * len); ctx.lineTo(x + Math.cos(ang + w) * len, y + Math.sin(ang + w) * len); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}

// ---- figures: articulated silhouettes (7.5 heads tall), lit by KR_LIGHT: a warm rim on the light side, a cool
//      bounce on the other, a soft volume gradient, a contact shadow and a cast shadow on the ground.
//      pose angles: 0 hangs down, negative swings toward the side the figure faces (+x, or -x with flip).
//      { legL, legR (thighs), kneeL, kneeR, armL, armR (upper arms), elL, elR (elbows), lean (torso, at the hip),
//        crouch 0..1, head (tilt) }. The lowest foot is always put on the ground (y).
function krCap(ax, ay, bx, by, w0, w1) { const g = Math.atan2(by - ay, bx - ax), H = Math.PI / 2; ctx.moveTo(ax + Math.cos(g + H) * w0 / 2, ay + Math.sin(g + H) * w0 / 2); ctx.arc(ax, ay, w0 / 2, g + H, g - H); ctx.arc(bx, by, w1 / 2, g - H, g + H); ctx.closePath(); }
const krDir = (a) => [-Math.sin(a), Math.cos(a)];
function krRig(p) {
  const cr = p.crouch ?? 0, lean = p.lean ?? 0;
  const hip = [0, -51 + cr * 4];
  const leg = (side, a, k) => { const h = [hip[0] + side * 3.2, hip[1] + 1], d1 = krDir(a), kn = [h[0] + d1[0] * 24, h[1] + d1[1] * 24], a2 = a + k, d2 = krDir(a2); return { h, kn, an: [kn[0] + d2[0] * 24.5, kn[1] + d2[1] * 24.5], a2 }; };
  const LL = leg(-1, (p.legL ?? 0.06) - cr * 1.0, p.kneeL ?? (0.06 + cr * 2.0)), LR = leg(1, (p.legR ?? -0.05) - cr * 0.9, p.kneeR ?? (0.05 + cr * 1.9));
  const rot = ([x, y]) => { const dx = x - hip[0], dy = y - hip[1], c = Math.cos(lean), s = Math.sin(lean); return [hip[0] + dx * c - dy * s, hip[1] + dx * s + dy * c]; };
  const sh = (side) => rot([side * 2 + 1.5, hip[1] - 31]);
  const arm = (side, a, e) => { const s0 = sh(side), a1 = a + lean, d1 = krDir(a1), el = [s0[0] + d1[0] * 16.5, s0[1] + d1[1] * 16.5], a2 = a1 - e, d2 = krDir(a2); return { s: s0, el, wr: [el[0] + d2[0] * 15, el[1] + d2[1] * 15], a2 }; };
  const AL = arm(-1, p.armL ?? 0.12, p.elL ?? 0.25), AR = arm(1, p.armR ?? -0.1, p.elR ?? 0.3);
  const ground = Math.max(LL.an[1], LR.an[1]) + 3;
  return { hip, LL, LR, AL, AR, rot, lean, ground, neck: rot([1.8, hip[1] - 35]), head: rot([2.6, hip[1] - 43.5]) };
}
function krFigure(x, y, h, o = {}) {
  const p = o.pose || krIdle(TT + x * 0.013), s = h / 100, fl = o.flip ? -1 : 1, J = krRig(p), oy = o.anchor === 'hip' ? -J.hip[1] : -J.ground - (p.air ?? 0);
  const L = KR_LIGHT || { x: x - 400, y: y - 900 }, side = Math.sign((L.x - x) * fl) || 1;   // the lit side, in figure space
  const wind = Math.sin(TT * 2.3 + x * 0.01);
  const hair = () => {
    const [hx, hy] = J.head, tilt = (p.head ?? 0) + J.lean * 0.6;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(tilt);
    ctx.moveTo(7, 0); ctx.ellipse(0, -1.2, 7.2, 7.4, 0, 0, TAU);        // the skull with hair cap
    if (o.hair === 'messy') { const R = RNG('hairM'); for (let i = 0; i < 12; i++) { const a = -2.9 + i * 0.27, r = 6.6 + R.f() * 1.5, cx = Math.cos(a) * r - 0.8, cy = Math.sin(a) * r - 1.5 + (a > -0.6 ? 0 : 0); ctx.moveTo(cx + 3, cy); ctx.arc(cx, cy, 2.4 + R.f() * 1.4, 0, TAU); } }
    if (o.hair === 'pigtails') { krCap(-6, -2, -9 + wind * 0.8, 9, 3.6, 2.4); krCap(-3, -6, -5 + wind, 10, 3.4, 2.2); }
    if (o.hair === 'braid') { let px = -6, py = 0; for (let k = 0; k < 6; k++) { const nx = -7.5 + Math.sin(k * 0.7 + wind) * 0.8, ny = py + 4; ctx.moveTo(nx + 2.4, ny); ctx.arc(nx, ny, 2.4 - k * 0.15, 0, TAU); px = nx; py = ny; } }
    if (o.hair === 'long') { ctx.moveTo(-6.5, -6); ctx.quadraticCurveTo(-10 + wind, 6, -8 + wind * 1.5, 16); ctx.lineTo(-1, 12); ctx.lineTo(2, -2); ctx.closePath(); }
    ctx.restore();
  };
  const shape = () => {
    ctx.beginPath();
    const { LL, LR, AL, AR } = J;
    // legs (the far leg first is irrelevant for a silhouette), shoes
    for (const G of [LL, LR]) { krCap(G.h[0], G.h[1], G.kn[0], G.kn[1], 8.2, 6.2); krCap(G.kn[0], G.kn[1], G.an[0], G.an[1], 6.2, 4.2);
      const f = [Math.cos(G.a2 * 0.6), Math.sin(G.a2 * 0.6)]; krCap(G.an[0] - f[0] * 1.5, G.an[1] + 1, G.an[0] + f[0] * 7, G.an[1] + f[1] * 7 + 1.4, 4.6, 3.2); }
    // torso (jacket to the hip), neck
    const [a, b, c, d, e, f2, g] = [[-8.2, -31], [8.6, -31.5], [7.6, -16], [8.6, 2.5], [-8.4, 2.5], [-7.2, -16], [0, -34]].map(([u, v]) => J.rot([u + 1, J.hip[1] + v]));
    ctx.moveTo(...a); ctx.quadraticCurveTo(g[0], g[1], b[0], b[1]); ctx.quadraticCurveTo(c[0] + 1.5, c[1], d[0], d[1]); ctx.lineTo(e[0], e[1]); ctx.quadraticCurveTo(f2[0] - 1, f2[1], a[0], a[1]); ctx.closePath();
    krCap(J.neck[0], J.neck[1] + 3, J.head[0], J.head[1] + 2, 5.6, 5.2);
    // head: skull, jaw and a nose toward the facing side
    const [hx, hy] = J.head, tilt = (p.head ?? 0) + J.lean * 0.6, R2 = (u, v) => [hx + u * Math.cos(tilt) - v * Math.sin(tilt), hy + u * Math.sin(tilt) + v * Math.cos(tilt)];
    ctx.moveTo(...R2(6.4, 0)); ctx.ellipse(hx, hy, 6.5, 7.6, tilt, 0, TAU);
    ctx.moveTo(...R2(5.6, -1)); [R2(8.1, 1.4), R2(6.2, 2.6), R2(6.4, 4.4), R2(4.6, 7.6), R2(0, 7)].forEach((q) => ctx.lineTo(...q)); ctx.closePath();
    // arms with hands
    for (const A of [AL, AR]) { krCap(A.s[0], A.s[1], A.el[0], A.el[1], 6.4, 4.8); krCap(A.el[0], A.el[1], A.wr[0], A.wr[1], 4.8, 3.6); const d = krDir(A.a2); ctx.moveTo(A.wr[0] + 2.9, A.wr[1] + d[1] * 2); ctx.ellipse(A.wr[0] + d[0] * 2, A.wr[1] + d[1] * 2, 2.6, 3.1, A.a2, 0, TAU); }
    hair(); ctx.fill('nonzero');
  };
  // ground shadows
  if (o.shadow !== false && h < 900 && o.anchor !== 'hip') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 22); g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.save(); ctx.scale(1, 0.18); ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill(); ctx.restore();
    const cast = clamp((x - L.x) / Math.max(150, y - L.y), -2.2, 2.2);
    ctx.transform(1, 0, -cast, -0.2, 0, 0); ctx.scale(fl, 1); ctx.translate(0, oy);
    ctx.globalAlpha = 0.32; ctx.fillStyle = '#000'; shape(); ctx.restore();
  }
  const base = o.color || KR.sil;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * fl, s); ctx.translate(0, oy);
  // cool bounce on the shadow side, then the warm rim on the light side
  ctx.save(); ctx.translate(-side * 0.9, 0.2); ctx.fillStyle = o.bounce || 'rgba(120,160,220,0.35)'; shape(); ctx.restore();
  ctx.save(); ctx.translate(side * 1.4, -0.6); ctx.fillStyle = o.rim || (L.c ?? 'rgba(255,226,190,0.7)'); shape(); ctx.restore();
  const gr = ctx.createLinearGradient(side * 12, -90, -side * 12, -10);
  gr.addColorStop(0, o.color ? krShade(o.color.startsWith('#') ? o.color : '#3a4458', 0.12) : '#141820'); gr.addColorStop(0.55, base); gr.addColorStop(1, o.color ? base : '#000000');
  ctx.fillStyle = o.color && !o.color.startsWith('#') ? base : gr; shape();
  const W2 = (q) => [x + q[0] * s * fl, y + (q[1] + oy) * s];
  if (o.brooch) { ctx.restore(); const q = W2(J.rot([4.5, J.hip[1] - 24])); krGlow(q[0], q[1], 20 * s, 'rgba(255,215,100,0.9)', o.brooch); ctx.save(); ctx.fillStyle = KR.gold; ctx.globalAlpha = o.brooch; ctx.beginPath(); ctx.arc(q[0], q[1], 2.4 * s, 0, TAU); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.scale(s * fl, s); ctx.translate(0, oy); }
  if (o.axe) { const A = J.AR; ctx.save(); ctx.translate(...A.wr); ctx.rotate(A.a2 + (o.axeRot ?? 2.6) - 2.6 + Math.PI); ctx.fillStyle = '#0b0d12'; ctx.fillRect(-1.3, -6, 2.6, 36); krPoly([[1, 22], [15, 18], [17, 34], [1, 30]]); ctx.fillStyle = '#2a313d'; ctx.fill(); if (o.axeGlint) { ctx.strokeStyle = KR.red; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(15, 18); ctx.lineTo(17, 34); ctx.stroke(); } ctx.restore(); }
  if (o.bow) { const A = J.AL; ctx.save(); ctx.translate(...A.wr); ctx.rotate(A.a2 + Math.PI / 2); ctx.strokeStyle = '#0b0d12'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(0, 18, 18, -Math.PI / 2 - 1.1, -Math.PI / 2 + 1.1); ctx.stroke(); ctx.lineWidth = 0.6; ctx.strokeStyle = 'rgba(230,220,200,0.7)'; ctx.beginPath(); ctx.moveTo(Math.cos(-Math.PI / 2 - 1.1) * 18, 18 + Math.sin(-Math.PI / 2 - 1.1) * 18); ctx.lineTo(Math.cos(-Math.PI / 2 + 1.1) * 18, 18 + Math.sin(-Math.PI / 2 + 1.1) * 18); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  if (o.hero) SPARK_AT = toScreen(x, y - h * 0.6);
}
// motion: breathing idle, walk and run cycles with knees and elbows (phase-correct, opposite arm/leg)
const krIdle = (t, k = 1) => { const b = Math.sin(t * 1.7); return { legL: 0.07, legR: -0.06, kneeL: 0.06, kneeR: 0.08, armL: 0.1 + b * 0.025 * k, armR: -0.06 - b * 0.025 * k, elL: 0.2 + b * 0.03, elR: 0.28, head: Math.sin(t * 0.6) * 0.05 * k, lean: 0.02 + b * 0.012 * k }; };
const krWalk = (t, sp = 1, amp = 0.45) => {
  const f = t * TAU * sp, L = Math.sin(f), C = Math.cos(f);
  return { legL: -L * amp, legR: L * amp, kneeL: 0.05 + amp * 1.5 * Math.max(0, C), kneeR: 0.05 + amp * 1.5 * Math.max(0, -C), armL: L * amp * 0.75, armR: -L * amp * 0.75, elL: 0.25 + Math.max(0, -L) * 0.35, elR: 0.25 + Math.max(0, L) * 0.35, lean: 0.05, head: 0.02 };
};
const krRun = (t, sp = 1.8, a = 0.85) => { const f = t * TAU * sp, L = Math.sin(f), C = Math.cos(f), L2 = Math.sin(f - 0.5);
  // thighs swing past the hip, the swing knee folds high, the arms counter-swing a beat late, a flight phase lifts the body
  return { legL: -L * a - 0.2, legR: L * a - 0.2, kneeL: 0.25 + 1.9 * Math.max(0, C) * (0.6 + 0.4 * Math.max(0, -L)), kneeR: 0.25 + 1.9 * Math.max(0, -C) * (0.6 + 0.4 * Math.max(0, L)),
    armL: L2 * 1.0 - 0.1, armR: -L2 * 1.0 - 0.1, elL: 1.4 + 0.3 * Math.max(0, -L2), elR: 1.4 + 0.3 * Math.max(0, L2), lean: 0.28 + 0.04 * Math.abs(C), head: -0.2, air: 4.5 * Math.max(0, Math.sin(2 * f - 0.6)) };
};
// a sitting pose (use with { anchor: 'hip' }): thighs forward, shins hanging, hands on the edge; swing = legs dangling
const krSit = (t, swing = 1) => { const b = Math.sin(t * 1.6); return { legL: -1.45, legR: -1.35, kneeL: 1.45 + Math.sin(t * 1.3) * 0.12 * swing, kneeR: 1.3 + Math.sin(t * 1.3 + 2) * 0.12 * swing, armL: -0.25, armR: -0.4, elL: 0.3, elR: 0.25, lean: -0.05 + b * 0.015, head: 0.1 + Math.sin(t * 0.5) * 0.06 }; };
// climbing: arms reach up in turn, one knee high
const krClimb = (t, sp = 1) => { const f = t * TAU * sp, L = Math.sin(f); return { armL: -2.7 + L * 0.35, armR: -2.5 - L * 0.35, elL: 0.3, elR: 0.4, legL: -0.9 - L * 0.4, legR: 0.1 + L * 0.3, kneeL: 1.6, kneeR: 0.6, lean: -0.05, head: -0.3 }; };
// jumping / falling poses
const krLeap = (u) => ({ armL: lerp(0.5, -2.6, u), armR: lerp(0.3, -2.3, u), elL: 0.2, elR: 0.3, legL: lerp(0.3, -0.8, u), legR: lerp(0.2, 0.6, u), kneeL: lerp(1.0, 0.3, u), kneeR: lerp(1.0, 1.2, u), lean: lerp(0.4, 0.7, u), head: -0.2 });


// ---- the force field: invisible, except where it is struck: a ring of cyan triangles from (x, y)
function krFieldHit(x, y, u, R0 = 520, key = 'fh') {
  if (u <= 0 || u >= 1) return;
  const cell = 46, front = R0 * EZ.o3(u), fade = 1 - u, Rr = RNG('fieldmesh', key);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round';
  const n = Math.ceil(front / cell) + 2;
  for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
    const cx = x + (i + (j % 2 ? 0.5 : 0)) * cell, cy = y + j * cell * 0.866, d = Math.hypot(cx - x, cy - y);
    if (d > front) continue;
    const ring = Math.exp(-(((front - d) / 70) ** 2)), k = (0.25 + 0.75 * ring) * fade * (0.6 + 0.4 * Rr.f());
    const up = (i + j) % 2 === 0, T = up ? [[cx, cy - cell * 0.5], [cx + cell * 0.5, cy + cell * 0.36], [cx - cell * 0.5, cy + cell * 0.36]] : [[cx, cy + cell * 0.5], [cx + cell * 0.5, cy - cell * 0.36], [cx - cell * 0.5, cy - cell * 0.36]];
    krPoly(T); ctx.fillStyle = `rgba(95,227,255,${0.22 * k})`; ctx.fill(); ctx.strokeStyle = `rgba(230,253,255,${0.85 * k})`; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
  krGlow(x, y, 220 * (1 - u * 0.5), 'rgba(140,240,255,0.95)', fade * 1.2);
}
// the whole dome lit (alpha a), as a hemisphere of triangles over centre (cx, cy) radius rx/ry
function krDome(cx, cy, rx, ry, a, key = 'dome') {
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const rows = 9, cols = 18;
  const pt = (i, j) => { const th = i / cols * TAU + TT * 0.05, ph = j / rows * Math.PI / 2; return [cx + Math.cos(th) * Math.cos(ph) * rx, cy - Math.sin(ph) * ry * 1.6 + Math.sin(th) * Math.cos(ph) * ry * 0.35]; };
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const A = pt(i, j), B = pt(i + 1, j), C = pt(i, j + 1), D = pt(i + 1, j + 1), wave = 0.5 + 0.5 * Math.sin(TT * 4 - j * 0.8 + i * 0.3);
    for (const T of [[A, B, D], [A, D, C]]) { krPoly(T); ctx.strokeStyle = `rgba(150,240,255,${a * (0.35 + 0.5 * wave)})`; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = `rgba(95,227,255,${a * 0.05 * wave})`; ctx.fill(); }
  }
  ctx.restore();
}
// floating particles (pollen, dust, embers)
function krMotes(key, n, c, o = {}) {
  const R = RNG('motes', key); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = c;
  for (let i = 0; i < n; i++) { const x = mod(R.r(-100, 1180) + TT * R.r(-20, 30) * (o.wind ?? 1), 1280) - 100, y = mod(R.r(0, 2000) - TT * R.r(10, 60) * (o.rise ?? 1), 2000) - 40, s = R.r(1.5, o.size ?? 4);
    ctx.globalAlpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(TT * 3 + i)); ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function krStars(key, n, y1) { const R = RNG('stars', key); ctx.save(); ctx.fillStyle = '#dfe6f2'; for (let i = 0; i < n; i++) { ctx.globalAlpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(TT * R.r(1, 4) + i)); const s = R.r(1, 3); ctx.fillRect(R.r(-100, 1180), R.r(-200, y1), s, s); } ctx.restore(); }
function krBolt(x0, y0, x1, y1, key, o = {}) {
  const R = RNG(key, Math.floor(F / (o.every ?? 3))), n = o.n ?? 10, P = [[x0, y0]];
  for (let i = 1; i < n; i++) { const u = i / n; P.push([lerp(x0, x1, u) + R.n(o.jag ?? 40), lerp(y0, y1, u) + R.n((o.jag ?? 40) * 0.3)]); }
  P.push([x1, y1]); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round';
  for (const [w, c, a] of [[16, KR.cyan, 0.18], [6, KR.cyan, 0.6], [2.5, KR.cyanHot, 1]]) { ctx.globalAlpha = (o.a ?? 1) * a; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
  ctx.restore();
}

// ---- type (screen space, through DEFER)
function krText(str, x, y, size, color, o = {}) {
  ctx.save(); ctx.font = `${o.weight ?? 900} ${size}px ${o.font ?? KR_FONT}`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'alphabetic';
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${o.ls ?? 0}px`;
  if (o.shadow !== false) { ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = o.blur ?? 16; ctx.shadowOffsetY = 4; }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke; ctx.strokeStyle = 'rgba(0,0,0,0.92)'; ctx.strokeText(str, x, y); }
  ctx.fillStyle = color; ctx.fillText(str, x, y); const w = ctx.measureText(str).width; ctx.restore(); return w;
}
const KR_CX = 540;   // the frame centre (captions and labels are centred on the frame)
function krCaption(words, t0, y = 1360) {
  const f = () => {
    const size = 88, k = 0.86 + 0.14 * EZ.back(clamp((TT - t0) / 0.13));
    ctx.save(); ctx.font = `900 ${size}px ${KR_FONT}`; const sp = size * 0.25, ws = words.map(([w]) => ctx.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1); ctx.restore();
    const fit = Math.min(1, 800 / tot);
    ctx.save(); ctx.translate(KR_CX, y); ctx.scale(k * fit, k * fit); let x = -tot / 2;
    words.forEach(([w, key], i) => { krText(w, x + ws[i] / 2, 0, size, key ? KR.yellow : KR.white, { stroke: 12, blur: 20 }); x += ws[i] + sp; });
    ctx.restore();
  };
  if (DEFER) DEFER.push(f); else f();
}
function krLabel(str) {
  const f = () => {
    const y = 290, size = 25;
    ctx.save(); ctx.font = `700 ${size}px ${KR_MONO}`; if ('letterSpacing' in ctx) ctx.letterSpacing = '3px'; const w = ctx.measureText(str).width + 34; ctx.restore();
    const x0 = KR_CX - w / 2;
    ctx.save(); ctx.fillStyle = 'rgba(6,10,18,0.55)'; ctx.beginPath(); ctx.roundRect(x0 - 22, y - 33, w + 44, 48, 24); ctx.fill();
    ctx.fillStyle = KR.red; ctx.globalAlpha = 0.5 + 0.5 * (Math.floor(TT * 2) % 2); ctx.beginPath(); ctx.arc(x0 + 9, y - 9, 8, 0, TAU); ctx.fill(); ctx.restore();
    krText(str, x0 + 34, y, size, '#d5dae4', { font: KR_MONO, weight: 700, align: 'left', ls: 3, shadow: false });
  };
  if (DEFER) DEFER.push(f); else f();
}
function krCounter(n, flash = 0) {   // tributes left, top right (inside the safe area)
  const f = () => {
    const x = 850, y = 420;
    krText('TRIBUTE', x, y - 64, 22, '#aab4c4', { font: KR_MONO, weight: 700, ls: 4, shadow: false });
    krText(String(n), x, y, 70, flash > 0 ? krMix(KR.white, KR.red, flash) : KR.white, { stroke: 8 });
  };
  if (DEFER) DEFER.push(f); else f();
}
function krTag(str, x, y, c = KR.amber, a = 1, size = 28) {   // a boxed label (screen coords)
  if (a <= 0) return;
  const f = () => { ctx.save(); ctx.globalAlpha = a; ctx.font = `700 ${size}px ${KR_MONO}`; if ('letterSpacing' in ctx) ctx.letterSpacing = '2px'; const w = ctx.measureText(str).width + 30;
    ctx.fillStyle = 'rgba(5,10,20,0.82)'; ctx.fillRect(x - w / 2, y - size - 8, w, size + 22); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - size - 8, w, size + 22);
    ctx.fillStyle = c; ctx.textAlign = 'center'; ctx.fillText(str, x, y + 2); ctx.restore(); };
  if (DEFER) DEFER.push(f); else f();
}
function krFlash(u, c = '#ffffff', peak = 1) { if (u < 0 || u > 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = c; ctx.globalAlpha = peak * (1 - u); ctx.fillRect(0, 0, W, H); ctx.restore(); }
function krPost() {
  const g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.22, W / 2, H * 0.5, H * 0.78);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R = RNG('grain', F); ctx.save(); ctx.globalAlpha = 0.045; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 900; i++) ctx.fillRect(R.r(0, W), R.r(0, H), 2, 2); ctx.restore();
}

const STYLE = {
  name: 'cristal',
  paper: '#04060b',
  backdrop(c) { fillAll(c); },
  window(P, key, src) { ctx.save(); krPoly(P); ctx.clip(); ctx.drawImage(src, 0, 0); ctx.restore(); },
  blob(P, c) { krFill(P, c); },
  hero(x, y, r) { krFigure(x, y + r, r * 2, { rim: KR.amber, hair: 'messy' }); },
  heroColor: '#edb44a',
  post() { krPost(); },
  ones: true,
};
