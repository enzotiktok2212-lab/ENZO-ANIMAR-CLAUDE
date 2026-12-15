// =====================================================================
//  "Nascer em Fevereiro" — the heroine Duda (curly hair, purple, the colour of the amethyst of February), the
//  carnival (confetti, streamers, a feathered mask), the Kibon cooler, the pool, the maths test, the flight deal,
//  the Roman calendar, the 29th, the summer sale (sneakers, bags), the beach at sunset.
// =====================================================================
const FEV = '#8e5bd9', FEV2 = '#6a3fb8';
const FV_AGE = { 0: 'small', 6: 'small', 11: 'kid', 18: 'teen', 20: 'adult' };
const FEV_PATCH = (px, py) => { cbShape(cbP.ell(px, py, 20, 20), '#fff4e0', { flat: true, shade: 0, lw: 3 }); cbHeart(px, py + 2, 10, '#ff5f8f'); };
const FV = (age, o = {}) => ({ age: FV_AGE[age] || 'kid', skin: CB.skin.tan, hair: { style: 'bun', color: '#2a1a14' }, headband: '#ff5f8f', freckles: true, lashes: true, iris: '#5a3a20',
  earrings: age >= 18 ? '#ffd23f' : undefined, focus: 'fv',
  top: age >= 18 ? { type: 'jacket', color: FEV, inner: '#fff3c4' } : { type: 'hoodie', color: FEV, patch: FEV_PATCH },
  pants: age >= 18 ? '#2f3e55' : '#3b4f8f', shoes: age < 18 ? '#ffffff' : '#ffd23f', key: 'fv' + age, ...o });
const heroF = (x, y, s, P) => personAt(x, y, s, P);

// a calendar badge "FEV" (the sign of the series in this episode)
function cbFevBadge(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.rr(-70, -76, 140, 152, 22), '#fffaf0', { bb: [-76, 76], shade: 8, lw: o.lw ?? 6 });
  cbShape(cbP.rr(-70, -76, 140, 52, [22, 22, 0, 0]), FEV, { flat: true, shade: 0, lw: o.lw ?? 6 });
  for (const sx of [-1, 1]) cbShape(cbP.rr(sx * 36 - 7, -92, 14, 30, 7), '#b9c7d6', { flat: true, shade: 0, lw: 3 });
  cbText('FEV', 0, -38, 34, { color: '#fff', stroke: 0 });
  cbText(o.day || '★', 0, 52, 64, { color: CB.line, stroke: 0 });
  ctx.restore();
}
// carnival: falling confetti in the subject plane + streamers across the top
function carnival25(lt, o = {}) {
  const R = RNG('serp' + (o.seed || ''));
  for (let i = 0; i < (o.serp ?? 5); i++) { const x0 = R.r(-100, W), c = ['#ff5f8f', '#ffd23f', '#5bc0ff', '#9be37a', FEV][i % 5];
    const P = []; for (let k = 0; k <= 14; k++) P.push([x0 + k * 26, (o.y ?? 150) + Math.sin(k * 0.9 + i + lt * 1.5) * 34 + k * 14]);
    cbLine(P, { w: 9, c, curve: true }); }
  if (o.confetti !== false) cbConfetti('carn' + (o.seed || ''), o.n ?? 46);
}
// a carnival eye mask with feathers, centred at (x, y)
function cbCarnMask(x, y, s, c = FEV, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (let i = 0; i < 3; i++) cbShape(cbP.smooth([[60, -30], [90 + i * 30, -150 - i * 10], [120 + i * 30, -160 - i * 10], [80, -30]]), ['#ffd23f', '#ff5f8f', '#5bc0ff'][i], { bb: [-170, -30], shade: 5 });
  cbShape(cbP.smooth([[-120, -10], [-60, -50], [0, -24], [60, -50], [120, -10], [90, 36], [30, 30], [0, 10], [-30, 30], [-90, 36]]), c, { bb: [-50, 36], shade: 8 });
  for (const sx of [-1, 1]) cbShape(cbP.ell(sx * 52, -6, 30, 18), '#2a1a2a', { flat: true, shade: 0, lw: 3 });
  for (let i = 0; i < 6; i++) cbShape(cbP.ell(-90 + i * 36, 26 - Math.abs(i - 2.5) * 4, 6, 6), '#ffd23f', { flat: true, shade: 0, lw: 2 });
  ctx.restore();
}
// the Kibon cooler box (lid opens with k)
function cbCooler(x, y, s, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-170, -150, 340, 150, 18), '#ffffff', { bb: [-150, 0], shade: 8 });
  cbShape(cbP.rr(-170, -150, 340, 40, 12), '#e8282b', { flat: true, shade: 0, lw: 5 });
  cbHeart(0, -66, 46, '#e8282b'); cbText('Kibon', 0, -60, 26, { color: '#fff', stroke: 4 });
  if (open > 0) for (let i = 0; i < 5; i++) cbPopsicle(-100 + i * 50, -150 - 10 * open, 0.42 * open, ['#ff5f8f', '#ffd23f', '#9be37a', '#ff9f43', '#5bc0ff'][i], (i - 2) * 0.12);
  ctx.save(); ctx.translate(-170, -150 - 80 * open); ctx.rotate(-0.18 * open); cbShape(cbP.rr(0, -26, 340, 30, 12), '#e8282b', { bb: [-26, 4], shade: 4 }); ctx.restore();
  ctx.restore();
}
// a maths test with a red mark coming (k)
function cbQuiz(x, y, s, k = 1, rot = 0.04) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-170, -220, 340, 440, 16), '#fffdf6', { bb: [-220, 220], shade: 10 });
  cbText('PROVA', 0, -160, 44, { color: CB.line, stroke: 0 }); cbText('MATEMÁTICA', 0, -116, 28, { color: '#5a5f6a', stroke: 0, weight: 800 });
  const L = ['3x + 7 = 22', '√144 = ?', '15% de 80', '2³ × 4 ='];
  L.forEach((t, i) => cbText(t, -10, -50 + i * 66, 32, { color: '#3a4a6a', stroke: 0, weight: 700 }));
  ctx.restore();
}
// a phone with a flight price (route, price), o.ok shows "COMPRADO"
function cbFlightPhone(x, y, s, route, price, o = {}) {
  cbPhone(x, y, s, { case: '#2f3540', bg: '#eef4ff', rot: o.rot || 0, screen: () => {
    ctx.fillStyle = o.brand ? '#1e48b8' : '#5a6478'; ctx.fillRect(-60, -120, 120, 56); cbText(o.brand || 'VOOS', 0, -82, 26, { color: '#fff', stroke: 0 });
    cbText(route, 0, -36, 17, { color: '#2f3540', stroke: 0 });
    cbText(o.date || '', 0, -12, 14, { color: '#5a6478', stroke: 0, weight: 700 });
    cbShape(cbP.rr(-50, 6, 100, 50, 10), o.hot ? '#e0403a' : '#2f8a4a', { flat: true, shade: 0, lw: 2 }); cbText(price, 0, 40, 24, { color: '#fff', stroke: 0 });
    if (o.ok) { cbShape(cbP.rr(-50, 70, 100, 30, 8), '#2f8a4a', { flat: true, shade: 0, lw: 2 }); cbText('COMPRADO!', 0, 91, 13, { color: '#fff', stroke: 0 }); } } });
}
// the old Roman calendar: 10 months from March to December and a snowy gap with no name (k reveals)
function cbRomanCal(x, y, s, k = 1, gap = 1) {
  const M = ['MAR', 'ABR', 'MAI', 'JUN', 'QUI', 'SEX', 'SET', 'OUT', 'NOV', 'DEZ'];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  M.forEach((m, i) => { const kk = EZ.back(clamp(k * 1.5 - i * 0.05)); if (kk <= 0) return; const c = i % 5, r = Math.floor(i / 5);
    ctx.save(); ctx.translate(-340 + c * 170, -110 + r * 150); ctx.scale(kk, kk);
    cbShape(cbP.rr(-70, -60, 140, 120, 14), '#f3e6c8', { bb: [-60, 60], shade: 6 }); cbText(m, 0, 14, 40, { color: '#7a4a24', stroke: 0 }); ctx.restore(); });
  if (gap > 0) { ctx.save(); ctx.globalAlpha = clamp(gap); ctx.translate(0, 230);
    ctx.setLineDash([16, 12]); ctx.lineWidth = 6; ctx.strokeStyle = '#9fd4ff'; ctx.beginPath(); ctx.roundRect(-330, -60, 660, 120, 20); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 7; i++) cbFlake(-280 + i * 94, Math.sin(TT * 2 + i) * 10, 14);
    cbText('INVERNO: ???', 0, 16, 46, { color: '#5bc0ff', stroke: 8, strokeColor: '#fff' }); ctx.restore(); }
  ctx.restore();
}
// a sneaker (side view), (x, y) = sole centre
function cbSneaker(x, y, s, c = '#ffffff', c2 = FEV, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.smooth([[-150, 0], [-150, -70], [-110, -120], [-30, -130], [20, -80], [120, -50], [160, -20], [160, 0]]), c, { bb: [-130, 0], shade: 8 });
  cbShape(cbP.rr(-160, -14, 330, 30, 12), '#f2f2f2', { bb: [-14, 16], shade: 3 });
  cbShape(cbP.smooth([[-60, -60], [40, -40], [120, -30], [40, -20], [-50, -30]]), c2, { flat: true, shade: 0, lw: 4 });
  for (let i = 0; i < 4; i++) cbLine([[-80 + i * 20, -112 + i * 8], [-50 + i * 20, -104 + i * 8]], { w: 5, c: c2 });
  ctx.restore();
}
// a shopping bag with a label, (x, y) = bottom centre
function cbShopBag(x, y, s, c = FEV, label = '', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.lineWidth = 8; ctx.strokeStyle = cbTone(c, -0.3); ctx.beginPath(); ctx.arc(0, -170, 50, Math.PI, 0); ctx.stroke();
  cbShape(cbP.poly([[-100, -170], [100, -170], [116, 0], [-116, 0]]), c, { bb: [-170, 0], shade: 10 });
  if (label) cbText(label, 0, -70, 34, { color: '#fff', stroke: 6 });
  ctx.restore();
}
// a question-mark mystery box (the promised advantage), open 0..1
function cbMystery(x, y, s, open = 0, lt = 0) {
  ctx.save(); ctx.translate(x, y + (open > 0 ? 0 : Math.abs(Math.sin(lt * 9)) * -10)); ctx.rotate(open > 0 ? 0 : Math.sin(lt * 18) * 0.04); ctx.scale(s, s);
  if (open > 0) { cbGlow(0, -150, 340 * open, '#fff1a8', 0.8); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i - 4.5) * 0.2; cbLine([[Math.cos(a) * 120, -140 + Math.sin(a) * 120], [Math.cos(a) * (160 + 140 * open), -140 + Math.sin(a) * (160 + 140 * open)]], { w: 10, c: '#ffd23f' }); } }
  cbGiftBox(0, 0, 1, open, FEV);
  if (open < 0.3) cbText('?', 0, -70, 120, { color: '#fff', stroke: 12 });
  ctx.restore();
}
// ---------------------------------------------------------------- sets
// a sunny backyard pool: far blurred house + palms, the pool, the tiled edge; poolFront25 draws the water over bodies
function setPool25(lt) {
  L25(0.2, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#5ec2ff'); g.addColorStop(1, '#d9f3ff'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbShape(cbP.ell(840, 300, 80, 80), '#fff1a8', { flat: true, shade: 0, line: false }); cbGlow(840, 300, 300, '#fff1a8', 0.6);
    cbShape(cbP.rr(-300, 420, 760, FLOOR - 420, 10), '#ffe1c2', { bb: [420, FLOOR], shade: 10 });
    cbShape(cbP.poly([[-340, 440], [80, 250], [500, 440]]), '#e0705a', { bb: [250, 440], shade: 8 });
    for (const wx of [-150, 170]) cbWindow(wx, 560, 180, 170, (x, y, w, h) => { ctx.fillStyle = '#bfe8ff'; ctx.fillRect(x, y, w, h); }, { cross: true });
    cbPalm(820, FLOOR - 40, 1.2, lt); cbPalm(1080, FLOOR - 20, 1.0, lt, true);
    haze25(FLOOR - 400, FLOOR, 0.25, '235,250,255');
  }, 3.5, 'poolFar');
  cbShape(cbP.rr(-400, FLOOR - 20, W + 800, 90, 0), '#f4ead8', { bb: [FLOOR - 20, FLOOR + 70], shade: 4 });
  const wg = ctx.createLinearGradient(0, FLOOR + 70, 0, H); wg.addColorStop(0, '#3fc3e8'); wg.addColorStop(1, '#1f8fcf'); ctx.fillStyle = wg; ctx.fillRect(-400, FLOOR + 70, W + 800, H);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5; for (let i = 0; i < 14; i++) { const y = FLOOR + 110 + i * 48, ph = lt * 2 + i; ctx.beginPath(); for (let x = -300; x < W + 300; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.02 + ph) * 6); ctx.stroke(); } ctx.restore();
}
function poolFront25(lt, y) {   // the water surface in front of the swimmers (from y down)
  ctx.save(); ctx.globalAlpha = 0.72; const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#4fd0f0'); g.addColorStop(1, '#1f8fcf'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-300, H + 200); for (let x = -300; x <= W + 300; x += 20) ctx.lineTo(x, y + Math.sin(x * 0.025 + lt * 3) * 9); ctx.lineTo(W + 300, H + 200); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = -300; x <= W + 300; x += 20) ctx.lineTo(x, y + Math.sin(x * 0.025 + lt * 3) * 9); ctx.stroke(); ctx.restore();
}
// a sneaker shop in its summer sale
function setStore25(lt) {
  L25(0.25, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#fff4e6'); g.addColorStop(1, '#f6e2cc'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    for (const sx of [-300, 720]) { cbShape(cbP.rr(sx, 260, 660, 760, 14), '#e8d2b4', { bb: [260, 1020], shade: 8 });
      for (let r = 0; r < 4; r++) { const y = 360 + r * 180; cbShape(cbP.rr(sx + 20, y + 70, 620, 18, 4), '#b98a5e', { flat: true, shade: 0, lw: 3 }); for (let k = 0; k < 4; k++) cbSneaker(sx + 100 + k * 150, y + 66, 0.42, ['#ffffff', '#ff9fb5', '#5bc0ff', '#ffd23f'][(r + k) % 4], [FEV, '#e0403a', '#2f3e55', '#3fae5a'][(r * 2 + k) % 4]); } }
    for (let i = 0; i < 5; i++) { const x = 60 + i * 240; cbShape(cbP.poly([[x, 120], [x + 180, 120], [x + 160, 220], [x + 90, 200], [x + 20, 220]]), i % 2 ? '#e0403a' : '#ffd23f', { bb: [120, 220], shade: 4 }); cbText(i % 2 ? '50%' : 'OFF', x + 90, 182, 46, { color: '#fff', stroke: 6 }); }
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#e8dccb'); fg.addColorStop(1, '#d4c4ae'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
    ctx.strokeStyle = 'rgba(120,90,60,0.18)'; ctx.lineWidth = 3; for (let i = -12; i < 14; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 60, FLOOR); ctx.lineTo(540 + i * 200, H); ctx.stroke(); }
    haze25(0, FLOOR, 0.14);
  }, 3.5, 'storeFar');
  shafts25(100, 120, 0.3, 3, 0.12);
  L25(1.6, () => { for (let i = 0; i < 5; i++) cbShape(cbP.rr(980 + i * 26, H - 520, 90, 360, 20), ['#ff9fb5', '#5bc0ff', '#ffd23f', FEV, '#9be37a'][i], { bb: [H - 520, H - 160], shade: 8 }); }, 9, 'storeFg');
  vignette25(0.16);
}
// the beach at sunset
function setBeach25(lt) {
  L25(0.05, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#6a5bd8'); g.addColorStop(0.45, '#ff8aa8'); g.addColorStop(1, '#ffd19a'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbShape(cbP.ell(540, FLOOR - 150, 150, 150), '#fff1a8', { flat: true, shade: 0, line: false }); cbGlow(540, FLOOR - 150, 480, '#ffd19a', 0.7);
  }, 0, 'beachSky');
  cbClouds(-100, 260, W + 200, 260, 'beach');
  L25(0.2, () => { const sg = ctx.createLinearGradient(0, FLOOR - 120, 0, FLOOR + 80); sg.addColorStop(0, '#5a7bd8'); sg.addColorStop(1, '#3f6fc0'); ctx.fillStyle = sg; ctx.fillRect(-400, FLOOR - 120, W + 800, 220);
    ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#ffe9b0'; for (let i = 0; i < 8; i++) ctx.fillRect(540 - 120 + Math.sin(i) * 60, FLOOR - 110 + i * 22, 240 - i * 20, 6); ctx.restore();
    cbPalm(-60, FLOOR + 40, 1.3, lt); cbPalm(1140, FLOOR + 40, 1.2, lt, true); }, 3, 'beachFar');
  const sand = ctx.createLinearGradient(0, FLOOR + 60, 0, H); sand.addColorStop(0, '#f6d8a8'); sand.addColorStop(1, '#e8c088'); ctx.fillStyle = sand;
  ctx.beginPath(); ctx.moveTo(-400, FLOOR + 90); for (let x = -400; x <= W + 400; x += 40) ctx.lineTo(x, FLOOR + 80 + Math.sin(x * 0.01 + lt) * 12); ctx.lineTo(W + 400, H + 200); ctx.lineTo(-400, H + 200); ctx.closePath(); ctx.fill();
  cbLightWash(540, FLOOR - 150, 1200, 'ffd19a', 0.25);
}
// the sky for the flight
function setSky25(lt) {
  L25(0.05, () => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3f9fff'); g.addColorStop(1, '#dff3ff'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800); }, 0, 'skyBg');
  L25(0.3, () => cbClouds(-200 - mod(lt * 60, 400), 900, W + 600, 700, 'sky2'), 4, 'skyFar');
  cbClouds(-200 - mod(lt * 160, 400), 300, W + 600, 400, 'sky1');
  L25(1.7, () => cbClouds(-300 - mod(lt * 400, 600), 1300, W + 900, 500, 'sky3'), 10, 'skyFg');
}
// a price tag: label, old price struck through (u 0..0.5) and the new one popping (u > 0.5)
function cbPriceTag2(x, y, s, label, old, nw, u, rot = 0.05) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(TT * 4) * 0.03); ctx.scale(s, s);
  cbLine([[-300, -80], [-380, -180]], { w: 5 });
  cbShape(cbP.poly([[-300, -120], [260, -120], [260, 140], [-300, 140], [-360, 10]]), '#fffaf0', { bb: [-120, 140], shade: 10 });
  cbShape(cbP.ell(-300, 10, 16, 16), '#c9c2b8', { flat: true, shade: 0, lw: 4 });
  cbText(label, -20, -60, 40, { color: '#8a7f75' });
  cbText(old, -20, 30, 80, { color: CB.line });
  if (u > 0) cbLine([[-200, 6], [-200 + 360 * clamp(u * 2), 6 - 20 * clamp(u * 2)]], { w: 12, c: CB.red });
  if (u > 0.5) { const k = EZ.back(clamp((u - 0.5) / 0.4)); ctx.save(); ctx.translate(0, 110); ctx.scale(k, k); ctx.rotate(-0.06); cbShape(cbP.rr(-220, -54, 440, 108, 30), '#3fbf6a', { flat: true, shade: 0, lw: 6 }); cbText(nw, 0, 26, 70, { color: '#fff' }); ctx.restore(); }
  ctx.restore();
}
// a swim ring around a swimmer (x, y = centre)
function cbSwimRing(x, y, s, c = '#ff5f8f') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineWidth = 46; ctx.strokeStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, 150, 52, 0, 0, TAU); ctx.stroke();
  ctx.lineWidth = 46; ctx.strokeStyle = '#ffffff'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 150, 52, 0, i * TAU / 4, i * TAU / 4 + 0.5); ctx.stroke(); }
  ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.ellipse(0, 0, 174, 76, 0, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, 126, 28, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}
// a homework notebook
function cbNotebook(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-90, -120, 180, 240, 12), '#5bc0ff', { bb: [-120, 120], shade: 8 }); cbShape(cbP.rr(-60, -80, 120, 50, 8), '#fff', { flat: true, shade: 0, lw: 3 }); cbText('DEVER', 0, -46, 26, { color: CB.line, stroke: 0 });
  ctx.restore();
}
// a travel poster
function cbPoster(x, y, s, title, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-150, -200, 300, 400, 12), '#ffefc2', { bb: [-200, 200], shade: 8 });
  const g = ctx.createLinearGradient(0, -180, 0, 60); g.addColorStop(0, '#ff8aa8'); g.addColorStop(1, '#ffd19a'); ctx.fillStyle = g; ctx.fillRect(-130, -180, 260, 240);
  cbShape(cbP.ell(0, -40, 50, 50), '#fff1a8', { flat: true, shade: 0, line: false }); ctx.fillStyle = '#3f6fc0'; ctx.fillRect(-130, 0, 260, 60);
  cbPalm(-100, 60, 0.3, TT); cbText(title, 0, 130, 46, { color: '#e0403a', stroke: 0 }); cbText('CARNAVAL', 0, 172, 26, { color: FEV, stroke: 0 });
  ctx.restore();
}
