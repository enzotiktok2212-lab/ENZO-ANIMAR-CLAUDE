// =====================================================================
//  kuli.js — sets and props for "Dein Kumpel kritzelt mit deinem Kuli" (more realistic, more detail):
//  a sunny classroom (chalkboard, windows with light shafts and dust, rows of desks, posters), the desk top,
//  the lined sheet with a ballpoint scribble, the pen / pencil / eraser / ink killer, the § plaques and the
//  law book, a night depot with a graffiti'd train, a jail cell, a payslip and a day-fine calendar,
//  a police station, the mailboxes and the prosecutor's letter, an insurance shield, a discount-store aisle,
//  a court house, and the file HUD.
// =====================================================================
const SKY = '#8fd0ff';
const k3 = (t0, d = 0.5) => EZ.o3(clamp((TT - t0) / d));
const sprK = (t0, a = 300, b = 13) => (TT < t0 ? 0 : springEase(TT - t0, a, b));
function dust(seed, x, y, w, h, n, a = 0.5) {   // motes drifting in a light shaft
  const R = RNG('dust', seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const px = x + ((R.f() * w + TT * (8 + R.f() * 14)) % w), py = y + ((R.f() * h + Math.sin(TT * 0.7 + i) * 20 + TT * 6) % h), r = 1.5 + R.f() * 3.5;
    ctx.globalAlpha = a * (0.4 + 0.6 * Math.abs(Math.sin(TT * 1.3 + i))); circ(px, py, r, '#fff6d8'); }
  ctx.restore();
}
function lightShaft(x0, x1, x2, x3, y0, y1, a = 0.22, c = '255,240,200') {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(x0, y0, x3, y1, [[0, `rgba(${c},${a})`], [1, `rgba(${c},0)`]]);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.lineTo(x3, y1); ctx.lineTo(x2, y1); ctx.closePath(); ctx.fill(); ctx.restore();
}
function woodPlanks(y0, y1, c0 = '#a8743f', c1 = '#8a5a2c') {   // perspective floor boards
  ctx.fillStyle = lin(0, y0, 0, y1, [[0, c1], [1, c0]]); ctx.fillRect(-700, y0, 2500, y1 - y0);
  for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 40, y0); ctx.lineTo(540 + i * 260, y1); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(60,30,10,0.35)'; ctx.stroke(); }
  for (let j = 0; j < 7; j++) { const y = y0 + (y1 - y0) * Math.pow(j / 7, 1.6); line(-700, y, 1800, y, 2, 'rgba(60,30,10,0.18)'); }
  ctx.fillStyle = lin(0, y0, 0, y0 + 160, [[0, 'rgba(0,0,0,0.35)'], [1, 'rgba(0,0,0,0)']]); ctx.fillRect(-700, y0, 2500, 160);
}
// ---------------------------------------------------------------- classroom
function chalkboard(x, y, w, h, o = {}) {
  fillRR(x - 26, y - 26, w + 52, h + 52, 10, '#6b4524'); fillRR(x - 18, y - 18, w + 36, h + 36, 8, '#8a5a30');
  ctx.fillStyle = lin(x, y, x + w, y + h, [[0, '#2f5a45'], [0.5, '#264c3a'], [1, '#1d3d2f']]); ctx.fillRect(x, y, w, h);
  ctx.save(); ctx.globalAlpha = 0.12; const R = RNG('smudge'); for (let i = 0; i < 18; i++) ell(x + R.f() * w, y + R.f() * h, 60 + R.f() * 120, 20 + R.f() * 40, '#dfe9e2', R.n(0.4)); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.85; const ch = '#eef3ee';
  tText(o.title ?? 'MATHE · 12.11.', x + 40, y + 60, 46, { align: 'left', color: ch, shadow: false, weight: 700 });
  tText('a² + b² = c²', x + 60, y + 150, 58, { align: 'left', color: ch, shadow: false, weight: 600 });
  tText('f(x) = 2x + 3', x + 60, y + 240, 50, { align: 'left', color: '#ffe38a', shadow: false, weight: 600 });
  ctx.beginPath(); ctx.moveTo(x + w - 320, y + h - 60); ctx.lineTo(x + w - 320, y + 60); ctx.moveTo(x + w - 340, y + h - 80); ctx.lineTo(x + w - 60, y + h - 80); ctx.lineWidth = 4; ctx.strokeStyle = ch; ctx.stroke();
  ctx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20; const px = x + w - 320 + u * 250, py = y + h - 80 - u * u * 220; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 5; ctx.strokeStyle = '#9fe3ff'; ctx.stroke();
  ctx.restore();
  fillRR(x - 10, y + h + 14, w + 20, 22, 6, '#6b4524'); fillRR(x + 60, y + h + 4, 70, 14, 5, '#f4f4ee'); fillRR(x + 150, y + h + 6, 50, 12, 5, '#ffd6e0'); fillRR(x + w - 200, y + h - 6, 110, 30, 6, '#3a3a48');
}
function windowSun(x, y, w, h) {
  fillRR(x - 16, y - 16, w + 32, h + 32, 6, '#efe9dd');
  ctx.save(); rrPath(x, y, w, h, 4); ctx.clip();
  ctx.fillStyle = lin(0, y, 0, y + h, [[0, '#7cc4f4'], [1, '#cfeaff']]); ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 6; i++) ell(x + 60 + i * 70, y + h - 30 + Math.sin(i) * 20, 90, 60, i % 2 ? '#4f9a46' : '#5fae52');
  circ(x + w * 0.7, y + 80, 60, 'rgba(255,250,220,0.85)'); glow(x + w * 0.7, y + 80, 260, '#fff3c0', 0.6);
  ell(x + 120 + (TT * 12) % 300, y + 110, 70, 22, 'rgba(255,255,255,0.85)');
  ctx.restore();
  line(x + w / 2, y, x + w / 2, y + h, 14, '#efe9dd'); line(x, y + h * 0.45, x + w, y + h * 0.45, 14, '#efe9dd');
  fillRR(x - 30, y + h + 10, w + 60, 26, 6, '#e2dacb');
}
function periodicPoster(x, y, w, h) {
  fillRR(x, y, w, h, 6, '#fbfaf4'); const cols = ['#ff9a8a', '#ffd27a', '#9fe0a8', '#8fc8ff', '#c9a8ff'];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) { if (r < 2 && c > 1 && c < 7) continue; fillRR(x + 14 + c * ((w - 28) / 9), y + 40 + r * ((h - 60) / 6), (w - 28) / 9 - 4, (h - 60) / 6 - 4, 3, cols[(r + c) % 5]); }
  tText('PERIODENSYSTEM', x + w / 2, y + 22, 18, { color: '#333', shadow: false });
}
function schoolDesk(x, y, s, o = {}) {   // a wooden desk with a metal frame (front view, slight top)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shadowEll(0, 250, 300, 30, 0.35);
  for (const sd of [-1, 1]) { line(sd * 250, 20, sd * 260, 250, 16, '#5c6470'); line(sd * 250, 20, sd * 260, 250, 5, '#9aa3b0'); }
  fillRR(-280, -30, 560, 34, 8, o.top2 ?? '#c08a52'); ctx.fillStyle = lin(0, -70, 0, -30, [[0, '#d9a56a'], [1, '#b47e48']]); ctx.beginPath(); ctx.moveTo(-260, -70); ctx.lineTo(260, -70); ctx.lineTo(280, -30); ctx.lineTo(-280, -30); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) line(-250 + i * 30, -60 + i * 7, 250 - i * 20, -60 + i * 7, 1.5, 'rgba(120,70,30,0.25)');
  fillRR(-250, 4, 500, 80, 6, '#3d434c');
  ctx.restore();
}
function chair(x, y, s, col = '#2f6fa8') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(-100, -60, -110, 200, 12, '#5c6470'); line(100, -60, 110, 200, 12, '#5c6470');
  fillRR(-120, -280, 240, 170, 26, col); fillRR(-110, -270, 220, 40, 20, shade(col, 0.25)); fillRR(-130, -70, 260, 40, 14, shade(col, -0.2));
  ctx.restore();
}
function backpack(x, y, s, col = '#e24b4b') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadowEll(0, 6, 100, 16, 0.3);
  fillRR(-80, -190, 160, 196, 40, col); fillRR(-60, -90, 120, 80, 20, shade(col, -0.2)); line(-40, -90, 40, -90, 5, '#ddd'); fillRR(-30, -230, 60, 50, 20, shade(col, -0.3)); ell(-30, -160, 20, 34, shade(col, 0.25));
  ctx.restore();
}
function student(x, y, s, col, hair) {   // a blurred classmate in a back row (seen from behind)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-100, -40, 200, 220, 70, col); circ(0, -110, 80, '#e8b48c'); ctx.beginPath(); ctx.arc(0, -120, 84, Math.PI, TAU); ctx.fillStyle = hair; ctx.fill(); fillRR(-84, -130, 168, 70, 30, hair);
  ctx.restore();
}
function setClassroom(o = {}) {
  RIM.c = '#ffe0a8'; RIM.a = 0.55;
  withBlur(o.blur ?? 6, () => {
    ctx.fillStyle = lin(0, -300, 0, FLOOR, [[0, '#e9dcc0'], [1, '#d6c39f']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
    fillRR(-700, FLOOR - 300, 2500, 300, 0, '#b78c5a'); for (let i = -10; i < 30; i++) line(i * 90, FLOOR - 300, i * 90, FLOOR, 3, 'rgba(90,50,20,0.25)'); line(-700, FLOOR - 300, 1800, FLOOR - 300, 10, '#8c6236');
    chalkboard(140, 260, 800, 460, o);
    windowSun(-560, 220, 460, 640); windowSun(1180, 220, 460, 640);
    periodicPoster(-80, 380, 180, 150); wallClock(1010, 210, 56);
    pinboard(960, 380, 160, 220);
    lightShaft(-520, -120, 300, 760, 260, FLOOR + 200, 0.2); lightShaft(1220, 1600, 640, 1040, 260, FLOOR + 200, 0.12);
    woodPlanks(FLOOR, FLOOR + 900);
    if (o.rows !== false) {   // back rows of desks with classmates
      const R = RNG('cls'); for (let r = 0; r < 2; r++) { const y = FLOOR - 120 + r * 110, s = 0.42 + r * 0.12; for (let i = 0; i < 4; i++) { const x = 60 + i * 320 + (r ? 140 : 0);
        student(x, y - 70 * s, s, ['#3a6ea5', '#c94a5a', '#5aa05a', '#8a5ac9'][(i + r) % 4], ['#3a2a20', '#e3c07a', '#1b1210', '#8a4b22'][(i * 3 + r) % 4]); schoolDesk(x, y + 60 * s, s); } }
    }
    dust('c', -400, 300, 1200, 1300, 46, 0.55);
  });
  vignetteWorld();
}
function vignetteWorld() { ctx.save(); ctx.fillStyle = rad(540, 900, 300, 1500, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(20,10,0,0.35)']]); ctx.fillRect(-700, -400, 2500, 2900); ctx.restore(); }
// a desk top seen from above at an angle (close-ups of the sheet)
function setDeskTop(o = {}) {
  RIM.c = '#ffe0a8';
  ctx.fillStyle = lin(0, -300, 0, 2300, [[0, '#9c6a3a'], [0.5, '#b88350'], [1, '#8a5a2c']]); ctx.fillRect(-700, -400, 2500, 2900);
  const R = RNG('grainw'); ctx.save(); ctx.globalAlpha = 0.18; for (let i = 0; i < 60; i++) { const y = -300 + i * 45 + R.n(10); ctx.beginPath(); ctx.moveTo(-700, y); for (let x = -700; x < 1800; x += 80) ctx.lineTo(x, y + Math.sin(x * 0.004 + i) * 10 + R.n(3)); ctx.lineWidth = 2 + R.f() * 3; ctx.strokeStyle = '#5a3414'; ctx.stroke(); } ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.2; ell(820, 360, 120, 60, '#5a3414', 0.3); ell(820, 360, 80, 36, '#9c6a3a', 0.3); ctx.restore();
  lightShaft(-600, 200, 300, 1500, -300, 2300, 0.14);
  if (o.props !== false) { pencilCase(-40, 1700, 0.9); eraserBlock(940, 1650, 1, 0.4); rulerProp(880, 300, 1.0, 1.25); }
  dust('d', -200, 0, 1400, 2000, 30, 0.4);
}
function pencilCase(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.2); shadowEll(0, 60, 320, 40, 0.35); fillRR(-300, -90, 600, 180, 70, '#2b3a66'); fillRR(-300, -90, 600, 60, 40, '#3a4d82'); line(-260, -30, 260, -30, 6, '#c9cfe0'); fillRR(230, -50, 40, 40, 8, '#ffd23f'); ctx.restore(); }
function rulerProp(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); fillRR(-300, -36, 600, 72, 8, 'rgba(210,235,255,0.7)'); for (let i = 0; i <= 30; i++) line(-290 + i * 19.3, -36, -290 + i * 19.3, -36 + (i % 5 ? 16 : 30), 2, '#3a4a6a'); ctx.restore(); }
function eraserBlock(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); shadowEll(6, 40, 110, 20, 0.3); fillRR(-100, -40, 200, 80, 12, '#f6f4ee'); fillRR(-100, -40, 90, 80, 12, '#2f6df6'); fillRR(-100, -40, 200, 16, 8, 'rgba(255,255,255,0.6)'); ctx.restore(); }

// ---------------------------------------------------------------- the sheet and the writing tools
function scribblePts(seed, n = 70) { const R = RNG('scr', seed), P = []; let x = 0, y = 0; for (let i = 0; i < n; i++) { x = clamp(x + R.n(170), -200, 200); y = clamp(y + R.n(150), -230, 230); P.push([x, y]); } return P; }
const SCR = scribblePts('kumpel');
function scribblePath(u, col = '#1f3fb8', w = 7, P = SCR) {
  const n = Math.floor(u * (P.length - 1)); if (n < 1) return; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]);
  for (let i = 1; i <= n; i++) { const [a, b] = P[i - 1], [c, d] = P[i]; ctx.quadraticCurveTo(a, b, (a + c) / 2, (b + d) / 2); }
  ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.35; ctx.lineWidth = w * 0.35; ctx.strokeStyle = '#7f9cff'; ctx.stroke(); ctx.restore();
}
// lined A4 sheet: o.scrib 0..1 (ballpoint scribble), o.graphite (pencil scribble), o.erase 0..1, o.clean (no notes)
function sheet(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.04); ctx.scale(s, s);
  shadowEll(14, 300, 340, 40, 0.3); fillRR(-300 + 12, -400 + 16, 600, 800, 6, 'rgba(0,0,0,0.25)');
  ctx.fillStyle = lin(-300, -400, 300, 400, [[0, '#fffefa'], [1, '#f1ede2']]); ctx.fillRect(-300, -400, 600, 800);
  for (let i = 0; i < 24; i++) line(-300, -330 + i * 30, 300, -330 + i * 30, 2, '#b9d3f0'); line(-220, -400, -220, 400, 3, '#f08080');
  for (let i = 0; i < 4; i++) circ(-266, -260 + i * 170, 12, '#d9d4c6');
  if (!o.clean) { ctx.save(); ctx.globalAlpha = 0.85; tText(o.head ?? 'Mathe – 12.11.', -200, -352, 30, { align: 'left', color: '#2a3a8a', shadow: false, weight: 700 });
    const R = RNG('notes'); for (let i = 0; i < 7; i++) { const w = 200 + R.f() * 260; ctx.beginPath(); ctx.moveTo(-200, -300 + i * 30); for (let k = 0; k < w; k += 14) ctx.lineTo(-200 + k, -300 + i * 30 + Math.sin(k * 0.25 + i) * 5); ctx.lineWidth = 3; ctx.strokeStyle = '#33438f'; ctx.stroke(); } ctx.restore(); }
  ctx.save(); ctx.translate(20, 120); ctx.scale(1.15, 0.95);
  if (o.scrib) scribblePath(o.scrib, '#1f3fb8', 7);
  if (o.graphite) { ctx.save(); ctx.globalAlpha = 1 - (o.erase ?? 0); scribblePath(o.graphite, '#585c66', 6); ctx.restore(); }
  ctx.restore();
  if (o.erase && o.erase < 1) { const R = RNG('crumb'); for (let i = 0; i < 18; i++) ell(R.n(220), 120 + R.n(220), 8, 4, 'rgba(200,170,170,0.7)', R.f() * 3); }
  // corner curl + texture
  poly([[300, 330], [300, 400], [230, 400]], '#e3ddcd'); poly([[300, 330], [230, 400], [250, 340]], '#fbf8ef');
  ctx.restore();
}
// premium ballpoint (navy lacquer, gold clip and cone), o.click
function kPen(x, y, s, rot = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  shadowEll(20, 40, 340, 20, 0.25);
  ctx.fillStyle = lin(0, -26, 0, 26, [[0, '#3a5aa8'], [0.35, '#1d2f6a'], [1, '#0b1436']]); fillRR(-320, -24, 520, 48, 22, ctx.fillStyle);
  ctx.save(); ctx.globalAlpha = 0.6; line(-300, -12, 180, -12, 5, '#9fb6ff'); ctx.restore();
  ctx.fillStyle = lin(0, -22, 0, 22, [[0, '#ffe9a0'], [0.4, '#d4a73a'], [1, '#8a6418']]); fillRR(180, -22, 40, 44, 6, ctx.fillStyle);
  ctx.beginPath(); ctx.moveTo(220, -20); ctx.lineTo(300, -5); ctx.lineTo(300, 5); ctx.lineTo(220, 20); ctx.closePath(); ctx.fillStyle = lin(0, -20, 0, 20, [[0, '#ffe9a0'], [0.5, '#c99a2e'], [1, '#7a5612']]); ctx.fill();
  line(300, 0, 318, 0, 5, '#cfd4de'); circ(320, 0, 4, '#1f3fb8');
  fillRR(-340, -18, 30, 36, 6, '#c99a2e'); fillRR(-360 - (o.click ?? 0) * 10, -12, 24, 24, 6, '#d9b456');
  ctx.fillStyle = lin(0, -40, 0, -20, [[0, '#ffe9a0'], [1, '#b08428']]); fillRR(-290, -44, 230, 18, 8, ctx.fillStyle); fillRR(-80, -38, 26, 22, 6, '#b08428');
  if (TT % 2.2 < 0.5) { const u = (TT % 2.2) / 0.5; ctx.save(); ctx.globalAlpha = 0.5 * Math.sin(u * Math.PI); ctx.globalCompositeOperation = 'lighter'; fillRR(-300 + u * 500, -24, 40, 48, 10, '#ffffff'); ctx.restore(); }
  ctx.restore();
}
function kPencil(x, y, s, rot = 0) {   // yellow-black striped hexagonal pencil, red eraser cap
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); shadowEll(20, 40, 330, 18, 0.25);
  for (let i = 0; i < 9; i++) { fillRR(-300 + i * 56, -24, 56, 48, 0, i % 2 ? '#1b1b22' : '#f3c623'); }
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-300, -24, 504, 12); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-300, 10, 504, 14);
  ctx.beginPath(); ctx.moveTo(204, -24); ctx.lineTo(300, -4); ctx.lineTo(300, 4); ctx.lineTo(204, 24); ctx.closePath(); ctx.fillStyle = '#e9c49a'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(272, -9); ctx.lineTo(312, 0); ctx.lineTo(272, 9); ctx.closePath(); ctx.fillStyle = '#3a3c44'; ctx.fill();
  ctx.fillStyle = lin(0, -26, 0, 26, [[0, '#e6e8ee'], [1, '#8a8f9c']]); fillRR(-352, -26, 54, 52, 4, ctx.fillStyle); for (let i = 0; i < 3; i++) line(-344 + i * 16, -26, -344 + i * 16, 26, 3, '#6a6f7c');
  fillRR(-400, -24, 52, 48, 14, '#e4574e');
  tText('HB', 40, 1, 22, { color: '#1b1b22', shadow: false });
  ctx.restore();
}
function inkKiller(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); shadowEll(20, 36, 300, 16, 0.25);
  ctx.fillStyle = lin(0, -22, 0, 22, [[0, '#ffffff'], [1, '#c9cdd8']]); fillRR(-260, -22, 440, 44, 18, ctx.fillStyle);
  fillRR(-300, -24, 70, 48, 16, '#2f6df6'); fillRR(170, -14, 60, 28, 10, '#e9eef8'); line(228, 0, 252, 0, 8, '#ffffff');
  tText('TINTENKILLER', -40, 2, 22, { color: '#2f6df6', shadow: false, weight: 800 });
  ctx.restore();
}
function priceTag(x, y, s, str, t0, o = {}) {   // a yellow shelf/price tag on a string, swings in
  if (TT < t0) return; const k = sprK(t0, 260, 11), sw = Math.sin((TT - t0) * 6) * 0.15 * Math.exp(-(TT - t0) * 2);
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot ?? -0.08) + sw); ctx.scale(s * k, s * k);
  line(-120, -50, -200, -120, 3, '#e9e2d0');
  fillRR(-150 + 8, -60 + 10, 300, 120, 14, 'rgba(0,0,0,0.3)'); fillRR(-150, -60, 300, 120, 14, o.bg ?? '#ffd23f'); circ(-124, -34, 10, '#fff8');
  tText(str, 10, 4, o.size ?? 64, { color: o.fg ?? '#1b1530', shadow: false, maxW: 240 });
  ctx.restore();
}
// ---------------------------------------------------------------- the law
function paraPlaque(x, y, s, str, sub, t0) {   // engraved golden plaque with a sheen
  const k = sprK(t0, 320, 13); if (!k) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(-0.03);
  fillRR(-380 + 14, -170 + 20, 760, 340, 30, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = lin(0, -170, 0, 170, [[0, '#fff0b0'], [0.3, '#e7bf4a'], [0.7, '#b8871d'], [1, '#7a5610']]); fillRR(-380, -170, 760, 340, 30, ctx.fillStyle);
  ctx.fillStyle = lin(0, -150, 0, 150, [[0, '#3a2a10'], [1, '#1a1206']]); fillRR(-350, -142, 700, 284, 20, ctx.fillStyle);
  for (const [px, py] of [[-330, -122], [330, -122], [-330, 122], [330, 122]]) { circ(px, py, 10, '#c99a2e'); line(px - 5, py, px + 5, py, 2, '#7a5610'); }
  tText(str, 0, -18, 118, { color: '#ffd95a', shadow: false, maxW: 640 });
  tText(sub, 0, 92, 40, { color: '#e9d7a0', shadow: false, letter: 3, weight: 700, maxW: 640 });
  const u = ((TT - t0) % 2.4) / 0.6; if (u < 1) { ctx.save(); rrPath(-380, -170, 760, 340, 30); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.45 * Math.sin(u * Math.PI); poly([[-500 + u * 1000, -200], [-420 + u * 1000, -200], [-560 + u * 1000, 200], [-640 + u * 1000, 200]], '#ffffff'); ctx.restore(); }
  ctx.restore();
}
function lawBook(x, y, s, open = 1, o = {}) {   // a thick red law book, open pages, a highlighted line
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadowEll(0, 260, 520, 50, 0.4);
  fillRR(-500, -320, 1000, 600, 24, '#8a1c22'); fillRR(-490, -310, 980, 580, 20, '#a8252c');
  const pg = (sd) => { ctx.save(); ctx.scale(sd, 1); ctx.beginPath(); ctx.moveTo(0, -290); ctx.quadraticCurveTo(220, -320, 470, -290); ctx.lineTo(470, 250); ctx.quadraticCurveTo(220, 220, 0, 260); ctx.closePath();
    ctx.fillStyle = lin(0, 0, 470, 0, [[0, '#d9d2bf'], [0.12, '#fbf8ee'], [1, '#f1ecdd']]); ctx.fill(); ctx.restore(); };
  pg(-1); pg(1);
  for (const sd of [-1, 1]) for (let i = 0; i < 14; i++) { const w = 300 + ((i * 37) % 90); line(sd > 0 ? 60 : -60 - w, -200 + i * 30, sd > 0 ? 60 + w : -60, -200 + i * 30, 6, 'rgba(60,50,40,0.45)'); }
  tText(o.left ?? 'StGB', -250, -250, 40, { color: '#8a1c22', shadow: false });
  tText(o.right ?? '§ 303', 250, -250, 40, { color: '#8a1c22', shadow: false });
  if (o.hl) { const u = k3(o.hl, 0.6); ctx.save(); ctx.globalAlpha = 0.55; fillRR(50, o.hy ?? -16, 400 * u, 36, 8, '#ffe14d'); ctx.restore(); if (o.hlText) tText(o.hlText, 250, (o.hy ?? -16) + 18, 26, { color: '#2a2010', shadow: false, maxW: 380 }); }
  line(0, -290, 0, 260, 6, 'rgba(0,0,0,0.25)');
  ctx.restore();
}
// ---------------------------------------------------------------- graffiti depot
function regionalTrain(x, y, s, spray = 0) {   // a white/red regional train car with tags sprayed on
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-900, -420, 1800, 460, 60, '#d8dce4'); ctx.fillStyle = lin(0, -420, 0, 40, [[0, '#f2f4f8'], [1, '#a9b0bd']]); fillRR(-900, -420, 1800, 460, 60, ctx.fillStyle);
  fillRR(-900, -60, 1800, 50, 0, '#c8202c'); fillRR(-900, -420, 1800, 30, 30, '#8a929e');
  for (let i = 0; i < 7; i++) { fillRR(-820 + i * 240, -330, 180, 150, 18, '#1f2a3a'); ctx.save(); ctx.globalAlpha = 0.25; poly([[-800 + i * 240, -320], [-740 + i * 240, -320], [-790 + i * 240, -190], [-810 + i * 240, -190]], '#ffffff'); ctx.restore(); }
  fillRR(-60, -340, 120, 330, 10, '#b9c0cc'); line(0, -340, 0, -10, 4, '#8a929e');
  for (const wx of [-650, -450, 450, 650]) { circ(wx, 50, 56, '#22252c'); circ(wx, 50, 24, '#6a707c'); }
  // tags: bubble letters in layers, revealed left to right
  if (spray > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-900, -440, 1800 * spray, 520); ctx.clip();
    const tag = (str, tx, ty, sz, c1, c2, rot) => { ctx.save(); ctx.translate(tx, ty); ctx.rotate(rot); tText(str, 0, 0, sz, { color: c1, stroke: c2, strokeW: sz * 0.22, shadowC: 'rgba(0,0,0,0.5)' }); ctx.restore(); };
    tag('WOW!', -560, -130, 190, '#ff4fa3', '#2a0a40', -0.08); tag('ZAP', 120, -150, 210, '#41f08a', '#06301a', 0.05); tag('XO', 640, -120, 170, '#ffd23f', '#5a2a00', -0.1);
    const R = RNG('drip'); for (let i = 0; i < 26; i++) { const dx = -800 + R.f() * 1600 * spray; line(dx, -60, dx, -60 + R.f() * 60, 5, ['#ff4fa3', '#41f08a', '#ffd23f'][i % 3]); }
    ctx.restore(); }
  ctx.restore();
}
function setDepot(o = {}) {
  RIM.c = '#9fd8ff'; RIM.a = 0.6;
  withBlur(o.blur ?? 0, () => {
    ctx.fillStyle = lin(0, -400, 0, 1400, [[0, '#070b1c'], [1, '#1b2340']]); ctx.fillRect(-700, -400, 2500, 2900);
    ctx.save(); starfield('dep', 60); ctx.restore();
    for (const lx of [-100, 540, 1180]) { line(lx, 1300, lx, 200, 12, '#2a3048'); fillRR(lx - 50, 180, 100, 30, 8, '#3a4058'); glow(lx, 210, 340, '#ffe6a8', 0.5); lightShaft(lx - 40, lx + 40, lx - 300, lx + 300, 210, 1500, 0.12, '255,230,170'); }
    ctx.fillStyle = '#12131a'; ctx.fillRect(-700, 1420, 2500, 1100); for (let i = 0; i < 2; i++) { line(-700, 1480 + i * 90, 1800, 1480 + i * 90, 12, '#6a6f7c'); }
    for (let i = -12; i < 30; i++) fillRR(i * 90, 1460, 40, 140, 4, '#3a2e24');
  });
  regionalTrain(540, 1380, 0.62, o.spray ?? 1);
  ctx.save(); ctx.globalAlpha = 0.1; ctx.scale(1, -1); ctx.translate(0, -2 * 1440); regionalTrain(540, 1380, 0.62, o.spray ?? 1); ctx.restore();
}
function sprayer(x, y, s, t0) {   // a hooded silhouette shaking a can, a mist cloud
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-120, -520, 240, 420, 90, '#141826'); circ(0, -600, 110, '#141826'); ctx.beginPath(); ctx.arc(0, -600, 118, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 16; ctx.strokeStyle = '#2a3048'; ctx.stroke();
  fillRR(-90, -120, 70, 300, 30, '#10131e'); fillRR(20, -120, 70, 300, 30, '#10131e');
  const sh = Math.sin(TT * 30) * 10; line(80, -420, 220, -520 + sh, 50, '#141826'); fillRR(200, -580 + sh, 50, 100, 12, '#c8202c'); fillRR(212, -600 + sh, 26, 22, 6, '#ddd');
  const R = RNG('mist', Math.floor(TT * 20)); ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 30; i++) circ(250 + R.f() * 260, -590 + sh + R.n(60), 4 + R.f() * 10, ['#ff4fa3', '#41f08a', '#ffd23f'][i % 3]); ctx.restore();
  ctx.restore();
}
// ---------------------------------------------------------------- jail cell
function setCell(o = {}) {
  RIM.c = '#bcd8ff'; RIM.a = 0.5;
  withBlur(o.blur ?? 4, () => {
    ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#4a4f5c'], [1, '#2c303a']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
    for (let r = 0; r < 18; r++) for (let c = 0; c < 14; c++) fillRR(-600 + c * 190 + (r % 2) * 95, -300 + r * 100, 180, 90, 6, r % 3 ? '#4e5361' : '#474c59');
    fillRR(380, 160, 320, 260, 10, '#1a1d26'); ctx.save(); rrPath(390, 170, 300, 240, 6); ctx.clip(); ctx.fillStyle = '#0e1a3a'; ctx.fillRect(390, 170, 300, 240); circ(620, 230, 40, '#f4f1dc'); ctx.restore(); for (let i = 1; i < 5; i++) line(380 + i * 64, 160, 380 + i * 64, 420, 12, '#2a2e38');
    lightShaft(420, 680, 200, 1000, 300, FLOOR + 300, 0.16, '190,210,255');
    fillRR(-560, 1100, 640, 70, 10, '#5a5f6c'); fillRR(-560, 1060, 640, 50, 20, '#9aa0ae'); fillRR(-540, 1170, 30, 380, 6, '#3a3e48');
    ctx.fillStyle = '#25282f'; ctx.fillRect(-700, FLOOR, 2500, 1000);
    tallyMarks(900, 700);
  });
}
function tallyMarks(x, y) { ctx.save(); ctx.globalAlpha = 0.5; for (let g = 0; g < 3; g++) { for (let i = 0; i < 4; i++) line(x + g * 90 + i * 16, y, x + g * 90 + i * 16, y + 70, 5, '#d9dde8'); line(x + g * 90 - 8, y + 56, x + g * 90 + 62, y + 14, 5, '#d9dde8'); } ctx.restore(); }
function cellBars(t0, n = 9) {   // bars slam down in front
  const u = t0 == null ? 1 : clamp((TT - t0) / 0.22), y = lerp(-1400, 0, EZ.i3(u)) + (u >= 1 ? Math.sin((TT - t0 - 0.22) * 40) * 12 * Math.exp(-(TT - t0 - 0.22) * 8) : 0);
  ctx.save(); ctx.translate(0, y);
  for (let i = 0; i < n; i++) { const x = -200 + i * (1480 / (n - 1)); ctx.fillStyle = lin(x - 20, 0, x + 20, 0, [[0, '#2a2e38'], [0.4, '#b9c0cc'], [1, '#3a3e48']]); ctx.fillRect(x - 20, -400, 40, 2900); }
  for (const yy of [200, 1700]) { ctx.fillStyle = lin(0, yy - 26, 0, yy + 26, [[0, '#b9c0cc'], [1, '#2a2e38']]); ctx.fillRect(-700, yy - 26, 2500, 52); }
  ctx.restore();
}
// ---------------------------------------------------------------- money documents
function payslip(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.03); ctx.scale(s, s);
  fillRR(-330 + 12, -440 + 16, 660, 880, 8, 'rgba(0,0,0,0.3)'); fillRR(-330, -440, 660, 880, 8, '#fdfcf8');
  fillRR(-330, -440, 660, 110, 8, '#2a4677'); tText('GEHALTSABRECHNUNG', 0, -400, 38, { color: '#fff', shadow: false }); tText('November', 0, -356, 26, { color: '#c9d6f0', shadow: false, weight: 700 });
  const rows = [['Brutto', '2.140,00 €'], ['Lohnsteuer', '– 182,40 €'], ['Sozialvers.', '– 457,60 €']];
  rows.forEach(([a, b], i) => { tText(a, -280, -260 + i * 70, 32, { align: 'left', color: '#555', shadow: false, weight: 700 }); tText(b, 280, -260 + i * 70, 32, { align: 'right', color: '#333', shadow: false, weight: 700 }); line(-290, -228 + i * 70, 290, -228 + i * 70, 2, '#e2e2e8'); });
  const hk = o.hl != null ? k3(o.hl, 0.4) : 0; fillRR(-300, -40, 600 * hk, 110, 12, 'rgba(65,240,138,0.35)');
  tText('NETTO', -280, 14, 44, { align: 'left', color: '#1b1530', shadow: false }); tText('1.500,00 €', 280, 14, 60, { align: 'right', color: '#0b7a3c', shadow: false });
  for (let i = 0; i < 4; i++) line(-280, 140 + i * 50, 120 + (i * 53) % 150, 140 + i * 50, 8, '#e6e6ec');
  ctx.restore();
}
function dayCalendar(x, y, s, t0, o = {}) {   // 30 days; each one turns into a 50 € note
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-420 + 10, -420 + 14, 840, 840, 22, 'rgba(0,0,0,0.3)'); fillRR(-420, -420, 840, 840, 22, '#fbfaf6'); fillRR(-420, -420, 840, 120, 22, '#c8202c'); fillRR(-420, -330, 840, 30, 0, '#c8202c');
  tText(o.title ?? '1 TAG = 1 TAGESSATZ', 0, -360, 44, { color: '#fff', shadow: false, maxW: 760 });
  for (let i = 0; i < 30; i++) { const c = i % 6, r = Math.floor(i / 6), cx = -350 + c * 140, cy = -230 + r * 128, u = clamp((TT - t0 - i * 0.045) / 0.25);
    fillRR(cx - 60, cy - 54, 120, 108, 12, u > 0.5 ? '#d9f8e4' : '#f0eee6');
    if (u <= 0.5) tText(String(i + 1), cx, cy, 44, { color: '#555', shadow: false }); else { ctx.save(); ctx.translate(cx, cy); ctx.scale(1, Math.abs(u * 2 - 1.5) + 0.5); tText('50 €', 0, 0, 38, { color: '#0b7a3c', shadow: false }); ctx.restore(); } }
  ctx.restore();
}
function wallet(x, y, s, open = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadowEll(0, 180, 300, 30, 0.35);
  ctx.fillStyle = lin(0, -160, 0, 160, [[0, '#7a4a2a'], [1, '#4a2a14']]); fillRR(-300, -160, 600, 320, 30, ctx.fillStyle);
  ctx.save(); ctx.setLineDash([12, 10]); rrPath(-280, -140, 560, 280, 22); ctx.lineWidth = 4; ctx.strokeStyle = '#c9a074'; ctx.stroke(); ctx.restore();
  if (open > 0) { ctx.save(); ctx.translate(0, -160); ctx.scale(1, 1 - open * 1.6); fillRR(-300, -10, 600, 170, 30, '#5a3418'); ctx.restore(); fillRR(-260, -150, 520, 40, 10, '#2a160a'); }
  if (o.moth && open > 0.5) { const u = TT - o.moth; if (u > 0) { const mx = Math.sin(u * 3) * 120, my = -200 - u * 260; ctx.save(); ctx.translate(mx, my); const f = Math.sin(TT * 40) * 0.6; ell(-26, 0, 30, 18 * Math.abs(Math.cos(f)), '#d9cfb8', -0.4); ell(26, 0, 30, 18 * Math.abs(Math.cos(f)), '#d9cfb8', 0.4); ell(0, 0, 8, 22, '#8a7a5a'); ctx.restore(); } }
  ctx.restore();
}
// ---------------------------------------------------------------- police station / forms
function setPolice(o = {}) {
  RIM.c = '#cfe6ff'; RIM.a = 0.5;
  withBlur(o.blur ?? 6, () => {
    ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#dfe6ee'], [1, '#c3ccd8']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
    fillRR(-700, 520, 2500, 60, 0, '#2a4677'); fillRR(-700, 580, 2500, 16, 0, '#ffffff');
    fillRR(260, 210, 560, 160, 18, '#2a4677'); sparkle(340, 290, 44, '#f2c94c'); circ(340, 290, 18, '#2a4677'); tText('POLIZEI', 580, 292, 86, { color: '#ffffff', shadow: false });
    pinboard(-420, 720, 380, 300); for (let i = 0; i < 3; i++) { fillRR(-390 + i * 120, 750, 100, 130, 4, '#fbfaf4'); circ(-340 + i * 120, 800, 26, '#9aa3b0'); }
    for (let i = 0; i < 5; i++) { fillRR(900 + (i % 2) * 120, 680 + Math.floor(i / 2) * 170, 100, 150, 6, ['#3a6ea5', '#c94a5a', '#e0a020', '#5aa05a', '#7a5ac9'][i]); }
    plant(1080, FLOOR, 0.9); wallClock(80, 140, 48);
    fillRR(-700, FLOOR, 2500, 900, 0, '#9aa3b0'); for (let i = -10; i < 30; i++) line(i * 120, FLOOR, i * 120 - 200, FLOOR + 900, 3, 'rgba(0,0,0,0.12)');
  });
}
function counterDesk(y) {   // a front counter (foreground), monitor and a bell
  ctx.fillStyle = lin(0, y, 0, y + 600, [[0, '#4a5568'], [1, '#2a3040']]); ctx.fillRect(-700, y + 40, 2500, 900);
  fillRR(-700, y, 2500, 60, 10, '#c9ced9'); fillRR(-700, y + 50, 2500, 10, 0, 'rgba(0,0,0,0.25)');
}
function formDoc(x, y, s, title, o = {}) {   // official form: header, fields, ticked boxes, signature
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.03); ctx.scale(s, s);
  fillRR(-320 + 12, -430 + 16, 640, 860, 8, 'rgba(0,0,0,0.3)'); fillRR(-320, -430, 640, 860, 8, '#fdfcf8');
  fillRR(-320, -430, 640, 100, 8, o.col ?? '#2a4677'); tText(title, 0, -380, o.tSize ?? 48, { color: '#fff', shadow: false, maxW: 590 });
  for (let i = 0; i < 6; i++) { tText(['Name', 'Datum', 'Tatort', 'Schaden', 'Beschuldigter', 'Gegenstand'][i], -280, -280 + i * 64, 24, { align: 'left', color: '#777', shadow: false, weight: 700 }); line(-110, -270 + i * 64, 280, -270 + i * 64, 2, '#c9c9d6'); }
  if (o.fill) { const F = o.fill; ['Du', '12.11.', 'Schule', o.dmg ?? '1 Blatt', 'Dein Kumpel', 'Kuli (blau)'].forEach((v, i) => { if (TT > F + i * 0.12) tText(v, -100, -290 + i * 64, 30, { align: 'left', color: '#1f3fb8', shadow: false, weight: 700 }); }); }
  for (let i = 0; i < 2; i++) { fillRR(-280, 150 + i * 60, 34, 34, 4, '#ffffff'); rrPath(-280, 150 + i * 60, 34, 34, 4); ctx.lineWidth = 3; ctx.strokeStyle = '#555'; ctx.stroke(); if (o.tick != null && TT > o.tick + i * 0.2) { ctx.beginPath(); ctx.moveTo(-274, 168 + i * 60); ctx.lineTo(-264, 180 + i * 60); ctx.lineTo(-244, 150 + i * 60); ctx.lineWidth = 6; ctx.strokeStyle = '#1f3fb8'; ctx.stroke(); } tText(['Strafantrag gestellt', 'Ich will Schadensersatz'][i], -230, 168 + i * 60, 26, { align: 'left', color: '#333', shadow: false, weight: 700 }); }
  line(-40, 360, 280, 360, 3, '#555'); tText('Unterschrift', 120, 384, 20, { color: '#777', shadow: false });
  if (o.sign != null) { const u = k3(o.sign, 0.7); if (u > 0) { ctx.beginPath(); for (let i = 0; i <= 40 * u; i++) { const t = i / 40; const px = -20 + t * 280, py = 340 + Math.sin(t * 22) * 22 * (1 - t * 0.5); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 5; ctx.strokeStyle = '#1f3fb8'; ctx.stroke(); } }
  ctx.restore();
}
// ---------------------------------------------------------------- post
function setHallway(o = {}) {
  RIM.c = '#ffe0b0'; RIM.a = 0.45;
  withBlur(o.blur ?? 5, () => {
    ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#d8cdb8'], [1, '#bfae92']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
    fillRR(-700, 1000, 2500, 560, 0, '#8a6a4a'); line(-700, 1000, 1800, 1000, 12, '#6a4a2a');
    door(1180, FLOOR, 1.0, 0, '#6a4a2a'); windowSun(-560, 200, 380, 520); lightShaft(-520, -200, 200, 700, 200, FLOOR + 200, 0.16);
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(-700, FLOOR, 2500, 900); for (let i = 0; i < 20; i++) for (let j = 0; j < 6; j++) fillRR(-700 + i * 130 + (j % 2) * 65, FLOOR + j * 110, 124, 104, 4, (i + j) % 2 ? '#c9b89a' : '#3a3028');
  });
}
function mailboxes(x, y, s, openIdx = -1, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-420, -320, 840, 640, 14, '#7a8494'); fillRR(-410, -310, 820, 620, 10, '#9aa3b0');
  const names = ['Müller', 'Schmidt', 'DU', 'Yilmaz', 'Wagner', 'Becker'];
  for (let i = 0; i < 6; i++) { const c = i % 3, r = Math.floor(i / 3), bx = -400 + c * 270, by = -300 + r * 300;
    ctx.fillStyle = lin(bx, by, bx, by + 280, [[0, '#c9ced9'], [1, '#8a929e']]); fillRR(bx + 10, by + 10, 250, 280, 8, ctx.fillStyle);
    fillRR(bx + 40, by + 50, 190, 26, 6, '#2a2e38'); fillRR(bx + 70, by + 120, 130, 40, 6, '#fbfaf4'); tText(names[i], bx + 135, by + 141, 24, { color: i === 2 ? '#c8202c' : '#333', shadow: false, weight: 800 });
    circ(bx + 135, by + 220, 14, '#5a606c');
    if (i === openIdx && open > 0) { ctx.save(); ctx.translate(bx + 135, by + 30); ctx.rotate(-open * 0.15); letterEnv(0, -60 * open, 0.36); ctx.restore(); } }
  ctx.restore();
}
function letterEnv(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fillRR(-300, -180, 600, 360, 10, '#f2ecdc'); poly([[-300, -180], [0, 30], [300, -180]], '#e2dac4'); fillRR(140, -150, 120, 90, 6, '#c8202c'); tText('AMTLICH', -110, 100, 40, { color: '#2a2a2a', shadow: false }); ctx.restore(); }
function officialLetter(x, y, s, o = {}) {   // letter from the prosecutor (generic shield emblem)
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.03); ctx.scale(s, s);
  fillRR(-330 + 12, -450 + 16, 660, 900, 6, 'rgba(0,0,0,0.3)'); fillRR(-330, -450, 660, 900, 6, '#fdfcf8');
  ctx.beginPath(); ctx.moveTo(-240, -400); ctx.lineTo(-180, -400); ctx.lineTo(-180, -350); ctx.quadraticCurveTo(-210, -320, -210, -320); ctx.quadraticCurveTo(-240, -340, -240, -350); ctx.closePath(); ctx.fillStyle = '#2a2a2a'; ctx.fill(); circ(-210, -370, 10, '#ffd23f');
  tText(o.from ?? 'STAATSANWALTSCHAFT', 60, -376, 38, { color: '#1b1530', shadow: false, maxW: 440 });
  line(-290, -320, 290, -320, 3, '#1b1530');
  tText(o.subj ?? 'Ermittlungsverfahren', -290, -260, 30, { align: 'left', color: '#333', shadow: false });
  tText(o.subj2 ?? 'wegen Sachbeschädigung (§ 303 StGB)', -290, -220, 24, { align: 'left', color: '#555', shadow: false, weight: 700, maxW: 580 });
  for (let i = 0; i < 9; i++) line(-290, -150 + i * 40, 200 + ((i * 47) % 90), -150 + i * 40, 8, '#e4e4ea');
  ctx.restore();
}
function magnifier(x, y, s, fn) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(130, 130, 300, 300, 46, '#3a2a1a'); line(130, 130, 300, 300, 18, '#6a4a2a');
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 180, 0, TAU); ctx.clip(); fn && fn(); ctx.fillStyle = 'rgba(190,230,255,0.12)'; ctx.fillRect(-200, -200, 400, 400); ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, 180, 0, TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#2a2a33'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#8a8f9c'; ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(0, 0, 140, Math.PI * 1.1, Math.PI * 1.45); ctx.lineWidth = 16; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore();
  ctx.restore();
}
// ---------------------------------------------------------------- insurance
function shield(x, y, s, crack = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const path = () => { ctx.beginPath(); ctx.moveTo(0, -300); ctx.quadraticCurveTo(160, -240, 250, -250); ctx.quadraticCurveTo(260, 100, 0, 300); ctx.quadraticCurveTo(-260, 100, -250, -250); ctx.quadraticCurveTo(-160, -240, 0, -300); ctx.closePath(); };
  ctx.save(); ctx.translate(14, 20); path(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill(); ctx.restore();
  path(); ctx.fillStyle = lin(-250, -300, 250, 300, [[0, '#7fc4ff'], [0.5, '#2f6df6'], [1, '#14307a']]); ctx.fill(); ctx.lineWidth = 18; ctx.strokeStyle = '#e9eef8'; ctx.stroke();
  tText('✓', 0, -40, 220, { color: '#ffffff', shadow: false }); tText(o.label ?? 'HAFTPFLICHT', 0, 150, 48, { color: '#fff', shadow: false, maxW: 420 });
  if (crack > 0) { ctx.save(); path(); ctx.clip(); const P = [[0, -300], [-30, -150], [40, -60], [-20, 40], [30, 140], [0, 300]]; ctx.beginPath(); P.forEach(([px, py], i) => { if (i / (P.length - 1) <= crack) i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
    ctx.lineWidth = 16; ctx.strokeStyle = '#0a0f22'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#bfe0ff'; ctx.stroke();
    if (crack >= 1) { ctx.fillStyle = 'rgba(255,40,60,0.35)'; ctx.fillRect(-300, -320, 600, 640); } ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- shop aisle
function collegeBlock(x, y, s, col = '#2f6df6', o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s); shadowEll(0, 260, 240, 26, 0.3);
  fillRR(-210, -280, 420, 560, 10, '#fbfaf4'); for (let i = 0; i < 4; i++) line(-208, 270 - i * 6, 208, 270 - i * 6, 2, '#d9d4c6');
  ctx.fillStyle = lin(-210, -280, 210, 280, [[0, shade(col, 0.2)], [1, shade(col, -0.25)]]); fillRR(-210, -280, 420, 520, 10, ctx.fillStyle);
  for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(-180 + i * 28, -290, 10, 20, 0, 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = '#c9cdd6'; ctx.stroke(); }
  fillRR(-150, -160, 300, 170, 12, '#ffffff'); tText('COLLEGE', 0, -118, 44, { color: shade(col, -0.3), shadow: false }); tText('BLOCK', 0, -66, 44, { color: shade(col, -0.3), shadow: false }); tText(o.n ?? '100 BLATT', 0, -18, 28, { color: '#555', shadow: false });
  tText('A4 · liniert', 0, 120, 30, { color: '#fff', shadow: false, weight: 700 });
  ctx.restore();
}
function setShop(o = {}) {
  RIM.c = '#eaf4ff'; RIM.a = 0.4;
  withBlur(o.blur ?? 6, () => {
    ctx.fillStyle = lin(0, -400, 0, 1600, [[0, '#f4f6f8'], [1, '#dfe3e8']]); ctx.fillRect(-700, -400, 2500, 2900);
    for (let i = 0; i < 3; i++) { fillRR(-400 + i * 700, -60, 600, 40, 10, '#ffffff'); glow(-100 + i * 700, -40, 400, '#ffffff', 0.6); }
    for (let r = 0; r < 4; r++) { const y = 260 + r * 340; fillRR(-700, y + 240, 2500, 40, 4, '#c9ced9'); fillRR(-700, y + 280, 2500, 50, 0, '#ffd23f');
      for (let i = 0; i < 12; i++) { const c = ['#2f6df6', '#e24b4b', '#41b86a', '#ff9f1c', '#8a5ac9', '#1fb5c9'][(i + r) % 6]; fillRR(-640 + i * 200, y + 20, 170, 220, 6, c); fillRR(-610 + i * 200, y + 60, 110, 60, 6, '#ffffff'); }
      for (let i = 0; i < 6; i++) { fillRR(-600 + i * 400, y + 284, 150, 42, 4, '#ffffff'); tText('1,00 €', -525 + i * 400, y + 306, 28, { color: '#c8202c', shadow: false }); } }
    ctx.fillStyle = '#d9dde4'; ctx.fillRect(-700, 1640, 2500, 900); for (let i = -10; i < 30; i++) line(i * 140, 1640, i * 140 - 300, 2500, 3, 'rgba(0,0,0,0.08)');
  });
}
// ---------------------------------------------------------------- court
function setCourt(o = {}) {
  RIM.c = '#ffe0b0'; RIM.a = 0.5;
  withBlur(o.blur ?? 0, () => {
    ctx.fillStyle = lin(0, -400, 0, 1400, [[0, '#ffb98a'], [0.5, '#ffd9a8'], [1, '#bfe0ff']]); ctx.fillRect(-700, -400, 2500, 2900);
    circ(880, 300, 110, '#fff3cf'); glow(880, 300, 500, '#ffe0a0', 0.6);
    poly([[40, 520], [540, 260], [1040, 520]], '#e9e0cc'); poly([[100, 500], [540, 300], [980, 500]], '#d9cdb2'); tText('§', 540, 420, 90, { color: '#8a7a5a', shadow: false });
    fillRR(40, 520, 1000, 70, 6, '#e9e0cc'); tText('AMTSGERICHT', 540, 556, 52, { color: '#6a5a3a', shadow: false, letter: 8 });
    for (let i = 0; i < 6; i++) { const cx = 130 + i * 164; ctx.fillStyle = lin(cx - 40, 0, cx + 40, 0, [[0, '#c9bea6'], [0.4, '#f4eee0'], [1, '#b0a48a']]); ctx.fillRect(cx - 40, 590, 80, 760); for (let k = 0; k < 4; k++) line(cx - 30 + k * 20, 600, cx - 30 + k * 20, 1340, 2, 'rgba(0,0,0,0.08)'); fillRR(cx - 54, 580, 108, 28, 4, '#e9e0cc'); fillRR(cx - 54, 1330, 108, 28, 4, '#e9e0cc'); }
    ctx.fillStyle = '#5a4a3a'; ctx.fillRect(160, 760, 760, 590); fillRR(440, 900, 200, 450, 100, '#3a2a1a');
    for (let i = 0; i < 5; i++) fillRR(-40 - i * 40, 1360 + i * 50, 1160 + i * 80, 50, 4, i % 2 ? '#d9cdb2' : '#e9e0cc');
    ctx.fillStyle = '#7a8a5a'; ctx.fillRect(-700, 1610, 2500, 900);
  });
}
// ---------------------------------------------------------------- the file HUD (top): stage dots + damage
const STAGES = ['§ 303', 'ANTRAG', 'STA', '§ 823', 'VERS.', 'MAHN'];
function akteHud(stage, dmg = '?', o = {}) {
  const x = 540, y = 236, k = o.t0 != null ? sprK(o.t0, 300, 16) : 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  fillRR(-420 + 6, -58 + 8, 840, 116, 26, 'rgba(0,0,0,0.35)'); fillRR(-420, -58, 840, 116, 26, 'rgba(14,18,34,0.92)');
  fillRR(-420, -58, 170, 116, 26, '#e8b33a'); fillRR(-280, -58, 30, 116, 0, '#e8b33a'); tText('AKTE', -335, -14, 30, { color: '#2a1a00', shadow: false, letter: 3 }); tText('KULI', -335, 20, 30, { color: '#2a1a00', shadow: false, letter: 3 });
  for (let i = 0; i < STAGES.length; i++) { const sx = -205 + i * 64, on = i < stage, cur = i === stage - 1;
    circ(sx, -10, cur ? 17 + 3 * Math.sin(TT * 8) : 14, on ? (cur ? '#ff4f6d' : '#41f08a') : '#3a3f58'); tText(STAGES[i], sx, 30, 14, { color: on ? '#ffffff' : '#7a809c', shadow: false, weight: 800 }); }
  line(178, -40, 178, 40, 3, '#3a3f58');
  tText('SCHADEN', 300, -22, 20, { color: '#9aa3c2', shadow: false, letter: 3 }); tText(dmg, 300, 16, 40, { color: '#41f08a', shadow: false, maxW: 220 });
  ctx.restore();
}
