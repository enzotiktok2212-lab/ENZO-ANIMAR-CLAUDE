// ===================== lighting & materials =====================
// LIGHT is set by each set: key = unit vector pointing from the subject TOWARD the key light (screen space),
// keyC = key colour, rim = unit vector toward the back light, rimC = rim colour, amb = ambient tint, line = ink colour.
let LIGHT = { key: [-0.6, -0.8], keyC: '#fff1d6', rim: [0.9, -0.4], rimC: '#9fd0ff', amb: '#8a8fa8', ambK: 0.3, line: '#120e12', shadowA: 0.5 };
function setLight(o) { LIGHT = Object.assign({ key: [-0.6, -0.8], keyC: '#fff1d6', rim: [0.9, -0.4], rimC: '#9fd0ff', amb: '#8a8fa8', ambK: 0.3, line: '#120e12', shadowA: 0.5, rimK: 0.9, keyK: 1 }, o); LIGHT.key = norm2(LIGHT.key); LIGHT.rim = norm2(LIGHT.rim); }

function bbox(pts) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); } return [x0, y0, x1, y1]; }

// Material fill. shape: array of points (smoothed if o.smooth) or a function that builds the path.
// kind: cloth | metal | skin | leather | hair | gold | glow
const MATK = {
  cloth: { hi: 0.32, sh: 0.62, spec: 0, rim: 0.45 },
  metal: { hi: 0.55, sh: 0.7, spec: 0.85, rim: 0.7 },
  skin: { hi: 0.28, sh: 0.5, spec: 0.12, rim: 0.7 },
  leather: { hi: 0.3, sh: 0.6, spec: 0.25, rim: 0.7 },
  hair: { hi: 0.3, sh: 0.6, spec: 0.3, rim: 0.85 },
  gold: { hi: 0.6, sh: 0.6, spec: 0.9, rim: 1.0 },
};
function mat(shape, base, kind = 'cloth', o = {}) {
  const M = MATK[kind] || MATK.cloth, L = LIGHT, lw = o.lw ?? 2.4;
  const build = typeof shape === 'function' ? shape : () => (o.smooth ? smoothPath(shape, true, o.smooth === true ? 1 : o.smooth) : P(shape));
  const bb = o.bb || (typeof shape === 'function' ? [0, 0, 100, 100] : bbox(shape));
  const cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2, r = Math.max(8, Math.hypot(bb[2] - bb[0], bb[3] - bb[1]) / 2);
  const c0 = tint(base, L.amb, L.ambK);
  build(); ctx.fillStyle = c0; ctx.fill();
  ctx.save(); build(); ctx.clip();
  // key light: lit side → shadow side
  const k = L.key, kk = L.keyK;
  ctx.fillStyle = lg(cx + k[0] * r, cy + k[1] * r, cx - k[0] * r, cy - k[1] * r, [
    [0, rgba(L.keyC, M.hi * kk)], [0.42, rgba(L.keyC, 0)], [0.6, 'rgba(0,0,0,0)'], [1, `rgba(8,6,14,${M.sh})`]]);
  ctx.fillRect(bb[0] - 4, bb[1] - 4, bb[2] - bb[0] + 8, bb[3] - bb[1] + 8);
  // ambient occlusion at the bottom of the part
  if (o.ao !== false) { ctx.fillStyle = lg(0, bb[3] - (bb[3] - bb[1]) * 0.35, 0, bb[3], [[0, 'rgba(0,0,0,0)'], [1, 'rgba(5,4,10,0.28)']]); ctx.fillRect(bb[0] - 4, bb[1] - 4, bb[2] - bb[0] + 8, bb[3] - bb[1] + 8); }
  // specular highlight (metal, gold): a soft streak on the lit side along the part's axis
  if (M.spec > 0 && o.spec !== false) {
    const ax = o.axis ?? (bb[3] - bb[1] > bb[2] - bb[0] ? Math.PI / 2 : 0);
    const sx = cx + k[0] * r * 0.45, sy = cy + k[1] * r * 0.45, len = r * 0.95;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(ax); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = rg(0, 0, 0, len, [[0, rgba(mixc(L.keyC, '#ffffff', 0.5), 0.75 * M.spec)], [0.5, rgba(L.keyC, 0.18 * M.spec)], [1, 'rgba(255,255,255,0)']]);
    ctx.scale(1, 0.18); ctx.beginPath(); ctx.arc(0, 0, len, 0, TAU); ctx.fill(); ctx.restore();
  }
  // texture callback (folds, rivets, scratches) drawn inside the clip
  if (o.tex) o.tex(bb);
  // rim light: an edge band on the side facing the back light
  const rw = o.rimW ?? clamp(r * 0.025, 2, 6), rm = L.rim;
  if (L.rimK > 0) {
    ctx.translate(-rm[0] * rw, -rm[1] * rw); build();
    ctx.lineWidth = rw * 2; ctx.strokeStyle = rgba(L.rimC, M.rim * L.rimK * (o.rimA ?? 1)); ctx.globalCompositeOperation = 'screen'; ctx.stroke();
  }
  ctx.restore();
  if (lw > 0) { build(); ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.strokeStyle = o.line || rgba(L.line, 0.85); ctx.stroke(); }
}
// contact shadow under a character / prop
function groundShadow(x, y, w, a = LIGHT.shadowA) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.16);
  ctx.fillStyle = rg(0, 0, 0, w, [[0, `rgba(0,0,0,${a})`], [0.6, `rgba(0,0,0,${a * 0.45})`], [1, 'rgba(0,0,0,0)']]);
  ctx.beginPath(); ctx.arc(0, 0, w, 0, TAU); ctx.fill(); ctx.restore();
  // long cast shadow opposite the key light
  const k = LIGHT.key; if (Math.abs(k[0]) > 0.2) {
    ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -k[0] * 1.6, 0.22, 0, 0);
    ctx.fillStyle = lg(0, 0, 0, -w * 3.4, [[0, `rgba(0,0,0,${a * 0.5})`], [1, 'rgba(0,0,0,0)']]);
    ctx.beginPath(); ctx.ellipse(0, -w * 1.6, w * 0.45, w * 1.7, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
}
// fold / crease line inside cloth
function crease(pts, a = 0.35, w = 3) { ctx.save(); smoothPath(pts, false); ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(6,4,12,${a})`; ctx.stroke(); ctx.translate(LIGHT.key[0] * w * 0.9, LIGHT.key[1] * w * 0.9); smoothPath(pts, false); ctx.lineWidth = w * 0.6; ctx.strokeStyle = rgba(LIGHT.keyC, a * 0.45); ctx.stroke(); ctx.restore(); }
function rivet(x, y, r) { ell(x, y, r, r); ctx.fillStyle = '#3a3f46'; ctx.fill(); ell(x - r * 0.3, y - r * 0.3, r * 0.45, r * 0.45); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill(); }
