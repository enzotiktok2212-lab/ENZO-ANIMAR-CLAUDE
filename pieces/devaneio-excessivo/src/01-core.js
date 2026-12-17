// Core: math, easing, colours, shape helpers. Canvas 1080×1920, world units = pixels at zoom 1.
const W = 1080, H = 1920, FPS = 30;
let ctx, cv;
const PI = Math.PI, TAU = PI * 2;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const inv = (a, b, x) => clamp((x - a) / (b - a));
const ease = (k) => (k = clamp(k), k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const eo = (k) => 1 - Math.pow(1 - clamp(k), 3);
const ei = (k) => Math.pow(clamp(k), 3);
const back = (k) => { k = clamp(k); const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const spring = (k, f = 3.2, d = 5) => { k = Math.max(0, k); return 1 - Math.exp(-d * k) * Math.cos(f * TAU * k * 0.5); };
const D = (deg) => deg * PI / 180;
function hash(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function noise1(x) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u) * 2 - 1; }
// colours
function hx(c) { c = c.replace('#', ''); return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; }
function mix(a, b, k) { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join(''); }
function rgba(c, a) { const A = hx(c); return `rgba(${A[0]},${A[1]},${A[2]},${a})`; }
const shade = (c, k) => mix(c, '#0b0716', k);      // darker, towards the night purple-black
const tint = (c, k) => mix(c, '#ffffff', k);
// palette (night purple, like the reference)
const PAL = {
  ink: '#0e0a1c', night: '#1a1430', night2: '#241b3f', wall: '#2c2346', wall2: '#3a2f58', floor: '#2a1f33', floor2: '#3b2b3d',
  wood: '#5a3e3c', wood2: '#704d47', glow: '#b48cff', glow2: '#d9c4ff', glowDeep: '#7a4dff', warm: '#ffc27a', warm2: '#ffdca8',
  moon: '#e8e2ff', city: '#ffd27e', skyDusk1: '#3b2a5c', skyDusk2: '#c47a8f', skyDusk3: '#f2b48a',
};
// shapes
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function fillRR(x, y, w, h, r, c) { rr(x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); }
function rect(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
function circ(x, y, r, c) { ctx.beginPath(); ctx.arc(x, y, Math.max(0.1, r), 0, TAU); ctx.fillStyle = c; ctx.fill(); }
function ell(x, y, rx, ry, c, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); ctx.fillStyle = c; ctx.fill(); }
function poly(pts, c) { ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
function lg(x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([k, c]) => g.addColorStop(k, c)); return g; }
function rg(x, y, r0, r1, stops) { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([k, c]) => g.addColorStop(k, c)); return g; }
function vgrad(x, y, w, h, c0, c1) { ctx.fillStyle = lg(0, y, 0, y + h, [[0, c0], [1, c1]]); ctx.fillRect(x, y, w, h); }
// soft light pool
function glowAt(x, y, r, c, a = 0.5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(x, y, 0, r, [[0, rgba(c, a)], [0.4, rgba(c, a * 0.35)], [1, rgba(c, 0)]]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
function darkPool(x, y, rx, ry, a = 0.35) { ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = rg(0, 0, 0, rx, [[0, `rgba(5,3,12,${a})`], [1, 'rgba(5,3,12,0)']]); ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore(); }
// tapered limb with round ends a→b, widths w1→w2
function limb(ax, ay, bx, by, w1, w2, c) {
  const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 0.01, ang = Math.atan2(dy, dx);
  const r1 = w1 / 2, r2 = w2 / 2, s = Math.asin(clamp((r1 - r2) / L, -1, 1));
  ctx.beginPath();
  ctx.arc(ax, ay, r1, ang + PI / 2 + s, ang - PI / 2 - s);
  ctx.arc(bx, by, r2, ang - PI / 2 - s, ang + PI / 2 + s);
  ctx.closePath(); ctx.fillStyle = c; ctx.fill();
}
// offscreen layers (for glow figures)
const LAYERS = {};
function layer(name) { let c = LAYERS[name]; if (!c) { c = document.createElement('canvas'); c.width = W; c.height = H; LAYERS[name] = c; } const x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); return c; }
function withCtx(c2, fn) { const old = ctx; ctx = c2; try { fn(); } finally { ctx = old; } }
