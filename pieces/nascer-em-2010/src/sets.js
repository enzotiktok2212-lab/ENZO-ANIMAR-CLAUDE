// =====================================================================
//  SETS, CAST and PROPS for 2010 (the September piece's sets.js is loaded first: rooms, outside, cards,
//  confetti, calendar, KID(), MAE() ... are reused from there).
// =====================================================================
// ---- the hero's hair: two afro puffs (a new hair style for the chibi kit)
const _cbHairBack = cbHairBack, _cbHairFront = cbHairFront, _cbTopDetail = cbTopDetail;
cbHairBack = function (x, y, r, h) {
  if (h.style !== 'puffs') return _cbHairBack(x, y, r, h);
  const bob = Math.sin(TT * 7) * r * 0.03;
  cbShape(cbP.multi(cbP.ell(x - r * 0.98, y - r * 0.78 + bob, r * 0.46, r * 0.44), cbP.ell(x + r * 0.98, y - r * 0.78 - bob, r * 0.46, r * 0.44)), h.color, { bb: [y - r * 1.3, y - r * 0.3], shade: 9, outer: true });
  for (const sx of [-1, 1]) cbShape(cbP.rr(x + sx * r * 0.62 - r * 0.12, y - r * 0.68, r * 0.24, r * 0.16, 6), h.tie || CB.yellow, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(x, y - r * 0.12, r * 1.06, r * 1.0), h.color, { bb: [y - r, y + r], shade: 8 });
};
cbHairFront = function (x, y, r, h) {
  if (h.style !== 'puffs') return _cbHairFront(x, y, r, h);
  cbShape(cbP.smooth([[x - r * 1.0, y - r * 0.02], [x - r * 0.96, y - r * 0.66], [x - r * 0.4, y - r * 1.04], [x + r * 0.4, y - r * 1.04], [x + r * 0.96, y - r * 0.66], [x + r * 1.0, y - r * 0.02], [x + r * 0.8, y - r * 0.44], [x + r * 0.35, y - r * 0.5], [x, y - r * 0.62], [x - r * 0.35, y - r * 0.5], [x - r * 0.8, y - r * 0.44]]), h.color, { bb: [y - r * 1.1, y], shade: 8 });
};
// hoodies with a round number badge (the hero wears "10")
cbTopDetail = function (top, tw, shY, hipY) {
  if (!(top.type === 'hoodie' && top.badge)) return _cbTopDetail(top, tw, shY, hipY);
  const c = top.color;
  cbShape(cbP.ell(0, shY + 6, tw * 0.3, 22), cbTone(c, -0.12), { flat: true, shade: 0, lw: 4 });
  cbLine([[-12, shY + 26], [-16, shY + 70]], { w: 4, c: '#fff6e8' }); cbLine([[12, shY + 26], [16, shY + 70]], { w: 4, c: '#fff6e8' });
  cbShape(cbP.rr(-tw * 0.27, hipY - (hipY - shY) * 0.42, tw * 0.54, (hipY - shY) * 0.27, 14), cbTone(c, -0.07), { flat: true, shade: 0, lw: 4 });
  const bx = tw * 0.24, by = shY + 58;
  cbShape(cbP.ell(bx, by, 25, 25), CB.yellow, { flat: true, shade: 0, lw: 4 });
  cbText(top.badge, bx, by + 9, 26, { color: CB.line });
};

// ---- cast
const HERO_C = '#22b3a6', HERO_SKIN = CB.skin.brown, HERO_HAIR = '#2b1a14';
const BIA_AGE = { 6: 'small', 7: 'small', 8: 'small', 9: 'kid', 10: 'kid', 11: 'kid', 13: 'teen', 14: 'teen', 16: 'teen', 30: 'adult' };
const BIA = (age, o = {}) => ({ age: BIA_AGE[age] || 'kid', skin: HERO_SKIN, hair: { style: 'puffs', color: HERO_HAIR },
  top: age >= 30 ? { type: 'shirt', color: HERO_C } : { type: 'hoodie', color: HERO_C, badge: '10' }, pants: age >= 30 ? '#3d4a7a' : '#4b5fa8', shoes: '#ffffff', key: 'bia' + age, ...o });
const MOM = (o = {}) => MAE({ hair: { style: 'bun', color: CB.hair.black }, top: { type: 'dress', color: '#ff8fa3' }, key: 'mom', ...o });
const VO = (o = {}) => ({ age: 'adult', skin: CB.skin.dark, hair: { style: 'grey-bun', color: CB.hair.grey }, glasses: true, top: { type: 'dress', color: '#b89cff' }, key: 'vo', ...o });
const TIO = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, top: { type: 'shirt', color: '#5bc0ff' }, pants: '#2f3e55', key: 'tio', ...o });
const PROF = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.auburn }, glasses: true, top: { type: 'dress', color: '#9be37a' }, key: 'prof', ...o });
const PROFM = (o = {}) => ({ age: 'adult', skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.black }, glasses: true, top: { type: 'shirt', color: '#5f7dd8' }, pants: '#2f3e55', key: 'profm', ...o });
const GENZ = (o = {}) => ({ age: 'teen', skin: CB.skin.light, hair: { style: 'messy', color: '#6a3fd0' }, top: { type: 'hoodie', color: '#4a4a5a' }, pants: '#222222', key: 'genz', ...o });
const ALPHA = (o = {}) => ({ age: 'small', skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.blond }, top: { type: 'shirt', color: '#ff7a59' }, pants: '#5bc0ff', key: 'alpha', ...o });
const AMIGO = (o = {}) => ({ age: 'kid', skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.auburn }, top: { type: 'hoodie', color: '#ffb347' }, pants: '#4a5f8e', key: 'amigo', ...o });
const PRIMO = (o = {}) => ({ age: 'small', skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.black }, top: { type: 'shirt', color: '#ffd23f' }, pants: '#3b5f9e', key: 'primo', ...o });
const FILHO = (o = {}) => ({ age: 'small', skin: CB.skin.brown, hair: { style: 'short', color: HERO_HAIR }, top: { type: 'hoodie', color: '#ff9f43' }, pants: '#3b5f9e', key: 'filho', ...o });
const ADULTS = [TIO, (o) => PROFM(o), (o) => VO(o)];
const PSCALE = 1.22;
function personAt(x, y, s, P) { const r = cbPerson(x, y, s * PSCALE, P); r.r = CB_BODY[P.age || 'adult'].head * s * PSCALE; return r; }

// ---- motion helpers
const wig = (lt, f = 6, a = 0.05) => Math.sin(lt * f) * a;
const bounceY = (lt, t0 = 0, a = 60) => (lt < t0 ? 0 : -a * Math.exp(-(lt - t0) * 5) * Math.abs(Math.cos((lt - t0) * 12)));
const inK = (lt, t0, d = 0.3) => EZ.back(clamp((lt - t0) / d));
const fadeK = (lt, t0, d = 0.3) => EZ.o3(clamp((lt - t0) / d));

// ---- props
function cbIpad(x, y, s = 1, o = {}) {   // a tablet; o.face = 'smile' | 'wink', o.glow
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  if (o.glow) cbGlow(0, 0, 260, '#bfe8ff', 0.6 * o.glow);
  cbShape(cbP.rr(-110, -150, 220, 300, 26), '#2f3540', { bb: [-150, 150], shade: 8 });
  const g = ctx.createLinearGradient(0, -130, 0, 130); g.addColorStop(0, '#7fd3ff'); g.addColorStop(1, '#b49cff');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-92, -128, 184, 256, 10); ctx.fill();
  if (o.face) {
    for (const sx of [-1, 1]) { if (o.face === 'wink' && sx > 0) cbLine([[sx * 34 - 14, -20], [sx * 34 + 14, -20]], { w: 7, c: '#fff' }); else cbShape(cbP.ell(sx * 34, -20, 11, 15), '#ffffff', { flat: true, shade: 0, line: false }); }
    cbLine([[-38, 24], [0, 50], [38, 24]], { w: 8, c: '#fff', curve: true });
  } else if (o.icons !== false) {
    const cols = [CB.coral, CB.yellow, CB.mint, CB.pink, '#5bc0ff', '#9be37a'];
    for (let i = 0; i < 9; i++) { const ix = -56 + (i % 3) * 56, iy = -84 + Math.floor(i / 3) * 62; cbShape(cbP.rr(ix - 20, iy - 20, 40, 40, 10), cols[i % 6], { flat: true, shade: 0, lw: 3 }); }
  }
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.moveTo(-92, 60); ctx.lineTo(30, -128); ctx.lineTo(70, -128); ctx.lineTo(-92, 120); ctx.fill();
  ctx.restore();
}
function cbPhone(x, y, s = 1, o = {}) {   // a phone; o.screen(fn) draws inside the screen (local coords, 120x220 centred)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.rr(-70, -130, 140, 260, 22), o.case || '#2f3540', { bb: [-130, 130], shade: 6 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-58, -116, 116, 232, 12); ctx.clip();
  ctx.fillStyle = o.bg || '#9fe3ff'; ctx.fillRect(-60, -120, 120, 240); if (o.screen) o.screen(); ctx.restore();
  ctx.restore();
}
function cbSpinner(x, y, s = 1, ang = 0, c = '#ff5f8f') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(ang);
  const lobes = [0, 1, 2].map((i) => { const a = i / 3 * TAU - Math.PI / 2; return [Math.cos(a) * 52, Math.sin(a) * 52]; });
  cbShape(cbP.multi(cbP.ell(0, 0, 34, 34), ...lobes.map(([lx, ly]) => cbP.ell(lx, ly, 32, 32))), c, { bb: [-90, 90], shade: 6, outer: true });
  for (const [lx, ly] of lobes) cbShape(cbP.ell(lx, ly, 15, 15), '#d9dde3', { flat: true, shade: 0, lw: 3.5 });
  cbShape(cbP.ell(0, 0, 18, 18), '#d9dde3', { flat: true, shade: 0, lw: 3.5 });
  ctx.restore();
  if (Math.abs(ang) > 0.1) { ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, 92 * s, ang, ang + 1.5); ctx.stroke(); ctx.restore(); }
}
function cbSignBoard(x, y, s, text, o = {}) {   // the little first-day chalkboard sign
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.rr(-120, -78, 240, 156, 14), '#a2714b', { bb: [-78, 78], shade: 6 });
  cbShape(cbP.rr(-104, -62, 208, 124, 8), '#2f5d4a', { flat: true, shade: 0, lw: 4 });
  const sz = text.length > 6 ? 40 : 52;
  cbText(text.slice(0, o.chars ?? 99), 0, sz * 0.36, sz, { color: '#f4f1e6', weight: 800 });
  ctx.restore();
}
function cbLaptop(x, y, s = 1, o = {}) {   // open laptop seen from the front-ish; o.screen(fn) inside (local, 300x190)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-170, -220, 340, 220, 16), '#cfd5dd', { bb: [-220, 0], shade: 6 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-152, -204, 304, 188, 8); ctx.clip(); ctx.fillStyle = '#1e2a38'; ctx.fillRect(-160, -210, 320, 200); if (o.screen) { ctx.translate(0, -110); o.screen(); } ctx.restore();
  cbShape(cbP.poly([[-200, 0], [200, 0], [230, 30], [-230, 30]]), '#b9c0c9', { bb: [0, 30], shade: 3 });
  ctx.restore();
}
function cbMute(x, y, s = 1) {   // a red "muted mic" icon
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.ell(0, 0, 50, 50), '#e0403a', { bb: [-50, 50], shade: 5 });
  cbShape(cbP.rr(-12, -30, 24, 40, 12), '#ffffff', { flat: true, shade: 0, line: false });
  ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 2, 20, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(0, 32); ctx.stroke();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-28, -28); ctx.lineTo(28, 28); ctx.stroke(); ctx.restore();
  ctx.restore();
}
function cbMask(head, r, c = '#bfe3ff') {   // a face mask over the lower face of a head returned by personAt
  const [hx, hy] = head;
  for (const sx of [-1, 1]) cbLine([[hx + sx * r * 0.55, hy + r * 0.25], [hx + sx * r * 0.95, hy + r * 0.05]], { w: 4, c: '#ffffff' });
  cbShape(cbP.rr(hx - r * 0.6, hy + r * 0.22, r * 1.2, r * 0.6, r * 0.2), c, { bb: [hy + r * 0.22, hy + r * 0.82], shade: 4, lw: 4 });
  for (let i = 1; i < 3; i++) cbLine([[hx - r * 0.5, hy + r * (0.22 + i * 0.18)], [hx + r * 0.5, hy + r * (0.22 + i * 0.18)]], { w: 3, c: cbTone(c, -0.2) });
}
function cbSweat(head, r, lt) { for (let i = 0; i < 2; i++) { const u = mod(lt * 1.6 + i * 0.5, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; const x = head[0] + r * (0.9 + i * 0.15), y = head[1] - r * 0.5 + u * 60; ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.quadraticCurveTo(x + 14, y + 6, x, y + 10); ctx.quadraticCurveTo(x - 14, y + 6, x, y - 18); ctx.fill(); ctx.stroke(); ctx.restore(); } }
function cbExcl(x, y, s, lt, t0 = 0) { const k = inK(lt, t0, 0.2); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s); ctx.rotate(Math.sin(lt * 20) * 0.08); cbText('!', 0, 50, 150, { color: CB.red, stroke: 14 }); ctx.restore(); }
function cbNotes(x, y, lt, n = 5, c = CB.purple) { for (let i = 0; i < n; i++) { const u = mod(lt * 0.8 + i / n, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbText(i % 2 ? '♪' : '♫', x + Math.sin(u * 6 + i) * 80 + (i - n / 2) * 40, y - u * 300, 70, { color: [c, CB.coral, '#5bc0ff'][i % 3], stroke: 8 }); ctx.restore(); } }
function cbHearts(x, y, lt, n = 6) { for (let i = 0; i < n; i++) { const u = mod(lt * 0.7 + i / n, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbHeart(x + Math.sin(u * 5 + i * 2) * 120 + (i - n / 2) * 30, y - u * 380, 22 + 10 * Math.sin(i), '#ff5577'); ctx.restore(); } }
function cbSpot(x, y, a = 1) {   // a stage spotlight cone on a dark set
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(0, 0, 0, y + 200);
  g.addColorStop(0, `rgba(255,245,200,${0.05 * a})`); g.addColorStop(1, `rgba(255,245,200,${0.35 * a})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 60, -200); ctx.lineTo(x + 60, -200); ctx.lineTo(x + 330, y + 60); ctx.lineTo(x - 330, y + 60); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(x, y + 40); ctx.scale(1, 0.18); cbGlow(0, 0, 340, '#fff4c2', 0.7 * a); ctx.restore();
}
function cbPicket(x, y, s, text, c = '#ffffff', tc = CB.line, rot = 0) {   // a sign on a stick, bottom of the stick at (x, y)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-9, -330, 18, 330, 6), '#a2714b', { bb: [-330, 0], shade: 3 });
  const w = Math.max(240, cbTextW(text, 50) + 60);
  cbShape(cbP.rr(-w / 2, -460, w, 150, 16), c, { bb: [-460, -310], shade: 7 });
  cbText(text, 0, -366, 50, { color: tc });
  ctx.restore();
}
function cbChalk(x, y, w, h, lines, o = {}) {   // a chalkboard with chalk text (o.chars reveals letter by letter)
  cbShape(cbP.rr(x - 20, y - 20, w + 40, h + 40, 18), '#8a6143', { bb: [y - 20, y + h + 20], shade: 10 });
  cbShape(cbP.rr(x, y, w, h, 10), '#2f5d4a', { bb: [y, y + h], shade: 0 });
  let left = o.chars ?? 999; const n = lines.length;
  lines.forEach((L, i) => { const s = L.slice(0, Math.max(0, left)); left -= L.length; cbText(s, x + w / 2, y + h * (i + 0.62) / n + (n === 1 ? 0 : -10), o.size || 96, { color: '#f4f1e6', weight: 800 }); });
}
function cbTable(y, x0 = 60, x1 = 1020, c = '#d79b5f', cloth) {
  cbShape(cbP.rr(x0, y, x1 - x0, 46, 12), c, { bb: [y, y + 46], shade: 6 });
  if (cloth) { cbShape(cbP.poly([[x0 - 10, y - 4], [x1 + 10, y - 4], [x1 + 30, y + 150], [x0 - 30, y + 150]]), cloth, { bb: [y, y + 150], shade: 6 }); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.5)'; for (let xx = x0; xx < x1; xx += 60) for (let yy = y + 20; yy < y + 140; yy += 60) ctx.fillRect(xx + ((yy / 60) % 2) * 30, yy, 30, 30); ctx.restore(); }
  else for (const lx of [x0 + 40, x1 - 60]) cbShape(cbP.rr(lx, y + 46, 22, 400, 6), cbTone(c, -0.25), { flat: true, shade: 0, lw: 4 });
}
function cbPlate(x, y, s = 1, food = 'rice') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.ell(0, 0, 90, 30), '#ffffff', { bb: [-30, 30], shade: 4 });
  if (food === 'rice') { cbShape(cbP.ell(-25, -10, 40, 18), '#fffaf0', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(28, -8, 36, 16), '#5a2f1c', { flat: true, shade: 0, lw: 3 }); }
  else if (food === 'chicken') { cbShape(cbP.ell(0, -22, 60, 34), '#d9822b', { bb: [-56, 10], shade: 6 }); }
  else if (food === 'farofa') { cbShape(cbP.ell(0, -14, 60, 22), '#e8c15d', { bb: [-36, 8], shade: 4 }); }
  ctx.restore();
}
function cbPolaroid(x, y, s, rot, draw, o = {}) {   // a photo; draw() renders inside a 300x300 window centred at 0,0
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12; ctx.fillStyle = '#fffdf8'; ctx.fillRect(-180, -180, 360, 430); ctx.restore();
  ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.strokeRect(-180, -180, 360, 430);
  ctx.save(); ctx.beginPath(); ctx.rect(-150, -150, 300, 300); ctx.clip(); ctx.fillStyle = o.bg || '#ffe3cf'; ctx.fillRect(-150, -150, 300, 300); draw(); ctx.restore();
  ctx.lineWidth = 4; ctx.strokeRect(-150, -150, 300, 300);
  if (o.label) cbText(o.label, 0, 210, 38, { color: CB.line, weight: 800 });
  ctx.restore();
}
// a little head for crowds and video tiles
function cbFace(x, y, r, i, o = {}) {
  const K = KIDS[i % KIDS.length], R = RNG('face', i);
  cbHead(x, y, r, { skin: [CB.skin.light, CB.skin.tan, CB.skin.brown, CB.skin.dark][i % 4], hair: K.hair, eyes: o.eyes || ['open', 'happy', 'open', 'closed'][R.i(0, 3)], mouth: o.mouth || ['smile', 'grin', 'flat', 'o'][R.i(0, 3)], key: 'f' + i, blush: 0.3 });
}
function cbHouse(x, y, s = 1, o = {}) {   // a house front, bottom centre (x, y)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-340, -520, 680, 520, 6), o.wall || '#ffe08a', { bb: [-520, 0], shade: 10 });
  cbShape(cbP.poly([[-410, -500], [0, -820], [410, -500]]), o.roof || '#e0503a', { bb: [-820, -500], shade: 10 });
  cbShape(cbP.rr(-80, -330, 160, 330, 8), o.door || '#3f9a5a', { bb: [-330, 0], shade: 8 });
  cbShape(cbP.ell(50, -160, 12, 12), CB.yellow, { flat: true, shade: 0, lw: 3 });
  for (const sx of [-1, 1]) cbWindow(sx * 220 - 75, -420, 150, 140, (wx, wy, ww, wh) => { ctx.fillStyle = '#cfe9ff'; ctx.fillRect(wx, wy, ww, wh); });
  ctx.restore();
}
function setHouse(o = {}) { setOutside({ grey: o.grey }); cbHouse(540, FLOOR + 30, 1.05, o); for (const bx of [80, 1000]) cbShape(cbP.multi(cbP.ell(bx, FLOOR, 110, 80), cbP.ell(bx + 60, FLOOR - 40, 80, 70)), '#4fae5e', { bb: [FLOOR - 120, FLOOR + 80], shade: 10, outer: true }); }
function setKitchen(o = {}) {
  cbRoom('#d6f0e8', '#e7d2b4', FLOOR, { pattern: 'tiles', tileFrom: 520, floorPattern: 'checker' });
  cbWindow(380, 230, 320, 260, (x, y, w, h) => { cbClouds(x, y, w, h, 'kc'); });
  cbShape(cbP.rr(800, 300, 230, 830, 20), '#f4f6f8', { bb: [300, 1130], shade: 10 });   // fridge
  cbLine([[830, 560], [1010, 560]], { w: 5 }); cbShape(cbP.rr(830, 400, 16, 110, 6), '#b9c0c9', { flat: true, shade: 0, lw: 3 });
  for (const [mx, my, c] of [[880, 360, CB.coral], [950, 420, CB.yellow], [900, 650, CB.mint]]) cbShape(cbP.ell(mx, my, 18, 18), c, { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.rr(40, 300, 280, 160, 12), '#ffd8a8', { bb: [300, 460], shade: 8 });   // cupboard
  cbLightWash(540, 300);
}
function setLockers(o = {}) {
  cbRoom('#cdd7ef', '#b8c2d6', FLOOR, { floorPattern: 'boards' });
  for (let i = 0; i < 9; i++) { const x = -20 + i * 124; cbShape(cbP.rr(x, 360, 116, 770, 8), o.c || '#4f7be0', { bb: [360, 1130], shade: 8 }); for (let k = 0; k < 4; k++) cbLine([[x + 28, 410 + k * 18], [x + 88, 410 + k * 18]], { w: 4, c: cbTone(o.c || '#4f7be0', -0.3) }); cbShape(cbP.rr(x + 90, 700, 12, 46, 4), '#dfe6f5', { flat: true, shade: 0, lw: 3 }); }
  cbLightWash(300, 200);
}
function setSchool(boardLines, o = {}) {   // a classroom with a chalkboard (boardLines revealed by o.chars)
  cbRoom(o.wall || '#f6e6c8', '#c9a27a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  cbChalk(150, 300, 780, 400, boardLines, { chars: o.chars, size: o.size });
  cbShape(cbP.ell(960, 240, 50, 50), '#ffffff', { bb: [190, 290], shade: 5 }); cbLine([[960, 240], [960, 208]], { w: 5 }); cbLine([[960, 240], [960 + Math.cos(TT * 2) * 24, 240 + Math.sin(TT * 2) * 24]], { w: 5 });   // clock (ticking)
  cbLightWash(150, 300);
}
function setDark(c1 = '#2a2140', c2 = '#3d2f5c') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.fillStyle = cbTone(c2, -0.2); ctx.fillRect(-300, FLOOR, W + 600, H); }
function setSplit(cL, cR) { ctx.fillStyle = cL; ctx.fillRect(-300, -300, 840, H + 600); ctx.fillStyle = cR; ctx.fillRect(540, -300, 840, H + 600); cbLine([[540, -300], [540, H + 300]], { w: 8, c: '#ffffff' }); }
// the video-call grid (cols x rows tiles), the hero in tile `me`
function cbCallGrid(x, y, w, h, cols, rows, o = {}) {
  const tw = w / cols, th = h / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, tx = x + c * tw, ty = y + r * th, me = i === o.me, off = !me && (i * 7) % 5 === 3;
    ctx.save(); ctx.beginPath(); ctx.roundRect(tx + 6, ty + 6, tw - 12, th - 12, 12); ctx.clip();
    ctx.fillStyle = off ? '#2a3442' : ['#cfe9ff', '#ffe3cf', '#e5dbff', '#d8f5d0', '#ffd9e3'][i % 5]; ctx.fillRect(tx, ty, tw, th);
    if (off) cbText(String.fromCharCode(65 + (i * 5) % 26), tx + tw / 2, ty + th / 2 + th * 0.12, th * 0.34, { color: '#9fb0c4' });
    else if (me) { cbHead(tx + tw / 2, ty + th * 0.62, th * 0.32, { skin: HERO_SKIN, hair: { style: 'puffs', color: HERO_HAIR }, eyes: o.meEyes || 'happy', mouth: o.meMouth || 'grin', key: 'me', blush: 0.4 }); }
    else cbFace(tx + tw / 2, ty + th * 0.62, th * 0.32, i);
    ctx.restore();
    ctx.save(); ctx.lineWidth = me ? 8 : 4; ctx.strokeStyle = me ? CB.yellow : CB.line; ctx.beginPath(); ctx.roundRect(tx + 6, ty + 6, tw - 12, th - 12, 12); ctx.stroke(); ctx.restore();
    if (o.mute && (o.mute === 'all' || (i * 3) % 4 !== 1)) cbMute(tx + tw - 30, ty + th - 30, Math.min(tw, th) / 260);
  }
}
const YEAR_COL = '#7b5cff';
// a calendar page with a month on top and any big text (a year) fitted under it; o.cross draws a red X over it
function cbCal(x, y, s, month, big, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? 0);
  cbShape(cbP.rr(-170, -200, 340, 400, 22), '#fffaf0', { bb: [-200, 200], shade: 12 });
  cbShape(cbP.rr(-170, -200, 340, 110, [22, 22, 0, 0]), o.head || CB.red, { bb: [-200, -90], shade: 0 });
  for (const sx of [-1, 1]) cbShape(cbP.rr(sx * 90 - 10, -224, 20, 50, 10), '#b9c7d6', { flat: true, shade: 0, lw: 4 });
  cbText(month, 0, -128, Math.min(46, 46 * 290 / cbTextW(month, 46)), { color: '#fff' });
  const sz = Math.min(210, 210 * 290 / cbTextW(String(big), 210));
  cbText(String(big), 0, 50 + sz * 0.36, sz, { color: CB.line });
  if (o.cross) { ctx.save(); ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.strokeStyle = CB.red; const k = clamp(o.cross); ctx.beginPath(); ctx.moveTo(-130, -60); ctx.lineTo(-130 + 260 * k, -60 + 230 * k); ctx.moveTo(130, -60); ctx.lineTo(130 - 260 * k, -60 + 230 * k); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
