// =====================================================================
//  PROPS for "Nascer em Áries": the hero (Rafa, spiky black hair, a red hoodie = the colour of Áries), the ram
//  beanie, the ram (calm / angry), the ♈ glyph drawn as a path (no font needed), the zodiac wheel, a night sky with
//  constellations (Áries, Peixes), the telescope, the "ponto de Áries" marker + sky grid, the WhatsApp-style group
//  chat, the GOL ticket phone, the grade paper "10", the van on the road, the mountain with the flag.
// =====================================================================
const ARI = '#e0403a', ARI2 = '#b82e2a';
   // the sign colour
const RF_AGE = { 0: 'small', 6: 'small', 11: 'kid', 18: 'teen', 25: 'adult' };
// the new cast (2.5D look): Rafa (spiky hair with a red streak, freckles, the ♈ hoodie), his mum Clara (wavy auburn
// hair, yellow headband, coral cardigan), Dr. Otávio (bald, grey moustache, coat + stethoscope), the teacher Dona Lu
// (bob, red glasses, teal cardigan), the friends Bia (afro + headband), Leo (buzz cut + blue cap), Nina (blond
// ponytail, freckles), Téo (auburn, glasses), aunt Zezé (flower bun) and uncle Jairo (bald, moustache, tie), the
// astronomer Iara (grey braids, glasses).
const RF = (age, o = {}) => ({ age: RF_AGE[age] || 'kid', skin: CB.skin.tan, hair: { style: 'spiky', color: '#2a1a14', streak: ARI }, freckles: true, iris: '#7a4a24', focus: 'rf',
  top: age >= 18 ? { type: 'jacket', color: ARI, inner: '#fff7ea' } : { type: 'hoodie', color: ARI, patch: ARI_PATCH },
  pants: age >= 25 ? '#2f3e55' : '#3b4f8f', shoes: age < 18 ? '#ffffff' : '#ffd23f', key: 'rf' + age, ...o });
const heroA = (x, y, s, P) => personAt(x, y, s, P);
const MEDICO = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'bald', color: '#cfc9c4' }, mustache: '#d8d2cc', glasses: '#3a3f4a', iris: '#3a2a1a', top: { type: 'coat', color: '#ffffff', inner: '#7cc6d9', steth: true }, pants: '#5a8fb0', shoes: '#ffffff', key: 'med', focus: 'med', ...o });
const MAE_A = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'wavy', color: '#8a3a1e' }, headband: '#ffd23f', earrings: '#ffd23f', lashes: true, iris: '#3f7a4a', top: { type: 'cardigan', color: '#f28a5b', inner: '#fff3e0' }, pants: '#4a5a9a', key: 'maeA', ...o });
const ASTRO = (o = {}) => ({ age: 'adult', skin: CB.skin.dark, hair: { style: 'braids', color: '#d8d2cc' }, glasses: '#ffd23f', lashes: true, earrings: '#9be3ff', top: { type: 'jacket', color: '#5f6fd8', inner: '#ffe9a8' }, pants: '#2f3e55', key: 'astro', focus: 'astro', ...o });
const PROFA = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'bob', color: '#3a2440' }, glasses: '#e0403a', lashes: true, earrings: '#ffffff', top: { type: 'cardigan', color: '#3fa89a', inner: '#fff3e0' }, pants: '#5a4a7a', key: 'prof', focus: 'prof', ...o });
const TIA_Z = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'flowerbun', color: '#d8d0c8' }, glasses: '#b06ac0', lashes: true, top: { type: 'dress', color: '#b06ac0' }, key: 'tia', ...o });
const TIO_J = (o = {}) => ({ age: 'adult', skin: CB.skin.dark, hair: { style: 'bald', color: '#3a2a20' }, mustache: '#2a1a14', top: { type: 'shirt', color: '#f2b84b', tie: '#3f6fd0' }, pants: '#2f3e55', key: 'tio', ...o });
const FRIEND = (i, o = {}) => ({ age: 'kid', pants: '#3b4f8f', ...[
  { skin: CB.skin.dark, hair: { style: 'afro', color: '#2a1a14' }, headband: '#ffd23f', lashes: true, iris: '#4a2a1a', top: { type: 'tee', color: '#ffb347', print: (x, y) => cbStar(x, y, 22, '#fff4e0') } },
  { skin: CB.skin.brown, hair: { style: 'buzz', color: '#1d1412' }, cap: '#3f7fd0', top: { type: 'jacket', color: '#3fbf6a', inner: '#ffffff' } },
  { skin: CB.skin.light, hair: { style: 'ponytail', color: '#e8b850', tie: '#ff5f8f' }, freckles: true, lashes: true, iris: '#3f7fd0', top: { type: 'hoodie', color: '#b89cff', patch: (x, y) => cbHeart(x, y, 12, '#ff5f8f') } },
  { skin: CB.skin.tan, hair: { style: 'short', color: '#9b4a2a' }, glasses: '#3a3f4a', iris: '#4a7a3a', top: { type: 'tee', color: '#5bc0ff', print: (x, y) => { cbShape(cbP.ell(x, y, 22, 22), '#ffd23f', { flat: true, shade: 0, lw: 3 }); } } },
][i % 4], key: 'fr' + i, ...o });
// ---------------------------------------------------------------- the ♈ glyph (two curls meeting in a stem)
function cbAriesGlyph(x, y, s, c = '#fff', w = 10) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = c; ctx.lineWidth = w / s;
  ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, -10);
  ctx.bezierCurveTo(0, -60, -20, -70, -38, -66); ctx.bezierCurveTo(-62, -60, -66, -30, -48, -18);
  ctx.moveTo(0, -10); ctx.bezierCurveTo(0, -60, 20, -70, 38, -66); ctx.bezierCurveTo(62, -60, 66, -30, 48, -18);
  ctx.stroke(); ctx.restore();
}
// ---------------------------------------------------------------- a curled horn (spiral), side = -1 left / 1 right
function cbHorn(x, y, r, side = 1, c = '#f1d9a8') {
  ctx.save(); ctx.translate(x, y); ctx.scale(side, 1);
  const P = []; for (let i = 0; i <= 26; i++) { const a = -Math.PI * 0.6 + i / 26 * TAU * 1.15, rr = r * (1 - i / 26 * 0.62); P.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = CB.line; ctx.lineWidth = r * 0.62; ctx.beginPath(); P.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
  ctx.strokeStyle = c; ctx.lineWidth = r * 0.46; ctx.stroke();
  ctx.strokeStyle = cbTone(c, -0.2); ctx.lineWidth = 3; for (let i = 3; i < 24; i += 3) { const [px, py] = P[i]; ctx.beginPath(); ctx.arc(px, py, r * 0.2, 0, Math.PI); ctx.stroke(); }
  ctx.restore();
}
// the baby's red beanie with two little ram horns
function cbRamBeanie(hx, hy, r, rot = 0) {
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(rot);
  for (const sx of [-1, 1]) cbHorn(sx * r * 1.02, -r * 0.62, r * 0.34, sx);
  cbShape(cbP.smooth([[-r * 1.04, -r * 0.42], [-r * 0.98, -r * 0.95], [-r * 0.5, -r * 1.28], [r * 0.5, -r * 1.28], [r * 0.98, -r * 0.95], [r * 1.04, -r * 0.42]]), ARI, { bb: [-r * 1.3, -r * 0.4], shade: 10 });
  cbShape(cbP.rr(-r * 1.1, -r * 0.6, r * 2.2, r * 0.32, r * 0.14), ARI2, { bb: [-r * 0.6, -r * 0.28], shade: 6 });
  cbShape(cbP.ell(0, -r * 1.33, r * 0.25, r * 0.23), '#ffffff', { bb: [-r * 1.56, -r * 1.1], shade: 5 });
  cbAriesGlyph(0, -r * 0.92, r * 0.0042, '#ffffff', r * 0.07);
  ctx.restore();
}
// ---------------------------------------------------------------- the ram: a fluffy head; mood 'calm' | 'angry' | 'happy'
function cbRam(x, y, s, mood = 'calm', lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const angry = mood === 'angry';
  if (angry) ctx.translate(Math.sin(lt * 60) * 4, 0);
  const wool = []; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; wool.push(cbP.ell(Math.cos(a) * 110, -40 + Math.sin(a) * 70, 46, 46)); }
  cbShape(cbP.multi(...wool), '#fbf6ec', { bb: [-160, 80], shade: 8, outer: true });
  cbShape(cbP.smooth([[-70, -20], [-60, 90], [-30, 140], [30, 140], [60, 90], [70, -20], [0, -50]]), angry ? '#e9a48c' : '#f3d9c4', { bb: [-50, 140], shade: 8 });
  for (const sx of [-1, 1]) cbHorn(sx * 112, 0, 62, sx);
  for (const sx of [-1, 1]) {
    cbShape(cbP.ell(sx * 30, 40, 13, angry ? 9 : 14), CB.line, { flat: true, shade: 0, lw: 0 });
    if (angry) cbLine([[sx * 52, 12], [sx * 14, 28]], { w: 9 });
  }
  cbShape(cbP.ell(0, 105, 22, 13), '#e8a1a1', { flat: true, shade: 0, lw: 4 });
  if (angry) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const u = mod(lt * 1.6 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(sx * (80 + u * 70), 120 - u * 160, 22 + u * 26, 18 + u * 20), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- the zodiac wheel; hi = highlighted sign index (0 = Áries), k = scale-in
const SIGNOS = ['ÁRIES', 'TOURO', 'GÊMEOS', 'CÂNCER', 'LEÃO', 'VIRGEM', 'LIBRA', 'ESCORPIÃO', 'SAGITÁRIO', 'CAPRICÓRNIO', 'AQUÁRIO', 'PEIXES'];
function cbZodiacWheel(x, y, s, hi = 0, rot = 0, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  cbShape(cbP.ell(0, 0, 330, 330), '#8a6143', { bb: [-330, 330], shade: 10 });
  ctx.save(); ctx.rotate(rot);
  for (let i = 0; i < 12; i++) {
    const a0 = -Math.PI / 2 + (i - 0.5) / 12 * TAU, a1 = a0 + TAU / 12;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 300, a0, a1); ctx.closePath();
    ctx.fillStyle = i === hi ? ARI : (i % 2 ? '#f6e3b4' : '#fff3d6'); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = CB.line; ctx.stroke();
    ctx.save(); ctx.rotate(a0 + TAU / 24 + Math.PI / 2); cbText(SIGNOS[i], 0, -205, SIGNOS[i].length > 8 ? 24 : 30, { color: i === hi ? '#fff' : '#7a5a3a', stroke: 0 }); ctx.restore();
  }
  ctx.restore();
  cbShape(cbP.ell(0, 0, 110, 110), '#fffaf0', { flat: true, shade: 0, lw: 6 });
  cbRam(0, -14, 0.5, 'happy');
  ctx.restore();
}
// ---------------------------------------------------------------- night sky + constellations
function setNightSky(lt, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141a3a'); g.addColorStop(1, '#2c2f63'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  const R = RNG('stars-aries'); for (let i = 0; i < 140; i++) { const x = R.r(-100, W + 100), y = R.r(-100, FLOOR + 120), r = R.r(1.5, 4.5), tw = 0.5 + 0.5 * Math.sin(lt * R.r(1, 4) + i); ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * tw; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); }
  if (o.ground !== false) { cbShape(cbP.smooth([[-300, FLOOR + 140], [200, FLOOR + 60], [600, FLOOR + 110], [1000, FLOOR + 40], [1400, FLOOR + 120], [1400, H + 300], [-300, H + 300]]), o.spring ? '#4f9a58' : '#2d4a3c', { bb: [FLOOR, H], shade: 8 }); }
}
const ARIES_STARS = [[-150, 40], [-40, -20], [70, 0], [150, 70]];
const PEIXES_STARS = [[-200, -60], [-130, -10], [-60, 20], [20, 40], [100, 10], [170, -40], [120, -90], [180, -110]];
function cbConstellation(x, y, s, pts, k = 1, c = '#ffe9a8') {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const n = (pts.length - 1) * clamp(k);
  ctx.save(); ctx.setLineDash([10, 12]); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,233,168,0.8)'; ctx.beginPath();
  for (let i = 0; i <= Math.floor(n) && i < pts.length; i++) (i ? ctx.lineTo(...pts[i]) : ctx.moveTo(...pts[i]));
  const f = n - Math.floor(n), i0 = Math.floor(n); if (f > 0 && i0 + 1 < pts.length) ctx.lineTo(lerp(pts[i0][0], pts[i0 + 1][0], f), lerp(pts[i0][1], pts[i0 + 1][1], f));
  ctx.stroke(); ctx.restore();
  pts.forEach(([px, py], i) => { if (i <= n + 0.5) cbStar(px, py, 18, c); });
  ctx.restore();
}
// the "ponto de Áries" marker: a red ring with a pin; o.grid draws the sky grid that is measured from it
function cbPointMark(x, y, s, k = 1, o = {}) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y);
  if (o.grid) { ctx.save(); ctx.globalAlpha = 0.55 * clamp(o.grid); ctx.strokeStyle = '#ffe9a8'; ctx.lineWidth = 3; ctx.setLineDash([14, 14]);
    for (let r = 140; r < 1300; r += 200) { ctx.beginPath(); ctx.arc(0, 0, r * clamp(o.grid), 0, TAU); ctx.stroke(); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 1400 * clamp(o.grid), Math.sin(a) * 1400 * clamp(o.grid)); ctx.stroke(); }
    ctx.restore(); }
  ctx.scale(s * EZ.back(clamp(k)), s * EZ.back(clamp(k)));
  ctx.save(); ctx.globalAlpha = 0.4 + 0.3 * Math.sin(TT * 6); cbShape(cbP.ell(0, 0, 70, 70), 'rgba(224,64,58,0.25)', { flat: true, shade: 0, lw: 0 }); ctx.restore();
  cbShape(cbP.ell(0, 0, 34, 34), ARI, { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(0, 0, 12, 12), '#ffffff', { flat: true, shade: 0, lw: 3 });
  ctx.restore();
}
// a telescope on a tripod, eyepiece at (x, y), pointing up-right at angle a
function cbTelescope(x, y, s, a = -0.6) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const dx of [-90, 0, 90]) cbLine([[0, 40], [dx, 300]], { w: 12, c: '#6b4a32' });
  ctx.rotate(a);
  cbShape(cbP.rr(-40, -34, 400, 68, 30), '#3f6fd0', { bb: [-34, 34], shade: 8 });
  cbShape(cbP.rr(330, -46, 70, 92, 16), '#f2b84b', { bb: [-46, 46], shade: 6 });
  cbShape(cbP.rr(-80, -20, 60, 40, 12), '#2f3540', { bb: [-20, 20], shade: 4 });
  ctx.restore();
}
// ---------------------------------------------------------------- the group chat ("vamos ver"); n = messages shown, o.title, o.months
function cbGroupChat(x, y, s, n, o = {}) {
  cbPhone(x, y, s, { case: '#2f3540', bg: '#efe7dd', rot: o.rot || 0, screen: () => {
    ctx.fillStyle = '#1f8f6a'; ctx.fillRect(-60, -120, 120, 40); cbText(o.title || 'VIAGEM', 0, -94, 14, { color: '#fff', stroke: 0 });
    const msgs = o.msgs || [['vamos ver…', 0], ['vamos ver', 1], ['vamos ver kkk', 0], ['vamos ver?', 1], ['vamos ver…', 0]];
    msgs.slice(0, Math.max(0, Math.floor(n))).forEach(([m, side], i) => { const yy = -64 + i * 34, xx = side ? 14 : -14;
      cbShape(cbP.rr(xx - 42, yy - 13, 84, 26, 9), side ? '#d6f7c4' : '#ffffff', { flat: true, shade: 0, lw: 2 }); cbText(m, xx, yy + 5, 12, { color: '#2f3540', stroke: 0, weight: 700 }); });
  } });
}
// the GOL ticket phone: R$ 380, k = the price tag popping, o.ok = the "COMPRADO" check
function cbGolPhone(x, y, s, k = 1, o = {}) {
  cbPhone(x, y, s, { case: '#2f3540', bg: '#fff6ee', rot: o.rot || 0, screen: () => {
    ctx.fillStyle = '#ff6a13'; ctx.fillRect(-60, -120, 120, 56); cbText('GOL', 0, -82, 30, { color: '#fff', stroke: 0 });
    cbText('PASSAGEM', 0, -36, 16, { color: '#2f3540', stroke: 0 }); cbText('IDA E VOLTA', 0, -14, 13, { color: '#7a7a7a', stroke: 0, weight: 700 });
    cbPlane(0, 22, 0.11, -0.1, { brand: '' });
    const kk = EZ.back(clamp(k)); ctx.save(); ctx.translate(0, 78); ctx.scale(kk, kk); cbShape(cbP.rr(-54, -24, 108, 48, 12), o.ok ? '#3fbf6a' : '#ff6a13', { flat: true, shade: 0, lw: 3 }); cbText(o.ok ? 'COMPRADO!' : 'R$ 380', 0, 8, o.ok ? 15 : 24, { color: '#fff', stroke: 0 }); ctx.restore(); } });
}
// the graded group work: a sheet with a big red 10
function cbGrade(x, y, s, k = 1, rot = 0) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * EZ.back(clamp(k)), s * EZ.back(clamp(k)));
  cbShape(cbP.rr(-170, -220, 340, 440, 14), '#ffffff', { bb: [-220, 220], shade: 6 });
  cbText('TRABALHO EM GRUPO', 0, -160, 26, { color: '#5a6470', stroke: 0, weight: 800 });
  for (let i = 0; i < 4; i++) cbLine([[-120, -110 + i * 30], [120, -110 + i * 30]], { w: 3, c: '#c9d6e3' });
  ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.ellipse(0, 80, 110, 90, -0.1, 0, TAU * clamp(k * 1.3)); ctx.stroke(); ctx.restore();
  cbText('10', 0, 120, 120, { color: '#e0403a', stroke: 0 });
  ctx.restore();
}
// a little van full of friends; o.flip faces left
function cbVan(x, y, s, lt, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(0, Math.sin(lt * 16) * 3);
  cbShape(cbP.rr(-160, -40, 120, 28, 6), '#5bc0ff', { bb: [-40, -12], shade: 4 }); cbShape(cbP.rr(-30, -46, 90, 34, 6), '#ff9fb5', { bb: [-46, -12], shade: 4 });   // bags on top
  cbShape(cbP.rr(-230, -12, 460, 190, 34), '#ffd23f', { bb: [-12, 178], shade: 10 });
  cbShape(cbP.rr(-230, 110, 460, 26, 6), ARI, { flat: true, shade: 0, lw: 4 });
  const skins = [CB.skin.light, CB.skin.dark, CB.skin.tan, CB.skin.brown];
  for (let i = 0; i < 4; i++) { const wx = -200 + i * 100; cbShape(cbP.rr(wx, 14, 84, 70, 12), '#cfeaff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(wx + 42, 66 + Math.sin(lt * 9 + i) * 4, 24, 24), skins[i], { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(wx + 42, 46 + Math.sin(lt * 9 + i) * 4, 24, 12), i === 0 ? '#1d1412' : CB.hair.black, { flat: true, shade: 0, lw: 0 }); }
  for (const wx of [-140, 140]) { cbShape(cbP.ell(wx, 180, 46, 46), '#2f3540', { flat: true, shade: 0, lw: 4 }); ctx.save(); ctx.translate(wx, 180); ctx.rotate(lt * 12); cbShape(cbP.ell(0, 0, 18, 18), '#d9dde3', { flat: true, shade: 0, lw: 3 }); cbLine([[-14, 0], [14, 0]], { w: 4 }); ctx.restore(); }
  ctx.restore();
}
// road + mountains for the trip
function setRoad(lt) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#e6f7ff'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, FLOOR + 300);
  cbShape(cbP.ell(860, 330, 90, 90), '#ffe25e', { bb: [240, 420], shade: 8, rim: false });
  cbClouds(-100 - mod(lt * 40, 300), 220, W + 500, 300, 'road');
  for (const [mx, mh, c] of [[120, 520, '#7fb07a'], [520, 680, '#6aa36a'], [930, 560, '#7fb07a']]) { cbShape(cbP.poly([[mx - 380, FLOOR], [mx, FLOOR - mh], [mx + 380, FLOOR]]), c, { bb: [FLOOR - mh, FLOOR], shade: 10 }); cbShape(cbP.poly([[mx - 70, FLOOR - mh + 92], [mx, FLOOR - mh], [mx + 70, FLOOR - mh + 92], [mx + 30, FLOOR - mh + 70], [mx, FLOOR - mh + 96], [mx - 30, FLOOR - mh + 70]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); }
  ctx.fillStyle = '#8fd07a'; ctx.fillRect(-300, FLOOR, W + 600, H);
  ctx.fillStyle = '#5c6470'; ctx.fillRect(-300, FEET + 120, W + 600, 260);
  ctx.fillStyle = '#ffffff'; for (let x = -mod(lt * 600, 220) - 200; x < W + 300; x += 220) ctx.fillRect(x, FEET + 240, 120, 18);
}
// a big mountain with a flag on top; flag k 0..1 (raised)
function setMountain(lt, k = 1) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffb98a'); g.addColorStop(0.6, '#ffd9b0'); g.addColorStop(1, '#ffeacc'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  cbShape(cbP.ell(540, 620, 200, 200), '#ffe25e', { bb: [420, 820], shade: 0, rim: false });
  cbClouds(-100, 300, W + 200, 300, 'mt');
  cbShape(cbP.poly([[-400, H + 200], [540, 880], [1480, H + 200]]), '#6aa36a', { bb: [880, H], shade: 14 });
  cbShape(cbP.poly([[430, 1020], [540, 880], [650, 1020], [600, 990], [560, 1030], [510, 985]]), '#ffffff', { flat: true, shade: 0, lw: 5 });
}
function cbFlag(x, y, s, k, lt) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbLine([[0, 0], [0, -330 * EZ.o3(clamp(k))]], { w: 10, c: '#6b4a32' });
  if (k > 0.5) { const u = EZ.back(clamp((k - 0.5) * 2)), yy = -330 * EZ.o3(clamp(k));
    ctx.save(); ctx.translate(0, yy); ctx.scale(u, u);
    const wv = (t) => Math.sin(lt * 6 + t * 4) * 10;
    cbShape(cbP.smooth([[0, 0], [90, wv(0.3)], [180, wv(0.7)], [180, 130 + wv(0.7)], [90, 130 + wv(0.3)], [0, 130]]), ARI, { bb: [0, 130], shade: 8 });
    cbAriesGlyph(92, 66, 0.62, '#ffffff', 12);
    ctx.restore(); }
  ctx.restore();
}
