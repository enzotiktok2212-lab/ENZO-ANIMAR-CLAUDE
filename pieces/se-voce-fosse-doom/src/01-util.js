// ===================== utilities: math, easing, seeded randomness, colour =====================
const FPS = 30, W = 1080, H = 1920, TAU = Math.PI * 2;
let cv, ctx;               // main canvas / current drawing context
let T = 0;                 // current time (s) of the frame being drawn
let ST = 0;                // time since the current shot started
let SHOT = null;           // current shot

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, u) => a + (b - a) * u;
const mix2 = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
const smooth = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const EZ = {
  io: (u) => { u = clamp(u); return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; },
  o3: (u) => 1 - Math.pow(1 - clamp(u), 3),
  i3: (u) => Math.pow(clamp(u), 3),
  o5: (u) => 1 - Math.pow(1 - clamp(u), 5),
  back: (u) => { u = clamp(u); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); },
  el: (u) => { u = clamp(u); if (u === 0 || u === 1) return u; return Math.pow(2, -10 * u) * Math.sin((u * 10 - 0.75) * (TAU / 3)) + 1; },
};
// ramp: 0 before t0, eased to 1 over d seconds (in shot time)
const ramp = (t0, d = 0.4, e = EZ.io) => e(clamp((ST - t0) / d));
// seeded RNG (mulberry32)
function RNG(seed) { let a = (seed * 2654435761) >>> 0 || 1; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const hash = (n) => { const r = RNG(n * 7919 + 13); r(); return r(); };
// smooth 1D noise
function noise1(x, seed = 0) { const i = Math.floor(x), f = x - i, a = hash(i + seed * 1013), b = hash(i + 1 + seed * 1013); return lerp(a, b, f * f * (3 - 2 * f)) * 2 - 1; }

// ---- colour ----
function hex2rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function rgb2hex(c) { return '#' + c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join(''); }
function mixc(a, b, u) { const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex([lerp(A[0], B[0], u), lerp(A[1], B[1], u), lerp(A[2], B[2], u)]); }
const shade = (c, k) => (k >= 0 ? mixc(c, '#ffffff', k) : mixc(c, '#000000', -k));
function rgba(c, a) { const [r, g, b] = hex2rgb(c); return `rgba(${r},${g},${b},${a})`; }
// multiply colour by a light colour (tint)
function tint(c, l, k = 1) { const A = hex2rgb(c), L = hex2rgb(l); return rgb2hex(A.map((v, i) => lerp(v, (v * L[i]) / 255, k))); }

// ---- drawing helpers ----
function P(pts, close = true) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); if (close) ctx.closePath(); }
// smooth closed curve through points (Catmull-Rom → bezier)
function smoothPath(pts, close = true, k = 1) {
  const n = pts.length; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  const N = close ? n : n - 1;
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const q0 = !close && i === 0 ? p1 : p0, q3 = !close && i === n - 2 ? p2 : p3;
    ctx.bezierCurveTo(p1[0] + ((p2[0] - q0[0]) / 6) * k, p1[1] + ((p2[1] - q0[1]) / 6) * k, p2[0] - ((q3[0] - p1[0]) / 6) * k, p2[1] - ((q3[1] - p1[1]) / 6) * k, p2[0], p2[1]);
  }
  if (close) ctx.closePath();
}
function ell(x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); }
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function lg(x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function rg(x, y, r0, r1, stops, x1, y1) { const g = ctx.createRadialGradient(x1 ?? x, y1 ?? y, r0, x, y, r1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function glow(x, y, r, c, a = 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(x, y, 0, r, [[0, rgba(c, a)], [0.35, rgba(c, a * 0.35)], [1, rgba(c, 0)]]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
const perp = (v) => [-v[1], v[0]];
const norm2 = (v) => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
