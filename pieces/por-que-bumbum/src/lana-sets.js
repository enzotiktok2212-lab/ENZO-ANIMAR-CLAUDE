// =====================================================================
//  SE VOCÊ FOSSE… 2 — LANA: the new places (none of them used in the Mia video). Every set fills x -500..1580 and
//  y -800..2400 so the moving cameras never see an edge. World: feet on G (1400).
// =====================================================================
const LW0 = -600, LW1 = 1700;
function lFill(c, y0 = -900, y1 = 2600) { ctx.fillStyle = c; ctx.fillRect(LW0, y0, LW1 - LW0, y1 - y0); }
// a wall + floor room with a skirting board; o.pattern: 'stripes' | 'dots' | 'tiles' | 'brick' | 'panel'
function lRoom(wall, floor, o = {}) {
  s5Grad([cbTone(wall, 0.1), wall, cbTone(wall, -0.08)], -800, 1300);
  const fy = o.fy ?? 1230;
  if (o.pattern === 'stripes') { ctx.fillStyle = cbTone(wall, -0.05); for (let x = LW0; x < LW1; x += 110) ctx.fillRect(x, -800, 46, fy + 800); }
  if (o.pattern === 'dots') { ctx.fillStyle = cbTone(wall, -0.07); for (let y = -760; y < fy; y += 70) for (let x = LW0 + ((y / 70) & 1) * 35; x < LW1; x += 70) { ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.fill(); } }
  if (o.pattern === 'brick') { ctx.strokeStyle = cbTone(wall, -0.16); ctx.lineWidth = 4; for (let y = -780, r = 0; y < fy; y += 56, r++) { ctx.beginPath(); ctx.moveTo(LW0, y); ctx.lineTo(LW1, y); ctx.stroke(); for (let x = LW0 + (r & 1) * 60; x < LW1; x += 120) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 56); ctx.stroke(); } } }
  if (o.pattern === 'panel') { ctx.strokeStyle = cbTone(wall, -0.12); ctx.lineWidth = 5; for (let x = LW0; x < LW1; x += 220) ctx.strokeRect(x + 20, fy - 460, 180, 400); }
  if (o.pattern === 'tiles') { ctx.strokeStyle = cbTone(wall, -0.12); ctx.lineWidth = 3; for (let y = fy - 600; y < fy; y += 60) { ctx.beginPath(); ctx.moveTo(LW0, y); ctx.lineTo(LW1, y); ctx.stroke(); } for (let x = LW0; x < LW1; x += 60) { ctx.beginPath(); ctx.moveTo(x, fy - 600); ctx.lineTo(x, fy); ctx.stroke(); } }
  const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, cbTone(floor, -0.1)); g.addColorStop(1, cbTone(floor, 0.12)); ctx.fillStyle = g; ctx.fillRect(LW0, fy, LW1 - LW0, 2400 - fy);
  if (o.boards !== false) { ctx.strokeStyle = cbTone(floor, -0.16); ctx.lineWidth = 3; for (let i = 0; i < 10; i++) { const y = fy + (i * i + 2 * i) * 10; ctx.beginPath(); ctx.moveTo(LW0, y); ctx.lineTo(LW1, y); ctx.stroke(); } }
  ctx.fillStyle = cbTone(wall, -0.3); ctx.fillRect(LW0, fy - 18, LW1 - LW0, 24); ctx.fillStyle = 'rgba(30,15,15,0.2)'; ctx.fillRect(LW0, fy + 6, LW1 - LW0, 18);
}
const lPic = (x, y, w, h, fn, frame = '#7a5a3a') => { cbShape(cbP.rr(x - 12, y - 12, w + 24, h + 24, 6), frame, { bb: [y, y + h], shade: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(x, y, w, h); ctx.restore(); ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = CB.line; ctx.strokeRect(x, y, w, h); ctx.restore(); };
function lPlant(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.poly([[-50, 0], [50, 0], [40, -90], [-40, -90]]), '#c9653a', { bb: [-90, 0], shade: 6 });
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32 + Math.sin(TT * 1.5 + i) * 0.04; cbShape(cbP.ell(Math.cos(a) * 90, -90 + Math.sin(a) * 110, 26, 70, a + Math.PI / 2), i % 2 ? '#3f9a5a' : '#57b56c', { bb: [-220, -90], shade: 6, lw: 4 }); } ctx.restore(); }
function lLamp(x, y, on = 1) { cbLine([[x, y - 600], [x, y]], { w: 6, c: '#3a3f48' }); cbShape(cbP.poly([[x - 70, y + 60], [x + 70, y + 60], [x + 40, y], [x - 40, y]]), '#ffd23f', { bb: [y, y + 60], shade: 6 }); if (on) cbGlow(x, y + 90, 260, '#fff2b0', 0.35 * on); }
function lNeon(str, x, y, size, c, lt, flick = 0) { const on = flick && mod(lt * 3.1, 1) < 0.08 ? 0.3 : 1; ctx.save(); ctx.globalAlpha = on; ctx.shadowColor = c; ctx.shadowBlur = 40; cbText(str, x, y, size, { color: cbTone(c, 0.5), stroke: 0 }); ctx.shadowBlur = 0; ctx.restore(); }
function lSkyline(y, c = '#2a2f4a', lights = '#ffe28a', seed = 'sk', hmax = 520) {
  const R = RNG(seed); for (let x = LW0; x < LW1;) { const w = R.r(90, 180), h = R.r(180, hmax); cbShape(cbP.rr(x, y - h, w, h + 400, 4), c, { flat: true, shade: 0, lw: 4 });
    if (R.r(0, 1) < 0.3) cbLine([[x + w / 2, y - h], [x + w / 2, y - h - 70]], { w: 5, c });
    ctx.fillStyle = lights; for (let wy = y - h + 26; wy < y - 20; wy += 42) for (let wx = x + 16; wx < x + w - 20; wx += 34) if (R.r(0, 1) < 0.45) ctx.fillRect(wx, wy, 16, 22); x += w + R.r(4, 20); }
}
function lPalm(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.smooth([[-16, 0], [-8, -300], [6, -600], [20, -600], [18, -300], [16, 0]]), '#8a6a48', { bb: [-600, 0], shade: 5 });
  for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6 + Math.sin(lt * 1.6 + i) * 0.06; ctx.save(); ctx.translate(12, -600); ctx.rotate(a); cbShape(cbP.smooth([[0, 0], [120, -40], [230, 10], [120, 10]]), i % 2 ? '#3aa85a' : '#2f9050', { bb: [-40, 20], shade: 5, lw: 4 }); ctx.restore(); } ctx.restore(); }
function lDust(lt, c = 'rgba(255,255,255,0.5)', n = 30, seed = 'du') { const R = RNG(seed); ctx.save(); ctx.fillStyle = c; for (let i = 0; i < n; i++) { const x = R.r(LW0, LW1) + Math.sin(lt * 0.7 + i) * 30, y = mod(R.r(-600, 2000) - lt * R.r(10, 40), 2600) - 600; ctx.beginPath(); ctx.arc(x, y, R.r(2, 6), 0, TAU); ctx.fill(); } ctx.restore(); }

// ---- 1. a Chicago-suburb street in autumn (the childhood): two-storey houses, maple trees, falling leaves
function setSuburb(lt) {
  s5Grad(['#ffcf9a', '#ffe2b8', '#fff1d6']); s5Sun(880, 120, 90);
  lSkyline(900, '#c9b8d8', '#f4e6ff', 'chi-far', 380);
  for (const [x, c, rf] of [[-260, '#c9d6e8', '#5a4a6a'], [180, '#f2d0a4', '#8a3a2a'], [640, '#bfe0c8', '#3a5a4a'], [1100, '#f4c0c0', '#6a2a2a']]) {
    cbShape(cbP.rr(x, 760, 380, 480, 6), c, { bb: [760, 1240], shade: 10 }); cbShape(cbP.poly([[x - 30, 770], [x + 190, 600], [x + 410, 770]]), rf, { bb: [600, 770], shade: 8 });
    for (const [wx, wy] of [[x + 50, 820], [x + 230, 820], [x + 50, 1000]]) cbWindow(wx, wy, 100, 110, null, { sky: '#ffe9b8', sky2: '#fff4d8', frame: '#ffffff' });
    cbShape(cbP.rr(x + 240, 1010, 90, 230, 6), cbTone(rf, 0.1), { bb: [1010, 1240], shade: 6 }); }
  s5Ground(1240, '#9fcf6a', '#7fb050', {}); cbShape(cbP.rr(LW0, 1300, LW1 - LW0, 200, 0), '#c9c4bc', { flat: true, shade: 0, lw: 5 });
  for (const x of [80, 980]) { cbShape(cbP.rr(x - 18, 900, 36, 360, 8), '#6b4430', { bb: [900, 1260], shade: 5 }); cbShape(cbP.multi(cbP.ell(x, 820, 170, 140), cbP.ell(x - 110, 900, 110, 90), cbP.ell(x + 110, 890, 120, 95)), x < 500 ? '#ff8a2a' : '#e8452a', { bb: [680, 1000], shade: 14, outer: true }); }
  const R = RNG('maple'); for (let i = 0; i < 22; i++) { const x = R.r(LW0, LW1) + Math.sin(lt * 1.2 + i) * 40, y = mod(R.r(0, 1800) + lt * R.r(60, 110), 2000) - 300; ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 2 + i); cbShape(cbP.ell(0, 0, 14, 9), i % 2 ? '#ff8a2a' : '#e8452a', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); }
}
// ---- 2. a map of the USA (pins: Chicago, Los Angeles); k = how far the dashed route is drawn
const US_MAP = [[90, 640], [180, 560], [330, 560], [520, 590], [700, 600], [790, 560], [860, 520], [920, 470], [980, 480], [990, 560], [960, 640], [940, 720], [960, 820], [900, 900], [880, 1000], [920, 1110], [890, 1130], [840, 1040], [760, 1010], [640, 1020], [560, 1090], [470, 1020], [380, 1000], [290, 960], [190, 930], [120, 860], [80, 760]];
const US_CHI = [700, 700], US_LA = [150, 900];
function usMap(lt, o = {}) {
  s5Grad(['#7cc4e8', '#94d2ee', '#b2e0f4']);
  ctx.save(); ctx.globalAlpha = 0.35; for (let i = 0; i < 12; i++) cbLine([[LW0, -400 + i * 230 + Math.sin(lt + i) * 6], [LW1, -400 + i * 230 + Math.sin(lt + i) * 6]], { w: 4, c: '#ffffff' }); ctx.restore();
  cbShape(cbP.smooth([[LW0, 250], [80, 300], [200, 480], [90, 640], [80, 760], [120, 860], [190, 930], [100, 1500], [LW0, 1500]]), '#e9dcbc', { bb: [250, 1500], shade: 8, lw: 6, alpha: 0.6 });
  cbShape(cbP.smooth(US_MAP), '#f4e8c8', { bb: [470, 1130], shade: 12, lw: 8 });
  for (const [x, y, w] of [[740, 640, 34], [780, 690, 28], [830, 650, 30], [700, 650, 26]]) cbShape(cbP.ell(x, y, w, w * 0.6), '#7cc4e8', { flat: true, shade: 0, lw: 4 });   // the Great Lakes
  cbShape(cbP.smooth([[300, 700], [430, 650], [560, 720], [520, 860], [380, 880]]), '#e8d6a8', { flat: true, shade: 0, line: false });
  for (const [x, y] of o.pins || []) { ctx.save(); ctx.translate(x, y); cbPin(0, 0, 1.1); ctx.restore(); }
  if (o.route != null) { const k = clamp(o.route); ctx.save(); ctx.setLineDash([22, 18]); ctx.lineDashOffset = -lt * 60; ctx.lineWidth = 10; ctx.strokeStyle = '#e0403a'; ctx.beginPath();
    for (let i = 0; i <= 40 * k; i++) { const u = i / 40, x = lerp(US_CHI[0], US_LA[0], u), y = lerp(US_CHI[1], US_LA[1], u) - Math.sin(u * Math.PI) * 220; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
    const u = k, px = lerp(US_CHI[0], US_LA[0], u), py = lerp(US_CHI[1], US_LA[1], u) - Math.sin(u * Math.PI) * 220; if (k > 0 && k < 1) cbPlane(px, py - 20, 0.7, Math.atan2(-Math.cos(u * Math.PI) * 220 * Math.PI, -550) + Math.PI); }
}
// ---- 3. a gymnastics hall: blue mats, a balance beam, the rings, banners
function setGym(lt) { lRoom('#dfe8f4', '#3f7fd0', { pattern: 'panel', boards: false });
  for (let x = LW0; x < LW1; x += 300) { cbShape(cbP.rr(x + 40, -200, 140, 300, 0), ['#e0403a', '#ffd23f', '#3fae5a'][Math.abs(x / 300 | 0) % 3], { bb: [-200, 100], shade: 6, lw: 4 }); cbShape(cbP.poly([[x + 40, 100], [x + 180, 100], [x + 110, 150]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); }
  for (const x of [120, 940]) { cbLine([[x, -400], [x, 700]], { w: 5, c: '#7a7f8a' }); ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#c9a06a'; ctx.beginPath(); ctx.arc(x, 750, 40, 0, TAU); ctx.stroke(); ctx.restore(); }
  cbShape(cbP.rr(LW0, 1330, LW1 - LW0, 140, 20), '#2f5fb0', { bb: [1330, 1470], shade: 8 }); for (let x = LW0; x < LW1; x += 160) cbLine([[x, 1335], [x, 1465]], { w: 4, c: '#244a8a' });
}
function balanceBeam(x0, x1, y) { cbShape(cbP.rr(x0, y, x1 - x0, 34, 14), '#e8d2a8', { bb: [y, y + 34], shade: 6 }); for (const x of [x0 + 60, x1 - 60]) { cbShape(cbP.poly([[x - 12, y + 34], [x + 12, y + 34], [x + 40, 1400], [x - 40, 1400]]), '#9aa2ae', { bb: [y, 1400], shade: 5 }); } }
// ---- 4. a high-school football field at night: floodlights, bleachers, the scoreboard
function setField(lt) { s5Grad(['#0f1838', '#1f2d5c', '#34447a']); s5Stars(70);
  for (const x of [-120, 1200]) { cbLine([[x, -100], [x, 1100]], { w: 18, c: '#4a5060' }); cbShape(cbP.rr(x - 120, -220, 240, 140, 10), '#3a3f48', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 6; i++) cbShape(cbP.ell(x - 90 + (i % 3) * 90, -180 + (i / 3 | 0) * 60, 30, 22), '#fffbe0', { flat: true, shade: 0, lw: 3 }); cbRays(x, -150, 900, 1600, x < 500 ? -0.4 : 0.4, 0.14); }
  for (let r = 0; r < 6; r++) { cbShape(cbP.rr(LW0, 820 + r * 60, LW1 - LW0, 56, 0), r % 2 ? '#7a8394' : '#8a93a6', { flat: true, shade: 0, lw: 3 });
    const R = RNG('fans' + r); for (let x = LW0 + 20; x < LW1; x += 70) if (R.r(0, 1) < 0.7) cbShape(cbP.ell(x + Math.sin(lt * 6 + x) * 3, 800 + r * 60 - Math.abs(Math.sin(lt * 5 + x)) * 8, 20, 24), ['#e0403a', '#ffffff', '#ffd23f', '#3f6fae'][(x / 70 | 0) % 4], { flat: true, shade: 0, lw: 3 }); }
  cbShape(cbP.rr(380, 380, 320, 170, 14), '#1b1b20', { flat: true, shade: 0, lw: 6 }); cbText('HOME 21', 540, 450, 40, { color: '#ffb02e', stroke: 0 }); cbText('GUEST 14', 540, 515, 40, { color: '#ff4a3a', stroke: 0 });
  s5Ground(1200, '#3f9a4a', '#2f7a3a', {}); for (let i = 0; i < 6; i++) cbLine([[LW0, 1230 + i * i * 22 + i * 30], [LW1, 1230 + i * i * 22 + i * 30]], { w: 6, c: 'rgba(255,255,255,0.6)' });
}
// ---- 5. a Chicago alley at night: brick, a fire escape, graffiti, the «L» train above, a steaming grate
function setAlley(lt) { lRoom('#5a3a38', '#3a3a44', { pattern: 'brick', boards: false, fy: 1240 });
  ctx.save(); ctx.fillStyle = 'rgba(10,10,30,0.35)'; ctx.fillRect(LW0, -900, LW1 - LW0, 3400); ctx.restore();
  cbShape(cbP.rr(LW0, -300, LW1 - LW0, 70, 0), '#2a2d36', { flat: true, shade: 0, lw: 6 }); for (let x = LW0; x < LW1; x += 200) cbShape(cbP.rr(x, -230, 30, 420, 0), '#2a2d36', { flat: true, shade: 0, lw: 5 });
  { const tx = mod(lt * 900, 3600) - 1800; for (let c = 0; c < 3; c++) { cbShape(cbP.rr(tx + c * 420, -440, 400, 140, 18), '#b9c2d0', { bb: [-440, -300], shade: 8, lw: 5 }); for (let w = 0; w < 4; w++) cbShape(cbP.rr(tx + c * 420 + 26 + w * 92, -415, 70, 60, 8), '#ffe9a8', { flat: true, shade: 0, lw: 3 }); } }
  for (let f = 0; f < 3; f++) { const y = 200 + f * 300; cbLine([[640, y], [1100, y]], { w: 8, c: '#20232a' }); for (let x = 650; x < 1100; x += 34) cbLine([[x, y], [x, y - 70]], { w: 4, c: '#20232a' }); cbLine([[680, y], [1040, y + 300]], { w: 6, c: '#20232a' }); }
  ctx.save(); ctx.translate(250, 860); ctx.rotate(-0.08); cbText('CHI', 0, 0, 150, { color: '#ffd23f', stroke: 14 }); cbText('★', 200, -40, 90, { color: '#e0403a', stroke: 8 }); ctx.restore();
  lNeon('LIQUOR', 860, 1060, 64, '#ff4a6a', lt, 1); cbGlow(860, 1040, 260, '#ff4a6a', 0.25);
  cbShape(cbP.rr(-80, 1080, 220, 170, 10), '#2f5a3a', { bb: [1080, 1250], shade: 8 }); cbShape(cbP.rr(-90, 1060, 240, 30, 6), '#24452c', { flat: true, shade: 0, lw: 4 });
  for (let i = 0; i < 4; i++) { const u = mod(lt * 0.4 + i / 4, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.35; cbShape(cbP.ell(560 + Math.sin(lt + i) * 40, 1280 - u * 500, 60 + u * 90, 40 + u * 50), '#d8dce6', { flat: true, shade: 0, line: false }); ctx.restore(); }
}
// ---- 6. a juvenile-detention cell: concrete, a cot, a tiny barred window; bars in front (drawn by cellBars)
function setCell(lt) { lRoom('#9aa3a8', '#6f777c', { pattern: 'tiles', boards: false, fy: 1240 });
  cbWindow(700, 300, 160, 120, (X, Y, WW, HH) => { cbClouds(X, Y, WW, HH, 'cellc'); }, { frame: '#7a8288' }); for (let i = 1; i < 4; i++) cbLine([[700 + i * 40, 300], [700 + i * 40, 420]], { w: 8, c: '#3a3f44' });
  cbRays(780, 360, 600, 1500, 0.25, 0.12);
  cbShape(cbP.rr(-200, 1040, 560, 60, 10), '#b9c0c6', { bb: [1040, 1100], shade: 6 }); cbShape(cbP.rr(-190, 1000, 540, 50, 20), '#e8e4dc', { bb: [1000, 1050], shade: 5 }); for (const x of [-170, 320]) cbShape(cbP.rr(x, 1100, 24, 150, 4), '#7a8288', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) cbLine([[880 + i * 44 + k * 6, 700], [880 + i * 44 + k * 6, 800]], { w: 4, c: '#4a5055' }); ctx.restore();   // tally marks on the wall
}
function cellBars(k = 1, c = '#3a3f48') { for (let x = -500; x < 1600; x += 120) { const y0 = -900 + (1 - k) * 3000; cbShape(cbP.rr(x, y0, 26, 3400, 13), c, { bb: [y0, y0 + 3400], shade: 6, lw: 5 }); } cbShape(cbP.rr(-600, 160, 2300, 40, 8), c, { bb: [160, 200], shade: 4, lw: 5 }); cbShape(cbP.rr(-600, 1500, 2300, 40, 8), c, { bb: [1500, 1540], shade: 4, lw: 5 }); }
// ---- 7. an American diner: checker floor, the counter, stools, pies, a neon «OPEN», the kitchen window
function setDiner(lt) { lRoom('#e8f4f0', '#ffffff', { pattern: 'stripes', boards: false, fy: 1230 });
  { const R = 12; for (let r = 0; r < R; r++) { const y0 = 1230 + r * r * 6 + r * 30, y1 = 1230 + (r + 1) * (r + 1) * 6 + (r + 1) * 30; for (let c = -8; c < 18; c++) if ((r + c) & 1) { ctx.fillStyle = '#1b1b20'; ctx.fillRect(c * 90 - (r * 6), y0, 90, y1 - y0); } } }
  cbShape(cbP.rr(LW0, 360, LW1 - LW0, 70, 0), '#e0403a', { flat: true, shade: 0, lw: 5 }); cbText('DINER', 540, 420, 64, { color: '#ffffff', stroke: 8 });
  cbWindow(-200, 520, 420, 300, (X, Y, WW, HH) => { lSkyline(Y + HH, '#6a7a9a', '#ffe28a', 'din', 200); }, { frame: '#c9d2da' });
  cbShape(cbP.rr(560, 520, 420, 260, 10), '#3a3f48', { flat: true, shade: 0, lw: 6 }); cbGlow(770, 650, 200, '#ffb02e', 0.4); lNeon('OPEN', 770, 680, 90, '#ff3a6a', lt, 1);
  cbShape(cbP.rr(LW0, 960, LW1 - LW0, 60, 12), '#c9d2da', { bb: [960, 1020], shade: 6 }); cbShape(cbP.rr(LW0, 1020, LW1 - LW0, 210, 0), '#e0403a', { bb: [1020, 1230], shade: 10 });
  for (const x of [80, 380, 1000]) { cbShape(cbP.poly([[x - 70, 930], [x + 70, 930], [x + 54, 880], [x - 54, 880]]), '#e8a84a', { bb: [880, 930], shade: 6 }); cbShape(cbP.ell(x, 940, 90, 16), '#ffffff', { flat: true, shade: 0, lw: 4 }); }
  for (const x of [-120, 300, 760, 1180]) { cbShape(cbP.rr(x - 12, 1230, 24, 150, 4), '#9aa2ae', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(x, 1225, 70, 24), '#e0403a', { bb: [1200, 1250], shade: 5 }); }
}
// ---- 8. Los Angeles: palms, the hills with the giant letters, sunset
function setLA(lt) { s5Grad(['#ff8a5a', '#ffb07a', '#ffd9a0']); s5Sun(540, 520, 150);
  cbShape(cbP.smooth([[LW0, 900], [-100, 560], [300, 640], [620, 480], [1000, 600], [1400, 520], [LW1, 700], [LW1, 1300], [LW0, 1300]]), '#c98a6a', { bb: [480, 1300], shade: 10 });
  ['L', 'O', 'S', ' ', 'A', 'N', 'G', 'E', 'L', 'E', 'S'].forEach((c, i) => { if (c === ' ') return; ctx.save(); ctx.translate(150 + i * 80, 650 - Math.sin(i / 10 * Math.PI) * 60); cbShape(cbP.rr(-30, -60, 60, 80, 4), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbText(c, 0, 8, 56, { color: '#2b2b30', stroke: 0 }); ctx.restore(); });
  lSkyline(1180, '#7a5a7a', '#ffe28a', 'la', 260);
  s5Ground(1200, '#4a4a58', '#33333e', {}); for (let x = LW0; x < LW1; x += 200) cbShape(cbP.rr(x, 1290, 110, 16, 6), '#ffd23f', { flat: true, shade: 0, line: false });
  for (const [x, s] of [[-160, 1.4], [120, 1.0], [960, 1.1], [1250, 1.5]]) lPalm(x, 1260, s, lt);
}
// ---- 9. a bright photo studio: white cyclorama, softboxes, a backdrop roll
function setStudio(lt, c = '#f4eef4') { s5Grad([c, cbTone(c, -0.04), cbTone(c, -0.1)]); cbShape(cbP.smooth([[LW0, 1500], [LW1, 1500], [LW1, 2600], [LW0, 2600]]), cbTone(c, -0.08), { flat: true, shade: 0, line: false });
  cbShape(cbP.rr(-80, -300, 1240, 60, 30), '#3a3f48', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(20, -250, 1040, 1720, 0), '#ffd1e6', { bb: [-250, 1470], shade: 6, lw: 5 });
  for (const [x, a] of [[60, 0.3], [1020, -0.3]]) { cbLine([[x, 1420], [x, 560]], { w: 10, c: '#3a3f48' }); ctx.save(); ctx.translate(x, 520); ctx.rotate(a); cbShape(cbP.poly([[-130, -120], [130, -120], [90, 120], [-90, 120]]), '#ffffff', { bb: [-120, 120], shade: 5, lw: 6 }); ctx.restore(); cbGlow(x, 560, 300, '#ffffff', 0.5); }
}
// ---- 10. an awards night: red curtains, a lectern, spotlights, a giant trophy screen
function setAwards(lt) { s5Grad(['#2a0f1a', '#4a1426', '#6a1a30']);
  for (let x = LW0; x < LW1; x += 120) cbShape(cbP.smooth([[x, -900], [x + 120, -900], [x + 110 + Math.sin(lt + x) * 6, 1300], [x + 10, 1300]]), x % 240 ? '#b01e3a' : '#c8264a', { bb: [-900, 1300], shade: 8, lw: 4 });
  cbShape(cbP.rr(160, 200, 760, 520, 20), '#14141c', { flat: true, shade: 0, lw: 8 }); ctx.save(); ctx.translate(540, 470); cbTrophy(0, 0, 1.5, lt); ctx.restore(); cbGlow(540, 450, 360, '#ffd23f', 0.3);
  s5Ground(1240, '#2a1a24', '#140c12', {}); cbShape(cbP.rr(LW0, 1240, LW1 - LW0, 40, 0), '#ffd23f', { flat: true, shade: 0, lw: 5 });
  cbSpot(250, -200, 0.6); cbSpot(830, -200, 0.6);
}
function cbTrophy(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-70, 90, 140, 40, 6), '#3a2a1a', { bb: [90, 130], shade: 5 }); cbShape(cbP.rr(-20, 30, 40, 64, 6), '#e8b830', { bb: [30, 94], shade: 5 });
  cbShape(cbP.smooth([[-90, -120], [90, -120], [80, -40], [0, 40], [-80, -40]]), '#f2c440', { bb: [-120, 40], shade: 10 });
  for (const sd of [-1, 1]) { ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#e8b830'; ctx.beginPath(); ctx.arc(sd * 90, -80, 34, sd > 0 ? -1.2 : Math.PI - 1.9, sd > 0 ? 1.9 : Math.PI + 1.2); ctx.stroke(); ctx.restore(); }
  cbStar(0, -60, 28, '#fff6c2'); cbSparkle(50 + Math.sin(lt * 5) * 6, -110, 16); ctx.restore(); }
// ---- 11. a dark backstage corridor: cables, cases, a red EXIT light, a door ajar
function setBackstage(lt) { lRoom('#2a2630', '#1f1c24', { pattern: 'panel', fy: 1240 }); ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(LW0, -900, LW1 - LW0, 3400); ctx.restore();
  cbShape(cbP.rr(380, 560, 320, 680, 6), '#14121a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.poly([[380, 560], [520, 600], [520, 1200], [380, 1240]]), '#3a3442', { bb: [560, 1240], shade: 5, lw: 5 }); cbGlow(620, 900, 200, '#ffe7b0', 0.25);
  cbShape(cbP.rr(470, 470, 140, 60, 8), '#e0303a', { flat: true, shade: 0, lw: 4 }); cbText('EXIT', 540, 513, 38, { color: '#fff', stroke: 0 }); cbGlow(540, 500, 120, '#ff3a3a', 0.4);
  for (const [x, w, c] of [[-150, 260, '#3a3f48'], [880, 220, '#2a2d36'], [920, 160, '#4a4f58']]) cbShape(cbP.rr(x, 1240 - (x > 900 ? 300 : 160), w, x > 900 ? 140 : 160, 10), c, { bb: [1080, 1240], shade: 6 });
  ctx.save(); ctx.globalAlpha = 0.8; for (let i = 0; i < 3; i++) cbLine([[LW0, 1300 + i * 30], [200 + i * 200, 1330 + i * 20], [LW1, 1290 + i * 40]], { w: 7, c: '#111' }); ctx.restore();
}
// ---- 12. the agent's office: dark wood, a city view at night, a big desk with phones and contracts
function setAgentOffice(lt) { lRoom('#3a2e2a', '#5a4030', { pattern: 'panel', fy: 1240 });
  cbWindow(80, 180, 920, 560, (X, Y, WW, HH) => { const g = ctx.createLinearGradient(0, Y, 0, Y + HH); g.addColorStop(0, '#1a1a3a'); g.addColorStop(1, '#4a2f5c'); ctx.fillStyle = g; ctx.fillRect(X, Y, WW, HH); lSkyline(Y + HH + 20, '#22223a', '#ffd88a', 'ag', 380); }, { frame: '#2a201c' });
  cbShape(cbP.rr(LW0, 980, LW1 - LW0, 40, 0), '#2a201c', { flat: true, shade: 0, lw: 4 });
  lPlant(-150, 1240, 1.3); lLamp(1150, 300, 1);
}
function agentDesk(lt, o = {}) { cbShape(cbP.rr(-100, 1180, 1280, 70, 10), '#6a4a34', { bb: [1180, 1250], shade: 8 }); cbShape(cbP.rr(-80, 1250, 1240, 420, 0), '#5a3e2c', { bb: [1250, 1670], shade: 10 });
  for (let i = 0; i < (o.papers ?? 5); i++) { ctx.save(); ctx.translate(780 + (i % 3) * 18, 1176 - i * 9); ctx.rotate(-0.05 + i * 0.03); cbShape(cbP.rr(-90, -10, 180, 14, 3), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  cbShape(cbP.rr(140, 1130, 150, 50, 10), '#1b1b20', { flat: true, shade: 0, lw: 4 }); if (mod(lt * 3, 1) < 0.5) cbGlow(215, 1140, 50, '#ff3a3a', 0.8); }
// ---- 13. a clinic: pale green, an exam bed, a cross, an eye chart, a desk calendar
function setClinic(lt) { lRoom('#e2f2ec', '#c9d6dc', { pattern: 'tiles', boards: false, fy: 1240 });
  cbShape(cbP.rr(760, 280, 200, 280, 10), '#ffffff', { flat: true, shade: 0, lw: 5 }); ['E', 'F P', 'T O Z', 'L P E D'].forEach((s, i) => cbText(s, 860, 350 + i * 56, 60 - i * 10, { color: CB.line, stroke: 0 }));
  cbShape(cbP.multi(cbP.rr(140, 300, 140, 46, 8), cbP.rr(187, 253, 46, 140, 8)), '#e0403a', { flat: true, shade: 0, lw: 5 });
  const top = cbBed(-60, 1300, 480, { sheet: '#ffffff', frame: '#9ab8c8' }); cbShape(cbP.ell(0, top + 10, 70, 26), '#ffffff', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(1040, 760, 26, 480, 8), '#9aa2ae', { flat: true, shade: 0, lw: 4 });
}
// ---- 14. a dressing room: the mirror with bulbs, the makeup table, a clothes rail
function setDressing(lt, dim = 0) { lRoom('#5a3a5a', '#3a2a3a', { pattern: 'dots', fy: 1240 });
  cbShape(cbP.rr(120, 220, 840, 640, 20), '#f2e6d8', { bb: [220, 860], shade: 8, lw: 7 }); cbShape(cbP.rr(170, 270, 740, 540, 10), '#b9c8d8', { flat: true, shade: 0, lw: 5 });
  ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(300, 270); ctx.lineTo(450, 270); ctx.lineTo(260, 810); ctx.lineTo(170, 810); ctx.fill(); ctx.restore();
  for (let i = 0; i < 9; i++) for (const [x, y] of [[150 + i * 98, 240], [150 + i * 98, 840]]) { const on = dim && (i * 7 % 5 === 0) && mod(lt * 4 + i, 1) < 0.5 ? 0.2 : 1; cbShape(cbP.ell(x, y, 22, 22), '#fff6c2', { flat: true, shade: 0, lw: 3, alpha: on }); cbGlow(x, y, 60, '#fff2b0', 0.4 * on); }
  cbShape(cbP.rr(40, 940, 1000, 50, 10), '#d8c0a0', { bb: [940, 990], shade: 6 }); cbShape(cbP.rr(60, 990, 960, 250, 0), '#b89a7a', { bb: [990, 1240], shade: 8 });
  for (const [x, c] of [[200, '#ff4f9a'], [260, '#e0403a'], [330, '#ffd23f']]) cbShape(cbP.rr(x, 880, 28, 64, 8), c, { bb: [880, 944], shade: 4, lw: 3 });
}
// ---- 15. a film archive: shelves of anonymous discs (just colours), film cans
function setArchive(lt) { lRoom('#2f3446', '#262a38', { fy: 1240 });
  for (let s = 0; s < 5; s++) { const y = -60 + s * 260; cbShape(cbP.rr(LW0, y + 200, LW1 - LW0, 26, 4), '#7a5a3a', { bb: [y + 200, y + 226], shade: 4 });
    const R = RNG('dvd' + s); for (let x = LW0; x < LW1; x += 34) cbShape(cbP.rr(x, y + 40 + R.r(0, 30), 28, 160 - R.r(0, 30), 3), ['#ff4f9a', '#3f6fae', '#ffd23f', '#e0403a', '#8a5aa8', '#3fae5a'][Math.floor(R.r(0, 6))], { flat: true, shade: 0, lw: 2.5 }); }
}
// ---- 16. a pink podcast studio: acoustic foam, neon «ON AIR», two mics on arms
function setPodcast(lt) { lRoom('#2a1f3a', '#3a2a4a', { fy: 1240, boards: false });
  for (let y = -700; y < 1200; y += 90) for (let x = LW0 + ((y / 90) & 1) * 45; x < LW1; x += 90) cbShape(cbP.poly([[x, y], [x + 45, y + 45], [x, y + 90], [x - 45, y + 45]]), (x + y) % 180 ? '#3a2a50' : '#32244a', { flat: true, shade: 0, lw: 2 });
  cbShape(cbP.rr(300, 260, 480, 140, 20), '#1b1424', { flat: true, shade: 0, lw: 6 }); lNeon('ON AIR', 540, 360, 90, '#ff4f9a', lt); cbGlow(540, 330, 300, '#ff4f9a', 0.35);
  cbShape(cbP.rr(-120, 1150, 1320, 60, 14), '#5a4a6a', { bb: [1150, 1210], shade: 6 });
}
function lMic(x, y, s = 1, ang = -0.4) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [Math.sin(ang) * 260, -Math.cos(ang) * 260]], { w: 10, c: '#2a2d36' }); ctx.translate(Math.sin(ang) * 260, -Math.cos(ang) * 260); cbShape(cbP.rr(-34, -90, 68, 130, 34), '#3a3f48', { bb: [-90, 40], shade: 6 }); for (let i = 0; i < 5; i++) cbLine([[-28, -70 + i * 20], [28, -70 + i * 20]], { w: 3, c: '#5a5f6a' }); ctx.restore(); }
// ---- 17. a basketball court: hardwood, the hoop, an arena of seats in the dark
function setCourt(lt) { s5Grad(['#0f0f1a', '#1f1f30', '#2a2a40']); for (let r = 0; r < 8; r++) { const R = RNG('seat' + r); for (let x = LW0; x < LW1; x += 40) cbShape(cbP.ell(x, 300 + r * 70, 16, 14), R.r(0, 1) < 0.5 ? '#3a3a58' : '#4a2a3a', { flat: true, shade: 0, line: false }); }
  cbSpot(540, -300, 0.5);
  s5Ground(1000, '#d89a5a', '#c9884a', {}); for (let x = LW0; x < LW1; x += 80) cbLine([[x, 1000], [x - 200, 2400]], { w: 3, c: 'rgba(120,70,30,0.35)' });
  ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(540, 1500, 420, 140, 0, 0, TAU); ctx.stroke(); ctx.restore();
  cbShape(cbP.rr(1100, -100, 30, 1100, 6), '#6a6f7a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(860, 160, 300, 200, 8), 'rgba(255,255,255,0.85)', { flat: true, shade: 0, lw: 6 }); ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#e0603a'; ctx.beginPath(); ctx.ellipse(960, 380, 90, 22, 0, 0, TAU); ctx.stroke(); ctx.restore();
}
// ---- 18. the crypto world: a pink-violet grid horizon, floating coins, a rising chart
function setCrypto(lt, crash = 0) { s5Grad(['#1a0f3a', '#3a1a5c', '#7a2a7a']);
  ctx.save(); ctx.strokeStyle = 'rgba(255,80,180,0.6)'; ctx.lineWidth = 3; for (let i = 0; i < 14; i++) { const y = 1100 + i * i * 9 + mod(lt * 40, 30); ctx.beginPath(); ctx.moveTo(LW0, y); ctx.lineTo(LW1, y); ctx.stroke(); } for (let x = -1200; x < 2400; x += 140) { ctx.beginPath(); ctx.moveTo(540 + (x - 540) * 0.15, 1100); ctx.lineTo(x, 2400); ctx.stroke(); } ctx.restore();
  s5Sun(540, 1000, 260); ctx.save(); ctx.fillStyle = '#1a0f3a'; for (let i = 0; i < 6; i++) ctx.fillRect(200, 930 + i * 26, 700, 6 + i * 2); ctx.restore();
  const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([LW0 + 200 + u * 1500, 800 - (crash ? (u < 0.6 ? u * 900 : 540 - (u - 0.6) * 2200 * crash) : u * 700) + Math.sin(i * 2.1) * 40]); }
  ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = crash ? '#ff3a5a' : '#3affb0'; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 24; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
}
function nftCoin(x, y, s, lt, i = 0) { ctx.save(); ctx.translate(x, y + Math.sin(lt * 2 + i) * 12); ctx.scale(s * Math.abs(Math.cos(lt * 1.5 + i)) * 0.6 + s * 0.4, s); cbShape(cbP.ell(0, 0, 70, 70), '#ff7ac0', { bb: [-70, 70], shade: 10, lw: 6 }); cbShape(cbP.ell(0, 0, 50, 50), '#ffb3dc', { flat: true, shade: 0, lw: 4 }); cbText('♥', 0, 18, 50, { color: '#ff2f86', stroke: 0 }); ctx.restore(); }
// ---- 19. a press room: blue backdrop with logos (generic), a lectern with microphones
function setPress(lt) { s5Grad(['#1f3a6a', '#2a4a80', '#355a94']); for (let y = -700; y < 1200; y += 140) for (let x = LW0 + ((y / 140) & 1) * 120; x < LW1; x += 240) { cbShape(cbP.ell(x, y, 40, 40), '#ffffff', { flat: true, shade: 0, line: false, alpha: 0.12 }); }
  s5Ground(1240, '#3a3a48', '#22222c', {}); for (let i = 0; i < 6; i++) { const u = mod(lt * 1.3 + i * 0.37, 1); if (u < 0.08) cbGlow(-100 + i * 260, 1300, 200, '#ffffff', 0.9); }
}
function lectern(x, s = 1, sign = '') { ctx.save(); ctx.translate(x, 1420); ctx.scale(s, s); cbShape(cbP.poly([[-150, -360], [150, -360], [120, 0], [-120, 0]]), '#6a4a34', { bb: [-360, 0], shade: 10 }); cbShape(cbP.rr(-170, -390, 340, 40, 8), '#5a3e2c', { bb: [-390, -350], shade: 5 });
  if (sign) { cbShape(cbP.rr(-110, -300, 220, 90, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText(sign, 0, -240, 40, { color: '#e0403a', stroke: 0 }); }
  for (const a of [-0.3, 0, 0.3]) { ctx.save(); ctx.translate(0, -390); ctx.rotate(a); cbLine([[0, 0], [0, -110]], { w: 6, c: '#2a2d36' }); cbShape(cbP.ell(0, -126, 20, 26), ['#e0403a', '#3f6fae', '#2a2d36'][Math.round(a * 3.3 + 1)], { flat: true, shade: 0, lw: 3 }); ctx.restore(); } ctx.restore(); }
// ---- 20. a bedroom at night: moonlit window, fairy lights, a bed with pink sheets
function setNightBedroom(lt, pink = true) { lRoom('#2f3156', '#4a3a50', { pattern: 'stripes', fy: 1240 });
  cbWindow(660, 220, 300, 360, (X, Y, WW, HH) => { const g = ctx.createLinearGradient(0, Y, 0, Y + HH); g.addColorStop(0, '#0f1438'); g.addColorStop(1, '#2a2f6a'); ctx.fillStyle = g; ctx.fillRect(X, Y, WW, HH); cbShape(cbP.ell(X + WW * 0.7, Y + HH * 0.3, 44, 44), '#fff6d0', { flat: true, shade: 0, lw: 3 }); lSkyline(Y + HH, '#1a1d3a', '#ffd88a', 'nb', 150); }, { frame: '#e8e0f0' });
  for (let i = 0; i < 14; i++) { const x = -100 + i * 90, y = 140 + Math.sin(i * 0.9) * 30; cbGlow(x, y, 40, ['#ffd23f', '#ff7ac0', '#7af0ff'][i % 3], 0.6 + 0.3 * Math.sin(lt * 3 + i)); cbShape(cbP.ell(x, y, 10, 14), ['#ffd23f', '#ff7ac0', '#7af0ff'][i % 3], { flat: true, shade: 0, lw: 2 }); }
  cbShape(cbP.rr(-260, 1040, 700, 220, 30), pink ? '#ff9fc8' : '#9fb4ff', { bb: [1040, 1260], shade: 10 }); cbShape(cbP.rr(-280, 820, 60, 440, 20), '#e8d8f0', { bb: [820, 1260], shade: 6 }); cbShape(cbP.ell(-120, 1030, 110, 46), '#ffffff', { flat: true, shade: 0, lw: 4 });
}
// ---- 21. a modern glass office (the creative director): white desk, glass wall, the city by day
function setModernOffice(lt) { s5Grad(['#bfe6ff', '#dff2ff', '#f4fbff']); lSkyline(1100, '#9fb8d8', '#ffffff', 'mo', 600);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff'; ctx.fillRect(LW0, -900, LW1 - LW0, 2100); ctx.restore(); for (let x = LW0; x < LW1; x += 260) cbShape(cbP.rr(x, -900, 16, 2140, 4), '#c9d6e4', { flat: true, shade: 0, lw: 3 });
  s5Ground(1240, '#f2f2f4', '#dcdce2', {}); lPlant(1080, 1300, 1.2);
  cbShape(cbP.rr(160, 1120, 760, 40, 12), '#ffffff', { bb: [1120, 1160], shade: 5 }); for (const x of [200, 880]) cbShape(cbP.rr(x - 8, 1160, 16, 180, 4), '#c9d0da', { flat: true, shade: 0, lw: 3 });
}
// ---- 22. an AI lab: dark teal, data columns falling, a holographic ring on the floor
function setAILab(lt) { s5Grad(['#04121c', '#082436', '#0c3448']);
  const R = RNG('code'); ctx.save(); for (let c = 0; c < 26; c++) { const x = LW0 + c * 90, sp = R.r(80, 220); for (let k = 0; k < 18; k++) { const y = mod(R.r(0, 3000) + lt * sp + k * 60, 3200) - 900; ctx.globalAlpha = 0.15 + 0.25 * (k / 18); cbText(R.r(0, 1) < 0.5 ? '1' : '0', x, y, 34, { color: '#3affd0', stroke: 0 }); } } ctx.restore();
  s5Ground(1240, '#0a2a3a', '#041824', {}); for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.6 - i * 0.15; ctx.lineWidth = 8; ctx.strokeStyle = '#3ae8ff'; ctx.beginPath(); ctx.ellipse(540, 1420, 260 + i * 70 + Math.sin(lt * 3 + i) * 10, 60 + i * 16, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  cbGlow(540, 1100, 500, '#3ae8ff', 0.18);
}
function holoBeam(x, lt, a = 1) { ctx.save(); ctx.globalAlpha = 0.25 * a; const g = ctx.createLinearGradient(0, 400, 0, 1420); g.addColorStop(0, 'rgba(58,232,255,0)'); g.addColorStop(1, 'rgba(58,232,255,1)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 160, 400); ctx.lineTo(x + 160, 400); ctx.lineTo(x + 260, 1420); ctx.lineTo(x - 260, 1420); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.25 * a; ctx.fillStyle = '#bff8ff'; for (let y = 400; y < 1420; y += 24) ctx.fillRect(x - 300, y + mod(lt * 80, 24), 600, 3); ctx.restore(); }
// ---- 23. a hospital room, warm (the baby)
function setMaternity(lt) { lRoom('#fbe6ee', '#d8c4b4', { pattern: 'dots', fy: 1240 }); cbWindow(620, 230, 360, 340, (X, Y, WW, HH) => { cbClouds(X, Y, WW, HH, 'mat'); }, { frame: '#ffffff' });
  const top = cbBed(-140, 1330, 620, { frame: '#c8b4d8' }); cbShape(cbP.rr(-140, top - 30, 620, 60, 20), '#ffd1e6', { bb: [top - 30, top + 30], shade: 6 });
  cbShape(cbP.rr(160, 140, 260, 90, 16), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('ITS A BOY', 290, 202, 40, { color: '#3f8fd8', stroke: 0 });
  for (let i = 0; i < 3; i++) cbBalloon(1020 + i * 60, 620 - i * 50 + Math.sin(lt * 2 + i) * 10, ['#7ab8ff', '#ffffff', '#9fd0ff'][i], 0.9);
}
// ---- 24. a street protest / angry buyers: grey city, placards
function setAngryStreet(lt) { s5Grad(['#9aa6b4', '#b4bec8', '#cdd4dc']); lSkyline(1150, '#7a8696', '#c8d2dc', 'as', 600); s5Ground(1200, '#7a7f88', '#5a5f68', {}); }
function placard(x, y, s, str, lt, c = '#ffffff', i = 0) { ctx.save(); ctx.translate(x, y + Math.sin(lt * 7 + i) * 14); ctx.rotate(Math.sin(lt * 5 + i) * 0.08); ctx.scale(s, s); cbLine([[0, 0], [0, 240]], { w: 12, c: '#8a6a48' }); const w = Math.max(220, cbTextW(str, 52) + 50); cbShape(cbP.rr(-w / 2, -150, w, 150, 10), c, { bb: [-150, 0], shade: 6, lw: 6 }); cbText(str, 0, -55, 52, { color: '#e0303a', stroke: 0 }); ctx.restore(); }
// ---- 25. a vlog room: ring light, a camera on a tripod, a grey sofa
function setVlog(lt) { lRoom('#e8eef4', '#b8a48c', { pattern: 'stripes', fy: 1240 }); cbShape(cbP.rr(-200, 980, 640, 260, 40), '#8a93a6', { bb: [980, 1240], shade: 10 }); cbShape(cbP.rr(-220, 900, 680, 120, 40), '#9aa4b8', { bb: [900, 1020], shade: 8 });
  lPic(660, 320, 300, 200, (X, Y, WW, HH) => { s5Grad(['#ff9a5a', '#ffd9a0'], Y, Y + HH); }, '#ffffff'); }
function ringLight(x, y, s = 1, lt = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbLine([[0, 0], [0, 500]], { w: 10, c: '#3a3f48' }); ctx.lineWidth = 30; ctx.strokeStyle = '#fffbe8'; ctx.beginPath(); ctx.arc(0, -60, 110, 0, TAU); ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, -60, 126, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -60, 94, 0, TAU); ctx.stroke(); cbGlow(0, -60, 220, '#ffffff', 0.4); ctx.restore(); }
