// =====================================================================
//  "Geboren im Januar" — its OWN cast and sets (nothing reused from September's look):
//  the hero Finn (garnet = the stone of January; platinum spiky hair, a blue beanie outdoors), Mama Elif,
//  the old midwife Gerda, the brother Leo (born in July, always in summer clothes), the U-Jugend team in
//  red/white jerseys, Coach Bernd, the researcher Dr. Weiss, the friends at 25 (Mara, Tobi, Jule).
//  Sets: winter maternity at night, the snowed-in hospital front, the nursery with empty cribs, the suite,
//  a snowy park, the clubhouse, a winter pitch, the goal, the living room with the tree going out,
//  the kitchen with bills, the shop window of the sale, the hallway, the driving-school yard, a snowy
//  country road, the lab, a stadium at night, the team photo, the grey morning, the door in the snow,
//  the dark room lit by the cake, the Blue Monday street.
// =====================================================================
const JAN = '#a3243b', JAN2 = '#7a1428', ICE = '#5bb8ff';
const FINN_AGE = { 0: 'small', 6: 'small', 11: 'kid', 17: 'teen', 25: 'adult' };
const JAN_PATCH = (px, py) => { cbShape(cbP.ell(px, py, 20, 20), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbFlake(px, py, 12); };
const FINN = (age, o = {}) => ({ age: FINN_AGE[age] || 'kid', skin: CB.skin.light, hair: { style: 'spiky', color: '#f1e3b8' }, iris: '#4f8fd8', focus: 'finn',
  top: age >= 25 ? { type: 'jacket', color: JAN, inner: '#f4efe6' } : age >= 17 ? { type: 'hoodie', color: JAN, patch: JAN_PATCH } : { type: 'hoodie', color: JAN, patch: JAN_PATCH },
  pants: age >= 17 ? '#2b3446' : '#4d6390', shoes: age >= 17 ? '#f4f1ec' : '#5bb8ff', beard: age >= 25 ? '#d8c690' : undefined, key: 'finn' + age, ...o });
const KIT_J = (n, o = {}) => ({ type: 'tee', color: '#e8e8ee', print: (x, y) => { cbShape(cbP.rr(x - 40, y - 34, 80, 12, 4), '#d8322c', { flat: true, shade: 0, line: false }); cbText(String(n), x, y + 22, 34, { color: '#d8322c', stroke: 0 }); }, ...o });
const FINN_T = (age, n, o = {}) => FINN(age, { top: KIT_J(n), pants: '#1f2a44', shoes: '#ffd23f', ...o });   // in the team kit
const finnAt = (x, y, s, P, beanie = false) => { const b = personAt(x, y, s, P); if (beanie) cbBeanie(b.head[0], b.head[1], b.r, P.lean || 0, '#3f7fd9'); return b; };
const ELIF = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'braids', color: '#2a1a14' }, lashes: true, iris: '#5a3a20', earrings: '#ffd23f', top: { type: 'gown', color: '#c8ecd8' }, key: 'elif', focus: 'elif', ...o });
const GERDA = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'curly', color: '#e4e4ea' }, glasses: '#8a3a5a', iris: '#4a6a8a', top: { type: 'shirt', color: '#4fb3a8' }, pants: '#4fb3a8', shoes: '#ffffff', key: 'gerda', focus: 'gerda', ...o });
const BRO_LEO = (o = {}) => ({ age: 'kid', skin: CB.skin.light, hair: { style: 'curly', color: '#c0642a' }, freckles: true, iris: '#4a7a3a', top: { type: 'tee', color: '#ffd23f', print: (x, y) => cbShape(cbP.ell(x, y, 20, 20), '#ff8a3a', { flat: true, shade: 0, lw: 3 }) }, pants: '#5bc0ff', shoes: '#ff8a3a', key: 'leo', focus: 'leo', ...o });
const MATE = (i, o = {}) => ({ age: 'small', pants: '#1f2a44', shoes: ['#ffffff', '#9be37a', '#ff8fb0', '#5bc0ff'][i % 4], top: KIT_J([7, 4, 11, 9, 3][i % 5]), ...[
  { skin: CB.skin.dark, hair: { style: 'buzz', color: '#1d1412' } },
  { skin: CB.skin.light, hair: { style: 'tuft', color: '#7a4a2a' }, freckles: true },
  { skin: CB.skin.brown, hair: { style: 'ponytail', color: '#2a1a14', tie: '#ffd23f' }, lashes: true },
  { skin: CB.skin.tan, hair: { style: 'messy', color: '#3a2a20' }, glasses: '#3a3f4a' },
  { skin: CB.skin.light, hair: { style: 'bob', color: '#e0b060' }, lashes: true },
][i % 5], key: 'mt' + i, ...o });
const COACH = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'bald', color: '#6a4a30' }, mustache: '#6a4a30', iris: '#3f6a3a', top: { type: 'jacket', color: '#2f6f4a', inner: '#ffffff' }, pants: '#2f3e55', key: 'coach', focus: 'coach', ...o });
const DRW = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'bun', color: '#1d1412' }, glasses: '#2a2a3a', lashes: true, iris: '#4a2a1a', top: { type: 'coat', color: '#ffffff' }, pants: '#5a6f9e', key: 'drw', focus: 'drw', ...o });
const PAL = (i, o = {}) => ({ age: 'adult', pants: '#2f3e55', ...[
  { skin: CB.skin.brown, hair: { style: 'long', color: '#2a1a14' }, lashes: true, earrings: '#ffffff', top: { type: 'cardigan', color: '#ff8fb0', inner: '#fff3e0' } },
  { skin: CB.skin.light, hair: { style: 'short', color: '#8a5a30' }, beard: '#8a5a30', top: { type: 'hoodie', color: '#3fbfa6' } },
  { skin: CB.skin.light, hair: { style: 'bob', color: '#e85a2a' }, lashes: true, freckles: true, top: { type: 'jacket', color: '#ffd23f', inner: '#ffffff' } },
][i % 3], key: 'pal' + i, ...o });
const GREY = (i, o = {}) => ({ age: 'adult', pants: '#4a5060', tint: ['#7f8fa8', 0.25], ...[
  { skin: CB.skin.light, hair: { style: 'short', color: '#4a3a30' }, glasses: '#2a2a3a', top: { type: 'shirt', color: '#8a96a8', tie: '#4a5060' } },
  { skin: CB.skin.tan, hair: { style: 'ponytail', color: '#3a2a20' }, lashes: true, top: { type: 'cardigan', color: '#9aa4b4', inner: '#dfe3ea' } },
  { skin: CB.skin.dark, hair: { style: 'buzz', color: '#1d1412' }, top: { type: 'jacket', color: '#6a7488', inner: '#c8ccd4' } },
][i % 3], key: 'gr' + i, ...o });
const janBaby = (x, y, s, o = {}) => cbBaby(x, y, s, { blanket: o.blanket || '#ffd0d8', skin: CB.skin.light, eyes: o.eyes || 'happy', mouth: o.mouth || 'grin', bow: o.bow });

// ---------------------------------------------------------------- small props
function cbCalJ(x, y, s, big, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); cbCal(0, 0, 1, o.month || 'JANUAR', big, { head: o.head || JAN }); ctx.restore(); }
function cbSnowGlobe(x, y, s, lt, txt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 14) * 0.05 * Math.max(0, 1 - lt * 0.6)); ctx.scale(s, s);
  cbShape(cbP.rr(-170, 150, 340, 90, 20), '#6a3a28', { bb: [150, 240], shade: 10 });
  cbShape(cbP.rr(-200, 230, 400, 30, 12), '#4a2a1c', { flat: true, shade: 0, lw: 5 });
  const g = ctx.createRadialGradient(-60, -60, 20, 0, 0, 230); g.addColorStop(0, '#d8f0ff'); g.addColorStop(1, '#5a8fd0'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 220, 0, TAU); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 212, 0, TAU); ctx.clip();
  cbShape(cbP.smooth([[-230, 150], [-120, 110], [0, 130], [120, 100], [230, 140], [230, 240], [-230, 240]]), '#ffffff', { flat: true, shade: 0, line: false });
  cbText(txt, 0, 60, 170, { color: JAN, stroke: 16 });
  const R = RNG('glob'); for (let i = 0; i < 40; i++) { const sp = R.r(30, 90); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(R.r(-200, 200) + Math.sin(lt * 2 + i) * 20, mod(R.r(-220, 220) + lt * sp + 220, 440) - 220, R.r(3, 8), 0, TAU); ctx.fill(); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.35; cbShape(cbP.ell(-90, -110, 60, 30, -0.6), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore();
  ctx.restore();
}
function cbThermoDE(x, y, s, k, lt) {   // a street thermometer sign: −8 °C, the mercury falls with k
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbLine([[0, 120], [0, 520]], { w: 16, c: '#4a525e' });
  cbShape(cbP.rr(-150, -260, 300, 400, 30), '#22324e', { bb: [-260, 140], shade: 10 });
  cbShape(cbP.rr(-30, -220, 60, 260, 30), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(0, 60, 50, 50), '#ffffff', { flat: true, shade: 0, lw: 5 });
  const top = -200 + 200 * k; cbShape(cbP.rr(-16, top, 32, 50 - top, 16), ICE, { flat: true, shade: 0, line: false }); cbShape(cbP.ell(0, 60, 36, 36), ICE, { flat: true, shade: 0, line: false });
  cbText('−8°', 0, 136 + 0 * lt, 72, { color: '#ffffff', stroke: 0 });
  for (let i = 0; i < 6; i++) cbLine([[34, -190 + i * 40], [56, -190 + i * 40]], { w: 5, c: '#ffffff' });
  ctx.restore();
}
function cbIcicles(x0, x1, y, seed = 'ic') { const R = RNG(seed); for (let x = x0; x < x1; x += R.r(26, 48)) { const h = R.r(30, 110); cbShape(cbP.poly([[x - 10, y], [x + 10, y], [x + 1, y + h]]), '#dff3ff', { flat: true, shade: 0, lw: 3 }); } }
function cbSnowBank(y, c = '#ffffff', seed = 'sb') { const R = RNG(seed), pts = [[-400, H]]; for (let x = -400; x <= W + 400; x += 160) pts.push([x, y + R.r(-40, 30)]); pts.push([W + 400, H]); cbShape(cbP.smooth(pts), c, { bb: [y - 40, H], shade: 6, lw: 5 }); }
function cbChair(x, y, s, c = '#e8b850') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-50, -200, 100, 110, 14), c, { bb: [-200, -90], shade: 6 }); cbShape(cbP.rr(-60, -100, 120, 24, 8), cbTone(c, -0.1), { flat: true, shade: 0, lw: 4 }); for (const lx of [-50, 46]) cbLine([[lx, -76], [lx, 0]], { w: 9, c: '#6a4a30' }); ctx.restore(); }
function cbSuiteDoor(x, y, s, open, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-200, -560, 400, 560, 12), '#7a4a2c', { bb: [-560, 0], shade: 8 });
  cbGlow(0, -280, 380, '#ffe08a', 0.8 * open); ctx.fillStyle = `rgba(255,236,170,${open})`; ctx.fillRect(-180, -540, 360, 540);
  ctx.save(); ctx.translate(-180, 0); ctx.scale(1 - 0.85 * open, 1); cbShape(cbP.rr(0, -540, 360, 540, 8), '#a8683c', { bb: [-540, 0], shade: 10 }); cbShape(cbP.ell(320, -270, 16, 16), '#ffd23f', { flat: true, shade: 0, lw: 3 }); ctx.restore();
  cbShape(cbP.rr(-150, -660, 300, 80, 16), '#ffd23f', { flat: true, shade: 0, lw: 6 }); cbText('SUITE', 0, -600, 52, { color: CB.line, stroke: 0 });
  ctx.restore();
}
function cbCrib(x, y, s, baby) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-130, -150, 260, 130, 30), 'rgba(220,240,255,0.7)', { flat: true, shade: 0, lw: 5 });
  if (baby) janBaby(0, -110, 0.55, { eyes: 'closed', mouth: 'smile' });
  cbShape(cbP.rr(-140, -30, 280, 26, 10), '#e8e2da', { flat: true, shade: 0, lw: 4 }); for (const lx of [-110, 110]) cbLine([[lx, -6], [lx, 60]], { w: 10, c: '#b9c0c9' });
  ctx.restore();
}
function cbDualCal(x, y, s, k, lt) {   // SCHULJAHR (crossed) vs KALENDERJAHR (ticked)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [[-230, 'SCHULJAHR', 'AUG–JUL', '#8a96a6'], [230, 'KALENDERJAHR', 'JAN–DEZ', '#2f8a4a']].forEach(([cx, t, r, c], i) => {
    ctx.save(); ctx.translate(cx, 0); ctx.rotate(i ? 0.04 : -0.04);
    cbShape(cbP.rr(-200, -170, 400, 340, 26), '#fffaf0', { bb: [-170, 170], shade: 8 }); cbShape(cbP.rr(-200, -170, 400, 80, [26, 26, 0, 0]), c, { flat: true, shade: 0, lw: 6 });
    cbText(t, 0, -116, t.length > 10 ? 38 : 46, { color: '#fff', stroke: 0 }); cbText(r, 0, 30, 70, { color: CB.line, stroke: 0 });
    const kk = EZ.back(clamp((k - i * 0.5) * 2));
    if (kk > 0) { ctx.save(); ctx.scale(kk, kk); if (i) { ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.strokeStyle = '#2f8a4a'; ctx.beginPath(); ctx.moveTo(-60, 100); ctx.lineTo(-10, 140); ctx.lineTo(90, 40); ctx.stroke(); } else { ctx.lineWidth = 24; ctx.lineCap = 'round'; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.moveTo(-150, -120); ctx.lineTo(150, 140); ctx.moveTo(150, -120); ctx.lineTo(-150, 140); ctx.stroke(); } ctx.restore(); }
    ctx.restore();
  });
  ctx.restore();
}
function cbGoal(x, y, s) {   // a goal seen from the front, with its net
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; for (let i = -10; i <= 10; i++) { ctx.beginPath(); ctx.moveTo(i * 36, -380); ctx.lineTo(i * 30, 0); ctx.stroke(); } for (let j = 0; j < 10; j++) { ctx.beginPath(); ctx.moveTo(-370, -380 + j * 38); ctx.lineTo(370, -380 + j * 38); ctx.stroke(); }
  cbShape(cbP.rr(-400, -410, 30, 410, 8), '#ffffff', { bb: [-410, 0], shade: 6 }); cbShape(cbP.rr(370, -410, 30, 410, 8), '#ffffff', { bb: [-410, 0], shade: 6 }); cbShape(cbP.rr(-400, -420, 800, 30, 8), '#ffffff', { bb: [-420, -390], shade: 6 });
  ctx.restore();
}
function cbBillsPile(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [['RECHNUNG', -0.12, -120], ['STROM', 0.08, 0], ['MIETE', -0.05, 120]].forEach(([t, r, dx], i) => { ctx.save(); ctx.translate(dx, -i * 26 + Math.sin(lt * 3 + i) * 4); ctx.rotate(r); cbShape(cbP.rr(-110, -140, 220, 280, 10), '#fffdf6', { bb: [-140, 140], shade: 6 }); cbText(t, 0, -90, 30, { color: '#e0403a', stroke: 0 }); for (let k = 0; k < 4; k++) cbShape(cbP.rr(-80, -40 + k * 40, 160 - k * 20, 12, 6), '#d8dce4', { flat: true, shade: 0, line: false }); cbText('€€€', 0, 120, 36, { color: CB.line, stroke: 0 }); ctx.restore(); });
  ctx.restore();
}
function cbSaleSign(x, y, s, k, lt, big = 'WINTERSCHLUSS-', small = 'VERKAUF −50%') {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(-0.03 + Math.sin(lt * 4) * 0.015);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; cbShape(cbP.rr(-380, -130, 760, 260, 30), '#e0403a', { flat: true, shade: 0, lw: 8 }); ctx.restore();
  cbText(big, 0, -14, 74, { color: '#ffffff', stroke: 12 }); cbText(small, 0, 82, 60, { color: CB.yellow, stroke: 10 }); ctx.restore();
}
function cbGiftTower(x, y, s, n, lt, wob = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const C = ['#ff5f8f', '#5bb8ff', '#ffd23f', '#9be37a', '#b89cff', '#ff9f43'];
  for (let i = 0; i < n; i++) { const w = 200 - i * 18, h = 110 - i * 6, yy = -i * 104 - 110; ctx.save(); ctx.translate(Math.sin(lt * 7 + i) * wob * i * 6, yy); ctx.rotate(Math.sin(lt * 7 + i * 0.7) * wob * 0.03 * i); cbShape(cbP.rr(-w / 2, 0, w, h, 10), C[i % 6], { bb: [0, h], shade: 8 }); cbShape(cbP.rr(-12, 0, 24, h, 4), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  ctx.restore();
}
function cbLPlate(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-60, -50, 120, 100, 10), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('L', 0, 30, 80, { color: '#e0403a', stroke: 0 }); ctx.restore(); }
function cbLicenseDE(x, y, s, k = 0, rot = -0.06) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; cbShape(cbP.rr(-260, -160, 520, 320, 28), '#f6d7e4', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbShape(cbP.rr(-260, -160, 520, 76, [28, 28, 0, 0]), '#c8507a', { flat: true, shade: 0, lw: 7 }); cbText('FÜHRERSCHEIN', 0, -106, 44, { color: '#fff', stroke: 0 });
  cbShape(cbP.ell(-220, -122, 18, 18), '#2a4fa8', { flat: true, shade: 0, lw: 3 }); cbText('D', -220, -112, 22, { color: '#ffd23f', stroke: 0 });
  cbShape(cbP.rr(-230, -60, 150, 190, 14), '#ffe3cf', { flat: true, shade: 0, lw: 4 }); cbHead(-155, 30, 52, { skin: CB.skin.light, hair: { style: 'spiky', color: '#f1e3b8' }, eyes: 'happy', mouth: 'grin', key: 'lic' });
  for (let i = 0; i < 3; i++) cbShape(cbP.rr(-50, -40 + i * 50, 250 - i * 60, 20, 10), '#e8b4c8', { flat: true, shade: 0, line: false });
  if (k > 0) { ctx.save(); ctx.translate(180, 110); ctx.scale(EZ.back(k), EZ.back(k)); cbShape(cbP.ell(0, 0, 66, 66), '#3fbf6a', { bb: [-66, 66], shade: 6 }); cbText('17', 0, 22, 56, { color: '#fff', stroke: 0 }); ctx.restore(); }
  ctx.restore();
}
function cbCarJ(x, y, s, lt, o = {}) { cbCar(x, y, s, lt, { c: '#2f6fd8', ...o }); if (o.lplate) cbLPlate(x - 250 * s, y - 120 * s, 0.6 * s); }
function cbSignAuswaerts(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, 260]], { w: 12, c: '#6f7f8f' }); cbShape(cbP.rr(-230, -110, 460, 130, 16), '#ffd23f', { flat: true, shade: 0, lw: 6 }); cbText('AUSWÄRTSSPIEL →', 0, -28, 40, { color: CB.line, stroke: 0 }); ctx.restore(); }
function cbChartDE(x, y, s, k) {   // Bundesliga pros by birth month (relative age effect, schematic)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12; cbShape(cbP.rr(-400, -320, 800, 560, 30), '#fffaf0', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbText('BUNDESLIGA-PROFIS', 0, -250, 44, { color: CB.line, stroke: 0 }); cbText('nach Geburtsmonat', 0, -205, 28, { color: '#8a96a6', stroke: 0 });
  const V = [1.0, 0.93, 0.86, 0.76, 0.68, 0.62, 0.56, 0.52, 0.47, 0.43, 0.4, 0.37], L = 'JFMAMJJASOND';
  V.forEach((v, i) => { const kk = EZ.o3(clamp(k * 1.8 - i * 0.07)), h = 330 * v * kk, bx = -345 + i * 58; if (h > 1) cbShape(cbP.rr(bx, 150 - h, 44, h, 6), i < 3 ? JAN : '#9fc4e8', { flat: true, shade: 0, lw: 4 }); cbText(L[i], bx + 22, 196, 30, { color: i < 3 ? JAN : '#8a96a6', stroke: 0 }); });
  cbLine([[-360, 152], [360, 152]], { w: 5 });
  ctx.restore();
}
function cbMagnifier(x, y, s, rot = -0.5) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-14, 80, 28, 150, 10), '#6a3a28', { bb: [80, 230], shade: 6 }); ctx.fillStyle = 'rgba(200,235,255,0.5)'; ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.fill(); ctx.lineWidth = 18; ctx.strokeStyle = '#3a3f48'; ctx.stroke(); ctx.restore(); }
function cbCakeGlow(x, y, s, lt) { cbGlow(x, y - 160 * s, 520 * s, '#ffcf7a', 0.75 + 0.08 * Math.sin(lt * 9)); cbCake(x, y, s, { c1: '#ffd0d8' }); }
function cbPhoto(x, y, s, rot, fn) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12; cbShape(cbP.rr(-440, -360, 880, 720, 14), '#fffaf0', { flat: true, shade: 0, lw: 6 }); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(-410, -330, 820, 580); ctx.clip(); fn(); ctx.restore(); cbText('U9 · SAISON', 0, 320, 40, { color: CB.line, stroke: 0 }); ctx.restore(); }

// ---------------------------------------------------------------- sets (each used once)
function setMatNight(lt) {   // winter maternity at night: snow at the window, a warm lamp
  L25(0.25, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#2c3566'); g.addColorStop(1, '#46508a'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbWindow(560, 170, 420, 520, (x, y, w, h) => snowView(x, y, w, h, { night: true }), { cross: true, frame: '#e8e2f6' });
    cbIcicles(560, 980, 170, 'mn');
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#5a5f8a'); fg.addColorStop(1, '#3e4270'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
    cbShape(cbP.rr(-60, 300, 30, 500, 6), '#8a8fb8', { flat: true, shade: 0, lw: 3 });
  }, 3, 'matN');
  cbGlow(200, 500, 520, '#ffcf8a', 0.45); vignette25(0.3);
}
function setHospFront(lt) {   // the hospital seen from outside in a snowstorm
  L25(0.2, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#8fa6c0'); g.addColorStop(1, '#d8e2ec'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbShape(cbP.rr(-100, 200, 900, FLOOR - 200, 6), '#e8e4dc', { bb: [200, FLOOR], shade: 10 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) cbWindow(-40 + c * 170, 260 + r * 220, 120, 150, (x, y, w, h) => { ctx.fillStyle = (r + c) % 3 ? '#ffe7a8' : '#cfe0f0'; ctx.fillRect(x, y, w, h); }, { frame: '#ffffff', cross: true });
    cbShape(cbP.rr(200, 140, 400, 80, 14), '#d8322c', { flat: true, shade: 0, lw: 5 }); cbText('KLINIKUM', 400, 200, 54, { color: '#fff', stroke: 0 });
    cbIcicles(-100, 800, 200, 'hf');
  }, 3, 'hospF');
  cbSnowBank(FLOOR + 60, '#ffffff', 'hf'); haze25(0, H, 0.25, '235,242,250');
  cbSnow(lt, 70, 'storm', { wind: 260, s: 1.2 });
}
function setNursery2(lt) {   // the nursery behind glass
  L25(0.25, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#fff1f4'); g.addColorStop(1, '#fde0e8'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    for (let i = 0; i < 9; i++) cbStar(80 + i * 120, 150 + (i % 2) * 60, 18, i % 2 ? '#ffd23f' : '#b8dcff');
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#e8d8e8'); fg.addColorStop(1, '#d8c4d8'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
  }, 3, 'nurs');
}
function setSuiteHall(lt) { cbRoom('#f2e6d6', '#a98a6a', FLOOR, { pattern: 'stripes', floorPattern: 'checker' }); for (const x of [120, 960]) { cbShape(cbP.rr(x - 30, 380, 60, 160, 20), '#ffe7a8', { flat: true, shade: 0, lw: 4 }); cbGlow(x, 460, 160, '#ffe08a', 0.5); } }
function setSnowPark(lt) {
  L25(0.2, () => { const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#9cc8ee'); g.addColorStop(1, '#eaf4fb'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    for (let i = 0; i < 7; i++) { const x = -100 + i * 200, h = 300 + (i % 3) * 90; cbShape(cbP.poly([[x - 80, FLOOR], [x, FLOOR - h], [x + 80, FLOOR]]), '#2f6a5a', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[x - 40, FLOOR - h * 0.55], [x, FLOOR - h], [x + 40, FLOOR - h * 0.55]]), '#ffffff', { flat: true, shade: 0, lw: 3 }); } }, 3, 'park');
  cbSnowBank(FLOOR, '#ffffff', 'pk'); cbSnow(lt, 30, 'pk', { wind: 30 });
}
function cbSnowman(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.ell(0, -90, 120, 100), '#ffffff', { bb: [-190, 10], shade: 8 }); cbShape(cbP.ell(0, -250, 85, 75), '#ffffff', { bb: [-325, -175], shade: 8 }); cbShape(cbP.ell(0, -380, 60, 56), '#ffffff', { bb: [-436, -324], shade: 8 }); cbShape(cbP.poly([[0, -380], [70, -370], [0, -362]]), '#ff8a3a', { flat: true, shade: 0, lw: 3 }); for (const ex of [-20, 20]) cbShape(cbP.ell(ex, -398, 7, 7), CB.line, { flat: true, shade: 0, line: false }); cbShape(cbP.rr(-80, -300, 160, 30, 12), JAN, { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
function setClubhouse(lt) {
  cbRoom('#c89a68', '#8a6a4a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  for (let i = 0; i < 4; i++) { const x = 90 + i * 280; cbShape(cbP.rr(x, 160, 120, 40, 8), '#8a5a30', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[x + 30, 160], [x + 90, 160], [x + 100, 90], [x + 20, 90]]), '#ffd23f', { bb: [90, 160], shade: 6 }); }
  cbShape(cbP.rr(-60, FLOOR - 120, W + 120, 30, 6), '#6a4a30', { flat: true, shade: 0, lw: 3 });
}
function setWinterPitch(lt) {
  L25(0.2, () => { const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#b8cce0'); g.addColorStop(1, '#eef3f8'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, 1100);
    for (let i = 0; i < 4; i++) { const x = -40 + i * 360; cbLine([[x, 700], [x, 180]], { w: 12, c: '#7f8a98' }); cbShape(cbP.rr(x - 60, 150, 120, 50, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbGlow(x, 180, 160, '#fff6c2', 0.5); }
    ctx.fillStyle = '#5f7a8a'; ctx.fillRect(-400, 620, W + 800, 80); }, 2, 'wpF');
  for (let i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? '#4aa860' : '#52b468'; ctx.fillRect(-400, 700 + i * 140, W + 800, 140); }
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; for (let x = -400; x < W + 400; x += 60) { ctx.beginPath(); ctx.ellipse(x, 705, 50, 14, 0, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-400, 1500); ctx.lineTo(W + 400, 1500); ctx.stroke();
  cbSnow(lt, 24, 'wp', { wind: 40, a: 0.8 });
}
function setGoalArea(lt) { const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#6a8ab8'); g.addColorStop(1, '#c8d8ea'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, 1300); for (let i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? '#3f9a56' : '#48a65e'; ctx.fillRect(-400, 900 + i * 140, W + 800, 140); } bokeh25('ga', 10, ['255,250,220', '255,230,180'], 0.25); }
function setTreeOut(lt) {   // January living room: the tree is being taken down
  cbRoom('#e8f0e0', '#b98a62', FLOOR, { pattern: 'dots', floorPattern: 'boards' });
  cbWindow(640, 230, 320, 360, (x, y, w, h) => snowView(x, y, w, h, {}), { cross: true });
  cbTree(240, FLOOR + 140, 0.85, lt);
  cbShape(cbP.rr(380, FLOOR + 40, 200, 120, 10), '#c8935a', { bb: [FLOOR + 40, FLOOR + 160], shade: 8 }); cbText('DEKO', 480, FLOOR + 115, 40, { color: '#fff', stroke: 6 });
}
function setKitchenNight(lt) { cbRoom('#36406a', '#5a4a40', FLOOR, { pattern: 'tiles', floorPattern: 'checker' }); cbShape(cbP.ell(540, 120, 120, 40), '#ffe7a8', { flat: true, shade: 0, lw: 4 }); cbGlow(540, 300, 600, '#ffd78a', 0.5); cbShape(cbP.rr(140, FLOOR + 30, 800, 40, 12), '#a8683c', { bb: [FLOOR + 30, FLOOR + 70], shade: 6 }); }
function setShopWindow(lt) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#d0d8e4'); g.addColorStop(1, '#eef2f6'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
  cbShape(cbP.rr(40, 120, 1000, FLOOR - 120, 10), '#2a2f3a', { bb: [120, FLOOR], shade: 6 });
  cbShape(cbP.rr(80, 200, 920, FLOOR - 260, 6), '#fff3de', { flat: true, shade: 0, lw: 6 }); cbGlow(540, 600, 600, '#ffe7b0', 0.5);
  for (let i = 0; i < 4; i++) { const x = 180 + i * 240; cbShape(cbP.ell(x, 420, 40, 44), '#e8d8c8', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[x - 70, 470], [x + 70, 470], [x + 90, 760], [x - 90, 760]]), ['#5bb8ff', '#ff8fb0', '#ffd23f', '#9be37a'][i], { bb: [470, 760], shade: 8 }); cbPriceTag2(x + 60, 560, 0.4, '', '80', '40', 1, 0.1 * (i % 2 ? 1 : -1)); }
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.moveTo(100, 200); ctx.lineTo(400, 200); ctx.lineTo(160, 900); ctx.lineTo(100, 900); ctx.fill();
  const sg = ctx.createLinearGradient(0, FLOOR, 0, H); sg.addColorStop(0, '#9aa2ae'); sg.addColorStop(1, '#c8ccd4'); ctx.fillStyle = sg; ctx.fillRect(-400, FLOOR, W + 800, H);
  cbSnow(lt, 26, 'sw', { wind: 20 });
}
function setPartyRoom(lt) { cbRoom('#fff0c8', '#c49a72', FLOOR, { pattern: 'dots', floorPattern: 'boards' }); cbBunting(-20, 160, W + 40, 'party'); for (let i = 0; i < 5; i++) cbBalloon(120 + i * 210, 330 + (i % 2) * 60 + Math.sin(lt * 2 + i) * 10, ['#ff5f8f', '#5bb8ff', '#ffd23f', '#9be37a', '#b89cff'][i]); }
function setHallway(lt) { cbRoom('#d8e4f0', '#8a6a4a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' }); for (let i = 0; i < 3; i++) { cbShape(cbP.rr(120 + i * 320, 260, 160, 200, 8), '#fffaf2', { bb: [260, 460], shade: 6 }); cbShape(cbP.rr(140 + i * 320, 280, 120, 160, 4), ['#ffb3a8', '#9fd0ff', '#ffe08a'][i], { flat: true, shade: 0, lw: 3 }); } }
function setDrivingSchool(lt) {
  L25(0.2, () => { const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#9fc0e0'); g.addColorStop(1, '#e8f0f8'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbShape(cbP.rr(100, 300, 880, FLOOR - 300, 6), '#f4e8d8', { bb: [300, FLOOR], shade: 10 }); cbShape(cbP.rr(180, 340, 720, 110, 16), '#ffd23f', { flat: true, shade: 0, lw: 6 }); cbText('FAHRSCHULE', 540, 420, 76, { color: CB.line, stroke: 0 });
    for (let i = 0; i < 3; i++) cbWindow(200 + i * 240, 520, 160, 200, (x, y, w, h) => { ctx.fillStyle = '#cfe0f0'; ctx.fillRect(x, y, w, h); }, { frame: '#ffffff', cross: true }); cbIcicles(100, 980, 300, 'ds'); }, 2, 'ds');
  const sg = ctx.createLinearGradient(0, FLOOR, 0, H); sg.addColorStop(0, '#6a7280'); sg.addColorStop(1, '#8a929e'); ctx.fillStyle = sg; ctx.fillRect(-400, FLOOR, W + 800, H);
  cbSnowBank(FLOOR + 10, '#ffffff', 'ds'); cbSnow(lt, 20, 'ds', { wind: 10 });
}
function setWinterRoad(lt) {
  L25(0.1, () => { const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#a8c0d8'); g.addColorStop(1, '#f2f6fa'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    for (const [mx, mh] of [[0, 520], [420, 680], [880, 560]]) { cbShape(cbP.smooth([[mx - 500, FLOOR], [mx, FLOOR - mh], [mx + 500, FLOOR]]), '#c8d4e2', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.smooth([[mx - 160, FLOOR - mh * 0.68], [mx, FLOOR - mh], [mx + 160, FLOOR - mh * 0.68]]), '#ffffff', { flat: true, shade: 0, lw: 3 }); } }, 3, 'wrF');
  L25(0.6, () => { const R = RNG('wr'); for (let i = 0; i < 9; i++) { const x = mod(-200 + i * 190 - lt * 160, W + 400) - 200, h = 220 + R.r(0, 100); cbShape(cbP.poly([[x - 60, FLOOR + 40], [x, FLOOR + 40 - h], [x + 60, FLOOR + 40]]), '#2f6a5a', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[x - 30, FLOOR + 40 - h * 0.55], [x, FLOOR + 40 - h], [x + 30, FLOOR + 40 - h * 0.55]]), '#ffffff', { flat: true, shade: 0, lw: 2 }); } }, 0, 'wrM');
  ctx.fillStyle = '#f2f6fa'; ctx.fillRect(-400, FLOOR + 40, W + 800, H);
  ctx.fillStyle = '#525a66'; ctx.fillRect(-400, FEET + 60, W + 800, 260);
  ctx.fillStyle = '#ffffff'; for (let x = -400; x < W + 400; x += 220) ctx.fillRect(mod(x - lt * 900, W + 800) - 400, FEET + 180, 110, 16);
}
function setLab(lt) { cbRoom('#e6f2f2', '#9aa8b0', FLOOR, { pattern: 'tiles', floorPattern: 'checker' }); cbShape(cbP.rr(80, 220, 920, 440, 16), '#ffffff', { bb: [220, 660], shade: 8 }); for (let i = 0; i < 6; i++) { cbShape(cbP.rr(130 + i * 145, 300, 110, 150, 8), '#e8eef4', { flat: true, shade: 0, lw: 3 }); cbHead(185 + i * 145, 360, 34, { skin: [CB.skin.light, CB.skin.brown, CB.skin.tan, CB.skin.dark][i % 4], hair: { style: ['buzz', 'short', 'messy', 'tuft'][i % 4], color: '#3a2a20' }, eyes: 'happy', mouth: 'smile', key: 'card' + i }); cbText(['JAN', 'FEB', 'JAN', 'MÄR', 'JAN', 'FEB'][i], 185 + i * 145, 430, 26, { color: JAN, stroke: 0 }); } }
function setStadiumNight(lt) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1430'); g.addColorStop(1, '#24305a'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
  for (const x of [80, 1000]) { cbShape(cbP.rr(x - 90, 120, 180, 90, 10), '#e8eef8', { flat: true, shade: 0, lw: 4 }); cbGlow(x, 170, 420, '#f6f2c8', 0.55); }
  bokeh25('st', 40, ['255,255,255', '255,90,90', '255,230,140'], 0.3, 10, 34);
  ctx.fillStyle = '#2f8a4a'; ctx.fillRect(-400, 1450, W + 800, 600);
}
function setGreyMorning(lt) {
  L25(0.2, () => { const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#5a6274'); g.addColorStop(1, '#8a92a2'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    for (let i = 0; i < 5; i++) { const x = -80 + i * 260, h = 500 + (i % 2) * 160; cbShape(cbP.rr(x, FLOOR - h, 220, h, 4), '#6a7284', { bb: [FLOOR - h, FLOOR], shade: 6 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) ctx.fillStyle = (r + c + i) % 4 ? '#4a5262' : '#c8b880', ctx.fillRect(x + 40 + c * 90, FLOOR - h + 40 + r * 90, 50, 60); } }, 3, 'grey');
  const sg = ctx.createLinearGradient(0, FLOOR, 0, H); sg.addColorStop(0, '#6a6e78'); sg.addColorStop(1, '#4a4e58'); ctx.fillStyle = sg; ctx.fillRect(-400, FLOOR, W + 800, H);
  cbRainH(lt, 40, 0.5);
}
function setSunny(lt) { setRadial('#fff0a8', '#ffc870'); ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + lt * 0.2; ctx.fillStyle = 'rgba(255,255,220,0.22)'; ctx.beginPath(); ctx.moveTo(540, 800); ctx.arc(540, 800, 1600, a, a + 0.12); ctx.fill(); } ctx.restore(); }
function setDoorSnow(lt, open) {
  cbRoom('#f0d8c0', '#8a6a4a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  ctx.save(); ctx.beginPath(); ctx.rect(300, 280, 480, FLOOR - 280); ctx.clip(); const g = ctx.createLinearGradient(0, 280, 0, FLOOR); g.addColorStop(0, '#2c3566'); g.addColorStop(1, '#5a64a0'); ctx.fillStyle = g; ctx.fillRect(300, 280, 480, FLOOR); cbSnow(lt, 30, 'door', { x0: 300, x1: 780, y0: 260, y1: FLOOR, wind: 60 }); ctx.restore();
  ctx.save(); ctx.translate(300, 0); ctx.scale(1 - 0.8 * open, 1); cbShape(cbP.rr(0, 280, 480, FLOOR - 280, 6), '#a8683c', { bb: [280, FLOOR], shade: 10 }); cbShape(cbP.ell(430, 720, 18, 18), '#ffd23f', { flat: true, shade: 0, lw: 3 }); ctx.restore();
  cbShape(cbP.rr(280, 260, 520, 30, 6), '#7a4a2c', { flat: true, shade: 0, lw: 4 });
}
function setDarkRoom(lt) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141830'); g.addColorStop(1, '#2a2440'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800); cbWindow(700, 200, 300, 340, (x, y, w, h) => snowView(x, y, w, h, { night: true }), { cross: true, frame: '#3a3a5a' }); ctx.fillStyle = '#3a2a2a'; ctx.fillRect(-400, FLOOR + 40, W + 800, H); }
function setBlueMonday(lt) {
  L25(0.2, () => { const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#1e3a6e'); g.addColorStop(1, '#4a6aa0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    for (let i = 0; i < 6; i++) { const x = -100 + i * 220, h = 420 + (i % 3) * 120; cbShape(cbP.rr(x, FLOOR - h, 200, h, 4), '#2e4a7e', { bb: [FLOOR - h, FLOOR], shade: 6 }); } }, 3, 'bm');
  const sg = ctx.createLinearGradient(0, FLOOR, 0, H); sg.addColorStop(0, '#3a5080'); sg.addColorStop(1, '#22345a'); ctx.fillStyle = sg; ctx.fillRect(-400, FLOOR, W + 800, H);
  ctx.save(); ctx.strokeStyle = 'rgba(200,220,255,0.5)'; ctx.lineWidth = 3; const R = RNG('bmr'); for (let i = 0; i < 70; i++) { const x = mod(R.r(0, W + 400) + lt * 200, W + 400) - 200, y = mod(R.r(0, H) + lt * 1400, H); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 40); ctx.stroke(); } ctx.restore();
}
function setTable(lt) { cbRoom('#ffe4cc', '#a8784e', FLOOR, { pattern: 'dots', floorPattern: 'boards' }); cbFairyLights(150, lt); cbWindow(380, 250, 320, 300, (x, y, w, h) => snowView(x, y, w, h, { night: true }), { cross: true }); }
