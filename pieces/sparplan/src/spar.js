// =====================================================================
//  spar.js — sets and props for "Sparplan: Jonas spart 10 Jahre, Kevin 37" (all new for this piece).
//  Sets: setDorm (Jonas' first flat, age 20, dusk), setFestival (night, stage + beams), setRoadside (broken car, day),
//  setRainStreet (cycling in the rain), setBeach (Kevin's holiday), setCrashRoom (red night, the crash),
//  setMaternity (Jonas becomes a dad), setLoft (Kevin's flat at 30), setYears (the race 40/50/60: two depot towers),
//  setTerrace (67, retirement, sunset), setSnowHill (compound interest as a snowball), setCinema (the 5-euro ticket).
//  Ageing: AGE(id, years) gives the look override (grey hair, wrinkles, Kevin's grey beard).
// =====================================================================
// ---------------------------------------------------------------- ageing
function AGE(id, y) {
  const g = clamp((y - 36) / 30), a = clamp((y - 34) / 30);
  const grey = (c) => mixHex(c, '#d6d6dc', g * 0.92);
  const L = LOOKS[id], o = { age: a };
  o.hair = grey(L.hair); o.hairD = grey(L.hairD); o.hairL = grey(L.hairL); o.brow = mixHex(L.brow, '#bdbdc4', g * 0.8);
  if (id === 'kevin' && y >= 45) o.beard = mixHex('#3a2a20', '#d8d8de', clamp((y - 45) / 20));
  return o;
}
const kvA = (x, y, s, yrs, T = {}) => char('kevin', x, y, s, { ...T, extras: { ...(T.extras || {}), look: { ...AGE('kevin', yrs), ...((T.extras || {}).look || {}) } } });
const jnA = (x, y, s, yrs, T = {}) => char('jonas', x, y, s, { ...T, extras: { ...(T.extras || {}), look: { ...AGE('jonas', yrs), ...((T.extras || {}).look || {}) } } });

// ---------------------------------------------------------------- small helpers
function wallPaint(c0, c1, y1 = FLOOR) { ctx.fillStyle = lin(0, -400, 0, y1, [[0, c0], [1, c1]]); ctx.fillRect(-700, -400, 2500, y1 + 400); }
function baseboard(y, c = '#e9e2d6') { fillRR(-700, y - 30, 2500, 34, 0, c); line(-700, y - 30, 1800, y - 30, 3, 'rgba(0,0,0,0.12)'); }
function windowDusk(x, y, w, h, o = {}) {   // a window frame with an evening city outside
  ctx.save(); rrPath(x, y, w, h, 8); ctx.clip();
  ctx.fillStyle = lin(0, y, 0, y + h, o.sky || [[0, '#2b3a7a'], [0.55, '#e7708a'], [1, '#ffb36b']]); ctx.fillRect(x, y, w, h);
  if (o.sun !== false) glow(x + w * 0.7, y + h * 0.78, 160, '#ffd08a', 0.6);
  ctx.save(); ctx.translate(0, 0); const R = RNG('wd' + x); let xx = x - 20;
  while (xx < x + w) { const bw = 40 + R.f() * 70, bh = h * (0.18 + R.f() * 0.35); fillRR(xx, y + h - bh, bw, bh + 10, 2, o.night ? '#141836' : '#3b2f55');
    for (let yy = y + h - bh + 10; yy < y + h; yy += 16) for (let x2 = xx + 6; x2 < xx + bw - 8; x2 += 13) if (R.f() < 0.4) { ctx.fillStyle = 'rgba(255,220,150,0.85)'; ctx.fillRect(x2, yy, 6, 8); }
    xx += bw + 4; }
  ctx.restore(); ctx.restore();
  ctx.lineWidth = 18; ctx.strokeStyle = o.frame || '#f2ede4'; rrPath(x, y, w, h, 8); ctx.stroke();
  line(x + w / 2, y, x + w / 2, y + h, 12, o.frame || '#f2ede4'); line(x, y + h * 0.45, x + w, y + h * 0.45, 12, o.frame || '#f2ede4');
  fillRR(x - 30, y + h + 6, w + 60, 22, 6, o.frame || '#f2ede4'); shadowEll(x + w / 2, y + h + 40, w * 0.6, 14, 0.15);
}
function sprPop(t0, k = 330, d = 13) { return TT < t0 ? 0 : springEase(TT - t0, k, d); }
function ageTag(str, t0, x = 540, y = 470, col = '#ffd23f') {   // the big "MIT 24" chapter tag
  if (TT < t0) return; const k = sprPop(t0, 300, 12); ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.scale(k, k);
  fillRR(-230, -78, 460, 156, 40, 'rgba(10,10,24,0.92)'); fillRR(-222, -70, 444, 140, 34, 'rgba(255,255,255,0.04)');
  tText(str, 0, 6, 96, { color: col, shadow: false, maxW: 420 }); ctx.restore();
}
function eurTxt(v) { return fmtEur(Math.round(v)); }

// ---------------------------------------------------------------- 1 · Jonas' first flat (age 20), dusk
function setDorm(o = {}) {
  RIM.c = '#ffb36b'; RIM.a = 0.55;
  wallPaint('#3f5a7a', '#5d7896');
  // wall texture: soft vertical paint strokes
  ctx.save(); ctx.globalAlpha = 0.05; for (let i = 0; i < 40; i++) { const R = RNG('dw', i); line(-600 + R.f() * 2300, -300, -600 + R.f() * 2300, FLOOR, 30 + R.f() * 40, '#ffffff'); } ctx.restore();
  windowDusk(620, 220, 520, 620);
  lightShaft(620, 1140, 200, 900, 840, FLOOR + 300, 0.12, '255,200,150');
  // posters + a pinboard
  poster(130, 420, 210, 290, '#ff6b6b', '#ffb36b', 'TOUR'); poster(-140, 470, 180, 250, '#3fd0c9', '#2b6fd4', 'SURF');
  stringLights(-300, 560, 160, 40);
  // shelf with books, a plant
  fillRR(-260, 780, 420, 18, 4, '#8a5a32'); for (let i = 0; i < 9; i++) { const R = RNG('bk', i); fillRR(-240 + i * 36, 780 - 70 - R.f() * 30, 28, 70 + R.f() * 30, 3, ['#d94f4f', '#3c7dd9', '#f2c94c', '#4fb06b', '#8f5bd9'][i % 5]); }
  plant(1290, FLOOR + 40, 1.1);
  baseboard(FLOOR + 30);
  woodPlanks(FLOOR + 30, FLOOR + 900, '#a8743f', '#7a4f26');
  rugPattern(540, FLOOR + 210, 640, 90, '#c8553d', '#e8a05a');
  glow(900, 600, 700, '#ffb36b', 0.18); dust('dorm', -200, 200, 1500, 1300, 24, 0.3);
  vignetteWorld();
}
function deskSetup(x, y, s, screenFn) {   // desk with a laptop showing screenFn (screen 300x190 centred), mug, lamp
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shadowEll(0, 250, 420, 30, 0.35);
  fillRR(-400, -10, 800, 40, 8, '#c08a52'); fillRR(-400, 22, 800, 12, 4, '#8a5a2c'); fillRR(-370, 30, 30, 230, 6, '#7a4f26'); fillRR(340, 30, 30, 230, 6, '#7a4f26');
  // laptop
  fillRR(-190, -250, 380, 240, 16, '#2b2a3a'); ctx.save(); rrPath(-176, -236, 352, 212, 8); ctx.clip(); ctx.translate(0, -130); screenFn && screenFn(); ctx.restore();
  poly([[-220, -10], [220, -10], [250, 8], [-250, 8]], '#bfc4cf');
  mug(300, -10, 0.9); deskLamp && deskLamp(-320, -10, 0.8);
  ctx.restore();
}
function brokerScreen(o = {}) {   // the savings-plan screen: ETF on the MSCI World, 100 €/month (approx 352x212)
  ctx.fillStyle = lin(0, -106, 0, 106, [[0, '#0c1c3c'], [1, '#08122a']]); ctx.fillRect(-176, -106, 352, 212);
  tText('SPARPLAN', -60, -78, 22, { color: '#8fb6ff', shadow: false, letter: 3 });
  fillRR(-160, -58, 320, 50, 10, 'rgba(255,255,255,0.08)'); tText('ETF · MSCI World', 0, -33, 26, { color: '#ffffff', shadow: false });
  tText('100 € / Monat', 0, 16, 34, { color: '#5dffa0', shadow: false });
  const k = o.done ? 1 : 0; fillRR(-90, 46, 180, 44, 22, k ? '#2bd673' : '#3b6fd4'); tText(k ? '✓ AKTIV' : 'STARTEN', 0, 69, 24, { color: '#ffffff', shadow: false });
}

// ---------------------------------------------------------------- 2 · the festival (night)
function setFestival(o = {}) {
  RIM.c = '#ff5ad1'; RIM.a = 0.7;
  ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#090418'], [0.6, '#2a0b48'], [1, '#5a1a5a']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  for (let i = 0; i < 60; i++) { const R = RNG('fs', i); circ(-600 + R.f() * 2200, -300 + R.f() * 600, 1 + R.f() * 2, `rgba(255,255,255,${0.3 + R.f() * 0.5})`); }
  // ferris wheel far left
  ctx.save(); ctx.translate(-180, 640); ctx.rotate(TT * 0.15); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(0, 0, Math.cos(a) * 330, Math.sin(a) * 330, 4, 'rgba(255,200,120,0.6)'); circ(Math.cos(a) * 330, Math.sin(a) * 330, 16, ['#ff5a5a', '#ffd23f', '#5ad1ff', '#7dff8a'][i % 4]); }
  ctx.beginPath(); ctx.arc(0, 0, 330, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,220,160,0.8)'; ctx.stroke(); ctx.restore();
  line(-180, 640, -320, 1200, 10, '#2a1840'); line(-180, 640, -40, 1200, 10, '#2a1840');
  // the stage: truss frame, LED wall, beams
  ctx.save(); ctx.translate(760, 0);
  fillRR(-420, 380, 840, 560, 10, '#120a22'); ctx.save(); rrPath(-400, 400, 800, 520, 8); ctx.clip();
  for (let i = 0; i < 16; i++) for (let j = 0; j < 10; j++) { const h = (i * 20 + j * 30 + TT * 120) % 360; ctx.fillStyle = `hsla(${h},90%,60%,0.85)`; ctx.fillRect(-400 + i * 50 + 3, 400 + j * 52 + 3, 44, 46); }
  ctx.restore();
  for (const sx of [-440, 420]) { fillRR(sx, 300, 22, 900, 2, '#555a66'); for (let y = 310; y < 1200; y += 40) line(sx, y, sx + 22, y + 40, 2, '#7a808c'); }
  fillRR(-440, 300, 882, 22, 2, '#555a66');
  for (let i = 0; i < 6; i++) { const a = Math.sin(TT * 1.4 + i * 1.3) * 0.5, x = -380 + i * 150; ctx.save(); ctx.translate(x, 320); ctx.rotate(a); ctx.globalAlpha = 0.18;
    poly([[-14, 0], [14, 0], [180, 1400], [-180, 1400]], ['#ff5ad1', '#5ad1ff', '#ffd23f'][i % 3]); ctx.restore(); circ(x, 322, 14, '#ffffff'); }
  ctx.restore();
  // flags on poles + confetti
  for (const [x, c] of [[80, '#ffd23f'], [330, '#ff5a5a'], [1240, '#5ad1ff']]) { line(x, FLOOR, x, 640, 6, '#2b2440'); ctx.save(); ctx.translate(x, 660); const w = Math.sin(TT * 4 + x) * 14; poly([[0, 0], [130, 20 + w], [0, 80]], c); ctx.restore(); }
  ctx.fillStyle = lin(0, FLOOR - 40, 0, FLOOR + 900, [[0, '#2a2c1c'], [1, '#141408']]); ctx.fillRect(-700, FLOOR - 40, 2500, 1000);
  ctx.save(); ctx.globalAlpha = 0.35; for (let i = 0; i < 160; i++) { const R = RNG('gr', i); line(-600 + R.f() * 2300, FLOOR + R.f() * 600, -600 + R.f() * 2300 + R.n(6), FLOOR + R.f() * 600 - 18, 3, '#4f5a2c'); } ctx.restore();
  glow(760, 700, 900, '#ff5ad1', 0.2);
  if (o.confetti !== false) confetti('fc', E0, 50, { y0: -200 });
  vignetteWorld();
}
function wristband(x, y) { fillRR(x - 26, y - 10, 52, 20, 6, '#ff5ad1'); }

// ---------------------------------------------------------------- 3 · roadside: the broken car (day)
function setRoadside(o = {}) {
  RIM.c = '#fff2c8'; RIM.a = 0.4;
  ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#6fb2ea'], [1, '#cfe8f7']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  for (let i = 0; i < 5; i++) { const R = RNG('cl', i), x = ((R.f() * 2200 + TT * 10) % 2400) - 600, y = 80 + R.f() * 400; for (let k = 0; k < 4; k++) circ(x + k * 60, y + (k % 2) * -24, 60, 'rgba(255,255,255,0.9)'); }
  // hills, trees, guard rail
  ctx.fillStyle = '#7fb36a'; ctx.beginPath(); ctx.moveTo(-700, 1150); for (let x = -700; x <= 1800; x += 100) ctx.lineTo(x, 1100 + Math.sin(x * 0.006) * 70); ctx.lineTo(1800, FLOOR); ctx.lineTo(-700, FLOOR); ctx.fill();
  for (let i = 0; i < 9; i++) { const x = -500 + i * 280, R = RNG('tr', i); fillRR(x - 10, 1030, 20, 160, 6, '#6a4a2a'); circ(x, 990, 90 + R.f() * 30, '#3f8a45'); circ(x - 40, 1020, 60, '#4f9a52'); circ(x + 40, 1010, 60, '#357a3c'); }
  ctx.fillStyle = '#4d5160'; ctx.fillRect(-700, FLOOR - 120, 2500, 900); for (let i = 0; i < 12; i++) fillRR(-640 + i * 260, FLOOR + 160, 150, 16, 4, '#f4f4f4');
  fillRR(-700, FLOOR - 140, 2500, 26, 4, '#c9ced8'); for (let x = -660; x < 1800; x += 220) fillRR(x, FLOOR - 150, 16, 90, 3, '#9aa0ab');
  vignetteWorld();
}
function steamPuffs(seed, x, y, t0, n = 10) { for (let i = 0; i < n; i++) { const R = RNG(seed, i), u = ((TT - t0) * 0.6 + R.f()) % 1; if (TT < t0) return; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.75; circ(x + R.n(40) + u * 60, y - u * 360, 30 + u * 70, '#e8e8ee'); ctx.restore(); } }
function hazard(x, y, t0) { if (TT < t0) return; const on = Math.floor(TT * 3) % 2; poly([[x, y - 70], [x + 60, y + 30], [x - 60, y + 30]], '#e8262f'); poly([[x, y - 42], [x + 34, y + 16], [x - 34, y + 16]], '#ffffff'); if (on) glow(x, y, 120, '#ff3b3b', 0.4); }
function repairBill(x, y, s, t0) {   // the workshop invoice: 3.000 €
  if (TT < t0) return; const k = sprPop(t0); ctx.save(); ctx.translate(x, y); ctx.rotate(0.05); ctx.scale(k * s, k * s);
  fillRR(-210, -280, 420, 560, 14, '#fbfaf5'); fillRR(-210, -280, 420, 80, 14, '#2b3445'); tText('WERKSTATT', 0, -240, 34, { color: '#ffffff', shadow: false, letter: 3 });
  for (let i = 0; i < 5; i++) { line(-170, -150 + i * 50, 60, -150 + i * 50, 8, '#c9ced8'); line(110, -150 + i * 50, 170, -150 + i * 50, 8, '#c9ced8'); }
  line(-180, 120, 180, 120, 4, '#2b3445'); tText('3.000 €', 0, 190, 92, { color: '#e8262f', shadow: false });
  ctx.restore();
}

// ---------------------------------------------------------------- 4 · rain street (one year by bike)
function setRainStreet(o = {}) {
  RIM.c = '#9fd0ff'; RIM.a = 0.45;
  ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#4a5568'], [1, '#8a97aa']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  // facades
  const cols = ['#b5654a', '#d1b07a', '#7f8fa6', '#c9a3a0', '#a8b38a'];
  for (let i = 0; i < 7; i++) { const x = -640 + i * 360, h = 900 + (i % 3) * 120; fillRR(x, FLOOR - h, 350, h, 0, cols[i % 5]); fillRR(x - 10, FLOOR - h - 20, 370, 30, 4, '#3a3a44');
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const wx = x + 40 + c * 105, wy = FLOOR - h + 80 + r * 200; fillRR(wx, wy, 70, 120, 6, (r + c + i) % 4 ? '#2c3445' : '#ffd890'); fillRR(wx - 6, wy + 118, 82, 10, 3, '#e9e2d6'); } }
  ctx.fillStyle = '#2f3440'; ctx.fillRect(-700, FLOOR - 20, 2500, 900);
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 8; i++) { const x = -500 + i * 300; ctx.fillStyle = lin(0, FLOOR, 0, FLOOR + 600, [[0, 'rgba(255,220,150,0.8)'], [1, 'rgba(255,220,150,0)']]); ctx.fillRect(x, FLOOR, 60, 600); } ctx.restore();
  rain('rs', 140);
  vignetteWorld();
}
function rain(seed, n) { ctx.save(); ctx.globalAlpha = 0.55; for (let i = 0; i < n; i++) { const R = RNG(seed, i), x = (R.f() * 2600 - 700 + TT * 200) % 2600 - 700, y = ((R.f() * 3000 + TT * (1600 + R.f() * 600)) % 3000) - 400; line(x, y, x - 18, y + 70, 3, '#d6e6ff'); } ctx.restore(); }

// ---------------------------------------------------------------- 5 · beach (Kevin's holiday)
function setBeach(o = {}) {
  RIM.c = '#fff0b0'; RIM.a = 0.6;
  ctx.fillStyle = lin(0, -400, 0, 1100, [[0, '#2f8fe0'], [1, '#bfe6ff']]); ctx.fillRect(-700, -400, 2500, 1500);
  sunIcon(1050, 260, 110);
  ctx.fillStyle = lin(0, 1050, 0, 1350, [[0, '#1a9fc9'], [1, '#3fd0d6']]); ctx.fillRect(-700, 1050, 2500, 320);
  for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = 0.5; const y = 1090 + i * 45, ph = TT * 1.5 + i; ctx.beginPath(); for (let x = -700; x <= 1800; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.02 + ph) * 6); ctx.lineWidth = 4; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = lin(0, 1340, 0, 2400, [[0, '#f6dca2'], [1, '#e3bd78']]); ctx.beginPath(); ctx.moveTo(-700, 1360); for (let x = -700; x <= 1800; x += 100) ctx.lineTo(x, 1350 + Math.sin(x * 0.01 + TT) * 8); ctx.lineTo(1800, 2500); ctx.lineTo(-700, 2500); ctx.fill();
  // palm
  ctx.save(); ctx.translate(-120, FLOOR + 60); ctx.beginPath(); ctx.moveTo(-20, 0); ctx.quadraticCurveTo(40, -500, 160, -980); ctx.lineTo(190, -970); ctx.quadraticCurveTo(80, -500, 30, 0); ctx.fillStyle = '#8a5a32'; ctx.fill();
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(175, -975); ctx.rotate(-2.6 + i * 0.75 + Math.sin(TT * 1.5 + i) * 0.05); ell(150, 0, 160, 34, i % 2 ? '#2f9a4a' : '#3fb85a'); ctx.restore(); } ctx.restore();
  // umbrella
  ctx.save(); ctx.translate(1200, FLOOR + 80); line(0, 0, -40, -560, 10, '#ffffff'); ctx.translate(-40, -560); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 60, 300, Math.PI + i * Math.PI / 6, Math.PI + (i + 1) * Math.PI / 6); ctx.closePath(); ctx.fillStyle = i % 2 ? '#ff5a5a' : '#ffffff'; ctx.fill(); } ctx.restore();
  vignetteWorld();
}
function selfieFrame(x, y, s, t0) {   // the photo Kevin sends: beach, cocktail, "Na, Spar-Opa?"
  if (TT < t0) return; const k = sprPop(t0); ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06); ctx.scale(k * s, k * s);
  fillRR(-250, -330, 500, 640, 22, '#ffffff'); ctx.save(); rrPath(-226, -306, 452, 520, 14); ctx.clip();
  ctx.fillStyle = lin(0, -306, 0, 214, [[0, '#2f8fe0'], [0.6, '#1a9fc9'], [1, '#f6dca2']]); ctx.fillRect(-226, -306, 452, 520); sunIcon(130, -220, 50);
  cocktail(-120, 150, 1.3); ctx.restore();
  tText('🏖️ 🍹 😎', 0, 262, 50, { shadow: false }); ctx.restore();
}

// ---------------------------------------------------------------- 6 · the crash (red night in Jonas' room)
function setCrashRoom(o = {}) {
  RIM.c = '#ff3b4a'; RIM.a = 0.75;
  wallPaint('#1a0c18', '#2e1222');
  windowDusk(700, 240, 420, 520, { sky: [[0, '#05060f'], [1, '#1b1636']], sun: false, night: true, frame: '#2a1a26' });
  ctx.save(); ctx.globalAlpha = 0.25 + 0.12 * Math.sin(TT * 7); ctx.fillStyle = '#ff1f3a'; ctx.fillRect(-700, -400, 2500, 2900); ctx.restore();
  baseboard(FLOOR + 30, '#2a1a26'); woodPlanks(FLOOR + 30, FLOOR + 900, '#4a2a2a', '#2a1414');
  glow(540, 900, 900, '#ff2e4d', 0.25);
  vignetteWorld();
}
function crashChart(x, y, w, h, prog, o = {}) {   // a line chart that climbs, then falls 40 %
  ctx.save(); ctx.translate(x, y);
  fillRR(-w / 2 - 20, -h / 2 - 20, w + 40, h + 40, 24, 'rgba(10,8,20,0.92)');
  for (let i = 1; i < 5; i++) line(-w / 2, -h / 2 + i * h / 5, w / 2, -h / 2 + i * h / 5, 2, 'rgba(255,255,255,0.08)');
  const P = [0, 0.15, 0.1, 0.3, 0.28, 0.45, 0.52, 0.6, 0.58, 0.35, 0.2, 0.12, 0.08];
  const n = P.length - 1, m = prog * n; ctx.beginPath();
  for (let i = 0; i <= Math.ceil(m) && i <= n; i++) { const u = Math.min(i, m), j = Math.floor(u), f = u - j, v = j < n ? lerp(P[j], P[j + 1], f) : P[n];
    const px = -w / 2 + (u / n) * w, py = h / 2 - v * h * 1.4 - 20; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  const red = m > 8; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.strokeStyle = red ? '#ff3b4a' : '#2bd673'; ctx.stroke();
  if (o.label) tText(o.label, 0, -h / 2 + 50, 60, { color: red ? '#ff3b4a' : '#2bd673', shadow: false });
  ctx.restore();
}

// ---------------------------------------------------------------- 7 · maternity: Jonas becomes a dad
function setMaternity(o = {}) {
  RIM.c = '#fff2d6'; RIM.a = 0.5;
  wallPaint('#dfe9f2', '#c3d4e4');
  windowDusk(640, 200, 480, 600, { sky: [[0, '#9fd2ff'], [1, '#fff1d0']], frame: '#ffffff' });
  lightShaft(640, 1120, 300, 1000, 800, FLOOR + 300, 0.16, '255,245,220');
  // balloons + a mobile
  for (const [x, c] of [[120, '#8fc8ff'], [200, '#ffb3d1'], [60, '#ffe48a']]) { line(x, 760, 160, 1000, 2, '#9aa'); ell(x, 700 + Math.sin(TT * 2 + x) * 8, 60, 74, c); }
  fillRR(-200, 300, 300, 200, 10, '#ffffff'); tText('HALLO BABY', -50, 400, 34, { color: '#5a8ac8', shadow: false });
  baseboard(FLOOR + 30, '#ffffff'); ctx.fillStyle = lin(0, FLOOR + 30, 0, FLOOR + 900, [[0, '#d8cbb8'], [1, '#b9a98f']]); ctx.fillRect(-700, FLOOR + 30, 2500, 900);
  glow(800, 700, 800, '#fff1d0', 0.3); dust('mat', -200, 200, 1500, 1300, 20, 0.3);
  vignetteWorld();
}
function babyBundle(x, y, s = 1) {   // swaddled baby, held at the chest
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.25);
  ell(0, 0, 110, 62, '#bfe0ff'); ell(-10, -6, 96, 50, '#d9ecff'); for (let i = 0; i < 4; i++) line(-60 + i * 30, -40, -40 + i * 30, 40, 3, 'rgba(90,140,200,0.25)');
  circ(80, -14, 46, '#f6cfb0'); circ(96, -20, 4, '#3a2a20'); circ(76, -22, 4, '#3a2a20'); ctx.beginPath(); ctx.arc(86, -2, 8, 0.2, Math.PI - 0.2); ctx.lineWidth = 3; ctx.strokeStyle = '#b8605a'; ctx.stroke();
  ctx.beginPath(); ctx.arc(80, -14, 48, Math.PI * 1.05, Math.PI * 1.75); ctx.lineWidth = 16; ctx.strokeStyle = '#ffe48a'; ctx.stroke();
  ctx.restore();
}
function lockIcon(x, y, s, t0) { if (TT < t0) return; const k = sprPop(t0); ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s); ctx.beginPath(); ctx.arc(0, -40, 50, Math.PI, 0); ctx.lineWidth = 22; ctx.strokeStyle = '#c9ced8'; ctx.stroke(); fillRR(-80, -40, 160, 130, 22, '#ffd23f'); circ(0, 10, 16, '#7a5a10'); fillRR(-6, 10, 12, 40, 4, '#7a5a10'); ctx.restore(); }

// ---------------------------------------------------------------- 8 · Kevin's loft at 30
function setLoft(o = {}) {
  RIM.c = '#7ee0a8'; RIM.a = 0.5;
  wallPaint('#22262e', '#3a3f4a');
  // brick wall texture
  ctx.save(); ctx.globalAlpha = 0.25; for (let r = 0; r < 40; r++) for (let c = 0; c < 22; c++) fillRR(-680 + c * 120 + (r % 2) * 60, -380 + r * 50, 112, 42, 4, (r * 7 + c * 3) % 5 ? '#6a3a2e' : '#7f4636'); ctx.restore();
  // big TV + led strip + sneaker shelf
  fillRR(560, 380, 560, 330, 12, '#0b0b10'); ctx.save(); rrPath(574, 394, 532, 302, 8); ctx.clip(); ctx.fillStyle = lin(574, 394, 1106, 696, [[0, '#ff5a5a'], [1, '#5a5aff']]); ctx.fillRect(574, 394, 532, 302); ctx.restore();
  ledStrip(540, 740, 1140, 740, 120, 8);
  for (let i = 0; i < 3; i++) { fillRR(-260, 520 + i * 140, 420, 14, 4, '#8a8f9c'); for (let k = 0; k < 3; k++) { fillRR(-230 + k * 130, 470 + i * 140, 100, 48, 18, ['#f6f6f6', '#ff5a5a', '#1f1f26'][(i + k) % 3]); } }
  baseboard(FLOOR + 30, '#1a1c22'); ctx.fillStyle = lin(0, FLOOR + 30, 0, FLOOR + 900, [[0, '#5b5f69'], [1, '#33363d']]); ctx.fillRect(-700, FLOOR + 30, 2500, 900);
  glow(800, 560, 700, '#ff5a8a', 0.15);
  vignetteWorld();
}

// ---------------------------------------------------------------- 9 · the race: 40 / 50 / 60 — two depot towers grow
function setYears(o = {}) {
  RIM.c = '#ffd23f'; RIM.a = 0.5;
  ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#0b1030'], [1, '#26305e']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  // stadium-ish light rig and big year ring
  for (const x of [-300, 1380]) { line(x, FLOOR, x, 200, 14, '#3a4066'); fillRR(x - 90, 150, 180, 70, 10, '#e9e9ee'); glow(x, 190, 300, '#ffffff', 0.25); }
  ctx.save(); ctx.globalAlpha = 0.12; ctx.beginPath(); ctx.arc(540, 700, 520, 0, TAU); ctx.lineWidth = 40; ctx.strokeStyle = '#ffd23f'; ctx.stroke(); ctx.restore();
  ctx.fillStyle = lin(0, FLOOR - 40, 0, FLOOR + 900, [[0, '#24306a'], [1, '#0e1430']]); ctx.fillRect(-700, FLOOR - 40, 2500, 1000);
  ctx.save(); ctx.globalAlpha = 0.2; for (let i = -10; i < 22; i++) line(540 + i * 60, FLOOR - 40, 540 + i * 220, FLOOR + 900, 3, '#ffffff'); ctx.restore();
  vignetteWorld();
}
function coinTower(x, y, val, max, col, label, o = {}) {   // a glass column filled with coins up to val/max (height 900)
  const H = o.h ?? 900, f = clamp(val / max), w = o.w ?? 220;
  ctx.save(); ctx.translate(x, y);
  shadowEll(0, 6, w * 0.8, 24, 0.4);
  ctx.fillStyle = 'rgba(160,200,255,0.12)'; ctx.fillRect(-w / 2, -H, w, H); line(-w / 2, -H, -w / 2, 0, 4, 'rgba(255,255,255,0.4)'); line(w / 2, -H, w / 2, 0, 4, 'rgba(255,255,255,0.25)');
  const n = Math.floor(f * H / 22); for (let i = 0; i < n; i++) { const y2 = -14 - i * 22; ell(0, y2, w / 2 - 12, 13, col); ell(0, y2 - 4, w / 2 - 12, 11, mixHex(col, '#ffffff', 0.35)); }
  fillRR(-w / 2 - 10, -H - 10, w + 20, 16, 6, 'rgba(210,235,255,0.6)');
  tText(label, 0, 70, 44, { color: o.lc || '#ffffff', stroke: '#0b0912', strokeW: 8 });
  tText(eurTxt(val), 0, -f * H - 60, o.vs ?? 52, { color: '#ffffff', stroke: '#0b0912', strokeW: 10, maxW: 360 });
  ctx.restore();
}

// ---------------------------------------------------------------- 10 · retirement terrace at 67 (sunset)
function setTerrace(o = {}) {
  RIM.c = '#ffb36b'; RIM.a = 0.7;
  ctx.fillStyle = lin(0, -400, 0, 1200, [[0, '#3a2a6a'], [0.5, '#e7708a'], [1, '#ffc27a']]); ctx.fillRect(-700, -400, 2500, 1600);
  glow(820, 1000, 380, '#ffe0a0', 0.9); circ(820, 1000, 120, '#fff0c8');
  ctx.fillStyle = '#5a3a5e'; ctx.beginPath(); ctx.moveTo(-700, 1150); for (let x = -700; x <= 1800; x += 80) ctx.lineTo(x, 1080 + Math.sin(x * 0.004 + 1) * 60); ctx.lineTo(1800, FLOOR); ctx.lineTo(-700, FLOOR); ctx.fill();
  ctx.fillStyle = '#3e2846'; ctx.beginPath(); ctx.moveTo(-700, 1300); for (let x = -700; x <= 1800; x += 80) ctx.lineTo(x, 1240 + Math.sin(x * 0.006) * 40); ctx.lineTo(1800, FLOOR); ctx.lineTo(-700, FLOOR); ctx.fill();
  // pergola + lanterns
  for (const x of [-220, 1300]) fillRR(x - 18, 200, 36, FLOOR - 160, 6, '#6a4a32');
  fillRR(-300, 190, 1700, 40, 6, '#7a5a3a'); for (let i = 0; i < 9; i++) fillRR(-260 + i * 190, 150, 26, 120, 4, '#6a4a32');
  stringLights(-220, 1300, 260, 80); for (let i = 0; i < 4; i++) { const x = 60 + i * 300; line(x, 270, x, 340, 3, '#333'); fillRR(x - 26, 340, 52, 70, 12, '#ffcf6a'); glow(x, 375, 90, '#ffcf6a', 0.6); }
  // railing + flower pots
  for (let x = -660; x < 1800; x += 80) fillRR(x, FLOOR - 260, 14, 260, 3, '#e9e2d6'); fillRR(-700, FLOOR - 270, 2500, 20, 4, '#f2ede4');
  for (const x of [-120, 1240]) { fillRR(x - 70, FLOOR - 110, 140, 120, 16, '#c8553d'); for (let i = 0; i < 8; i++) { const R = RNG('fl' + x, i); circ(x + R.n(60), FLOOR - 130 - R.f() * 80, 22, ['#ff5a8a', '#ffd23f', '#ffffff'][i % 3]); } }
  woodPlanks(FLOOR + 30, FLOOR + 900, '#b07a4a', '#7a4f26');
  vignetteWorld();
}
function gardenChair(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadowEll(0, 6, 200, 20, 0.4); fillRR(-160, -340, 40, 340, 10, '#ffffff'); fillRR(-160, -200, 320, 30, 10, '#ffffff'); for (let i = 0; i < 5; i++) fillRR(-150, -330 + i * 26, 30, 16, 4, '#e9e2d6'); fillRR(130, -200, 30, 200, 8, '#ffffff'); ctx.restore(); }
function bigPhoneValue(x, y, s, who, val, col, flip = 0) {   // a phone filling the frame with the depot value
  phoneShot(x, y, s, () => { ctx.fillStyle = lin(0, -300, 0, 300, [[0, '#0b1a3a'], [1, '#06101f']]); ctx.fillRect(-160, -310, 320, 620);
    tText('DEPOT ' + who, 0, -200, 26, { color: '#9fb4d8', shadow: false, letter: 3 }); tText(val, 0, -110, 60, { color: col, shadow: false, maxW: 280 });
    ctx.beginPath(); for (let i = 0; i <= 20; i++) { const xx = -130 + i * 13, yy = 150 - Math.pow(i / 20, 2.2) * 200 + Math.sin(i * 1.7) * 6; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
    tText('mit 67', 0, 230, 30, { color: '#9fb4d8', shadow: false }); }, flip);
}

// ---------------------------------------------------------------- 11 · compound interest: the snowball
function setSnowHill(o = {}) {
  RIM.c = '#cfe8ff'; RIM.a = 0.5;
  ctx.fillStyle = lin(0, -400, 0, 1500, [[0, '#7fb6e8'], [1, '#e6f3fb']]); ctx.fillRect(-700, -400, 2500, 2900);
  ctx.fillStyle = '#b8cfe6'; ctx.beginPath(); ctx.moveTo(-700, 700); ctx.lineTo(-100, 320); ctx.lineTo(400, 760); ctx.lineTo(900, 420); ctx.lineTo(1800, 900); ctx.lineTo(1800, 2500); ctx.lineTo(-700, 2500); ctx.fill();
  ctx.fillStyle = '#ffffff'; for (const [x, y] of [[-100, 320], [900, 420]]) { ctx.beginPath(); ctx.moveTo(x - 120, y + 110); ctx.lineTo(x, y); ctx.lineTo(x + 130, y + 120); ctx.quadraticCurveTo(x, y + 80, x - 120, y + 110); ctx.fill(); }
  // the slope: from top-left down to bottom-right
  ctx.fillStyle = lin(0, 600, 0, 2200, [[0, '#ffffff'], [1, '#dbe8f4']]); ctx.beginPath(); ctx.moveTo(-700, 780); ctx.quadraticCurveTo(300, 900, 1800, 1900); ctx.lineTo(1800, 2500); ctx.lineTo(-700, 2500); ctx.fill();
  for (let i = 0; i < 6; i++) { const x = -500 + i * 140, y = 900 + i * 40; poly([[x, y - 160], [x - 50, y], [x + 50, y]], '#2f6a4a'); poly([[x, y - 200], [x - 36, y - 90], [x + 36, y - 90]], '#3f8a5a'); }
  snow('sh', 40);
  vignetteWorld();
}
const slopeY = (x) => { const u = (x + 700) / 2500; return lerp(lerp(780, 900, u), lerp(900, 1900, u), u); };
function snowball(x, r, roll) { const y = slopeY(x) - r * 0.92; shadowEll(x, slopeY(x) + 6, r * 1.1, r * 0.2, 0.25); ctx.save(); ctx.translate(x, y); ctx.rotate(roll); circ(0, 0, r, '#f4f8fc'); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip(); circ(r * 0.3, r * 0.3, r, 'rgba(150,180,210,0.35)');
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; tText('€', Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.32, { color: '#d9a62a', shadow: false }); } ctx.restore(); ctx.restore(); }

// ---------------------------------------------------------------- 12 · cinema: the 5-euro difference
function setCinema(o = {}) {
  RIM.c = '#ffcf6a'; RIM.a = 0.5;
  ctx.fillStyle = lin(0, -400, 0, 2500, [[0, '#2a0a12'], [1, '#12040a']]); ctx.fillRect(-700, -400, 2500, 2900);
  curtains(-400, -300, 1880, 1300, '#9a1428');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = -420 + c * 240 + (r % 2) * 120, y = 1300 + r * 200; fillRR(x - 90, y - 120, 180, 150, 40, '#8a1424'); fillRR(x - 80, y - 20, 160, 60, 20, '#6a0e1a'); }
  glow(540, 400, 900, '#ffcf6a', 0.18);
  vignetteWorld();
}
function kinoTicket(x, y, s, rot, t0) {
  if (TT < t0) return; const k = sprPop(t0); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k * s, k * s);
  ctx.beginPath(); ctx.moveTo(-260, -120); ctx.lineTo(260, -120); ctx.lineTo(260, -30); ctx.arc(260, 0, 30, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(260, 120); ctx.lineTo(-260, 120); ctx.lineTo(-260, 30); ctx.arc(-260, 0, 30, Math.PI / 2, -Math.PI / 2, true); ctx.closePath();
  ctx.fillStyle = lin(0, -120, 0, 120, [[0, '#ffe48a'], [1, '#f2b93c']]); ctx.fill(); ctx.setLineDash([12, 10]); line(120, -110, 120, 110, 4, '#a8781a'); ctx.setLineDash([]);
  tText('KINO', -70, -48, 56, { color: '#8a1424', shadow: false, letter: 6 }); tText('ADMIT ONE', -70, 20, 28, { color: '#8a1424', shadow: false, letter: 3 }); tText('5 €', 190, 6, 54, { color: '#8a1424', shadow: false });
  ctx.restore();
}
