// =====================================================================
//  shots.js — "3 Millionen sofort oder 1 Euro pro Sekunde, einen Monat lang" (DE). ~62 shots of 1.0–1.7 s on the voice (90.5 s).
//  Kevin (green hoodie, black beanie) takes the 3 Mio.; Jonas (blue crew sweater, glasses, smartwatch) takes 1 €/s in October.
//  Every shot: one clear action, the subject centred above the captions, the characters' whole skeleton animated.
//  HUD: a slim month bar (story day + both accounts) during the month.
// =====================================================================
const kv = (x, y, s, T = {}) => char('kevin', x, y, s, T);
const jn = (x, y, s, T = {}) => char('jonas', x, y, s, T);
function Sx(t0, o) { S(t0, { raise: 0, lift: 0, ...o }); }
// cameras (world point at screen centre, zoom). Characters stand on FY (s = 1): head ≈ FY - 645, hips ≈ FY - 330
const WIDEC = (t0, t1, x = 540) => [[t0, x, 1262, 1.02], [t1, x, 1246, 1.16]];
const MID = (t0, t1, x = 540) => [[t0, x, 1150, 1.5], [t1, x, 1136, 1.7]];
const CU = (t0, t1, x = 540) => [[t0, x, 1068, 2.2], [t1, x, 1056, 2.44]];
const XCU = (t0, t1, x = 540) => [[t0, x, 1050, 2.6], [t1, x, 1046, 2.72]];
const PROP = (t0, t1, x = 540, y = 960, z0 = 1.0, z1 = 1.08) => [[t0, x, y, z0], [t1, x, y - 10, z1 + (z1 - z0) * 0.8 + 0.04]];
function popText(str, x, y, t0, size, col, rot = 0, rise = 0) { if (TT < t0) return; const k = springEase(TT - t0, 320, 12); ctx.save(); ctx.translate(x, y - (TT - t0) * rise); ctx.rotate(rot); ctx.scale(k, k); tText(str, 0, 0, size, { color: col, stroke: '#0b0912', strokeW: size * 0.2, maxW: 980 }); ctx.restore(); }
function info(str, t0, o = {}) { sticker(str, o.x ?? 540, o.y ?? 400, t0, { bg: o.bg ?? '#141026', fg: o.fg, size: o.size ?? 54, rot: o.rot ?? -0.03 }); }
function bigNumber(str, x, y, t0, size, col, sub) { if (TT < t0) return; const k = sprK(t0, 300, 12); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); glow(0, 0, size * 3, col, 0.35); tText(str, 0, 0, size, { color: col, stroke: '#0b0912', strokeW: size * 0.14, maxW: 980 }); if (sub) tText(sub, 0, size * 0.85, size * 0.36, { color: '#ffffff', stroke: '#0b0912', strokeW: 10, maxW: 900 }); ctx.restore(); }
const cash = (seed, t0, n = 22, o = {}) => { if (TT > t0) billRain(seed, t0, n, { spread: 2.2, ...o }); };   // bills arrive bit by bit, not all at once
const holdCoin = () => euroCoinBig(4, 26, 34, { spin: TT * 3 });
const holdPhone = (side) => { ctx.save(); ctx.rotate(-0.15 * side); fillRR(-30, -10, 60, 110, 12, '#111'); fillRR(-25, -4, 50, 96, 8, '#1f6fff'); ctx.restore(); };
const holdGlass = () => champGlass(0, 70, 0.45, 0.8, -0.1);
const holdKey = () => { ctx.save(); ctx.rotate(0.3 + Math.sin(TT * 9) * 0.15); line(0, 10, 0, 40, 4, '#c9ced8'); fillRR(-22, 40, 44, 64, 14, '#16161c'); fillRR(-14, 50, 28, 10, 4, '#ffd23f'); ctx.restore(); };
// ---- entrance animations: every prop below enters its shot (staggered 0.1 s, in drawing order) with its own move; score.js gives each a sound
const ENT_KIND = { octCal: 'drop', watchUI: 'rise', phoneShot: 'rise', dstClock: 'spin', digitalClock: 'pop', kontoCard: 'swing', moneyCounter: 'pop', speedo: 'spin', stopwatch2: 'pop', pedestal: 'rise', car911: 'drive', sideBed: 'rise', sinkFG: 'rise', suiteBed: 'rise' };
const ENT_AT = (i) => E0 + 0.04 + i * 0.1;
function entWrap(fn, kind) {
  return function (x, y, ...a) {
    const i = ENT_N++, t = TT - ENT_AT(i); if (t < 0) return;
    const u = EZ.o3(clamp(t / 0.38)), k = springEase(t, 300, 12), side = i % 2 ? 1 : -1;
    ctx.save(); ctx.translate(x, y);
    if (kind === 'drop') { ctx.translate(0, -(1 - u) * 700); const sq = t > 0.3 ? Math.exp(-(t - 0.3) * 10) * Math.sin((t - 0.3) * 30) * 0.06 : 0; ctx.scale(1 + sq, 1 - sq); }
    else if (kind === 'rise') { ctx.translate(0, (1 - u) * 800); ctx.rotate((1 - u) * 0.15 * side); }
    else if (kind === 'pop') ctx.scale(k, k);
    else if (kind === 'spin') { ctx.rotate((1 - u) * -1.4); ctx.scale(k, k); }
    else if (kind === 'swing') { ctx.translate(side * (1 - u) * 900, 0); ctx.rotate(side * (1 - u) * 0.35); }
    else if (kind === 'drive') { const ud = EZ.o3(clamp(t / 0.5)); ctx.translate(-(1 - ud) * 260, 0); }
    ctx.translate(-x, -y); fn(x, y, ...a); ctx.restore();
  };
}
octCal = entWrap(octCal, 'drop'); watchUI = entWrap(watchUI, 'rise'); phoneShot = entWrap(phoneShot, 'rise'); dstClock = entWrap(dstClock, 'spin'); digitalClock = entWrap(digitalClock, 'pop');
kontoCard = entWrap(kontoCard, 'swing'); moneyCounter = entWrap(moneyCounter, 'pop'); speedo = entWrap(speedo, 'spin'); stopwatch2 = entWrap(stopwatch2, 'pop'); pedestal = entWrap(pedestal, 'rise');
car911 = entWrap(car911, 'drive'); sideBed = entWrap(sideBed, 'rise'); sinkFG = entWrap(sinkFG, 'rise'); suiteBed = entWrap(suiteBed, 'rise');
// the 3 Mio. pallet built stack by stack (bills arriving bit by bit)
function palletBuild(x, y, s, t0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-150, -20, 300, 24, 4, '#a8783f'); for (const xx of [-130, -10, 110]) fillRR(xx, -2, 24, 24, 2, '#7f5527');
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const j = r * 4 + c, tt = t0 + j * 0.045; if (TT < tt) continue;
    const u = EZ.o3(clamp((TT - tt) / 0.22)), bx = -140 + c * 70 + (r % 2) * 4, by = -20 - (r + 1) * 34 - (1 - u) * 600;
    ctx.save(); ctx.translate(bx + 33, by + 17); ctx.rotate((1 - u) * (c % 2 ? 0.8 : -0.8)); ctx.translate(-33, -17);
    fillRR(0, 0, 66, 34, 4, '#2e8a4a'); fillRR(2, 2, 62, 14, 3, '#63d17e'); fillRR(26, 0, 14, 34, 2, '#f2e9d0'); line(4, 22, 62, 22, 2, 'rgba(0,0,0,0.15)'); ctx.restore(); }
  ctx.restore();
}
// story values (Jonas earns 1 €/s from 1 Oct 00:00; Kevin 3 Mio. − Porsche − Adlon)
const KEV = (t) => (t < 33.6 ? 3000000 : t < 54.6 ? 2700000 : 2680000);
function monthBar(day, jVal, t) {   // the HUD: slim bar at the top (inside the safe area)
  ctx.save(); const y = 250;
  fillRR(70, y - 52, 940, 104, 30, 'rgba(8,10,22,0.82)');
  fillRR(86, y - 38, 200, 76, 22, '#e8762f'); tText('OKT', 186, y - 12, 26, { color: '#ffffff', shadow: false, letter: 3 }); tText(day, 186, y + 18, 34, { color: '#ffffff', shadow: false });
  tText('KEVIN', 400, y - 18, 22, { color: '#7ee0a8', shadow: false, letter: 3 }); tText(fmtEur(KEV(t)), 400, y + 16, 38, { color: '#ffffff', shadow: false, maxW: 210 });
  tText('JONAS', 760, y - 18, 22, { color: '#8fb6ff', shadow: false, letter: 3 }); tText(fmtEur(jVal), 760, y + 16, 38, { color: '#ffffff', shadow: false, maxW: 300 });
  line(560, y - 34, 560, y + 34, 3, 'rgba(255,255,255,0.2)'); ctx.restore();
}
// extra props for this piece
function sideBed(x, y, s, o = {}) {   // a big bed seen from the side; the sleeper is drawn by the caller, then the blanket over him
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  fillRR(-560, -300, 90, 300, 20, '#bfa77a'); fillRR(-540, -260, 50, 220, 14, '#e8d6b0');   // headboard
  fillRR(-500, -150, 1000, 110, 20, '#f4efe6'); fillRR(-500, -50, 1000, 50, 10, '#7a5a3a');
  fillRR(-470, -215, 220, 80, 36, '#ffffff'); ctx.restore();
}
function blanket(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-300, -150); ctx.quadraticCurveTo(-200, -250, 100, -235); ctx.quadraticCurveTo(400, -230, 500, -160); ctx.lineTo(500, -40); ctx.lineTo(-300, -40); ctx.closePath();
  ctx.fillStyle = lin(0, -250, 0, -40, [[0, '#d9b04a'], [1, '#a8822a']]); ctx.fill(); for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = 0.2; ctx.beginPath(); ctx.moveTo(-250 + i * 160, -220); ctx.quadraticCurveTo(-200 + i * 160, -140, -230 + i * 160, -50); ctx.lineWidth = 5; ctx.strokeStyle = '#6a4a10'; ctx.stroke(); ctx.restore(); } ctx.restore(); }
function zzz(x, y, t0) { for (let i = 0; i < 3; i++) { const u = ((TT - t0) * 0.7 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); tText('Z', x + u * 80 + i * 10, y - u * 220, 44 + i * 14, { color: '#ffffff', stroke: '#2a4677', strokeW: 8 }); ctx.restore(); } }
function speedo(x, y, s, v) {   // speedometer 0..320
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circ(0, 0, 250, '#0b0b10'); circ(0, 0, 236, '#16161e'); glow(0, 0, 260, '#ff3b3b', 0.2);
  for (let i = 0; i <= 16; i++) { const a = Math.PI * 0.75 + (i / 16) * Math.PI * 1.5; line(Math.cos(a) * 200, Math.sin(a) * 200, Math.cos(a) * 226, Math.sin(a) * 226, i % 2 ? 4 : 9, i > 12 ? '#ff3b3b' : '#e9e9ee'); if (!(i % 2)) tText(String(i * 20), Math.cos(a) * 160, Math.sin(a) * 160, 30, { color: '#cfd3dc', shadow: false }); }
  const a = Math.PI * 0.75 + clamp(v / 320) * Math.PI * 1.5; line(0, 0, Math.cos(a) * 196, Math.sin(a) * 196, 12, '#ff3b3b'); circ(0, 0, 24, '#2a2a33');
  tText(String(Math.round(v)), 0, 110, 76, { color: '#ffffff', shadow: false }); tText('KM/H', 0, 165, 28, { color: '#9aa3b5', shadow: false, letter: 4 }); ctx.restore();
}
function carInterior(o = {}) {   // inside the 911 at speed: road streaming past the side window
  ctx.fillStyle = lin(0, -400, 0, 2400, [[0, '#7fb6e8'], [1, '#d9eefa']]); ctx.fillRect(-700, -400, 2500, 2900);
  const sp = TT * 2600; for (let i = 0; i < 14; i++) { const x = ((i * 380 - sp) % 3200 + 3200) % 3200 - 900; fillRR(x, 700, 30, 420, 6, '#6a5a44'); circ(x + 15, 660, 150, '#4f9a5a'); }
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 30; i++) { const R = RNG('sp', i), y = 200 + R.f() * 1400, x = ((R.f() * 3000 - TT * 4000) % 3000 + 3000) % 3000 - 900; line(x, y, x + 300, y, 4, '#ffffff'); } ctx.restore();
  fillRR(-700, 1180, 2500, 200, 0, '#3a3e48'); for (let i = 0; i < 12; i++) { const x = ((i * 260 - TT * 5200) % 3100 + 3100) % 3100 - 900; fillRR(x, 1270, 120, 14, 4, '#f4f4f4'); }
  // cabin: dark frame, seat back behind the driver
  ctx.fillStyle = '#121218'; ctx.fillRect(-700, -400, 2500, 330); ctx.fillRect(-700, 1380, 2500, 1200);
  fillRR(240, 760, 600, 980, 140, '#1b1b22'); fillRR(300, 820, 480, 860, 110, '#2a2a33'); for (let k = 0; k < 6; k++) line(330 + k * 80, 860, 330 + k * 80, 1600, 4, 'rgba(255,255,255,0.05)');
}
function steering(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 190, 0, TAU); ctx.lineWidth = 42; ctx.strokeStyle = '#141418'; ctx.stroke(); fillRR(-120, -26, 240, 52, 20, '#1d1d24'); circ(0, 0, 60, '#24242c'); fillRR(-8, -190, 16, 30, 4, '#ffd23f'); ctx.restore(); }
function bankAppScreen(value, rate) {   // phone screen content (300x600 around 0,0)
  ctx.fillStyle = lin(0, -300, 0, 300, [[0, '#0b1a3a'], [1, '#06101f']]); ctx.fillRect(-160, -310, 320, 620);
  tText('MEIN KONTO', 0, -220, 26, { color: '#9fb4d8', shadow: false, letter: 3 });
  tText(value, 0, -150, 52, { color: '#ffffff', shadow: false, maxW: 270 });
  tText(rate, 0, -100, 26, { color: '#2bff88', shadow: false });
  for (let i = 0; i < 5; i++) { const y = -30 + i * 64, k = ((TT * 1) % 1); fillRR(-130, y, 260, 52, 14, 'rgba(255,255,255,0.07)'); tText('Eingang', -60, y + 26, 22, { color: '#cfd8ea', shadow: false }); tText('+1,00 €', 70, y + 26, 24, { color: '#2bff88', shadow: false }); }
}
function notifStack(x, y, s, n, t0) {   // watch notifications piling up
  for (let i = 0; i < n; i++) { const tt = t0 + i * 0.12; if (TT < tt) continue; const k = springEase(TT - tt, 380, 14);
    ctx.save(); ctx.translate(x + (i % 2 ? 30 : -30), y - i * 74); ctx.scale(k * s, k * s); ctx.rotate((i % 2 ? 0.04 : -0.04));
    fillRR(-200, -32, 400, 64, 22, 'rgba(20,24,40,0.92)'); circ(-160, 0, 18, '#2bff88'); tText('+1 € eingegangen', 20, 2, 28, { color: '#ffffff', shadow: false }); ctx.restore(); }
}
function muteIcon(x, y, s, t0) { if (TT < t0) return; const k = sprK(t0, 360, 13); ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s); circ(0, 0, 90, '#ff3b4a'); poly([[-40, -20], [-10, -20], [20, -50], [20, 50], [-10, 20], [-40, 20]], '#ffffff'); line(-60, -60, 60, 60, 14, '#ffffff'); ctx.restore(); }
function stopwatch2(x, y, s, u) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circ(0, 0, 150, '#f4f4f6'); circ(0, 0, 130, '#ffffff'); fillRR(-24, -190, 48, 40, 8, '#c9ced8');
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + u * TAU); ctx.closePath(); ctx.fillStyle = 'rgba(43,255,136,0.35)'; ctx.fill(); line(0, 0, Math.cos(-Math.PI / 2 + u * TAU) * 110, Math.sin(-Math.PI / 2 + u * TAU) * 110, 8, '#16161c');
  tText(`${Math.floor(u * 2)}:${String(Math.floor((u * 120) % 60)).padStart(2, '0')}`, 0, 60, 44, { color: '#16161c', shadow: false }); ctx.restore(); }
function mathLine(t0, parts, y = 760) {   // a sum building up term by term
  let x0 = 540 - (parts.length - 1) * 0; const gap = 30, sizes = parts.map((p) => p[2] ?? 70), ws = parts.map((p, i) => textW(p[0], sizes[i]));
  let x = 540 - (ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1)) / 2;
  parts.forEach(([str, col, size], i) => { const tt = t0 + i * 0.28; if (TT >= tt) { const k = springEase(TT - tt, 360, 13); ctx.save(); ctx.translate(x + ws[i] / 2, y); ctx.scale(k, k); tText(str, 0, 0, sizes[i], { color: col ?? '#ffffff', stroke: '#0b0912', strokeW: sizes[i] * 0.16 }); ctx.restore(); } x += ws[i] + gap; });
}
const lounge = (o) => { setLounge(o); };
const PED_K = (x, s = 1) => pedestal(x, FY + 20, s, () => cashPallet(0, 0, 0.9));
const PED_J = (x, s = 1) => pedestal(x, FY + 20, s, () => euroCoinBig(0, -110, 90, { spin: TT * 2.2 }));

// =====================================================================  HOOK: the offer
// 1 · "Drei Millionen Euro sofort." — the hook written big on frame one; the cash pallet on its pedestal, slam zoom
Sx(0.0, { tr: 'cut', cam: [[0, 540, 1180, 2.6], [0.2, 540, 1180, 1.25], [1.56, 540, 1170, 1.32]], shake: [[0.2, 18, 0.35]],
  draw() { lounge(); pedestal(540, FY + 40, 1.25, () => palletBuild(0, 0, 1.25, 0.15)); glow(540, 1200, 700, '#ffd77a', 0.25); cash('h1', 1.0, 18); },
  ui() { const k = 1 + 0.04 * Math.sin(TT * 6); ctx.save(); ctx.translate(540, 500); ctx.scale(k, k); ctx.rotate(-0.03);
    fillRR(-500, -190, 1000, 380, 40, 'rgba(10,14,30,0.94)'); tText('3 MILLIONEN SOFORT', 0, -78, 100, { color: '#5dffa0', shadow: false, maxW: 920 }); tText('ODER 1 € PRO SEKUNDE?', 0, 70, 92, { color: '#ffd23f', shadow: false, maxW: 920 }); ctx.restore(); },
  sfx: [[0.05, 'impact'], [0.2, 'pat'], [0.35, 'pat', 1.1], [0.5, 'pat', 1.2], [0.65, 'pat', 1.3], [0.8, 'pat', 1.4], [0.98, 'cashReg'], [1.05, 'moneyRain']] });
// 2 · "Oder ein Euro pro Sekunde," — the coin on the other pedestal, spinning, +1 € ticks
Sx(1.56, { tr: 'whipR', cam: PROP(1.56, 3.64, 540, 1300, 1.35, 1.48),
  draw() { lounge(); pedestal(540, FY + 40, 1.25, () => euroCoinBig(0, -150, 130, { spin: TT * 2.4 })); for (let i = 0; i < 3; i++) popText('+1 €', 540 + (i - 1) * 220, 1020 - ((TT - 1.9 - i * 0.55) * 120), 1.9 + i * 0.55, 64, '#5dffa0'); },
  ui() { info('1 € PRO SEKUNDE', 1.7, { y: 420, bg: '#e8a92f', fg: '#1a1206' }); }, sfx: [[1.9, 'coin'], [2.45, 'coin', 1.1], [3.0, 'coin', 1.2]] });
// 3 · "einen ganzen Monat lang." — both pedestals, Kevin and Jonas walk in behind them
Sx(3.64, { tr: 'zoomOut', cam: WIDEC(3.64, 5.46),
  draw() { lounge(); kv(330, FY - 60, 0.95, { pose: [[3.64, 'hips'], [4.4, 'idle']], emo: [[3.64, 'happy']], turn: 0.25, walk: [[3.64, 1], [4.3, 0, 0.3]] }); jn(760, FY - 60, 0.95, { pose: [[3.64, 'idle'], [4.5, 'watchLook']], emo: [[3.64, 'focus']], turn: -0.25, walk: [[3.64, 1], [4.4, 0, 0.3]] });
    PED_K(300, 0.95); PED_J(780, 0.95); },
  ui() { info('EINEN MONAT LANG 📅', 3.8, { y: 420, bg: '#e8762f' }); }, sfx: [[3.7, 'footsteps'], [4.5, 'tick']] });
// 4 · "Kevin braucht keine Bedenkzeit." — Kevin, confident: arms crossed, a quick nod
Sx(5.46, { tr: 'whipL', cam: MID(5.46, 7.3), punch: [[6.4, 0.06]],
  draw() { lounge(); kv(540, FY, 1.0, { pose: [[5.46, 'armsCross'], [6.3, 'thumbsUp']], emo: [[5.46, 'smug'], [6.3, 'proud']], turn: 0.1 }); },
  ui() { info('KEINE BEDENKZEIT ⚡', 5.6, { y: 400, bg: '#2c8a5a' }); }, sfx: [[6.35, 'ting']] });
// 5 · "Drei Millionen. Fertig." — Kevin slaps his hand on the cash pallet, money flies
Sx(7.3, { tr: 'cut', cam: MID(7.3, 8.78), punch: [[7.9, 0.1]], shake: [[7.9, 14, 0.3]],
  draw() { lounge(); kv(440, FY, 1.0, { pose: [[7.3, 'explainR'], [7.75, { la: [0.12, -0.14], ra: [0.95, -0.6], hr: 'open', lean: 0.08, crouch: 0.06 }]], emo: [[7.3, 'proud']], turn: 0.35 });
    PED_K(760, 1.0); cash('k5', 7.9, 20, { x0: 500, x1: 1100 }); },
  ui() { stampMark('FERTIG!', 8.1, 540, 430, '#5dffa0', 100, -0.12); }, sfx: [[7.88, 'slam'], [7.95, 'cashReg']] });
// 6 · "Jonas nimmt die Sekunden." — Jonas picks up the coin, holds it to the light, grins
Sx(8.78, { tr: 'whipR', cam: MID(8.78, 10.34),
  draw() { lounge(); jn(540, FY, 1.0, { pose: [[8.78, 'idle'], [9.1, { la: [0.12, -0.14], ra: [1.25, -1.5], hr: 'hold' }]], emo: [[8.78, 'focus'], [9.4, 'sly']], holdR: TT > 9.15 ? holdCoin : null, turn: -0.1 }); if (TT < 9.15) PED_J(800, 0.9); },
  ui() { info('JONAS: 1 € / SEKUNDE', 8.9, { y: 400, bg: '#3b6fd4' }); }, sfx: [[9.15, 'coin'], [9.5, 'sparkle']] });
// 7 · "Aber nur unter einer Bedingung:" — finger up, leaning in
Sx(10.34, { tr: 'zoomIn', cam: CU(10.34, 12.18),
  draw() { lounge(); jn(540, FY, 1.0, { pose: [[10.34, { la: [0.12, -0.14], ra: [0.55, -2.35], hr: 'point', lean: 0.05 }], [11.3, { la: [0.4, -1.6], ra: [0.6, -2.45], hl: 'open', hr: 'point', lean: 0.07, tilt: -0.06 }]], emo: [[10.34, 'sly']], holdL: null }); },
  ui() { info('EINE BEDINGUNG ☝️', 10.5, { y: 380, bg: '#141026' }); }, sfx: [[10.45, 'tap'], [11.35, 'pop']] });
// 8 · "Der Monat ist Oktober." — the October calendar slams down, Jonas taps it
Sx(12.18, { tr: 'push', cam: PROP(12.18, 13.56, 540, 1080, 1.0, 1.06),
  draw() { lounge(); jn(300, FY + 60, 1.0, { pose: [[12.18, { la: [0.12, -0.14], ra: [1.45, -0.55], hr: 'point', lean: 0.04 }]], emo: [[12.18, 'smug']], turn: 0.4 });
    const k = sprK(12.25, 300, 12); ctx.save(); ctx.translate(700, 1060); ctx.scale(k, k); octCal(0, 0, 0.72, 0); ctx.restore(); },
  ui() { stampMark('OKTOBER', 12.5, 540, 420, '#e8762f', 96, -0.1); }, sfx: [[12.28, 'thud'], [12.5, 'stamp']] });
// 9 · "Warum ausgerechnet Oktober?" — Kevin, puzzled shrug, head tilted
Sx(13.56, { tr: 'whipL', cam: [[13.56, 540, 1120, 2.15], [15.26, 540, 1112, 2.25]],
  draw() { lounge(); kv(540, FY, 1.0, { pose: [[13.56, 'idle'], [13.75, 'shrug']], emo: [[13.56, 'confused']], tilt: 0.06 }); },
  ui() { popText('WARUM OKTOBER?', 540, 400, 13.7, 74, '#ffd23f', -0.03); }, sfx: [[13.7, 'boing']] });
// 10 · "Wirst du schon sehen." — Jonas, sly: taps the side of his nose, eyes narrow
Sx(15.26, { tr: 'cut', cam: XCU(15.26, 16.2),
  draw() { lounge(); jn(540, FY, 1.0, { pose: [[15.26, { la: [0.12, -0.14], ra: [1.85, -3.75], hr: 'point', tilt: 0.05 }]], emo: [[15.26, 'smug']] }); },
  ui() { info('😏', 15.4, { y: 420, bg: '#141026', size: 60 }); }, sfx: [[15.35, 'pizzSneak']] });

// =====================================================================  1 OCTOBER, MIDNIGHT: the seconds start
// 11 · "Am 1. Oktober um Mitternacht" — digital clock flips 23:59 -> 00:00
Sx(16.2, { tr: 'glitch', cam: PROP(16.2, 17.66, 540, 900, 1.0, 1.08),
  draw() { setJonasNight(); const on = TT > 16.95; digitalClock(540, 900, 1.25, on ? '00:00' : '23:59', on ? '#2bff88' : '#ff3b3b'); if (on) glow(540, 900, 600, '#2bff88', 0.3 * clamp(1 - (TT - 16.95) * 2)); },
  ui() { info('1. OKTOBER · MITTERNACHT', 16.3, { y: 420, bg: '#e8762f' }); }, sfx: [[16.35, 'tick'], [16.65, 'tick'], [16.95, 'alarmRing']] });
// 12 · "geht's los." — Jonas jumps up from his chair, fists up, the watch lights up
Sx(17.66, { tr: 'flash', cam: WIDEC(17.66, 18.58),
  draw() { setJonasNight(); jn(540, FY, 1.0, { pose: [[17.66, { la: [0.3, -1.4], ra: [0.3, -1.4], crouch: 0.35 }], [17.85, 'cheer']], emo: [[17.66, 'proud']], jump: [[17.66, 0], [17.85, 70, 0.18], [18.15, 0, 0.2]], extras: { watchGlow: 1 } }); confetti('c12', 17.9, 30); },
  ui() { popText("LOS GEHT'S!", 540, 420, 17.8, 90, '#2bff88', -0.04); }, sfx: [[17.85, 'whooshUp'], [17.9, 'buzzerWin']] });
// 13 · "Jede Sekunde landet ein Euro" — the banking app on his phone: +1,00 € every second
Sx(18.58, { tr: 'zoomIn', cam: PROP(18.58, 19.9, 540, 900, 1.0, 1.1),
  draw() { setJonasNight(); glow(540, 900, 600, '#2b7dff', 0.3); phoneShot(540, 900, 1.35, () => bankAppScreen(fmtEur(Math.floor(TT - 18.58) + 1), '+1 € / Sekunde'), -0.04); },
  ui() { info('JEDE SEKUNDE: +1 €', 18.7, { y: 360, bg: '#2bb36a' }); }, sfx: [[18.7, 'coin'], [19.7, 'coin', 1.1]] });
// 14 · "auf Jonas' Konto." — Jonas on his bed, phone up, coins popping out of the screen
Sx(19.9, { tr: 'slide', cam: MID(19.9, 21.26),
  draw() { setJonasNight(); jn(540, FY, 1.0, { pose: [[19.9, 'phone'], [20.6, { la: [0.5, -1.4], ra: [0.7, -2.05], hl: 'open', hr: 'hold', nod: 0.1 }]], emo: [[19.9, 'happy']], holdR: holdPhone });
    for (let i = 0; i < 4; i++) { const tt = 20.0 + i * 0.32; if (TT > tt) { const u = TT - tt; coin(600 + Math.sin(i * 2) * 80, 980 - u * 420, 26, { sx: Math.cos(u * 9) }); } } },
  ui() { monthBar('1.', Math.floor(TT - 18.58) + 1, TT); }, sfx: [[20.0, 'coin'], [20.32, 'coin', 1.1], [20.64, 'coin', 1.2], [20.96, 'coin', 1.3]] });
// 15 · "Und seine Apple Watch meldet" — the smartwatch close-up buzzing on his wrist
Sx(21.26, { tr: 'whipU', cam: PROP(21.26, 22.6, 540, 950, 1.0, 1.08), shake: [[21.5, 6, 0.8]],
  draw() { setJonasNight(); const b = Math.sin(TT * 60) * 4; watchUI(540 + b, 950, 1.3, fmtEur(Math.floor(TT - 18.58) + 1)); },
  ui() { info('BZZZ!', 21.4, { y: 360, bg: '#ff3b4a' }); }, sfx: [[21.35, 'buzzPhone'], [21.85, 'buzzPhone'], [22.35, 'buzzPhone']] });
// 16 · "jeden einzelnen." — Jonas holds up the wrist, notifications pile up beside him
Sx(22.6, { tr: 'cut', cam: MID(22.6, 24.07),
  draw() { setJonasNight(); jn(540, FY, 1.0, { pose: [[22.6, 'watchLook'], [23.4, { la: [1.1, -1.75], ra: [0.12, -0.14], hl: 'fist', tilt: -0.1 }]], emo: [[22.6, 'happy'], [23.4, 'laugh']], extras: { watchGlow: Math.abs(Math.sin(TT * 12)) } }); },
  ui() { monthBar('1.', Math.floor(TT - 18.58) + 1, TT); notifStack(740, 1180, 0.75, 8, 22.7); }, sfx: [[22.7, 'notify'], [23.1, 'notify'], [23.5, 'notify']] });
// 17 · "Nach einer Stunde" — the wall clock: one o'clock
Sx(24.07, { tr: 'spin', cam: PROP(24.07, 25.58, 540, 920, 1.0, 1.08),
  draw() { setJonasNight(); const u = clamp((TT - 24.07) / 1.2); dstClock(540, 920, 300, 0, u * 60); },
  ui() { info('NACH 1 STUNDE', 24.2, { y: 380, bg: '#141026' }); }, sfx: [[24.15, 'clockSpin'], [25.2, 'tick']] });
// 18 · "schaltet er sie stumm:" — Jonas taps the watch, a mute icon pops
Sx(25.58, { tr: 'cut', cam: CU(25.58, 26.74),
  draw() { setJonasNight(); jn(540, FY, 1.0, { pose: [[25.58, 'watchLook'], [25.9, 'watchTap']], emo: [[25.58, 'focus'], [26.2, 'calm']] }); },
  ui() { muteIcon(800, 760, 0.9, 26.05); }, sfx: [[26.05, 'click'], [26.1, 'powerDown']] });
// 19 · "3.600 Euro." — the watch face: 3.600 € in big digits, cash register
Sx(26.74, { tr: 'zoomIn', cam: PROP(26.74, 28.3, 540, 960, 1.05, 1.15), punch: [[26.85, 0.08]],
  draw() { setJonasNight(); watchUI(540, 960, 1.35, '3.600 €', { size: 82, sub: 'nach 1 Stunde' }); },
  ui() { monthBar('1.', 3600, TT); bigNumber('+3.600 €', 540, 1300, 26.9, 90, '#5dffa0'); }, sfx: [[26.85, 'cashReg']] });

// =====================================================================  KEVIN: the Porsche
// 20 · "Kevin steht währenddessen schon" — the showroom, Kevin walks in, arms spreading
Sx(28.3, { tr: 'blinds', cam: WIDEC(28.3, 29.48),
  draw() { setPorsche(); kv(540, FY, 1.0, { pose: [[28.3, 'idle'], [28.9, 'open']], emo: [[28.3, 'happy']], walk: [[28.3, 1], [28.9, 0, 0.3]] }); },
  ui() { info('WÄHRENDDESSEN …', 28.4, { y: 380, bg: '#2c8a5a' }); }, sfx: [[28.35, 'footsteps'], [28.95, 'ding']] });
// 21 · "im Porsche Zentrum." — the car under the spots, Kevin behind it, mouth open
Sx(29.48, { tr: 'push', cam: PROP(29.48, 30.78, 540, 1180, 1.0, 1.06),
  draw() { setPorsche(); kv(540, FY - 60, 0.85, { pose: [[29.48, 'headGrab']], emo: [[29.48, 'shock']], turn: 0 }); car911(540, FY + 40, 1.25, { col: '#c9ced8' }); sparkle(260, 1460, 1 + 0.2 * Math.sin(TT * 8)); },
  ui() { info('PORSCHE ZENTRUM', 29.6, { y: 380, bg: '#111318' }); }, sfx: [[29.55, 'bling'], [29.7, 'gasp']] });
// 22 · "Ein 911 Turbo S," — hero side view of the car, spots switching on one by one
Sx(30.78, { tr: 'flash', cam: PROP(30.78, 31.9, 540, 1480, 1.05, 1.12),
  draw() { setPorsche(); for (let i = 0; i < 3; i++) if (TT > 30.9 + i * 0.2) glow(300 + i * 240, 1100, 300, '#ffffff', 0.35); car911(540, FY - 40, 1.15, { col: '#c9ced8', lights: TT > 31.2 ? 1 : 0 }); },
  ui() { popText('911 TURBO S', 540, 420, 30.9, 96, '#ffffff', -0.03); }, sfx: [[30.9, 'powerOn'], [31.1, 'powerOn'], [31.3, 'engine']] });
// 23 · "voll ausgestattet:" — close on the wheel: yellow brake caliper, then the interior stitching
Sx(31.9, { tr: 'zoomIn', cam: [[31.9, 340, 1600, 2.4], [33.58, 340, 1590, 2.6]],
  draw() { setPorsche(); car911(540, FY - 40, 1.15, { col: '#c9ced8', spin: (TT - 31.9) * 1.5 }); },
  ui() { info('VOLL AUSGESTATTET ✨', 32.0, { y: 380, bg: '#ffd23f', fg: '#121216' }); }, sfx: [[32.0, 'ratchet'], [32.6, 'sparkle']] });
// 24 · "300.000 Euro." — Kevin leans on the car, the price flag slams, bills burst
Sx(33.58, { tr: 'cut', cam: [[33.58, 540, 1250, 1.15], [35.2, 540, 1240, 1.22]], punch: [[33.7, 0.1]], shake: [[33.7, 12, 0.3]],
  draw() { setPorsche(); kv(560, FY - 60, 0.95, { pose: [[33.58, 'leanCar'], [34.3, { la: [0.12, -0.14], ra: [1.3, -0.9], hr: 'hold' }]], emo: [[33.58, 'proud']], holdR: TT > 34.3 ? holdKey : null, turn: 0.1 }); car911(540, FY + 40, 1.1, { col: '#c9ced8' }); cash('k24', 33.75, 18); },
  ui() { priceFlag(540, 430, 1.0, '300.000 €', 33.7, { bg: '#ffffff' }); monthBar('1.', 6000, TT); }, sfx: [[33.7, 'cashReg'], [34.35, 'keys']] });
// 25 · "In unter drei Sekunden auf hundert!" — inside the car: Kevin at the wheel, the speedo flies to 100
Sx(35.2, { tr: 'whipR', cam: [[35.2, 540, 1080, 1.35], [37.26, 540, 1070, 1.42]], shake: [[35.3, 8, 1.8]],
  draw() { carInterior(); kv(540, FY - 120, 1.0, { pose: [[35.2, 'wheel']], emo: [[35.2, 'grin']], noLegs: true, noShadow: true, lean: [[35.2, -0.1], [35.5, 0.02, 0.6]] }); steering(540, 1480, 1.0, Math.sin(TT * 3) * 0.08); },
  ui() { speedo(790, 720, 0.55, clamp((TT - 35.35) / 2.7) * 100); popText('0 → 100 IN < 3 SEK.', 540, 360, 35.4, 64, '#ff3b3b', -0.03); }, sfx: [[35.25, 'engine'], [35.35, 'screech'], [36.2, 'whoosh']] });
// 26 · "Und du brauchst dreieinhalb Tage," — Kevin on the phone to Jonas, mocking
Sx(37.26, { tr: 'slash', cam: CU(37.26, 39.02),
  draw() { setPorsche(); car911(540, FY + 140, 0.9, { col: '#c9ced8' }); kv(540, FY, 1.0, { pose: [[37.26, 'phoneEar'], [38.2, { la: [0.6, -1.4], ra: [1.95, -3.95], hl: 'open', hr: 'hold', tilt: 0.1 }]], emo: [[37.26, 'laugh'], [38.2, 'smug']], holdR: holdPhone }); },
  ui() { info('3,5 TAGE FÜR SO EINEN 😂', 37.4, { y: 380, bg: '#2c8a5a' }); }, sfx: [[37.3, 'ringtone']] });
// 27 · "bis du dir so einen leisten kannst." — Jonas at home, the counter needs 300.000 seconds: progress bar
Sx(39.02, { tr: 'push', cam: MID(39.02, 40.7),
  draw() { setJonasNight(); jn(540, FY, 1.0, { pose: [[39.02, 'phoneEar'], [39.8, { la: [0.75, -2.15], ra: [1.95, -3.95], hl: 'fist', hr: 'hold' }]], emo: [[39.02, 'calm']], holdR: holdPhone }); },
  ui() { const u = clamp((TT - 39.1) / 1.4); ctx.save(); fillRR(140, 380, 800, 140, 30, 'rgba(8,10,22,0.85)'); tText('300.000 SEKUNDEN', 540, 420, 40, { color: '#ffffff', shadow: false }); fillRR(180, 460, 720, 34, 17, '#2a2a38'); fillRR(180, 460, 720 * u, 34, 17, '#2bff88'); tText('≈ 3,5 TAGE', 540, 477, 26, { color: '#0b0912', shadow: false }); ctx.restore(); },
  sfx: [[39.1, 'tickRun']] });

// =====================================================================  JONAS keeps earning
// 28 · "Doch Jonas gibt keinen Cent aus." — Jonas closes a shop page on his laptop and leans back, arms behind head
Sx(40.7, { tr: 'cut', cam: MID(40.7, 42.66),
  draw() { setJonasNight(); jn(540, FY, 1.0, { pose: [[40.7, { la: [0.6, -1.3], ra: [0.6, -1.3], hl: 'open', hr: 'open' }], [41.4, 'stretch']], emo: [[40.7, 'calm'], [41.4, 'happy']] }); },
  ui() { stampMark('0 € AUSGEGEBEN', 41.0, 540, 480, '#2bff88', 80, -0.08); monthBar('2.', 140000, TT); }, sfx: [[41.0, 'stamp'], [41.45, 'breath']] });
// 29 · "Er verdient einfach weiter." — the counter rolling on his monitor, Jonas sits relaxed (coins stream)
Sx(42.66, { tr: 'zoomOut', cam: WIDEC(42.66, 43.9),
  draw() { setJonasNight({ wx: 160 }); jn(540, FY, 1.0, { pose: [[42.66, 'calm']], emo: [[42.66, 'smug']], turn: 0.1 }); for (let i = 0; i < 6; i++) { const tt = 42.7 + i * 0.2; if (TT > tt) coin(300 + i * 100, 900 - (TT - tt) * 300, 22, { sx: Math.cos((TT - tt) * 8) }); } },
  ui() { monthBar('2.', 150000 + Math.floor((TT - 42.66) * 4000), TT); }, sfx: [[42.7, 'coinTicks']] });
// 30 · "Sogar beim Zähneputzen:" — the bathroom: Jonas brushing, a 2-minute stopwatch
Sx(43.9, { tr: 'whipL', cam: MID(43.9, 45.42),
  draw() { setBath(); jn(540, FY, 1.0, { pose: [[43.9, 'brush'], [44.2, { la: [0.12, -0.14], ra: [1.82, -3.95], hr: 'hold' }], [44.5, 'brush'], [44.8, { la: [0.12, -0.14], ra: [1.82, -3.95], hr: 'hold' }], [45.1, 'brush']], emo: [[43.9, 'happy']], holdR: toothbrush }); sinkFG(540, FY + 90, 1.0); stopwatch2(870, 760, 0.6, clamp((TT - 43.9) / 1.5)); },
  ui() { info('BEIM ZÄHNEPUTZEN 🪥', 44.0, { y: 380, bg: '#3fa9ff' }); }, sfx: [[44.0, 'eraser', 1.4]] });
// 31 · "120 Euro." — +120 € pops off the mirror, foam smile
Sx(45.42, { tr: 'cut', cam: CU(45.42, 46.78), punch: [[45.5, 0.08]],
  draw() { setBath(); jn(540, FY, 1.0, { pose: [[45.42, { la: [0.12, -0.14], ra: [0.7, -1.9], hr: 'thumb' }]], emo: [[45.42, 'grin']] }); },
  ui() { bigNumber('+120 €', 540, 430, 45.5, 110, '#5dffa0', '2 Minuten = 120 Sekunden'); }, sfx: [[45.5, 'cashReg']] });
// 32 · "Nach einer Woche" — the October calendar: days 1–7 crossed off one after another
Sx(46.78, { tr: 'push', cam: PROP(46.78, 47.94, 540, 960, 1.0, 1.06),
  draw() { setJonasNight(); octCal(540, 960, 1.05, Math.floor(clamp((TT - 46.8) / 1.0) * 7), { hi: 7 }); },
  ui() { info('NACH 1 WOCHE', 46.9, { y: 330, bg: '#e8762f' }); }, sfx: [[46.85, 'pencil'], [47.2, 'pencil'], [47.55, 'pencil']] });
// 33 · "hat er schon über 600.000 Euro." — Jonas dancing with the watch up, big counter, bill rain
Sx(47.94, { tr: 'flash', cam: [[47.94, 540, 1180, 1.3], [50.0, 540, 1170, 1.38]],
  draw() { setJonasNight(); jn(540, FY, 1.0, { pose: [[47.94, 'cheer'], [48.5, { la: [2.3, 0.5], ra: [0.6, -1.6], hl: 'fist', hr: 'fist', crouch: 0.12 }], [48.9, 'cheer'], [49.3, { la: [0.6, -1.6], ra: [2.3, 0.5], hl: 'fist', hr: 'fist', crouch: 0.12 }]], emo: [[47.94, 'proud']], extras: { watchGlow: 1 } }); cash('j33', 48.1, 26); },
  ui() { moneyCounter(540, 470, 0.95, fmtEur(lerp(86400, 604800, EZ.o3(clamp((TT - 48.0) / 1.4)))), 'JONAS · NACH 7 TAGEN'); }, sfx: [[48.1, 'moneyRain', 1.6], [49.4, 'cashReg']] });

// =====================================================================  KEVIN at the Adlon
// 34 · "Kevin feiert trotzdem:" — champagne pops in the suite, Kevin raises the glass
Sx(50.0, { tr: 'ink', cam: MID(50.0, 51.4),
  draw() { setAdlon(); kv(540, FY, 1.0, { pose: [[50.0, 'idle'], [50.3, 'toast']], emo: [[50.0, 'proud']], holdR: holdGlass }); if (TT > 50.3) confetti('k34', 50.3, 30); },
  ui() { popText('PARTY!', 540, 400, 50.3, 90, '#ffd23f', -0.05); }, sfx: [[50.25, 'canOpen'], [50.4, 'glassClink']] });
// 35 · "ein Wochenende in der" — the 911 pulls up in front of the Brandenburg Gate at night
Sx(51.4, { tr: 'whipR', cam: PROP(51.4, 53.0, 540, 1330, 1.1, 1.16),
  draw() { setBerlinNight(); const u = EZ.o3(clamp((TT - 51.4) / 1.1)); car911(lerp(-400, 540, u), FY + 40, 0.95, { col: '#c9ced8', lights: 1, spin: (1 - u) * 20, flip: 0 }); },
  ui() { info('BERLIN 🌙', 51.5, { y: 380, bg: '#141026' }); }, sfx: [[51.45, 'engine'], [52.4, 'skid']] });
// 36 · "Präsidentensuite im Hotel Adlon in Berlin." — the suite: Kevin throws his arms open at the window
Sx(53.0, { tr: 'zoomOut', cam: WIDEC(53.0, 54.64),
  draw() { setAdlon(); kv(540, FY, 1.0, { pose: [[53.0, 'idle'], [53.3, 'stretch'], [54.1, 'open']], emo: [[53.0, 'happy']], turn: 0 }); },
  ui() { info('PRÄSIDENTENSUITE · HOTEL ADLON', 53.1, { y: 380, bg: '#9a2a34', size: 46 }); }, sfx: [[53.1, 'choir']] });
// 37 · "20.000 Euro." — price flag; Kevin flops back onto the bed laughing
Sx(54.64, { tr: 'cut', cam: MID(54.64, 55.92), punch: [[54.75, 0.08]],
  draw() { setAdlon(); suiteBed(540, FY + 40, 0.9); kv(540, FY - 10, 1.0, { pose: [[54.64, 'laugh']], emo: [[54.64, 'laugh']], lean: [[54.64, 0], [55.0, -0.18, 0.4]] }); },
  ui() { priceFlag(540, 430, 1.0, '20.000 €', 54.75, { bg: '#ffd23f' }); monthBar('10.', 864000, TT); }, sfx: [[54.75, 'cashReg']] });
// 38 · "Entspann dich." — Kevin calls Jonas, relaxed, hand behind head
Sx(55.92, { tr: 'whipL', cam: CU(55.92, 56.66),
  draw() { setAdlon(); kv(540, FY, 1.0, { pose: [[55.92, { la: [2.5, 1.6], ra: [1.95, -3.95], hl: 'open', hr: 'hold', tilt: 0.12, lean: -0.04 }]], emo: [[55.92, 'calm']], holdR: holdPhone }); },
  sfx: [[56.0, 'phoneTap']] });
// 39 · "Ein Oktober hat 31 Tage." — the calendar again, the 31 circled
Sx(56.66, { tr: 'push', cam: PROP(56.66, 58.9, 540, 960, 1.0, 1.06),
  draw() { setAdlon(); octCal(540, 960, 1.05, 0, { hi: TT > 57.6 ? 31 : 0 }); },
  ui() { if (TT > 57.6) popText('31 TAGE', 540, 1420 - 100, 57.6, 80, '#e8762f'); }, sfx: [[57.65, 'pop'], [57.7, 'pencil']] });
// 40 · "Das sind nur" — the sum: 31 × 86.400 =
Sx(58.9, { tr: 'cut', cam: PROP(58.9, 60.7, 540, 960, 1.0, 1.04),
  draw() { setLounge(); dim(0.35); },
  ui() { mathLine(59.0, [['31', '#e8762f', 120], ['×', '#ffffff', 100], ['86.400 €', '#5dffa0', 110]], 800); popText('(1 Tag = 86.400 Sekunden)', 540, 900, 59.9, 40, '#cfd8ea'); }, sfx: [[59.0, 'pop'], [59.28, 'pop', 1.1], [59.56, 'pop', 1.2]] });
// 41 · "2.678.400 Euro." — the result, and Kevin's account beside it (still ahead)
Sx(60.7, { tr: 'zoomIn', cam: PROP(60.7, 62.6, 540, 960, 1.0, 1.05), punch: [[60.85, 0.06]],
  draw() { setLounge(); dim(0.35); },
  ui() { bigNumber('2.678.400 €', 540, 640, 60.8, 110, '#5dffa0', 'JONAS · MAXIMAL');
    if (TT > 61.5) kontoCard(540, 1000, 1.0, 'KEVIN', '2.680.000 €', '#2c8a5a', { rot: 0.02 }); },
  sfx: [[60.85, 'cashReg'], [61.55, 'cardIn']] });
// 42 · "Ich hab immer noch mehr." — Kevin in the suite, smug, toasting the camera
Sx(62.6, { tr: 'whipR', cam: CU(62.6, 63.72),
  draw() { setAdlon(); kv(540, FY, 1.0, { pose: [[62.6, 'toast']], emo: [[62.6, 'smug']], holdR: holdGlass, tilt: -0.05 }); },
  ui() { info('IMMER NOCH MEHR 😎', 62.7, { y: 380, bg: '#2c8a5a' }); }, sfx: [[62.7, 'glassClink']] });

// =====================================================================  THE NIGHT OF 25 OCTOBER
// 43 · "Dann kommt die Nacht zum 25. Oktober." — calendar: 25 circled under a moon
Sx(63.72, { tr: 'ink', cam: PROP(63.72, 65.0, 540, 960, 1.0, 1.06),
  draw() { setJonasNight(); octCal(540, 1000, 1.0, 24, { hi: 25 }); circ(840, 520, 60, '#f6f2dc'); },
  ui() { info('25. OKTOBER 🌙', 63.85, { y: 360, bg: '#141026' }); }, sfx: [[63.8, 'dun']] });
// 44 · "…Oktober." — the city at night, the Adlon window lit, crickets
Sx(65.0, { tr: 'cut', cam: PROP(65.0, 66.26, 540, 1330, 1.1, 1.16),
  draw() { setBerlinNight(); car911(540, FY - 40, 1.0, { col: '#c9ced8' }); },
  sfx: [[65.05, 'crickets']] });
// 45 · "Kevin schläft." — Kevin asleep in the big bed, hugging the pillow, Zzz
Sx(66.26, { tr: 'cut', cam: PROP(66.26, 67.3, 500, 1470, 1.25, 1.32),
  draw() { setAdlon(); dim(0.45, '10,10,40'); sideBed(540, FY + 40, 1.0); kv(820, FY - 135, 0.9, { pose: [[66.26, 'sleep']], emo: [[66.26, 'calm']], lie: -Math.PI / 2, noShadow: true }); blanket(540, FY + 40, 1.0); zzz(220, 1120, 66.3); },
  sfx: [[66.3, 'snore']] });
// 46 · "Und um drei Uhr" — the clock: 2:59 -> 3:00
Sx(67.3, { tr: 'zoomIn', cam: PROP(67.3, 68.54, 540, 920, 1.0, 1.08),
  draw() { setJonasNight(); dimGlow(); const u = clamp((TT - 67.3) / 0.8); dstClock(540, 920, 300, 2, 59 + u); },
  ui() { info('03:00 UHR', 67.4, { y: 360, bg: '#141026' }); }, sfx: [[67.35, 'tick'], [67.7, 'tick'], [68.1, 'alarmRing']] });
// 47 · "wird die Uhr auf zwei zurückgestellt." — the hands spin backwards, 03:00 -> 02:00, rewind
Sx(68.54, { tr: 'glitch', cam: PROP(68.54, 70.28, 540, 920, 1.08, 1.0), shake: [[68.6, 10, 0.8]],
  draw() { setJonasNight(); dimGlow(); const u = EZ.io(clamp((TT - 68.6) / 1.2)); dstClock(540, 920, 300, 3 - u, 60 - u * 60 + (u >= 1 ? 0 : 0)); },
  ui() { const on = TT > 69.8; digitalClock(540, 1320, 0.7, on ? '02:00' : '03:00', on ? '#2bff88' : '#ff3b3b'); if (TT > 68.6 && TT < 69.8) tText('◀◀', 540, 400, 90, { color: '#ffffff', stroke: '#0b0912', strokeW: 14 }); }, sfx: [[68.6, 'tapeRewind'], [69.8, 'ding']] });
// 48 · "Eine Stunde mehr." — +1 STUNDE stamped huge
Sx(70.28, { tr: 'flash', cam: PROP(70.28, 71.62, 540, 960, 1.0, 1.06), punch: [[70.4, 0.1]],
  draw() { setJonasNight(); dim(0.4); dstClock(540, 1000, 220, 2, 0); },
  ui() { bigNumber('+1 STUNDE', 540, 520, 70.35, 120, '#ffd23f'); }, sfx: [[70.35, 'impact']] });
// 49 · "Für Kevin: eine Stunde mehr Schlaf." — Kevin turns over in bed, smiling in his sleep
Sx(71.62, { tr: 'whipL', cam: PROP(71.62, 73.76, 500, 1470, 1.3, 1.38),
  draw() { setAdlon(); dim(0.45, '10,10,40'); sideBed(540, FY + 40, 1.0); kv(820, FY - 135, 0.9, { pose: [[71.62, 'sleep'], [72.4, { la: [1.2, -2.2], ra: [0.2, -0.3] }]], emo: [[71.62, 'calm'], [72.4, 'happy']], lie: -Math.PI / 2, noShadow: true }); blanket(540, FY + 40, 1.0); zzz(220, 1120, 71.7); },
  ui() { info('KEVIN: +1 STUNDE SCHLAF 😴', 71.7, { y: 380, bg: '#2c8a5a', size: 46 }); }, sfx: [[71.7, 'snore']] });
// 50 · "Für Jonas:" — Jonas wide awake at his desk at 2 a.m., grinning in the monitor glow
Sx(73.76, { tr: 'whipR', cam: MID(73.76, 75.1),
  draw() { setJonasNight(); jn(540, FY, 1.0, { pose: [[73.76, 'watchLook'], [74.4, 'watchShow']], emo: [[73.76, 'sly']], extras: { watchGlow: 1 } }); },
  ui() { info('JONAS: HELLWACH 👀', 73.85, { y: 380, bg: '#3b6fd4' }); }, sfx: [[73.85, 'pizzSneak']] });
// 51 · "3.600 Euro." — the extra hour pays: +3.600 € on the watch, bills rain
Sx(75.1, { tr: 'zoomIn', cam: PROP(75.1, 76.44, 540, 960, 1.05, 1.15), punch: [[75.2, 0.08]],
  draw() { setJonasNight(); watchUI(540, 960, 1.35, '+3.600 €', { size: 90, sub: 'die Extra-Stunde', col: '#ffd23f' }); cash('j51', 75.2, 22); },
  ui() { monthBar('25.', 2073600 + 3600, TT); }, sfx: [[75.2, 'cashCannon']] });
// 52 · "Deshalb Oktober." — Jonas taps the 25 on the calendar, winks
Sx(76.44, { tr: 'cut', cam: CU(76.44, 77.58),
  draw() { setJonasNight(); jn(540, FY, 1.0, { pose: [[76.44, { la: [0.12, -0.14], ra: [1.85, -3.75], hr: 'point', tilt: 0.06 }]], emo: [[76.44, 'sly']] }); },
  ui() { stampMark('DESHALB OKTOBER', 76.55, 540, 420, '#e8762f', 72, -0.08); }, sfx: [[76.55, 'stamp']] });

// =====================================================================  1 NOVEMBER: the comparison
// 53 · "Am 1. November um Mitternacht" — fireworks over the Gate, the clock hits 00:00
Sx(77.58, { tr: 'flash', cam: PROP(77.58, 79.0, 540, 1050, 1.0, 1.06),
  draw() { setBerlinNight({ fireworks: 77.7 }); },
  ui() { digitalClock(540, 520, 0.8, '00:00', '#ffd23f'); info('1. NOVEMBER', 77.7, { y: 340, bg: '#141026' }); }, sfx: [[77.7, 'boom'], [78.2, 'boom']] });
// 54 · "vergleichen sie ihre Konten." — both meet in front of the 911, face to face
Sx(79.0, { tr: 'zoomOut', cam: WIDEC(79.0, 80.36),
  draw() { setBerlinNight({ fireworks: 78.6 }); car911(540, FY + 20, 0.85, { col: '#c9ced8', lights: 1 }); kv(330, FY, 1.0, { pose: [[79.0, 'hips']], emo: [[79.0, 'smug']], turn: 0.4, walk: [[79.0, 1], [79.6, 0, 0.3]] }); jn(750, FY, 1.0, { pose: [[79.0, 'idle'], [79.6, 'watchLook']], emo: [[79.0, 'calm']], turn: -0.4, walk: [[79.0, 1], [79.6, 0, 0.3]] }); },
  ui() { info('ABRECHNUNG ⚖️', 79.1, { y: 360, bg: '#e8762f' }); }, sfx: [[79.05, 'footsteps']] });
// 55 · "Jonas hält ihm die Apple Watch hin:" — Jonas holds his wrist out to Kevin
Sx(80.36, { tr: 'cut', cam: MID(80.36, 82.04),
  draw() { setBerlinNight(); kv(320, FY, 1.0, { pose: [[80.36, 'hips'], [81.2, 'armsCross']], emo: [[80.36, 'smug']], turn: 0.45 }); jn(760, FY, 1.0, { pose: [[80.36, 'idle'], [80.6, { la: [1.62, -0.5], ra: [0.12, -0.14], hl: 'fist', lean: 0.05 }]], emo: [[80.36, 'proud']], turn: -0.45, extras: { watchGlow: 1 } }); },
  sfx: [[80.65, 'whoosh'], [80.9, 'notify']] });
// 56 · "2.682.000 Euro." — the watch face fills the screen: 2.682.000 €
Sx(82.04, { tr: 'zoomIn', cam: PROP(82.04, 83.5, 540, 960, 1.05, 1.16), punch: [[82.15, 0.1]],
  draw() { setBerlinNight(); dim(0.35); watchUI(540, 960, 1.4, '2.682.000 €', { size: 66, sub: '31 Tage + 1 Stunde' }); },
  ui() { info('JONAS', 82.15, { y: 330, bg: '#3b6fd4' }); }, sfx: [[82.15, 'cashReg'], [82.3, 'sparkle']] });
// 57 · "…Euro." — Jonas, proud, the total on his card
Sx(83.5, { tr: 'cut', cam: CU(83.5, 85.0, 540),
  draw() { setBerlinNight(); jn(540, FY, 1.0, { pose: [[83.5, 'watchShow'], [84.2, 'hips']], emo: [[83.5, 'proud']], turn: -0.2 }); },
  ui() { kontoCard(540, 430, 0.95, 'JONAS', '2.682.000 €', '#3b6fd4'); }, sfx: [[83.6, 'cardIn']] });
// 58 · "Kevin lacht." — Kevin bursts out laughing, bending over
Sx(85.0, { tr: 'whipL', cam: CU(85.0, 85.78),
  draw() { setBerlinNight(); kv(540, FY, 1.0, { pose: [[85.0, 'laugh']], emo: [[85.0, 'laugh']], tilt: [[85.0, 0], [85.3, 0.12, 0.2]] }); },
  sfx: [[85.05, 'pat']] });
// 59 · "Und ich hab immer noch fast 2,7 Millionen!" — Kevin points at himself, his card pops up
Sx(85.78, { tr: 'push', cam: MID(85.78, 87.14),
  draw() { setBerlinNight(); kv(540, FY, 1.0, { pose: [[85.78, { la: [0.75, -2.15], ra: [0.55, -2.6], hl: 'fist', hr: 'point', lean: -0.04 }], [86.6, 'hips']], emo: [[85.78, 'proud']] }); },
  ui() { kontoCard(540, 430, 0.95, 'KEVIN', 'FAST 2,7 MIO.', '#2c8a5a'); }, sfx: [[85.9, 'cardIn']] });
// 60 · "…Millionen!" — both cards side by side
Sx(87.14, { tr: 'cut', cam: WIDEC(87.14, 88.76),
  draw() { setBerlinNight(); car911(540, FY + 20, 0.85, { col: '#c9ced8', lights: 1 }); kv(330, FY, 1.0, { pose: [[87.14, 'cheer']], emo: [[87.14, 'laugh']], turn: 0.3 }); jn(750, FY, 1.0, { pose: [[87.14, 'armsCross']], emo: [[87.14, 'calm']], turn: -0.4 }); },
  ui() { kontoCard(300, 420, 0.62, 'KEVIN', 'FAST 2,7 MIO.', '#2c8a5a', { rot: -0.04 }); kontoCard(780, 420, 0.62, 'JONAS', '2.682.000 €', '#3b6fd4', { rot: 0.04 }); }, sfx: [[87.2, 'buzzerWin']] });
// 61 · "Fast." — Jonas, deadpan, one eyebrow up: hard punch-in
Sx(88.76, { tr: 'cut', cam: XCU(88.76, 89.42), punch: [[88.8, 0.14]],
  draw() { setBerlinNight(); jn(540, FY, 1.0, { pose: [[88.76, 'armsCross']], emo: [[88.76, 'smug']], tilt: -0.05 }); },
  ui() { popText('FAST.', 540, 420, 88.82, 130, '#ff3b4a', -0.04); }, sfx: [[88.8, 'dun'], [88.82, 'recordScratch']] });
// 62 · "Wer hat am Ende mehr?" — both cards with a big question mark between them
Sx(89.42, { tr: 'zoomOut', cam: WIDEC(89.42, 91.3),
  draw() { setBerlinNight(); car911(540, FY + 20, 0.85, { col: '#c9ced8', lights: 1 }); kv(330, FY, 1.0, { pose: [[89.42, 'headGrab']], emo: [[89.42, 'realize']], turn: 0.35 }); jn(750, FY, 1.0, { pose: [[89.42, 'keys']], emo: [[89.42, 'sly']], turn: -0.4, holdR: holdKey }); },
  ui() { kontoCard(300, 420, 0.62, 'KEVIN', '3 MIO. − 320.000', '#2c8a5a', { rot: -0.04, size: 54 }); kontoCard(780, 420, 0.62, 'JONAS', '2.682.000 €', '#3b6fd4', { rot: 0.04 }); popText('?', 540, 640, 89.55, 180, '#ffd23f'); },
  sfx: [[89.5, 'sting']] });

function dimGlow() { dim(0.25, '10,10,40'); }
function dim(a = 0.35, c = '0,0,0') { ctx.fillStyle = `rgba(${c},${a})`; ctx.fillRect(-700, -400, 2500, 2900); }
