// Engine: shots with moving camera (+ zoom punch), transitions, UI, captions.
const SHOTS = []; let DURATION = 88.6;
// shot(t, opts): opts.cam [[x,y,z],[x,y,z]] (world point at screen centre, zoom), opts.d(t,k,T) world draw, opts.ui(t,T) screen draw
function shot(t, o) { SHOTS.push(Object.assign({ t, tr: 'fade', punch: 1, e: ease, set: o.set || '' }, o)); }
function finalizeShots() {
  SHOTS.sort((a, b) => a.t - b.t);
  const durOf = (i) => (i + 1 < SHOTS.length ? SHOTS[i + 1].t : DURATION) - SHOTS[i].t;
  // long shots (> 2.45 s) get a second framing halfway: tighter, slightly shifted, hard cut with a zoom punch
  const extra = [];
  SHOTS.forEach((s, i) => {
    const d = durOf(i); if (d <= 2.45 || s.noSplit) return;
    const off = d * 0.5, [a, b] = s.cam, bb = b || a, z = 1.2;
    const mid = [lerp(a[0], bb[0], 0.5), lerp(a[1], bb[1], 0.5), lerp(a[2], bb[2], 0.5)];
    const sx = (s.splitDx ?? 40), sy = (s.splitDy ?? -60);
    extra.push(Object.assign({}, s, { t: s.t + off, tr: 'cut', punch: 1.2, e: ease, cam: [[mid[0] + sx, mid[1] + sy, mid[2] * z], [bb[0] + sx * 1.2, bb[1] + sy, bb[2] * z * 1.04]],
      d: (t, k, T) => s.d(t + off, k, T), ui: s.ui ? (t, T) => s.ui(t + off, T) : null, split: 1 }));
  });
  SHOTS.push(...extra); SHOTS.sort((a, b) => a.t - b.t);
  SHOTS.forEach((s, i) => { s.i = i; s.dur = durOf(i); });
}
function camAt(sh, t) {
  const k = sh.e(clamp(t / sh.dur));
  let [a, b] = sh.cam; b = b || a;
  let x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k), z = lerp(a[2], b[2], k), r = lerp(a[3] || 0, b[3] || 0, k);
  // zoom punch at the cut and gentle handheld drift
  z *= 1 + 0.07 * sh.punch * Math.exp(-t * 6) * (1 - Math.exp(-t * 40)) + 0.004 * Math.sin(t * 1.3 + sh.i);
  x += noise1(t * 0.6 + sh.i * 10) * 5; y += noise1(t * 0.5 + sh.i * 20) * 5;
  if (sh.shake) { const s = sh.shake(t); x += noise1(t * 25) * s; y += noise1(t * 23 + 5) * s; }
  return [x, y, z, r];
}
function drawScene(sh, T) {
  const t = T - sh.t, k = t / sh.dur;
  const [x, y, z, r] = camAt(sh, t);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  rect(0, 0, W, H, '#0b0716');
  ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.rotate(r); ctx.translate(-x, -y);
  sh.d(t, k, T);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  vignette(sh.vig ?? 0.5);
  if (sh.ui) sh.ui(t, T);
}
function drawFrame(T) {
  if (!SHOTS.length) buildShots();
  T = Math.min(T, DURATION - 1 / FPS);
  let i = SHOTS.length - 1; while (i > 0 && SHOTS[i].t > T) i--;
  const sh = SHOTS[i], t = T - sh.t, prev = SHOTS[i - 1];
  const TD = sh.trDur || 0.28;
  drawScene(sh, T);
  if (prev && t < TD && sh.tr !== 'cut') {
    const L = layer('prev'); withCtx(L.getContext('2d'), () => drawScene(prev, T));
    const k = t / TD;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (sh.tr === 'fade') { ctx.globalAlpha = 1 - ease(k); ctx.drawImage(L, 0, 0); }
    else if (sh.tr === 'zoom') { const s = 1 + 0.35 * ei(k); ctx.globalAlpha = 1 - ease(k); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2); ctx.filter = `blur(${8 * k}px)`; ctx.drawImage(L, 0, 0); }
    else if (sh.tr === 'whip') { const dx = -W * ei(k) * (sh.dir || 1); ctx.filter = `blur(${20 * Math.sin(k * PI)}px)`; ctx.drawImage(L, dx, 0); }
    else if (sh.tr === 'glow') { ctx.globalAlpha = 1 - ease(k); ctx.drawImage(L, 0, 0); ctx.globalAlpha = Math.sin(k * PI) * 0.75; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(W / 2, H / 2, 0, H * 0.8, [[0, '#d8c4ff'], [1, 'rgba(120,80,255,0)']]); ctx.fillRect(0, 0, W, H); }
    else if (sh.tr === 'dip') { const a = Math.sin(k * PI); if (k < 0.5) { ctx.drawImage(L, 0, 0); } ctx.globalAlpha = a; rect(0, 0, W, H, '#0b0716'); }
    ctx.restore();
  }
  if (sh.tr === 'whip' && t < TD) { /* incoming slides from the right */ }
  captions(T);
  grain(T);
}
let GRAIN = null;
function grain(T) {
  if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = 256; GRAIN.height = 256; const g = GRAIN.getContext('2d'), d = g.createImageData(256, 256); const r = rng(5); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 14; } g.putImageData(d, 0, 0); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'overlay'; const ox = Math.floor(hash(Math.floor(T * 24)) * 256), oy = Math.floor(hash(Math.floor(T * 24) + 7) * 256);
  ctx.fillStyle = ctx.createPattern(GRAIN, 'repeat'); ctx.translate(-ox, -oy); ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore();
}
