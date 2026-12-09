// =====================================================================
//  styles/silueta-neon/kit.js — night silhouettes with neon light (made from references with new-style.md)
//  Measured from the reference: near-black ground #04060b (42%), ink blue #141b26, steel #2f353f;
//  accents: amber #edb44a (lights, rim of the hero, titles), electric cyan (lightning, energy), caption
//  keyword yellow #f5c542. Flat shapes, no outlines; the hero is the only figure with a rim light.
//  Light is the subject: cones, halos, glows (additive). Motion on 1s, slow camera always moving.
//  Prefix: sn…  (never redeclare a kit/core.js name)
// =====================================================================
const SN = {
  ground: '#04060b', ink: '#141b26', steel: '#2f353f', fog: '#5b6472',
  amber: '#edb44a', amberHot: '#ffd98a', cyan: '#5fe3ff', cyanHot: '#d8fbff',
  yellow: '#f5c542', white: '#f4f2ea', red: '#ff3b3b', lava: '#ff6a1f', lavaHot: '#ffc46b',
  sil: '#020306',
};
const SN_FONT = '"Bebas Neue", Impact, "Oswald", "Inter Display", "Arial Black", "Liberation Sans", sans-serif';
const SN_MONO = '"JetBrains Mono", Consolas, Menlo, "DejaVu Sans Mono", monospace';

// a flat filled polygon (world coords)
function snPoly(P) { ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
function snFill(P, c, a = 1) { ctx.save(); ctx.globalAlpha *= a; snPoly(P); ctx.fillStyle = c; ctx.fill(); ctx.restore(); }
// vertical gradient sky
function snSky(top, bot, y0 = 0, y1 = H) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(-W, y0 - H, W * 3, (y1 - y0) + H * 2);
}
// an additive radial glow
function snGlow(x, y, r, c, a = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= a;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
// a light cone from (x, y) downward, width w at distance len
function snCone(x, y, len, w, c, a = 0.25) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(x, y, x, y + len); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.lineTo(x + 14, y); ctx.lineTo(x + w / 2, y + len); ctx.lineTo(x - w / 2, y + len); ctx.closePath(); ctx.fill(); ctx.restore();
}
// a jagged lightning bolt between two points (seeded; re-strikes every few frames)
function snBolt(x0, y0, x1, y1, key, o = {}) {
  const R = RNG(key, Math.floor(F / (o.every ?? 3))), n = o.n ?? 10, P = [[x0, y0]];
  for (let i = 1; i < n; i++) { const u = i / n; P.push([lerp(x0, x1, u) + R.r(-1, 1) * (o.jag ?? 40), lerp(y0, y1, u) + R.r(-1, 1) * (o.jag ?? 40) * 0.3]); }
  P.push([x1, y1]);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const [w, c, a] of [[o.w * 6 || 18, SN.cyan, 0.18], [o.w * 2.4 || 7, SN.cyan, 0.6], [o.w || 3, SN.cyanHot, 1]]) {
    ctx.globalAlpha = (o.a ?? 1) * a; ctx.strokeStyle = c; ctx.lineWidth = w; trace(P, false); ctx.stroke();
  }
  ctx.restore();
}
// a standing silhouette figure (feet at x, y; height h). rim: amber rim light on one side (the hero only)
function snFigure(x, y, h, o = {}) {
  const s = h / 100, P = [];
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  const lean = o.lean ?? 0; ctx.rotate(lean);
  const body = () => {
    ctx.beginPath();
    ctx.ellipse(0, -88, 8.5, 9.5, 0, 0, TAU);                        // head
    ctx.moveTo(-9, -76); ctx.lineTo(9, -76); ctx.lineTo(11, -42); ctx.lineTo(-11, -42); ctx.closePath();   // torso
    ctx.rect(-10, -44, 8, 44); ctx.rect(2, -44, 8, 44);              // legs
    const arm = o.arms ?? 0;                                         // 0 down, 1 up (covering ears)
    ctx.save(); ctx.translate(-10, -73); ctx.rotate(lerp(0.15, 2.6, arm)); ctx.rect(-3, 0, 6, 34); ctx.restore();
    ctx.save(); ctx.translate(10, -73); ctx.rotate(-lerp(0.15, 2.6, arm)); ctx.rect(-3, 0, 6, 34); ctx.restore();
  };
  if (o.rim) { ctx.save(); ctx.translate(1.6, -0.8); body(); ctx.fillStyle = o.rimColor || SN.amber; ctx.fill(); ctx.restore(); }
  body(); ctx.fillStyle = o.color || SN.sil; ctx.fill();
  if (o.glasses) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = SN.cyan; ctx.beginPath(); ctx.ellipse(3, -89, 3, 2.2, 0, 0, TAU); ctx.ellipse(-4, -89, 3, 2.2, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
  SPARK_AT = toScreen(x, y - h * 0.6);
}
// screen-space text with letter-spacing and a dark shadow
function snText(str, x, y, size, color, o = {}) {
  ctx.save(); ctx.font = `${o.weight ?? 900} ${size}px ${o.font ?? SN_FONT}`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'alphabetic';
  if (o.sx) { ctx.translate(x, y); ctx.scale(o.sx, 1); x = 0; y = 0; }
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${o.ls ?? 0}px`;
  if (o.shadow !== false) { ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = o.blur ?? 14; ctx.shadowOffsetY = 4; }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke; ctx.strokeStyle = 'rgba(0,0,0,0.9)'; ctx.strokeText(str, x, y); }
  ctx.fillStyle = color; ctx.fillText(str, x, y);
  const w = ctx.measureText(str).width * (o.sx ?? 1); ctx.restore(); return w;
}
// a word-by-word caption: words = [[text, isKey], ...], centred at y; pops in at t0
function snCaption(words, t0, y = 1350) {
  const f = () => {
    const size = 104, k = 0.88 + 0.12 * EZ.back(clamp((TT - t0) / 0.14));
    ctx.save(); ctx.font = `900 ${size}px ${SN_FONT}`; if ('letterSpacing' in ctx) ctx.letterSpacing = '1px';
    const sp = size * 0.26, ws = words.map(([w]) => ctx.measureText(w).width * 0.86), tot = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
    ctx.restore();
    ctx.save(); ctx.translate(W / 2 - 50, y); ctx.scale(k, k);
    let x = -tot / 2;
    words.forEach(([w, key], i) => { snText(w, x + ws[i] / 2, 0, size, key ? SN.yellow : SN.white, { sx: 0.86, stroke: 10, blur: 18 }); x += ws[i] + sp; });
    ctx.restore();
  };
  if (DEFER) DEFER.push(f); else f();
}
// the broadcast label at the top: ● EN VIVO · ...
function snLabel(str, live = true) {
  const f = () => {
    const y = 286, size = 26;
    ctx.save(); ctx.font = `700 ${size}px ${SN_MONO}`; if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
    const w = ctx.measureText(str).width + (live ? 34 : 0); ctx.restore();
    const x0 = W / 2 - 50 - w / 2;
    ctx.save(); ctx.fillStyle = 'rgba(8,10,16,0.55)'; ctx.beginPath(); ctx.roundRect(x0 - 22, y - 34, w + 44, 50, 25); ctx.fill(); ctx.restore();
    if (live) { ctx.save(); ctx.fillStyle = SN.red; ctx.globalAlpha = 0.55 + 0.45 * (Math.floor(TT * 2) % 2); ctx.beginPath(); ctx.arc(x0 + 9, y - 9, 8, 0, TAU); ctx.fill(); ctx.restore(); }
    snText(str, x0 + (live ? 34 : 0), y, size, '#c9ced8', { font: SN_MONO, weight: 700, align: 'left', ls: 3, shadow: false });
  };
  if (DEFER) DEFER.push(f); else f();
}
// a soft vignette and film grain on top of everything
function snPost() {
  const g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.25, W / 2, H * 0.5, H * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R = RNG('grain', F); ctx.save(); ctx.globalAlpha = 0.05; ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 900; i++) ctx.fillRect(R.r(0, W), R.r(0, H), 2, 2);
  ctx.restore();
}

const STYLE = {
  name: 'silueta-neon',
  paper: '#04060b',
  backdrop(c) { fillAll(c); },
  window(P, key, src) { ctx.save(); trace(P, true); ctx.clip(); ctx.drawImage(src, 0, 0); ctx.restore(); },
  blob(P, c) { snFill(P, c); },
  hero(x, y, r) { snFigure(x, y + r, r * 2, { rim: true }); },
  heroColor: '#edb44a',
  post() { snPost(); },
  ones: true,
};
