// =====================================================================
//  PROPS for "nascer em junho": the hero (Theo, a boy in a yellow raincoat), heavy rain and puddles with splashes,
//  umbrellas, rain boots, the rainbow, coins / bills / money stacks, the Roman temple of Juno Moneta and the goddess,
//  the TV with the World Cup match, the cocoa mug, the rocket, string lights, the rainy night hospital.
// =====================================================================
const TH_C = '#ffc93c', TH_C2 = '#e9a21a';
const TH_AGE = { 0: 'small', 6: 'small', 8: 'kid', 11: 'kid', 15: 'teen', 18: 'teen', 25: 'adult' };
const TH = (age, o = {}) => ({ age: TH_AGE[age] || 'kid', skin: CB.skin.tan, hair: { style: 'short', color: '#241817' }, rbf: 0, focus: 'th',
  top: age >= 25 ? { type: 'shirt', color: '#2fa38c' } : age >= 15 ? { type: 'hoodie', color: '#3d8fe0' } : { type: 'hoodie', color: TH_C },
  pants: age >= 25 ? '#3d4a7a' : '#4b5fa8', shoes: age < 15 ? TH_C : '#ffffff', key: 'th' + age, ...o });
const heroJ = (x, y, s, P) => personAt(x, y, s, P);
const DAD = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'short', color: '#3a2418' }, beard: '#3a2418', top: { type: 'shirt', color: '#5f7dd8' }, pants: '#2f3e55', key: 'dad', focus: 'dad', ...o });
const MAMA = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'long', color: '#5a3422' }, top: { type: 'gown', color: '#bfe0ff' }, key: 'mama', focus: 'mama', ...o });
const JERSEY = { type: 'shirt', color: '#ffd23f' };
const GOLD = '#ffcf3f', GOLD2 = '#e0a419';

// ---------------------------------------------------------------- rain
function cbRainH(lt, n = 90, a = 1, o = {}) {   // heavy slanted rain over the whole frame (world space)
  const R = RNG(o.seed || 'rh'); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const sp = R.r(1500, 2100), x = R.r(-200, W + 200) + (o.wind ?? -0.25) * 0, len = R.r(40, 80), y = mod(R.r(0, H + 300) + lt * sp, H + 300) - 150;
    ctx.globalAlpha = a * R.r(0.35, 0.8); ctx.strokeStyle = o.c || '#e6f1ff'; ctx.lineWidth = R.r(3, 5.5);
    ctx.beginPath(); ctx.moveTo(x - (y * 0.12), y); ctx.lineTo(x - (y * 0.12) - len * 0.25, y + len); ctx.stroke(); }
  ctx.restore();
}
function cbDrops(x0, x1, y, lt, n = 8, seed = 'dr') {   // little rings where drops hit a puddle / the ground
  const R = RNG(seed); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3;
  for (let i = 0; i < n; i++) { const ph = R.r(0, 1), u = mod(lt * 1.6 + ph, 1), x = R.r(x0, x1), yy = y + R.r(-20, 20);
    ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.ellipse(x, yy, 8 + u * 40, 3 + u * 12, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
function cbPuddle(x, y, w, lt, seed = 'pd') {
  cbShape(cbP.ell(x, y, w, w * 0.22), 'rgba(110,170,230,0.75)', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.globalAlpha = 0.5; cbShape(cbP.ell(x - w * 0.25, y - w * 0.05, w * 0.35, w * 0.05), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore();
  cbDrops(x - w * 0.8, x + w * 0.8, y, lt, 4, seed);
}
function cbSplash(x, y, s, u) {   // a splash crown, u 0..1
  if (u <= 0 || u >= 1) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = 1 - u * 0.8;
  for (let i = 0; i < 9; i++) { const a = -Math.PI + (i + 0.5) / 9 * Math.PI, d = 40 + u * 170, h = Math.sin(u * Math.PI) * 90;
    cbShape(cbP.ell(Math.cos(a) * d, -Math.abs(Math.sin(a)) * h - u * 20, 14 * (1 - u * 0.5), 18 * (1 - u * 0.5)), '#9fd4ff', { flat: true, shade: 0, lw: 3 }); }
  cbShape(cbP.ell(0, 0, 60 + u * 140, 14 + u * 20), 'rgba(159,212,255,0.6)', { flat: true, shade: 0, lw: 3 });
  ctx.restore();
}
// a grey rainy street of the neighbourhood: sky, low houses, wet ground with reflections
function setRainy(o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, o.night ? '#28305a' : '#7d8aa0'); g.addColorStop(1, o.night ? '#46507e' : '#b8c3d2'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, FLOOR + 300);
  cbShape(cbP.multi(cbP.ell(80, 170, 260, 110), cbP.ell(400, 130, 240, 120), cbP.ell(720, 170, 260, 110), cbP.ell(1000, 140, 220, 110)), o.night ? '#3a416a' : '#8e98aa', { bb: [20, 280], shade: 10, outer: true });
  const cols = ['#ffb4c8', '#9fe3cf', '#ffe08a', '#b89cff', '#ff9f80'];
  for (let i = 0; i < 5; i++) { const x = -80 + i * 260, h = 330 + (i % 2) * 70, c = cbMix(cols[i], '#8e98aa', 0.35);
    cbShape(cbP.rr(x, FLOOR - h, 230, h, 6), c, { bb: [FLOOR - h, FLOOR], shade: 10 });
    cbShape(cbP.poly([[x - 20, FLOOR - h + 4], [x + 115, FLOOR - h - 90], [x + 250, FLOOR - h + 4]]), cbMix('#c0614a', '#8e98aa', 0.3), { bb: [FLOOR - h - 90, FLOOR - h], shade: 8 });
    cbWindow(x + 60, FLOOR - h + 70, 110, 100, (wx, wy, ww, wh) => { ctx.fillStyle = o.night || i % 2 ? '#ffe7a8' : '#cfe0f0'; ctx.fillRect(wx, wy, ww, wh); }, { cross: true }); }
  const sg = ctx.createLinearGradient(0, FLOOR, 0, H); sg.addColorStop(0, '#6f7b8c'); sg.addColorStop(1, '#8a96a6'); ctx.fillStyle = sg; ctx.fillRect(-300, FLOOR, W + 600, H + 300);
  ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) ctx.fillRect(-100 + i * 220, FLOOR + 40, 120, 600); ctx.restore();   // wet sheen
  if (o.flash) { ctx.save(); ctx.fillStyle = `rgba(255,255,255,${o.flash})`; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); }
}
// an umbrella, handle at (x, y); k = how open (0..1); rot = tilt
function cbUmbrella(x, y, s, c = '#e0403a', k = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot);
  cbLine([[0, 0], [0, -300]], { w: 8, c: '#4a3428' }); cbLine([[0, 0], [-18, 24], [-34, 10]], { w: 8, c: '#4a3428', curve: true });
  const w = 60 + 220 * EZ.back(clamp(k)), h = 40 + 110 * clamp(k);
  const P = [[-w, -300 + h * 0.3]]; for (let i = 0; i <= 6; i++) { const xx = -w + i * w / 3; P.push([xx, -300 + h * 0.3 - (i % 2 ? 18 : 0)]); }
  cbShape(() => { ctx.moveTo(-w, -300 + h * 0.3); ctx.quadraticCurveTo(-w * 0.9, -300 - h, 0, -300 - h); ctx.quadraticCurveTo(w * 0.9, -300 - h, w, -300 + h * 0.3);
    for (let i = 5; i >= 0; i--) { const x0 = -w + (i + 1) * w / 3, x1 = -w + i * w / 3; ctx.quadraticCurveTo((x0 + x1) / 2, -300 + h * 0.05, x1, -300 + h * 0.3); } ctx.closePath(); }, c, { bb: [-300 - h, -300 + h * 0.3], shade: 10 });
  for (let i = 1; i < 6; i++) cbLine([[0, -300 - h], [-w + i * w / 3, -300 + h * 0.3]], { w: 3, c: 'rgba(0,0,0,0.25)' });
  cbShape(cbP.ell(0, -300 - h - 8, 9, 9), '#4a3428', { flat: true, shade: 0, lw: 3 });
  ctx.restore();
}
// a pair of yellow rain boots (big, for the "galochas" close-up)
function cbBoots(x, y, s, c = TH_C, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 110, Math.sin(lt * 6 + sx) * 6); ctx.rotate(sx * 0.05);
    cbShape(cbP.smooth([[-60, -260], [50, -260], [55, -60], [130, -40], [140, 10], [-70, 10], [-70, -60]]), c, { bb: [-260, 10], shade: 12 });
    cbShape(cbP.rr(-66, -280, 124, 40, 14), cbTone(c, -0.15), { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(-72, 0, 216, 22, 10), '#3a3f48', { flat: true, shade: 0, lw: 4 });
    ctx.save(); ctx.globalAlpha = 0.45; cbShape(cbP.rr(-40, -230, 20, 150, 10), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore();
    ctx.restore(); }
  ctx.restore();
}
function cbRainbow(x, y, R, k = 1, a = 1) {
  if (k <= 0) return; const cols = ['#ff5a4f', '#ff9f43', '#ffd23f', '#58c46a', '#4aa8ff', '#6a5cff', '#b06bff'];
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'butt';
  cols.forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = R * 0.07; ctx.beginPath(); ctx.arc(x, y, R - i * R * 0.07, Math.PI, Math.PI + Math.PI * EZ.io(clamp(k)), false); ctx.stroke(); });
  ctx.restore();
}
// ---------------------------------------------------------------- money
function cbCoin(x, y, r, spin = 0, c = GOLD) {
  const sx = Math.max(0.12, Math.abs(Math.cos(spin)));
  ctx.save(); ctx.translate(x, y); ctx.scale(sx, 1);
  cbShape(cbP.ell(0, 0, r, r), c, { bb: [-r, r], shade: 8, lw: Math.max(3, r * 0.1) });
  cbShape(cbP.ell(0, 0, r * 0.72, r * 0.72), cbTone(c, -0.08), { flat: true, shade: 0, lw: Math.max(2, r * 0.06) });
  if (sx > 0.4) cbText('$', 0, r * 0.36, r * 1.0, { color: GOLD2, stroke: Math.max(3, r * 0.1) });
  ctx.restore();
}
function cbCoinRain(lt, n = 24, seed = 'cr', o = {}) {
  const R = RNG(seed);
  for (let i = 0; i < n; i++) { const sp = R.r(420, 760), x = R.r(o.x0 ?? 40, o.x1 ?? W - 40), y = (o.y0 ?? -150) + mod(R.r(0, (o.y1 ?? H) + 300) + lt * sp, (o.y1 ?? H) + 300) - 150;
    if (i % 3 === 2) cbBill(x, y, 0.55 * (o.s || 1), lt * 3 + i); else cbCoin(x, y, R.r(26, 40) * (o.s || 1), lt * 7 + i); }
}
function cbBill(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(rot) * 0.6); ctx.scale(s, s * (0.6 + 0.4 * Math.abs(Math.cos(rot * 0.7))));
  cbShape(cbP.rr(-90, -45, 180, 90, 10), '#7ed493', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(-74, -31, 148, 62, 8), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.ell(0, 0, 26, 26), '#a7e8b6', { flat: true, shade: 0, lw: 3 }); cbText('$', 0, 14, 40, { color: '#2f8a4a', stroke: 0 });
  ctx.restore();
}
function cbMoneyStack(x, y, s, n = 4, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const m = Math.round(n * clamp(k));
  for (let i = 0; i < m; i++) { const yy = -i * 46; cbShape(cbP.rr(-120, yy - 46, 240, 46, 8), '#7ed493', { bb: [yy - 46, yy], shade: 6, lw: 4 }); cbShape(cbP.rr(-26, yy - 46, 52, 46, 3), '#f2e6b8', { flat: true, shade: 0, lw: 3 }); }
  ctx.restore();
}
// ---------------------------------------------------------------- Rome
function cbTemple(x, y, s, o = {}) {   // a Roman temple front: steps, 6 columns, pediment; o.label on the frieze
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) cbShape(cbP.rr(-420 + i * 20, -40 * (i + 1), 840 - i * 40, 40, 4), '#efe6d6', { bb: [-40 * (i + 1), -40 * i], shade: 5 });
  cbShape(cbP.rr(-360, -560, 720, 440, 4), '#d9cdb8', { bb: [-560, -120], shade: 8 });
  if (o.door) { cbShape(cbP.rr(-80, -420, 160, 300, 6), '#6b4e33', { flat: true, shade: 0, lw: 5 }); if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(0, -270, 260, '#ffe58a', o.glow); ctx.restore(); } }
  for (let i = 0; i < 6; i++) { const cx = -320 + i * 128; cbShape(cbP.rr(cx - 34, -540, 68, 420, 10), '#fbf6ec', { bb: [-540, -120], shade: 12 }); for (let k = -1; k <= 1; k++) cbLine([[cx + k * 14, -520], [cx + k * 14, -140]], { w: 2.5, c: 'rgba(120,100,70,0.35)' });
    cbShape(cbP.rr(cx - 48, -560, 96, 26, 6), '#efe6d6', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(cx - 44, -140, 88, 22, 6), '#efe6d6', { flat: true, shade: 0, lw: 4 }); }
  cbShape(cbP.rr(-400, -640, 800, 84, 6), '#efe6d6', { bb: [-640, -556], shade: 5 });
  if (o.label) cbText(o.label, 0, -584, 52, { color: '#8a6a3a', stroke: 0 });
  cbShape(cbP.poly([[-430, -636], [0, -820], [430, -636]]), '#f4ecdd', { bb: [-820, -636], shade: 8 });
  cbShape(cbP.poly([[-330, -660], [0, -790], [330, -660]]), '#e6dac4', { flat: true, shade: 0, lw: 4 });
  ctx.restore();
}
// the goddess Juno: a woman in a white peplos, a golden crown, a peacock feather fan
const JUNO = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'bun', color: '#2b1a12' }, top: { type: 'dress', color: '#fbf6ec' }, shoes: GOLD, key: 'juno', focus: 'juno', ...o });
function cbDiadem(head, r) {
  const [hx, hy] = head; const P = [[hx - r * 0.85, hy - r * 0.62]];
  for (let i = 0; i <= 6; i++) { const u = i / 6, xx = hx - r * 0.85 + u * r * 1.7, up = i % 2 ? 0.95 : 1.35; P.push([xx, hy - r * (i === 3 ? up + 0.25 : up)]); }
  P.push([hx + r * 0.85, hy - r * 0.62]);
  cbShape(cbP.poly(P), GOLD, { bb: [hy - r * 1.6, hy - r * 0.6], shade: 6, lw: 5 });
  cbShape(cbP.ell(hx, hy - r * 1.18, r * 0.12, r * 0.12), '#ff5f8f', { flat: true, shade: 0, lw: 3 });
}
function cbPeacockFan(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(lt * 2) * 0.08);
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.22; ctx.save(); ctx.rotate(a + Math.PI / 2);
    cbShape(cbP.ell(0, -150, 36, 120), '#2fa38c', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(0, -220, 22, 26), '#3d8fe0', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(0, -220, 10, 12), '#241817', { flat: true, shade: 0, line: false }); ctx.restore(); }
  cbLine([[0, 0], [0, 80]], { w: 10, c: GOLD2 });
  ctx.restore();
}
// ---------------------------------------------------------------- TV, mug, rocket, lights
function cbTV(x, y, s, lt, o = {}) {   // a flat TV on a stand showing the match; o.goal: 0..1 GOL! flash
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-40, 200, 80, 80, 6), '#3a3f48', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-160, 270, 320, 26, 10), '#3a3f48', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(-400, -230, 800, 440, 24), '#2b2f38', { bb: [-230, 210], shade: 6 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-370, -200, 740, 380, 12); ctx.clip();
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#3fae5a' : '#46bb62'; ctx.fillRect(-380 + i * 96 - (lt * 60) % 96, -210, 96, 400); }
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-370, 0); ctx.lineTo(370, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.stroke();
  const bx = Math.sin(lt * 2.4) * 220, by = Math.cos(lt * 3.1) * 90; cbBall(bx, by, 22, lt * 8);
  for (let i = 0; i < 4; i++) { const px = Math.sin(lt * 1.7 + i * 1.6) * 260, py = Math.cos(lt * 1.3 + i) * 120; cbShape(cbP.ell(px, py, 16, 16), i % 2 ? '#ffd23f' : '#ffffff', { flat: true, shade: 0, lw: 3 }); }
  cbShape(cbP.rr(-360, -190, 250, 56, 10), 'rgba(20,24,40,0.85)', { flat: true, shade: 0, line: false }); cbText(o.score || 'BRA 1 x 0', -235, -150, 36, { color: '#fff', stroke: 0 });
  if (o.goal > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, o.goal * 2); ctx.fillStyle = 'rgba(255,210,63,0.35)'; ctx.fillRect(-370, -200, 740, 380); ctx.restore(); }
  ctx.restore();
  if (o.goal > 0) { ctx.save(); ctx.scale(EZ.back(clamp(o.goal * 2)), EZ.back(clamp(o.goal * 2))); cbText('GOOOL!', 0, 30, 150, { color: CB.yellow, stroke: 18 }); ctx.restore(); }
  ctx.restore();
}
function cbMug(x, y, s, lt, c = '#e0403a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) { const u = mod(lt * 0.5 + i / 3, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.8; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath();
    for (let k = 0; k <= 10; k++) { const yy = -150 - k * 14 - u * 80, xx = (i - 1) * 36 + Math.sin(k * 0.8 + lt * 3 + i) * 14; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); }
  cbShape(() => { ctx.ellipse(100, -60, 50, 56, 0, 0, TAU); ctx.moveTo(130, -60); ctx.ellipse(100, -60, 28, 34, 0, 0, TAU, true); }, c, { bb: [-120, 0], shade: 8 });
  cbShape(cbP.rr(-100, -150, 200, 160, [10, 10, 40, 40]), c, { bb: [-150, 10], shade: 12 });
  cbShape(cbP.ell(0, -148, 98, 22), '#6b3a1f', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.ell(-30, -152, 22, 10), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(20, -146, 18, 8), '#ffe8f0', { flat: true, shade: 0, lw: 3 });
  cbHeart(0, -80, 24, '#ffffff');
  ctx.restore();
}
function cbRocket(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y + Math.sin(lt * 10) * 4); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) { const u = mod(lt * 3 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(Math.sin(i * 2) * 12, 150 + u * 120, 30 + u * 30, 40 + u * 30), i % 2 ? '#ffd23f' : '#ff7a3c', { flat: true, shade: 0, line: false }); ctx.restore(); }
  cbShape(cbP.poly([[-50, 60], [-110, 150], [-50, 130]]), '#e0403a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[50, 60], [110, 150], [50, 130]]), '#e0403a', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.smooth([[0, -200], [60, -90], [60, 130], [-60, 130], [-60, -90]]), '#f4f6f8', { bb: [-200, 130], shade: 10 });
  cbShape(cbP.ell(0, -40, 30, 30), '#5bc0ff', { flat: true, shade: 0, lw: 5 });
  ctx.restore();
}
function cbFairyLights(y, lt, w = W + 80) {
  ctx.save(); ctx.strokeStyle = '#3a3f48'; ctx.lineWidth = 4; ctx.beginPath(); for (let x = -40; x <= w; x += 20) { const yy = y + Math.sin((x / w) * Math.PI * 3) * 30; x === -40 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.restore();
  const cols = ['#ffd23f', '#ff7aa8', '#5bc0ff', '#9be37a', '#ff9f43'];
  for (let i = 0, x = 0; x < w; x += 70, i++) { const yy = y + Math.sin((x / w) * Math.PI * 3) * 30 + 16, on = 0.6 + 0.4 * Math.sin(lt * 5 + i);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(x, yy, 40, cols[i % 5], 0.5 * on); ctx.restore(); cbShape(cbP.ell(x, yy, 10, 14), cols[i % 5], { flat: true, shade: 0, lw: 3 }); }
}
// a hospital room at night with rain on the window and lightning (the hook)
function setHospitalNight(o = {}) {
  cbRoom('#cfd8f2', '#d8cfe0', FLOOR, { pattern: 'tiles', tileFrom: 640, floorPattern: 'boards' });
  cbWindow(600, 240, 380, 360, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#1c2457'); g.addColorStop(1, '#3b4a86'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    if (o.flash > 0.05) { ctx.fillStyle = `rgba(230,240,255,${o.flash})`; ctx.fillRect(x, y, w, h); cbLine([[x + w * 0.6, y], [x + w * 0.5, y + h * 0.35], [x + w * 0.62, y + h * 0.4], [x + w * 0.45, y + h * 0.9]], { w: 7, c: '#fffbe0' }); }
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.strokeStyle = 'rgba(200,220,255,0.7)'; ctx.lineWidth = 3; const R = RNG('wr');
    for (let i = 0; i < 26; i++) { const xx = x + R.r(0, w), yy = y + mod(R.r(0, h) + TT * 600, h); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 6, yy + 26); ctx.stroke(); } ctx.restore(); });
  if (o.monitor !== false) cbMonitor(80, 330);
  cbLightWash(300, 420, 900, 'ffe7b0', 0.25);
  if (o.flash > 0.05) { ctx.save(); ctx.fillStyle = `rgba(220,230,255,${o.flash * 0.35})`; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); }
}
// the envelope of the baby-cry sample, as in março (same take, same placement at t = 0.03)
const cryKJ = (t) => cryKM(t);
