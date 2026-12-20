// =====================================================================
//  «Qual é o país mais gay da América Latina?» — THE MAP (the look of «Onde você vai nascer»: bright flat vector with a dark
//  outline, a raised country painted with its flag, rings, a pin, a rank card) on the Natural Earth data of src/pmg-geo.js.
//  Everything here is drawn in screen space: the map scenes are 'fixed' (no engine camera); the map has its own camera
//  (centre lon/lat, pixels per degree) that FLIES from the previous country to this one, then keeps a slow push.
// =====================================================================
const MERC = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI / 180) / 2)) * 180 / Math.PI;
const CTRY = {   // centre, zoom (px per degree), flag, names
  PER: { c: [-75.0, -9.5], z: 52, name: 'PERU', flag: 'PER' },
  MEX: { c: [-102, 23.5], z: 30, name: 'MÉXICO', flag: 'MEX' },
  CHL: { c: [-71.5, -37], z: 13, name: 'CHILE', flag: 'CHL' },
  COL: { c: [-73.5, 4.2], z: 52, name: 'COLÔMBIA', flag: 'COL' },
  ARG: { c: [-64.5, -38.5], z: 21, name: 'ARGENTINA', flag: 'ARG' },
  BRA: { c: [-53, -14.5], z: 19, name: 'BRASIL', flag: 'BRA' },
  LAT: { c: [-78, -6], z: 7.6, name: '' },          // the whole of Latin America
  SUL: { c: [-62, -22], z: 10.5, name: '' },        // South America
};
const MAPY0 = 730;   // the screen point the camera centre lands on
const IMERC = (m) => (2 * Math.atan(Math.exp(m * Math.PI / 180)) - Math.PI / 2) * 180 / Math.PI;
const _RINGS = {};
function ctryRings(iso) {   // the mainland and the islands near it (drops far islands such as Easter Island)
  if (_RINGS[iso]) return _RINGS[iso]; const rs = AMR[iso] || []; let big = null, bl = 0;
  const cen = (r) => { let x = 0; for (let i = 0; i < r.length; i += 2) x += r[i]; return x / (r.length / 2); };
  for (const r of rs) if (r.length > bl) { bl = r.length; big = r; }
  const c0 = big ? cen(big) : 0; return (_RINGS[iso] = rs.filter((r) => Math.abs(cen(r) - c0) < 22));
}
const _AV = {};
function autoView(iso, o = {}) {   // a view that fits the country in the frame above the rank card
  const key = iso + (o.h || '') + (o.w || ''); if (_AV[key]) return _AV[key];
  let x0 = 1e9, x1 = -1e9, m0 = 1e9, m1 = -1e9; for (const r of ctryRings(iso)) for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); const m = MERC(r[i + 1]); m0 = Math.min(m0, m); m1 = Math.max(m1, m); }
  const z = Math.min((o.h || 600) / (m1 - m0), (o.w || 860) / (x1 - x0));
  return (_AV[key] = { c: [(x0 + x1) / 2, IMERC((m0 + m1) / 2 + (o.dy || 0) / z)], z });
}
function mapView(v, t) {   // v: {c:[lon,lat], z}; returns a projector
  const cy = MERC(v.c[1]);
  return { v, P: (lon, lat) => [540 + (lon - v.c[0]) * v.z, MAPY0 - (MERC(lat) - cy) * v.z] };
}
function mixView(a, b, u) { return { c: [lerp(a.c[0], b.c[0], u), lerp(a.c[1], b.c[1], u)], z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)) }; }
function ctryPath(iso, pr, focus) {
  ctx.beginPath();
  for (const r of (focus ? ctryRings(iso) : AMR[iso]) || []) { for (let i = 0; i < r.length; i += 2) { const [x, y] = pr.P(r[i], r[i + 1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); }
}
function ctryBox(iso, pr) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const r of ctryRings(iso)) for (let i = 0; i < r.length; i += 2) { const [x, y] = pr.P(r[i], r[i + 1]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return [x0, y0, x1, y1];
}
// ---------------------------------------------------------------- flags, drawn into the box [x0,y0,x1,y1]
function drawFlag(code, b) {
  const [x0, y0, x1, y1] = b, w = x1 - x0, h = y1 - y0;
  const R = (x, y, ww, hh, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, ww, hh); };
  if (code === 'PER') { R(x0, y0, w / 3, h, '#d91023'); R(x0 + w / 3, y0, w / 3, h, '#ffffff'); R(x0 + 2 * w / 3, y0, w / 3 + 1, h, '#d91023'); }
  else if (code === 'MEX') { R(x0, y0, w / 3, h, '#006847'); R(x0 + w / 3, y0, w / 3, h, '#ffffff'); R(x0 + 2 * w / 3, y0, w / 3 + 1, h, '#ce1126');
    const cx = x0 + w / 2, cy = y0 + h * 0.42, r = Math.min(w, h) * 0.09; cbShape(cbP.ell(cx, cy, r, r * 0.9), '#8a5a2a', { flat: true, shade: 0, lw: 0 }); cbShape(cbP.ell(cx, cy + r * 0.8, r * 1.3, r * 0.35), '#3f8a3a', { flat: true, shade: 0, lw: 0 }); }
  else if (code === 'COL') { R(x0, y0, w, h / 2, '#fcd116'); R(x0, y0 + h / 2, w, h / 4, '#003893'); R(x0, y0 + h * 0.75, w, h / 4 + 1, '#ce1126'); }
  else if (code === 'ARG') { R(x0, y0, w, h / 3, '#74acdf'); R(x0, y0 + h / 3, w, h / 3, '#ffffff'); R(x0, y0 + 2 * h / 3, w, h / 3 + 1, '#74acdf');
    const cx = x0 + w * 0.42, cy = y0 + h / 2, r = Math.min(w, h * 0.33) * 0.16; ctx.save(); ctx.fillStyle = '#f6b40e'; for (let i = 0; i < 16; i++) { const a = i * TAU / 16; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a - 0.12) * r, cy + Math.sin(a - 0.12) * r); ctx.lineTo(cx + Math.cos(a) * r * 1.7, cy + Math.sin(a) * r * 1.7); ctx.lineTo(cx + Math.cos(a + 0.12) * r, cy + Math.sin(a + 0.12) * r); ctx.fill(); }
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); ctx.restore(); }
  else if (code === 'CHL') { R(x0, y0, w, h / 2, '#ffffff'); R(x0, y0 + h / 2, w, h / 2 + 1, '#d52b1e'); R(x0, y0, w * 0.6, h * 0.16, '#0039a6');
    ctx.save(); ctx.fillStyle = '#fff'; ctx.beginPath(); starPath(x0 + w * 0.3, y0 + h * 0.08, Math.min(w * 0.12, h * 0.05)); ctx.fill(); ctx.restore(); }
  else if (code === 'BRA') { R(x0, y0, w, h, '#009c3b'); const cx = x0 + w / 2, cy = y0 + h / 2;
    ctx.fillStyle = '#ffdf00'; ctx.beginPath(); ctx.moveTo(cx, y0 + h * 0.08); ctx.lineTo(x1 - w * 0.06, cy); ctx.lineTo(cx, y1 - h * 0.08); ctx.lineTo(x0 + w * 0.06, cy); ctx.closePath(); ctx.fill();
    const r = Math.min(w, h) * 0.24; ctx.fillStyle = '#002776'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = r * 0.16; ctx.beginPath(); ctx.arc(cx + r * 0.25, cy + r * 1.6, r * 1.75, -Math.PI * 0.82, -Math.PI * 0.32); ctx.stroke();
    ctx.fillStyle = '#fff'; const RS = RNG('brstars'); for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(cx + RS.r(-0.7, 0.7) * r, cy + RS.r(0.05, 0.8) * r, r * 0.045, 0, TAU); ctx.fill(); } ctx.restore(); }
  else if (code === 'RAINBOW') { ['#e40303', '#ff8c00', '#ffed00', '#008026', '#004dff', '#750787'].forEach((c, i) => R(x0, y0 + i * h / 6, w, h / 6 + 1, c)); }
}
// a small flag chip (for cards / badges / comments): rounded, outlined
function flagChip(code, x, y, w, h) { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, h * 0.18); ctx.clip(); drawFlag(code, [x, y, x + w, y + h]); ctx.restore();
  ctx.save(); ctx.lineWidth = Math.max(3, h * 0.08); ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.roundRect(x, y, w, h, h * 0.18); ctx.stroke(); ctx.restore(); }
// a waving rainbow flag on a pole (x, y = foot of the pole)
function rainbowFlag(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbLine([[0, 0], [0, -520]], { w: 16, c: '#8a5a32' }); cbShape(cbP.ell(0, -528, 16, 16), '#ffd23f', { flat: true, shade: 0, lw: 5 });
  const cols = ['#e40303', '#ff8c00', '#ffed00', '#008026', '#004dff', '#750787'], fw = 330, fh = 220;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); for (let k = 0; k <= 12; k++) { const xx = 8 + k / 12 * fw, wv = Math.sin(lt * 5 - k * 0.55) * 14 * (k / 12); ctx.lineTo(xx, -510 + i * fh / 6 + wv); } for (let k = 12; k >= 0; k--) { const xx = 8 + k / 12 * fw, wv = Math.sin(lt * 5 - k * 0.55) * 14 * (k / 12); ctx.lineTo(xx, -510 + (i + 1) * fh / 6 + wv + 0.8); } ctx.closePath(); ctx.fillStyle = cols[i]; ctx.fill(); }
  ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.beginPath(); for (let k = 0; k <= 12; k++) { const wv = Math.sin(lt * 5 - k * 0.55) * 14 * (k / 12); ctx.lineTo(8 + k / 12 * fw, -510 + wv); } for (let k = 12; k >= 0; k--) { const wv = Math.sin(lt * 5 - k * 0.55) * 14 * (k / 12); ctx.lineTo(8 + k / 12 * fw, -510 + fh + wv); } ctx.closePath(); ctx.stroke();
  ctx.restore();
}
// ---------------------------------------------------------------- the map itself
function mapOcean(lt, pr) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d5bb5'); g.addColorStop(0.55, '#14469a'); g.addColorStop(1, '#0c2c6e'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
  // graticule every 10°
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 2;
  for (let lo = -180; lo <= 0; lo += 10) { const [x] = pr.P(lo, 0); if (x < -50 || x > W + 50) continue; ctx.beginPath(); ctx.moveTo(x, -100); ctx.lineTo(x, H + 100); ctx.stroke(); }
  for (let la = -60; la <= 60; la += 10) { const [, y] = pr.P(0, la); if (y < -50 || y > H + 50) continue; ctx.beginPath(); ctx.moveTo(-100, y); ctx.lineTo(W + 100, y); ctx.stroke(); }
  ctx.restore();
  // soft wave glints drifting
  ctx.save(); const R = RNG('glint'); for (let i = 0; i < 26; i++) { const x = mod(R.r(0, W) + lt * R.r(8, 22), W + 100) - 50, y = R.r(0, H); ctx.globalAlpha = 0.08 + 0.08 * Math.sin(lt * 2 + i); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.quadraticCurveTo(x, y - 8, x + 26, y); ctx.stroke(); } ctx.restore();
}
const LAND = '#f4c95d', LAND_D = '#c79a32', LAND_SIDE = '#9a6f1e';
// o: { focus, k (raise 0..1), dark (silhouette instead of flag), dim (others darker 0..1), hl: [iso..] (also raised, no flag), noFlag }
function mapDraw(lt, pr, o = {}) {
  mapOcean(lt, pr);
  const ids = Object.keys(AMR), dep = 16;
  // the land slab: a darker side under every country, then the tops
  ctx.save(); ctx.translate(0, 9); ctx.fillStyle = LAND_SIDE; for (const id of ids) { ctryPath(id, pr); ctx.fill(); } ctx.restore();
  for (const id of ids) {
    if (id === o.focus) continue;
    ctryPath(id, pr); ctx.fillStyle = o.dim ? cbMix(LAND, '#2a3a6a', 0.45 * o.dim) : LAND; ctx.fill();
    ctx.lineWidth = 2.2; ctx.strokeStyle = LAND_D; ctx.stroke();
  }
  // vignette
  const vg = ctx.createRadialGradient(540, 900, 500, 540, 900, 1300); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(5,10,40,0.45)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if (!o.focus) return null;
  const k = o.k ?? 1, lift = 34 * EZ.back(clamp(k)), id = o.focus;
  const b = ctryBox(id, pr), cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
  // glow under the raised country
  ctx.save(); ctx.globalAlpha = 0.55 * clamp(k); ctx.filter = 'blur(26px)'; ctx.translate(10, 30); ctryPath(id, pr, true); ctx.fillStyle = '#000'; ctx.fill(); ctx.restore();
  // extrusion
  for (let d = dep; d >= 0; d -= 2) { ctx.save(); ctx.translate(0, -lift + d); ctryPath(id, pr, true); ctx.fillStyle = d > 0 ? (o.dark ? '#05070f' : cbTone(o.dark ? '#1b1f33' : '#7a5418', -0.1)) : '#000'; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(0, -lift); ctryPath(id, pr, true); ctx.save(); ctx.clip();
  if (o.dark) { const g = ctx.createLinearGradient(b[0], b[1], b[2], b[3]); g.addColorStop(0, '#2a2f4a'); g.addColorStop(1, '#101326'); ctx.fillStyle = g; ctx.fillRect(b[0] - 10, b[1] - 10, b[2] - b[0] + 20, b[3] - b[1] + 20);
    cbText('?', cx, cy + 0.12 * (b[3] - b[1]) * 0.5 + 40, Math.min(260, (b[2] - b[0]) * 0.5), { color: 'rgba(255,255,255,0.85)', stroke: 0 }); }
  else if (o.noFlag) { ctx.fillStyle = '#ffffff'; ctx.fill(); }
  else { drawFlag(CTRY[id].flag, b); const sh = ctx.createLinearGradient(b[0], b[1], b[2], b[3]); sh.addColorStop(0, 'rgba(255,255,255,0.25)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.18)'); ctx.fillStyle = sh; ctx.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]); }
  ctx.restore(); ctx.lineWidth = 7; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
  return { b, cx, cy: cy - lift };
}
// expanding rings around a point (the reference's sonar look)
function mapRings(x, y, r0, lt, a = 1) {
  ctx.save(); for (let i = 0; i < 3; i++) { const u = mod(lt * 0.45 + i / 3, 1), r = r0 * (0.6 + u * 1.2); ctx.globalAlpha = a * (1 - u) * 0.75; ctx.lineWidth = 26 * (1 - u) + 6; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); } ctx.restore();
}
// the rank card (lower third), pops in with k; o.name / o.flag hide the country (the mystery 1st place)
function rankCard(k, rank, iso, big, sub, o = {}) {
  if (k <= 0) return; fx(() => {
    const y = o.y ?? 1040, w = 760, h = 110 + (big ? 100 : 0) + (sub ? 50 : 0) + 30; ctx.save(); ctx.translate(540, y + h / 2); ctx.scale(k, k); ctx.rotate(-0.015); ctx.translate(-540, -(y + h / 2));
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.fillStyle = '#16182a'; ctx.beginPath(); ctx.roundRect(540 - w / 2, y, w, h, 30); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.save(); ctx.clip(); ['#e40303', '#ff8c00', '#ffed00', '#008026', '#004dff', '#750787'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(540 - w / 2 + i * w / 6, y + h - 14, w / 6 + 1, 14); }); ctx.restore();
    ctx.lineWidth = 7; ctx.strokeStyle = o.gold ? '#ffd23f' : '#ff8f6a'; ctx.beginPath(); ctx.roundRect(540 - w / 2, y, w, h, 30); ctx.stroke();
    cbText(rank, 540, y + 56, 46, { color: o.gold ? '#ffd23f' : '#ff8f6a', stroke: 0 });
    const nm = o.name || (CTRY[iso] ? CTRY[iso].name : iso), nw = cbTextW(nm, 64) + 110; flagChip(o.flag || (CTRY[iso] ? CTRY[iso].flag : 'RAINBOW'), 540 - nw / 2, y + 74, 86, 58); cbText(nm, 540 - nw / 2 + 104 + cbTextW(nm, 64) / 2, y + 126, 64, { color: '#ffffff', stroke: 0 });
    if (big) cbText(big, 540, y + 218, 90, { color: '#ffd23f', stroke: 0 });
    if (sub) cbText(sub, 540, y + (big ? 268 : 170), 30, { color: 'rgba(255,255,255,0.85)', stroke: 0 });
    ctx.restore();
  });
}
// 100 little people in a 10×10 grid; the first n light up in rainbow colours (k 0..1 = how many are lit so far)
function peopleGrid(x, y, s, n, k, o = {}) {
  fx(() => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 24; ctx.fillStyle = 'rgba(16,18,36,0.88)'; ctx.beginPath(); ctx.roundRect(-330, -330, 660, 660, 34); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    const lit = Math.round(n * clamp(k)), cols = ['#e40303', '#ff8c00', '#ffed00', '#00a83a', '#2f6bff', '#a02bd8'];
    const order = o.order || [...Array(100).keys()].sort((a, b) => ((a * 37) % 100) - ((b * 37) % 100));
    const on = new Set(order.slice(0, lit));
    for (let i = 0; i < 100; i++) { const cx = -270 + (i % 10) * 60, cy = -260 + Math.floor(i / 10) * 60, c = on.has(i) ? cols[i % 6] : '#5a5f7a', pop = on.has(i) ? 1.25 : 1;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(pop, pop); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, -10, 9, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.roundRect(-11, 2, 22, 22, [10, 10, 3, 3]); ctx.fill(); ctx.restore(); }
    ctx.restore();
    if (o.label) cbText(o.label, x, y + 330 * s + 70, 62, { color: '#ffffff', stroke: 14 });
  });
}
// a big counter card (value string), with a title above
function counterCard(k, title, val, x = 540, y = 1060, o = {}) {
  if (k <= 0) return; fx(() => { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot ?? -0.02);
    const w = o.w ?? 720, h = o.h ?? 230; ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; ctx.fillStyle = o.bg || '#16182a'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 7; ctx.strokeStyle = o.line || '#38d07a'; ctx.stroke();
    if (o.flag) flagChip(o.flag, -w / 2 + 30, -h / 2 + 24, 70, 48);
    cbText(title, o.flag ? 40 : 0, -h / 2 + 64, 38, { color: '#ffffff', stroke: 0 });
    cbText(val, 0, h / 2 - 40, 96, { color: o.vc || '#ffd23f', stroke: 0 }); ctx.restore(); });
}
// a fake comment (avatar letter, user, text, heart)
function commentRow(x, y, k, user, text, col, o = {}) {
  if (k <= 0) return; fx(() => { ctx.save(); ctx.translate(x + (1 - EZ.o3(clamp(k))) * 300, y); ctx.globalAlpha = clamp(k * 1.5);
    const w = 800, h = 120; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-w / 2 + 62, 0, 36, 0, TAU); ctx.fill(); cbText(user[0].toUpperCase(), -w / 2 + 62, 14, 40, { color: '#fff', stroke: 0 });
    ctx.textAlign = 'left'; ctx.font = '600 28px sans-serif'; ctx.fillStyle = '#7a7f90'; ctx.fillText(user, -w / 2 + 118, -14);
    ctx.font = '800 40px sans-serif'; ctx.fillStyle = '#1b1d2a'; ctx.fillText(text, -w / 2 + 118, 34);
    ctx.fillStyle = o.liked ? '#ff3b5c' : '#c8ccd8'; ctx.beginPath(); heartPath(w / 2 - 54, -4, 18); ctx.fill(); ctx.restore(); });
}
