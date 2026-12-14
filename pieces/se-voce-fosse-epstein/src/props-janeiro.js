// =====================================================================
//  PROPS for "nascer em janeiro": snow, the hero's blue beanie, a thermometer, the shopping cart, the driver's
//  licence, a car, the football pitch and bar chart, the wallet, the brother's JULHO tag.
// =====================================================================
// the envelope of the baby-cry sample (30 fps, from 1.80 s of baby-crying.wav), placed at t = 0.03: drives the mouth
const CRY_ENV = [0.00,0.27,0.56,0.71,0.78,0.84,0.86,0.92,0.91,0.94,0.88,0.87,0.86,0.90,0.93,0.97,0.94,0.95,1.00,0.95,0.95,0.90,0.89,0.87,0.84,0.82,0.84,0.84,0.84,0.83,0.71,0.70,0.57,0.55,0.61,0.54,0.51,0.41,0.40,0.45,0.46,0.57,0.71,0.68,0.24,0.06,0.69,0.89,0.91,0.71,0.36,0.00,0.00,0.00,0.00,0.00,0.00,0.55,0.16,0.17,0.72,0.71,0.41,0.09,0.00,0.00];
const CRY_T0 = 0.03;
const cryK = (t) => { const i = Math.floor((t - CRY_T0) * 30); return i < 0 || i >= CRY_ENV.length ? 0 : CRY_ENV[i]; };

// falling snow (world space), n flakes, a = density 0..1, wind = sideways drift
function cbSnow(lt, n = 50, seed = 'sn', o = {}) {
  const R = RNG(seed), x0 = o.x0 ?? -100, x1 = o.x1 ?? W + 100, y0 = o.y0 ?? -100, y1 = o.y1 ?? H, wind = o.wind ?? 40;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const sp = R.r(90, 220), r = R.r(4, 11) * (o.s || 1), ph = R.r(0, 10);
    const y = y0 + mod(R.r(0, y1 - y0) + lt * sp, y1 - y0), x = x0 + mod(R.r(0, x1 - x0) + lt * wind + Math.sin(lt * 1.6 + ph) * 22, x1 - x0);
    ctx.globalAlpha = o.a ?? 0.95; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    if (r > 9) { ctx.globalAlpha = 0.6; cbFlake(x, y, r * 1.6); }
  }
  ctx.restore();
}
// a snowy window view (inside cbWindow): night or day sky, pines and a snow bank, falling snow
function snowView(x, y, w, h, o = {}) {
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, o.night ? '#1c2457' : '#9fb7cf'); g.addColorStop(1, o.night ? '#3b3f86' : '#dfe9f2'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 4; i++) { const px = x + w * (0.12 + i * 0.27), ph = h * (0.42 + (i % 2) * 0.12); cbShape(cbP.poly([[px - 40, y + h - 30], [px, y + h - 30 - ph], [px + 40, y + h - 30]]), o.night ? '#2f5a5a' : '#3f7a5f', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[px - 22, y + h - 30 - ph * 0.55], [px, y + h - 30 - ph], [px + 22, y + h - 30 - ph * 0.55]]), '#ffffff', { flat: true, shade: 0, lw: 2 }); }
  cbShape(cbP.smooth([[x - 20, y + h + 10], [x - 10, y + h - 50], [x + w * 0.4, y + h - 70], [x + w * 0.8, y + h - 45], [x + w + 20, y + h - 60], [x + w + 20, y + h + 10]]), '#ffffff', { flat: true, shade: 0, line: false });
  cbSnow(TT, 26, 'sv' + x, { x0: x, x1: x + w, y0: y - 20, y1: y + h, s: 0.7, wind: 30 });
}
// the hero's blue beanie with a white pompom and a snowflake (drawn on a head: centre hx, hy, radius r)
function cbBeanie(hx, hy, r, rot = 0, c = '#3f7fd9') {
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(rot);
  cbShape(cbP.smooth([[-r * 1.04, -r * 0.42], [-r * 0.98, -r * 0.95], [-r * 0.5, -r * 1.28], [r * 0.5, -r * 1.28], [r * 0.98, -r * 0.95], [r * 1.04, -r * 0.42]]), c, { bb: [-r * 1.3, -r * 0.4], shade: 10 });
  cbShape(cbP.rr(-r * 1.1, -r * 0.6, r * 2.2, r * 0.32, r * 0.14), cbTone(c, -0.12), { bb: [-r * 0.6, -r * 0.28], shade: 6 });
  for (let i = -4; i <= 4; i++) cbLine([[i * r * 0.22, -r * 0.58], [i * r * 0.22, -r * 0.31]], { w: 3, c: 'rgba(255,255,255,0.35)' });
  cbShape(cbP.ell(0, -r * 1.33, r * 0.25, r * 0.23), '#ffffff', { bb: [-r * 1.56, -r * 1.1], shade: 5 });
  ctx.save(); ctx.globalAlpha = 0.9; cbFlake(0, -r * 0.88, r * 0.17); ctx.restore();
  ctx.restore();
}
// a hero with the beanie: draws the person and the hat, returns the person
function heroAt(x, y, s, P) { const b = personAt(x, y, s, P); cbBeanie(b.head[0], b.head[1], b.r, P.lean || 0); return b; }
// a thermometer: k = fill 0..1 (falls with the cold)
function cbThermo(x, y, s, k) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-46, -340, 92, 380, 46), '#ffffff', { bb: [-340, 40], shade: 8 });
  cbShape(cbP.ell(0, 40, 70, 70), '#ffffff', { bb: [-30, 110], shade: 8 });
  const top = 10 - 300 * k; cbShape(cbP.rr(-20, top, 40, 40 - top, 20), '#5bc0ff', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(0, 40, 48, 48), '#5bc0ff', { flat: true, shade: 0, lw: 4 });
  for (let i = 0; i < 7; i++) cbLine([[24, -290 + i * 42], [40, -290 + i * 42]], { w: 4 });
  cbText('-', 0, 56, 50, { color: '#fff' });
  ctx.restore();
}
// a supermarket trolley, filled with n boxes (0..14)
function cbCart(x, y, s, n = 0, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const C = [CB.coral, CB.yellow, '#5bc0ff', CB.mint, '#ff5f8f', '#b89cff', '#9be37a'];
  for (let i = 0; i < n; i++) { const c = i % 5, r = Math.floor(i / 5), bx = -190 + c * 84 + (r % 2) * 30, by = -170 - r * 86; cbShape(cbP.rr(bx, by, 76, 86, 8), C[(i * 3) % 7], { bb: [by, by + 86], shade: 6 }); }
  cbShape(cbP.poly([[-240, -190], [230, -190], [190, 0], [-200, 0]]), 'rgba(170,185,200,0.55)', { flat: true, shade: 0, lw: 6 });
  for (let i = 1; i < 6; i++) cbLine([[-240 + i * 78, -190], [-200 + i * 66, 0]], { w: 4, c: '#8fa1b3' });
  cbLine([[-230, -95], [212, -95]], { w: 4, c: '#8fa1b3' });
  cbLine([[230, -190], [300, -290]], { w: 10, c: '#6f7f8f' }); cbShape(cbP.rr(280, -310, 70, 30, 12), '#e0403a', { flat: true, shade: 0, lw: 4 });
  cbLine([[-200, 0], [-190, 60], [190, 60], [190, 0]], { w: 8, c: '#6f7f8f' });
  for (const wx of [-160, 160]) { cbShape(cbP.ell(wx, 80, 26, 26), '#3a3f48', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(wx, 80, 9, 9), '#b9c0c9', { flat: true, shade: 0, lw: 2 }); }
  ctx.restore();
}
// the driver's licence card; k = the green check (0..1)
function cbLicense(x, y, s, k = 0, rot = -0.06) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; cbShape(cbP.rr(-260, -160, 520, 320, 28), '#e9f6ee', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbShape(cbP.rr(-260, -160, 520, 80, [28, 28, 0, 0]), '#3fbf6a', { flat: true, shade: 0, lw: 7 });
  cbText('CARTEIRA DE MOTORISTA', 0, -106, 34, { color: '#fff' });
  cbShape(cbP.rr(-230, -50, 150, 180, 14), '#ffe3cf', { flat: true, shade: 0, lw: 4 });
  cbHead(-155, 30, 52, { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, eyes: 'happy', mouth: 'grin', key: 'lic' }); cbBeanie(-155, 30, 52);
  for (let i = 0; i < 3; i++) cbShape(cbP.rr(-50, -30 + i * 50, 250 - i * 60, 20, 10), '#b9d9c6', { flat: true, shade: 0, line: false });
  if (k > 0) { ctx.save(); ctx.translate(170, 110); ctx.scale(EZ.back(k), EZ.back(k)); cbShape(cbP.ell(0, 0, 70, 70), '#3fbf6a', { bb: [-70, 70], shade: 6 }); ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-8, 24); ctx.lineTo(32, -24); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// a small red car seen from the side, (x, y) = between the wheels on the ground; driver = fn drawn in the window
function cbCar(x, y, s = 1, lt = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  const bob = Math.sin(lt * 18) * (o.run ? 3 : 0);
  ctx.save(); ctx.translate(0, bob);
  cbShape(cbP.smooth([[-300, -40], [-300, -130], [-220, -150], [-140, -260], [120, -260], [200, -150], [300, -130], [310, -40]]), o.c || '#e0403a', { bb: [-260, -40], shade: 12 });
  cbShape(cbP.poly([[-120, -240], [-10, -240], [-10, -155], [-190, -155]]), '#cfe9ff', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.poly([[10, -240], [110, -240], [170, -155], [10, -155]]), '#cfe9ff', { flat: true, shade: 0, lw: 5 });
  if (o.driver) { ctx.save(); ctx.beginPath(); ctx.rect(10, -240, 160, 85); ctx.clip(); o.driver(80, -170); ctx.restore(); }
  if (o.back) { ctx.save(); ctx.beginPath(); ctx.rect(-190, -240, 180, 85); ctx.clip(); o.back(-100, -170); ctx.restore(); }
  cbShape(cbP.rr(280, -120, 30, 24, 8), '#ffe25e', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-306, -120, 22, 24, 6), '#ff9a8a', { flat: true, shade: 0, lw: 4 });
  cbLine([[-20, -150], [-20, -50]], { w: 4 });
  ctx.restore();
  for (const wx of [-190, 190]) { cbShape(cbP.ell(wx, -30, 58, 58), '#2e2a2a', { bb: [-88, 28], shade: 4 }); ctx.save(); ctx.translate(wx, -30); ctx.rotate(lt * (o.run ? 14 : 0)); cbShape(cbP.ell(0, 0, 24, 24), '#c9ced6', { flat: true, shade: 0, lw: 4 }); cbLine([[-18, 0], [18, 0]], { w: 4 }); ctx.restore(); }
  ctx.restore();
}
// the pitch (world space set)
function setPitch() {
  for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? '#3fae5a' : '#46bb62'; ctx.fillRect(-300, -300 + i * 220, W + 600, 220); }
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-300, 1180); ctx.lineTo(W + 300, 1180); ctx.stroke();
  ctx.beginPath(); ctx.arc(540, 1180, 220, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(540, 1180, 12, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill();
}
function cbBall(x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  cbShape(cbP.ell(0, 0, r, r), '#ffffff', { bb: [-r, r], shade: 6 });
  cbShape(cbP.poly(Array.from({ length: 5 }, (_, i) => [Math.cos(i / 5 * TAU - Math.PI / 2) * r * 0.36, Math.sin(i / 5 * TAU - Math.PI / 2) * r * 0.36])), CB.line, { flat: true, shade: 0, lw: 2 });
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; cbLine([[Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36], [Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95]], { w: 3 }); }
  ctx.restore();
}
// the bar chart of births by month among pro players: k = bars grown 0..1, hi = highlight Jan–Mar
function cbBarChart(x, y, s, k, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 10; cbShape(cbP.rr(-380, -300, 760, 520, 30), '#fffaf0', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbText('JOGADORES PROFISSIONAIS', 0, -240, 36, { color: CB.line });
  const V = [1.0, 0.92, 0.84, 0.72, 0.64, 0.58, 0.52, 0.48, 0.44, 0.41, 0.38, 0.35], L = 'JFMAMJJASOND';
  V.forEach((v, i) => { const kk = EZ.o3(clamp(k * 1.8 - i * 0.07)), h = 330 * v * kk, bx = -330 + i * 56; if (h > 1) cbShape(cbP.rr(bx, 140 - h, 42, h, 6), i < 3 ? CB.red : '#7fb6e6', { flat: true, shade: 0, lw: 4 }); cbText(L[i], bx + 21, 186, 30, { color: CB.line }); });
  cbLine([[-345, 142], [345, 142]], { w: 5 });
  ctx.restore();
}
// an open wallet with a moth flying out (the "mês apertado")
function cbWallet(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-190, -120, 380, 240, 30), '#8a5a3c', { bb: [-120, 120], shade: 12 });
  cbShape(cbP.rr(-170, -150, 340, 80, 20), '#a86d48', { bb: [-150, -70], shade: 6 });
  cbShape(cbP.rr(90, -30, 120, 70, 30), '#6e4630', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(150, 5, 14, 14), '#d7b26b', { flat: true, shade: 0, lw: 3 });
  const u = mod(lt * 0.7, 1), mx = -40 + Math.sin(u * 9) * 60, my = -170 - u * 260, fl = Math.sin(lt * 30) * 0.5;
  ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2.5); ctx.translate(mx, my);
  for (const sx of [-1, 1]) { ctx.save(); ctx.scale(sx, 1); ctx.rotate(fl); cbShape(cbP.ell(26, -6, 30, 20, -0.4), '#cbbca5', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  cbShape(cbP.ell(0, 0, 9, 22), '#7a6a58', { flat: true, shade: 0, lw: 3 }); ctx.restore();
  ctx.restore();
}
// a big floor sign / banner of the sale
function cbSaleBanner(x, y, s, k, lt) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(-0.04 + Math.sin(lt * 4) * 0.02);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; cbShape(cbP.rr(-360, -120, 720, 240, 30), '#e0403a', { flat: true, shade: 0, lw: 8 }); ctx.restore();
  cbText('LIQUIDAÇÃO', 0, -6, 104, { color: '#ffffff', stroke: 14 });
  cbText('ATÉ 70% OFF', 0, 84, 56, { color: CB.yellow, stroke: 10 });
  ctx.restore();
}
// shoes with an untied lace (on a sitting kid's feet): u = struggle phase
function cbLace(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.smooth([[-70, 0], [-70, -40], [-20, -55], [60, -30], [80, 0]]), '#ffffff', { bb: [-55, 0], shade: 6 });
  cbShape(cbP.rr(-80, 0, 170, 18, 8), '#e0403a', { flat: true, shade: 0, lw: 4 });
  const a = Math.sin(lt * 6) * 30, b = Math.cos(lt * 5) * 26;
  cbLine([[-10, -48], [-40 + a, -110], [-90 + b, -60]], { w: 7, c: '#ffd23f', curve: true }); cbLine([[10, -48], [50 - b, -120], [100 + a, -70]], { w: 7, c: '#ffd23f', curve: true });
  ctx.restore();
}
// a cosy window-lit room at night in winter (the 25 y.o. flat)
function setWinterHome(o = {}) {
  cbRoom(o.dark ? '#3b3f6a' : '#f6dcc0', o.dark ? '#4a3f5c' : '#b98a62', FLOOR, { pattern: 'dots', floorPattern: 'boards' });
  cbWindow(620, 250, 330, 330, (x, y, w, h) => snowView(x, y, w, h, { night: true }), { sky: '#1c2457', sky2: '#3b3f86' });
  for (const [px, py, c] of [[130, 330, '#5bc0ff'], [330, 380, CB.coral]]) { cbShape(cbP.rr(px, py, 130, 170, 6), '#8a6143', { bb: [py, py + 170], shade: 5 }); cbShape(cbP.rr(px + 14, py + 14, 102, 142, 4), c, { flat: true, shade: 0, lw: 3 }); }
  cbBunting(-20, 200, W + 40, 'party');
  if (!o.dark) cbLightWash(540, 500, 1100, 'ffe7b0', 0.3);
}
// January: the hospital window shows snow (the base set has the August ipê tree)
{ const _setHospital = setHospital; setHospital = function (o = {}) { _setHospital(o); cbWindow(640, 250, 340, 320, (x, y, w, h) => snowView(x, y, w, h, {}), {}); }; }
