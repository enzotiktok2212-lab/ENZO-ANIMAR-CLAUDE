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
function krSun(x, y, r, c = '#fff8ec') { krGlow(x, y, r * 6, 'rgba(255,240,220,0.45)'); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }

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

// ---- silhouettes: one figure with poses. pose: { legL, legR, armL, armR (radians from down), lean, crouch }
function krFigure(x, y, h, o = {}) {
  const s = h / 100, p = o.pose || {};
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(p.lean ?? 0);
  const cr = p.crouch ?? 0, hip = -44 + cr * 14;
  const limb = (px, py, a, len, w) => { ctx.save(); ctx.translate(px, py); ctx.rotate(a); ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, len, w / 2); ctx.restore(); };
  const shape = () => {
    ctx.beginPath(); ctx.ellipse(0, hip - 44, 8.5, 9.5, 0, 0, TAU); ctx.fill();                       // head
    ctx.beginPath(); ctx.moveTo(-9, hip - 33); ctx.lineTo(9, hip - 33); ctx.lineTo(10.5, hip + 2); ctx.lineTo(-10.5, hip + 2); ctx.closePath(); ctx.fill();   // torso
    limb(-5, hip, p.legL ?? 0.04, 46 - cr * 6, 8); ctx.fill(); limb(5, hip, p.legR ?? -0.04, 46 - cr * 6, 8); ctx.fill();
    limb(-9.5, hip - 30, p.armL ?? 0.18, 33, 6); ctx.fill(); limb(9.5, hip - 30, p.armR ?? -0.18, 33, 6); ctx.fill();
    if (o.hair === 'messy') { const R = RNG('hair'); ctx.beginPath(); for (let i = 0; i < 9; i++) { const a = -Math.PI + i / 8 * Math.PI; ctx.moveTo(0, hip - 46); ctx.arc(Math.cos(a) * 8, hip - 48 + Math.sin(a) * 6, 4 + R.f() * 2, 0, TAU); } ctx.fill(); }
    if (o.hair === 'pigtails') { ctx.beginPath(); ctx.ellipse(-11, hip - 40, 3.5, 8, 0.4, 0, TAU); ctx.ellipse(11, hip - 40, 3.5, 8, -0.4, 0, TAU); ctx.fill(); }
    if (o.hair === 'braid') { limb(0, hip - 40, 0.25, 26, 5); ctx.fill(); }
    if (o.hair === 'long') { ctx.beginPath(); ctx.roundRect(-10, hip - 50, 20, 24, 8); ctx.fill(); }
  };
  if (o.rim) { ctx.save(); ctx.translate(1.7, -1); ctx.fillStyle = o.rim; shape(); ctx.restore(); }
  ctx.fillStyle = o.color || KR.sil; shape();
  if (o.brooch) { ctx.restore(); krGlow(x + 2 * s, y + (hip - 22) * s, 18 * s, 'rgba(255,215,100,0.9)', o.brooch); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = KR.gold; ctx.globalAlpha = o.brooch; ctx.beginPath(); ctx.arc(2, hip - 22, 2.6, 0, TAU); ctx.fill(); }
  if (o.axe) { ctx.save(); ctx.translate(9.5, hip - 30); ctx.rotate(p.armR ?? -0.18); ctx.translate(0, 31); ctx.rotate(o.axeRot ?? 2.6); ctx.fillStyle = KR.sil; ctx.fillRect(-1.5, -30, 3, 34); krPoly([[-1, -30], [13, -36], [15, -20], [-1, -22]]); ctx.fill(); if (o.axeGlint) { ctx.strokeStyle = KR.red; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(13, -36); ctx.lineTo(15, -20); ctx.stroke(); } ctx.restore(); }
  if (o.bow) { ctx.save(); ctx.translate(-9.5, hip - 30); ctx.rotate(p.armL ?? 0.18); ctx.translate(0, 30); ctx.strokeStyle = KR.sil; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 24, -1.2, 1.2); ctx.stroke(); ctx.restore(); }
  ctx.restore();
  if (o.hero) SPARK_AT = toScreen(x, y - h * 0.6);
}
// walk / run cycles
const krWalk = (t, sp = 1, amp = 0.45) => { const a = Math.sin(t * TAU * sp) * amp; return { legL: a, legR: -a, armL: -a * 0.8 + 0.1, armR: a * 0.8 - 0.1 }; };
const krRun = (t, sp = 1.8) => ({ ...krWalk(t, sp, 0.8), lean: 0.22 });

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
const KR_CX = 490;   // the safe centre (left of the phone's right-side buttons)
function krCaption(words, t0, y = 1360) {
  const f = () => {
    const size = 88, k = 0.86 + 0.14 * EZ.back(clamp((TT - t0) / 0.13));
    ctx.save(); ctx.font = `900 ${size}px ${KR_FONT}`; const sp = size * 0.25, ws = words.map(([w]) => ctx.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1); ctx.restore();
    const fit = Math.min(1, 820 / tot);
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
