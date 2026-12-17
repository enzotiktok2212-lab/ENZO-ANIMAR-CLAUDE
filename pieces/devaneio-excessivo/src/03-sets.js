// Sets (world coords ~ -300..1380 × -200..2100). Floor line usually y≈1520. Night-purple flat vector with soft light.
function skyline(x0, x1, base, seed, col, litCol, lit = 0.35, t = 0, hMin = 160, hMax = 520, wMin = 70, wMax = 150) {
  const r = rng(seed); let x = x0;
  while (x < x1) {
    const w = wMin + r() * (wMax - wMin), h = hMin + r() * (hMax - hMin);
    rect(x, base - h, w, h + 2, col);
    if (r() < 0.3) rect(x + w * 0.3, base - h - 40, w * 0.15, 40, col);
    const cols = Math.max(2, Math.floor(w / 22)), rows = Math.floor(h / 30);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const q = r(); if (q < lit) { const fl = 0.75 + 0.25 * Math.sin(t * 0.7 + i * 3 + j * 7 + seed); ctx.globalAlpha = fl; rect(x + 8 + i * (w - 16) / cols, base - h + 14 + j * 30, 9, 13, litCol); ctx.globalAlpha = 1; }
    }
    x += w + 4 + r() * 14;
  }
}
function moon(x, y, r) { glowAt(x, y, r * 5, '#c8b8ff', 0.35); circ(x, y, r, PAL.moon); circ(x + r * 0.3, y - r * 0.2, r * 0.22, '#d7cff5'); circ(x - r * 0.35, y + r * 0.3, r * 0.15, '#d7cff5'); }
function stars(x0, y0, w, h, n, seed, t) { const r = rng(seed); for (let i = 0; i < n; i++) { const a = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.5 + r()) + i)); circ(x0 + r() * w, y0 + r() * h, 1.5 + r() * 2, `rgba(235,225,255,${a})`); } }
function nightSky(x, y, w, h, t, seed = 3) { vgrad(x, y, w, h, '#120d26', '#3a2a63'); stars(x, y, w, h * 0.6, 40, seed, t); }
function duskSky(x, y, w, h) { ctx.fillStyle = lg(0, y, 0, y + h, [[0, '#2e2152'], [0.45, '#7b4b86'], [0.75, '#d17f8a'], [1, '#f6b98a']]); ctx.fillRect(x, y, w, h); }
function windowFrame(x, y, w, h, frameCol, inner) {
  ctx.save(); rr(x, y, w, h, 6); ctx.clip(); inner(); ctx.restore();
  ctx.strokeStyle = frameCol; ctx.lineWidth = 18; rr(x, y, w, h, 6); ctx.stroke();
  ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * 0.5); ctx.lineTo(x + w, y + h * 0.5); ctx.stroke();
  rect(x - 26, y + h + 6, w + 52, 18, shade(frameCol, 0.2));
}
function floorBoards(y, col, col2, x0 = -400, x1 = 1500) {
  vgrad(x0, y, x1 - x0, 700, col, shade(col, 0.35));
  ctx.strokeStyle = rgba(col2, 0.35); ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) { const yy = y + 12 + i * i * 9; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); }
}
function wallPaint(y0, y1, c0, c1, x0 = -400, x1 = 1500) { vgrad(x0, y0, x1 - x0, y1 - y0, c0, c1); }
function lightShaft(pts, c = '#cdb8ff', a = 0.12) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const xs = pts.filter((_, i) => i % 2 === 0), ys = pts.filter((_, i) => i % 2 === 1); ctx.fillStyle = lg(0, Math.min(...ys), 0, Math.max(...ys), [[0, rgba(c, a)], [1, rgba(c, 0)]]); poly(pts, ctx.fillStyle); ctx.restore(); }
function lamp(x, y, on = 1, t = 0, col = PAL.warm) {
  rect(x - 4, y, 8, 120, '#3a2c3c'); ell(x, y + 122, 40, 9, '#2d2232');
  poly([x - 50, y + 4, x + 50, y + 4, x + 30, y - 62, x - 30, y - 62], on ? tint(col, 0.35) : '#5a4a6a');
  if (on) { glowAt(x, y - 10, 300, col, 0.42); glowAt(x, y, 90, '#fff1d6', 0.5); }
}
function plant(x, y, s = 1, col = '#3f6b5a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 7; i++) { const a = -PI / 2 + (i - 3) * 0.32; ctx.save(); ctx.rotate(a + PI / 2); ell(0, -70, 20, 70, i % 2 ? col : shade(col, 0.2)); ctx.restore(); }
  poly([-40, 0, 40, 0, 30, 70, -30, 70], '#b46a4e'); rect(-44, -6, 88, 14, '#c97b5c');
  ctx.restore();
}
function frameArt(x, y, w, h, kind = 0, t = 0) {
  fillRR(x - 8, y - 8, w + 16, h + 16, 4, '#2a1f38');
  ctx.save(); rr(x, y, w, h, 2); ctx.clip();
  if (kind === 0) { duskSky(x, y, w, h); circ(x + w * 0.62, y + h * 0.48, w * 0.14, '#ffe6c0'); rect(x, y + h * 0.66, w, h, '#3a2a50'); }
  else if (kind === 1) { vgrad(x, y, w, h, '#3d6b8a', '#9cc3c8'); poly([x, y + h, x + w * 0.4, y + h * 0.35, x + w * 0.7, y + h], '#2e4a5e'); poly([x + w * 0.4, y + h, x + w * 0.75, y + h * 0.5, x + w, y + h], '#406a7a'); }
  else { vgrad(x, y, w, h, '#e8b7a8', '#c48aa0'); circ(x + w / 2, y + h / 2, w * 0.25, '#7a4d8a'); }
  ctx.restore();
}
function vignette(a = 0.55) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = rg(W / 2, H * 0.48, H * 0.25, H * 0.78, [[0, 'rgba(8,4,18,0)'], [1, `rgba(8,4,18,${a})`]]); ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ───────── BEDROOM (night). bed from x≈180..980, top y≈1290; window x 120..560 y 380..1000
function setBedroom(t, o = {}) {
  wallPaint(-300, 1520, '#2b2148', '#3a2d5a');
  // wallpaper stripes
  ctx.fillStyle = rgba('#ffffff', 0.025); for (let x = -300; x < 1500; x += 90) ctx.fillRect(x, -300, 40, 1820);
  // window with city and moon
  windowFrame(120, 360, 460, 640, '#4a3b6e', () => { nightSky(120, 360, 460, 640, t, 5); moon(470, 470, 38 ); skyline(100, 600, 1000, 11, '#1b1530', PAL.city, 0.3, t, 120, 420); skyline(90, 620, 1000, 17, '#140f25', '#ffbf6a', 0.25, t, 60, 220, 50, 90); });
  // curtains
  ctx.fillStyle = '#5a3f7a'; ctx.beginPath(); ctx.moveTo(60, 320); ctx.quadraticCurveTo(110, 700, 70, 1060); ctx.lineTo(20, 1060); ctx.lineTo(20, 320); ctx.fill();
  ctx.beginPath(); ctx.moveTo(640, 320); ctx.quadraticCurveTo(590, 700, 630, 1060); ctx.lineTo(680, 1060); ctx.lineTo(680, 320); ctx.fill();
  rect(0, 300, 720, 22, '#2a2040');
  // posters / frames
  frameArt(760, 520, 200, 260, 0, t); frameArt(800, 840, 130, 130, 2, t);
  // clock on the nightstand side
  floorBoards(1520, '#3a2a40', '#1d1426');
  // moon light shaft onto bed/floor
  lightShaft([140, 1000, 560, 1000, 980, 1700, 420, 1700], '#c9b6ff', 0.1);
  // nightstand + lamp
  fillRR(-120, 1260, 260, 260, 10, '#4b3550'); rect(-110, 1350, 240, 6, '#33243a'); circ(60, 1400, 8, '#c9a46a');
  if (!o.noLamp) lamp(20, 1135, o.lampOn ?? 1, t, PAL.warm);
  // bed
  fillRR(160, 1050, 50, 470, 16, '#5a3f5e');                         // headboard post
  fillRR(160, 1050, 330, 120, 30, '#6a4b6e');                         // headboard
  fillRR(180, 1290, 860, 160, 26, '#e9e2f5');                          // mattress
  fillRR(180, 1400, 860, 120, 20, '#5a3f5e');                          // frame
  fillRR(210, 1225, 200, 90, 40, '#f4effb');                           // pillow
  if (!o.duvetLater) bedDuvet(t);
  darkPool(610, 1525, 520, 40, 0.5);
  if (o.clock) drawClock(o.clockX ?? 60, o.clockY ?? 1228, o.clock, t);
}
function bedDuvet(t, k = 0) {
  ctx.fillStyle = lg(0, 1300, 0, 1450, [[0, '#9d86d4'], [1, '#7d66b8']]); rr(470 - k * 40, 1262 + k * 6, 600 + k * 40, 196, 50); ctx.fill();
  ctx.strokeStyle = rgba('#ffffff', 0.12); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(500, 1310); ctx.quadraticCurveTo(700, 1286 + Math.sin(t) * 3, 1050, 1326); ctx.stroke();
  ctx.strokeStyle = rgba('#3a2a70', 0.25); ctx.beginPath(); ctx.moveTo(620, 1300); ctx.quadraticCurveTo(700, 1380, 680, 1450); ctx.stroke();
}
function drawClock(x, y, txt, t) {
  fillRR(x - 70, y - 34, 140, 68, 12, '#1a1426'); ctx.fillStyle = '#ffb35a'; ctx.font = '44px Arch'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, x, y + 2); glowAt(x, y, 120, '#ff9a3a', 0.28);
}
// ───────── OFFICE (dusk)
function setOffice(t, o = {}) {
  wallPaint(-300, 1520, '#3b3156', '#4b3d66');
  windowFrame(-60, 260, 1200, 760, '#2c2440', () => { duskSky(-60, 260, 1200, 760); skyline(-80, 1180, 1020, 23, '#3b2a58', '#ffd08a', 0.25, t, 200, 560); skyline(-80, 1180, 1020, 29, '#2a1f45', '#ffc06a', 0.2, t, 80, 280); });
  // ceiling lights
  for (const x of [200, 860]) { rect(x - 90, 120, 180, 16, '#e8e0ff'); lightShaft([x - 90, 136, x + 90, 136, x + 260, 900, x - 260, 900], '#fff3d8', 0.06); }
  floorBoards(1520, '#4a3d58', '#2a2036');
  // back desks with coworkers' monitors
  fillRR(700, 1180, 520, 30, 6, '#7a6a8a'); fillRR(780, 1060, 150, 110, 8, '#1c1828'); fillRR(790, 1070, 130, 88, 4, '#5a7ad0');
  // her desk
  fillRR(180, 1240, 760, 34, 8, '#a58a78'); rect(220, 1274, 22, 246, '#6a5a6a'); rect(880, 1274, 22, 246, '#6a5a6a');
  fillRR(560, 1050, 300, 190, 12, '#1c1828'); fillRR(574, 1064, 272, 150, 6, '#9fb2ff'); rect(700, 1214, 20, 30, '#2a2438'); rect(650, 1236, 120, 8, '#2a2438');
  for (let i = 0; i < 5; i++) { const w2 = 120 + 100 * hash(i + 3); fillRR(594, 1084 + i * 24, w2, 9, 4, rgba('#ffffff', 0.55)); }
  fillRR(560, 1228, 180, 14, 4, '#d8d0e8');                        // keyboard
  ell(800, 1232, 26, 8, '#3a3048');                                // mug
  fillRR(784, 1186, 36, 46, 6, '#e8e0f0'); ctx.strokeStyle = '#e8e0f0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(822, 1208, 12, -1.2, 1.2); ctx.stroke();
  plant(90, 1440, 0.9);
  glowAt(710, 1140, 260, '#9fb2ff', 0.25);
  // chair
  fillRR(360, 1260, 34, 160, 10, '#2d2638'); fillRR(300, 1370, 200, 26, 10, '#2d2638'); rect(390, 1396, 14, 100, '#1e1a26'); ell(397, 1505, 80, 12, '#1e1a26');
}
// ───────── HALLWAY (night, door at the end that glows)
function setHallway(t, o = {}) {
  const g = o.doorGlow || 0, open = o.doorOpen || 0;
  wallPaint(-300, 1520, '#221a3a', '#2e2448');
  // perspective corridor: back wall + side walls
  poly([-300, -300, 330, 500, 330, 1350, -300, 2100], '#2a2046'); poly([1380, -300, 750, 500, 750, 1350, 1380, 2100], '#1e1736');
  rect(330, 500, 420, 850, '#33295a');
  poly([-300, 2100, 330, 1350, 750, 1350, 1380, 2100], '#2b1f33');
  ctx.strokeStyle = rgba('#000000', 0.25); ctx.lineWidth = 4; for (let i = 1; i < 8; i++) { const k = i / 8; ctx.beginPath(); ctx.moveTo(lerp(330, -300, k), lerp(1350, 2100, k)); ctx.lineTo(lerp(750, 1380, k), lerp(1350, 2100, k)); ctx.stroke(); }
  // side doors & frames
  poly([40, 700, 180, 790, 180, 1440, 40, 1560], '#4a3858'); poly([1040, 700, 900, 790, 900, 1440, 1040, 1560], '#3e3050');
  // sconces
  for (const [x, y] of [[230, 820], [850, 820]]) { fillRR(x - 16, y - 30, 32, 50, 8, '#d9b98a'); glowAt(x, y, 200, PAL.warm, 0.32); }
  // end door
  const dx = 440, dy = 820, dw = 200, dh = 530;
  rect(dx - 16, dy - 16, dw + 32, dh + 16, '#4a3b66');
  if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rg(dx + dw / 2, dy + dh / 2, 10, 700 * (0.4 + g), [[0, rgba('#d8c4ff', 0.75 * g)], [0.5, rgba('#9a6cff', 0.3 * g)], [1, 'rgba(120,80,255,0)']]); ctx.fillRect(-300, -300, 1700, 2400); ctx.restore(); }
  rect(dx, dy, dw, dh, g > 0 ? mix('#f2eaff', '#ffffff', g) : '#1a1430');
  // door leaf swinging open (perspective squeeze)
  const lw = dw * (1 - 0.85 * ease(open));
  poly([dx, dy, dx + lw, dy + 20 * open, dx + lw, dy + dh - 20 * open, dx, dy + dh], '#6b5585');
  circ(dx + lw - 24, dy + dh * 0.52, 8, '#e0c38a');
  if (open > 0) lightShaft([dx, dy + dh, dx + dw, dy + dh, 1100, 2100, -40, 2100], '#d8c4ff', 0.25 * open);
}
// ───────── HOME DESK (apartment at night, laptop)
function setHomeDesk(t, o = {}) {
  wallPaint(-300, 1520, '#261d40', '#33284f');
  windowFrame(560, 300, 520, 700, '#3e3160', () => { nightSky(560, 300, 520, 700, t, 9); skyline(540, 1100, 1000, 41, '#1b1530', PAL.city, 0.35, t, 160, 560); });
  rect(-300, 1520, 1800, 600, '#2c2034');
  // shelves
  rect(40, 560, 380, 16, '#5a4258'); for (let i = 0; i < 8; i++) fillRR(56 + i * 42, 470 + (i % 3) * 10, 32, 90 - (i % 3) * 10, 3, ['#8a5a6a', '#5a6a8a', '#c9a46a', '#6a8a7a'][i % 4]);
  plant(330, 556, 0.5, '#4d7a62');
  // desk
  fillRR(-40, 1180, 1140, 34, 8, '#6a4f4c'); rect(0, 1214, 24, 306, '#4a3638'); rect(1020, 1214, 24, 306, '#4a3638');
  // laptop
  ctx.save(); ctx.translate(560, 1180);
  poly([-170, 0, 170, 0, 200, 14, -200, 14], '#a9a3b8');
  poly([-150, 0, 150, 0, 130, -230, -130, -230], '#2a2438'); poly([-138, -10, 138, -10, 120, -218, -120, -218], '#b8c4ff');
  ctx.restore();
  for (let i = 0; i < 4; i++) fillRR(460, 990 + i * 30, 120 + 60 * hash(i), 10, 4, rgba('#ffffff', 0.5));
  glowAt(560, 1060, 380, '#a8b8ff', 0.3);
  if (!o.noLamp) lamp(170, 1060, 1, t, '#ffb86a');
  // mug, papers
  fillRR(820, 1130, 40, 50, 6, '#d9cfe8'); poly([880, 1176, 1000, 1170, 1010, 1180, 884, 1184], '#ece6f4');
  // chair
  fillRR(250, 1150, 40, 210, 14, '#3a2d48'); fillRR(200, 1350, 230, 28, 12, '#3a2d48'); rect(306, 1378, 16, 120, '#211a2a'); ell(314, 1510, 90, 12, '#211a2a');
}
// ───────── BUS (inside): seats, poles, windows with passing city (scroll speed sp)
function setBusInside(t, o = {}) {
  const sp = o.speed ?? 260; const off = (t * sp) % 2000;
  rect(-300, -300, 1800, 2400, '#2a2340');
  // windows band
  for (let i = -1; i < 4; i++) {
    const x = -260 + i * 520;
    windowFrame(x, 520, 470, 520, '#463a5e', () => {
      duskSky(x, 520, 470, 520);
      ctx.save(); ctx.translate(-off, 0); skyline(-400 + x * 0, 3800, 1040, 61, '#3a2a58', '#ffd08a', 0.3, t, 160, 440); ctx.restore();
      ctx.save(); ctx.translate(-off * 1.8, 0); skyline(-400, 5600, 1040, 67, '#241b3d', '#ffc06a', 0.2, t, 60, 200, 40, 80); for (let k = 0; k < 40; k++) { const px = k * 160; rect(px, 900, 8, 140, '#1b1530'); circ(px + 4, 900, 10, '#ffe2a6'); } ctx.restore();
    });
  }
  rect(-300, 1040, 1800, 40, '#3a3050');
  // handrail + poles
  rect(-300, 330, 1800, 14, '#c9c2dd'); for (const x of [120, 700, 1180]) rect(x, 330, 12, 1300, '#d8d2ea');
  for (let i = 0; i < 9; i++) { const x = -200 + i * 180, sw = Math.sin(t * 2.2 + i) * 0.12; ctx.save(); ctx.translate(x, 344); ctx.rotate(sw); rect(-3, 0, 6, 90, '#9a92b0'); ctx.strokeStyle = '#e2dcf0'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 112, 22, 0, TAU); ctx.stroke(); ctx.restore(); }
  // floor
  rect(-300, 1560, 1800, 600, '#3a3346'); rect(-300, 1560, 1800, 10, '#c9a63a');
  // seats row (back)
  for (const x of [-80, 520, 1100]) { fillRR(x, 1080, 300, 360, 40, '#3b5a8c'); fillRR(x + 20, 1100, 260, 40, 16, '#4d70a8'); fillRR(x - 10, 1380, 330, 70, 20, '#33507e'); }
}
// ───────── STREET with bus driving (dusk exterior)
function setStreetDusk(t, o = {}) {
  duskSky(-300, -300, 1800, 1500);
  skyline(-300, 1500, 1200, 71, '#5a3a6a', '#ffd9a0', 0.25, t, 300, 900, 120, 220);
  skyline(-300, 1500, 1260, 73, '#3a2850', '#ffc77a', 0.3, t, 200, 600, 80, 160);
  rect(-300, 1260, 1800, 900, '#2a2236'); rect(-300, 1250, 1800, 30, '#4a3e58');
  for (let i = 0; i < 8; i++) rect(((i * 260 - t * 400) % 2080 + 2080) % 2080 - 300, 1600, 140, 14, '#e8d8a8');
  for (let i = 0; i < 6; i++) { const x = ((i * 380 - t * 120) % 2280 + 2280) % 2280 - 300; rect(x, 700, 14, 560, '#2a2236'); fillRR(x - 40, 690, 80, 14, 6, '#2a2236'); glowAt(x - 30, 712, 160, '#ffd08a', 0.35); }
}
function drawBus(x, y, t, face) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 9) * 2);
  fillRR(-560, -470, 1120, 440, 40, '#e0e4ee'); rect(-560, -150, 1120, 70, '#3a6fd1'); rect(-560, -105, 1120, 14, '#f2c23a');
  for (let i = 0; i < 5; i++) { const wx = -520 + i * 205; fillRR(wx, -420, 180, 210, 14, '#2a2340'); ctx.save(); rr(wx, -420, 180, 210, 14); ctx.clip(); vgrad(wx, -420, 180, 210, '#4a3d6a', '#2a2340'); if (face && i === face.i) face.draw(wx + 90, -210); ctx.restore(); fillRR(wx, -420, 180, 30, 10, rgba('#ffffff', 0.15)); }
  fillRR(520, -400, 40, 200, 10, '#ffeaa8'); glowAt(560, -300, 200, '#ffe0a0', 0.35);
  for (const wx of [-360, 380]) { circ(wx, -30, 72, '#1a1622'); circ(wx, -30, 34, '#6a6478'); ctx.save(); ctx.translate(wx, -30); ctx.rotate(-t * 8); rect(-4, -30, 8, 60, '#4a4458'); ctx.restore(); }
  ctx.fillStyle = '#1a1622'; ctx.font = '44px Arch'; ctx.textAlign = 'left'; ctx.fillText('875H  TERMINAL', -500, -440 + 30);
  ctx.restore();
}
// ───────── RAIN STREET (night)
function setRainStreet(t, o = {}) {
  vgrad(-300, -300, 1800, 1800, '#120d22', '#2a1f45');
  skyline(-300, 1500, 1250, 81, '#1c1530', '#ffc77a', 0.3, t, 300, 1000, 120, 240);
  skyline(-300, 1500, 1300, 83, '#151026', '#c9a6ff', 0.25, t, 120, 500, 80, 160);
  // wet ground with reflections
  vgrad(-300, 1300, 1800, 900, '#2a2040', '#140f22');
  for (let i = 0; i < 14; i++) { const x = -200 + i * 110 + (i % 3) * 23, c = i % 2 ? '#ffc77a' : '#c9a6ff'; ctx.fillStyle = lg(0, 1310, 0, 1700, [[0, rgba(c, 0.16)], [1, rgba(c, 0)]]); ctx.fillRect(x, 1310, 10 + (i % 4) * 6, 390); }
  // streetlight
  const lx = o.lampX ?? 760;
  rect(lx, 560, 18, 960, '#2a2238'); ctx.strokeStyle = '#2a2238'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(lx + 9, 570); ctx.quadraticCurveTo(lx + 9, 500, lx - 90, 500); ctx.stroke();
  fillRR(lx - 150, 490, 120, 30, 10, '#3a3048');
  lightShaft([lx - 140, 520, lx - 40, 520, lx + 200, 1560, lx - 380, 1560], '#ffe2a6', 0.16); glowAt(lx - 90, 510, 160, '#ffe2a6', 0.6);
  ell(lx - 90, 1530, 300, 40, rgba('#ffe2a6', 0.12));
}
function rain(t, n = 180, a = 0.35, seed = 5, ang = 0.18) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(210,200,255,${a})`; ctx.lineWidth = 2.5; ctx.beginPath();
  const r = rng(seed);
  for (let i = 0; i < n; i++) { const x0 = r() * (W + 400) - 200, sp = 1600 + r() * 900, y = ((r() * H + t * sp) % (H + 200)) - 100, x = x0 - y * ang; ctx.moveTo(x, y); ctx.lineTo(x - 70 * ang * 2, y + 70); }
  ctx.stroke();
  // splashes
  for (let i = 0; i < 26; i++) { const k = (t * 2 + r()) % 1, x = r() * W, y = 1500 + r() * 400; ctx.strokeStyle = `rgba(210,200,255,${0.4 * (1 - k)})`; ctx.beginPath(); ctx.ellipse(x, y, 4 + 18 * k, 2 + 5 * k, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
// ───────── BALCONY (night city panorama)
function setBalcony(t, o = {}) {
  nightSky(-300, -300, 1800, 1700, t, 13); moon(860, 360, 46);
  skyline(-300, 1500, 1350, 91, '#2a2148', '#ffc77a', 0.35, t, 400, 1000, 100, 200);
  skyline(-300, 1500, 1400, 93, '#1b1531', '#ffd28a', 0.4, t, 200, 600, 80, 160);
  rect(-300, 1400, 1800, 800, '#3a2c44');
  // railing
  rect(-300, 1200, 1800, 22, '#5a4a6a'); for (let x = -280; x < 1500; x += 70) rect(x, 1220, 10, 300, '#4a3c5a'); rect(-300, 1510, 1800, 20, '#4a3c5a');
  plant(950, 1520, 1.1, '#3f6b5a');
}
// ───────── LIVING ROOM (sofa)
function setLiving(t, o = {}) {
  wallPaint(-300, 1520, '#2d2350', '#3c2f60');
  frameArt(380, 520, 320, 220, 0, t);
  floorBoards(1520, '#3d2c42', '#1e1528');
  ell(540, 1640, 520, 80, '#4a3560');                              // rug
  if (!o.noLamp) lamp(1010, 1120, 1, t, PAL.warm);
  // sofa
  fillRR(140, 1080, 800, 260, 60, '#6a5a9a'); fillRR(100, 1220, 880, 200, 50, '#7d6db0'); fillRR(70, 1160, 120, 280, 50, '#5d4e8a'); fillRR(890, 1160, 120, 280, 50, '#5d4e8a');
  rect(140, 1420, 30, 60, '#2a1f34'); rect(910, 1420, 30, 60, '#2a1f34');
  fillRR(210, 1130, 160, 120, 40, '#e48a62'); fillRR(700, 1140, 150, 110, 40, '#b9a7d9');
  plant(-40, 1520, 1.1);
  darkPool(540, 1500, 520, 40, 0.5);
}
// ───────── DREAM SPACE (purple void with orbiting imaginary scenes)
function setDream(t, o = {}) {
  ctx.fillStyle = rg(540, 1000, 50, 1300, [[0, '#3a2470'], [0.6, '#1a1238'], [1, '#0b0718']]); ctx.fillRect(-400, -400, 1900, 2800);
  stars(-300, -300, 1700, 2500, 120, 21, t);
}
// ───────── BAR (warm)
function setBar(t, o = {}) {
  wallPaint(-300, 1520, '#3a2632', '#4a2f3a');
  // shelves with bottles
  for (let row = 0; row < 4; row++) {
    const y = 420 + row * 220; rect(-300, y + 150, 1800, 14, '#6a4038');
    const r = rng(100 + row);
    for (let x = -280; x < 1460; x += 46 + r() * 20) {
      const h = 90 + r() * 70, c = ['#5a8a5a', '#a8642a', '#d8b04a', '#8a3a4a', '#6a5aa8', '#c9c2b0'][Math.floor(r() * 6)];
      fillRR(x, y + 150 - h, 34, h, 8, c); rect(x + 11, y + 150 - h - 30, 12, 34, shade(c, 0.2)); ctx.globalAlpha = 0.25; rect(x + 5, y + 160 - h, 6, h - 30, '#ffffff'); ctx.globalAlpha = 1;
    }
  }
  for (const x of [150, 540, 930]) { rect(x - 2, -300, 4, 560, '#2a1a22'); ell(x, 270, 50, 24, '#d9a04a'); glowAt(x, 300, 380, '#ffb35a', 0.38); }
  rect(-300, 1520, 1800, 600, '#2a1a20');
  if (!o.counterLater) barCounter();
}
function barCounter() { fillRR(-300, 1360, 1800, 60, 10, '#8a5a3a'); rect(-300, 1420, 1800, 700, '#5a3428'); for (let x = -260; x < 1500; x += 120) rect(x, 1440, 6, 680, '#4a2a20'); rect(-300, 1360, 1800, 8, '#b07a4a'); }
// ───────── PARK at dusk
function setPark(t, o = {}) {
  duskSky(-300, -300, 1800, 1700);
  skyline(-300, 1500, 1300, 111, '#4a3060', '#ffd9a0', 0.35, t, 300, 900, 120, 220);
  skyline(-300, 1500, 1330, 113, '#2e2046', '#ffc77a', 0.35, t, 160, 500, 80, 160);
  // trees
  for (const [x, s] of [[-60, 1.2], [1080, 1.1], [860, 0.7]]) { rect(x - 14 * s, 1000, 28 * s, 400, '#2a1c28'); for (let i = 0; i < 5; i++) circ(x + Math.cos(i * 1.3) * 110 * s + Math.sin(t + i) * 4, 900 - i * 40 * s + Math.sin(i * 2) * 50, 150 * s, i % 2 ? '#2f4a3a' : '#38573f'); }
  vgrad(-300, 1380, 1800, 800, '#4a6a3a', '#24381f');
  ell(540, 1480, 900, 60, '#5a4a52');                                     // path
  // lamp post
  rect(200, 800, 16, 700, '#2a2236'); fillRR(176, 770, 64, 50, 12, '#3a3048'); glowAt(208, 800, 260 * (o.lampOn ?? 1), '#ffe2a6', 0.5);
  if (o.bench) { fillRR(330, 1330, 460, 26, 8, '#7a5038'); fillRR(330, 1250, 460, 22, 8, '#7a5038'); fillRR(330, 1290, 460, 22, 8, '#6a4430'); rect(360, 1356, 14, 120, '#2a1f26'); rect(746, 1356, 14, 120, '#2a1f26'); }
}
// ───────── BATHROOM (mirror)
function setBathroom(t, o = {}) {
  wallPaint(-300, 1600, '#2a2546', '#3a3360');
  ctx.strokeStyle = rgba('#ffffff', 0.06); ctx.lineWidth = 3; for (let x = -300; x < 1500; x += 120) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, 1600); ctx.stroke(); } for (let y = -300; y < 1600; y += 120) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(1500, y); ctx.stroke(); }
  // mirror
  const mx = 240, my = 360, mw = 600, mh = 820;
  fillRR(mx - 24, my - 24, mw + 48, mh + 48, 30, '#c9b88a');
  ctx.save(); rr(mx, my, mw, mh, 18); ctx.clip(); vgrad(mx, my, mw, mh, '#3a3462', '#262046'); if (o.inMirror) o.inMirror(mx, my, mw, mh); ctx.fillStyle = lg(mx, my, mx + mw, my + mh, [[0, 'rgba(255,255,255,0.10)'], [0.4, 'rgba(255,255,255,0)'], [0.55, 'rgba(255,255,255,0.06)'], [0.6, 'rgba(255,255,255,0)']]); ctx.fillRect(mx, my, mw, mh); ctx.restore();
  rect(mx + 80, my - 80, mw - 160, 26, '#e8e0ff'); glowAt(540, my - 60, 320, '#fff1d6', 0.35);
  // sink
  fillRR(160, 1290, 760, 60, 24, '#efeaf7'); fillRR(220, 1340, 640, 120, 40, '#dcd4ea'); rect(520, 1230, 40, 70, '#b9b2c9'); fillRR(500, 1220, 90, 22, 10, '#b9b2c9');
  rect(-300, 1600, 1800, 600, '#2a2440');
}
