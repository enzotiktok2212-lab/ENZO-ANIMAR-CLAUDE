// =====================================================================
//  shots.js — 10 Millionen sofort vs 5 Cent pro Sekunde, 10 Jahre (DE). ~60 shots on the trimmed voice (76.9 s).
//  Classic structure: the two buttons in the studio, a bet (the loser gives his Lamborghini), ten years in jumps
//  (a calendar page "JAHR n" opens each one), the reckoning at the table, an even split screen with the question.
//  Kevin: 0,05 € x 315.360.000 s = 15.768.000 € (never said or shown). Jonas: "fast 12 Millionen".
//  Outfits: Kevin teal hoodie + black beanie; Jonas burgundy blazer + glasses (shades on the yacht).
// =====================================================================
Object.assign(LOOKS.kevin, { top: '#1f7a80', topD: '#135a5f', topL: '#43a7ac', pants: '#23283a', pantsD: '#171b28' });
Object.assign(LOOKS.jonas, { top: '#7a1f35', topD: '#561326', topL: '#a33a55', blazer: 1, pants: '#2b2f40', pantsD: '#1c1f2c' });
const JON = { glasses: true };
const kv = (x, y, s, T = {}) => char('kevin', x, y, s, T);
const jn = (x, y, s, T = {}) => char('jonas', x, y, s, { ...T, extras: { ...JON, ...(T.extras || {}) } });
function popText(str, x, y, t0, size, col, rot = 0, rise = 20) { if (TT < t0) return; const k = springEase(TT - t0, 300, 12); ctx.save(); ctx.translate(x, y - (TT - t0) * rise); ctx.rotate(rot); ctx.scale(k, k); tText(str, 0, 0, size, { color: col, stroke: '#140a22', strokeW: size * 0.2, maxW: 980 }); ctx.restore(); }
function info(str, t0, o = {}) { sticker(str, o.x ?? 540, o.y ?? 420, t0, { bg: o.bg ?? '#141026', fg: o.fg, size: o.size ?? 54, rot: o.rot ?? -0.03 }); }
function slamNum(str, t0, y = 420, size = 112, col = PAL.yellow) { if (TT < t0) return; const k = springEase(TT - t0, 300, 11), sc = k * (1 + 0.6 * Math.max(0, 1 - (TT - t0) / 0.12)); ctx.save(); ctx.translate(540, y); ctx.scale(sc, sc); tText(str, 0, 0, size, { color: col, stroke: '#2a1400', strokeW: size * 0.2, maxW: 1000 }); ctx.restore(); }
const CL = (t0, t1, x = 540, z = 1.7) => [[t0, x, 1000, z], [t1, x, 980, z + 0.14]];
const WD = (t0, t1, y = 1060, z0 = 1.0, z1 = 1.12) => [[t0, 540, y, z0], [t1, 540, y - 20, z1]];
const FLAT = (t0, t1, z0 = 1.0, z1 = 1.08) => [[t0, 540, 960, z0], [t1, 540, 950, z1]];
const cash = (seed, t0, n = 22, o = {}) => { if (TT > t0) billRain(seed, t0, n, { spread: 1.5, ...o }); };

// ---------------------------------------------------------------- the 5-cent coin (our own drawing: copper, a big 5)
function cent5(x, y, r, o = {}) {
  const sx = 1, a = 0.4 + 0.6 * Math.abs(o.sx ?? 1); ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(a, 1);
  circ(r * 0.06, r * 0.09, r * 1.02, 'rgba(0,0,0,0.3)'); circ(0, 0, r, '#7a3d16'); circ(0, 0, r * 0.93, '#c8743a'); circ(0, 0, r * 0.8, '#e0914f');
  ell(-r * 0.3, -r * 0.35, r * 0.35, r * 0.18, 'rgba(255,230,200,0.35)', -0.5);
  if (sx > 0) { tText('5', 0, -r * 0.08, r * 0.95, { color: '#7a3d16', shadow: false }); tText('CENT', 0, r * 0.5, r * 0.24, { color: '#7a3d16', shadow: false, letter: 2 }); }
  ctx.restore();
}
// ---------------------------------------------------------------- a big arcade button (close-ups)
function bigButton(x, y, s, col, press = 0, label = '') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadowEll(0, 40, 380, 60, 0.5);
  fillRR(-360, -40, 720, 120, 40, '#1d1830'); fillRR(-340, -60, 680, 80, 34, '#2b2440');
  const pz = press * 40; ell(0, -60, 280, 70, shade(col, -0.45)); ell(0, -80 + pz * 0.5, 250, 60, shade(col, -0.25));
  ctx.beginPath(); ctx.ellipse(0, -90 + pz, 240, 150 - pz * 2, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  ell(-80, -170 + pz, 70, 26, 'rgba(255,255,255,0.5)', -0.3);
  if (label) tText(label, 0, 40, 54, { color: '#fff', shadow: false, maxW: 600 });
  ctx.restore();
}
// ---------------------------------------------------------------- the two choice cards (studio)
function iconCard(x, y, top, big, sub, col, t0, icon) {
  if (TT < t0) return; const k = springEase(TT - t0, 260, 15), w = 450, h = 380;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  fillRR(-w / 2 + 8, -h / 2 + 12, w, h, 28, 'rgba(0,0,0,0.38)'); fillRR(-w / 2, -h / 2, w, h, 28, col); fillRR(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 22, shade(col, 0.12));
  tText(top, 0, -h / 2 + 36, 26, { color: 'rgba(255,255,255,0.92)', shadow: false, letter: 3, weight: 800 });
  fillRR(-w / 2 + 22, -h / 2 + 62, w - 44, 170, 18, 'rgba(10,8,30,0.4)');
  const ik = springEase(TT - t0 - 0.12, 280, 12), bob = Math.sin(TT * 3 + x) * 4;
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2 + 22, -h / 2 + 62, w - 44, 170, 18); ctx.clip(); ctx.translate(0, -h / 2 + 147 + bob); ctx.scale(ik, ik);
  if (icon === 'cash') { glow(0, 0, 200, '#a6f0b4', 0.3); briefcase(0, 60, 0.42, 1); } else { glow(0, 0, 200, '#ffd0a0', 0.3); cent5(-60, 0, 62, { sx: Math.cos(TT * 4) }); calendarPage(95, 10, 0.27, 'JAHRE', 10); }
  ctx.restore();
  tText(big, 0, h / 2 - 92, 46, { color: '#fff', maxW: w - 36 }); tText(sub, 0, h / 2 - 40, 26, { color: 'rgba(255,255,255,0.95)', shadow: false, weight: 800, maxW: w - 40 });
  ctx.restore();
}
const cards = (t0) => { tText('WAS NIMMST DU?', 540, 230, 66, { color: PAL.yellow, stroke: '#240b5e', strokeW: 14, maxW: 1000 });
  iconCard(285, 492, 'SOFORT', '10 MIO. €', 'AUF DIE HAND', PAL.green, t0, 'cash'); iconCard(795, 492, '10 JAHRE LANG', '5 CENT / SEK.', 'JEDE SEKUNDE', PAL.orange, t0 + 0.06, 'cent'); tText('VS', 540, 492, 50, { color: '#fff', stroke: PAL.red, strokeW: 26 }); };
const STUDIO = { ledL: '10 MIO', ledR: '5¢' };
// ---------------------------------------------------------------- the year HUD (top left) and Kevin's account (top right)
function yearHUD(n, o = {}) {
  const x = o.x ?? 170, y = o.y ?? 250, k = o.t0 != null ? springEase(TT - o.t0, 300, 14) : 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(k * 0.95, k * 0.95); ctx.rotate(-0.04);
  fillRR(-112, -78, 224, 170, 22, 'rgba(0,0,0,0.35)'); fillRR(-120, -90, 240, 170, 22, '#ffffff'); fillRR(-120, -90, 240, 52, 22, PAL.red); ctx.fillStyle = PAL.red; ctx.fillRect(-120, -60, 240, 22);
  for (let i = -2; i <= 2; i++) circ(i * 44, -90, 8, '#2b2b36');
  tText('JAHR', 0, -62, 30, { color: '#fff', shadow: false, letter: 4 }); tText(String(n), 0, 20, 92, { color: '#1b1530', shadow: false });
  ctx.restore();
}
function kevinMoney(v, o = {}) {
  const x = o.x ?? 790, y = o.y ?? 250, k = o.t0 != null ? springEase(TT - o.t0, 300, 14) : 1, val = typeof v === 'string' ? v : fmtEUR(v, o.cents);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  const w = Math.max(360, textW(val, 56, 900) + 80);
  fillRR(-w / 2 + 6, -70 + 10, w, 150, 24, 'rgba(0,0,0,0.35)'); fillRR(-w / 2, -70, w, 150, 24, '#0f2a1a'); fillRR(-w / 2, -70, w, 44, 20, '#1a4a2c');
  tText('KONTO · KEVIN', 0, -48, 22, { color: '#a6f0c0', shadow: false, letter: 3 });
  tText(val, 0, 28, 56, { color: '#41f08a', stroke: '#06180c', strokeW: 10, maxW: w - 30 }); ctx.restore();
}
const ramp = (t0, t1, v0, v1) => lerp(v0, v1, EZ.o3(clamp((TT - t0) / (t1 - t0))));
// ---------------------------------------------------------------- the crypto ride: a roller-coaster track with a cart
const RIDE = [[0, 0.3], [0.08, 0.36], [0.16, 0.74], [0.24, 0.66], [0.32, 0.72], [0.4, 0.12], [0.52, 0.18], [0.62, 0.15], [0.76, 0.42], [0.88, 0.5], [1, 0.58]];
function rideY(u) { for (let i = 1; i < RIDE.length; i++) if (u <= RIDE[i][0]) { const a = RIDE[i - 1], b = RIDE[i], k = (u - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * EZ.io(k); } return RIDE[RIDE.length - 1][1]; }
function coaster(prog, o = {}) {
  const x0 = 60, x1 = 1020, yTop = 560, yBot = 1300, P = (u) => [lerp(x0, x1, u), lerp(yBot, yTop, rideY(u))];
  // supports
  for (let u = 0.02; u < 1; u += 0.05) { const [x, y] = P(u); line(x, y + 20, x, yBot + 160, 10, 'rgba(255,255,255,0.18)'); line(x - 30, yBot + 160, x + 30, y + 60, 4, 'rgba(255,255,255,0.1)'); }
  // the track: green going up, red going down
  for (let u = 0; u < 1; u += 0.01) { const [a, b] = P(u), [c, d] = P(u + 0.01), down = d > b + 0.3; line(a, b, c, d, 26, '#14121c'); line(a, b - 6, c, d - 6, 12, down ? '#ff4545' : '#41f08a'); }
  if (o.labels) for (const [u, t] of o.labels) { const [x, y] = P(u); tText(t, x, y - 110, 40, { color: '#fff', stroke: '#140a22', strokeW: 10 }); }
  // the cart, with Jonas' head peeking out
  const [cx, cy] = P(prog), [nx, ny] = P(Math.min(1, prog + 0.01)), a = Math.atan2(ny - cy, nx - cx);
  ctx.save(); ctx.translate(cx, cy - 40); ctx.rotate(a);
  ctx.save(); ctx.translate(0, -70); ctx.scale(0.42, 0.42); head(LOOKS.jonas, 'jonas', blendKeys([[0, o.emo ?? 'grin']], EMOS), {}, { ...JON }); ctx.restore();
  fillRR(-90, -50, 180, 80, 18, PAL.yellow); fillRR(-90, -50, 180, 20, 10, '#fff1a8'); circ(-55, 34, 20, '#2b2440'); circ(55, 34, 20, '#2b2440'); tText('KRYPTO', 0, -8, 26, { color: '#3a2400', shadow: false, letter: 2 });
  ctx.restore();
  return [cx, cy];
}
function cryptoCoin(x, y, r, o = {}) {   // a generic coin of our own (no real logo): a hexagon chip with a "K"
  const sx = 1; ctx.save(); ctx.translate(x, y); ctx.scale(0.4 + 0.6 * Math.abs(o.sx ?? 1), 1); glow(0, 0, r * 2.2, '#ffb84d', 0.35);
  circ(0, r * 0.08, r, '#a35a00'); circ(0, 0, r, '#ff9d1e'); circ(0, 0, r * 0.84, '#ffbe4d');
  const hx = []; for (let i = 0; i < 6; i++) hx.push([Math.cos(i / 6 * TAU + 0.52) * r * 0.62, Math.sin(i / 6 * TAU + 0.52) * r * 0.62]); poly(hx, '#ff9d1e');
  if (sx > 0) tText('K', 0, 4, r * 0.8, { color: '#fff8e0', shadow: false }); ctx.restore();
}
// ---------------------------------------------------------------- phone screens
function chatScreenK(msgs) {   // a messenger chat; msgs: [[t0, side 'L'|'R', text, kind]]
  ctx.fillStyle = '#ece5dd'; ctx.fillRect(-84, -176, 168, 352); fillRR(-84, -176, 168, 44, 0, '#1f7a80'); tText('JONAS', 0, -154, 15, { color: '#fff', shadow: false, letter: 2 });
  msgs.forEach(([t0, side, txt, kind], i) => { if (TT < t0) return; const k = springEase(TT - t0, 320, 14), y = -100 + i * 96; ctx.save(); ctx.translate(side === 'L' ? -20 : 20, y); ctx.scale(k, k);
    if (kind === 'photo') { fillRR(-62, -40, 124, 88, 10, '#ffffff'); ctx.save(); rrPath(-56, -34, 112, 70, 8); ctx.clip(); ctx.fillStyle = lin(0, -34, 0, 36, [[0, '#46b4ff'], [1, '#1d5fa8']]); ctx.fillRect(-56, -34, 112, 70); poly([[-40, 20], [40, 20], [30, 32], [-34, 32]], '#fff'); circ(18, -8, 10, LOOKS.jonas.skin); fillRR(8, -22, 20, 6, 3, '#111'); ctx.restore(); }
    else { const w = Math.min(150, textW(txt, 16, 800) + 24); fillRR(-w / 2, -22, w, 44, 12, side === 'L' ? '#ffffff' : '#d9fdd3'); tText(txt, 0, 1, 16, { color: '#1b1530', shadow: false, maxW: 140 }); }
    ctx.restore(); });
}
function cryptoApp(val, col, arrow) { ctx.fillStyle = '#0d0c18'; ctx.fillRect(-84, -176, 168, 352); tText('KRYPTO · JONAS', 0, -150, 13, { color: '#9f95c9', shadow: false, letter: 2 });
  tText(val, 0, -90, 30, { color: col, shadow: false }); tText(arrow, 0, -46, 26, { color: col, shadow: false });
  const pts = []; for (let i = 0; i <= 20; i++) pts.push([-70 + i * 7, 60 - Math.sin(i * 0.9 + 1) * 14 - (col === '#ff4545' ? -i * 4 : i * 4)]); ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke(); }
// ---------------------------------------------------------------- the even split screen (ending)
const YD = 900;
function splitEven(top, bottom) {
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -400, 1700, YD + 400); ctx.clip(); top(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-300, YD, 1700, 1500); ctx.clip(); bottom(); ctx.restore(); line(-300, YD, 1400, YD, 14, '#ffffff');
}
// a table top seen from above, used for the reckoning
function tableTop() { ctx.fillStyle = lin(0, 0, 0, 1920, [[0, '#5a3418'], [1, '#3a200e']]); ctx.fillRect(-600, -400, 2300, 2700); for (let i = 0; i < 14; i++) line(-600, i * 160 - 100, 1700, i * 160 - 60, 5, 'rgba(0,0,0,0.18)'); glow(540, 900, 700, '#ffd9a0', 0.25); }
// a big calendar page that flips in: opens each year
function yearCard(n, t0, bg = ['#3a1696', '#5a2bd6'], prev = '') { rays(bg[0], bg[1], { cy: 940, spin: 0.25 }); const k = springEase(TT - t0, 260, 12), fl = clamp((TT - t0) / 0.25);
  ctx.save(); ctx.translate(540, 980); ctx.scale(k * 1.5, k * 1.5); ctx.rotate(-0.04 * (1 - fl)); calendarPage(0, 0, 1, 'JAHR', n); ctx.restore();
  if (TT - t0 < 0.3) { ctx.save(); ctx.globalAlpha = 1 - (TT - t0) / 0.3; if (prev !== '') calendarPage(540, 980 - (TT - t0) * 1600, 1.5, 'JAHR', prev); ctx.restore(); } }

// =====================================================================  THE HOOK
// ---- 1 · "10 Millionen sofort?" — a mountain of cash slams in (hard punch on frame one); the hook is written big from frame one
S(0.0, { tr: 'cut', lift: 0, raise: 0, cam: [[0, 540, 960, 2.3], [0.22, 540, 960, 1.0], [1.6, 540, 950, 1.1]], shake: [[0.3, 18, 0.4]],
  draw() { rays('#0f5a2a', '#24a24c', { cy: 920, spin: 0.35 }); glow(540, 1000, 700, '#d9ffd0', 0.35); cashMountain(540, 1320, 1.25, clamp(TT / 0.4)); cash('h1', 0.3, 30, { burst: [540, 900] }); },
  ui() { tText('10 MILLIONEN SOFORT', 540, 300, 84, { color: '#fff', stroke: '#06331a', strokeW: 18, maxW: 1000 }); slamNum('10.000.000 €', 0.29, 440, 116); },
  sfx: [[0.02, 'impact'], [0.3, 'cashCannon'], [1.0, 'bling']] });
// ---- 2 · "Oder 5 Cent pro Sekunde," — one 5-cent coin drops under a spotlight and spins
S(1.6, { tr: 'whipL', lift: 0, raise: 0, cam: [[1.6, 540, 1000, 1.0], [3.2, 540, 990, 1.14]],
  draw() { setDark('#3a2a1a', '#0a0604', { cone: 1 }); const u = clamp((TT - 1.7) / 0.4), y = lerp(-200, 1040, EZ.i3(u)) - (u >= 1 ? Math.abs(Math.sin((TT - 2.1) * 9)) * 60 * Math.exp(-(TT - 2.1) * 3) : 0); ell(540, 1170, 300, 50, 'rgba(0,0,0,0.4)'); cent5(540, y, 180, { sx: Math.cos(TT * 7) }); },
  ui() { tText('ODER…', 540, 300, 70, { color: '#fff', stroke: '#2a1400', strokeW: 14 }); slamNum('5 CENT / SEKUNDE', 2.1, 440, 96, '#ffb070'); },
  sfx: [[1.7, 'whooshDown', 1.2], [2.1, 'coinBounce'], [2.66, 'tick'], [2.9, 'tick']] });
// ---- 3 · "zehn Jahre lang?" — calendar pages fly off, 1 … 10, the "10 JAHRE" lands
S(3.2, { tr: 'zoomIn', lift: 0, raise: 0, cam: FLAT(3.2, 4.15, 1.0, 1.1), punch: [[3.86, 0.07]],
  draw() { rays('#6a1d3a', '#c13a5c', { cy: 940, spin: 0.3 }); const n = Math.min(10, 1 + Math.floor((TT - 3.2) / 0.07)); for (let i = 1; i < n; i++) { const R = RNG('cp', i), u = TT - 3.2 - i * 0.07; if (u > 0 && u < 0.7) { ctx.save(); ctx.globalAlpha = 1 - u / 0.7; calendarPage(540 + R.n(500) * u * 2, 980 - u * 1200, 1.2, 'JAHR', i); ctx.restore(); } } calendarPage(540, 980, 1.4, 'JAHR', n); },
  ui() { slamNum('10 JAHRE LANG ⏳', 3.4, 420, 92, '#ffffff'); },
  sfx: [[3.25, 'clockSpin', 0.6], [3.86, 'stamp']] });
// ---- 4 · "Wer hat am Ende mehr?" — the studio: both behind their buttons, the two cards above
S(4.15, { tr: 'flash', lift: 0, raise: 0, cam: [[4.15, 540, 1120, 1.0], [5.2, 540, 1110, 1.04]],
  draw() { setStudio({ ...STUDIO, blur: 2 }); jn(300, FLOOR - 150, 0.7, { emo: [[0, 'grin']], look: [0.3, -0.3] }); kv(780, FLOOR - 150, 0.7, { emo: [[0, 'confused']], look: [-0.3, -0.3] }); studioPodiums(); },
  ui() { cards(4.2); info('WER HAT AM ENDE MEHR? 🤔', 4.5, { y: 740, size: 48, bg: PAL.red }); },
  sfx: [[4.2, 'sting'], [4.5, 'pop', 1]] });

// =====================================================================  THE CHOICE
// ---- 5 · "Jonas knallt sofort auf den Knopf." — Jonas slams the green button
S(5.2, { tr: 'whipR', cam: [[5.2, 300, 1000, 1.55], [6.82, 300, 990, 1.6]], punch: [[6.82, 0.1]], shake: [[6.85, 20, 0.4]],
  draw() { setStudio({ ...STUDIO, blur: 8 }); const p = TT > 6.82 ? 1 - clamp((TT - 6.95) / 0.3) : 0; jn(300, FLOOR - 120, 0.9, { pose: [[0, 'idle'], [6.4, 'raiseR', 0.2], [6.78, 'slamR', 0.06]], emo: [[0, 'grin'], [6.8, 'laugh']] }); podium(300, FLOOR + 140, 1.0, PAL.green, p, TT > 6.82 ? 1 : 0); impactLines(300, FLOOR - 270, 120, 420, 14, 6.84); },
  ui() { popText('KLATSCH! 💥', 540, 420, 6.84, 90, PAL.yellow, -0.06, 0); },
  sfx: [[6.84, 'slam'], [6.9, 'buzzerWin']] });
// ---- 6 · "10 Millionen!" — cash rains on Jonas, arms up
S(7.15, { tr: 'cut', cam: CL(7.15, 8.02, 540, 1.65),
  draw() { setStudio({ ...STUDIO, blur: 10 }); rimLight(540, 820, 420, '#41f08a', 0.3); jn(540, FLOOR + 170, 1.05, { pose: [[0, 'cheer']], emo: [[0, 'laugh']] }); cash('j6', 7.18, 26); },
  ui() { slamNum('10 MIO. € 💰', 7.37, 420, 104, '#41f08a'); },
  sfx: [[7.2, 'moneyRain', 1.0], [7.37, 'cashReg']] });
// ---- 7 · "Danke, tschüss!" — he grabs the case and waves goodbye
S(8.02, { tr: 'slide', cam: WD(8.02, 9.05, 1080, 1.15, 1.2),
  draw() { setStudio({ ...STUDIO, blur: 6 }); const u = clamp((TT - 8.5) / 0.6); jn(540 + u * 260, FLOOR + 60, 0.95, { pose: [[0, 'waveR']], emo: [[0, 'smug']], holdL: () => briefcase(0, 40, 0.3, 0), walk: TT > 8.5 ? 1 : 0 }); },
  ui() { popText('TSCHÜSS! 👋', 540, 420, 8.64, 86, '#ffffff', -0.05, 0); },
  sfx: [[8.1, 'cardIn'], [8.64, 'kiss'], [8.7, 'footsteps', 0.4]] });
// ---- 8 · "Für Kevin bleibt nur der andere Knopf:" — Kevin alone, the orange button left over
S(9.05, { tr: 'push', lift: 0, cam: [[9.05, 640, 1080, 1.05], [10.9, 720, 1060, 1.25]],
  draw() { setStudio({ ...STUDIO, blur: 3 }); kv(780, FLOOR - 120, 0.9, { pose: [[0, 'shrug']], emo: [[0, 'confused']], look: [-0.2, 0.4] }); podium(780, FLOOR + 140, 1.0, PAL.orange, 0, 0.5 + 0.5 * Math.sin(TT * 8)); podium(300, FLOOR + 140, 1.0, '#555066', 1, 0); },
  ui() { info('NUR NOCH DER HIER… 😬', 9.6, { y: 420, size: 52 }); },
  sfx: [[9.6, 'pop', 1], [10.2, 'tension', 0.6]] });
// ---- 9 · "5 Cent." — he presses; one tiny coin pops out
S(10.9, { tr: 'cut', lift: 0, raise: 0, cam: FLAT(10.9, 11.65, 1.0, 1.08),
  draw() { setDark('#4a2a10', '#0c0603'); const p = TT > 10.98 ? 1 - clamp((TT - 11.1) / 0.3) : 0; bigButton(540, 1250, 1.0, PAL.orange, p);
    if (TT > 11.0) { const u = TT - 11.0, y = 1100 - Math.min(1, u / 0.3) * 420 + Math.max(0, u - 0.3) * 60; cent5(540, y, 70, { sx: Math.cos(u * 14) }); } },
  ui() { popText('+ 0,05 €', 540, 420, 11.26, 96, '#ffb070', -0.04, 0); },
  sfx: [[10.98, 'click'], [11.05, 'coin', 1.2], [11.3, 'sadTrombone', 0.7]] });
// ---- 10 · "Jonas lacht sich kaputt." — Jonas doubled over with laughter
S(11.65, { tr: 'whipL', cam: CL(11.65, 13.1, 540, 1.7), shake: [[12.2, 6, 0.8]],
  draw() { setStudio({ ...STUDIO, blur: 10 }); rimLight(540, 860, 420, '#ff4fa3', 0.22); jn(540, FLOOR + 170, 1.05, { pose: [[0, 'laughBelly']], emo: [[0, 'laugh']], tilt: [[11.7, 0.08], [12.0, -0.08], [12.3, 0.07], [12.6, -0.06]] }); },
  ui() { popText('HAHAHA 🤣', 540, 420, 11.75, 100, PAL.yellow, -0.05, 0); },
  sfx: [[11.7, 'boing'], [12.3, 'popHi', 1.1]] });
// ---- 11 · "5 Cent? Dafür kriegst du nicht mal…" — Jonas points, a 5-cent coin next to his face
S(13.1, { tr: 'cut', cam: CL(13.1, 14.5, 540, 1.6),
  draw() { setStudio({ ...STUDIO, blur: 10 }); jn(500, FLOOR + 170, 1.05, { pose: [[0, 'pointR']], emo: [[0, 'smug']], look: [0.5, 0] }); cent5(860, 860, 60, { sx: Math.cos(TT * 3) }); },
  ui() { popText('5 CENT?! 😂', 540, 420, 13.2, 92, '#ffb070', -0.05, 0); },
  sfx: [[13.15, 'pop', 1.2], [13.6, 'coin', 1.4]] });
// ---- 12 · "…einen Kaugummi!" — a pack of gum, price tag 0,10 €, the coin is too small: a red X
S(14.5, { tr: 'zoomIn', lift: 0, raise: 0, cam: FLAT(14.5, 16.2, 1.0, 1.1), punch: [[15.44, 0.08]],
  draw() { setDark('#2a9db8', '#0a2a4a'); gum(540, 940, 2.6); fillRR(700, 1060, 260, 110, 20, '#ffffff'); tText('0,10 €', 830, 1115, 54, { color: '#e8262f', shadow: false }); cent5(360, 1180, 80, { sx: 1 });
    if (TT > 15.44) { const k = springEase(TT - 15.44, 300, 12); ctx.save(); ctx.translate(360, 1180); ctx.scale(k, k); line(-110, -110, 110, 110, 34, PAL.red); line(110, -110, -110, 110, 34, PAL.red); ctx.restore(); } },
  ui() { info('NICHT MAL EIN KAUGUMMI 🍬', 14.6, { y: 420, size: 50, bg: '#8a1f55' }); },
  sfx: [[14.6, 'bubble'], [15.44, 'errorBuzz']] });

// =====================================================================  THE BET
// ---- 13 · "Also wetten sie:" — face to face across the studio, a handshake
S(16.2, { tr: 'blinds', cam: WD(16.2, 17.1, 1120, 0.95, 1.0),
  draw() { setStudio({ ...STUDIO, blur: 5 }); jn(370, FLOOR + 60, 0.95, { pose: [[0, 'offerR']], emo: [[0, 'smug']], look: [0.4, 0] }); kv(710, FLOOR + 60, 0.95, { pose: [[0, 'offerR']], emo: [[0, 'serious']], flip: 1, look: [-0.4, 0] }); if (TT > 16.6) sparkle(540, 1020, 50, '#fff', TT * 5); },
  ui() { fact('DIE WETTE 🤝', 16.3, 540, 280, { size: 72, bg: PAL.blue }); },
  sfx: [[16.6, 'pat'], [16.65, 'ting']] });
// ---- 14 · "Wer nach zehn Jahren weniger hat," — the contract, the rule written by hand
S(17.1, { tr: 'cut', lift: 0, raise: 0, cam: FLAT(17.1, 18.78, 1.0, 1.1),
  draw() { tableTop(); ctx.save(); ctx.translate(540, 860); ctx.scale(0.85, 0.85); ctx.rotate(-0.03); fillRR(-330, -460, 660, 880, 14, '#fbf8ef'); fillRR(-330, -460, 660, 110, 14, '#1d48b8'); tText('DIE WETTE', 0, -404, 52, { color: '#fff', shadow: false, letter: 4 });
    const rows = [['NACH', 17.3], ['10 JAHREN', 17.5], ['WER WENIGER HAT…', 18.0]]; rows.forEach(([t, t0], i) => { const u = clamp((TT - t0) / 0.35); if (u <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(-300, -300 + i * 150, 600 * u, 120); ctx.clip(); tText(t, 0, -240 + i * 150, 62, { color: i === 1 ? PAL.red : '#1b1530', shadow: false, maxW: 600 }); ctx.restore(); });
    penObj(220 + Math.sin(TT * 14) * 40, 200, 1.0, -0.6); ctx.restore(); },
  sfx: [[17.2, 'pencil', 1.5], [18.5, 'flip']] });
// ---- 15 · "…gibt dem anderen seinen Lamborghini." — the car with a giant bow: the prize
S(18.78, { tr: 'spin', lift: 0, raise: 0, cam: FLAT(18.78, 20.45, 1.0, 1.1), shake: [[19.81, 12, 0.4]],
  draw() { setShowroom({ blur: 3 }); glow(540, 1150, 600, '#ffd23f', 0.3); supercar(540, 1300, 0.9, { col: '#ffb800' }); bigBow(540, 1100, 1.1); twinkles('t15', 150, 800, 800, 500, 12, { s: 26 }); },
  ui() { fact('LAMBORGHINI 🏎️', 19.81, 540, 420, { size: 80, bg: '#d9a520', edge: '#1b1530' }); info('DER VERLIERER GIBT IHN HER!', 18.9, { y: 560, size: 40 }); },
  sfx: [[18.9, 'pop', 1], [19.81, 'engine'], [19.9, 'bling']] });
// ---- 16 · "Jonas kauft sich noch am selben Tag einen." — Jonas in the showroom, spinning the keys
S(20.45, { tr: 'whipR', cam: WD(20.45, 22.6, 1080, 1.08, 1.2),
  draw() { setShowroom({ blur: 4 }); supercar(380, FLOOR + 40, 0.62, { col: '#ffb800' }); jn(720, FLOOR + 60, 0.9, { pose: [[0, 'spinKeys']], emo: [[0, 'smug']], look: [-0.4, 0] }); },
  ui() { info('NOCH AM SELBEN TAG 🔑', 20.6, { y: 420, size: 50 }); },
  sfx: [[20.6, 'pop', 1], [21.2, 'keys'], [21.99, 'carDoor']] });
// ---- 17 · "Für 300.000 Euro." — the price tag slams on the windscreen, stamp VERKAUFT
S(22.6, { tr: 'zoomIn', lift: 0, raise: 0, cam: FLAT(22.6, 24.25, 1.0, 1.1), punch: [[22.82, 0.09]],
  draw() { setShowroom({ blur: 8 }); supercar(540, 1350, 1.1, { col: '#ffb800' }); cash('p17', 23.0, 18); },
  ui() { slamNum('300.000 €', 22.82, 640, 130); stampMark('GEKAUFT', 23.5, 540, 1000, PAL.red, 100); info('BLEIBEN: 9,7 MIO. €', 23.85, { y: 420, size: 44, bg: PAL.green }); },
  sfx: [[22.82, 'cashReg'], [23.5, 'stamp']] });

// =====================================================================  KEVIN'S CENTS
// ---- 18 · "Und Kevin?" — Kevin on his gaming chair, staring at his banking app
S(24.25, { tr: 'glitch', cam: CL(24.25, 24.9, 540, 1.65),
  draw() { setGamerRoom({ blur: 9 }); rimLight(540, 860, 420, '#52b8ff', 0.25); kv(540, FLOOR + 170, 1.05, { pose: [[0, 'phoneR']], emo: [[0, 'serious']], look: [0.3, -0.3] }); },
  hud() { kevinMoney(ramp(24.3, 24.9, 0, 0.6), { cents: true, t0: 24.3 }); },
  sfx: [[24.3, 'notify']] });
// ---- 19 · "Hat nach einer Stunde" — a wall clock races round once
S(24.9, { tr: 'cut', lift: 0, raise: 0, cam: FLAT(24.9, 26.0, 1.0, 1.08),
  draw() { setGamerRoom({ blur: 12 }); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-600, -400, 2300, 2800); clockFace(540, 960, 330, 3 + clamp((TT - 24.95) / 1.0)); },
  ui() { info('1 STUNDE SPÄTER ⏰', 25.0, { y: 420, size: 54 }); },
  hud() { kevinMoney(ramp(24.95, 26.0, 0.6, 180), { cents: true }); },
  sfx: [[24.95, 'clockSpin', 1.0]] });
// ---- 20 · "180 Euro." — the number lands, a few bills flutter
S(26.0, { tr: 'flash', cam: CL(26.0, 27.4, 540, 1.6),
  draw() { setGamerRoom({ blur: 9 }); kv(540, FLOOR + 170, 1.05, { pose: [[0, 'holdR']], emo: [[0, 'happy']], holdR: () => phone(0, -40, 0.55, -0.1, () => { ctx.fillStyle = '#0f2a1a'; ctx.fillRect(-84, -176, 168, 352); tText('+180 €', 0, -20, 38, { color: '#41f08a', shadow: false }); }) }); cash('k20', 26.05, 8); },
  ui() { slamNum('180 €', 26.03, 420, 130, '#41f08a'); },
  hud() { kevinMoney(180, { cents: true }); },
  sfx: [[26.03, 'cashReg'], [26.4, 'pop', 1.2]] });
// ---- 21 · "Doch das Geld hört nicht auf." — coins pour from the ceiling into his room
S(27.4, { tr: 'whipU', lift: 0, cam: WD(27.4, 28.75, 1080, 1.0, 1.1),
  draw() { setGamerRoom({ blur: 3 }); kv(540, FLOOR + 40, 0.9, { pose: [[0, 'armsUp']], emo: [[0, 'shock']], look: [0, -0.5] }); for (let i = 0; i < 40; i++) { const R = RNG('c21', i), t = TT - 27.45 - R.f() * 1.2; if (t < 0) continue; cent5(R.f() * 1080, -100 + t * 1400 % 1800, 26, { sx: Math.cos(TT * 8 + i), rot: R.n(1) }); } },
  ui() { info('ES HÖRT NICHT AUF 😳', 27.5, { y: 420, size: 52, bg: PAL.orange }); },
  hud() { kevinMoney(ramp(27.4, 28.75, 180, 2900), { cents: true }); },
  sfx: [[27.45, 'coinPour'], [28.0, 'coin', 1.3]] });
// ---- 22 · "Auch nachts." — Kevin asleep, the moon in the window, coins still tinkling into a jar
S(28.75, { tr: 'iris', lift: 0, raise: 0, cam: FLAT(28.75, 29.5, 1.0, 1.06),
  draw() { setBedroom({ blur: 2 }); sleepingKevin(540, 1250, 1.0); coinJar(860, 1050, 0.7, 0.4 + 0.1 * Math.sin(TT)); for (let i = 0; i < 6; i++) { const u = ((TT * 1.6 + i / 6) % 1); cent5(860, 700 + u * 300, 20, { sx: Math.cos(TT * 9 + i) }); } },
  ui() { popText('AUCH NACHTS 🌙', 540, 420, 28.8, 80, '#c9d4ff', -0.04, 0); },
  hud() { kevinMoney(ramp(28.75, 29.5, 2900, 3600), { cents: true }); },
  sfx: [[28.8, 'snore'], [29.1, 'coin', 1.5]] });
// ---- 23 · "Nach einem Tag:" — the clock flips, sunrise, day 1 done
S(29.5, { tr: 'cut', lift: 0, raise: 0, cam: FLAT(29.5, 30.38, 1.0, 1.08),
  draw() { rays('#ff9a3c', '#ffd27a', { cy: 1300, spin: 0.15 }); circ(540, 1300, 260, '#fff1b0'); glow(540, 1300, 600, '#fff1b0', 0.5); calendarPage(540, 900, 1.2, 'TAG', 1); },
  ui() { info('NACH 1 TAG…', 29.6, { y: 420, size: 60, bg: PAL.orange }); },
  sfx: [[29.55, 'birds'], [29.6, 'pop', 1]] });
// ---- 24 · "4.320 Euro." — the day's total slams, a stack of cash
S(30.38, { tr: 'zoomIn', lift: 0, raise: 0, cam: FLAT(30.38, 32.5, 1.0, 1.12), punch: [[30.45, 0.1]],
  draw() { rays('#0f5a2a', '#24a24c', { cy: 960, spin: 0.3 }); cashMountain(540, 1350, 0.75, clamp((TT - 30.4) / 0.6)); cash('p24', 30.5, 16); },
  ui() { slamNum('4.320 €', 30.45, 520, 150, '#41f08a'); info('PRO TAG!', 31.2, { y: 700, size: 56, bg: PAL.red }); },
  hud() { kevinMoney(ramp(30.4, 31.2, 3600, 4320), { cents: true }); },
  sfx: [[30.45, 'cashCannon'], [31.2, 'pop', 1]] });
// ---- 25 · "Kevin kauft GTA 6," — Kevin behind a tower of game boxes (our own drawn case)
S(32.5, { tr: 'slash', cam: WD(32.5, 34.05, 1080, 1.08, 1.18),
  draw() { setGamerRoom({ blur: 4 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) gtaCase(300 + c * 120 + (r % 2) * 40, 1400 - r * 150, 0.42, (c - 1) * 0.05); kv(760, FLOOR + 60, 0.9, { pose: [[0, 'cheer']], emo: [[0, 'grin']] }); },
  ui() { fact('GTA 6 🎮', 32.6, 540, 420, { size: 90, bg: '#ff4fa3' }); },
  hud() { yearHUD(1, { t0: 32.55 }); },
  sfx: [[32.6, 'pop', 1], [33.2, 'paperPile'], [33.8, 'pop', 1.3]] });
// ---- 26 · "…für die ganze Straße." — the whole street cheers, every neighbour holds a copy
S(34.05, { tr: 'whipL', lift: 0, cam: WD(34.05, 35.35, 1100, 1.0, 1.08),
  draw() { setStreet({ blur: 2 }); for (const [id, x, d] of [['dani', 150, 0], ['leo', 360, 0.1], ['lucia', 720, 0.2], ['mia', 930, 0.15]]) char(id, x, FLOOR + 30, 0.6, { pose: [[0, 'cheer']], emo: [[0, 'laugh']], jump: [[0, 0], [34.2 + d, 80, 0.15], [34.5 + d, 0, 0.15]], holdR: () => gtaCase(0, -30, 0.22) }); kv(540, FLOOR + 80, 0.75, { pose: [[0, 'armsUp']], emo: [[0, 'laugh']] }); confetti('c26', 34.15, 50); },
  ui() { info('FÜR DIE GANZE STRASSE 🏘️', 34.2, { y: 420, size: 50, bg: PAL.blue }); },
  hud() { yearHUD(1); },
  sfx: [[34.15, 'applause', 1.2], [34.5, 'popHi', 1]] });

// =====================================================================  JONAS GAMBLES
// ---- 27 · "Währenddessen steckt Jonas…" — Jonas in his penthouse, laptop open, grinning
S(35.35, { tr: 'push', cam: CL(35.35, 36.65, 540, 1.6),
  draw() { setSuite({ blur: 9 }); rimLight(540, 860, 420, '#ffb84d', 0.25); jn(540, FLOOR + 170, 1.05, { pose: [[0, 'holdBoth']], emo: [[0, 'smug']], look: [0, 0.4] }); },
  ui() { info('WÄHRENDDESSEN… 👀', 35.4, { y: 420, size: 50 }); },
  hud() { yearHUD(1); },
  sfx: [[35.4, 'whoosh', 0.9], [36.2, 'typing', 0.4]] });
// ---- 28 · "…5 Millionen in Krypto." — half the cash pours into a glowing coin
S(36.65, { tr: 'zoomIn', lift: 0, raise: 0, cam: FLAT(36.65, 38.05, 1.0, 1.1), punch: [[37.64, 0.08]],
  draw() { setDark('#2a1a50', '#05030c'); cryptoCoin(540, 1000, 220, { sx: Math.cos(TT * 2) }); for (let i = 0; i < 18; i++) { const R = RNG('b28', i), u = ((TT - 36.7) * 0.9 + R.f()) % 1; if (TT < 36.7) continue; bill(lerp(R.f() * 1080, 540, u), lerp(-100, 1000, u), 110 * (1 - u * 0.7), R.n(1) + u * 4); } },
  ui() { slamNum('5 MIO. → KRYPTO', 36.9, 420, 96, '#ffbe4d'); },
  hud() { yearHUD(1); },
  sfx: [[36.9, 'slam'], [37.2, 'moneyRain', 1.0], [37.64, 'powerOn']] });
// ---- 29 · "Jahr eins:" — the year page
S(38.05, { tr: 'blinds', lift: 0, raise: 0, cam: FLAT(38.05, 38.9, 1.0, 1.06),
  draw() { yearCard(1, 38.1, ['#0f5a2a', '#24a24c']); },
  sfx: [[38.1, 'flip'], [38.15, 'stamp', 0.8]] });
// ---- 30 · "Jonas' Krypto hat sich verdoppelt." — the coaster climbs: x2
S(38.9, { tr: 'whipR', lift: 0, raise: 0, cam: [[38.9, 330, 920, 1.35], [40.65, 400, 760, 1.35]],
  draw() { setDark('#14203a', '#05070c'); coaster(lerp(0.04, 0.16, EZ.io(clamp((TT - 38.95) / 1.4))), { emo: 'laugh' }); },
  ui() { slamNum('× 2 📈', 39.89, 420, 130, '#41f08a'); },
  hud() { yearHUD(1); },
  sfx: [[38.95, 'riserShort'], [39.89, 'buzzerWin']] });
// ---- 31 · "Er schickt Kevin ein Selfie von seiner Yacht." — Jonas on deck, shades, the selfie flash
S(40.65, { tr: 'slide', cam: WD(40.65, 42.7, 1080, 1.1, 1.18),
  draw() { setYachtDeck({ blur: 3 }); jn(540, FLOOR + 60, 0.95, { pose: [[0, 'phoneR']], emo: [[0, 'grin']], extras: { glasses: false, shades: 1, chain: 1 } }); if (TT > 41.6 && TT < 41.8) { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(-600, -400, 2300, 2800); } },
  ui() { info('SELFIE VON DER YACHT 🛥️', 40.75, { y: 420, size: 48, bg: PAL.blue }); },
  hud() { yearHUD(1); },
  sfx: [[40.7, 'waves', 1.5], [41.6, 'shutter'], [42.2, 'notify']] });
// ---- 32 · "Kevin antwortet nur:" — the chat: Jonas' yacht photo arrives on Kevin's phone
S(42.7, { tr: 'cut', lift: 0, raise: 0, cam: FLAT(42.7, 43.9, 1.0, 1.08),
  draw() { setGamerRoom({ blur: 14 }); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-600, -400, 2300, 2800); phone(540, 930, 2.2, -0.04, () => chatScreenK([[42.72, 'L', '', 'photo'], [43.1, 'L', 'Na? 😎🛥️', 0]])); },
  hud() { yearHUD(1); },
  sfx: [[42.75, 'notify'], [43.1, 'phoneTap']] });
// ---- 33 · "Über 1,5 Millionen." — Kevin's answer pops; his account at year one
S(43.9, { tr: 'zoomIn', lift: 0, raise: 0, cam: FLAT(43.9, 45.8, 1.0, 1.08), punch: [[44.33, 0.08]],
  draw() { setGamerRoom({ blur: 14 }); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-600, -400, 2300, 2800); phone(540, 960, 2.2, -0.04, () => chatScreenK([[0, 'L', '', 'photo'], [0, 'L', 'Na? 😎🛥️', 0], [44.0, 'R', 'Über 1,5 Mio. 😏', 0]])); },
  ui() { slamNum('ÜBER 1,5 MIO. €', 44.33, 420, 100, '#41f08a'); },
  hud() { yearHUD(1); kevinMoney('1.5XX.XXX €', { y: 600, x: 760, t0: 44.6 }); },
  sfx: [[44.0, 'phoneTap'], [44.33, 'cashReg'], [44.6, 'pop', 1]] });

// =====================================================================  THE CRASH
// ---- 34 · "Jahr drei:" — the page, storm colours
S(45.8, { tr: 'blinds', lift: 0, raise: 0, cam: FLAT(45.8, 46.55, 1.0, 1.06),
  draw() { yearCard(3, 45.85, ['#3a0a1a', '#7a1f35'], 1); },
  sfx: [[45.85, 'flip'], [45.9, 'thunder', 0.6]] });
// ---- 35 · "Der große Crash." — the coaster plunges
S(46.55, { tr: 'glitch', tense: 1, lift: 0, raise: 0, cam: [[46.55, 400, 800, 1.3], [47.75, 480, 1080, 1.3]], shake: [[47.4, 22, 0.6]],
  draw() { setDark('#3a0a12', '#0a0204'); coaster(lerp(0.3, 0.42, EZ.i3(clamp((TT - 46.6) / 0.9))), { emo: 'scared' }); },
  ui() { fact('CRASH! 📉', 47.4, 540, 420, { size: 100, bg: PAL.red }); },
  hud() { yearHUD(3); },
  sfx: [[46.6, 'whooshDown', 0.6], [47.4, 'boom'], [47.45, 'glassClink']] });
// ---- 36 · "Minus 80 Prozent." — red number slam
S(47.75, { tr: 'rgb', lift: 0, raise: 0, cam: FLAT(47.75, 49.35, 1.0, 1.1), shake: [[48.36, 16, 0.4]],
  draw() { setDark('#5a0a14', '#100204'); for (let i = 0; i < 14; i++) { const R = RNG('d36', i), u = ((TT - 47.75) * 0.6 + R.f()) % 1; cryptoCoin(R.f() * 1080, lerp(-100, 2000, u), 40, { sx: Math.cos(TT * 5 + i) }); } ctx.fillStyle = 'rgba(16,2,4,0.5)'; ctx.fillRect(-600, -400, 2300, 2800); },
  ui() { slamNum('− 80 %', 48.36, 960, 220, '#ff4545'); },
  hud() { yearHUD(3); },
  sfx: [[48.36, 'shockHit'], [48.9, 'descend']] });
// ---- 37 · "Jonas starrt auf sein Handy." — pale, sweating, the phone glows red on his face
S(49.35, { tr: 'cut', tense: 1, cam: CL(49.35, 51.05, 540, 1.55),
  draw() { setSuite({ blur: 12 }); ctx.fillStyle = 'rgba(10,0,4,0.45)'; ctx.fillRect(-600, -400, 2300, 2800); glow(540, 820, 380, '#ff4545', 0.35); jn(540, FLOOR + 170, 1.05, { pose: [[0, 'phoneR']], emo: [[0, 'shock']], extras: { pale: 0.7, sweat: 1 } }); },
  ui() { info('JONAS: 😰', 49.5, { y: 400, x: 760, size: 50, bg: PAL.red }); },
  hud() { yearHUD(3); },
  sfx: [[49.4, 'heartbeat'], [50.2, 'gulp']] });

// =====================================================================  THE LAMBO
// ---- 38 · "Jahr fünf:" — the page
S(51.05, { tr: 'blinds', lift: 0, raise: 0, cam: FLAT(51.05, 51.9, 1.0, 1.06),
  draw() { yearCard(5, 51.1, ['#3a2a0a', '#8a6400'], 3); },
  sfx: [[51.1, 'flip'], [51.15, 'stamp', 0.8]] });
// ---- 39 · "Jonas muss den Lambo verkaufen." — a "ZU VERKAUFEN" sign on the yellow car, Jonas hugs the bonnet
S(51.9, { tr: 'whipL', cam: WD(51.9, 53.75, 1080, 1.06, 1.16),
  draw() { setShowroom({ blur: 3 }); supercar(480, FLOOR + 40, 0.75, { col: '#ffb800' }); jn(800, FLOOR + 60, 0.85, { pose: [[0, 'sad']], emo: [[0, 'sad']], extras: { tear: 1 } });
    ctx.save(); ctx.translate(420, 1250); ctx.rotate(-0.06); fillRR(-190, -70, 380, 140, 14, '#ffffff'); fillRR(-180, -60, 360, 120, 10, PAL.red); tText('ZU VERKAUFEN', 0, 2, 44, { color: '#fff', shadow: false }); ctx.restore(); },
  ui() { info('DER LAMBO MUSS WEG 😭', 52.0, { y: 420, size: 50 }); },
  hud() { yearHUD(5); },
  sfx: [[52.0, 'pop', 1], [52.45, 'sadTrombone', 0.6]] });
// ---- 40 · "Der Käufer?" — a silhouette at the garage door, backlit
S(53.75, { tr: 'cut', tense: 1, lift: 0, raise: 0, cam: FLAT(53.75, 54.48, 1.0, 1.1),
  draw() { setShowroom({ blur: 6 }); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(-600, -400, 2300, 2800); fillRR(240, 420, 600, 1160, 10, '#fff3c0'); glow(540, 1000, 700, '#fff3c0', 0.5);
    ctx.save(); ctx.filter = 'brightness(0)'; kv(540, FLOOR, 0.9, { pose: [[0, 'hips']], emo: [[0, 'neutral']] }); ctx.restore(); },
  ui() { popText('DER KÄUFER? 🤔', 540, 440, 53.85, 84, '#ffffff', -0.04, 0); },
  hud() { yearHUD(5); },
  sfx: [[53.8, 'creak'], [54.0, 'dun']] });
// ---- 41 · "Kevin." — lights up: it's Kevin, shades on, the keys
S(54.48, { tr: 'flash', cam: CL(54.48, 55.0, 540, 1.6), punch: [[54.51, 0.1]],
  draw() { setShowroom({ blur: 8 }); rimLight(540, 860, 420, '#ffd23f', 0.35); kv(540, FLOOR + 170, 1.05, { pose: [[0, 'spinKeys']], emo: [[0, 'smug']], extras: { shades: 1 } }); },
  ui() { stampMark('KEVIN 😎', 54.55, 540, 1220, PAL.green, 100, -0.1); },
  hud() { yearHUD(5); },
  sfx: [[54.51, 'recordScratch'], [54.6, 'keys']] });
// ---- 42 · "Jahr acht:" — the page
S(55.0, { tr: 'blinds', lift: 0, raise: 0, cam: FLAT(55.0, 55.82, 1.0, 1.06),
  draw() { yearCard(8, 55.05, ['#0a2a3a', '#1d6fa8'], 5); },
  sfx: [[55.05, 'flip'], [55.1, 'stamp', 0.8]] });
// ---- 43 · "Krypto ist zurück." — the coaster climbs back up, green
S(55.82, { tr: 'whipU', lift: 0, raise: 0, cam: [[55.82, 660, 1080, 1.3], [57.0, 840, 920, 1.3]],
  draw() { setDark('#0a2a1a', '#02080a'); coaster(lerp(0.62, 0.88, EZ.io(clamp((TT - 55.85) / 1.0))), { emo: 'happy' }); },
  ui() { fact('KRYPTO IST ZURÜCK 📈', 56.0, 540, 420, { size: 68, bg: PAL.green }); },
  hud() { yearHUD(8); },
  sfx: [[55.9, 'whooshUp', 0.8], [56.48, 'sparkle']] });
// ---- 44 · "Jonas lacht wieder." — back on top, laughing on his balcony
S(57.0, { tr: 'cut', cam: CL(57.0, 58.2, 540, 1.65),
  draw() { setSuite({ blur: 9 }); rimLight(540, 860, 420, '#41f08a', 0.25); jn(540, FLOOR + 170, 1.05, { pose: [[0, 'laughBelly']], emo: [[0, 'laugh']], tilt: [[57.0, 0.06], [57.3, -0.06], [57.6, 0.05]] }); cash('j44', 57.1, 12); },
  ui() { popText('HAHA! 😆', 540, 420, 57.1, 96, PAL.yellow, -0.05, 0); },
  hud() { yearHUD(8); },
  sfx: [[57.1, 'boing'], [57.5, 'moneyRain', 0.6]] });

// =====================================================================  THE RECKONING
// ---- 45 · "Jahr zehn: Die Abrechnung." — the last page, gold, a dramatic hit
S(58.2, { tr: 'zoomIn', tense: 1, lift: 0, raise: 0, cam: FLAT(58.2, 59.95, 1.0, 1.12), shake: [[59.08, 16, 0.5]],
  draw() { yearCard(10, 58.25, ['#6a4a00', '#e8b400'], 8); },
  ui() { fact('DIE ABRECHNUNG ⚖️', 59.08, 540, 380, { size: 76, bg: '#1b1530' }); },
  sfx: [[58.25, 'flip'], [58.3, 'stamp']] });
// ---- 46 · "Jonas knallt sein Konto auf den Tisch." — the statement slaps down on the table
S(59.95, { tr: 'whipR', lift: 0, raise: 0, cam: FLAT(59.95, 61.9, 1.0, 1.1), shake: [[61.61, 18, 0.4]],
  draw() { tableTop(); const u = clamp((TT - 61.2) / 0.4), k = TT > 61.6 ? 1 : 1.6 - 0.6 * EZ.i3(u); ctx.save(); ctx.translate(540, 900); ctx.scale(k, k); ctx.rotate(-0.06 + (1 - u) * 0.2); statement(0, 0, 1.15, 'JONAS', '??? €', 0); ctx.restore(); impactLines(540, 900, 300, 700, 16, 61.62); },
  ui() { info('JONAS LEGT VOR 💼', 60.0, { y: 380, size: 50 }); },
  hud() { yearHUD(10); },
  sfx: [[61.0, 'whooshDown', 1.2], [61.62, 'slam'], [61.65, 'thud']] });
// ---- 47 · "Fast 12 Millionen!" — close on the balance: FAST 12 MIO.
S(61.9, { tr: 'zoomIn', lift: 0, raise: 0, cam: [[61.9, 540, 1050, 1.2], [63.6, 540, 1050, 1.32]], punch: [[62.26, 0.08]],
  draw() { tableTop(); statement(540, 960, 1.2, 'JONAS', '11,9 MIO. €', -0.06); },
  ui() { slamNum('FAST 12 MIO. € 💰', 62.26, 360, 96, '#41f08a'); },
  hud() { yearHUD(10); },
  sfx: [[62.26, 'cashReg'], [62.6, 'popHi', 1]] });
// ---- 48 · "Her mit deinem Lambo!" — Jonas leans over the table, hand out
S(63.6, { tr: 'cut', cam: CL(63.6, 64.75, 540, 1.7), punch: [[64.33, 0.08]],
  draw() { setStudio({ ...STUDIO, blur: 10 }); jn(540, FLOOR + 170, 1.05, { pose: [[0, 'offerR']], emo: [[0, 'grin']], lean: 0.1 }); },
  ui() { popText('HER MIT DEM LAMBO! 🫴', 540, 420, 63.7, 70, PAL.yellow, -0.04, 0); },
  hud() { yearHUD(10); },
  sfx: [[63.7, 'pop', 1], [64.33, 'slam']] });
// ---- 49 · "Kevin grinst." — calm, arms crossed, the smallest grin
S(64.75, { tr: 'whipL', cam: CL(64.75, 65.72, 540, 1.75),
  draw() { setStudio({ ...STUDIO, blur: 10 }); rimLight(540, 860, 420, '#41f08a', 0.25); kv(540, FLOOR + 170, 1.05, { pose: [[0, 'armsCross']], emo: [[0, 'calm'], [65.2, 'smug']] }); if (TT > 65.3 && TT < 65.7) sparkle(470, 940, 40, '#fff', TT * 6); },
  hud() { yearHUD(10); },
  sfx: [[65.3, 'ting']] });
// ---- 50 · "Meinem Lambo?" — Kevin points behind him: the yellow car with plates "KEVIN"
S(65.72, { tr: 'cut', cam: WD(65.72, 66.82, 1080, 1.06, 1.14),
  draw() { setLuxGarage({ blur: 3 }); supercar(430, FLOOR + 40, 0.75, { col: '#ffb800' }); kv(860, FLOOR + 60, 0.88, { pose: [[0, 'pointL']], emo: [[0, 'smug']], look: [-0.4, 0], flip: 1 }); },
  ui() { popText('MEINEM LAMBO? 🤨', 540, 420, 65.8, 80, '#ffffff', -0.04, 0); },
  hud() { yearHUD(10); },
  sfx: [[65.8, 'pop', 1], [66.25, 'carHorn']] });
// ---- 51 · "Das ist doch deiner." — the old plate "JONAS" crossed out, "KEVIN" written over it
S(66.82, { tr: 'zoomIn', lift: 0, raise: 0, cam: FLAT(66.82, 67.88, 1.0, 1.1),
  draw() { setLuxGarage({ blur: 10 }); ctx.save(); ctx.translate(540, 1000); ctx.rotate(-0.04); fillRR(-420, -110, 840, 220, 24, '#1b1530'); fillRR(-400, -90, 800, 180, 18, '#ffffff'); fillRR(-400, -90, 90, 180, 18, '#1d48b8'); tText('JONAS 1', 40, 4, 110, { color: '#1b1530', shadow: false });
    if (TT > 67.2) { const u = clamp((TT - 67.2) / 0.25); line(-300, 0, -300 + 680 * u, -10, 22, PAL.red); } ctx.restore(); },
  ui() { info('DAS IST DOCH DEINER 😏', 66.9, { y: 420, size: 52, bg: PAL.green }); },
  hud() { yearHUD(10); },
  sfx: [[66.9, 'pop', 1], [67.2, 'pencil', 0.4]] });
// ---- 52–54 · the clues: 5 CENT / SEKUNDE, × 10 JAHRE, then "Rechne selbst."
const clue = (t0, x, y, txt, col) => { if (TT < t0) return; const k = springEase(TT - t0, 300, 12); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); fillRR(-240, -70, 480, 140, 26, col); tText(txt, 0, 4, 52, { color: '#fff', shadow: false, maxW: 440 }); ctx.restore(); };
const CLUES = () => { clue(67.95, 290, 400, '5 CENT / SEK.', PAL.orange); clue(69.28, 790, 400, '× 10 JAHRE', PAL.blue); };
S(67.88, { tr: 'whipR', cam: CL(67.88, 69.24, 540, 1.6),
  draw() { setGamerRoom({ blur: 9 }); kv(540, FLOOR + 130, 0.9, { pose: [[0, 'pointUpR']], emo: [[0, 'grin']], holdR: () => cent5(0, -60, 50, { sx: Math.cos(TT * 4) }) }); },
  ui() { CLUES(); },
  sfx: [[67.95, 'pop', 1], [68.3, 'coin', 1.1]] });
S(69.24, { tr: 'cut', lift: 0, raise: 0, cam: FLAT(69.24, 70.02, 1.0, 1.08),
  draw() { rays('#0a2a5a', '#1d48b8', { cy: 1000, spin: 0.3 }); const n = Math.min(10, 1 + Math.floor((TT - 69.26) / 0.06)); calendarPage(540, 1050, 1.2, 'JAHRE', n); },
  ui() { CLUES(); },
  sfx: [[69.28, 'popHi', 1.2], [69.3, 'clockSpin', 0.5]] });
S(70.02, { tr: 'whipL', cam: CL(70.02, 70.82, 540, 1.6), punch: [[70.05, 0.1]],
  draw() { setGamerRoom({ blur: 10 }); kv(540, FLOOR + 160, 1.0, { pose: [[0, 'pointR']], emo: [[0, 'laugh']], look: [0, 0.3] }); const k = springEase(TT - 70.1, 260, 12); ctx.save(); ctx.translate(820, 900); ctx.rotate((1 - k) * 2); ctx.scale(k * 0.4, k * 0.4); calculator(0, 0, 1, '?', 0); ctx.restore(); },
  ui() { CLUES(); popText('RECHNE SELBST! 🧮', 540, 600, 70.05, 76, PAL.yellow, -0.04, 0); },
  sfx: [[70.05, 'pop', 1], [70.1, 'whoosh', 1.2], [70.49, 'ding']] });

// =====================================================================  THE TWIST + THE QUESTION
// ---- 55 · "Jonas wird blass." — Jonas goes pale, the colour drains
S(70.82, { tr: 'zoomIn', tense: 1, cam: CL(70.82, 71.88, 540, 1.6),
  draw() { setStudio({ ...STUDIO, blur: 12 }); ctx.fillStyle = 'rgba(10,10,30,0.35)'; ctx.fillRect(-600, -400, 2300, 2800); jn(540, FLOOR + 170, 1.05, { pose: [[0, 'idle']], emo: [[0, 'shock']], extras: { pale: clamp((TT - 70.9) / 0.6), sweat: 1 } }); },
  ui() { popText('😨', 800, 640, 71.4, 120, '#fff', 0.1, 0); },
  sfx: [[70.9, 'gasp'], [71.3, 'heartbeat']] });
// ---- 56 · "Okay… doppelt oder nichts?" — back in the studio, the two buttons light up again
S(71.88, { tr: 'glitch', lift: 0, cam: WD(71.88, 73.65, 1080, 1.0, 1.08),
  draw() { setStudio({ ledL: 'DOPPELT', ledR: 'NICHTS', blur: 2 }); jn(300, FLOOR - 300, 0.62, { pose: [[0, 'offerR']], emo: [[0, 'scared'], [72.6, 'grin']], extras: { pale: 0.3 } }); kv(780, FLOOR - 300, 0.62, { pose: [[0, 'armsCross']], emo: [[0, 'smug']] }); studioPodiums({ litL: 0.5 + 0.5 * Math.sin(TT * 10), litR: 0.5 + 0.5 * Math.cos(TT * 10) }); },
  ui() { fact('DOPPELT ODER NICHTS? 🎲', 72.61, 540, 330, { size: 54, bg: PAL.red }); },
  sfx: [[72.61, 'sting'], [73.0, 'tension', 0.6]] });
// ---- 57 · "Kevins Hand schwebt über dem Knopf…" — the hand hovers, trembling, over the glowing button
S(73.65, { tr: 'zoomIn', tense: 1, lift: 0, raise: 0, cam: [[73.65, 540, 1000, 1.0], [75.5, 540, 1040, 1.2]],
  draw() { setDark('#3a1696', '#05030c'); glow(540, 1250, 600, PAL.orange, 0.3 + 0.15 * Math.sin(TT * 12)); bigButton(540, 1300, 1.0, PAL.orange, 0);
    const L = LOOKS.kevin, hy = 820 + Math.sin(TT * 2.3) * 30 + Math.sin(TT * 31) * 4; line(1000, 300, 620, hy, 150, L.top); line(1020, 300, 640, hy, 40, L.topD); circ(600, hy + 20, 80, L.skin); for (let f = 0; f < 4; f++) fillRR(540 + f * 34, hy + 60, 26, 70 - Math.abs(f - 1.5) * 10, 13, L.skin); },
  ui() { popText('…', 540, 420, 73.7, 120, '#fff', 0, 0); },
  sfx: [[73.7, 'tension', 1.7], [74.3, 'heartbeat']] });
// ---- 58 · "Und du? Wie viel hat Kevin?" — even split: both enter at once (Jonas: fast 12 Mio. above, Kevin: ??? below)
S(75.45, { tr: 'flash', tense: 1, capY: YD, raise: 0, lift: 0, cam: [[75.45, 540, 960, 1.0], [77.4, 540, 960, 1.03]],
  draw() { const k = springEase(TT - 75.47, 170, 13);
    splitEven(() => { rays('#561326', '#7a1f35', { cy: 520, spin: 0.08 }); jn(300 - (1 - k) * 760, 870, 0.72, { pose: [[0, 'armsCross']], emo: [[0, 'scared']], lean: (1 - k) * 0.25 }); },
      () => { rays('#135a5f', '#1f7a80', { cy: 1260, spin: -0.08 }); kv(300 + (1 - k) * 760, 1850, 0.72, { pose: [[0, 'hips']], emo: [[0, 'smug']], extras: { shades: 1 }, lean: -(1 - k) * 0.25 }); }); },
  ui() { hud('JONAS · NACH 10 JAHREN', [[0, 11.9e6]], { x: 760, y: 560, scale: 0.78, t0: 75.5 }); { const kk = springEase(TT - 75.6, 260, 14); ctx.save(); ctx.translate(760, 1380); ctx.scale(0.8 * kk, 0.8 * kk); blurCounter(0, 0, 560, 210, 'KONTO · KEVIN'); ctx.restore(); }
    info('WIE VIEL HAT KEVIN? 🤔', 75.7, { y: 250, bg: PAL.yellow, fg: '#1b1530', size: 50 }); },
  sfx: [[75.48, 'whoosh', 1.1], [75.5, 'pop', 1], [75.9, 'glitch'], [76.0, 'coinTicks', 0.6, 5]] });
