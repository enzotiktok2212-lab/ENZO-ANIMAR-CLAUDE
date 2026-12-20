// =====================================================================
//  SE VOCÊ FOSSE… 3 — EPSTEIN: the places. ~40 sets, none repeated in consecutive actions; each one has depth
//  (far / mid / near layers), its own light (a key light, shafts, pools) and shadows (cast shadows, contact
//  shadows, a vignette). The mood goes warm → luxurious → cold/dark after the complaint. World: feet on G (1400).
// =====================================================================
// ---- light & shadow helpers
function epShaft(x, y, w, len, ang, c = 'rgba(255,240,200,0.22)') {   // a soft light shaft (window / spotlight)
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); const g = ctx.createLinearGradient(0, 0, 0, len); g.addColorStop(0, c); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.globalCompositeOperation = 'screen'; ctx.beginPath(); ctx.moveTo(-w * 0.3, 0); ctx.lineTo(w * 0.3, 0); ctx.lineTo(w, len); ctx.lineTo(-w, len); ctx.closePath(); ctx.fill(); ctx.restore();
}
function epPool(x, y, rx, ry, c = 'rgba(255,230,170,0.35)') {   // a pool of light on the floor
  ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, c); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill(); ctx.restore();
}
function epCastShadow(x, y, w, h, skew = 0.6, a = 0.22) {   // a long cast shadow on the floor (behind a figure / an object)
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#140c10'; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w / 2 + h * skew, y - h * 0.18); ctx.lineTo(x - w / 2 + h * skew, y - h * 0.18); ctx.closePath(); ctx.filter = 'blur(6px)'; ctx.fill(); ctx.restore();
}
// screen-space grade, drawn with fx() so it sits over the whole shot: tint + vignette
function epGrade(tint, a = 0.18, vig = 0.45) {
  fx(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (tint) { ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = a; ctx.fillStyle = tint; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; }
    const g = ctx.createRadialGradient(W / 2, H * 0.48, W * 0.35, W / 2, H * 0.5, H * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(10,4,12,${vig})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); });
}
function epDust(lt, x0, x1, y0, y1, n = 22, c = 'rgba(255,246,214,0.7)') { s5Dust(lt, x0, x1, y0, y1, n, c); }
function epWindow(x, y, w, h, sky, o = {}) {   // a window with a view, frame, sill and the light it throws
  cbShape(cbP.rr(x - 16, y - 16, w + 32, h + 32, 8), o.frame || '#f4efe6', { bb: [y, y + h], shade: 6, lw: 6 });
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); sky(x, y, w, h); ctx.restore();
  cbLine([[x + w / 2, y], [x + w / 2, y + h]], { w: 10, c: o.frame || '#f4efe6' }); cbLine([[x, y + h / 2], [x + w, y + h / 2]], { w: 10, c: o.frame || '#f4efe6' });
  cbShape(cbP.rr(x - 30, y + h + 10, w + 60, 26, 6), cbTone(o.frame || '#f4efe6', -0.08), { bb: [y + h, y + h + 36], shade: 4, lw: 5 });
  if (o.shaft !== false) epShaft(x + w / 2, y + h * 0.3, w * 0.7, 1500, o.ang ?? -0.35, o.light || 'rgba(255,236,190,0.2)');
}
const skyDay = (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#7cc4f4'); g.addColorStop(1, '#d4eefc'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(x + w * 0.3, y + h * 0.3, w * 0.25, h * 0.08, 0, 0, TAU); ctx.fill(); };
const skyNight = (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#0e1430'); g.addColorStop(1, '#2a2c58'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { const R = RNG('ns' + i); ctx.fillRect(x + R.r(0, w), y + R.r(0, h * 0.7), 3, 3); } };
const skyCity = (x, y, w, h) => { skyDay(x, y, w, h); ctx.save(); ctx.translate(0, 0); const R = RNG('cw'); for (let bx = x; bx < x + w; bx += 50) { const bh = R.r(h * 0.3, h * 0.8); ctx.fillStyle = '#8aa0b8'; ctx.fillRect(bx, y + h - bh, 44, bh); } ctx.restore(); };

// ---- 1. Coney Island: the boardwalk, the beach, a Ferris wheel, gulls, a warm 1960s afternoon
function setConey(lt) {
  s5Grad(['#ffcf9a', '#ffe3bd', '#cfe9f6'], -900, 900); s5Sun(1250, 260, 120, lt, '#fff1c4'); s5Clouds(lt, 120, 4, 0.8);
  // the Ferris wheel, far
  ctx.save(); ctx.translate(-140, 560); ctx.globalAlpha = 0.9; ctx.lineWidth = 7; ctx.strokeStyle = '#d0533a'; ctx.beginPath(); ctx.arc(0, 0, 360, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 300, 0, TAU); ctx.stroke();
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + lt * 0.12; cbLine([[0, 0], [Math.cos(a) * 360, Math.sin(a) * 360]], { w: 4, c: '#d0533a' }); cbShape(cbP.rr(Math.cos(a) * 360 - 26, Math.sin(a) * 360, 52, 44, 8), ['#ffd23f', '#3f8fd8', '#e0403a', '#3fae6a'][i % 4], { flat: true, shade: 0, lw: 4 }); }
  cbLine([[-200, 700], [0, 0], [200, 700]], { w: 12, c: '#a8432e' }); ctx.restore();
  cbSea(900, 260); s5Haze(880, 120, '#fff3dc', 0.4);
  // the sand and the boardwalk with its rail
  s5Ground(1180, '#f2d9a8', '#e4c287', {}); ctx.fillStyle = '#b88a5a'; ctx.fillRect(LW0, 1180, LW1 - LW0, 70);
  ctx.strokeStyle = '#8a6440'; ctx.lineWidth = 4; for (let x = LW0; x < LW1; x += 46) { ctx.beginPath(); ctx.moveTo(x, 1180); ctx.lineTo(x, 1250); ctx.stroke(); }
  for (let x = LW0; x < LW1; x += 180) cbLine([[x, 1180], [x, 1060]], { w: 10, c: '#f4efe6' }); cbLine([[LW0, 1070], [LW1, 1070]], { w: 10, c: '#f4efe6' }); cbLine([[LW0, 1120], [LW1, 1120]], { w: 6, c: '#f4efe6' });
  for (let i = 0; i < 4; i++) { const u = mod(lt * 0.15 + i / 4, 1); cbLine([[LW0 + u * 2300 - 20, 320 + i * 60], [LW0 + u * 2300, 310 + i * 60], [LW0 + u * 2300 + 20, 320 + i * 60]], { w: 4, c: '#ffffff', curve: true }); }
  epShaft(1250, 200, 260, 1600, 0.5, 'rgba(255,214,150,0.18)');
}
// ---- 2. a modest Brooklyn kitchen: an oilcloth table, a radio, a dripping tap, late light
function setKitchenE(lt) {
  lRoom('#e9d8b8', '#9a7a5a', { pattern: 'tiles', fy: 1240 });
  epWindow(620, 240, 340, 380, skyCity, { ang: -0.45 });
  cbShape(cbP.rr(-120, 760, 520, 480, 10), '#e8e2d4', { bb: [760, 1240], shade: 8 }); cbShape(cbP.rr(-110, 700, 500, 70, 8), '#c8c0b0', { bb: [700, 770], shade: 4 });
  cbLine([[130, 700], [130, 640], [170, 640]], { w: 10, c: '#a8a8b0' }); if (mod(lt * 1.3, 1) < 0.5) cbShape(cbP.ell(170, 660 + mod(lt * 1.3, 1) * 80, 7, 10), '#9fd3f4', { flat: true, shade: 0, lw: 2 });
  cbShape(cbP.rr(1060, 500, 260, 160, 18), '#c87a3a', { bb: [500, 660], shade: 6 }); cbShape(cbP.ell(1120, 580, 40, 40), '#3a2a1e', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.globalAlpha = 0.5; cbNotes(1200, 470, lt, 3, '#6a4a2a'); ctx.restore();
  cbLamp(540, -100);
}
function cbLamp(x, y) { cbLine([[x, -900], [x, y + 80]], { w: 5, c: '#3a3030' }); cbShape(cbP.poly([[x - 90, y + 170], [x + 90, y + 170], [x + 50, y + 80], [x - 50, y + 80]]), '#2f6a4a', { bb: [y + 80, y + 170], shade: 6 }); cbGlow(x, y + 200, 300, '#ffe2a0', 0.35); epPool(x, 1300, 520, 120); }
// ---- 3. a living room with an upright piano, a rug, family photos and afternoon light
function setPianoRoom(lt) {
  lRoom('#d8c8e8', '#8a5a3a', { pattern: 'stripes', fy: 1240 });
  epWindow(-260, 260, 360, 420, skyDay, { ang: 0.35, light: 'rgba(255,236,200,0.26)' });
  for (let i = 0; i < 3; i++) lPic(700 + i * 170, 360 + (i % 2) * 40, 120, 150, (x, y, w, h) => { s5Grad(['#c8d8e8', '#a8b8c8'], y, y + h); cbShape(cbP.ell(x + w / 2, y + h * 0.45, 26, 30), '#e2b896', { flat: true, shade: 0, lw: 2 }); });
  cbShape(cbP.ell(540, 1520, 640, 110), '#a8343a', { bb: [1420, 1620], shade: 6, lw: 5 }); cbShape(cbP.ell(540, 1520, 560, 86), '#c84a4a', { flat: true, shade: 0, lw: 0, line: false });
  lPlant(1260, 1240, 1.1);
}
function epPiano(x, y, s, lt, keysK = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-300, -520, 600, 520, 18), '#2a1a14', { bb: [-520, 0], shade: 12 }); cbShape(cbP.rr(-320, -540, 640, 50, 10), '#3a2418', { bb: [-540, -490], shade: 5 });
  cbShape(cbP.rr(-260, -460, 520, 180, 10), '#3a2418', { bb: [-460, -280], shade: 6 }); cbShape(cbP.rr(-120, -440, 240, 140, 6), '#f4eede', { flat: true, shade: 0, lw: 3 });
  ctx.save(); ctx.globalAlpha = 0.6; for (let k = 0; k < 4; k++) cbLine([[-100, -410 + k * 30], [100, -410 + k * 30]], { w: 2, c: '#4a3a2a' }); ctx.restore();
  cbShape(cbP.rr(-310, -270, 620, 80, 6), '#f8f6ee', { flat: true, shade: 0, lw: 4 }); for (let k = 0; k < 18; k++) { const down = keysK && mod(lt * 6 + k * 0.37, 1) < 0.2; ctx.fillStyle = down ? '#ffd23f' : 'rgba(0,0,0,0)'; ctx.fillRect(-306 + k * 34.3, -266, 32, 72); cbLine([[-310 + k * 34.4, -270], [-310 + k * 34.4, -190]], { w: 2, c: '#9a9a9a' }); if (k % 7 !== 2 && k % 7 !== 6) cbShape(cbP.rr(-310 + k * 34.4 + 22, -270, 22, 46, 3), '#1b1b20', { flat: true, shade: 0, lw: 0, line: false }); }
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 270 - 15, -190, 30, 190, 6), '#2a1a14', { bb: [-190, 0], shade: 4 }); ctx.restore(); }
// ---- 4. a 1960s Brooklyn classroom (stairs of grades), chalk dust in the light
function setSchool60(lt, board) {
  lRoom('#cfe0c8', '#b08a5e', { pattern: 'panel', fy: 1240 });
  cbShape(cbP.rr(80, 260, 920, 440, 14), '#6a4a2e', { bb: [260, 700], shade: 6 }); cbShape(cbP.rr(110, 290, 860, 380, 8), '#2f4a3a', { flat: true, shade: 0, lw: 5 });
  if (board) board(); cbClock(1180, 330, 0.9, 10, 10);
  epWindow(-420, 260, 300, 440, skyDay, { ang: 0.4 }); epDust(lt, -300, 800, 300, 1100, 18);
  for (const x of [120, 560, 1000]) { cbShape(cbP.rr(x - 150, 1260, 300, 40, 8), '#c89a62', { bb: [1260, 1300], shade: 4 }); for (const sd of [-1, 1]) cbLine([[x + sd * 130, 1300], [x + sd * 130, 1420]], { w: 9, c: '#5a5a60' }); }
}
// ---- 5. a university quad: two brick facades with columns and steps, autumn leaves
function setCampus(lt) {
  s5Grad(['#9cc8ea', '#d8ecf8'], -900, 700); s5Clouds(lt, 160, 3, 0.7);
  for (const [x, c, n] of [[-120, '#a8553a', 'COLLEGE'], [760, '#8a4a3a', 'UNIVERSITY']]) {
    cbShape(cbP.rr(x - 380, 380, 760, 860, 8), c, { bb: [380, 1240], shade: 10 }); cbShape(cbP.poly([[x - 420, 400], [x + 420, 400], [x, 220]]), cbTone(c, -0.1), { bb: [220, 400], shade: 6 });
    for (let k = 0; k < 5; k++) cbShape(cbP.rr(x - 320 + k * 150, 560, 46, 600, 8), '#efe6d4', { bb: [560, 1160], shade: 5 });
    cbShape(cbP.rr(x - 300, 460, 600, 70, 6), '#efe6d4', { flat: true, shade: 0, lw: 4 }); cbText(n, x, 512, 46, { color: '#5a3a2a', stroke: 0 });
    for (let k = 0; k < 3; k++) cbShape(cbP.rr(x - 400 + k * 20, 1160 + k * 30, 800 - k * 40, 34, 4), '#d8cfbe', { bb: [1160, 1260], shade: 3 });
  }
  s5Ground(1250, '#7ab05a', '#5a9040', {}); cbLeaves(lt, 12, 0.9, 'camp');
}
// ---- 6. the Dalton-like private school: wood panels, portraits, a brass plaque, a grand staircase
function setEliteSchool(lt) {
  lRoom('#5a3a2a', '#6a4430', { pattern: 'panel', fy: 1240 });
  cbShape(cbP.rr(-560, 200, 2200, 70, 4), '#3a2418', { flat: true, shade: 0, lw: 4 });
  for (let k = 0; k < 3; k++) cbGlow(-200 + k * 700, 380, 200, '#ffd890', 0.35);
  cbShape(cbP.rr(260, 1000, 560, 60, 6), '#7a5236', { bb: [1000, 1060], shade: 4 }); for (let k = 0; k < 5; k++) cbShape(cbP.rr(200 - k * 30, 1060 + k * 36, 680 + k * 60, 38, 4), '#8a5e3e', { bb: [1060, 1240], shade: 3 });
  epShaft(540, -200, 300, 1700, 0, 'rgba(255,220,160,0.15)');
}
// ---- 7. Wall Street: canyon of towers, flags, a bronze bull, morning light between buildings
function setWallSt(lt) {
  s5Grad(['#ffd9b0', '#f4ecdf', '#c8d8e8'], -900, 900);
  for (const [x, w, h, c] of [[-560, 320, 2000, '#7a8494'], [-220, 280, 1600, '#9aa4b4'], [880, 300, 1700, '#8a94a4'], [1200, 380, 2100, '#6a7484']]) {
    cbShape(cbP.rr(x, 1240 - h, w, h + 400, 0), c, { bb: [1240 - h, 1240], shade: 10 });
    ctx.fillStyle = cbTone(c, -0.18); for (let y = 1240 - h + 40; y < 1200; y += 70) for (let xx = x + 24; xx < x + w - 30; xx += 56) ctx.fillRect(xx, y, 30, 44); }
  // the exchange facade with columns, far center
  cbShape(cbP.rr(140, 520, 800, 720, 4), '#e8e0d0', { bb: [520, 1240], shade: 8 }); cbShape(cbP.poly([[100, 540], [980, 540], [540, 360]]), '#ddd4c2', { bb: [360, 540], shade: 6 });
  for (let k = 0; k < 6; k++) cbShape(cbP.rr(180 + k * 135, 600, 50, 560, 8), '#f4eee2', { bb: [600, 1160], shade: 5 });
  cbFlagUS(540, 470, 1.2); s5Ground(1240, '#b8b0a4', '#9a9286', {});
  epShaft(540, -300, 260, 1800, 0.08, 'rgba(255,226,170,0.25)'); s5Haze(1100, 200, '#fff0dc', 0.3);
}
// ---- 8. the trading floor: screens with tickers, phones, green/red numbers, a crowd of desks
function setTrading(lt) {
  lFill('#1c2330'); cbShape(cbP.rr(-560, -900, 2300, 1300, 0), '#232c3c', { flat: true, shade: 0, lw: 0, line: false });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { const x = -480 + c * 250, y = -60 + r * 170; cbShape(cbP.rr(x, y, 220, 140, 8), '#0c1018', { flat: true, shade: 0, lw: 5 });
    const up = mod(c * 0.37 + r * 0.61 + lt * 0.3, 1) > 0.4; ctx.save(); ctx.beginPath(); ctx.rect(x + 8, y + 8, 204, 124); ctx.clip(); ctx.strokeStyle = up ? '#3fd06a' : '#ff4a4a'; ctx.lineWidth = 5; ctx.beginPath();
      for (let k = 0; k <= 10; k++) { const yy = y + 70 + Math.sin(k * 1.3 + c + r + lt * 2) * 30 * (up ? -1 : 1) - (up ? k * 4 : -k * 4); k ? ctx.lineTo(x + 10 + k * 20, yy) : ctx.moveTo(x + 10, yy); } ctx.stroke(); ctx.restore(); }
  cbShape(cbP.rr(-560, 520, 2300, 80, 0), '#0a0d14', { flat: true, shade: 0, lw: 0, line: false });
  ctx.save(); ctx.beginPath(); ctx.rect(-560, 520, 2300, 80); ctx.clip(); const off = mod(lt * 260, 900); for (let k = -1; k < 4; k++) cbText('BSC ▲ 2.4   DOW ▲ 1.1   IBM ▼ 0.6   ', -560 + k * 900 - off + 450, 578, 40, { color: '#ffd23f', stroke: 0 }); ctx.restore();
  lRoomFloor('#3a4458', 1240); for (const x of [-200, 300, 800, 1300]) { cbShape(cbP.rr(x - 200, 1120, 400, 50, 6), '#4a3a2e', { bb: [1120, 1170], shade: 4 }); cbShape(cbP.rr(x - 120, 1020, 240, 100, 6), '#0c1018', { flat: true, shade: 0, lw: 4 }); }
  cbGlow(540, 300, 900, '#3a7ad0', 0.18);
}
function lRoomFloor(c, fy) { const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, cbTone(c, -0.1)); g.addColorStop(1, cbTone(c, 0.1)); ctx.fillStyle = g; ctx.fillRect(LW0, fy, LW1 - LW0, 2400 - fy); }
// ---- 9. a corner office, blinds striping the light, a box of belongings
function setCornerOffice(lt, dim = 0) {
  lRoom('#c8ccd4', '#5a5a64', { pattern: 'panel', fy: 1240 });
  cbShape(cbP.rr(380, 160, 760, 620, 6), '#e8eef4', { bb: [160, 780], shade: 4 }); ctx.save(); ctx.beginPath(); ctx.rect(380, 160, 760, 620); ctx.clip(); skyCity(380, 160, 760, 620); for (let y = 160; y < 780; y += 34) { ctx.fillStyle = 'rgba(200,200,210,0.85)'; ctx.fillRect(380, y, 760, 16); } ctx.restore();
  for (let k = 0; k < 6; k++) epShaft(500 + k * 110, 400, 30, 1300, -0.5, 'rgba(255,240,210,0.12)');
  cbShape(cbP.rr(-200, 1080, 760, 60, 6), '#5a3a26', { bb: [1080, 1140], shade: 5 }); for (const x of [-170, 520]) cbShape(cbP.rr(x, 1140, 30, 180, 4), '#4a2e1e', { flat: true, shade: 0, lw: 3 });
  if (dim) { ctx.save(); ctx.globalAlpha = dim; lFill('rgba(10,10,20,0.5)'); ctx.restore(); }
}
// ---- 10. a 1980s detective/fixer den: maps, a world clock wall, a magnifier lamp, smoke
function setFixerDen(lt) {
  lRoom('#3a3440', '#2a2228', { pattern: 'brick', fy: 1240 });
  cbShape(cbP.rr(160, 220, 760, 460, 10), '#e8dcc0', { bb: [220, 680], shade: 5 }); ctx.save(); ctx.globalAlpha = 0.5; for (let k = 0; k < 7; k++) cbLine([[200 + k * 100, 260], [240 + k * 100, 640]], { w: 3, c: '#a89070', curve: true }); ctx.restore();
  for (const [x, y] of [[300, 380], [620, 330], [780, 520], [450, 560]]) cbPin(x, y, 0.8);
  ctx.save(); ctx.globalAlpha = 0.8; cbLine([[300, 380], [620, 330], [780, 520], [450, 560], [300, 380]], { w: 4, c: '#e0403a' }); ctx.restore();
  for (let k = 0; k < 4; k++) cbClock(-300 + k * 0 + (k % 2) * 160, 300 + Math.floor(k / 2) * 220, 0.6, 3 + k * 3, 0);
  cbLamp(1180, 300); s5Smoke(1300, 800, lt, 5, 1, '#cfc8d8', 0.25); epGrade('#ffb070', 0.2, 0.55);
}
// ---- 11. a luxury lingerie-brand storefront on Fifth Avenue: pink awning, gilded windows, a doorman, bokeh
function setVSStore(lt) {
  s5Grad(['#2a1830', '#4a2448', '#6a3058'], -900, 1300); for (let i = 0; i < 26; i++) { const R = RNG('bk' + i); cbGlow(R.r(LW0, LW1), R.r(-500, 900), R.r(30, 70), ['#ffd0e8', '#ffe8a8', '#ffffff'][i % 3], 0.4); }
  cbShape(cbP.rr(-80, 160, 1240, 1080, 6), '#f6e8ee', { bb: [160, 1240], shade: 8 }); cbShape(cbP.rr(-120, 300, 1320, 120, 30), '#ff5fa0', { bb: [300, 420], shade: 6 });
  for (let k = 0; k < 12; k++) cbShape(cbP.poly([[-120 + k * 110, 420], [-10 + k * 110, 420], [-65 + k * 110, 470]]), k % 2 ? '#ff5fa0' : '#ffffff', { flat: true, shade: 0, lw: 3 });
  cbText("VICTORIA'S SECRET", 540, 384, 58, { color: '#ffffff', stroke: 0 });
  for (const x of [40, 760]) { cbShape(cbP.rr(x, 560, 280, 560, 8), '#d8b040', { bb: [560, 1120], shade: 6 }); cbShape(cbP.rr(x + 16, 576, 248, 528, 4), '#ffe0ee', { flat: true, shade: 0, lw: 3 }); cbGlow(x + 140, 840, 220, '#ffd0e8', 0.5); }
  cbShape(cbP.rr(400, 620, 280, 620, 8), '#3a2430', { flat: true, shade: 0, lw: 5 });
  s5Ground(1240, '#b8a8b0', '#8a7a84', {}); epPool(540, 1320, 700, 120, 'rgba(255,190,220,0.3)');
}
// ---- 12. a Manhattan study: leather, a desk with a checkbook, a fireplace glow
function setStudy(lt) {
  lRoom('#4a2a24', '#3a2418', { pattern: 'panel', fy: 1240 });
  for (let k = 0; k < 4; k++) { cbShape(cbP.rr(-480 + k * 140, 220, 120, 900, 4), '#2a1810', { flat: true, shade: 0, lw: 3 }); for (let b = 0; b < 8; b++) cbShape(cbP.rr(-470 + k * 140, 240 + b * 110, 100, 90, 3), ['#8a2a2a', '#2a4a6a', '#6a5a2a', '#3a5a3a'][(b + k) % 4], { flat: true, shade: 0, lw: 2 }); }
  cbShape(cbP.rr(1040, 760, 420, 480, 10), '#6a5040', { bb: [760, 1240], shade: 6 }); cbShape(cbP.rr(1110, 900, 280, 340, 8), '#1a0e0a', { flat: true, shade: 0, lw: 4 });
  for (let k = 0; k < 3; k++) cbFlame(1200 + k * 50, 1200, 1.1, 1, Math.sin(lt * 3 + k) * 0.2, k); cbGlow(1250, 1100, 460, '#ff9a40', 0.35); epPool(1250, 1320, 600, 140, 'rgba(255,150,70,0.3)');
  cbShape(cbP.rr(260, 1060, 640, 60, 6), '#5a3220', { bb: [1060, 1120], shade: 5 }); cbShape(cbP.rr(290, 1120, 580, 200, 6), '#4a2818', { bb: [1120, 1320], shade: 5 });
  cbLamp(380, 700); epGrade('#ff9050', 0.15, 0.55);
}
// ---- 13. the Upper East Side townhouse: seven floors, limestone, wrought iron, a doorman canopy
function setTownhouse(lt, floorsK = 7) {
  s5Grad(['#f0c9a0', '#f4e4d0', '#c8d4e4'], -900, 900);
  for (const x of [-480, 1240]) { cbShape(cbP.rr(x, -200, 340, 1440, 0), '#b8a894', { bb: [-200, 1240], shade: 8 }); }
  const fl = 7, fh = 190, top = 1240 - fl * fh;
  cbShape(cbP.rr(-120, top, 1320, fl * fh, 4), '#e6dccb', { bb: [top, 1240], shade: 10 });
  for (let f = 0; f < fl; f++) { const y = 1240 - (f + 1) * fh; ctx.save(); ctx.globalAlpha = f < floorsK ? 1 : 0.25;
    for (let k = 0; k < 4; k++) { cbShape(cbP.rr(-40 + k * 320, y + 30, 170, 130, 6), '#2a3040', { flat: true, shade: 0, lw: 4 }); if (mod(k * 0.7 + f * 0.31, 1) > 0.4) cbGlow(-40 + k * 320 + 85, y + 95, 80, '#ffe0a0', 0.5); cbLine([[-50 + k * 320, y + 168], [140 + k * 320, y + 168]], { w: 6, c: '#3a3a40' }); }
    ctx.restore(); }
  cbShape(cbP.rr(380, 1040, 320, 200, 4), '#2a1a14', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[300, 1000], [780, 1000], [740, 1060], [340, 1060]]), '#1e2a3a', { bb: [1000, 1060], shade: 4 });
  s5Ground(1240, '#a8a098', '#8a8278', {}); epCastShadow(540, 1240, 1300, 600, 0.9, 0.18);
}
// ---- 14. the Caribbean: turquoise water, the island with palms, the striped temple on the hill, a yacht
function setIsland(lt, o = {}) {
  const night = o.night, storm = o.storm;
  s5Grad(night ? ['#0b1030', '#1a1e48', '#2a2a5a'] : storm ? ['#2a3038', '#4a5058', '#6a7078'] : ['#5cb8f0', '#a8dcf8', '#e4f6fc'], -900, 800);
  if (night) { s5Stars(60, 0.9); s5Moon(1200, 200, 70); } else if (!storm) { s5Sun(-200, 200, 110, lt, '#fff6d0'); s5Clouds(lt, 150, 4, 0.9); }
  const sea = ctx.createLinearGradient(0, 760, 0, 2400); sea.addColorStop(0, night ? '#14305a' : storm ? '#3a5060' : '#1fb0c8'); sea.addColorStop(1, night ? '#0a1830' : storm ? '#2a3a48' : '#0a7a9a'); ctx.fillStyle = sea; ctx.fillRect(LW0, 760, LW1 - LW0, 1700);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; for (let k = 0; k < 14; k++) { const y = 800 + k * 60, off = mod(lt * 40 + k * 70, 200); ctx.beginPath(); for (let x = LW0 - 200 + off; x < LW1; x += 200) { ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 40, y - 8, x + 80, y); } ctx.stroke(); } ctx.restore();
  // the island: sand ring, green hill, palms, the villa, the striped temple with its gold dome
  ctx.save(); ctx.translate(540, 1000); cbShape(cbP.ell(0, 30, 820, 150), '#f4e2b4', { bb: [-120, 180], shade: 6 }); cbShape(cbP.smooth([[-760, 40], [-500, -160], [-160, -300], [200, -280], [560, -150], [780, 40]]), '#3f9a5a', { bb: [-300, 40], shade: 12 });
  cbShape(cbP.rr(-560, -170, 300, 120, 10), '#f4eee2', { bb: [-170, -50], shade: 6 }); cbShape(cbP.poly([[-580, -170], [-240, -170], [-410, -250]]), '#3f8fd8', { bb: [-250, -170], shade: 4 });
  const T = o.temple ?? 1; if (T) epTemple(60, -280, 1, lt, o.dome ?? 1);
  for (const [x, s] of [[-700, 0.5], [-300, 0.45], [380, 0.5], [700, 0.42]]) lPalm(x, 20, s, lt);
  ctx.restore();
  if (o.yacht) { ctx.save(); ctx.translate(-260 + Math.sin(lt * 0.5) * 20, 1250); cbShape(cbP.poly([[-200, 0], [200, 0], [160, 60], [-160, 60]]), '#ffffff', { bb: [0, 60], shade: 5 }); cbShape(cbP.rr(-90, -60, 180, 60, 10), '#e8eef4', { bb: [-60, 0], shade: 4 }); ctx.restore(); }
  if (storm) { cbRain(0.8); cbWindLines(lt, 0.9, 'storm'); }
  epGrade(night ? '#3050a0' : storm ? '#506070' : '#ffd080', 0.15, 0.4);
}
// the temple: a cube with blue-and-white stripes, a gold dome, a door, columns
function epTemple(x, y, s, lt, dome = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-120, -150, 240, 150, 4), '#ffffff', { bb: [-150, 0], shade: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(-120, -150, 240, 150); ctx.clip(); for (let k = -4; k < 5; k++) { ctx.fillStyle = '#2f6ab8'; ctx.fillRect(-120, -150 + k * 34 + 17, 240, 17); } ctx.restore();
  ctx.beginPath(); ctx.rect(-120, -150, 240, 150); ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbShape(cbP.rr(-26, -80, 52, 80, [26, 26, 0, 0]), '#3a2418', { flat: true, shade: 0, lw: 4 });
  if (dome > 0) { ctx.save(); ctx.globalAlpha = dome; cbShape(() => { ctx.moveTo(-90, -150); ctx.quadraticCurveTo(-90, -270, 0, -280); ctx.quadraticCurveTo(90, -270, 90, -150); ctx.closePath(); }, '#f2c440', { bb: [-280, -150], shade: 10 }); cbSparkle(30 + Math.sin(lt * 3) * 10, -250, 14); ctx.restore(); }
  ctx.restore(); }
// ---- 15. an airfield / tarmac at dusk: runway lights, a hangar, a private Boeing
function setTarmac(lt, o = {}) {
  s5Grad(o.day ? ['#8cc4ec', '#d8ecf6'] : ['#ff9a6a', '#ffc89a', '#6a7aa8'], -900, 900); if (!o.day) s5Sun(900, 700, 140, lt, '#ffd08a');
  cbShape(cbP.rr(-560, 620, 760, 620, 8), '#7a8494', { bb: [620, 1240], shade: 8 }); cbShape(cbP.smooth([[-560, 640], [-180, 520], [200, 640]]), '#6a7484', { bb: [520, 640], shade: 4 });
  ctx.fillStyle = '#1a1e28'; ctx.fillRect(LW0, 1180, LW1 - LW0, 1300); ctx.fillStyle = '#ffffff'; for (let x = LW0; x < LW1; x += 200) ctx.fillRect(x, 1500, 110, 16);
  for (let x = LW0; x < LW1; x += 130) { const on = mod(lt * 2 - x / 400, 1) < 0.5; cbShape(cbP.ell(x, 1240, 10, 10), on ? '#ffd23f' : '#6a5a30', { flat: true, shade: 0, lw: 2 }); if (on) cbGlow(x, 1240, 40, '#ffd23f', 0.6); }
  epGrade(o.day ? '#ffffff' : '#ff9a60', 0.12, 0.45);
}
function epJet(x, y, s, rot = 0, o = {}) {   // a private Boeing 727: three tail engines, a T-tail, a long row of windows
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * (o.flip ? -1 : 1), s);
  cbShape(cbP.poly([[-60, -10], [120, 140], [190, 140], [60, -10]]), '#c8ccd4', { bb: [-10, 140], shade: 6 });
  cbShape(cbP.smooth([[-520, 0], [-470, -60], [380, -60], [500, -30], [520, 0], [500, 30], [-470, 40]]), '#f4f6fa', { bb: [-60, 40], shade: 10 });
  cbShape(cbP.poly([[-470, -55], [-560, -230], [-490, -230], [-380, -55]]), '#f4f6fa', { bb: [-230, -55], shade: 6 }); cbShape(cbP.rr(-600, -250, 170, 26, 8), '#e8eaf0', { bb: [-250, -224], shade: 3 });
  for (const yy of [-80, -45]) cbShape(cbP.rr(-440, yy - 10, 150, 46, 22), '#d8dce4', { bb: [yy - 10, yy + 36], shade: 5 });
  cbShape(cbP.poly([[-60, 6], [100, 150], [170, 150], [60, 6]]), '#e4e8ee', { bb: [6, 150], shade: 6 });
  cbLine([[-470, -4], [500, -4]], { w: 8, c: o.stripe || '#2f4a7a' }); for (let k = 0; k < 16; k++) cbShape(cbP.rr(-360 + k * 46, -38, 22, 24, 8), '#2a3a5a', { flat: true, shade: 0, lw: 2 });
  cbShape(cbP.smooth([[430, -48], [492, -24], [430, -20]]), '#1a2232', { flat: true, shade: 0, lw: 3 });
  if (o.name) cbText(o.name, -60, 30, 26, { color: '#2f4a7a', stroke: 0 });
  ctx.restore(); }
// ---- 16. the private cabin: cream leather seats, wood, oval windows with clouds
function setCabin(lt) {
  lFill('#e8dcc8'); cbShape(cbP.smooth([[-560, -900], [1700, -900], [1700, 300], [540, 160], [-560, 300]]), '#f4ece0', { bb: [-900, 300], shade: 6 });
  for (let k = 0; k < 6; k++) { const x = -420 + k * 380; cbShape(cbP.ell(x, 520, 80, 110), '#c8bca8', { bb: [410, 630], shade: 5 }); ctx.save(); ctx.beginPath(); ctx.ellipse(x, 520, 64, 94, 0, 0, TAU); ctx.clip(); skyDay(x - 70, 420, 140, 200); cbShape(cbP.ell(x + mod(lt * 80 + k * 30, 200) - 100, 560, 50, 18), '#ffffff', { flat: true, shade: 0, lw: 0, line: false }); ctx.restore(); epShaft(x, 520, 40, 900, 0.3, 'rgba(255,255,255,0.18)'); }
  lRoomFloor('#6a4a34', 1240); ctx.fillStyle = '#5a3a26'; ctx.fillRect(LW0, 1180, LW1 - LW0, 60);
}
function epSeat(x, y, s, c = '#efe2c8') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-130, -420, 260, 330, 50), c, { bb: [-420, -90], shade: 10 }); cbShape(cbP.rr(-150, -130, 300, 120, 30), cbTone(c, -0.05), { bb: [-130, -10], shade: 6 }); for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 150 - 25, -220, 50, 140, 20), cbTone(c, -0.1), { bb: [-220, -80], shade: 4 }); ctx.restore(); }
// ---- 17. a Florida club party: palms, a pool with ripples, lanterns, sunset
function setPalmClub(lt) {
  s5Grad(['#ff8a6a', '#ffb88a', '#ffe0b0'], -900, 800); s5Sun(540, 760, 180, lt, '#ffe0a0');
  cbShape(cbP.rr(-560, 520, 2300, 260, 0), '#f4e4cc', { bb: [520, 780], shade: 4 }); for (let k = 0; k < 9; k++) cbShape(cbP.rr(-500 + k * 260, 560, 120, 180, [60, 60, 0, 0]), '#3a5a7a', { flat: true, shade: 0, lw: 4 });
  for (const x of [-420, 1500, 120, 980]) lPalm(x, 1200, 0.95, lt);
  const g = ctx.createLinearGradient(0, 1240, 0, 1700); g.addColorStop(0, '#3fc8e0'); g.addColorStop(1, '#1a8ab0'); ctx.fillStyle = g; ctx.fillRect(LW0, 1300, LW1 - LW0, 900);
  ctx.save(); ctx.globalAlpha = 0.4; for (let k = 0; k < 10; k++) cbLine([[LW0 + mod(lt * 60 + k * 230, 2300), 1340 + k * 40], [LW0 + mod(lt * 60 + k * 230, 2300) + 120, 1340 + k * 40]], { w: 5, c: '#ffffff' }); ctx.restore();
  ctx.fillStyle = '#efe4d0'; ctx.fillRect(LW0, 1240, LW1 - LW0, 60);
  for (let k = 0; k < 9; k++) { const x = -500 + k * 260; cbLine([[x, 360], [x + 260, 360]], { w: 3, c: '#3a2a20', curve: true }); cbShape(cbP.ell(x + 130, 400, 22, 30), ['#ffd23f', '#ff6f6f', '#6fd0ff'][k % 3], { flat: true, shade: 0, lw: 3 }); cbGlow(x + 130, 400, 60, '#ffe0a0', 0.5); }
  epGrade('#ff9060', 0.2, 0.45);
}
// ---- 18. London: a palace gate, guards' boxes, a grey sky, red buses far
function setPalace(lt) {
  s5Grad(['#a8b4c4', '#c8d0dc', '#e0e4ea'], -900, 800); s5Clouds(lt, 140, 4, 0.7);
  cbShape(cbP.rr(-560, 300, 2300, 940, 0), '#d8ccb4', { bb: [300, 1240], shade: 8 }); for (let k = 0; k < 14; k++) cbShape(cbP.rr(-520 + k * 170, 420, 90, 140, 4), '#4a5060', { flat: true, shade: 0, lw: 3 });
  for (let k = 0; k < 14; k++) cbShape(cbP.rr(-520 + k * 170, 680, 90, 140, 4), '#4a5060', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.rr(-560, 940, 2300, 30, 0), '#2a2a30', { flat: true, shade: 0, lw: 0, line: false }); for (let x = LW0; x < LW1; x += 40) cbLine([[x, 970], [x, 1240]], { w: 7, c: '#1b1b20' }); for (let x = LW0; x < LW1; x += 40) cbShape(cbP.ell(x, 960, 9, 9), '#d8b040', { flat: true, shade: 0, lw: 2 });
  cbShape(cbP.smooth([[440, 960], [540, 880], [640, 960]]), '#d8b040', { bb: [880, 960], shade: 4 });
  s5Ground(1240, '#c8bca8', '#a89c88', {}); epGrade('#8090b0', 0.15, 0.45);
}
// ---- 19. the police station: blue light, a counter, a wanted board, fluorescent tubes
function setPolice(lt) {
  lRoom('#c8d4dc', '#8a949c', { pattern: 'tiles', fy: 1240 });
  for (let k = 0; k < 3; k++) { cbShape(cbP.rr(-200 + k * 600, 120, 320, 30, 10), '#f4f8fc', { flat: true, shade: 0, lw: 3 }); cbGlow(-40 + k * 600, 140, 260, '#e8f4ff', 0.35); }
  cbShape(cbP.rr(280, 260, 520, 120, 10), '#1e3a6a', { bb: [260, 380], shade: 6 }); cbText('POLÍCIA · PALM BEACH', 540, 336, 42, { color: '#ffffff', stroke: 0 });
  cbShape(cbP.poly([[540, 420], [600, 450], [600, 520], [540, 560], [480, 520], [480, 450]]), '#d8b040', { bb: [420, 560], shade: 6 });
  cbShape(cbP.rr(-200, 1000, 1480, 240, 8), '#5a6a7a', { bb: [1000, 1240], shade: 6 }); cbShape(cbP.rr(-220, 980, 1520, 40, 6), '#3a4a5a', { flat: true, shade: 0, lw: 4 });
  if (mod(lt * 1.5, 1) < 0.5) cbGlow(1400, 300, 400, '#3a6aff', 0.25); else cbGlow(-300, 300, 400, '#ff3a3a', 0.2);
}
// ---- 20. an FBI evidence room: a corkboard wall, red string, file boxes, a desk lamp
function setEvidence(lt) {
  lRoom('#3a4048', '#2a2e34', { pattern: 'panel', fy: 1240 });
  cbShape(cbP.rr(-200, 160, 1480, 820, 8), '#b8895a', { bb: [160, 980], shade: 6 });
  for (let k = 0; k < 6; k++) cbShape(cbP.rr(-460 + k * 0, 1040 - k * 0, 0, 0, 0), '#000', { flat: true });
  for (let k = 0; k < 5; k++) { const x = -480 + (k % 2) * 160, y = 1240 - (Math.floor(k / 2) + 1) * 130; cbShape(cbP.rr(x, y, 150, 130, 6), '#c8aa7a', { bb: [y, y + 130], shade: 5 }); cbText('FBI', x + 75, y + 80, 34, { color: '#3a2a1a', stroke: 0 }); }
  cbLamp(1300, 400); epGrade('#4060a0', 0.18, 0.6);
}
// ---- 21. a prison block corridor (cold green fluorescent), cells with bars
function setPrisonBlock(lt, o = {}) {
  lRoom('#7a8a84', '#4a524e', { pattern: 'brick', fy: 1240 });
  for (let k = 0; k < 4; k++) { const x = -480 + k * 560; cbShape(cbP.rr(x, 400, 420, 840, 4), '#1a1e20', { flat: true, shade: 0, lw: 5 }); for (let b = 0; b < 8; b++) cbLine([[x + 20 + b * 52, 400], [x + 20 + b * 52, 1240]], { w: 9, c: '#9aa4a8' }); cbLine([[x, 520], [x + 420, 520]], { w: 9, c: '#9aa4a8' }); }
  for (let k = 0; k < 3; k++) { cbShape(cbP.rr(-100 + k * 600, 130, 300, 24, 8), '#e8fff0', { flat: true, shade: 0, lw: 3 }); cbGlow(50 + k * 600, 150, 240, '#c8ffd8', o.dark ? 0.1 : 0.3); }
  if (o.dark) { ctx.save(); ctx.globalAlpha = 0.55; lFill('#05080a'); ctx.restore(); }
  epGrade('#60a080', 0.18, 0.6);
}
// ---- 22. a CCTV control room: a wall of monitors, many showing static or NO SIGNAL
function setCCTV(lt, k = 1) {
  lFill('#0e1216'); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const x = -420 + c * 300, y = -40 + r * 230, bad = mod(c * 0.53 + r * 0.29, 1) < k * 0.85;
    cbShape(cbP.rr(x, y, 270, 200, 10), '#1b2026', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.beginPath(); ctx.rect(x + 10, y + 10, 250, 180); ctx.clip();
    if (bad) { const R = RNG('st' + c + r + Math.floor(lt * 14)); for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(255,255,255,${R.r(0.1, 0.7)})`; ctx.fillRect(x + R.r(0, 260), y + R.r(0, 190), R.r(4, 18), 4); } cbText('SEM SINAL', x + 135, y + 112, 30, { color: '#ff5a5a', stroke: 4 }); }
    else { ctx.fillStyle = '#2a3a34'; ctx.fillRect(x, y, 270, 200); ctx.fillStyle = '#4a5a54'; ctx.fillRect(x + 40, y + 60, 190, 140); cbText('CAM ' + (r * 6 + c + 1), x + 60, y + 36, 22, { color: '#9affb0', stroke: 0 }); }
    ctx.restore(); }
  cbShape(cbP.rr(-560, 1000, 2300, 240, 0), '#2a2e34', { bb: [1000, 1240], shade: 6 }); lRoomFloor('#1a1c20', 1240); cbGlow(540, 400, 900, '#6080ff', 0.15);
}
// ---- 23. the Department of Justice: a stone facade, columns, flags, a grey dawn
function setDOJ(lt) {
  s5Grad(['#5a6478', '#8a94a8', '#b8c0cc'], -900, 900);
  cbShape(cbP.rr(-460, 200, 2000, 1040, 4), '#d8d0c0', { bb: [200, 1240], shade: 10 }); cbShape(cbP.rr(-480, 160, 2040, 90, 4), '#c8c0b0', { flat: true, shade: 0, lw: 5 });
  cbText('DEPARTAMENTO DE JUSTIÇA', 540, 222, 46, { color: '#3a3a40', stroke: 0 });
  for (let k = 0; k < 8; k++) cbShape(cbP.rr(-360 + k * 260, 300, 70, 900, 10), '#ece6da', { bb: [300, 1200], shade: 6 });
  for (const x of [80, 1000]) { cbLine([[x, 1240], [x, 600]], { w: 8, c: '#5a5a60' }); cbFlagUS(x + 70, 640, 0.9); }
  for (let k = 0; k < 4; k++) cbShape(cbP.rr(-560, 1200 + k * 30, 2300, 34, 0), cbTone('#c8c0b0', -k * 0.04), { flat: true, shade: 0, lw: 3 });
  epGrade('#506080', 0.2, 0.5);
}
// ---- 24. an empty courtroom: the bench, the eagle seal, an empty defendant's chair under a light
function setCourtE(lt) {
  lRoom('#6a4a34', '#4a3022', { pattern: 'panel', fy: 1240 });
  cbShape(cbP.rr(140, 620, 800, 420, 8), '#5a3a24', { bb: [620, 1040], shade: 8 }); cbShape(cbP.rr(120, 600, 840, 40, 6), '#4a2e1c', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(540, 380, 150, 150), '#d8b040', { bb: [230, 530], shade: 8 }); cbShape(cbP.ell(540, 380, 118, 118), '#1e3a6a', { flat: true, shade: 0, lw: 4 }); cbStar(540, 380, 60, '#f4f4f0');
  cbFlagUS(-200, 420, 1); epShaft(540, -300, 240, 1800, 0, 'rgba(255,230,180,0.2)');
}
// ---- 25. the Capitol: the dome at dusk, the chamber's vote board
function setCapitol(lt) {
  s5Grad(['#24305a', '#5a5a8a', '#e8a07a'], -900, 900); s5Stars(30, 0.6);
  ctx.save(); ctx.translate(540, 1240); cbShape(cbP.rr(-900, -360, 1800, 360, 4), '#e8e2d4', { bb: [-360, 0], shade: 8 }); for (let k = 0; k < 14; k++) cbShape(cbP.rr(-860 + k * 126, -320, 40, 300, 6), '#f4f0e6', { bb: [-320, -20], shade: 4 });
  cbShape(cbP.rr(-300, -560, 600, 200, 6), '#e8e2d4', { bb: [-560, -360], shade: 6 }); cbShape(() => { ctx.moveTo(-280, -560); ctx.quadraticCurveTo(-280, -900, 0, -930); ctx.quadraticCurveTo(280, -900, 280, -560); ctx.closePath(); }, '#f4f0e6', { bb: [-930, -560], shade: 12 });
  cbShape(cbP.rr(-40, -1040, 80, 120, 10), '#f4f0e6', { bb: [-1040, -920], shade: 4 }); cbGlow(0, -700, 500, '#ffe8c0', 0.3); ctx.restore();
  s5Ground(1240, '#4a5a4a', '#3a4a3a', {});
}
// ---- 26. a bookstore window at night, rain on the glass, warm light inside
function setBookstore(lt) {
  s5Grad(['#1a1a2a', '#2a2a3a'], -900, 1300); cbShape(cbP.rr(-200, 200, 1480, 1040, 8), '#3a2a24', { bb: [200, 1240], shade: 6 });
  cbShape(cbP.rr(-120, 300, 1320, 860, 6), '#ffe8c0', { flat: true, shade: 0, lw: 6 }); cbGlow(540, 700, 800, '#ffd890', 0.4);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) cbShape(cbP.rr(-80 + c * 140, 360 + r * 150, 110, 120, 4), ['#8a2a2a', '#2a4a6a', '#6a5a2a', '#3a5a3a', '#5a3a6a'][(r + c) % 5], { flat: true, shade: 0, lw: 2 });
  cbShape(cbP.rr(-560, 1240, 2300, 1200, 0), '#2a2a34', { flat: true, shade: 0, lw: 0, line: false }); epPool(540, 1320, 900, 140, 'rgba(255,210,150,0.35)');
  cbRain(0.6);
}
// ---- 27. a sunrise over the world: a hill, a long path, light breaking through clouds
function setSunrise(lt) {
  s5Grad(['#3a4a8a', '#e8909a', '#ffd8a0'], -900, 900); s5Sun(540, 900, 220, lt, '#fff0c0');
  for (let k = 0; k < 7; k++) epShaft(540, 900, 200, 2200, -1.2 + k * 0.4, 'rgba(255,240,200,0.14)');
  s5Clouds(lt, 320, 4, 0.6); cbShape(cbP.smooth([[-560, 1100], [0, 960], [540, 1000], [1100, 940], [1700, 1080], [1700, 2400], [-560, 2400]]), '#5a7a5a', { bb: [940, 1500], shade: 10 });
  s5Ground(1240, '#6a8a5a', '#4a6a3a', {});
}
