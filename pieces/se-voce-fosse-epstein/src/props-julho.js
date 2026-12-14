// =====================================================================
//  PROPS for "nascer em julho": the hero (Davi, curly hair, an orange hoodie), Brazilian real notes (R$ 20 / 50 / 100),
//  the report card, the storm whose lightning turns into fireworks, the school on the last day, the pool + popsicle,
//  the bike, the beach of the Northeast and the freezing South, the plane + ticket, the piggy bank, the office,
//  the bank notification, the giant R$ 1.000.000.
// =====================================================================
const DV_C = '#ff7a3c', DV_C2 = '#e0582a';
const DV_AGE = { 0: 'small', 6: 'small', 8: 'kid', 11: 'kid', 15: 'teen', 18: 'teen', 25: 'adult' };
const DV = (age, o = {}) => ({ age: DV_AGE[age] || 'kid', skin: CB.skin.brown, hair: { style: 'curly', color: '#1d1412' }, rbf: 0, focus: 'dv',
  top: age >= 25 ? { type: 'shirt', color: '#3d8fe0' } : age >= 15 ? { type: 'hoodie', color: '#2fa38c' } : { type: 'hoodie', color: DV_C },
  pants: age >= 25 ? '#2f3e55' : '#4b5fa8', shoes: age < 15 ? '#ffffff' : '#ffd23f', key: 'dv' + age, ...o });
const heroV = (x, y, s, P) => personAt(x, y, s, P);
const VO = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'grey-bun', color: CB.hair.grey }, glasses: true, top: { type: 'dress', color: '#c36fb0' }, key: 'vo', focus: 'vo', ...o });
const MAE_V = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'long', color: '#2a1a14' }, top: { type: 'dress', color: '#5bc0a8' }, key: 'mae', ...o });
const PAI_V = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'short', color: '#1d1412' }, beard: '#1d1412', top: { type: 'shirt', color: '#ffd23f' }, pants: '#2f3e55', key: 'pai', ...o });
const TIO_V = (i, o = {}) => ({ age: 'adult', pants: '#2f3e55', ...[
  { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, beard: CB.hair.brown, top: { type: 'shirt', color: '#ff5f8f' } },
  { skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.black }, top: { type: 'shirt', color: '#7b5cff' } },
  { skin: CB.skin.light, hair: { style: 'short', color: CB.hair.blond }, glasses: true, top: { type: 'shirt', color: '#3fbf6a' } },
][i % 3], key: 'tio' + i, ...o });
const PRIMO = (i, o = {}) => ({ age: 'small', pants: '#3b5f9e', ...[
  { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn }, top: { type: 'hoodie', color: '#ff9fb5' } },
  { skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.black }, top: { type: 'hoodie', color: '#9be37a' } },
  { skin: CB.skin.tan, hair: { style: 'puffs', color: CB.hair.black, tie: '#ffd23f' }, top: { type: 'hoodie', color: '#b89cff' } },
][i % 3], key: 'pr' + i, ...o });
const JUL = '#ff7a3c';   // the month colour

// ---------------------------------------------------------------- Brazilian notes: R$ 20 (yellow), 50 (orange-brown), 100 (blue), 200 (grey)
const REAL_C = { 2: ['#7ec8e8', '#cfeefa'], 5: ['#b07ad8', '#e5d0f5'], 10: ['#e86a6a', '#f8cccc'], 20: ['#f2b84b', '#fde7b5'], 50: ['#e08a3c', '#f8d7b5'], 100: ['#5a9ee0', '#cfe3f8'], 200: ['#a99a88', '#e8e0d4'] };
function cbReal(x, y, s, val = 20, rot = 0) {
  const [c, c2] = REAL_C[val] || REAL_C[20];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-120, -58, 240, 116, 12), c, { bb: [-58, 58], shade: 6, lw: 5 });
  cbShape(cbP.rr(-104, -42, 208, 84, 8), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 2.5 });
  cbShape(cbP.ell(62, 0, 34, 34), c2, { flat: true, shade: 0, lw: 3 });
  cbText(String(val), 62, 13, val >= 100 ? 30 : 38, { color: cbTone(c, -0.45), stroke: 0 });
  cbText('R$', -58, 14, 40, { color: '#fff', stroke: 5 });
  ctx.restore();
}
// notes falling / fluttering (a rain of reais); o.vals picks the notes
function cbRealRain(lt, n = 16, seed = 'rr', o = {}) {
  const R = RNG(seed), vals = o.vals || [20, 50, 100];
  for (let i = 0; i < n; i++) { const sp = R.r(280, 520), x = R.r(o.x0 ?? 40, o.x1 ?? W - 40), y = (o.y0 ?? -150) + mod(R.r(0, (o.y1 ?? H) + 300) + lt * sp, (o.y1 ?? H) + 300) - 150;
    ctx.save(); ctx.translate(x + Math.sin(lt * 2 + i) * 40, y); ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(lt * 2.5 + i))); cbReal(0, 0, (o.s || 0.6) * R.r(0.8, 1.1), vals[i % vals.length], Math.sin(lt * 1.8 + i) * 0.6); ctx.restore(); }
}
// a fan of notes held in a hand (n notes of val)
function cbRealFan(x, y, s, n, val, k = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const m = Math.max(1, Math.round(n * clamp(k)));
  for (let i = 0; i < m; i++) { const a = (i - (m - 1) / 2) * 0.18; ctx.save(); ctx.rotate(a); cbReal(0, -70, 0.8, val, 0); ctx.restore(); }
  ctx.restore();
}
// the giant counter "R$ 100" / "R$ 1.000.000": a white plate, the number counting up
function cbMoneyCounter(x, y, s, val, k = 1, o = {}) {
  if (k <= 0) return;
  const v = Math.round(val * EZ.o3(clamp(o.count ?? 1))), str = 'R$ ' + v.toLocaleString('pt-BR');
  ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(o.rot ?? -0.03);
  const w = cbTextW(str, o.size || 110) + 90;
  ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12;
  cbShape(cbP.rr(-w / 2, -95, w, 190, 40), o.bg || '#2f8a4a', { flat: true, shade: 0, lw: 8 }); ctx.shadowColor = 'transparent';
  cbText(str, 0, (o.size || 110) * 0.36, o.size || 110, { color: o.color || '#ffe58a', stroke: 12 });
  ctx.restore();
}
// ---------------------------------------------------------------- the report card (boletim) with five 10s stamped in red
function cbBoletim(x, y, s, k = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-190, -250, 380, 500, 18), '#fffdf4', { bb: [-250, 250], shade: 8 });
  cbShape(cbP.rr(-190, -250, 380, 90, [18, 18, 0, 0]), '#3d8fe0', { flat: true, shade: 0, lw: 6 });
  cbText('BOLETIM', 0, -190, 50, { color: '#fff' });
  const subj = ['PORT.', 'MAT.', 'CIÊN.', 'HIST.', 'ARTE'];
  subj.forEach((sj, i) => { const yy = -110 + i * 76; cbLine([[-160, yy + 26], [160, yy + 26]], { w: 3, c: 'rgba(0,0,0,0.18)' }); cbText(sj, -80, yy + 10, 34, { color: '#5a5f6a', stroke: 0 });
    const kk = clamp((k * 5 - i) * 1.4); if (kk > 0) { ctx.save(); ctx.translate(100, yy); ctx.scale(EZ.back(kk), EZ.back(kk)); ctx.rotate(-0.12); cbText('10', 0, 14, 54, { color: '#e0403a', stroke: 0 }); ctx.lineWidth = 5; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.ellipse(0, 0, 48, 34, 0, 0, TAU); ctx.stroke(); ctx.restore(); } });
  ctx.restore();
}
// ---------------------------------------------------------------- the storm: lightning bolts and fireworks
function cbBolt(x, y, len, seed = 'b', w = 9, c = '#fffbe0') {
  const R = RNG(seed), P = [[x, y]]; let xx = x, yy = y;
  for (let i = 0; i < 6; i++) { xx += R.r(-60, 60); yy += len / 6; P.push([xx, yy]); }
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(x, y + len / 2, len * 0.6, '#cfe0ff', 0.5); ctx.restore();
  cbLine(P, { w: w + 8, c: 'rgba(200,220,255,0.5)' }); cbLine(P, { w, c });
}
function cbFirework(x, y, r, u, c = '#ffd23f', seed = 0) {   // one burst, u 0..1 (expands, fades)
  if (u <= 0 || u >= 1) return;
  const n = 14, rr = r * EZ.o3(u);
  ctx.save(); ctx.globalAlpha = 1 - u * u; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const a = i / n * TAU + seed; ctx.strokeStyle = i % 2 ? c : '#ffffff'; ctx.lineWidth = 7 * (1 - u) + 2;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * rr * 0.55, y + Math.sin(a) * rr * 0.55); ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); ctx.stroke();
    cbSparkle(x + Math.cos(a) * rr * 1.08, y + Math.sin(a) * rr * 1.08 + u * 20, 10 * (1 - u), c); }
  ctx.restore();
}
function cbFireworks(lt, seed = 'fw', o = {}) {   // a looping show over the sky band
  const R = RNG(seed), cols = ['#ffd23f', '#ff5f8f', '#5bc0ff', '#9be37a', '#ff9f43', '#b89cff'];
  for (let i = 0; i < (o.n || 6); i++) { const per = R.r(0.9, 1.4), ph = R.r(0, per), u = mod(lt + ph, per) / per;
    cbFirework(R.r(o.x0 ?? 140, o.x1 ?? 940), R.r(o.y0 ?? 260, o.y1 ?? 700), R.r(110, 190), u * 1.15, cols[i % cols.length], i); }
}
// a big night window with the storm outside; o.fw = 0..1 how much the lightning has turned into fireworks
function setStormWindow(lt, o = {}) {
  cbRoom('#c9d2ee', '#cfc6dc', FLOOR, { pattern: 'tiles', tileFrom: 640, floorPattern: 'boards' });
  cbWindow(110, 180, 860, 760, (x, y, w, h) => {
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#141a45'); g.addColorStop(1, '#33407a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (let i = 0; i < 5; i++) cbShape(cbP.rr(x + i * 180 - 20, y + h - 160 - (i % 2) * 90, 150, 300, 6), '#222a55', { flat: true, shade: 0, line: false });   // the city
    for (let i = 0; i < 14; i++) { ctx.fillStyle = (i + Math.floor(lt * 2)) % 5 ? '#ffe7a8' : '#3a4580'; ctx.fillRect(x + 20 + (i % 5) * 180, y + h - 120 - Math.floor(i / 5) * 60 - (i % 2) * 90, 30, 30); }
    const fl = o.flash || 0; if (fl > 0.05) { ctx.fillStyle = `rgba(230,240,255,${fl * 0.6})`; ctx.fillRect(x, y, w, h); }
    if (o.bolt) cbBolt(x + w * 0.62, y - 10, h * 0.62, 'sb' + Math.floor(lt * 3), 10);
    if (o.fw > 0) { ctx.save(); ctx.globalAlpha = clamp(o.fw); cbFireworks(lt, 'swf', { x0: x + 80, x1: x + w - 80, y0: y + 90, y1: y + h * 0.55, n: 7 }); ctx.restore(); }
    ctx.strokeStyle = 'rgba(200,220,255,0.55)'; ctx.lineWidth = 3; const R = RNG('swr');
    for (let i = 0; i < 40; i++) { const xx = x + R.r(0, w), yy = y + mod(R.r(0, h) + TT * 700, h); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 7, yy + 30); ctx.stroke(); }
    ctx.restore(); }, { cross: true });
  cbLightWash(540, 1100, 900, 'ffe7b0', 0.18);
}
// ---------------------------------------------------------------- school front on the last day (the doors open, FÉRIAS!)
function setSchoolFront(lt, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#dff4ff'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, FLOOR + 300);
  cbClouds(-100, 120, W + 200, 260, 'sf');
  cbShape(cbP.rr(40, 380, 1000, FLOOR - 380, 10), '#f6c98a', { bb: [380, FLOOR], shade: 10 });
  cbShape(cbP.rr(20, 350, 1040, 70, 10), '#e0584a', { bb: [350, 420], shade: 6 });
  cbText('ESCOLA MUNICIPAL', 540, 400, 40, { color: '#fff', stroke: 6 });
  for (let i = 0; i < 4; i++) cbWindow(90 + i * 250, 460, 150, 130, (x, y, w, h) => { ctx.fillStyle = '#cfeaff'; ctx.fillRect(x, y, w, h); }, { cross: true });
  cbShape(cbP.rr(400, FLOOR - 300, 280, 300, 10), '#7a4e2e', { bb: [FLOOR - 300, FLOOR], shade: 8 });
  if (o.banner) { const k = clamp(o.banner); ctx.save(); ctx.translate(540, 650); ctx.rotate(-0.03 + Math.sin(lt * 3) * 0.02); ctx.scale(EZ.back(k), EZ.back(k));
    cbShape(cbP.rr(-330, -55, 660, 110, 16), '#ffd23f', { flat: true, shade: 0, lw: 7 }); cbText('BOAS FÉRIAS!', 0, 22, 66, { color: '#e0403a' }); ctx.restore(); }
  const gg = ctx.createLinearGradient(0, FLOOR, 0, H); gg.addColorStop(0, '#c9b49a'); gg.addColorStop(1, '#e2d2bc'); ctx.fillStyle = gg; ctx.fillRect(-300, FLOOR, W + 600, H);
}
// ---------------------------------------------------------------- pool, popsicle, bike
function setPool(lt, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#5cc2ff'); g.addColorStop(1, '#d8f3ff'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, 1300);
  cbSun(860, 330, 90, lt, { shades: true }); cbClouds(-100, 160, 700, 200, 'pl');
  for (let i = 0; i < 6; i++) cbShape(cbP.rr(-60 + i * 210, 820, 200, 180, 4), i % 2 ? '#ffffff' : '#f2f6fa', { flat: true, shade: 0, lw: 3 });   // a white tiled wall
  ctx.fillStyle = '#e9e2d2'; ctx.fillRect(-300, 1000, W + 600, 90);
  const wg = ctx.createLinearGradient(0, 1090, 0, H); wg.addColorStop(0, '#38b6e8'); wg.addColorStop(1, '#1f8fd0'); ctx.fillStyle = wg; ctx.fillRect(-300, 1090, W + 600, H);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let r = 0; r < 7; r++) { ctx.beginPath(); for (let x = -200; x <= W + 200; x += 30) { const yy = 1140 + r * 120 + Math.sin(x * 0.02 + lt * 3 + r) * 12; x === -200 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
  ctx.restore();
}
function cbPopsicle(x, y, s, c = '#ff5f8f', rot = 0, bite = 0) {   // (x, y) = bottom of the stick
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-14, -90, 28, 110, 10), '#e8c48a', { bb: [-90, 20], shade: 4 });
  const P = bite > 0 ? () => { ctx.moveTo(-60, -60); ctx.lineTo(-60, -260); ctx.quadraticCurveTo(-60, -300, -20, -300); ctx.arc(30, -300, 26, Math.PI, 0, false); ctx.quadraticCurveTo(60, -300, 60, -260); ctx.lineTo(60, -60); ctx.closePath(); } : cbP.rr(-60, -300, 120, 240, 50);
  cbShape(P, c, { bb: [-300, -60], shade: 10 });
  ctx.save(); ctx.globalAlpha = 0.5; cbShape(cbP.rr(-40, -270, 18, 160, 9), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore();
  ctx.restore();
}
// the Kibon-style sign: a red heart with the white brand name (a real brand, spoken well of in the story)
function cbKibonSign(x, y, s, k = 1, rot = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k);
  cbHeart(0, 0, 150, '#e8282b');
  cbText('Kibon', 0, 4, 76, { color: '#ffffff', stroke: 10 });
  ctx.restore();
}
function cbBike(x, y, s, lt, o = {}) {   // a side-view bike, (x, y) = ground under the middle; o.brand on the frame; o.rider(seatX, seatY)
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  const c = o.c || '#e0403a', R = 120, sp = lt * (o.speed ?? 8);
  for (const wx of [-190, 190]) { ctx.save(); ctx.translate(wx, -R); cbShape(cbP.ell(0, 0, R, R), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 14 }); ctx.lineWidth = 3; ctx.strokeStyle = '#8a8f9a';
    for (let i = 0; i < 8; i++) { const a = sp + i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * (R - 8), Math.sin(a) * (R - 8)); ctx.stroke(); }
    cbShape(cbP.ell(0, 0, 14, 14), '#c9ced6', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
  cbLine([[-190, -R], [-30, -R], [80, -300], [-90, -300], [-190, -R]], { w: 20, c });
  cbLine([[-30, -R], [-90, -300]], { w: 20, c }); cbLine([[80, -300], [190, -R]], { w: 18, c }); cbLine([[80, -300], [70, -350], [130, -360]], { w: 12, c: '#3a3f48' });
  cbShape(cbP.rr(-140, -330, 110, 30, 14), '#3a3f48', { flat: true, shade: 0, lw: 4 });
  if (o.brand) { ctx.save(); ctx.translate(-5, -232); ctx.rotate(-0.06); cbText(o.brand, 0, 0, 40, { color: '#ffffff', stroke: 7 }); ctx.restore(); }
  const pa = sp * 0.8; cbLine([[-30 + Math.cos(pa) * 40, -R + Math.sin(pa) * 40], [-30 - Math.cos(pa) * 40, -R - Math.sin(pa) * 40]], { w: 10, c: '#3a3f48' });
  ctx.restore();
  if (o.rider) o.rider(x + (o.flip ? 85 : -85) * s, y - 330 * s);
}
// ---------------------------------------------------------------- beach (Northeast) and the freezing South
function cbPalm(x, y, s, lt, flip = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  cbShape(cbP.smooth([[-20, 0], [-10, -200], [20, -420], [50, -560], [70, -560], [44, -420], [20, -200], [24, 0]]), '#a8743f', { bb: [-560, 0], shade: 10 });
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.55 + Math.sin(lt * 1.5 + i) * 0.05; ctx.save(); ctx.translate(60, -560); ctx.rotate(a + Math.PI / 2);
    cbShape(cbP.smooth([[0, 0], [60, -100], [30, -260], [-10, -250], [-30, -90]]), i % 2 ? '#3fae5a' : '#58c46a', { bb: [-260, 0], shade: 8 }); ctx.restore(); }
  for (const cx of [40, 80]) cbShape(cbP.ell(cx, -545, 22, 22), '#7a5230', { flat: true, shade: 0, lw: 4 });
  ctx.restore();
}
function setBeach(lt, o = {}) {
  const sk = ctx.createLinearGradient(0, 0, 0, 900); sk.addColorStop(0, o.sunset ? '#ff9a6a' : '#4fc3ff'); sk.addColorStop(1, o.sunset ? '#ffd9a0' : '#d6f4ff'); ctx.fillStyle = sk; ctx.fillRect(-300, -300, W + 600, 1300);
  cbSun(o.sunset ? 540 : 820, o.sunset ? 860 : 330, 100, lt, { shades: !o.sunset });
  cbClouds(-100, 150, 800, 200, 'bc');
  const sea = ctx.createLinearGradient(0, 860, 0, 1150); sea.addColorStop(0, '#1fa3c9'); sea.addColorStop(1, '#5fd6e0'); ctx.fillStyle = sea; ctx.fillRect(-300, 860, W + 600, 320);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let r = 0; r < 4; r++) { ctx.beginPath(); for (let x = -200; x <= W + 200; x += 24) { const yy = 900 + r * 70 + Math.sin(x * 0.025 + lt * 2.4 + r) * 10; x === -200 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
  ctx.restore();
  const fo = 1160 + Math.sin(lt * 1.6) * 16; cbShape(cbP.smooth([[-300, fo], [200, fo + 20], [600, fo - 10], [1400, fo + 10], [1400, fo + 60], [-300, fo + 60]]), '#ffffff', { flat: true, shade: 0, line: false });
  const sd = ctx.createLinearGradient(0, 1170, 0, H); sd.addColorStop(0, '#f6dca6'); sd.addColorStop(1, '#f9e8c4'); ctx.fillStyle = sd; ctx.fillRect(-300, 1190, W + 600, H);
  cbPalm(80, 1300, 1.0, lt); cbPalm(1010, 1290, 0.9, lt, true);
}
function setSnowySouth(lt) {
  const sk = ctx.createLinearGradient(0, 0, 0, FLOOR); sk.addColorStop(0, '#8fa3c0'); sk.addColorStop(1, '#dfe8f3'); ctx.fillStyle = sk; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 7; i++) { const x = -40 + i * 190, h = 260 + (i % 3) * 80; cbShape(cbP.poly([[x - 90, FLOOR], [x, FLOOR - h], [x + 90, FLOOR]]), '#3f6b5a', { bb: [FLOOR - h, FLOOR], shade: 10 });
    cbShape(cbP.poly([[x - 40, FLOOR - h + 110], [x, FLOOR - h], [x + 40, FLOOR - h + 110]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); }
  ctx.fillStyle = '#f3f7fc'; ctx.fillRect(-300, FLOOR, W + 600, H);
  cbSnow(lt, 70, 'ss');
}
// ---------------------------------------------------------------- the plane, the ticket on the phone, the city
function cbPlane(x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.poly([[-40, 0], [60, 0], [-60, 170], [-120, 170]]), '#2a5bd7', { bb: [0, 170], shade: 6 });
  cbShape(cbP.poly([[-40, 0], [60, 0], [-60, -170], [-120, -170]]), '#1e48b8', { bb: [-170, 0], shade: 6 });
  cbShape(cbP.smooth([[-260, -30], [180, -40], [270, -10], [280, 10], [180, 40], [-260, 30]]), '#f6f8fb', { bb: [-40, 40], shade: 10 });
  cbShape(cbP.poly([[-250, -20], [-300, -120], [-230, -120], [-190, -20]]), '#2a5bd7', { bb: [-120, -20], shade: 6 });
  for (let i = 0; i < 6; i++) cbShape(cbP.ell(-120 + i * 50, -6, 10, 10), '#9fd4ff', { flat: true, shade: 0, lw: 3 });
  cbText(o.brand || 'AZUL', -40, 30, 38, { color: '#2a5bd7', stroke: 0 });
  ctx.restore();
}
function cbTicketPhone(x, y, s, k = 1, o = {}) {   // a phone with a flight deal: AZUL, R$ 200
  cbPhone(x, y, s, { case: '#2f3540', bg: '#eef4ff', rot: o.rot || 0, screen: () => {
    ctx.fillStyle = '#1e48b8'; ctx.fillRect(-60, -120, 120, 56); cbText('AZUL', 0, -82, 28, { color: '#fff', stroke: 0 });
    cbText('SP → REC', 0, -30, 18, { color: '#2f3540', stroke: 0 });
    cbPlane(0, 10, 0.12, -0.1, { brand: '' });
    const kk = EZ.back(clamp(k)); ctx.save(); ctx.translate(0, 70); ctx.scale(kk, kk); cbShape(cbP.rr(-52, -26, 104, 52, 12), '#3fbf6a', { flat: true, shade: 0, lw: 3 }); cbText('R$ 200', 0, 9, 24, { color: '#fff', stroke: 0 }); ctx.restore(); } });
}
function setCityMorning(lt) {
  const sk = ctx.createLinearGradient(0, 0, 0, FLOOR); sk.addColorStop(0, '#ffb98a'); sk.addColorStop(1, '#ffe7c4'); ctx.fillStyle = sk; ctx.fillRect(-300, -300, W + 600, H + 600);
  cbSun(780, 560, 110, lt);
  const cols = ['#7b8fc8', '#9a86c8', '#6fa6c8', '#8a9ab8'];
  for (let i = 0; i < 9; i++) { const x = -60 + i * 135, h = 380 + ((i * 37) % 5) * 70; cbShape(cbP.rr(x, FLOOR - h, 120, h, 6), cols[i % 4], { bb: [FLOOR - h, FLOOR], shade: 8 });
    for (let r = 0; r < Math.floor(h / 80); r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = (r + c + i) % 3 ? '#ffe7a8' : '#5a6a98'; ctx.fillRect(x + 22 + c * 50, FLOOR - h + 30 + r * 80, 26, 36); } }
  ctx.fillStyle = '#c9b49a'; ctx.fillRect(-300, FLOOR, W + 600, H);
}
// ---------------------------------------------------------------- piggy bank, office, bank notification, countdown
function cbPiggy(x, y, s, lt, fill = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const c = '#ff9fb5';
  for (const lx of [-90, -40, 40, 90]) cbShape(cbP.rr(lx - 20, 60, 40, 70, 12), cbTone(c, -0.1), { bb: [60, 130], shade: 6 });
  cbShape(cbP.ell(0, 0, 190, 150), c, { bb: [-150, 150], shade: 12 });
  cbShape(cbP.ell(170, 10, 50, 44), cbTone(c, -0.05), { bb: [-34, 54], shade: 6 }); for (const sx of [-1, 1]) cbShape(cbP.ell(180, 10 + sx * 14, 8, 10), '#b0506a', { flat: true, shade: 0, line: false });
  cbShape(cbP.poly([[60, -130], [110, -190], [120, -110]]), cbTone(c, -0.05), { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.ell(100, -40, 12, 14), CB.line, { flat: true, shade: 0, line: false });
  cbShape(cbP.rr(-50, -150, 100, 16, 8), '#5a2a3a', { flat: true, shade: 0, line: false });
  if (fill > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 170, 130, 0, 0, TAU); ctx.clip(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#3fbf6a'; ctx.fillRect(-200, 130 - 260 * clamp(fill), 400, 300); ctx.restore(); }
  ctx.restore();
}
function setOffice(lt, o = {}) {
  cbRoom('#e8eef6', '#b9a892', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  cbWindow(620, 230, 360, 330, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#dff4ff'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = '#9aaecb'; ctx.fillRect(x + 10 + i * 90, y + h - 140 - (i % 2) * 60, 70, 200); } }, { cross: true });
  cbShape(cbP.rr(90, 300, 200, 240, 8), '#ffffff', { flat: true, shade: 0, lw: 5 });   // a wall chart
  cbLine([[110, 500], [160, 440], [210, 470], [270, 360]], { w: 7, c: '#3fbf6a' });
  cbShape(cbP.ell(160, 1000, 60, 60), '#3fae5a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(120, 1040, 80, 90, 10), '#c96b4a', { bb: [1040, 1130], shade: 6 });   // a plant
}
function cbBankNotif(x, y, s, k, txt = '+R$ 1.500', sub = 'TERÇO DE FÉRIAS') {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * EZ.back(clamp(k)), s * EZ.back(clamp(k)));
  ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12;
  cbShape(cbP.rr(-380, -90, 760, 180, 36), '#ffffff', { flat: true, shade: 0, lw: 6 }); ctx.shadowColor = 'transparent';
  cbShape(cbP.rr(-350, -60, 120, 120, 28), '#8a2be2', { flat: true, shade: 0, lw: 4 }); cbText('$', -290, 24, 70, { color: '#fff', stroke: 0 });
  cbText(sub, 60, -18, 34, { color: '#5a5f6a', stroke: 0 });
  cbText(txt, 60, 52, 66, { color: '#2f8a4a', stroke: 0 });
  ctx.restore();
}
function cbCountdown(x, y, s, n, o = {}) {   // a tear-off calendar "DIAS PARA AS FÉRIAS"
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.04); ctx.scale(s, s);
  cbShape(cbP.rr(-180, -220, 360, 440, 22), '#fffaf0', { bb: [-220, 220], shade: 10 });
  cbShape(cbP.rr(-180, -220, 360, 110, [22, 22, 0, 0]), '#3fbf6a', { flat: true, shade: 0, lw: 6 });
  cbText('DIAS PARA', 0, -170, 34, { color: '#fff', stroke: 0 }); cbText('AS FÉRIAS', 0, -128, 34, { color: '#fff', stroke: 0 });
  cbText(String(n), 0, 110, 200, { color: CB.line });
  ctx.restore();
}
// a little plaque "1º PRESENTE" bow on top of the baby
function cbGiftBow(x, y, s, c = '#ff5f8f') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sx of [-1, 1]) cbShape(cbP.ell(sx * 46, 0, 52, 34), c, { bb: [-34, 34], shade: 6 });
  cbShape(cbP.ell(0, 0, 22, 22), cbTone(c, -0.1), { flat: true, shade: 0, lw: 4 });
  ctx.restore();
}
// the envelope of the baby-cry sample (same take, same placement as março / junho)
const cryKV = (t) => cryKM(t);
