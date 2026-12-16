// ===================== atmosphere & post: light shafts, fog, particles, grade, vignette, grain =====================
let GRAIN = null;
function grainTile() {
  if (GRAIN) return GRAIN; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), im = g.createImageData(256, 256), r = RNG(77);
  for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (r() - 0.5) * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0); GRAIN = c; return c;
}
function postFX(o = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  // colour grade: tint shadows / highlights
  if (o.grade !== false) {
    ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = lg(0, 0, 0, H, [[0, rgba(o.top || '#3b5a7a', 0.35)], [1, rgba(o.bottom || '#7a4a2a', 0.3)]]); ctx.fillRect(0, 0, W, H);
  }
  // pool of light on the subject: everything outside it falls off into shadow
  if (o.spot) { const [sx, sy, sr] = o.spot; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rg(sx, sy, sr * 0.35, sr * 1.6, [[0, 'rgb(255,255,255)'], [1, `rgb(${o.spotK ?? 90},${o.spotK ?? 90},${(o.spotK ?? 90) + 12})`]]); ctx.fillRect(0, 0, W, H); }
  // vignette
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = rg(W / 2, H * 0.46, H * 0.28, H * 0.78, [[0, 'rgba(0,0,0,0)'], [0.65, `rgba(0,0,0,${(o.vig ?? 0.55) * 0.45})`], [1, `rgba(0,0,0,${o.vig ?? 0.55})`]]); ctx.fillRect(0, 0, W, H);
  // letterbox-free cinematic film grain
  const gt = grainTile(), r = RNG(Math.floor(T * FPS) + 3);
  ctx.globalAlpha = o.grain ?? 0.06; ctx.globalCompositeOperation = 'overlay';
  const ox = Math.floor(r() * 256), oy = Math.floor(r() * 256);
  for (let y = -oy; y < H; y += 256) for (let x = -ox; x < W; x += 256) ctx.drawImage(gt, x, y);
  ctx.restore();
}
let FXLOG = null; const fxlog = (k) => { if (FXLOG) FXLOG.push([T, k]); };
// volumetric light shaft from a window/opening: polygon from a source quad toward the floor
function shaft(x0, y0, w0, x1, y1, w1, c = '#fff1c9', a = 0.22) {
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = lg(x0, y0, x1, y1, [[0, rgba(c, a)], [0.7, rgba(c, a * 0.4)], [1, rgba(c, 0)]]);
  P([[x0 - w0 / 2, y0], [x0 + w0 / 2, y0], [x1 + w1 / 2, y1], [x1 - w1 / 2, y1]]); ctx.fill();
  // floating dust in the beam
  const r = RNG(Math.round(x0 * 7 + y0));
  for (let i = 0; i < 26; i++) {
    const u = (r() + T * 0.02 * (0.5 + r())) % 1, v = r(), px = lerp(lerp(x0 - w0 / 2, x0 + w0 / 2, v), lerp(x1 - w1 / 2, x1 + w1 / 2, v), u), py = lerp(y0, y1, u) + Math.sin(T + i) * 6;
    ctx.fillStyle = rgba(c, a * 2.2 * (1 - u)); ell(px, py, 2.2, 2.2); ctx.fill();
  }
  ctx.restore();
}
// low fog band
function fog(y, h, c = '#9aa6b8', a = 0.25, seed = 1) {
  ctx.save();
  for (let i = 0; i < 5; i++) {
    const r = RNG(seed * 31 + i), x = ((r() * W * 1.6 + T * (12 + r() * 18)) % (W * 1.6)) - W * 0.3;
    ctx.fillStyle = rg(x, y + (r() - 0.5) * h * 0.5, 0, W * 0.55, [[0, rgba(c, a)], [1, rgba(c, 0)]]);
    ctx.save(); ctx.translate(x, y); ctx.scale(1, h / (W * 0.55)); ctx.translate(-x, -y); ctx.fillRect(x - W * 0.6, y - W * 0.6, W * 1.2, W * 1.2); ctx.restore();
  }
  ctx.restore();
}
// particles: snow / embers / dust / ash
function particles(kind, n = 120, seed = 5, o = {}) {
  const r = RNG(seed); ctx.save();
  for (let i = 0; i < n; i++) {
    const z = 0.3 + r() * 0.7, sp = (o.speed ?? 1) * z, x0 = r() * (W + 200) - 100, y0 = r() * H, ph = r() * TAU;
    let x, y, rad, col, a;
    if (kind === 'snow') { y = (y0 + T * 160 * sp) % (H + 40) - 20; x = x0 + Math.sin(T * 1.3 + ph) * 30 * z + (o.wind || 0) * T * 120 * z; x = ((x % (W + 200)) + W + 200) % (W + 200) - 100; rad = 2 + z * 5; col = '#ffffff'; a = 0.45 + z * 0.5; }
    else if (kind === 'embers') { y = H - ((H - y0 + T * 120 * sp) % (H + 40)); x = x0 + Math.sin(T * 2 + ph) * 25; rad = 1.5 + z * 3; col = r() > 0.5 ? '#ffb347' : '#ff5a1f'; a = 0.5 + 0.5 * Math.sin(T * 6 + ph); }
    else if (kind === 'sparks') { y = H - ((H - y0 + T * 260 * sp) % (H + 40)); x = x0 + Math.sin(T * 3 + ph) * 40; rad = 1.2 + z * 2.4; col = o.c || '#9bffb0'; a = 0.6 + 0.4 * Math.sin(T * 9 + ph); }
    else { y = (y0 + Math.sin(T * 0.4 + ph) * 30) % H; x = x0 + Math.cos(T * 0.3 + ph) * 30; rad = 1 + z * 2; col = o.c || '#f5e6c8'; a = 0.25 * z; }
    if (kind === 'embers' || kind === 'sparks') { glow(x, y, rad * 5, col, a * 0.4); }
    ctx.fillStyle = rgba(col, clamp(a)); ell(x, y, rad, rad); ctx.fill();
  }
  ctx.restore();
}
// torch / candle flame with flicker and glow
function flame(x, y, s = 1, seed = 1, c = '#ffb347') {
  const fl = 1 + noise1(T * 9, seed) * 0.12 + noise1(T * 23, seed + 4) * 0.06;
  glow(x, y - 10 * s, 260 * s * fl, c, 0.35);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s * fl);
  const sw = noise1(T * 6, seed + 2) * 6;
  ctx.fillStyle = rg(0, -10, 2, 40, [[0, '#fff6d8'], [0.4, '#ffcf5a'], [0.8, '#ff7a1a'], [1, 'rgba(255,80,20,0)']]);
  ctx.beginPath(); ctx.moveTo(-16, 0); ctx.quadraticCurveTo(-18, -26, sw, -62); ctx.quadraticCurveTo(18, -26, 16, 0); ctx.quadraticCurveTo(0, 10, -16, 0); ctx.fill();
  ctx.restore();
}
// explosion burst (u 0..1)
function burst(x, y, R, u, c1 = '#fff2c0', c2 = '#ff7a1a', seed = 3) {
  if (u <= 0 || u >= 1) return; fxlog('burst'); const e = EZ.o3(u), r = RNG(seed);
  glow(x, y, R * 2.2 * e, c2, 0.9 * (1 - u));
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 22; i++) { const a = r() * TAU, l = R * (0.6 + r() * 0.8) * e; ctx.strokeStyle = rgba(c1, 0.8 * (1 - u)); ctx.lineWidth = 6 * (1 - u) + 1; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * l * 0.3, y + Math.sin(a) * l * 0.3); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke(); }
  ctx.fillStyle = rg(x, y, 0, R * e, [[0, rgba(c1, 1 - u)], [0.5, rgba(c2, 0.7 * (1 - u))], [1, rgba(c2, 0)]]); ell(x, y, R * e, R * e); ctx.fill();
  ctx.restore();
  // smoke puffs
  for (let i = 0; i < 9; i++) { const a = r() * TAU, l = R * 0.9 * e * (0.6 + r() * 0.6); ctx.fillStyle = `rgba(40,36,40,${0.55 * u * (1 - u) * 2})`; ell(x + Math.cos(a) * l, y + Math.sin(a) * l - u * 60, R * 0.35 * e, R * 0.3 * e); ctx.fill(); }
}
// magic circle (sigil) on the ground or in the air
function sigil(x, y, R, c = '#9bffb0', a = 1, tilt = 0.35, spin = 0) {
  if (a > 0.3) fxlog('sigil');
  ctx.save(); ctx.translate(x, y); ctx.scale(1, tilt); ctx.rotate(spin); ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = rgba(c, 0.85 * a); ctx.shadowColor = c; ctx.shadowBlur = 25;
  ctx.lineWidth = 6; ell(0, 0, R, R); ctx.stroke(); ctx.lineWidth = 3; ell(0, 0, R * 0.82, R * 0.82); ctx.stroke(); ell(0, 0, R * 0.4, R * 0.4); ctx.stroke();
  for (let i = 0; i < 6; i++) { const t1 = (i / 6) * TAU, t2 = ((i + 2) / 6) * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(t1) * R * 0.82, Math.sin(t1) * R * 0.82); ctx.lineTo(Math.cos(t2) * R * 0.82, Math.sin(t2) * R * 0.82); ctx.stroke(); }
  for (let i = 0; i < 24; i++) { const t1 = (i / 24) * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(t1) * R * 0.86, Math.sin(t1) * R * 0.86); ctx.lineTo(Math.cos(t1) * R * 0.96, Math.sin(t1) * R * 0.96); ctx.stroke(); }
  ctx.restore();
}
// lightning bolt between two points
function bolt(a, b, c = '#bff0ff', w = 6, seed = 1, al = 1) {
  fxlog('bolt');
  const r = RNG(seed + Math.floor(T * 20)), pts = [a]; const n = 10;
  for (let i = 1; i < n; i++) { const p = mix2(a, b, i / n), d = perp(norm2(sub(b, a))); pts.push(add(p, mul(d, (r() - 0.5) * dist(a, b) * 0.12))); }
  pts.push(b);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.shadowColor = c; ctx.shadowBlur = 30; ctx.lineJoin = 'round';
  ctx.strokeStyle = rgba(c, 0.6 * al); ctx.lineWidth = w * 2.4; P(pts, false); ctx.stroke(); ctx.strokeStyle = rgba('#ffffff', al); ctx.lineWidth = w * 0.7; P(pts, false); ctx.stroke(); ctx.restore();
}
