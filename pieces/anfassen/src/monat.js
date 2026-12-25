// =====================================================================
//  monat.js — sets and props for "3 Millionen sofort oder 1 Euro pro Sekunde" (all new for this piece).
//  Sets: setLounge (the offer: private-bank lounge over the Frankfurt skyline at night), setPorsche (Porsche Zentrum
//  showroom, daylight), setAdlon (presidential suite, Brandenburger Tor through the window), setJonasNight (Jonas'
//  room at night), setBath (brushing teeth), setBerlinNight (street in front of the Gate, the 911 parked).
//  Props: car911 (side view, our style, no logos), watchUI (the smartwatch screen), euroCoinBig, cashPallet,
//  octCal (October calendar), dstClock (3:00 -> 2:00), kontoCard (account totals), priceFlag.
// =====================================================================
const FY = FLOOR + 170;   // feet line (s = 1 -> head centre ≈ FY - 645)
function marbleFloor(y0, y1, c0, c1, seed = 'mf') {
  ctx.fillStyle = lin(0, y0, 0, y1, [[0, c0], [1, c1]]); ctx.fillRect(-700, y0, 2500, y1 - y0);
  const R = RNG(seed); ctx.save(); ctx.globalAlpha = 0.18;
  for (let i = 0; i < 26; i++) { ctx.beginPath(); let x = -600 + R.f() * 2300, y = y0 + R.f() * (y1 - y0); ctx.moveTo(x, y); for (let k = 0; k < 5; k++) { x += 60 + R.f() * 120; y += (R.f() - 0.5) * 40; ctx.lineTo(x, y); } ctx.lineWidth = 1.5 + R.f() * 2; ctx.strokeStyle = '#ffffff'; ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.12; for (let i = -8; i < 20; i++) line(i * 160, y0, i * 160 + (i - 3) * 60, y1, 2, '#000'); ctx.restore();
}
function reflection(fn, y, a = 0.22) { ctx.save(); ctx.translate(0, 2 * y); ctx.scale(1, -1); ctx.globalAlpha *= a; fn(); ctx.restore(); }
function skyline(y, seed, night = 1, o = {}) {   // a city skyline band with lit windows
  const R = RNG(seed); let x = -700;
  while (x < 1800) {
    const w = 60 + R.f() * 120, h = (o.h ?? 420) * (0.35 + R.f() * 0.65), c = night ? `rgb(${18 + R.i(0, 10)},${22 + R.i(0, 12)},${48 + R.i(0, 20)})` : `rgb(${150 + R.i(0, 30)},${170 + R.i(0, 30)},${200 + R.i(0, 20)})`;
    fillRR(x, y - h, w, h + 400, 2, c);
    if (R.f() < 0.25) { line(x + w / 2, y - h, x + w / 2, y - h - 50, 4, c); if (night) circ(x + w / 2, y - h - 52, 5, '#ff4040'); }
    if (night) for (let yy = y - h + 14; yy < y + 60; yy += 18) for (let xx = x + 8; xx < x + w - 10; xx += 14) if (R.f() < 0.42) { ctx.fillStyle = R.f() < 0.85 ? 'rgba(255,214,140,0.9)' : 'rgba(150,220,255,0.9)'; ctx.fillRect(xx, yy, 7, 9); }
    x += w + 6;
  }
}
// ---------------------------------------------------------------- the offer: private-bank lounge at night
function setLounge(o = {}) {
  RIM.c = '#8fc8ff'; RIM.a = 0.5;
  ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#060a1c'], [0.55, '#17204a'], [1, '#3a2c5c']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  for (let i = 0; i < 70; i++) { const R = RNG('st', i); circ(-600 + R.f() * 2200, -300 + R.f() * 700, 1 + R.f() * 2, `rgba(255,255,255,${0.3 + R.f() * 0.6})`); }
  skyline(FLOOR - 120, 'ffm2', 1, { h: 700 }); skyline(FLOOR - 40, 'ffm', 1, { h: 520 });
  // the tall tower (Frankfurt feel, no real building copied)
  fillRR(820, 180, 150, 1400, 4, '#141a3a'); poly([[820, 180], [895, 70], [970, 180]], '#1b2350'); line(895, 70, 895, -10, 5, '#1b2350'); circ(895, -12, 7, '#ff4040');
  for (let y = 210; y < FLOOR; y += 22) for (let x = 832; x < 960; x += 16) if (RNG('tw', x * 7 + y).f() < 0.55) { ctx.fillStyle = 'rgba(255,220,150,0.85)'; ctx.fillRect(x, y, 8, 10); }
  // window mullions + reflections
  ctx.save(); ctx.globalAlpha = 0.9; for (let x = -620; x < 1800; x += 360) { fillRR(x, -400, 26, FLOOR + 400, 0, '#0b0d18'); fillRR(x + 26, -400, 6, FLOOR + 400, 0, 'rgba(160,200,255,0.25)'); } ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.08; poly([[-500, -400], [-200, -400], [400, FLOOR], [100, FLOOR]], '#ffffff'); poly([[600, -400], [700, -400], [1300, FLOOR], [1200, FLOOR]], '#ffffff'); ctx.restore();
  fillRR(-700, FLOOR - 40, 2500, 40, 0, '#0b0d18');
  marbleFloor(FLOOR, FLOOR + 900, '#2a2440', '#120f20', 'lmf');
  reflection(() => skyline(FLOOR - 40, 'ffm', 1, { h: 520 }), FLOOR, 0.12);
  // warm ceiling downlights + light pools
  for (const x of [-200, 300, 780, 1260]) { glow(x, FLOOR + 140, 260, '#ffc77a', 0.22); }
  // lounge furniture behind: a leather armchair, a side table with a whisky glass, a tall plant
  ctx.save(); ctx.translate(-260, FLOOR + 40); fillRR(-110, -160, 220, 170, 50, '#5b2f1f'); fillRR(-130, -90, 260, 100, 40, '#6e3a26'); fillRR(-100, -60, 200, 40, 16, '#83452d'); line(-90, -150, 90, -150, 6, 'rgba(255,210,170,0.25)'); ctx.restore();
  ctx.save(); ctx.translate(1290, FLOOR + 20); fillRR(-14, -260, 28, 260, 8, '#1c1c24'); for (let i = 0; i < 9; i++) { ctx.save(); ctx.rotate(-1.2 + i * 0.3); ell(0, -300, 26, 90, i % 2 ? '#2f7a45' : '#3e9a58'); ctx.restore(); } fillRR(-50, -40, 100, 60, 10, '#d8d2c6'); ctx.restore();
  dust('lng', -300, 200, 1600, 1300, 30, 0.35);
  vignetteWorld();
}
// two glass pedestals: the cash pallet (left) and the 1-euro coin with a ticking counter (right)
function pedestal(x, y, s, fn) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shadowEll(0, 8, 200, 26, 0.5);
  ctx.fillStyle = lin(-140, 0, 140, 0, [[0, 'rgba(150,200,255,0.25)'], [0.5, 'rgba(255,255,255,0.12)'], [1, 'rgba(150,200,255,0.3)']]); ctx.fillRect(-140, -260, 280, 260);
  fillRR(-150, -280, 300, 26, 6, 'rgba(210,235,255,0.55)'); line(-140, -250, -140, 0, 3, 'rgba(255,255,255,0.5)'); line(140, -250, 140, 0, 3, 'rgba(255,255,255,0.3)');
  glow(0, -300, 220, '#9fd0ff', 0.25);
  ctx.translate(0, -280); fn && fn(); ctx.restore();
}
function cashPallet(x, y, s, k = 1) {   // a pallet of banded 100-euro stacks (3 Mio.)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-150, -20, 300, 24, 4, '#a8783f'); for (const xx of [-130, -10, 110]) fillRR(xx, -2, 24, 24, 2, '#7f5527');
  const rows = 5, cols = 4, h = Math.round(rows * k);
  for (let r = 0; r < h; r++) for (let c = 0; c < cols; c++) {
    const bx = -140 + c * 70 + (r % 2) * 4, by = -20 - (r + 1) * 34;
    fillRR(bx, by, 66, 34, 4, '#2e8a4a'); fillRR(bx + 2, by + 2, 62, 14, 3, '#63d17e'); fillRR(bx + 26, by, 14, 34, 2, '#f2e9d0');
    line(bx + 4, by + 22, bx + 62, by + 22, 2, 'rgba(0,0,0,0.15)');
  }
  ctx.save(); ctx.globalAlpha = 0.25; fillRR(60, -20 - h * 34, 80, h * 34, 0, '#000'); ctx.restore();
  ctx.restore();
}
function euroCoinBig(x, y, r, o = {}) {   // 1-euro coin: silver ring, gold centre, a big "1", spins on its axis
  const sp = o.spin ?? 0, sx = Math.max(0.12, Math.abs(Math.cos(sp)));
  ctx.save(); ctx.translate(x, y); ctx.scale(sx, 1);
  ctx.beginPath(); ctx.arc(0, 4, r, 0, TAU); ctx.fillStyle = '#6f6f78'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = rad(-r * 0.4, -r * 0.4, r * 0.1, r * 1.2, [[0, '#ffffff'], [0.4, '#d9dbe3'], [1, '#8d909c']]); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, TAU); ctx.fillStyle = rad(-r * 0.3, -r * 0.3, r * 0.05, r * 0.8, [[0, '#fff3b0'], [0.45, '#e6b93a'], [1, '#a8741a']]); ctx.fill();
  if (sx > 0.35) { tText('1', -r * 0.12, r * 0.02, r * 0.85, { color: '#8a5a10', shadow: false }); tText('€', r * 0.32, r * 0.25, r * 0.3, { color: '#8a5a10', shadow: false }); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; circ(Math.cos(a) * r * 0.84, Math.sin(a) * r * 0.84, r * 0.035, '#f6f6fa'); }
  ctx.restore();
}
// ---------------------------------------------------------------- the 911 (side view, our own drawing, no badges)
function car911(x, y, s, o = {}) {
  const c = o.col ?? '#c9ced8', cD = shade(c, -0.35), cL = shade(c, 0.45), spin = o.spin ?? 0, lights = o.lights ?? 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  shadowEll(0, 6, 430, 34, 0.55);
  // body: low nose, long sloping roof into the rear, wide rear haunch
  ctx.beginPath(); ctx.moveTo(-430, -40); ctx.quadraticCurveTo(-440, -92, -380, -104); ctx.lineTo(-210, -126);
  ctx.quadraticCurveTo(-120, -228, 10, -236); ctx.quadraticCurveTo(170, -232, 300, -150); ctx.quadraticCurveTo(410, -128, 430, -70); ctx.quadraticCurveTo(440, -30, 420, -14); ctx.lineTo(-420, -14); ctx.closePath();
  ctx.fillStyle = lin(0, -236, 0, -14, [[0, cL], [0.35, c], [0.75, c], [1, cD]]); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.moveTo(-400, -100); ctx.quadraticCurveTo(0, -150, 420, -100); ctx.lineTo(420, -92); ctx.quadraticCurveTo(0, -140, -400, -92); ctx.fill();   // shoulder highlight line
  ctx.fillStyle = lin(0, -70, 0, -14, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.3)']]); ctx.fillRect(-450, -70, 900, 60);
  ctx.globalAlpha = 0.25; ctx.fillStyle = lin(-430, 0, 430, 0, [[0, 'rgba(255,255,255,0)'], [0.3, 'rgba(255,255,255,0.8)'], [0.36, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); ctx.fillRect(-450, -240, 900, 230);
  ctx.restore();
  // windows
  ctx.beginPath(); ctx.moveTo(-170, -128); ctx.quadraticCurveTo(-100, -206, 10, -214); ctx.quadraticCurveTo(140, -210, 250, -150); ctx.lineTo(-170, -128); ctx.closePath();
  ctx.fillStyle = lin(0, -214, 0, -128, [[0, '#1d2a44'], [1, '#0b111f']]); ctx.fill();
  line(40, -212, 30, -130, 9, cD); ctx.save(); ctx.globalAlpha = 0.35; line(-120, -150, -40, -200, 10, '#cfe6ff'); line(80, -150, 150, -190, 6, '#cfe6ff'); ctx.restore();
  // door line, handle, side intake, rear spoiler lip
  line(-170, -126, -150, -22, 3, cD); line(40, -128, 60, -22, 3, cD); fillRR(-30, -110, 50, 8, 4, cD);
  ctx.beginPath(); ctx.moveTo(150, -98); ctx.lineTo(230, -102); ctx.lineTo(220, -84); ctx.lineTo(160, -82); ctx.closePath(); ctx.fillStyle = '#16161c'; ctx.fill();
  fillRR(330, -158, 100, 10, 4, cD);
  // lights: round headlamp at the front, light bar at the back
  ell(-392, -92, 26, 18, '#f4f6ff'); ell(-392, -92, 16, 11, lights ? '#ffffff' : '#cfd6e6'); if (lights) { glow(-420, -92, 220, '#fff6d8', 0.6); }
  fillRR(400, -110, 34, 14, 6, '#ff2e3b'); if (lights) glow(430, -104, 120, '#ff2e3b', 0.5);
  // wheels (5-spoke, brake caliper)
  for (const wx of [-270, 270]) {
    ctx.save(); ctx.translate(wx, -46);
    circ(0, 0, 76, '#121216'); circ(0, 0, 70, '#1b1b22'); circ(0, 0, 54, '#bfc4ce'); circ(0, 0, 48, '#2a2d36');
    fillRR(-34, -48, 22, 20, 5, o.caliper ?? '#ffd23f');
    ctx.rotate(spin); for (let i = 0; i < 5; i++) { ctx.rotate(TAU / 5); fillRR(-6, -48, 12, 44, 4, '#d9dde6'); }
    circ(0, 0, 11, '#8d929e'); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.arc(wx, -46, 86, Math.PI * 1.05, Math.PI * 1.95); ctx.lineWidth = 12; ctx.strokeStyle = cD; ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
function priceFlag(x, y, s, str, t0, o = {}) {
  if (TT < t0) return; const k = sprK(t0, 320, 13);
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot ?? -0.06) + Math.sin(TT * 3) * 0.015); ctx.scale(k * s, k * s);
  fillRR(-210, -66, 420, 132, 24, 'rgba(0,0,0,0.35)'); fillRR(-216, -74, 420, 132, 24, o.bg ?? '#ffffff');
  tText(str, -6, -8, o.size ?? 64, { color: o.fg ?? '#121216', shadow: false, maxW: 380 }); ctx.restore();
}
// ---------------------------------------------------------------- Porsche Zentrum showroom (daylight)
function setPorsche(o = {}) {
  RIM.c = '#ffffff'; RIM.a = 0.45;
  ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#dfe7f0'], [1, '#f6f8fb']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  // glass facade with a street and trees outside
  ctx.save(); ctx.fillStyle = lin(0, 0, 0, FLOOR, [[0, '#9fd0f2'], [1, '#d9eefa']]); ctx.fillRect(-700, 60, 2500, FLOOR - 160);
  for (let i = 0; i < 9; i++) { const x = -600 + i * 300; fillRR(x, 760, 20, 500, 4, '#6a5a44'); circ(x + 10, 720, 120, '#4f9a5a'); circ(x - 50, 770, 80, '#3f8a4d'); circ(x + 80, 770, 90, '#5aab66'); }
  fillRR(-700, 1260, 2500, 80, 0, '#8d96a3'); ctx.restore();
  for (let x = -640; x < 1800; x += 280) { fillRR(x, 40, 16, FLOOR - 100, 0, '#2a2d36'); }
  fillRR(-700, 0, 2500, 60, 0, '#262932'); fillRR(-700, FLOOR - 70, 2500, 70, 0, '#2a2d36');
  // ceiling spots
  for (let x = -500; x < 1700; x += 230) { fillRR(x - 20, 52, 40, 16, 6, '#111'); glow(x, 70, 90, '#ffffff', 0.5); }
  // sign band (generic, no brand logo)
  fillRR(140, 150, 800, 120, 14, '#111318'); tText('SPORTWAGEN ZENTRUM', 540, 210, 54, { color: '#e9e9ee', shadow: false, letter: 6, maxW: 740 });
  // display wall: three framed car silhouettes
  for (let i = 0; i < 3; i++) { const x = 160 + i * 380; fillRR(x - 150, 360, 300, 180, 10, '#ffffff'); ctx.save(); ctx.translate(x, 500); ctx.scale(0.3, 0.3); ctx.globalAlpha = 0.85; car911(0, 0, 1, { col: ['#e8262f', '#ffd23f', '#2f6df6'][i] }); ctx.restore(); }
  // glossy white floor with spot reflections
  ctx.fillStyle = lin(0, FLOOR, 0, FLOOR + 900, [[0, '#eef2f7'], [1, '#c9d2de']]); ctx.fillRect(-700, FLOOR, 2500, 900);
  ctx.save(); ctx.globalAlpha = 0.5; for (let x = -500; x < 1700; x += 230) ell(x, FLOOR + 220, 60, 12, '#ffffff'); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.15; for (let i = -8; i < 20; i++) line(i * 180, FLOOR, i * 180 + (i - 3) * 70, FLOOR + 900, 2, '#5a6a80'); ctx.restore();
  // a sales desk and a plant on the side
  ctx.save(); ctx.translate(1300, FLOOR + 60); fillRR(-160, -150, 320, 150, 10, '#1d2029'); fillRR(-170, -160, 340, 16, 6, '#3a3e4a'); ctx.restore();
  ctx.save(); ctx.translate(-260, FLOOR + 70); plant(0, 0, 1.2); ctx.restore();
  vignetteWorld();
}
// ---------------------------------------------------------------- the presidential suite (night, Brandenburger Tor through the window)
function gate(x, y, s, lit = 1) {   // the Brandenburg Gate, simplified: six columns, attic, quadriga silhouette
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const c = lit ? '#f2d9a0' : '#9aa0b4', cD = lit ? '#c9a060' : '#6a7088';
  if (lit) glow(0, -120, 420, '#ffcf80', 0.35);
  fillRR(-260, -40, 520, 40, 2, cD); fillRR(-250, -250, 500, 30, 2, c);
  for (let i = 0; i < 6; i++) { const cx = -215 + i * 86; fillRR(cx - 14, -220, 28, 180, 4, c); line(cx + 8, -220, cx + 8, -40, 5, cD); }
  fillRR(-230, -310, 460, 60, 2, c); for (let i = 0; i < 10; i++) fillRR(-220 + i * 46, -300, 30, 8, 1, cD);
  fillRR(-90, -345, 180, 38, 3, c);
  ctx.save(); ctx.fillStyle = '#3d5a4c'; ctx.beginPath(); ctx.moveTo(-60, -345); ctx.lineTo(-40, -400); ctx.lineTo(-10, -382); ctx.lineTo(0, -420); ctx.lineTo(14, -380); ctx.lineTo(50, -398); ctx.lineTo(64, -345); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();
}
function chandelier(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(0, -400, 0, -60, 4, '#c9a24a');
  glow(0, 0, 260, '#ffdca0', 0.5);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + r * 0.3, rx = Math.cos(a) * (110 - r * 40), ry = 10 + r * 40; line(0, -40 + r * 30, rx, ry, 3, '#c9a24a'); circ(rx, ry, 10, '#fff4d0'); line(rx, ry, rx, ry + 30, 2, 'rgba(255,255,255,0.7)'); circ(rx, ry + 32, 5, '#e8f4ff'); }
  ell(0, -20, 60, 22, '#c9a24a'); ctx.restore();
}
function setAdlon(o = {}) {
  RIM.c = '#ffd39a'; RIM.a = 0.55;
  ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#e9dcc4'], [1, '#d4c19e']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  // panelled walls with moulding
  for (let x = -640; x < 1800; x += 300) { ctx.save(); ctx.globalAlpha = 0.5; rrPath(x, 300, 240, 520, 8); ctx.lineWidth = 6; ctx.strokeStyle = '#bfa77a'; ctx.stroke(); rrPath(x, 900, 240, 520, 8); ctx.stroke(); ctx.restore(); }
  fillRR(-700, 220, 2500, 26, 0, '#c9b088');
  // tall window with the Gate at night
  const wx = o.wx ?? 540;
  fillRR(wx - 330, 290, 660, 960, 12, '#3b2a18');
  ctx.save(); rrPath(wx - 310, 310, 620, 920, 8); ctx.clip();
  ctx.fillStyle = lin(0, 310, 0, 1230, [[0, '#0a1030'], [0.7, '#2a2a5a'], [1, '#5a3a5a']]); ctx.fillRect(wx - 320, 300, 640, 940);
  for (let i = 0; i < 30; i++) { const R = RNG('ad', i); circ(wx - 300 + R.f() * 600, 330 + R.f() * 300, 1 + R.f() * 1.6, 'rgba(255,255,255,0.8)'); }
  skyline(1240, 'ber', 1, { h: 260 });
  gate(wx, 1180, 0.95, 1);
  if (o.fireworks) fireworks('adf', o.fireworks, 5);
  ctx.restore();
  for (const dx of [-310, 0, 300]) fillRR(wx + dx - 6, 300, 14, 940, 2, '#2a1d10'); fillRR(wx - 320, 760, 640, 12, 2, '#2a1d10');
  // heavy curtains
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(wx + sd * 380, 240); ctx.fillStyle = lin(-90, 0, 90, 0, [[0, '#6a1a24'], [0.5, '#9a2a34'], [1, '#5a141c']]); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(90, 0); ctx.quadraticCurveTo(60, 700, 110, 1200); ctx.lineTo(-110, 1200); ctx.quadraticCurveTo(-60, 700, -90, 0); ctx.fill(); for (let k = -2; k <= 2; k++) line(k * 30, 20, k * 40, 1180, 4, 'rgba(0,0,0,0.18)'); fillRR(-40, 600, 80, 26, 10, '#d9b04a'); ctx.restore(); }
  chandelier(540, 120, 1.0);
  // carpet + a gold side table with champagne
  ctx.fillStyle = lin(0, FLOOR, 0, FLOOR + 900, [[0, '#7a2a30'], [1, '#4a161c']]); ctx.fillRect(-700, FLOOR, 2500, 900);
  ctx.save(); ctx.globalAlpha = 0.2; for (let i = 0; i < 8; i++) { rrPath(-500 + i * 300, FLOOR + 60, 200, 120, 60); ctx.lineWidth = 4; ctx.strokeStyle = '#e9c46a'; ctx.stroke(); } ctx.restore();
  fillRR(-700, FLOOR - 30, 2500, 30, 0, '#bfa77a');
  ctx.save(); ctx.translate(1260, FLOOR + 40); fillRR(-90, -180, 180, 16, 6, '#d9b04a'); line(-70, -164, -80, 0, 8, '#b08a2a'); line(70, -164, 80, 0, 8, '#b08a2a'); champBottle(-20, -190, 0.7); champGlass(40, -190, 0.6); ctx.restore();
  vignetteWorld();
}
function suiteBed(x, y, s, o = {}) {   // a king bed seen from the foot end, with an optional sleeper (drawn by the caller)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-420, -560, 840, 360, 40, '#e8d6b0'); for (let i = 0; i < 6; i++) fillRR(-380 + i * 130, -520, 110, 280, 30, '#dcc79c');   // tufted headboard
  fillRR(-440, -230, 880, 230, 24, '#f4efe6'); fillRR(-440, -120, 880, 120, 24, '#d9cfbf');
  for (const sd of [-1, 1]) { fillRR(sd * 190 - 140, -300, 280, 110, 40, '#ffffff'); ell(sd * 190, -250, 120, 30, 'rgba(0,0,0,0.05)'); }
  ctx.restore();
}
// ---------------------------------------------------------------- Jonas' room at night
function setJonasNight(o = {}) {
  RIM.c = '#7fb8ff'; RIM.a = 0.6;
  ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#1b2140'], [1, '#2c2a52']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  // window with Berlin at night (TV tower)
  const wx = o.wx ?? 250;
  fillRR(wx - 230, 300, 460, 600, 14, '#0e1024'); ctx.save(); rrPath(wx - 210, 320, 420, 560, 8); ctx.clip();
  ctx.fillStyle = lin(0, 320, 0, 880, [[0, '#070a20'], [1, '#2a2350']]); ctx.fillRect(wx - 220, 310, 440, 580);
  skyline(880, 'jn', 1, { h: 220 }); line(wx + 60, 880, wx + 60, 440, 10, '#2a2f55'); circ(wx + 60, 560, 30, '#2f3560'); line(wx + 60, 440, wx + 60, 380, 4, '#2a2f55'); circ(wx + 60, 378, 5, '#ff4040');
  circ(wx - 120, 400, 26, '#f6f2dc'); ctx.restore(); line(wx, 320, wx, 880, 8, '#0e1024'); line(wx - 210, 600, wx + 210, 600, 8, '#0e1024');
  // LED strip under the ceiling + posters + shelf with figures
  ledStrip(-700, 120, 1800, 120, 260, 14);
  poster(620, 300, 220, 300, '#2b0a5a', '#ff2e88', 'LVL UP'); poster(900, 340, 180, 240, '#062a3a', '#2ee6d6', 'GG');
  fillRR(560, 760, 420, 16, 4, '#4a3a2a'); for (let i = 0; i < 6; i++) fillRR(580 + i * 34, 690, 26, 70, 4, ['#e63946', '#f1c40f', '#2a9d8f', '#457b9d', '#e76f51', '#8e44ad'][i]); circ(880, 735, 26, '#ffd23f'); fillRR(860, 740, 40, 20, 4, '#333');
  // bed with a blanket on the left, desk with a glowing monitor on the right
  ctx.fillStyle = lin(0, FLOOR, 0, FLOOR + 900, [[0, '#3a3050'], [1, '#1f1a30']]); ctx.fillRect(-700, FLOOR, 2500, 900);
  woodPlanks(FLOOR, FLOOR + 900, '#4a3a5a', '#3a2c48');
  ctx.save(); ctx.translate(-300, FLOOR + 30); fillRR(-260, -240, 520, 240, 30, '#2a2f5a'); fillRR(-260, -150, 520, 150, 30, '#3d5ad4'); fillRR(-240, -230, 160, 80, 30, '#f2f2f6'); ctx.restore();
  ctx.save(); ctx.translate(1250, FLOOR + 20); fillRR(-220, -300, 440, 22, 6, '#1d1d24'); line(-200, -280, -200, 0, 10, '#111'); line(200, -280, 200, 0, 10, '#111');
  fillRR(-130, -520, 260, 170, 10, '#0b0b10'); fillRR(-120, -510, 240, 150, 6, '#0b2a1c'); glow(0, -440, 260, '#3dff9a', 0.35); tText('+1 €/s', 0, -440, 40, { color: '#3dff9a', shadow: false }); fillRR(-10, -350, 20, 50, 4, '#222'); ctx.restore();
  glow(1250, FLOOR - 300, 420, '#3dff9a', 0.12);
  dust('jnd', -300, 200, 1600, 1300, 26, 0.3);
  vignetteWorld();
}
// ---------------------------------------------------------------- bathroom (brushing teeth)
function setBath(o = {}) {
  RIM.c = '#cfe8ff'; RIM.a = 0.45;
  ctx.fillStyle = '#dfe9ee'; ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  for (let y = -400; y < FLOOR; y += 90) for (let x = -700; x < 1800; x += 90) { fillRR(x + 3, y + 3, 84, 84, 6, ((x / 90 + y / 90) & 1) ? '#e9f1f5' : '#d6e3ea'); }
  // mirror with Jonas' reflection space + lamp bar
  fillRR(240, 260, 600, 640, 30, '#9fb3c2'); fillRR(256, 276, 568, 608, 22, '#cfe2ee'); ctx.save(); ctx.globalAlpha = 0.5; line(300, 860, 520, 320, 30, '#ffffff'); line(380, 860, 560, 420, 10, '#ffffff'); ctx.restore();
  fillRR(260, 220, 560, 26, 12, '#f6f6f6'); glow(540, 240, 360, '#ffffff', 0.4);
  ctx.fillStyle = lin(0, FLOOR, 0, FLOOR + 900, [[0, '#c4d2da'], [1, '#97a9b4']]); ctx.fillRect(-700, FLOOR, 2500, 900);
  vignetteWorld();
}
function sinkFG(x, y, s) {   // washbasin in the foreground, with a glass and a tube of toothpaste
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-420, -40, 840, 70, 20, '#f4f7f9'); fillRR(-420, 20, 840, 400, 10, '#7a5a3a'); ell(0, -10, 220, 34, '#d9e3e8'); fillRR(-14, -120, 28, 90, 10, '#c9ced8'); fillRR(-14, -120, 80, 22, 10, '#c9ced8');
  fillRR(260, -140, 70, 110, 14, 'rgba(200,230,255,0.6)'); line(275, -200, 285, -130, 8, '#3fa9ff'); line(300, -195, 300, -130, 8, '#ff4f6d');
  ctx.restore();
}
function toothbrush(side, tot) { ctx.save(); ctx.rotate(-0.6); fillRR(-6, -90, 12, 110, 6, '#3fa9ff'); fillRR(-8, -106, 16, 24, 4, '#ffffff'); ctx.restore(); }
// ---------------------------------------------------------------- Berlin at night, the street in front of the Gate
function setBerlinNight(o = {}) {
  RIM.c = '#ffcf80'; RIM.a = 0.55;
  ctx.fillStyle = lin(0, -400, 0, FLOOR, [[0, '#050818'], [0.6, '#1a1f48'], [1, '#3a2a50']]); ctx.fillRect(-700, -400, 2500, FLOOR + 400);
  for (let i = 0; i < 80; i++) { const R = RNG('bn', i); circ(-600 + R.f() * 2200, -300 + R.f() * 800, 1 + R.f() * 2, `rgba(255,255,255,${0.3 + R.f() * 0.6})`); }
  skyline(FLOOR - 200, 'bn2', 1, { h: 380 });
  gate(540, FLOOR - 60, 1.55, 1);
  if (o.fireworks != null) fireworks('bnf', o.fireworks, 6);
  ctx.fillStyle = lin(0, FLOOR - 60, 0, FLOOR + 900, [[0, '#2a2a38'], [1, '#121218']]); ctx.fillRect(-700, FLOOR - 60, 2500, 960);
  ctx.save(); ctx.globalAlpha = 0.35; for (let i = 0; i < 12; i++) ell(-600 + i * 220, FLOOR + 200 + (i % 3) * 120, 80, 10, '#ffcf80'); ctx.restore();   // wet street reflections
  for (const x of [-360, 1440]) { fillRR(x - 8, FLOOR - 640, 16, 640, 4, '#1a1a22'); fillRR(x - 50, FLOOR - 660, 100, 26, 10, '#1a1a22'); glow(x, FLOOR - 620, 260, '#ffcf80', 0.5); }
  vignetteWorld();
}
// ---------------------------------------------------------------- UI: smartwatch screen, account card, October calendar, DST clock
function watchUI(x, y, s, value, o = {}) {   // a generic smartwatch (no logo): rounded square face, crown, strap
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-120, -330, 240, 660, 60, '#1b1b22'); for (let i = -6; i <= 6; i++) if (Math.abs(i) > 3) line(-110, i * 46, 110, i * 46, 3, 'rgba(255,255,255,0.06)');
  fillRR(-190, -230, 380, 460, 96, '#2a2a33'); fillRR(-180, -220, 360, 440, 88, lin(0, -220, 0, 220, [[0, '#3a3a46'], [1, '#22222a']]));
  fillRR(190, -90, 26, 80, 12, '#3a3a46'); fillRR(192, 40, 14, 60, 6, '#3a3a46');
  fillRR(-160, -200, 320, 400, 74, '#000000');
  ctx.save(); rrPath(-160, -200, 320, 400, 74); ctx.clip();
  glow(0, 0, 260, o.col ?? '#2bff88', 0.22);
  tText(o.title ?? 'KONTO', 0, -130, 34, { color: '#9aa3b5', shadow: false, letter: 4 });
  tText(value, 0, -20, o.size ?? 64, { color: '#ffffff', shadow: false, maxW: 290 });
  tText(o.sub ?? '+1 € / Sekunde', 0, 70, 30, { color: o.col ?? '#2bff88', shadow: false, maxW: 290 });
  const k = (TT * 1) % 1; ctx.save(); ctx.globalAlpha = 1 - k; tText('+1 €', 60, 140 - k * 60, 34, { color: o.col ?? '#2bff88', shadow: false }); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.18; line(-130, -170, -40, -200, 14, '#ffffff'); ctx.restore();
  ctx.restore();
}
const fmtEur = (v) => Math.floor(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
function kontoCard(x, y, s, who, value, col, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? 0);
  fillRR(-300, -110, 600, 220, 30, 'rgba(0,0,0,0.4)'); fillRR(-306, -118, 600, 220, 30, '#121424'); fillRR(-306, -118, 600, 60, 30, col);
  tText(who, -6, -88, 36, { color: '#ffffff', shadow: false, letter: 3 });
  tText(value, -6, 20, o.size ?? 66, { color: o.vcol ?? '#ffffff', shadow: false, maxW: 540 });
  ctx.restore();
}
function octCal(x, y, s, upTo = 0, o = {}) {   // October: 31 squares, crossed up to `upTo`, a highlight day
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-330, -400, 660, 800, 26, 'rgba(0,0,0,0.35)'); fillRR(-336, -408, 660, 800, 26, '#fbf8f2'); fillRR(-336, -408, 660, 150, 26, '#e8762f'); fillRR(-336, -300, 660, 42, 0, '#e8762f');
  for (const sx of [-200, 200]) { fillRR(sx - 16, -440, 32, 70, 12, '#4a4a55'); }
  tText('OKTOBER', -6, -330, 76, { color: '#ffffff', shadow: false, letter: 6 });
  const start = 3;   // 1 October 2026 is a Thursday (Mon = 0)
  for (let d = 1; d <= 31; d++) {
    const i = d - 1 + start, cx = -270 + (i % 7) * 88, cy = -200 + Math.floor(i / 7) * 112;
    const hi = o.hi === d;
    if (hi) { fillRR(cx - 40, cy - 46, 80, 92, 14, '#ffd23f'); }
    tText(String(d), cx, cy, 44, { color: hi ? '#121216' : (i % 7 === 6 ? '#e8262f' : '#2a2a35'), shadow: false });
    if (d <= upTo) { ctx.save(); ctx.globalAlpha = 0.85; line(cx - 30, cy - 30, cx + 30, cy + 30, 8, '#e8262f'); line(cx + 30, cy - 30, cx - 30, cy + 30, 8, '#e8262f'); ctx.restore(); }
  }
  ctx.restore();
}
function dstClock(x, y, r, h, m, o = {}) {   // a big wall clock; hands at h:m
  ctx.save(); ctx.translate(x, y);
  shadowEll(10, r + 40, r * 0.9, 24, 0.3);
  circ(8, 12, r + 24, 'rgba(0,0,0,0.35)'); circ(0, 0, r + 24, '#2a2a33'); circ(0, 0, r + 10, '#c9a24a'); circ(0, 0, r, lin(0, -r, 0, r, [[0, '#ffffff'], [1, '#e6e8ee']]));
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, k = i % 5 ? 0.92 : 0.84; line(Math.cos(a) * r * k, Math.sin(a) * r * k, Math.cos(a) * r * 0.97, Math.sin(a) * r * 0.97, i % 5 ? 3 : 9, '#2a2a33'); }
  for (let i = 1; i <= 12; i++) { const a = i / 12 * TAU - Math.PI / 2; tText(String(i), Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7, r * 0.17, { color: '#2a2a33', shadow: false }); }
  const ha = ((h % 12) + m / 60) / 12 * TAU - Math.PI / 2, ma = m / 60 * TAU - Math.PI / 2;
  line(0, 0, Math.cos(ha) * r * 0.5, Math.sin(ha) * r * 0.5, 18, '#16161c'); line(0, 0, Math.cos(ma) * r * 0.78, Math.sin(ma) * r * 0.78, 11, '#16161c');
  const sa = (TT * TAU / 2) % TAU - Math.PI / 2; line(0, 0, Math.cos(sa) * r * 0.85, Math.sin(sa) * r * 0.85, 4, '#e8262f'); circ(0, 0, 14, '#e8262f');
  ctx.save(); ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(0, 0, r * 0.9, Math.PI * 1.1, Math.PI * 1.5); ctx.lineWidth = r * 0.12; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore();
  ctx.restore();
}
function digitalClock(x, y, s, txt, col = '#ff3b3b') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-260, -110, 520, 220, 40, '#0b0b10'); fillRR(-244, -94, 488, 188, 30, '#14141c'); glow(0, 0, 300, col, 0.35);
  tText(txt, 0, 6, 130, { color: col, shadow: false, letter: 6 }); ctx.restore();
}
function moneyCounter(x, y, s, value, label, col = '#2bff88') {   // big counter in the world
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-360, -120, 720, 240, 34, 'rgba(6,10,20,0.88)'); ctx.save(); rrPath(-360, -120, 720, 240, 34); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
  tText(label, 0, -72, 34, { color: '#aab3c8', shadow: false, letter: 4 }); tText(value, 0, 20, 96, { color: '#ffffff', shadow: false, maxW: 660 }); ctx.restore();
}
function phoneShot(x, y, s, fn, rot = 0) {   // a phone held up, screen content from fn (screen 300x560 centred)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  fillRR(-176, -326, 352, 652, 52, '#0b0b10'); fillRR(-162, -312, 324, 624, 42, '#1b1b22');
  ctx.save(); rrPath(-150, -300, 300, 600, 36); ctx.clip(); fn(); ctx.restore();
  fillRR(-50, -296, 100, 22, 11, '#0b0b10'); ctx.restore();
}
