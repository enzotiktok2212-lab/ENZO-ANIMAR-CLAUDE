// =====================================================================
//  "Geboren im Februar" — its OWN cast and sets (nothing reused from Januar's look):
//  the heroine Lotta (ginger ponytail, freckles, teal = carnival), Mama Anke, the midwife Ute with a red clown
//  nose, Papa Kai straight from the parade as a pirate, the class in costumes (lion, princess, astronaut,
//  cowboy, ladybug), Jonas who gets the mustard Berliner, Mats (born in November), the clique at 18
//  (Aylin, Ben, Romy), the Roman, the colleague Dana. Sets: the delivery room on carnival night, the parade
//  window, the confetti corridor, the hospital entrance, the decorated school, the costume classroom,
//  the bakery, the sledging hill, the exam room, the teen room, the café, the desk with the wall calendar,
//  the flight over the sea, the calendar wall, the Roman forum and hall, the lecture screen, the lottery
//  stage, the office lobby, the flat with the laptop, the wall planner, the gold room, the carnival street at night.
// =====================================================================
const FEB = '#14a89a', FEB2 = '#0d7a70', MAG = '#e8407a', GOLDF = '#ffc928';
const LOTTA_AGE = { 0: 'small', 6: 'small', 11: 'kid', 18: 'teen', 24: 'adult' };
const MASK_PATCH = (px, py) => { cbShape(cbP.ell(px, py, 21, 21), '#fff4e0', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.smooth([[px - 15, py - 2], [px - 7, py - 8], [px, py - 3], [px + 7, py - 8], [px + 15, py - 2], [px + 9, py + 7], [px, py + 3], [px - 9, py + 7]]), MAG, { flat: true, shade: 0, lw: 2 }); };
const LOTTA = (age, o = {}) => ({ age: LOTTA_AGE[age] || 'kid', skin: CB.skin.light, hair: { style: age >= 18 ? 'long' : 'ponytail', color: '#d9682a', tie: MAG }, freckles: true, lashes: true, iris: '#3f8a5a', focus: 'lotta',
  top: age >= 24 ? { type: 'jacket', color: '#26304a', inner: '#ffffff' } : age >= 18 ? { type: 'jacket', color: FEB, inner: '#fff3e0' } : { type: 'hoodie', color: FEB, patch: MASK_PATCH },
  pants: age >= 18 ? '#2b3446' : '#5a4a8a', shoes: age >= 18 ? '#f4f1ec' : MAG, earrings: age >= 24 ? GOLDF : undefined, key: 'lotta' + age, ...o });
const lottaAt = (x, y, s, P) => personAt(x, y, s, P);
const ANKE = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'wavy', color: '#4a2a1a' }, lashes: true, iris: '#5a3a20', earrings: '#ffffff', top: { type: 'gown', color: '#ffd0e0' }, key: 'anke', focus: 'anke', ...o });
const UTE = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'grey-bun', color: '#d4d4dc' }, glasses: '#5a3aa8', iris: '#4a6a8a', top: { type: 'shirt', color: '#8e6ad8' }, pants: '#8e6ad8', shoes: '#ffffff', key: 'ute', focus: 'ute', ...o });
const STRIPES = (x, y) => { for (let i = 0; i < 4; i++) cbShape(cbP.rr(x - 62, y - 50 + i * 30, 124, 13, 4), '#d8322c', { flat: true, shade: 0, line: false }); };
const KAI = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'short', color: '#3a2a20' }, beard: '#3a2a20', iris: '#3a5a8a', top: { type: 'tee', color: '#ffffff', print: STRIPES }, pants: '#2a2a3a', shoes: '#3a2a20', key: 'kai', focus: 'kai', ...o });
const KIDC = (i, o = {}) => ({ age: 'small', pants: '#3a4060', ...[
  { skin: CB.skin.light, hair: { style: 'afro', color: '#e89a2a' }, top: { type: 'tee', color: '#f0b040' }, costume: 'lion' },
  { skin: CB.skin.brown, hair: { style: 'long', color: '#2a1a14' }, lashes: true, top: { type: 'dress', color: '#ff8fc8' }, costume: 'crown' },
  { skin: CB.skin.tan, hair: { style: 'buzz', color: '#2a1a14' }, top: { type: 'jacket', color: '#e8eef6', inner: '#5bc0ff' }, costume: 'astro' },
  { skin: CB.skin.light, hair: { style: 'messy', color: '#8a5a30' }, freckles: true, top: { type: 'shirt', color: '#c8783a' }, costume: 'cowboy' },
  { skin: CB.skin.dark, hair: { style: 'bob', color: '#1d1412' }, lashes: true, top: { type: 'tee', color: '#e0403a', print: (x, y) => { for (const [dx, dy] of [[-30, -20], [25, -10], [-10, 25], [35, 30]]) cbShape(cbP.ell(x + dx, y + dy, 11, 11), '#1d1412', { flat: true, shade: 0, line: false }); } }, costume: 'ladybug' },
][i % 5], key: 'kc' + i, ...o });
const JONAS = (o = {}) => ({ age: 'small', skin: CB.skin.dark, hair: { style: 'buzz', color: '#1d1412' }, glasses: '#3a3f4a', iris: '#3a2a1a', top: { type: 'tee', color: '#3f6fd8', print: (x, y) => cbStar(x, y, 26, GOLDF) }, pants: '#d8322c', shoes: '#ffffff', key: 'jonas', focus: 'jonas', costume: 'cape', ...o });
const MATS = (o = {}) => ({ age: 'kid', skin: CB.skin.tan, hair: { style: 'messy', color: '#2a1a14' }, iris: '#4a2a1a', top: { type: 'hoodie', color: '#7f8a98', patch: (px, py) => cbLeafN(px, py) }, pants: '#3a4050', shoes: '#5a6070', key: 'mats', focus: 'mats', ...o });
const CLQ = (i, o = {}) => ({ age: 'teen', pants: '#2f3e55', ...[
  { skin: CB.skin.brown, hair: { style: 'afro', color: '#1d1412' }, lashes: true, earrings: GOLDF, top: { type: 'tee', color: '#ffd23f' } },
  { skin: CB.skin.light, hair: { style: 'short', color: '#e0b060' }, top: { type: 'hoodie', color: '#5bc0ff' } },
  { skin: CB.skin.tan, hair: { style: 'bob', color: '#5a2a1a' }, lashes: true, top: { type: 'jacket', color: '#ff7a59', inner: '#ffffff' } },
][i % 3], key: 'clq' + i, ...o });
const ROMAN = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'bald', color: '#6a4a30' }, beard: '#8a8a8a', iris: '#4a3a2a', top: { type: 'gown', color: '#f6f0e2' }, key: 'roman', focus: 'roman', laurel: true, ...o });
const DANA = (o = {}) => ({ age: 'adult', skin: CB.skin.dark, hair: { style: 'bun', color: '#1d1412' }, lashes: true, earrings: '#ffffff', iris: '#3a2a1a', top: { type: 'shirt', color: '#4a6aa8' }, pants: '#2a3040', key: 'dana', focus: 'dana', ...o });
const febBaby = (x, y, s, o = {}) => cbBaby(x, y, s, { blanket: o.blanket || '#c8f0ea', skin: CB.skin.light, eyes: o.eyes || 'happy', mouth: o.mouth || 'grin', bow: o.bow });

// costumes / headwear drawn over a person (b = personAt result, r = head radius on screen)
function costumeOn(b, P, lt = 0) {
  const [hx, hy] = b.head, r = b.r, c = P.costume;
  if (!c) return;
  if (c === 'crown') cbCrown([hx, hy], r);
  else if (c === 'lion') { ctx.save(); ctx.globalAlpha = 0.9; for (const sx of [-1, 1]) { cbShape(cbP.ell(hx + sx * r * 0.42, hy + r * 0.48, r * 0.1, r * 0.06), '#1d1412', { flat: true, shade: 0, line: false }); for (let k = 0; k < 3; k++) cbLine([[hx + sx * r * 0.3, hy + r * (0.42 + k * 0.08)], [hx + sx * r * 0.75, hy + r * (0.36 + k * 0.12)]], { w: 3, c: '#3a2a1a' }); } ctx.restore(); }
  else if (c === 'cowboy') { cbShape(cbP.ell(hx, hy - r * 0.75, r * 1.45, r * 0.22), '#8a5a2a', { bb: [hy - r, hy - r * 0.5], shade: 5 }); cbShape(cbP.rr(hx - r * 0.65, hy - r * 1.45, r * 1.3, r * 0.75, r * 0.3), '#9a6a34', { bb: [hy - r * 1.45, hy - r * 0.7], shade: 7 }); cbShape(cbP.rr(hx - r * 0.66, hy - r * 0.92, r * 1.32, r * 0.14, 3), '#3a2a1a', { flat: true, shade: 0, lw: 2 }); }
  else if (c === 'astro') { ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#cfefff'; ctx.beginPath(); ctx.arc(hx, hy - r * 0.05, r * 1.32, 0, TAU); ctx.fill(); ctx.restore(); ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(hx, hy - r * 0.05, r * 1.32, 0, TAU); ctx.stroke(); ctx.restore(); cbShape(cbP.ell(hx, hy - r * 1.4, r * 0.1, r * 0.1), '#e0403a', { flat: true, shade: 0, lw: 3 }); }
  else if (c === 'ladybug') for (const sx of [-1, 1]) { cbLine([[hx + sx * r * 0.3, hy - r * 0.85], [hx + sx * r * 0.55, hy - r * 1.45]], { w: 4, c: '#1d1412' }); cbShape(cbP.ell(hx + sx * r * 0.58, hy - r * 1.5, r * 0.11, r * 0.11), '#1d1412', { flat: true, shade: 0, line: false }); }
  else if (c === 'pirate') cbPirate(hx, hy, r, P.lean || 0);
}
function cbLeafN(px, py) { cbShape(cbP.ell(px, py, 20, 20), '#fff4e0', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.smooth([[px, py - 12], [px + 11, py], [px, py + 12], [px - 11, py]]), '#c8783a', { flat: true, shade: 0, lw: 2 }); }
function cbPirate(hx, hy, r, lean = 0) {   // tricorn hat + eye patch
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(lean);
  cbShape(cbP.smooth([[-r * 1.3, -r * 0.62], [-r * 0.7, -r * 1.05], [0, -r * 1.65], [r * 0.7, -r * 1.05], [r * 1.3, -r * 0.62], [0, -r * 0.82]]), '#1f1a24', { bb: [-r * 1.65, -r * 0.6], shade: 8 });
  cbShape(cbP.rr(-r * 1.05, -r * 0.9, r * 2.1, r * 0.16, 6), GOLDF, { flat: true, shade: 0, lw: 2 });
  cbShape(cbP.ell(0, -r * 1.18, r * 0.2, r * 0.17), '#ffffff', { flat: true, shade: 0, lw: 2 }); for (const sx of [-1, 1]) cbShape(cbP.ell(sx * r * 0.08, -r * 1.2, r * 0.05, r * 0.05), '#1f1a24', { flat: true, shade: 0, line: false });
  cbLine([[-r * 0.95, -r * 0.25], [r * 0.9, -r * 0.55]], { w: 4, c: '#1f1a24' });
  cbShape(cbP.ell(r * 0.36, r * 0.08, r * 0.2, r * 0.17), '#1f1a24', { flat: true, shade: 0, lw: 3 });
  ctx.restore();
}
function cbClownNose(x, y, r, lt = 0, pop = 1) { if (pop <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop); cbShape(cbP.ell(0, 0, r, r), '#e8202c', { bb: [-r, r], shade: 8, lw: 4 }); gloss25(-r * 0.35, -r * 0.35, r * 0.4, r * 0.25, 0.8); ctx.restore(); }
function cbLaurel(hx, hy, r) { for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) { const a = Math.PI * (sx < 0 ? 1.05 + i * 0.1 : 1.95 - i * 0.1); cbShape(cbP.ell(hx + Math.cos(a) * r * 1.0, hy - r * 0.15 + Math.sin(a) * r * 0.9, r * 0.18, r * 0.09, a + Math.PI / 2), '#6aa84a', { flat: true, shade: 0, lw: 2 }); } }
// Berliner (jam doughnut), powdered; senf: bitten open, yellow inside
function cbBerliner(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  cbShape(cbP.ell(0, 0, 70, 56), '#d8913c', { bb: [-56, 56], shade: 10, lw: 5 });
  cbShape(cbP.ell(0, 4, 74, 12), '#f3e2b8', { flat: true, shade: 0, lw: 0, line: false });
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; const R = RNG('pd' + (o.seed || 0)); for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(R.r(-55, 55), R.r(-50, -6), R.r(2, 5), 0, TAU); ctx.fill(); }
  if (o.bite) { cbShape(cbP.smooth([[40, -40], [70, -10], [72, 20], [46, 40], [30, 20], [36, 0], [26, -20]]), o.senf ? '#f2c40c' : '#c8202c', { flat: true, shade: 0, lw: 4 }); }
  ctx.restore();
}
function cbBerlinerTray(x, y, s, n, lt, price = '') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-330, -30, 660, 60, 16), '#c9ced6', { bb: [-30, 30], shade: 6 });
  for (let i = 0; i < n; i++) { const c = i % 6, rr = Math.floor(i / 6); cbBerliner(-260 + c * 104, -60 - rr * 56 + Math.sin(lt * 9 + i) * 2, 0.62, { seed: i }); }
  if (price) { ctx.save(); ctx.translate(250, -300); ctx.rotate(0.12); cbShape(cbP.rr(-110, -60, 220, 120, 20), GOLDF, { bb: [-60, 60], shade: 6, lw: 6 }); cbText(price, 0, 26, 74, { color: CB.line, stroke: 0 }); ctx.restore(); }
  ctx.restore();
}
function cbSenfBurst(x, y, k, lt) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const R = RNG('senf'); for (let i = 0; i < 14; i++) { const a = R.r(0, TAU), d = (60 + R.r(40, 220)) * EZ.o3(k); cbShape(cbP.ell(Math.cos(a) * d, Math.sin(a) * d + 80 * k * k, R.r(12, 26) * (1 - 0.4 * k), R.r(12, 26) * (1 - 0.4 * k)), '#f2c40c', { flat: true, shade: 0, lw: 3 }); } ctx.restore(); }
function cbSled(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbLine([[-200, 0], [170, 0], [215, -40]], { w: 12, c: '#b8312c', curve: true });
  for (const lx of [-140, -20, 100]) cbLine([[lx, 0], [lx, -55]], { w: 12, c: '#8a5a2a' });
  cbShape(cbP.rr(-190, -82, 330, 34, 10), '#c8823a', { bb: [-82, -48], shade: 6 });
  for (let i = 0; i < 5; i++) cbLine([[-170 + i * 64, -80], [-170 + i * 64, -50]], { w: 3, c: '#8a5a2a' });
  ctx.restore();
}
function cbPaper(x, y, s, rot, t = 'HAUSAUFGABEN') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-90, -120, 180, 240, 8), '#fffdf6', { bb: [-120, 120], shade: 5 }); cbText(t, 0, -80, 20, { color: '#e0403a', stroke: 0 }); for (let k = 0; k < 5; k++) cbShape(cbP.rr(-66, -40 + k * 30, 132 - (k % 2) * 30, 9, 4), '#cfd6e2', { flat: true, shade: 0, line: false }); ctx.restore(); }
function cbMathTest(x, y, s, lt, rot = 0.03) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-200, -250, 400, 500, 16), '#fffdf6', { bb: [-250, 250], shade: 10 });
  cbText('MATHEARBEIT', 0, -186, 44, { color: CB.line, stroke: 0 });
  ['7 × 8 = ?', '144 : 12 =', '3/4 + 1/8 =', '25 % von 60'].forEach((t, i) => cbText(t, -10, -100 + i * 74, 36, { color: '#3a4a6a', stroke: 0, weight: 700 }));
  ctx.restore();
}
function cbWallClock(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.ell(0, 0, 90, 90), '#ffffff', { bb: [-90, 90], shade: 8, lw: 7 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; cbLine([[Math.cos(a) * 70, Math.sin(a) * 70], [Math.cos(a) * 80, Math.sin(a) * 80]], { w: 4 }); } const a1 = lt * 6, a2 = lt * 0.5; cbLine([[0, 0], [Math.sin(a1) * 64, -Math.cos(a1) * 64]], { w: 5, c: '#e0403a' }); cbLine([[0, 0], [Math.sin(a2) * 44, -Math.cos(a2) * 44]], { w: 8 }); ctx.restore(); }
function cbChatPhone(x, y, s, lt, k) {   // the clique's group chat: MALLORCA?
  cbPhone(x, y, s, { case: '#1f2430', bg: '#eaf6f0', screen: () => {
    ctx.fillStyle = FEB; ctx.fillRect(-60, -120, 120, 40); cbText('CLIQUE', 0, -93, 18, { color: '#fff', stroke: 0 });
    const M = [['MALLORCA?', -1, '#ffffff'], ['JAAA!!', 1, '#c8f7c5'], ['WANN?', -1, '#ffffff'], ['FERIEN!', 1, '#c8f7c5']];
    M.forEach(([t, side, c], i) => { const kk = EZ.back(clamp(k * 4 - i)); if (kk <= 0) return; ctx.save(); ctx.translate(side * 18, -50 + i * 44); ctx.scale(kk, kk); cbShape(cbP.rr(-40, -16, 80, 32, 12), c, { flat: true, shade: 0, lw: 2 }); cbText(t, 0, 6, 13, { color: CB.line, stroke: 0 }); ctx.restore(); });
  } });
}
function cbPriceShatter(x, y, s, txt, k, crack) {   // a red price plate; crack 0..1 splits it in two halves flying apart
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  const d = EZ.o3(clamp(crack)) * 160, r = EZ.o3(clamp(crack)) * 0.5;
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * d, d * 0.6); ctx.rotate(sx * r); ctx.beginPath(); if (sx < 0) { ctx.moveTo(-400, -200); ctx.lineTo(10, -200); ctx.lineTo(-30, -40); ctx.lineTo(20, 60); ctx.lineTo(-10, 200); ctx.lineTo(-400, 200); } else { ctx.moveTo(400, -200); ctx.lineTo(10, -200); ctx.lineTo(-30, -40); ctx.lineTo(20, 60); ctx.lineTo(-10, 200); ctx.lineTo(400, 200); } ctx.closePath(); ctx.clip();
    cbShape(cbP.rr(-300, -130, 600, 260, 40), '#e0403a', { bb: [-130, 130], shade: 8, lw: 8 }); cbText(txt, 0, 46, 150, { color: '#ffffff', stroke: 14 }); ctx.restore(); }
  ctx.restore();
}
function cbFebCal(x, y, s, o = {}) {   // a February month sheet, 4 rows of 7, birthday + the week after circled
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  cbShape(cbP.rr(-330, -330, 660, 640, 24), '#fffaf0', { bb: [-330, 310], shade: 10 });
  cbShape(cbP.rr(-330, -330, 660, 110, [24, 24, 0, 0]), FEB, { flat: true, shade: 0, lw: 6 }); cbText('FEBRUAR', 0, -255, 60, { color: '#fff', stroke: 0 });
  for (let d = 1; d <= 28; d++) { const c = (d - 1) % 7, r = Math.floor((d - 1) / 7), cx = -270 + c * 90, cy = -150 + r * 110;
    const hi = o.ferien && d >= o.ferien[0] && d <= o.ferien[1];
    if (hi) cbShape(cbP.rr(cx - 40, cy - 46, 80, 84, 14), cbMix(FEB, '#ffffff', 0.6), { flat: true, shade: 0, line: false });
    cbText(String(d), cx, cy + 14, 40, { color: d === o.bday ? MAG : CB.line, stroke: 0 }); }
  if (o.bday) { const d = o.bday, cx = -270 + ((d - 1) % 7) * 90, cy = -150 + Math.floor((d - 1) / 7) * 110; cbHeart(cx + 30, cy - 36, 22, MAG); }
  if (o.circle) { ctx.save(); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = MAG; const r0 = o.circleRow ?? 2; ctx.beginPath(); ctx.ellipse(0, -150 + r0 * 110 - 4, 340, 66, 0, -1.4, -1.4 + TAU * 1.04 * clamp(o.circle)); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function cbRomanCalDE(x, y, s, k = 1, gap = 1) {
  const M = ['MÄR', 'APR', 'MAI', 'JUN', 'QUINT', 'SEXT', 'SEP', 'OKT', 'NOV', 'DEZ'];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  M.forEach((m, i) => { const kk = EZ.back(clamp(k * 1.5 - i * 0.06)); if (kk <= 0) return; const c = i % 5, r = Math.floor(i / 5);
    ctx.save(); ctx.translate(-340 + c * 170, -110 + r * 150); ctx.scale(kk, kk); ctx.rotate((i % 2 ? 1 : -1) * 0.03);
    cbShape(cbP.rr(-72, -60, 144, 120, 12), '#efe0bc', { bb: [-60, 60], shade: 7 }); cbText(m, 0, 14, m.length > 3 ? 32 : 40, { color: '#7a4a24', stroke: 0 }); ctx.restore(); });
  if (gap > 0) { ctx.save(); ctx.globalAlpha = clamp(gap); ctx.translate(0, 230);
    ctx.setLineDash([16, 12]); ctx.lineWidth = 6; ctx.strokeStyle = '#9fd4ff'; ctx.beginPath(); ctx.roundRect(-330, -60, 660, 120, 20); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 7; i++) cbFlake(-280 + i * 94, Math.sin(TT * 2 + i) * 10, 14);
    cbText('WINTER: ???', 0, 16, 50, { color: '#5bc0ff', stroke: 8, strokeColor: '#fff' }); ctx.restore(); }
  ctx.restore();
}
function cbDayTile(x, y, s, n, rot = 0, c = '#fffaf0') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-50, -50, 100, 100, 14), c, { bb: [-50, 50], shade: 6, lw: 5 }); cbText(String(n), 0, 18, 50, { color: CB.line, stroke: 0 }); ctx.restore(); }
function cbBirthBars(x, y, s, k = 1, hi = 1) {   // births by month in Germany (Destatis, schematic): February the fewest
  const M = 'JFMAMJJASOND', V = [0.86, 0.74, 0.88, 0.85, 0.89, 0.9, 1.0, 0.99, 0.97, 0.92, 0.86, 0.88];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-460, -440, 920, 560, 26), '#fffaf0', { bb: [-440, 120], shade: 10 });
  cbText('GEBURTEN PRO MONAT', 0, -380, 40, { color: CB.line, stroke: 0 });
  for (let i = 0; i < 12; i++) { const bx = -420 + i * 72, h = 340 * V[i] * EZ.o3(clamp(k * 1.4 - i * 0.04)), on = i === hi;
    cbShape(cbP.rr(bx, 40 - h, 54, h, 10), on ? MAG : '#bfe3de', { bb: [40 - h, 40], shade: on ? 8 : 4, lw: on ? 6 : 3 }); cbText(M[i], bx + 27, 90, 36, { color: on ? MAG : '#8a96a6', stroke: 0 }); }
  ctx.restore();
}
function cbGoldCal29(x, y, s, lt, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 2) * 0.05); ctx.scale(s * k, s * k);
  cbGlow(0, 0, 420, '#ffe27a', 0.6); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + lt * 0.6; cbLine([[Math.cos(a) * 250, Math.sin(a) * 250], [Math.cos(a) * 340, Math.sin(a) * 340]], { w: 10, c: '#ffd23f' }); }
  cbShape(cbP.rr(-170, -200, 340, 400, 24), '#fff6d6', { bb: [-200, 200], shade: 10, lw: 7 }); cbShape(cbP.rr(-170, -200, 340, 100, [24, 24, 0, 0]), GOLDF, { flat: true, shade: 0, lw: 7 });
  cbText('FEBRUAR', 0, -132, 48, { color: CB.line, stroke: 0 }); cbText('29', 0, 120, 200, { color: '#c89a10', stroke: 12 });
  ctx.restore();
}
function cbEuroCoin(x, y, r, spin = 0) {
  const sx = Math.max(0.12, Math.abs(Math.cos(spin)));
  ctx.save(); ctx.translate(x, y); ctx.scale(sx, 1);
  cbShape(cbP.ell(0, 0, r, r), '#d8dde4', { bb: [-r, r], shade: 6, lw: Math.max(3, r * 0.1) });
  cbShape(cbP.ell(0, 0, r * 0.72, r * 0.72), GOLDF, { bb: [-r, r], shade: 6, lw: Math.max(2, r * 0.06) });
  if (sx > 0.4) cbText('€', 0, r * 0.34, r * 0.95, { color: '#8a6a10', stroke: 0 });
  ctx.restore();
}
function cbEuroBill(x, y, s, rot = 0, v = '100') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(rot) * 0.6); ctx.scale(s, s * (0.6 + 0.4 * Math.abs(Math.cos(rot * 0.7))));
  cbShape(cbP.rr(-100, -50, 200, 100, 10), '#9fd6a0', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(-40, 0, 32, 32), '#c8ecc8', { flat: true, shade: 0, lw: 3 }); cbText(v + '€', 44, 14, 36, { color: '#2f7a3a', stroke: 0 });
  ctx.restore();
}
function cbEuroRain(lt, n = 26, seed = 'er') { const R = RNG(seed); for (let i = 0; i < n; i++) { const sp = R.r(420, 780), x = R.r(40, W - 40), y = mod(R.r(0, H + 300) + lt * sp, H + 300) - 150; if (i % 3 === 2) cbEuroBill(x, y, 0.6, lt * 3 + i); else cbEuroCoin(x, y, R.r(26, 40), lt * 7 + i); } }
function cbCoinStack(x, y, s, n, k = 1, gold = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const m = Math.round(n * clamp(k)); for (let i = 0; i < m; i++) { cbShape(cbP.ell(0, -i * 22, 80, 22), gold ? GOLDF : '#d8dde4', { bb: [-i * 22 - 22, -i * 22 + 22], shade: 6, lw: 4 }); } ctx.restore(); }
function cbEnvelope(x, y, s, label, amt, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  cbShape(cbP.rr(-170, -110, 340, 220, 14), o.c || '#fffaf0', { bb: [-110, 110], shade: 8, lw: 6 });
  cbShape(cbP.poly([[-170, -110], [0, 10], [170, -110]]), cbTone(o.c || '#fffaf0', -0.08), { flat: true, shade: 0, lw: 5 });
  if (o.lock) { cbShape(cbP.rr(-40, -10, 80, 70, 12), GOLDF, { bb: [-10, 60], shade: 6, lw: 5 }); ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, -12, 26, Math.PI, 0); ctx.stroke(); ctx.restore(); cbText('?', 0, 46, 44, { color: CB.line, stroke: 0 }); }
  if (label) cbText(label, 0, 60, 34, { color: '#5a6478', stroke: 0 });
  if (amt) { cbShape(cbP.rr(-110, 66, 220, 56, 14), FEB, { flat: true, shade: 0, lw: 4 }); cbText(amt, 0, 106, 40, { color: '#fff', stroke: 0 }); }
  ctx.restore();
}
function cbMonthBlock(x, y, s, name, days, k = 1, c = '#5bc0ff') {   // a block of day cells: its height = the number of days
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const rows = Math.ceil(days / 7), shown = Math.round(days * clamp(k));
  cbShape(cbP.rr(-200, -60 - rows * 64, 400, rows * 64 + 70, 18), '#fffaf0', { bb: [-60 - rows * 64, 10], shade: 8 });
  for (let d = 0; d < shown; d++) { const cx = -168 + (d % 7) * 56, cy = -40 - (rows - 1 - Math.floor(d / 7)) * 64; cbShape(cbP.rr(cx - 22, cy - 22, 44, 44, 8), c, { flat: true, shade: 0, lw: 2 }); }
  cbText(name, 0, 70, 50, { color: CB.line, stroke: 0 }); cbText(days + ' TAGE', 0, 124, 40, { color: c === MAG ? MAG : '#5a6478', stroke: 0 });
  ctx.restore();
}
function cbLaptop2(x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-260, -330, 520, 330, 18), '#2f3540', { bb: [-330, 0], shade: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(-236, -308, 472, 286); ctx.clip(); ctx.fillStyle = '#f2f7fb'; ctx.fillRect(-236, -308, 472, 286); fn(); ctx.restore(); cbShape(cbP.poly([[-300, 0], [300, 0], [330, 30], [-330, 30]]), '#c9ced6', { bb: [0, 30], shade: 4 }); ctx.restore(); }
function cbConfettiCannon(x, y, s, k, rot = -0.5) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-40, -160, 80, 200, 14), MAG, { bb: [-160, 40], shade: 8 }); for (let i = 0; i < 4; i++) cbLine([[-40, -120 + i * 44], [40, -140 + i * 44]], { w: 6, c: GOLDF }); cbShape(cbP.ell(0, -160, 46, 14), '#7a1a3a', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  if (k > 0 && k < 1) { const R = RNG('cann'); for (let i = 0; i < 60; i++) { const a = rot - Math.PI / 2 + R.r(-0.6, 0.6), d = R.r(200, 1100) * EZ.o3(k); ctx.save(); ctx.translate(x + Math.cos(a) * d, y + Math.sin(a) * d + 600 * k * k); ctx.rotate(i + k * 9); ctx.globalAlpha = 1 - k * 0.6; ctx.fillStyle = [MAG, GOLDF, FEB, '#5bc0ff', '#ffffff'][i % 5]; ctx.fillRect(-12, -7, 24, 14); ctx.restore(); } } }
function cbStreamers(lt, y = 120, n = 5, seed = 's') { const R = RNG('st' + seed); for (let i = 0; i < n; i++) { const x0 = R.r(-150, W), c = [MAG, GOLDF, FEB, '#5bc0ff', '#ff9f43'][i % 5]; const P = []; for (let k = 0; k <= 14; k++) P.push([x0 + k * 28, y + Math.sin(k * 0.9 + i + lt * 1.6) * 34 + k * 16]); cbLine(P, { w: 9, c, curve: true }); } }
function cbFloorConfetti(y0, seed = 'fc', n = 90) { const R = RNG('flc' + seed); for (let i = 0; i < n; i++) { const x = R.r(-100, W + 100), y = y0 + R.r(0, H - y0); ctx.save(); ctx.translate(x, y); ctx.rotate(R.r(0, TAU)); ctx.fillStyle = [MAG, GOLDF, FEB, '#5bc0ff', '#ffffff'][i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } }
function cbLantern(x, y, r, c, lt, i = 0) { cbLine([[x, y - r * 1.6], [x, y - r]], { w: 3, c: '#3a2a1a' }); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 2 + i) * 0.08); cbGlow(0, 0, r * 2.6, c, 0.55); cbShape(cbP.ell(0, 0, r, r * 1.15), c, { bb: [-r, r], shade: 8 }); for (let k = -1; k <= 1; k++) cbLine([[k * r * 0.5, -r * 1.05], [k * r * 0.5, r * 1.05]], { w: 2, c: cbTone(c, -0.3) }); ctx.restore(); }

// ---------------------------------------------------------------- sets (each used once)
const fillG = (c1, c2, y0 = 0, y1 = FLOOR) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, y1 + 400); };
const floorG = (c1, c2, y0 = FLOOR) => { const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-400, y0, W + 800, H - y0 + 400); };
function paradeView(x, y, w, h, lt, night) {   // the carnival parade seen through a window: houses, a float, streamers, flags
  ctx.fillStyle = night ? '#1c1f4a' : '#8fd3ff'; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 5; i++) { const hx = x + i * w / 4.2 - 20, hh = h * (0.45 + (i % 2) * 0.15); cbShape(cbP.rr(hx, y + h - hh, w / 4.6, hh, 4), ['#f2c6a0', '#c8e0d0', '#f0d8f0', '#ffe0a8', '#d0d8f0'][i], { flat: true, shade: 0, lw: 3 }); for (let r = 0; r < 3; r++) { ctx.fillStyle = night ? '#ffe08a' : '#9fc8e8'; ctx.fillRect(hx + 14, y + h - hh + 20 + r * 50, 24, 30); } }
  for (let i = 0; i < 9; i++) { const fx = x + mod(i * 70 + lt * 40, w + 60) - 30; cbShape(cbP.poly([[fx, y + h * 0.3], [fx + 30, y + h * 0.3], [fx + 15, y + h * 0.3 + 30]]), [MAG, GOLDF, FEB][i % 3], { flat: true, shade: 0, lw: 2 }); }
  const fx = x + mod(lt * 90, w + 300) - 150; cbShape(cbP.rr(fx - 100, y + h - 110, 200, 80, 16), MAG, { bb: [y + h - 110, y + h - 30], shade: 6 }); cbShape(cbP.ell(fx, y + h - 140, 60, 50), GOLDF, { bb: [y + h - 190, y + h - 90], shade: 6 });
  if (night) for (let i = 0; i < 4; i++) { const u = mod(lt * 0.7 + i * 0.25, 1), bx = x + w * (0.2 + i * 0.2), by = y + h * 0.35 - u * 40; ctx.save(); ctx.globalAlpha = 1 - u; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; cbLine([[bx, by], [bx + Math.cos(a) * 60 * u, by + Math.sin(a) * 60 * u]], { w: 4, c: [MAG, GOLDF, '#5bc0ff', '#ffffff'][i] }); } ctx.restore(); }
}
function setDelivery(lt) {   // the delivery room on carnival night: lilac walls, a monitor, the window onto fireworks
  L25(0.25, () => { fillG('#3a2f6a', '#5a4a8a'); cbWindow(600, 150, 380, 480, (x, y, w, h) => paradeView(x, y, w, h, lt, true), { cross: true, frame: '#e8e2f6' }); cbStreamers(lt, 90, 4, 'dl'); }, 3, 'dlv');
  floorG('#6a5a9a', '#4a3e78'); cbGlow(260, 600, 520, '#ffcf8a', 0.4); vignette25(0.3);
}
function setParadeRoom(lt) {   // day: a bright room, the parade passing below the big window
  L25(0.25, () => { fillG('#fff1e2', '#ffe2cc'); cbWindow(120, 160, 840, 560, (x, y, w, h) => paradeView(x, y, w, h, lt, false), { cross: false, frame: '#ffffff' }); }, 3, 'prd');
  floorG('#e8c8a8', '#d8b088'); cbStreamers(lt, 40, 5, 'pr'); cbConfetti('pr', 26);
}
function setConfettiCorridor(lt) {
  L25(0.3, () => { fillG('#e6f4f2', '#cfe8e4'); for (let i = 0; i < 4; i++) { const x = 60 + i * 270; cbShape(cbP.rr(x, 300, 170, FLOOR - 300, 8), '#ffffff', { bb: [300, FLOOR], shade: 8 }); cbShape(cbP.rr(x + 30, 340, 110, 90, 6), '#bfe3f0', { flat: true, shade: 0, lw: 3 }); } for (let i = 0; i < 3; i++) { const x = 180 + i * 360; cbShape(cbP.rr(x - 60, 120, 120, 30, 10), '#fffbe8', { flat: true, shade: 0, lw: 3 }); cbGlow(x, 140, 200, '#fff6c2', 0.6); } cbStreamers(lt, 140, 4, 'cc'); }, 3, 'ccor');
  floorG('#d8e8e4', '#b8d0ca'); cbFloorConfetti(FLOOR + 20, 'cc', 120);
}
function setKreissaalDoor(lt) { cbRoom('#e8dcf8', '#a898c8', FLOOR, { pattern: 'stripes', floorPattern: 'checker' }); cbShape(cbP.rr(320, 140, 440, 80, 16), '#8e6ad8', { flat: true, shade: 0, lw: 5 }); cbText('KREISSAAL', 540, 200, 54, { color: '#fff', stroke: 0 }); cbStreamers(lt, 60, 3, 'kd'); }
function setEntrance(lt) {   // the hospital entrance: sliding doors open, the parade street behind, confetti in the air
  L25(0.2, () => { fillG('#9fd0ff', '#dff2ff'); paradeView(-200, 300, W + 400, FLOOR - 300, lt, false); }, 4, 'ent');
  cbShape(cbP.rr(-40, 140, W + 80, 120, 0), '#f4f1ec', { bb: [140, 260], shade: 6 }); cbText('NOTAUFNAHME · EINGANG', 540, 216, 46, { color: '#d8322c', stroke: 0 });
  const o = EZ.o3(clamp(lt / 0.4)); for (const sx of [-1, 1]) { const x0 = sx < 0 ? 40 - o * 340 : 540 + o * 340; ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = '#cfefff'; ctx.fillRect(x0, 260, 500, FLOOR - 260); ctx.restore(); ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = '#9aa4b0'; ctx.strokeRect(x0, 260, 500, FLOOR - 260); ctx.restore(); }
  floorG('#c8ccd4', '#a8aeb8'); cbConfetti('ent', 30);
}
function setSchoolCarnival(lt) {
  L25(0.2, () => { fillG('#a8dcff', '#e8f6ff'); cbShape(cbP.rr(60, 300, 960, FLOOR - 300, 10), '#f6d8b0', { bb: [300, FLOOR], shade: 10 }); cbShape(cbP.poly([[20, 310], [540, 120], [1060, 310]]), '#c8503a', { bb: [120, 310], shade: 8 }); cbShape(cbP.rr(260, 340, 560, 90, 16), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('SCHULE AM PARK', 540, 404, 56, { color: '#2a5ab8', stroke: 0 });
    for (let i = 0; i < 4; i++) cbWindow(110 + i * 230, 480, 150, 180, (x, y, w, h) => { ctx.fillStyle = '#ffe7a8'; ctx.fillRect(x, y, w, h); }, { frame: '#ffffff', cross: true }); cbBunting(40, 450, 1000, 'sc'); }, 2, 'sch');
  floorG('#9ac87a', '#7ab060'); cbConfetti('sch', 20);
}
function setCostumeClass(lt) { cbRoom('#fff4d8', '#c8a070', FLOOR, { pattern: 'dots', floorPattern: 'boards' }); cbShape(cbP.rr(200, 160, 680, 330, 14), '#2f5a4a', { bb: [160, 490], shade: 6, lw: 8 }); cbText('HELAU! ALAAF!', 540, 350, 76, { color: '#ffffff', stroke: 0 }); cbStreamers(lt, 40, 5, 'cl'); for (let i = 0; i < 5; i++) cbBalloon(80 + i * 230, 620 + (i % 2) * 40 + Math.sin(lt * 2 + i) * 10, [MAG, GOLDF, FEB, '#5bc0ff', '#ff9f43'][i]); }
function setBakery(lt) {
  L25(0.3, () => { fillG('#f7e2c4', '#efd0a6'); for (let r = 0; r < 3; r++) { cbShape(cbP.rr(60, 200 + r * 150, 960, 20, 6), '#8a5a30', { flat: true, shade: 0, lw: 3 }); for (let i = 0; i < 7; i++) cbShape(cbP.ell(130 + i * 135, 170 + r * 150, 56, 36), ['#d8913c', '#c8782a', '#e8b060'][(i + r) % 3], { bb: [130 + r * 150, 206 + r * 150], shade: 7 }); }
    cbShape(cbP.rr(280, 90, 520, 70, 14), '#7a3a1a', { flat: true, shade: 0, lw: 5 }); cbText('BÄCKEREI', 540, 142, 48, { color: '#ffe8b0', stroke: 0 }); }, 2, 'bak');
  cbShape(cbP.rr(-40, FLOOR - 120, W + 80, 260, 10), '#c89a6a', { bb: [FLOOR - 120, FLOOR + 140], shade: 10 }); ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#e8f6ff'; ctx.fillRect(-40, FLOOR - 280, W + 80, 160); ctx.restore();
  floorG('#b88a5a', '#9a7048', FLOOR + 140); cbLightWash(800, 200, 1000, 'ffe0b0', 0.25);
}
function setClassTable(lt) { cbRoom('#ffe8ee', '#d0a87a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' }); cbStreamers(lt, 60, 4, 'ct'); cbShape(cbP.rr(40, FLOOR - 20, 1000, 60, 14), '#e8b878', { bb: [FLOOR - 20, FLOOR + 40], shade: 8 }); }
function setSledHill(lt) {
  L25(0.15, () => { fillG('#7fc4ff', '#e4f4ff', 0, 1200); cbShape(cbP.ell(860, 260, 90, 90), '#fff3b0', { flat: true, shade: 0, line: false }); cbGlow(860, 260, 300, '#fff3b0', 0.6);
    for (const [mx, mh] of [[100, 560], [560, 760], [1000, 520]]) { cbShape(cbP.smooth([[mx - 520, 1200], [mx, 1200 - mh], [mx + 520, 1200]]), '#e8f2fb', { flat: true, shade: 0, lw: 3 }); } }, 3, 'sh');
  cbShape(cbP.smooth([[-400, 760], [300, 820], [800, 1060], [1500, 1300], [1500, H + 200], [-400, H + 200]]), '#ffffff', { bb: [760, H], shade: 8, lw: 5 });
  for (let i = 0; i < 5; i++) { const x = 60 + i * 230, y = 900 + i * 90; cbShape(cbP.poly([[x - 50, y], [x, y - 200], [x + 50, y]]), '#2f6a5a', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[x - 26, y - 110], [x, y - 200], [x + 26, y - 110]]), '#ffffff', { flat: true, shade: 0, lw: 2 }); }
}
function setExamRoom(lt) { cbRoom('#c8ccd4', '#8a8478', FLOOR, { pattern: 'tiles', floorPattern: 'boards' }); cbWindow(80, 200, 280, 360, (x, y, w, h) => { ctx.fillStyle = '#7a8494'; ctx.fillRect(x, y, w, h); cbRainH(lt, 10, 0.6); }, { cross: true, frame: '#e8e8ec' }); cbShape(cbP.rr(420, 200, 560, 300, 12), '#2f4a3e', { bb: [200, 500], shade: 6, lw: 8 }); cbText('RUHE!', 700, 380, 80, { color: '#ffffff', stroke: 0 }); }
function setTeenRoom(lt) { L25(0.25, () => { fillG('#2a2350', '#3e3474'); for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(140 + i * 330, 330 + (i % 2) * 40); ctx.rotate((i - 1) * 0.06); cbShape(cbP.rr(-110, -140, 220, 280, 8), ['#ff7a59', '#5bc0ff', '#ffd23f'][i], { bb: [-140, 140], shade: 6 }); cbStar(0, -20, 50, '#ffffff'); ctx.restore(); } cbFairyLights(110, lt); }, 3, 'teen'); floorG('#4a3a6a', '#2e2448'); cbGlow(540, 800, 500, '#8fd8ff', 0.25); }
function setCafe(lt) { L25(0.3, () => { fillG('#f4dcc0', '#e8c8a0'); for (let i = 0; i < 4; i++) { const x = 120 + i * 280; cbLine([[x, -20], [x, 120]], { w: 3, c: '#3a2a1a' }); cbShape(cbP.ell(x, 140, 50, 26), '#2f3a3a', { bb: [120, 166], shade: 4 }); cbGlow(x, 170, 160, '#ffe08a', 0.55); } cbShape(cbP.rr(140, 300, 800, 300, 14), '#3a2a20', { bb: [300, 600], shade: 6, lw: 8 }); cbText('CAFÉ', 540, 410, 70, { color: '#ffe0a8', stroke: 0 }); cbText('CAPPUCCINO 3,20 €', 540, 500, 40, { color: '#ffffff', stroke: 0 }); }, 3, 'cafe'); floorG('#a8784e', '#8a603c'); cbShape(cbP.rr(140, FLOOR + 40, 800, 40, 14), '#6a4a30', { bb: [FLOOR + 40, FLOOR + 80], shade: 6 }); }
function setDeskWall(lt) { cbRoom('#e0f4ee', '#b89a7a', FLOOR, { pattern: 'dots', floorPattern: 'boards' }); cbShape(cbP.rr(60, FLOOR - 60, 960, 40, 12), '#c88a5a', { bb: [FLOOR - 60, FLOOR - 20], shade: 6 }); cbShape(cbP.ell(160, FLOOR - 110, 46, 50), '#6aa84a', { bb: [FLOOR - 160, FLOOR - 60], shade: 6 }); }
function setSeaSky(lt) {
  L25(0.1, () => { fillG('#4fb0f0', '#bfe8ff', 0, 1100); for (let i = 0; i < 4; i++) { const x = mod(i * 330 - lt * 60, W + 400) - 200; cbShape(cbP.multi(cbP.ell(x, 300 + i * 70, 110, 44), cbP.ell(x + 70, 280 + i * 70, 80, 50), cbP.ell(x - 70, 290 + i * 70, 70, 36)), '#ffffff', { flat: true, shade: 0, lw: 3 }); } }, 2, 'sky');
  ctx.fillStyle = '#1f8ad0'; ctx.fillRect(-400, 1100, W + 800, H); ctx.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 30; i++) { const x = mod(i * 97 - lt * 120, W + 200) - 100, y = 1140 + (i % 8) * 90; ctx.fillRect(x, y, 60, 5); }
  cbShape(cbP.smooth([[500, 1110], [640, 1040], [820, 1030], [980, 1070], [1100, 1110]]), '#e8d090', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 3; i++) { const x = 700 + i * 90; cbLine([[x, 1060], [x + 10, 960]], { w: 8, c: '#8a5a2a' }); cbShape(cbP.multi(cbP.ell(x - 26, 960, 40, 14, -0.4), cbP.ell(x + 40, 958, 40, 14, 0.4)), '#3a9a4a', { flat: true, shade: 0, lw: 2 }); }
}
function setCalendarWall(lt) { cbRoom('#f2ece4', '#a88a6a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' }); }
function setForum(lt) {
  L25(0.2, () => { fillG('#ffd8a0', '#fff0d8'); for (let i = 0; i < 6; i++) { const x = 40 + i * 200; cbShape(cbP.rr(x, 300, 90, FLOOR - 340, 6), '#f0e2c4', { bb: [300, FLOOR], shade: 10 }); for (let k = 0; k < 4; k++) cbLine([[x + 18 + k * 18, 320], [x + 18 + k * 18, FLOOR - 60]], { w: 3, c: '#d8c49a' }); cbShape(cbP.rr(x - 16, 280, 122, 30, 6), '#e8d6b0', { flat: true, shade: 0, lw: 3 }); }
    cbShape(cbP.poly([[0, 280], [540, 120], [1080, 280]]), '#e8d6b0', { bb: [120, 280], shade: 8 }); cbText('SPQR', 540, 250, 64, { color: '#a8783a', stroke: 0 }); }, 2, 'for');
  floorG('#e0c89a', '#c8ac7a'); shafts25(200, 0, 0.35, 4, 0.14);
}
function setRomanHall(lt) { cbRoom('#c8604a', '#8a6a4a', FLOOR, { pattern: 'stripes', floorPattern: 'checker' }); for (const x of [90, 990]) { cbShape(cbP.rr(x - 40, 150, 80, FLOOR - 150, 6), '#f0e2c4', { bb: [150, FLOOR], shade: 10 }); cbLantern(x, 140, 26, '#ffb84a', lt); } }
function setLecture(lt) { L25(0.25, () => { fillG('#1e2a48', '#2e3e66'); cbShape(cbP.rr(40, 90, 1000, 700, 16), '#e8eef6', { bb: [90, 790], shade: 4 }); }, 0, 'lec'); floorG('#3a3050', '#2a2440', FLOOR); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) cbShape(cbP.ell(90 + i * 180 + (r % 2) * 90, FLOOR + 140 + r * 130, 70, 56), ['#3a4a6a', '#4a3a5a', '#2f4a5a'][r], { bb: [FLOOR + 84 + r * 130, FLOOR + 196 + r * 130], shade: 6 }); }
function setStage(lt) { fillG('#170f2a', '#2a1a48', 0, H); for (const [x, c] of [[200, '255,220,140'], [880, '255,150,200']]) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(x, 0, 540, 1300); g.addColorStop(0, `rgba(${c},0.45)`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 30, 0); ctx.lineTo(x + 30, 0); ctx.lineTo(760, 1400); ctx.lineTo(320, 1400); ctx.fill(); ctx.restore(); } bokeh25('stg', 24, ['255,210,120', '255,120,180', '120,200,255'], 0.3, 10, 40); ctx.fillStyle = '#3a2050'; ctx.fillRect(-400, FLOOR + 60, W + 800, H); }
function setOfficeLobby(lt) {
  L25(0.25, () => { fillG('#dff1f6', '#c4e2ea'); for (let i = 0; i < 5; i++) { const x = -40 + i * 250; ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#ffffff'; ctx.fillRect(x, 140, 200, FLOOR - 160); ctx.restore(); cbLine([[x, 140], [x, FLOOR]], { w: 6, c: '#8aa4b0' }); }
    cbShape(cbP.rr(300, 170, 480, 90, 16), '#26304a', { flat: true, shade: 0, lw: 5 }); cbText('NORDLICHT GMBH', 540, 232, 44, { color: '#ffffff', stroke: 0 }); }, 2, 'lob');
  floorG('#e8e4dc', '#cfc8bc'); for (const x of [80, 1000]) { cbShape(cbP.rr(x - 50, FLOOR - 60, 100, 100, 12), '#d8d2c8', { bb: [FLOOR - 60, FLOOR + 40], shade: 6 }); cbShape(cbP.multi(cbP.ell(x, FLOOR - 140, 70, 90), cbP.ell(x - 40, FLOOR - 100, 50, 60), cbP.ell(x + 40, FLOOR - 100, 50, 60)), '#4a9a5a', { bb: [FLOOR - 230, FLOOR - 40], shade: 8 }); }
}
function setFlatDesk(lt) { cbRoom('#f6e6f0', '#b8a08a', FLOOR, { pattern: 'dots', floorPattern: 'boards' }); cbWindow(660, 180, 320, 380, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ffb88a'); g.addColorStop(1, '#ffe0c0'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); for (let i = 0; i < 4; i++) cbShape(cbP.rr(x + i * 80, y + h - 120 - (i % 2) * 60, 64, 200, 3), '#c08a7a', { flat: true, shade: 0, lw: 2 }); }, { cross: true }); cbShape(cbP.rr(40, FLOOR - 40, 1000, 40, 12), '#a8784e', { bb: [FLOOR - 40, FLOOR], shade: 6 }); }
function setPlanner(lt) { cbRoom('#e4ecf6', '#9aa4b0', FLOOR, { pattern: 'tiles', floorPattern: 'checker', tileFrom: FLOOR * 0.8 }); cbShape(cbP.rr(40, 120, 1000, 620, 14), '#ffffff', { bb: [120, 740], shade: 6 }); for (let i = 0; i < 12; i++) cbText(['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i], 100 + i * 80, 170, 34, { color: i === 1 ? MAG : '#8a96a6', stroke: 0 }); }
function setGoldRoom(lt) { setRadial('#ffe9a8', '#ffd36a'); ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + lt * 0.3; ctx.fillStyle = 'rgba(255,255,220,0.2)'; ctx.beginPath(); ctx.moveTo(540, 900); ctx.arc(540, 900, 1600, a, a + 0.12); ctx.fill(); } ctx.restore(); }
function setCarnivalStreet(lt) {
  L25(0.2, () => { fillG('#16183e', '#3a2a6a'); for (let i = 0; i < 6; i++) { const x = -60 + i * 210, h = 520 + (i % 3) * 120; cbShape(cbP.rr(x, FLOOR - h, 190, h, 6), ['#5a3a6a', '#3a4a7a', '#6a4a5a'][i % 3], { bb: [FLOOR - h, FLOOR], shade: 6 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = (r + c + i) % 3 ? '#ffd88a' : '#4a3a5a'; ctx.fillRect(x + 30 + c * 80, FLOOR - h + 50 + r * 110, 50, 70); } } }, 3, 'cst');
  for (let i = 0; i < 7; i++) cbLantern(80 + i * 155, 220 + Math.sin(i * 1.3) * 40, 34, [MAG, GOLDF, FEB, '#5bc0ff', '#ff9f43'][i % 5], lt, i);
  floorG('#3a3058', '#241c3a'); cbConfetti('cst', 30);
}
