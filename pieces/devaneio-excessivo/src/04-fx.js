// FX: glowing motes, music notes, hearts, sparkle bursts, dissolve particles
function motes(t, x, y, w, h, n = 40, seed = 1, col = '#cdb6ff', a = 0.8, rise = 40) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const px = x + r() * w + Math.sin(t * (0.6 + r()) + i) * 18, sp = rise * (0.5 + r()), py = y + ((r() * h - t * sp) % h + h) % h, s = 2 + r() * 5, tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
    ctx.fillStyle = rg(px, py, 0, s * 4, [[0, rgba(col, a * tw)], [1, rgba(col, 0)]]); ctx.fillRect(px - s * 4, py - s * 4, s * 8, s * 8);
  }
  ctx.restore();
}
function note(x, y, s, col, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ell(0, 0, 14, 10, col, -0.4); rect(10, -50, 5, 50, col); poly([15, -50, 36, -38, 36, -28, 15, -38], col); ctx.restore(); }
function notes(t, x, y, n = 6, seed = 2, col = '#d9c4ff') {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const k = ((t * 0.55 + i / n) % 1), px = x + Math.sin(k * 5 + i * 2) * 60 + (hash(i + seed) - 0.5) * 120, py = y - k * 320; note(px, py, 0.9 + hash(i * 3 + seed) * 0.6, col, Math.sin(k * PI) * 0.9); }
  ctx.restore();
}
function heart(x, y, s, col, a = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-36, -6, -22, -36, 0, -18); ctx.bezierCurveTo(22, -36, 36, -6, 0, 18); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
function hearts(t, x, y, n = 5, seed = 4) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const k = ((t * 0.5 + i / n) % 1); heart(x + Math.sin(k * 6 + i) * 50 + (hash(i + seed) - 0.5) * 160, y - k * 280, 0.8 + hash(i) * 0.7, '#e7b8ff', Math.sin(k * PI) * 0.85); } ctx.restore(); }
function burst(t0, t, x, y, n = 16, col = '#e2d2ff', R = 160, seed = 9) {
  const k = (t - t0) / 0.6; if (k < 0 || k > 1) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const a = i / n * TAU + hash(i + seed), d = R * eo(k) * (0.6 + 0.4 * hash(i * 7 + seed)); const s = 5 * (1 - k) + 1; ctx.fillStyle = rgba(col, 1 - k); ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, s, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function sparkle(x, y, s, a = 1, col = '#ffffff') { ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * 0.25 : s; const an = i / 8 * TAU; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
// dissolve: draws glow particles flying away from a rect area (k 0..1)
function dissolve(k, x, y, w, h, n = 90, seed = 7, col = '#d6c2ff') {
  if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = rng(seed);
  for (let i = 0; i < n; i++) { const px = x + r() * w, py = y + r() * h, d = r(), kk = clamp((k - d * 0.4) / 0.6); if (kk <= 0) continue; const qx = px + (r() - 0.3) * 260 * kk, qy = py - (120 + r() * 380) * kk, s = (2 + r() * 5) * (1 - kk * 0.6); ctx.fillStyle = rg(qx, qy, 0, s * 4, [[0, rgba(col, 0.9 * (1 - kk))], [1, rgba(col, 0)]]); ctx.fillRect(qx - s * 4, qy - s * 4, s * 8, s * 8); }
  ctx.restore();
}
// glowing circle stage/platform for imaginary scenes
function dreamStage(x, y, w, a = 1, t = 0) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a;
  ctx.fillStyle = rg(x, y, 0, w, [[0, 'rgba(200,170,255,0.5)'], [1, 'rgba(160,120,255,0)']]); ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.22); ctx.fillRect(-w, -w, 2 * w, 2 * w); ctx.restore();
  for (let i = 0; i < 4; i++) { const ang = -PI / 2 + (i - 1.5) * 0.35 + Math.sin(t * 0.8 + i) * 0.12; ctx.fillStyle = lg(x, y - 700, x, y, [[0, 'rgba(210,190,255,0)'], [1, 'rgba(210,190,255,0.16)']]); ctx.beginPath(); ctx.moveTo(x + (i - 1.5) * 80, y - 700); ctx.lineTo(x + Math.cos(ang) * 40 + (i - 1.5) * 60 - 90, y); ctx.lineTo(x + Math.cos(ang) * 40 + (i - 1.5) * 60 + 90, y); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
// imaginary sea + moon scene drawn in glow line style inside a rect (for bus window)
function dreamBeach(x, y, w, h, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rg(x + w * 0.6, y + h * 0.45, 0, w * 0.6, [[0, 'rgba(220,200,255,0.45)'], [1, 'rgba(180,140,255,0)']]); ctx.fillRect(x, y, w, h);
  circ(x + w * 0.62, y + h * 0.42, w * 0.09, 'rgba(240,230,255,0.8)');
  ctx.strokeStyle = 'rgba(220,205,255,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); for (let k = 0; k <= 20; k++) { const xx = x + k / 20 * w, yy = y + h * (0.58 + i * 0.07) + Math.sin(k * 0.8 + t * 2 + i) * 4; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
}
