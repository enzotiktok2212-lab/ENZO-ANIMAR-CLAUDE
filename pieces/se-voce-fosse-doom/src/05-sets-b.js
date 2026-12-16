// ===================== outdoor helpers =====================
function sky(stops, y0 = -600, y1 = H) { ctx.fillStyle = lg(0, y0, 0, y1, stops); ctx.fillRect(-800, y0, W + 1600, y1 - y0 + 800); }
function stars(n = 200, seed = 1, y1 = H * 0.6, a = 1) { const r = RNG(seed); for (let i = 0; i < n; i++) { const x = r() * (W + 1200) - 600, y = r() * (y1 + 600) - 600, s = r() * 2.4 + 0.4, tw = 0.6 + 0.4 * Math.sin(T * 3 + i); ctx.fillStyle = `rgba(255,255,255,${a * tw * (0.4 + r() * 0.6)})`; ell(x, y, s, s); ctx.fill(); if (s > 2.3) glow(x, y, 12, '#cfe0ff', 0.4 * a); } }
function moon(x, y, r, c = '#f3efe0', glowC = '#9fb8ff') { glow(x, y, r * 6, glowC, 0.35); ctx.fillStyle = rg(x - r * 0.3, y - r * 0.3, 0, r * 1.2, [[0, '#ffffff'], [0.6, c], [1, shade(c, -0.25)]]); ell(x, y, r, r); ctx.fill(); ctx.fillStyle = 'rgba(120,120,140,0.25)'; for (const [dx, dy, rr] of [[-0.3, -0.1, 0.22], [0.25, 0.3, 0.15], [0.1, -0.4, 0.1]]) { ell(x + dx * r, y + dy * r, rr * r, rr * r); ctx.fill(); } }
function sun(x, y, r, c = '#ffd27a') { glow(x, y, r * 9, c, 0.55); ctx.fillStyle = rg(x, y, 0, r, [[0, '#fffbe8'], [0.7, c], [1, rgba(c, 0.6)]]); ell(x, y, r, r); ctx.fill(); }
// mountain ridge layer with snow caps
function ridge(y, amp, c, seed = 1, o = {}) {
  const r = RNG(seed), pts = [[-800, H + 800]], step = o.step || 120; let x = -800;
  const peaks = []; while (x <= W + 800) { const h = y - (noise1(x / (o.scale || 380), seed) * 0.5 + 0.5) * amp - (o.jag ? r() * o.jag : 0); pts.push([x, h]); peaks.push([x, h]); x += step; }
  pts.push([W + 800, H + 800]);
  ctx.fillStyle = o.grad ? lg(0, y - amp, 0, y + (o.depth || 400), [[0, shade(c, 0.12)], [1, shade(c, -0.25)]]) : c; P(pts); ctx.fill();
  if (o.snow) { ctx.fillStyle = rgba(o.snow, o.snowA ?? 0.9); for (let i = 1; i < peaks.length - 1; i++) { const p = peaks[i], a = peaks[i - 1], b = peaks[i + 1]; if (p[1] < a[1] && p[1] < b[1] && p[1] < y - amp * 0.45) { P([p, mix2(p, a, 0.35), [lerp(p[0], a[0], 0.2), lerp(p[1], a[1], 0.55)], [p[0], p[1] + (y - p[1]) * 0.18], [lerp(p[0], b[0], 0.22), lerp(p[1], b[1], 0.5)], mix2(p, b, 0.35)]); ctx.fill(); } } }
  if (o.lit) { ctx.save(); P(pts); ctx.clip(); ctx.fillStyle = lg(o.lit[0], 0, o.lit[1], 0, [[0, rgba(o.litC || '#ffd9a0', o.litA ?? 0.25)], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-800, y - amp, W + 1600, amp + 900); ctx.restore(); }
}
function pine(x, y, h, c = '#1e3326', snow) {
  const w = h * 0.36; ctx.fillStyle = shade(c, -0.4); ctx.fillRect(x - h * 0.025, y - h * 0.12, h * 0.05, h * 0.12);
  for (let k = 0; k < 4; k++) { const yy = y - h * 0.1 - k * h * 0.22, ww = w * (1 - k * 0.2); ctx.fillStyle = lg(x - ww, 0, x + ww, 0, [[0, shade(c, 0.12)], [0.5, c], [1, shade(c, -0.35)]]); P([[x, yy - h * 0.34], [x + ww, yy], [x - ww, yy]]); ctx.fill(); if (snow) { ctx.fillStyle = rgba(snow, 0.85); P([[x, yy - h * 0.34], [x + ww * 0.45, yy - h * 0.18], [x + ww * 0.1, yy - h * 0.15], [x - ww * 0.4, yy - h * 0.2]]); ctx.fill(); } }
}
function forest(y, h, n, c, seed, snow, x0 = -400, x1 = W + 400) { const r = RNG(seed); const L = []; for (let i = 0; i < n; i++) L.push([lerp(x0, x1, r()), y + r() * h * 0.2, h * (0.7 + r() * 0.5)]); L.sort((a, b) => a[1] - b[1]).forEach(([x, yy, hh]) => pine(x, yy, hh, c, snow)); }
function cloudBank(y, c, a = 0.6, seed = 1, sc = 1) { const r = RNG(seed); ctx.save(); for (let i = 0; i < 9; i++) { const x = ((r() * (W + 1200) + T * 8 * (0.5 + r())) % (W + 1400)) - 700, yy = y + (r() - 0.5) * 120 * sc, rx = (180 + r() * 220) * sc, ry = (50 + r() * 50) * sc; ctx.fillStyle = rg(x, yy, 0, rx, [[0, rgba(c, a)], [0.6, rgba(c, a * 0.5)], [1, rgba(c, 0)]]); ctx.save(); ctx.translate(x, yy); ctx.scale(1, ry / rx); ell(0, 0, rx, rx); ctx.fill(); ctx.restore(); } ctx.restore(); }
function ground(y, c1, c2) { ctx.fillStyle = lg(0, y, 0, H + 400, [[0, c1], [1, c2]]); ctx.fillRect(-800, y, W + 1600, H + 1200 - y); }
// Romani vardo wagon
function vardo(x, y, s, c = '#8a2a2a', trim = '#e0b040', face = 1, lit = 0.6) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * face, s);
  for (const wx of [-150, 150]) { mat(() => ell(wx, -70, 70, 70), '#5a3a22', 'leather', { bb: [wx - 70, -140, wx + 70, 0], lw: 3 }); ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 5; for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; ctx.beginPath(); ctx.moveTo(wx, -70); ctx.lineTo(wx + Math.cos(a) * 62, -70 + Math.sin(a) * 62); ctx.stroke(); } ell(wx, -70, 12, 12); ctx.fillStyle = '#c9a13a'; ctx.fill(); }
  mat([[-240, -110], [240, -110], [250, -380], [210, -440], [0, -470], [-210, -440], [-250, -380]], c, 'cloth', { smooth: 0.25, lw: 3, tex: () => {
    ctx.strokeStyle = rgba(trim, 0.8); ctx.lineWidth = 6; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 70, -115); ctx.lineTo(k * 70, -400); ctx.stroke(); }
    ctx.fillStyle = '#2a1a12'; rrect(-60, -330, 120, 200, 10); ctx.fill(); ctx.fillStyle = rgba('#ffcf7a', lit); rrect(-46, -316, 92, 90, 8); ctx.fill();
  } });
  mat([[-270, -420], [0, -500], [270, -420], [255, -400], [0, -475], [-255, -400]], shade(c, -0.35), 'cloth', { lw: 3 });
  // chimney with smoke
  ctx.fillStyle = '#2a2a2a'; ctx.fillRect(120, -530, 26, 80);
  ctx.restore();
  if (lit > 0) glow(x - 0 * s, y - 270 * s, 160 * s, '#ffb347', 0.35 * lit);
}
function campfire(x, y, s = 1, seed = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  glow(0, -30, 520, '#ff9a3a', 0.35); for (let k = 0; k < 5; k++) { ctx.save(); ctx.rotate((k - 2) * 0.35); mat([[-80, -8], [80, -8], [80, 8], [-80, 8]], '#4a2e1a', 'leather', { lw: 2, spec: false }); ctx.restore(); }
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; mat(() => ell(Math.cos(a) * 95, Math.sin(a) * 22, 26, 16), '#5a5658', 'metal', { bb: [Math.cos(a) * 95 - 26, Math.sin(a) * 22 - 16, Math.cos(a) * 95 + 26, Math.sin(a) * 22 + 16], lw: 2, spec: false }); }
  ctx.restore(); flame(x - 20 * s, y - 6 * s, 1.6 * s, seed); flame(x + 22 * s, y - 4 * s, 1.3 * s, seed + 1); flame(x, y - 10 * s, 2.0 * s, seed + 2);
}
function castle(x, y, s, c = '#2a2a36', windows = '#ffcf7a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const towers = [[-260, 520, 90], [-120, 700, 110], [60, 820, 130], [230, 600, 100], [340, 450, 80]];
  ctx.fillStyle = c; ctx.fillRect(-330, -380, 700, 380);
  for (const [tx, th, tw] of towers) { ctx.fillStyle = lg(tx - tw / 2, 0, tx + tw / 2, 0, [[0, shade(c, 0.1)], [1, shade(c, -0.3)]]); ctx.fillRect(tx - tw / 2, -th, tw, th); ctx.fillStyle = shade(c, -0.2); P([[tx - tw * 0.62, -th], [tx + tw * 0.62, -th], [tx, -th - tw * 1.2]]); ctx.fill(); for (let k = 0; k < 3; k++) { ctx.fillStyle = (k + tx) % 2 ? windows : rgba(windows, 0.25); rrect(tx - 9, -th + 60 + k * 120, 18, 36, 8); ctx.fill(); } }
  for (let k = -330; k < 370; k += 40) { ctx.fillStyle = c; ctx.fillRect(k, -410, 24, 32); }
  ctx.restore(); glow(x + 60 * s, y - 500 * s, 220 * s, windows, 0.15);
}

// ===================== SETS (outdoors & interiors) =====================
SETS.space = (o = {}) => {
  setLight({ key: [-0.8, -0.3], keyC: '#ffe8c0', rim: [0.8, -0.6], rimC: '#7affb0', amb: '#3a4a7a', ambK: 0.45 });
  sky([[0, '#02030a'], [0.5, '#0a1030'], [1, '#120a24']]); stars(380, 4, H + 200);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = rg(300, 500, 0, 700, [[0, 'rgba(120,60,200,0.35)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-400, -200, 1400, 1400); ctx.fillStyle = rg(900, 900, 0, 600, [[0, 'rgba(40,160,140,0.25)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(200, 200, 1400, 1400); ctx.restore();
  const ex = o.ex ?? 540, ey = o.ey ?? 1900, er = o.er ?? 760; earth(ex, ey, er, o.green);
  return ey - er;
};
function earth(x, y, r, green = 0) {
  glow(x, y, r * 1.35, '#5ab0ff', 0.55);
  ctx.save(); ell(x, y, r, r); ctx.clip();
  ctx.fillStyle = rg(x - r * 0.4, y - r * 0.4, r * 0.1, r * 1.3, [[0, '#3f8fe0'], [0.6, '#1a4a9a'], [1, '#081838']]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  const rr = RNG(12); const spin = T * 0.02;
  for (let i = 0; i < 9; i++) { const cx = x + ((rr() * 2 - 1 + spin) % 1) * r, cy = y + (rr() * 2 - 1) * r * 0.8; ctx.fillStyle = mixc('#3f8a3a', DOOM.green, green); smoothPath(Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * TAU; const R = r * (0.12 + rr() * 0.16); return [cx + Math.cos(a) * R * (1.3 + rr() * 0.4), cy + Math.sin(a) * R * (0.7 + rr() * 0.4)]; })); ctx.fill(); }
  cloudBank(y - r * 0.4, '#ffffff', 0.35, 3, 1);
  ctx.fillStyle = rg(x + r * 0.5, y + r * 0.5, r * 0.3, r * 1.4, [[0, 'rgba(0,0,10,0)'], [1, 'rgba(0,0,10,0.85)']]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.restore(); ctx.strokeStyle = 'rgba(140,200,255,0.6)'; ctx.lineWidth = 8; ell(x, y, r, r); ctx.stroke();
}
SETS.camp = (o = {}) => {
  const dusk = o.dusk ?? 1;
  setLight({ key: [0.75, -0.5], keyC: '#ffb067', rim: [-0.8, -0.5], rimC: '#b89cff', amb: '#6a5a8a', ambK: 0.38, keyK: 1.1 });
  sky([[0, '#1a1638'], [0.35, '#5a3a6a'], [0.55, '#d07a5a'], [0.7, '#f0b070']], -400, 1250);
  sun(780, 1060, 70, '#ffb070');
  ridge(1120, 420, '#3a3050', 2, { grad: true, snow: '#d9c8e8', snowA: 0.5, jag: 40 });
  ctx.fillStyle = '#241e34'; P([[-100, 1130], [40, 900], [250, 870], [470, 920], [620, 1130]]); ctx.fill();
  castle(250, 900, 0.55, '#1e1a2a');
  ridge(1260, 200, '#2a2238', 5, { grad: true });
  forest(1250, 260, 40, '#1a2420', 7);
  ground(1300, '#3a3224', '#1a140e');
  vardo(120, 1440, 0.9, '#8a2a2a', '#e0b040', 1); vardo(940, 1420, 0.8, '#2a5a7a', '#e0b040', -1);
  // lantern string
  ctx.strokeStyle = '#1a1410'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-100, 1050); ctx.quadraticCurveTo(540, 1200, 1180, 1040); ctx.stroke();
  for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, x = lerp(-100, 1180, u), y = lerp(1050, 1040, u) + Math.sin(Math.PI * u) * 75; glow(x, y + 14, 70, '#ffcf6a', 0.5); ctx.fillStyle = ['#ffcf6a', '#ff8a5a', '#9be37a'][i % 3]; ell(x, y + 14, 10, 13); ctx.fill(); }
  if (o.fire !== false) campfire(o.fireX ?? 540, 1720, 0.9, 3);
  fog(1300, 160, '#c8a0c0', 0.12, 4);
  return 1700;
};
SETS.castleNight = (o = {}) => {
  setLight({ key: [0.3, -0.9], keyC: '#a8c0ff', rim: [-0.8, -0.4], rimC: '#c0d8ff', amb: '#3a4060', ambK: 0.5 });
  sky([[0, '#05060e'], [0.6, '#1a2038'], [1, '#2a2a40']], -500, 1400); stars(120, 3, 900, 0.6);
  const fl = (Math.floor(T * 1.3) % 5 === 0 && (T * 1.3) % 1 < 0.12) ? 1 : 0;
  if (fl) { ctx.fillStyle = 'rgba(200,220,255,0.25)'; ctx.fillRect(-800, -800, W + 1600, H + 1600); bolt([200, -100], [380, 700], '#cfe0ff', 5, 9); }
  cloudBank(300, '#2a2e48', 0.8, 2, 1.4);
  ridge(1300, 500, '#14141e', 6, { grad: true, jag: 60 });
  ctx.fillStyle = '#0e0e16'; smoothPath([[-300, 1400], [-50, 1050], [300, 990], [800, 990], [1150, 1060], [1400, 1400]]); ctx.fill();
  castle(560, 1000, 1.15, '#16161f');
  ground(1300, '#14121a', '#08070c');
  fog(1250, 240, '#5a6080', 0.25, 6);
  return 1700;
};
SETS.wagon = (o = {}) => {
  setLight({ key: [-0.7, -0.5], keyC: '#ffc070', rim: [0.8, -0.3], rimC: '#c080ff', amb: '#5a3a3a', ambK: 0.42 });
  ctx.fillStyle = '#1a0f0c'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
  // curved wooden ceiling ribs & plank walls
  for (let i = 0; i < 14; i++) { const x = -300 + i * 120; ctx.fillStyle = lg(x, 0, x + 120, 0, [[0, '#5a3a24'], [0.5, '#6e4a2e'], [1, '#3a2416']]); ctx.fillRect(x, -200, 116, 1500); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(x + 114, -200, 6, 1500); }
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = '#2a1810'; ctx.lineWidth = 26; ctx.beginPath(); ctx.ellipse(540, 1100, 900, 1300 - i * 60, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
  // shelf with potion bottles
  ctx.fillStyle = '#3a2416'; ctx.fillRect(-100, 620, 1300, 26);
  const bc = ['#7a2a8a', '#2a8a5a', '#c84a2a', '#2a5ac8', '#c8a02a'];
  for (let i = 0; i < 12; i++) { const x = -40 + i * 100, h = 70 + (i % 3) * 30, c = bc[i % 5]; ctx.fillStyle = rgba(c, 0.85); rrect(x, 620 - h, 46, h, 12); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x + 8, 620 - h + 10, 7, h - 20); glow(x + 23, 620 - h / 2, 50, c, 0.25); }
  // round window with night
  ell(860, 420, 120, 120); ctx.fillStyle = '#0a1028'; ctx.fill(); ctx.strokeStyle = '#2a1810'; ctx.lineWidth = 20; ctx.stroke(); moon(900, 400, 26);
  // tapestry
  ctx.fillStyle = lg(0, 700, 0, 1300, [[0, '#6a1a3a'], [1, '#3a0a1a']]); ctx.fillRect(80, 720, 360, 560); ctx.strokeStyle = '#d4a83a'; ctx.lineWidth = 6; ctx.strokeRect(100, 740, 320, 520); sigil(260, 1000, 110, '#d4a83a', 0.6, 1, 0);
  // table with candles & book
  ground(1380, '#3a2416', '#1a0f0c');
  mat([[-50, 1360], [1130, 1360], [1130, 1400], [-50, 1400]], '#4a2e1a', 'leather', { lw: 3, spec: false });
  flame(120, 1350, 0.7, 4); flame(980, 1350, 0.7, 5);
  ctx.fillStyle = '#e9e2cf'; ctx.fillRect(110, 1350, 20, 0);
  return 1760;
};
SETS.hell = (o = {}) => {
  setLight({ key: [0.0, 1.0], keyC: '#ff6a2a', rim: [0.8, -0.5], rimC: '#ffb347', amb: '#6a1a10', ambK: 0.55, keyK: 1.3 });
  sky([[0, '#1a0505'], [0.5, '#4a0a08'], [1, '#8a1a0a']]);
  // cavern walls & stalactites
  ctx.fillStyle = '#1a0606'; for (let i = 0; i < 12; i++) { const x = -200 + i * 130, h = 200 + ((i * 97) % 5) * 70; P([[x - 70, -400], [x + 70, -400], [x + 10, h], [x - 5, h + 30]]); ctx.fill(); }
  ridge(1150, 380, '#2a0808', 8, { grad: true, jag: 80, lit: [540, 1100], litC: '#ff5a1a', litA: 0.25 });
  // lava river
  ctx.fillStyle = lg(0, 1300, 0, 1500, [[0, '#ffcf4a'], [0.4, '#ff6a1a'], [1, '#8a1a0a']]); P([[-500, 1360], [1600, 1300], [1600, 1460], [-500, 1520]]); ctx.fill();
  glow(540, 1400, 900, '#ff5a1a', 0.35);
  ground(1480, '#2a0a06', '#0e0302');
  for (let i = 0; i < 9; i++) { const x = -100 + i * 160; mat([[x - 60, 1480 + (i % 2) * 40], [x - 30, 1420], [x + 40, 1430], [x + 70, 1490 + (i % 2) * 40]], '#3a0e08', 'leather', { lw: 2, spec: false, smooth: 0.5 }); }
  particles('embers', 90, 6);
  return 1720;
};
SETS.bedroom = (o = {}) => {
  setLight({ key: [-0.8, -0.4], keyC: '#ffbf70', rim: [0.8, -0.5], rimC: '#8aa8ff', amb: '#4a3a4a', ambK: 0.45 });
  ctx.fillStyle = '#140e10'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
  stoneWall(-500, -300, W + 1000, 1600, { c: '#3e3438', seed: 11, bw: 140, bh: 70 });
  gothicArch(860, 300, 220, 560, lg(0, 300, 0, 860, [[0, '#1a2a50'], [1, '#0a1028']])); ctx.strokeStyle = '#1a1214'; ctx.lineWidth = 14; ctx.stroke(); moon(900, 460, 30);
  // canopy bed
  ctx.fillStyle = lg(0, 380, 0, 1400, [[0, '#5a1018'], [1, '#2a0408']]); P([[60, 380], [700, 380], [740, 1480], [20, 1480]]); ctx.fill();
  for (const x of [70, 690]) { ctx.fillStyle = '#3a2416'; ctx.fillRect(x - 14, 360, 28, 1160); }
  ctx.fillStyle = '#7a1a22'; ctx.fillRect(40, 340, 680, 60);
  ground(1480, '#2a2024', '#120c0e');
  flame(820, 1180, 0.8, 7); ctx.fillStyle = '#e9e2cf'; ctx.fillRect(808, 1180, 24, 90); ctx.fillStyle = '#3a2416'; ctx.fillRect(780, 1270, 80, 200);
  return 1700;
};
function bedFront(x, y, w, c = '#e8e0d0') { mat([[x - w / 2, y - 230], [x + w / 2, y - 230], [x + w / 2 + 20, y], [x - w / 2 - 20, y]], c, 'cloth', { lw: 3, tex: () => { for (let k = 1; k < 5; k++) crease([[x - w / 2 + (w * k) / 5, y - 225], [x - w / 2 + (w * k) / 5 + 10, y - 5]], 0.18, 4); } }); }
SETS.snowNight = (o = {}) => {
  setLight({ key: [0.6, -0.7], keyC: '#b8d0ff', rim: [-0.8, -0.4], rimC: '#e0f0ff', amb: '#4a5a80', ambK: 0.55, keyK: 0.8 });
  sky([[0, '#05070f'], [0.6, '#1a2440'], [1, '#3a4a6a']], -500, 1400);
  moon(820, 280, 50);
  ridge(1050, 520, '#2a3450', 21, { grad: true, snow: '#c8d8f0', jag: 50 });
  ridge(1250, 260, '#3a4868', 22, { grad: true, snow: '#d8e4f8', snowA: 0.7 });
  forest(1260, 220, 24, '#14202a', 23, '#d8e4f8');
  ground(1340, '#cfdcf0', '#7a8aa8');
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 6; i++) { ell(-100 + i * 260, 1500 + (i % 2) * 120, 260, 40); ctx.fill(); }
  fog(1300, 300, '#c8d8f0', 0.3, 7);
  particles('snow', o.storm ? 260 : 120, 8, { wind: o.storm ? 2.2 : 0.4, speed: o.storm ? 1.6 : 0.8 });
  return 1720;
};
SETS.snowDawn = (o = {}) => {
  setLight({ key: [0.8, -0.3], keyC: '#ffd0a0', rim: [-0.8, -0.4], rimC: '#ffe0c0', amb: '#7a7aa0', ambK: 0.4 });
  sky([[0, '#2a3a6a'], [0.5, '#c88a8a'], [0.75, '#ffc890']], -500, 1300);
  sun(800, 1080, 60, '#ffd7a0');
  ridge(1080, 480, '#6a6a90', 21, { grad: true, snow: '#fff0e0', jag: 50, lit: [1100, 400], litC: '#ffc890', litA: 0.35 });
  ridge(1250, 220, '#8a8ab0', 22, { grad: true, snow: '#fff4ea', snowA: 0.7 });
  if (o.castle) castle(260, 1130, 0.35, '#3a3450', '#ffcf7a');
  forest(1260, 200, 16, '#2a3040', 24, '#fff4ea');
  ground(1330, '#f4ecef', '#b0a8c0');
  ctx.fillStyle = 'rgba(255,240,230,0.5)'; for (let i = 0; i < 6; i++) { ell(-100 + i * 260, 1500 + (i % 2) * 120, 260, 40); ctx.fill(); }
  particles('snow', 40, 9, { wind: 0.2, speed: 0.4 });
  return 1720;
};
SETS.campNight = (o = {}) => {   // camp at night: workshop, robots, guards
  setLight({ key: [-0.7, -0.4], keyC: '#ffb467', rim: [0.8, -0.5], rimC: '#8ab0ff', amb: '#3a3a5a', ambK: 0.5 });
  sky([[0, '#05060e'], [0.7, '#1a1a38'], [1, '#2a2440']], -500, 1300); stars(160, 31, 1000); moon(220, 300, 40);
  ridge(1150, 420, '#1a1a2a', 2, { grad: true, snow: '#8a8ab0', snowA: 0.4, jag: 40 });
  ctx.fillStyle = '#10101a'; P([[560, 1180], [680, 1010], [960, 990], [1100, 1180]]); ctx.fill();
  castle(820, 1000, 0.5, '#12121c');
  forest(1240, 240, 34, '#0e1814', 7);
  ground(1300, '#2a2420', '#0e0b09');
  vardo(-40, 1420, 0.8, '#5a2020', '#c09030', 1, 0.8);
  // workbench with gears & sparks
  mat([[560, 1430], [1060, 1430], [1060, 1460], [560, 1460]], '#4a2e1a', 'leather', { lw: 3, spec: false });
  for (const [gx, gy, gr] of [[640, 1380, 44], [740, 1400, 30], [900, 1370, 52]]) gear(gx, gy, gr, '#9a8a6a', T * 0.8 * (gr % 2 ? 1 : -1));
  campfire(380, 1760, 0.7, 6);
  return 1700;
};
function gear(x, y, r, c = '#9a9aa6', a = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  const pts = []; for (let i = 0; i < 24; i++) { const t = (i / 24) * TAU, R = i % 2 ? r : r * 1.22; pts.push([Math.cos(t) * R, Math.sin(t) * R]); }
  mat(pts, c, 'metal', { lw: 2.5, axis: 0 }); ell(0, 0, r * 0.35, r * 0.35); ctx.fillStyle = '#1a1a1a'; ctx.fill();
  ctx.restore();
}
function robotMini(x, y, s = 1, eye = '#7affb0', seed = 1) {
  const bob = Math.abs(Math.sin(T * 6 + seed)) * 10 * s;
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(s, s);
  for (const lx of [-34, 34]) mat([[lx - 12, -60], [lx + 12, -60], [lx + 14, 0], [lx - 14, 0]], '#7a7a86', 'metal', { lw: 2 });
  mat([[-60, -200], [60, -200], [66, -60], [-66, -60]], '#9aa0a8', 'metal', { lw: 2.5, smooth: 0.2 });
  mat([[-46, -290], [46, -290], [50, -205], [-50, -205]], '#b0b6be', 'metal', { lw: 2.5, smooth: 0.3 });
  for (const ex of [-20, 20]) { glow(ex, -250, 40, eye, 0.7); ell(ex, -250, 9, 9); ctx.fillStyle = eye; ctx.fill(); }
  ctx.strokeStyle = '#3a3a44'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -290); ctx.lineTo(0, -330); ctx.stroke(); glow(0, -334, 20, '#ff5a3a', 0.8);
  ctx.restore();
}
