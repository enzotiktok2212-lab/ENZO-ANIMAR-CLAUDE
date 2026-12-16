// ===================== maps, cities, interiors, cosmic =====================
function parchment() {
  ctx.fillStyle = rg(540, 900, 200, 1300, [[0, '#e9d9b4'], [0.7, '#cdb486'], [1, '#8a6a3e']]); ctx.fillRect(-600, -600, W + 1200, H + 1200);
  const r = RNG(41); for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(120,80,40,${0.04 + r() * 0.05})`; ell(r() * (W + 800) - 400, r() * (H + 800) - 400, 40 + r() * 160, 20 + r() * 90); ctx.fill(); }
}
// rough Europe (stylised) — coordinates on a 1080x1920 map page
const EUROPE = [[90, 900], [160, 760], [260, 700], [300, 600], [380, 560], [420, 470], [520, 430], [560, 330], [660, 260], [760, 280], [800, 380], [900, 360], [1000, 420], [1100, 420], [1180, 520], [1180, 1250], [1000, 1300], [930, 1240], [880, 1300], [820, 1380], [760, 1300], [700, 1350], [640, 1250], [600, 1320], [540, 1460], [470, 1380], [500, 1240], [430, 1200], [360, 1250], [300, 1180], [200, 1230], [120, 1180], [140, 1060], [80, 1000]];
const BRITAIN = [[200, 600], [250, 520], [300, 560], [280, 660], [310, 740], [240, 780], [200, 720]];
SETS.mapEurope = (o = {}) => {
  setLight({ key: [-0.6, -0.8], keyC: '#fff0d0', rim: [0.8, -0.4], rimC: '#ffffff', amb: '#a09070', ambK: 0.2, rimK: 0 });
  parchment();
  ctx.save(); ctx.translate(0, 120);
  for (const poly of [EUROPE, BRITAIN]) { smoothPath(poly, true, 0.6); ctx.fillStyle = '#d9c597'; ctx.fill(); ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 5; ctx.stroke(); }
  // country borders (dashed)
  ctx.setLineDash([12, 10]); ctx.strokeStyle = 'rgba(106,74,42,0.6)'; ctx.lineWidth = 3;
  for (const ln of [[[520, 430], [560, 700], [500, 900]], [[760, 280], [720, 600], [780, 900], [700, 1100]], [[1000, 420], [940, 700], [1000, 1000]], [[560, 700], [900, 760]], [[500, 900], [1100, 950]]]) { P(ln, false); ctx.stroke(); }
  ctx.setLineDash([]);
  // Latveria (fictional, between Hungary & Serbia in the comics) — highlighted
  const LV = [[790, 900], [850, 880], [880, 930], [860, 990], [800, 1000], [775, 950]];
  const pulse = 0.5 + 0.5 * Math.sin(T * 5);
  smoothPath(LV, true, 0.6); ctx.fillStyle = rgba(DOOM.green, 0.75 + 0.2 * pulse); ctx.fill(); ctx.strokeStyle = '#123d1d'; ctx.lineWidth = 5; ctx.stroke(); glow(830, 940, 160, '#4fff8a', 0.3 * pulse);
  ctx.restore();
  // compass rose
  ctx.save(); ctx.translate(180, 1560); ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 3; ell(0, 0, 70, 70); ctx.stroke(); ctx.fillStyle = '#6a4a2a'; P([[0, -90], [14, 0], [0, 90], [-14, 0]]); ctx.fill(); P([[-90, 0], [0, 14], [90, 0], [0, -14]]); ctx.fill(); ctx.restore();
  if (o.lens) { const lx = 830, ly = 1060, R = 170 + 10 * Math.sin(T * 2); ctx.save(); ctx.lineWidth = 22; ctx.strokeStyle = '#2a1a10'; ell(lx, ly, R, R); ctx.stroke(); ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(lx + R * 0.72, ly + R * 0.72); ctx.lineTo(lx + R * 1.6, ly + R * 1.6); ctx.stroke(); ctx.fillStyle = 'rgba(200,230,255,0.15)'; ell(lx, ly, R, R); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ell(lx - R * 0.35, ly - R * 0.4, R * 0.3, R * 0.15, -0.6); ctx.fill(); ctx.restore(); }
  return 2400;
};
// world map for the flight (stylised continents)
const NAM = [[60, 600], [160, 480], [330, 470], [420, 540], [400, 640], [330, 700], [300, 800], [240, 860], [160, 800], [110, 700]];
const SAM = [[290, 880], [360, 900], [400, 1000], [360, 1160], [320, 1220], [300, 1100], [270, 960]];
const EUR = [[500, 520], [600, 470], [680, 500], [660, 600], [580, 640], [520, 620]];
const AFR = [[520, 680], [640, 670], [700, 760], [680, 900], [620, 1020], [580, 980], [540, 820]];
const ASIA = [[680, 470], [900, 440], [1040, 520], [1020, 680], [900, 720], [800, 700], [700, 620]];
SETS.worldMap = (o = {}) => {
  setLight({ key: [-0.6, -0.8], keyC: '#fff0d0', rim: [0.8, -0.4], rimC: '#ffffff', amb: '#a09070', ambK: 0.2, rimK: 0 });
  parchment();
  ctx.save(); ctx.translate(0, 200);
  for (const poly of [NAM, SAM, EUR, AFR, ASIA]) { smoothPath(poly, true, 0.7); ctx.fillStyle = '#d4bf8e'; ctx.fill(); ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 4; ctx.stroke(); }
  const A = [620, 590], B = [300, 560], u = o.u ?? clamp(ST / 1.6);
  ctx.setLineDash([16, 12]); ctx.strokeStyle = '#b0201e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(...A);
  const c = [460, 380]; for (let i = 1; i <= 30 * u; i++) { const t = i / 30; ctx.lineTo((1 - t) * (1 - t) * A[0] + 2 * (1 - t) * t * c[0] + t * t * B[0], (1 - t) * (1 - t) * A[1] + 2 * (1 - t) * t * c[1] + t * t * B[1]); } ctx.stroke(); ctx.setLineDash([]);
  const t = EZ.io(u), px = (1 - t) * (1 - t) * A[0] + 2 * (1 - t) * t * c[0] + t * t * B[0], py = (1 - t) * (1 - t) * A[1] + 2 * (1 - t) * t * c[1] + t * t * B[1];
  for (const [p, l] of [[A, 'LATVÉRIA'], [B, 'NOVA YORK']]) { ctx.fillStyle = '#b0201e'; ell(p[0], p[1], 12, 12); ctx.fill(); }
  ctx.save(); ctx.translate(px, py); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]) + Math.PI * (t < 0.5 ? -0.15 : 0.15)); ctx.fillStyle = '#2a2a33'; P([[34, 0], [-20, -8], [-30, 0], [-20, 8]]); ctx.fill(); P([[6, 0], [-10, -34], [-16, -34], [-8, 0], [-16, 34], [-10, 34]]); ctx.fill(); ctx.restore();
  ctx.restore();
  return 2400;
};
// ---------- city & university ----------
function skyline(y, c, seed, n = 18, hmax = 600, lit = 0.5, w0 = 60) {
  const r = RNG(seed); let x = -400;
  while (x < W + 400) { const w = w0 + r() * 110, h = 140 + r() * hmax; ctx.fillStyle = lg(x, 0, x + w, 0, [[0, shade(c, 0.1)], [1, shade(c, -0.25)]]); ctx.fillRect(x, y - h, w, h);
    for (let yy = y - h + 20; yy < y - 20; yy += 34) for (let xx = x + 10; xx < x + w - 14; xx += 24) { if (r() < lit) { ctx.fillStyle = r() < 0.5 ? 'rgba(255,214,140,0.85)' : 'rgba(255,240,200,0.6)'; ctx.fillRect(xx, yy, 12, 18); } }
    if (r() < 0.2) { ctx.fillStyle = shade(c, -0.1); ctx.fillRect(x + w / 2 - 4, y - h - 90, 8, 90); glow(x + w / 2, y - h - 92, 16, '#ff4a3a', 0.7); }
    x += w + 6; }
}
SETS.dorm = (o = {}) => {
  setLight({ key: [-0.8, -0.3], keyC: '#ffd59a', rim: [0.8, -0.5], rimC: '#7aa8ff', amb: '#4a4a62', ambK: 0.4 });
  ctx.fillStyle = lg(0, -400, 0, 1500, [[0, '#3a3040'], [1, '#2a2230']]); ctx.fillRect(-500, -500, W + 1000, 2100);
  // wallpaper stripes + window to NYC night
  for (let x = -500; x < W + 500; x += 60) { ctx.fillStyle = 'rgba(255,255,255,0.03)'; ctx.fillRect(x, -500, 26, 2000); }
  ctx.save(); rrect(560, 260, 440, 640, 8); ctx.clip(); sky([[0, '#0a0e22'], [1, '#2a2a4a']], 260, 900); skyline(900, '#141826', 5, 10, 400, 0.4, 40); ctx.restore();
  ctx.strokeStyle = '#2a1a14'; ctx.lineWidth = 20; ctx.strokeRect(560, 260, 440, 640); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(780, 260); ctx.lineTo(780, 900); ctx.moveTo(560, 580); ctx.lineTo(1000, 580); ctx.stroke();
  // pennant & bookshelf
  ctx.fillStyle = '#7a1a22'; P([[100, 300], [380, 340], [100, 380]]); ctx.fill();
  ctx.fillStyle = '#3a2416'; ctx.fillRect(60, 520, 360, 20); ctx.fillRect(60, 700, 360, 20);
  const r = RNG(3); for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) { ctx.fillStyle = ['#7a2a2a', '#2a4a7a', '#3a6a3a', '#8a7a3a'][Math.floor(r() * 4)]; ctx.fillRect(70 + i * 38, (k ? 700 : 520) - 110 + r() * 20, 30, 110); }
  ground(1300, '#4a3628', '#2a1c14');
  for (let i = 0; i < 10; i++) { ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-500, 1300 + i * i * 9); ctx.lineTo(W + 500, 1300 + i * i * 9); ctx.stroke(); }
  // desk lamp
  ctx.fillStyle = '#3a2416'; ctx.fillRect(700, 1180, 420, 30); ctx.fillStyle = '#2a2a2a'; ctx.fillRect(1000, 1060, 10, 120); P([[960, 1060], [1060, 1060], [1040, 1020], [980, 1020]]); ctx.fill(); glow(1010, 1080, 300, '#ffd59a', 0.4);
  return 1720;
};
SETS.lab = (o = {}) => {
  const on = o.on ?? 1;
  setLight({ key: [0.7, -0.5], keyC: '#9affc0', rim: [-0.8, -0.4], rimC: '#7ad0ff', amb: '#2a3a40', ambK: 0.5, keyK: 1.1 });
  ctx.fillStyle = '#0c1214'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
  stoneWall(-500, -300, W + 1000, 1650, { c: '#2e3438', seed: 14, bw: 160, bh: 80 });
  // pipes & cables
  for (let i = 0; i < 4; i++) { ctx.fillStyle = lg(0, 120 + i * 50, 0, 150 + i * 50, [[0, '#6a7078'], [1, '#2a2e34']]); ctx.fillRect(-500, 120 + i * 60, W + 1000, 28); }
  // the machine: big ring portal with coils
  const mx = 700, my = 900;
  for (const cx of [380, 1020]) { ctx.fillStyle = lg(cx - 40, 0, cx + 40, 0, [[0, '#4a3a2a'], [0.5, '#c88a4a'], [1, '#4a3a2a']]); ctx.fillRect(cx - 34, 760, 68, 560); for (let k = 0; k < 10; k++) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(cx - 34, 780 + k * 52, 68, 10); } ell(cx, 740, 60, 60); ctx.fillStyle = '#8a9aa8'; ctx.fill(); glow(cx, 740, 120, '#7ad0ff', 0.4 * on); }
  mat(() => { ctx.beginPath(); ctx.arc(mx, my, 300, 0, TAU); ctx.arc(mx, my, 220, 0, TAU, true); }, '#5a6470', 'metal', { bb: [mx - 300, my - 300, mx + 300, my + 300], lw: 4 });
  for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; rivet(mx + Math.cos(a) * 260, my + Math.sin(a) * 260, 10); }
  ctx.save(); ell(mx, my, 220, 220); ctx.clip(); ctx.fillStyle = rg(mx, my, 0, 230, [[0, rgba('#d0ffe0', 0.9 * on)], [0.5, rgba('#3aff8a', 0.5 * on)], [1, rgba('#0a3a2a', 0.9)]]); ctx.fillRect(mx - 230, my - 230, 460, 460);
  for (let k = 0; k < 4; k++) { ctx.strokeStyle = rgba('#e0fff0', 0.4 * on); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(mx, my, 60 + k * 40 + ((T * 80) % 40), 0, TAU); ctx.stroke(); } ctx.restore();
  glow(mx, my, 600, '#3aff8a', 0.35 * on);
  if (on > 0.5) { bolt([380, 740], [mx - 200, my - 120], '#bff0ff', 4, 3, 0.8); bolt([1020, 740], [mx + 210, my - 100], '#bff0ff', 4, 5, 0.8); }
  // console with screens
  mat([[60, 1180], [380, 1180], [400, 1380], [40, 1380]], '#3a4048', 'metal', { lw: 3 });
  for (let i = 0; i < 3; i++) { ctx.fillStyle = '#0a2a1a'; ctx.fillRect(80 + i * 100, 1200, 84, 60); ctx.strokeStyle = '#3aff8a'; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 0; x < 84; x += 4) ctx.lineTo(80 + i * 100 + x, 1230 + Math.sin(x * 0.2 + T * 6 + i) * 16); ctx.stroke(); }
  ground(1380, '#2a3034', '#0e1214');
  fog(1400, 200, '#3a8a6a', 0.12, 9);
  return 1720;
};
SETS.classroom = (o = {}) => {
  setLight({ key: [-0.8, -0.5], keyC: '#fff0d0', rim: [0.8, -0.4], rimC: '#a0c0ff', amb: '#5a5a6a', ambK: 0.35 });
  ctx.fillStyle = lg(0, -400, 0, 1400, [[0, '#5a4a3e'], [1, '#3a2e26']]); ctx.fillRect(-500, -500, W + 1000, 2000);
  // chalkboard with equations; one circled in red
  mat([[60, 320], [1020, 320], [1020, 1020], [60, 1020]], '#2a4a3a', 'cloth', { lw: 0, spec: false, ao: false, tex: () => { const r = RNG(5); ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let i = 0; i < 30; i++) { ell(100 + r() * 880, 360 + r() * 620, 80, 20); ctx.fill(); } } });
  ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 26; ctx.strokeRect(60, 320, 960, 700);
  ctx.fillStyle = 'rgba(240,240,230,0.92)'; ctx.font = '600 56px serif'; ctx.textAlign = 'left';
  ['Ψ(t) = Σ ∫ ω·e^{iθ} dt', 'E_alma = k · ∇²φ', 'λ = h / (m·v) ≈ 0', 'Δ = 3,14 ÷ 0'].forEach((l, i) => ctx.fillText(l, 120, 450 + i * 150));
  const hi = clamp((ST - (o.circleAt ?? 0.5)) / 0.5);
  if (hi > 0) { ctx.strokeStyle = '#e83a2a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(330, 885, 250, 70, -0.04, -Math.PI / 2, -Math.PI / 2 + TAU * EZ.o3(hi)); ctx.stroke(); if (hi > 0.9) { ctx.fillStyle = '#e83a2a'; ctx.font = '900 64px Arch'; ctx.fillText('ERRO!', 700, 900); } }
  ground(1300, '#5a4030', '#2a1c14');
  return 1720;
};
SETS.campus = (o = {}) => {
  setLight({ key: [-0.7, -0.6], keyC: '#ffe8c0', rim: [0.8, -0.4], rimC: '#c0d8ff', amb: '#6a7090', ambK: 0.35 });
  sky([[0, '#6a8ac0'], [1, '#d8c8b8']], -500, 1300);
  cloudBank(300, '#ffffff', 0.5, 4);
  // neo-classical building with columns
  ctx.fillStyle = lg(0, 520, 0, 1300, [[0, '#d8d0c0'], [1, '#a8a090']]); ctx.fillRect(40, 640, 1000, 680);
  ctx.fillStyle = '#e8e0d0'; P([[0, 650], [540, 420], [1080, 650]]); ctx.fill(); ctx.strokeStyle = '#8a8070'; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 7; i++) pillar(110 + i * 143, 680, 1300, 64, '#d8d0c0');
  ctx.fillStyle = '#5a5040'; ctx.font = '900 54px serif'; ctx.textAlign = 'center'; ctx.fillText('UNIVERSITAS', 540, 610);
  for (let k = 0; k < 4; k++) { ctx.fillStyle = shade('#c0b8a8', -k * 0.06); ctx.fillRect(0 - k * 40, 1300 + k * 34, W + k * 80, 34); }
  ground(1436, '#6a8a4a', '#3a5a2a');
  return 1720;
};
SETS.corridor = (o = {}) => {
  setLight({ key: [-0.6, -0.8], keyC: '#ffe0b0', rim: [0.8, -0.4], rimC: '#a0b8ff', amb: '#4a4040', ambK: 0.4 });
  ctx.fillStyle = lg(0, -400, 0, 1500, [[0, '#4a3a30'], [1, '#2a2018']]); ctx.fillRect(-500, -500, W + 1000, 2000);
  for (let x = -500; x < W + 500; x += 180) { ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x, 900, 6, 500); }
  ctx.fillStyle = '#3a2a20'; ctx.fillRect(-500, 880, W + 1000, 24);
  // tall wooden door with a brass plate
  mat([[300, 260], [780, 260], [780, 1400], [300, 1400]], '#5a3a22', 'leather', { lw: 4, spec: false, tex: () => { ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 6; ctx.strokeRect(350, 320, 380, 440); ctx.strokeRect(350, 820, 380, 520); } });
  ell(720, 880, 20, 20); ctx.fillStyle = '#c9a13a'; ctx.fill();
  mat([[400, 420], [680, 420], [680, 560], [400, 560]], '#d9b14a', 'gold', { lw: 3 });
  ctx.fillStyle = '#2a1a08'; ctx.font = '900 96px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('DR.', 540, 494);
  ground(1400, '#3a2a1e', '#1a120c');
  flame(140, 600, 0.6, 3); flame(940, 600, 0.6, 4);
  return 1740;
};
SETS.tibet = (o = {}) => {
  setLight({ key: [0.8, -0.4], keyC: '#ffd0a0', rim: [-0.8, -0.4], rimC: '#c0d8ff', amb: '#7080a8', ambK: 0.4 });
  sky([[0, '#2a3a6a'], [0.6, '#d09a8a'], [1, '#f0c8a0']], -500, 1200);
  sun(860, 640, 56, '#ffd0a0');
  ridge(900, 700, '#5a6488', 31, { grad: true, snow: '#fff4ea', jag: 120, step: 90, lit: [1080, 300], litA: 0.3 });
  ridge(1150, 380, '#6a7098', 32, { grad: true, snow: '#fff8f0', jag: 60 });
  // monastery on a ledge
  ctx.save(); ctx.translate(250, 1180);
  ctx.fillStyle = '#e8e0d4'; ctx.fillRect(-200, -260, 400, 260); ctx.fillStyle = '#8a1a1a'; ctx.fillRect(-200, -300, 400, 46); ctx.fillStyle = '#d4a83a'; P([[-60, -300], [60, -300], [0, -380]]); ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = '#3a2416'; ctx.fillRect(-170 + i * 100, -200, 40, 70); }
  ctx.restore();
  // prayer flags
  ctx.strokeStyle = '#3a2a20'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-100, 900); ctx.quadraticCurveTo(500, 1060, 1180, 880); ctx.stroke();
  const fc = ['#2a5ac8', '#f2f2f2', '#c82a2a', '#2a9a4a', '#e8c02a'];
  for (let i = 0; i < 16; i++) { const u = (i + 0.5) / 16, x = lerp(-100, 1180, u), y = lerp(900, 880, u) + Math.sin(Math.PI * u) * 85, sw = Math.sin(T * 4 + i) * 6; ctx.fillStyle = fc[i % 5]; P([[x - 22, y], [x + 22, y], [x + 22 + sw, y + 56], [x - 22 + sw, y + 56]]); ctx.fill(); }
  ground(1330, '#eae4f0', '#a8a8c0');
  particles('snow', 60, 12, { wind: 0.8, speed: 0.6 });
  return 1720;
};
SETS.forge = (o = {}) => {
  const heat = o.heat ?? 1;
  setLight({ key: [0.6, 0.3], keyC: '#ff8a3a', rim: [-0.8, -0.4], rimC: '#ffb067', amb: '#3a2020', ambK: 0.55, keyK: 1.3 });
  ctx.fillStyle = '#140a08'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
  stoneWall(-500, -300, W + 1000, 1700, { c: '#3a2a26', seed: 21, bw: 150, bh: 76 });
  // hearth with fire
  ctx.fillStyle = '#1a0e0a'; gothicArch(820, 700, 380, 600); ctx.fill();
  ctx.save(); gothicArch(820, 700, 380, 600); ctx.clip(); ctx.fillStyle = rg(820, 1250, 20, 380, [[0, '#ffe08a'], [0.3, '#ff7a1a'], [1, '#3a0a04']]); ctx.fillRect(600, 700, 440, 620); ctx.restore();
  flame(760, 1290, 2.5, 3); flame(880, 1295, 2.2, 4); glow(820, 1150, 700, '#ff6a1a', 0.45 * heat);
  // tools on the wall
  ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 12; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(100 + i * 90, 380); ctx.lineTo(100 + i * 90, 640); ctx.stroke(); }
  ground(1380, '#2a1c16', '#0e0806');
  // anvil
  mat([[220, 1420], [560, 1420], [600, 1380], [640, 1360], [540, 1330], [240, 1330], [180, 1360]], '#3a3a42', 'metal', { lw: 3 });
  mat([[300, 1420], [480, 1420], [500, 1560], [280, 1560]], '#2a2a30', 'metal', { lw: 3 });
  particles('embers', 70, 14, { speed: 1.4 });
  return 1720;
};
SETS.town = (o = {}) => {
  setLight({ key: [-0.7, -0.6], keyC: '#ffe8c0', rim: [0.8, -0.4], rimC: '#c0e0ff', amb: '#6a7a90', ambK: 0.32 });
  sky([[0, '#4a7ac0'], [1, '#e0d0c0']], -500, 1200); cloudBank(260, '#ffffff', 0.5, 7);
  castle(820, 720, 0.6, '#3a4048', '#ffcf7a');
  // half-timbered houses
  const hc = ['#e8d8b8', '#d8c0a0', '#e0c8c0', '#c8d0c0'];
  for (let i = 0; i < 6; i++) { const x = -160 + i * 230, h = 420 + (i % 3) * 80, y = 1250; ctx.fillStyle = hc[i % 4]; ctx.fillRect(x, y - h, 210, h); ctx.strokeStyle = '#4a2e1a'; ctx.lineWidth = 10; ctx.strokeRect(x, y - h, 210, h); ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x + 210, y - h / 2); ctx.moveTo(x + 210, y - h); ctx.lineTo(x, y - h / 2); ctx.stroke(); ctx.fillStyle = '#7a2a1a'; P([[x - 20, y - h], [x + 105, y - h - 150], [x + 230, y - h]]); ctx.fill(); ctx.fillStyle = '#ffd98a'; ctx.fillRect(x + 70, y - h * 0.4, 70, 80); }
  // green Latverian flags
  for (const x of [120, 960]) { ctx.fillStyle = '#3a3a3a'; ctx.fillRect(x - 5, 520, 10, 760); banner(x + 60, 540, 110, 200, DOOM.green, 'doom', x); }
  // cobblestones
  ground(1250, '#8a8070', '#4a4238'); const r = RNG(9); for (let i = 0; i < 220; i++) { const y = 1260 + Math.pow(r(), 1.6) * 700, x = r() * (W + 400) - 200, s = (y - 1200) / 30; ctx.fillStyle = `rgba(60,50,40,${0.25 + r() * 0.2})`; ell(x, y, s * 1.6, s * 0.6); ctx.fill(); }
  // Doom statue
  if (o.statue !== false) { ctx.fillStyle = '#8a8a90'; ctx.fillRect(470, 950, 140, 300); ctx.fillStyle = '#9a9aa0'; ctx.fillRect(450, 930, 180, 30); }
  return 1720;
};
SETS.nyc = (o = {}) => {
  setLight({ key: [0.7, -0.5], keyC: '#ffc890', rim: [-0.8, -0.4], rimC: '#a0c8ff', amb: '#5a5a80', ambK: 0.4 });
  sky([[0, '#1a2448'], [0.6, '#8a5a7a'], [1, '#f0a070']], -500, 1300);
  skyline(1250, '#2a3048', 3, 18, 500, 0.35, 70);
  // the tall tower with a big "4"
  const tx = 700; ctx.fillStyle = lg(tx - 110, 0, tx + 110, 0, [[0, '#4a5a80'], [0.5, '#8aa0c8'], [1, '#2a3450']]); ctx.fillRect(tx - 110, 80, 220, 1200); P([[tx - 110, 80], [tx, -60], [tx + 110, 80]]); ctx.fill();
  for (let y = 120; y < 1240; y += 40) { ctx.fillStyle = 'rgba(255,230,170,0.6)'; ctx.fillRect(tx - 90, y, 180, 14); }
  ell(tx, 260, 70, 70); ctx.fillStyle = '#2456b8'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = '900 90px Arch'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('4', tx, 266); glow(tx, 260, 200, '#5a9aff', 0.5);
  skyline(1350, '#1a1e30', 8, 18, 260, 0.45, 90);
  ground(1340, '#2a2a34', '#121218');
  return 1720;
};
SETS.hospital = (o = {}) => {
  setLight({ key: [-0.4, -0.9], keyC: '#e8f4ff', rim: [0.8, -0.4], rimC: '#9adfff', amb: '#5a7080', ambK: 0.35 });
  ctx.fillStyle = lg(0, -400, 0, 1500, [[0, '#9ab8c0'], [1, '#5a7880']]); ctx.fillRect(-500, -500, W + 1000, 2000);
  for (let x = -500; x < W + 500; x += 160) { ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(x, -500, 80, 2000); }
  // surgical lamp
  ctx.fillStyle = '#d8e0e4'; ell(380, 180, 220, 70); ctx.fill(); glow(380, 220, 400, '#ffffff', 0.5); shaft(380, 220, 300, 380, 1500, 700, '#ffffff', 0.12);
  // monitor with heartbeat
  ctx.fillStyle = '#1a2024'; rrect(780, 420, 240, 180, 12); ctx.fill(); ctx.strokeStyle = o.flat ? '#ff4a3a' : '#3aff8a'; ctx.lineWidth = 4; ctx.beginPath();
  for (let x = 0; x < 220; x += 4) { const ph = (x / 220 + T * 0.8) % 1; const yv = o.flat ? 0 : (ph > 0.45 && ph < 0.5 ? -60 : ph > 0.5 && ph < 0.53 ? 40 : 0); ctx.lineTo(790 + x, 510 + yv); } ctx.stroke();
  ctx.fillStyle = '#c0c8cc'; ctx.fillRect(895, 600, 10, 700);
  ground(1360, '#c8d4d8', '#8a989c');
  return 1720;
};
SETS.battleworld = (o = {}) => {
  setLight({ key: [0.0, -1], keyC: '#ffe0a0', rim: [0.8, -0.4], rimC: '#b08aff', amb: '#4a3a6a', ambK: 0.45 });
  sky([[0, '#0a0614'], [0.5, '#2a1440'], [1, '#6a3a2a']]); stars(260, 22, 1200);
  // patchwork planet: tiles of different worlds
  const cx = 540, cy = 1900, R = 900;
  ctx.save(); ell(cx, cy, R, R); ctx.clip();
  const cols = ['#3a7a3a', '#c8a050', '#5a8ac0', '#8a3a2a', '#e8e8f0', '#6a4a8a', '#3a5a3a', '#c86a2a'], r = RNG(8);
  for (let i = -6; i < 7; i++) for (let j = -2; j < 8; j++) { ctx.fillStyle = cols[Math.floor(r() * cols.length)]; P([[cx + i * 160 + (j % 2) * 80, cy - R + j * 150], [cx + (i + 1) * 160 + (j % 2) * 80, cy - R + j * 150], [cx + (i + 1) * 160 + (j % 2) * 80 - 20, cy - R + (j + 1) * 150], [cx + i * 160 + (j % 2) * 80 - 20, cy - R + (j + 1) * 150]]); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 6; ctx.stroke(); }
  ctx.fillStyle = rg(cx + R * 0.3, cy + R * 0.2, R * 0.3, R * 1.2, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,10,0.8)']]); ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  ctx.restore(); glow(cx, cy - R, 700, '#b08aff', 0.3);
  // golden throne on top
  if (o.throne !== false) { ctx.save(); ctx.translate(540, 1080); mat([[-140, 0], [140, 0], [150, -520], [80, -620], [0, -660], [-80, -620], [-150, -520]], '#d4a83a', 'gold', { lw: 3, smooth: 0.3 }); mat([[-190, 0], [190, 0], [190, -200], [-190, -200]], '#c8982a', 'gold', { lw: 3 }); ctx.restore(); glow(540, 700, 500, '#ffd27a', 0.3); }
  return 1040;
};
SETS.vampire = (o = {}) => {
  setLight({ key: [0.6, -0.7], keyC: '#ff6a6a', rim: [-0.8, -0.4], rimC: '#ff4a5a', amb: '#3a1a2a', ambK: 0.55 });
  sky([[0, '#05020a'], [0.6, '#2a0a18'], [1, '#4a1020']], -500, 1400);
  moon(800, 320, 90, '#ff5a4a', '#ff2a2a');
  skyline(1300, '#14080e', 13, 18, 600, 0.12, 70);
  // bats
  const r = RNG(4); for (let i = 0; i < 26; i++) { const x = (r() * (W + 400) + T * 120 * (r() + 0.5)) % (W + 400) - 200, y = r() * 900 + Math.sin(T * 3 + i) * 30, w = 16 + r() * 18, fl = Math.sin(T * 18 + i) * 0.6; ctx.fillStyle = '#05020a'; P([[x, y], [x - w, y - w * fl], [x - w * 1.6, y + 4], [x - w * 0.4, y + 6], [x, y + 10], [x + w * 0.4, y + 6], [x + w * 1.6, y + 4], [x + w, y - w * fl]]); ctx.fill(); }
  ground(1300, '#1a0a10', '#05020a'); fog(1300, 260, '#5a1a2a', 0.3, 13);
  return 1720;
};
SETS.screens = (o = {}) => {   // a wall of screens / city square with giant displays
  setLight({ key: [0, -1], keyC: '#9affc0', rim: [0.8, -0.4], rimC: '#7affb0', amb: '#2a3a3a', ambK: 0.5 });
  sky([[0, '#05080a'], [1, '#0e1a18']]);
  const n = o.n ?? 3;
  for (let j = -1; j < 7; j++) for (let i = -1; i < n + 1; i++) {
    const w = 1080 / n, x = i * w, y = 120 + j * w * 0.75;
    ctx.fillStyle = '#05080a'; ctx.fillRect(x + 6, y + 6, w - 12, w * 0.75 - 12);
    ctx.save(); ctx.beginPath(); ctx.rect(x + 14, y + 14, w - 28, w * 0.75 - 28); ctx.clip();
    ctx.fillStyle = lg(0, y, 0, y + w * 0.75, [[0, '#0a3a24'], [1, '#04140c']]); ctx.fillRect(x, y, w, w * 0.75);
    // Doom's masked face on every screen
    const J = { s: w * 3.1, headC: [x + w / 2, y + w * 0.4], headA: 0, f: 1, hip: [x + w / 2, y + w * 2], lean: 0, p: POSE0 };
    doomHood(J, 'back'); doomMask(J, { eyes: 0.8 }); doomHood(J, 'front');
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let yy = y; yy < y + w; yy += 6) ctx.fillRect(x, yy, w, 2);
    ctx.restore(); glow(x + w / 2, y + w * 0.38, w * 0.6, '#3aff8a', 0.18);
  }
  return 2400;
};
SETS.hall = (o = {}) => {    // world leaders' assembly hall
  setLight({ key: [0, -1], keyC: '#a8ffd0', rim: [0.8, -0.4], rimC: '#7affb0', amb: '#2a3a4a', ambK: 0.45 });
  ctx.fillStyle = lg(0, -400, 0, 1500, [[0, '#0a1a24'], [1, '#14262e']]); ctx.fillRect(-500, -500, W + 1000, 2000);
  // giant screen with Doom
  ctx.fillStyle = '#020604'; ctx.fillRect(140, 160, 800, 620);
  ctx.save(); ctx.beginPath(); ctx.rect(160, 180, 760, 580); ctx.clip(); ctx.fillStyle = '#062a18'; ctx.fillRect(160, 180, 760, 580);
  const J = { s: 2300, headC: [540, 480], headA: 0, f: 1, hip: [540, 1600], lean: 0, p: POSE0 }; doomHood(J, 'back'); doomMask(J, { eyes: 0.9 }); doomHood(J, 'front');
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; for (let yy = 180; yy < 760; yy += 6) ctx.fillRect(160, yy, 760, 2); ctx.restore();
  glow(540, 470, 600, '#3aff8a', 0.25); shaft(540, 760, 760, 540, 1700, 1400, '#7affb0', 0.08);
  // tiered desks
  for (let k = 0; k < 3; k++) { const y = 1150 + k * 170; mat([[-300, y], [W + 300, y], [W + 300, y + 60], [-300, y + 60]], '#3a2a22', 'leather', { lw: 2, spec: false }); }
  ground(1600, '#1a1a20', '#08080c');
  return 1720;
};
SETS.ruins = (o = {}) => {
  setLight({ key: [0.8, -0.3], keyC: '#ff9a4a', rim: [-0.8, -0.4], rimC: '#ffcf8a', amb: '#4a2a2a', ambK: 0.5 });
  sky([[0, '#1a0a0a'], [0.6, '#5a2010'], [1, '#c84a1a']], -500, 1300);
  skyline(1250, '#1a0e0e', 21, 16, 500, 0.05, 80);
  ctx.fillStyle = 'rgba(30,20,20,0.6)'; for (let i = 0; i < 8; i++) { ell(-100 + i * 180, 500 + (i % 3) * 140, 260, 120); ctx.fill(); }
  // crossfire beams
  const t = T * 1.5; for (let i = 0; i < 4; i++) { const ph = (t + i * 0.37) % 1; if (ph < 0.25) { const a = ph / 0.25; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(i % 2 ? '#7affb0' : '#ff5a3a', 0.9 * (1 - a)); ctx.lineWidth = 12; ctx.shadowColor = i % 2 ? '#7affb0' : '#ff5a3a'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(i % 2 ? -200 : W + 200, 300 + i * 200); ctx.lineTo(i % 2 ? W + 200 : -200, 700 + i * 150); ctx.stroke(); ctx.restore(); } }
  ground(1300, '#3a2a24', '#120a08');
  for (let i = 0; i < 7; i++) mat([[i * 170 - 60, 1500 + (i % 2) * 60], [i * 170 - 20, 1400], [i * 170 + 60, 1420], [i * 170 + 90, 1520 + (i % 2) * 60]], '#4a3a34', 'metal', { lw: 2, spec: false });
  particles('embers', 80, 19, { speed: 1.2 }); fog(1300, 300, '#5a3a3a', 0.3, 21);
  return 1720;
};
SETS.cosmic = (o = {}) => {
  setLight({ key: [0, -1], keyC: '#fff0c8', rim: [0.8, -0.4], rimC: '#d0b0ff', amb: '#3a2a5a', ambK: 0.5 });
  sky([[0, '#030208'], [0.5, '#140a2a'], [1, '#05030a']]); stars(400, 33, H + 300);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = rg(540, 700, 0, 900, [[0, 'rgba(255,220,150,0.35)'], [0.5, 'rgba(160,80,255,0.15)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-400, -400, 1900, 2400); ctx.restore();
  if (o.tribunal !== false) tribunal(540, 1300, o.k ?? 1);
  return 1820;
};
// the most powerful being in the universe: a colossal, hooded cosmic judge with three faces
function tribunal(x, y, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  glow(0, -700, 900, '#ffd27a', 0.35);
  mat([[-520, 600], [-420, -200], [-300, -620], [-150, -880], [0, -940], [150, -880], [300, -620], [420, -200], [520, 600]], '#2a1a40', 'cloth', { smooth: 0.6, lw: 3, tex: () => { for (let i = -3; i <= 3; i++) crease([[i * 60, -700], [i * 100, 0], [i * 150, 600]], 0.35, 14); ctx.fillStyle = lg(0, -900, 0, 600, [[0, 'rgba(255,210,120,0.25)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-600, -1000, 1200, 1600); } });
  // three faces in the hood's darkness
  ctx.fillStyle = '#05030a'; ell(0, -680, 190, 230); ctx.fill();
  for (const [fx, sc] of [[-110, 0.75], [110, 0.75], [0, 1]]) { const c = [fx, -690 + (sc < 1 ? 20 : 0)]; ctx.fillStyle = rg(c[0], c[1], 0, 90 * sc, [[0, '#fff4d0'], [0.6, '#d8b060'], [1, 'rgba(120,80,20,0)']]); ell(c[0], c[1], 70 * sc, 92 * sc); ctx.fill(); ctx.fillStyle = '#3a2408'; ell(c[0] - 24 * sc, c[1] - 10, 12 * sc, 6 * sc); ctx.fill(); ell(c[0] + 24 * sc, c[1] - 10, 12 * sc, 6 * sc); ctx.fill(); ctx.fillRect(c[0] - 18 * sc, c[1] + 40 * sc, 36 * sc, 4); }
  // vast hands
  for (const s0 of [-1, 1]) mat([[s0 * 380, -60], [s0 * 520, -120], [s0 * 600, -60], [s0 * 560, 60], [s0 * 420, 40]], '#e8c880', 'gold', { smooth: 0.6, lw: 3 });
  ctx.restore();
}
SETS.cinema = (o = {}) => {
  setLight({ key: [0, -1], keyC: '#a0c8ff', rim: [0.8, -0.4], rimC: '#7affb0', amb: '#1a1a2a', ambK: 0.5 });
  ctx.fillStyle = '#05050a'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
  // red curtains
  for (const s0 of [-1, 1]) { ctx.fillStyle = lg(0, 0, 200, 0, [[0, '#5a0a10'], [1, '#2a0408']]); ctx.save(); if (s0 > 0) { ctx.translate(W, 0); ctx.scale(-1, 1); } for (let i = 0; i < 4; i++) { ctx.fillStyle = lg(i * 45, 0, i * 45 + 45, 0, [[0, '#3a0408'], [0.5, '#8a1a22'], [1, '#3a0408']]); ctx.fillRect(i * 45 - 60, 0, 48, 1400); } ctx.restore(); }
  // the screen: the film's scene
  const sx = 120, sy = 160, sw = 840, sh = 600;
  ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip();
  if (o.screen) o.screen(sx, sy, sw, sh); else { ctx.fillStyle = '#0a1a10'; ctx.fillRect(sx, sy, sw, sh); }
  ctx.restore(); glow(540, 460, 800, '#7affb0', 0.18); shaft(540, 120, 120, 540, 760, 900, '#e0f0ff', 0.06);
  // audience silhouettes (backs of heads & seats)
  for (let row = 0; row < 4; row++) for (let i = -1; i < 9; i++) { const x = i * 140 + (row % 2) * 70, y = 1100 + row * 230, s = 1 + row * 0.25; ctx.fillStyle = '#0a0a10'; ell(x, y, 46 * s, 56 * s); ctx.fill(); ctx.fillRect(x - 60 * s, y + 40 * s, 120 * s, 200); ctx.fillStyle = 'rgba(120,255,170,0.12)'; ell(x - 10, y - 20 * s, 30 * s, 18 * s); ctx.fill(); }
  return 2400;
};
// the movie scene on the screen: Doom with an army of giant robots vs heroes
function sentinel(x, y, s, a = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  mat([[-70, 0], [-50, -420], [50, -420], [70, 0]], '#7a3a8a', 'metal', { lw: 3 });
  mat([[-150, -420], [150, -420], [130, -760], [-130, -760]], '#8a4a9a', 'metal', { lw: 3 });
  mat([[-90, -760], [90, -760], [80, -920], [-80, -920]], '#a07ab0', 'metal', { lw: 3, smooth: 0.3 });
  glow(-30, -850, 60, '#ffef7a', 0.8); glow(30, -850, 60, '#ffef7a', 0.8);
  ctx.restore();
}
