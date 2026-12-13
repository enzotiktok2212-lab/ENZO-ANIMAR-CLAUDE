// =====================================================================
//  shots.js — "Jonas spart 10 Jahre, Kevin 37" (DE). ~85 shots of ~1.5 s on the voice (127.9 s).
//  Kevin (green hoodie, black beanie) laughs at saving, starts at 30; Jonas (blue crew sweater, glasses) saves 20–30, then stops.
//  Both age on screen (AGE in spar.js: grey hair, wrinkles, Kevin's grey beard). Every shot: one clear action, centred.
//  Times come from the words: WS(i) = start of word i (voice/words_asr.json, see data.js).
// =====================================================================
const WS = (i) => WORDS[i].s;
const kv = (x, y, s, T = {}) => char('kevin', x, y, s, T);
const jn = (x, y, s, T = {}) => char('jonas', x, y, s, T);
function Sx(t0, o) { S(t0, { raise: 0, lift: 0, ...o }); }
// cameras (world point at screen centre, zoom). Characters stand on FY (s = 1): head ≈ FY - 645, hips ≈ FY - 330
const WIDEC = (t0, t1, x = 540) => [[t0, x, 1262, 1.02], [t1, x, 1246, 1.16]];
const MID = (t0, t1, x = 540) => [[t0, x, 1150, 1.5], [t1, x, 1136, 1.7]];
const CU = (t0, t1, x = 540) => [[t0, x, 1068, 2.2], [t1, x, 1056, 2.44]];
const XCU = (t0, t1, x = 540) => [[t0, x, 1050, 2.6], [t1, x, 1046, 2.72]];
const PROP = (t0, t1, x = 540, y = 960, z0 = 1.0, z1 = 1.08) => [[t0, x, y, z0], [t1, x, y - 10, z1 + (z1 - z0) * 0.8 + 0.04]];
const TWO = (t0, t1, x = 540) => [[t0, x, 1190, 1.22], [t1, x, 1180, 1.34]];
const PUSH = (t0, t1, x0, y0, z0, x1, y1, z1) => [[t0, x0, y0, z0], [t1, x1, y1, z1]];
function popText(str, x, y, t0, size, col, rot = 0, rise = 0) { if (TT < t0) return; const k = springEase(TT - t0, 320, 12); ctx.save(); ctx.translate(x, y - (TT - t0) * rise); ctx.rotate(rot); ctx.scale(k, k); tText(str, 0, 0, size, { color: col, stroke: '#0b0912', strokeW: size * 0.2, maxW: 980 }); ctx.restore(); }
function info(str, t0, o = {}) { sticker(str, o.x ?? 540, o.y ?? 400, t0, { bg: o.bg ?? '#141026', fg: o.fg, size: o.size ?? 54, rot: o.rot ?? -0.03 }); }
function bigNumber(str, x, y, t0, size, col, sub) { if (TT < t0) return; const k = sprK(t0, 300, 12); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); glow(0, 0, size * 3, col, 0.35); tText(str, 0, 0, size, { color: col, stroke: '#0b0912', strokeW: size * 0.14, maxW: 980 }); if (sub) tText(sub, 0, size * 0.85, size * 0.36, { color: '#ffffff', stroke: '#0b0912', strokeW: 10, maxW: 900 }); ctx.restore(); }
function countUp(t0, t1, v0, v1) { return lerp(v0, v1, EZ.o3(clamp((TT - t0) / (t1 - t0)))); }
const cash = (seed, t0, n = 22, o = {}) => { if (TT > t0) billRain(seed, t0, n, { spread: 2.2, ...o }); };
const holdPhone = (side) => { ctx.save(); ctx.rotate(-0.15 * side); fillRR(-30, -10, 60, 110, 12, '#111'); fillRR(-25, -4, 50, 96, 8, '#1f6fff'); ctx.restore(); };
const holdPhoneNew = (side) => { ctx.save(); ctx.rotate(-0.15 * side); fillRR(-32, -10, 64, 116, 14, '#e8e2d6'); fillRR(-27, -4, 54, 102, 10, '#2a2a33'); circ(-12, 8, 6, '#111'); circ(4, 8, 6, '#111'); ctx.restore(); };
const holdBaby = () => babyBundle(30, 10, 0.75);
const holdCocktail = () => cocktail(0, 40, 0.55);
const holdBill = () => { ctx.save(); ctx.rotate(0.2); bill(0, 50, 120, 0.1); ctx.restore(); };
const holdKeysSmall = () => { line(0, 10, 0, 34, 3, '#c9ced8'); circ(0, 42, 10, '#ffd23f'); };
function mathLine(t0, parts, y = 760) {   // a sum building up term by term
  const gap = 30, sizes = parts.map((p) => p[2] ?? 70), ws = parts.map((p, i) => textW(p[0], sizes[i]));
  let x = 540 - (ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1)) / 2;
  parts.forEach(([str, col, size], i) => { const tt = t0 + i * 0.28; if (TT >= tt) { const k = springEase(TT - tt, 360, 13); ctx.save(); ctx.translate(x + ws[i] / 2, y); ctx.scale(k, k); tText(str, 0, 0, sizes[i], { color: col ?? '#ffffff', stroke: '#0b0912', strokeW: sizes[i] * 0.16 }); ctx.restore(); } x += ws[i] + gap; });
}
// ---- entrance animations: every prop below enters its shot (staggered 0.1 s, in drawing order) with its own move; score.js gives each a sound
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
deskSetup = entWrap(deskSetup, 'rise'); coinTower = entWrap(coinTower, 'rise'); crashChart = entWrap(crashChart, 'pop'); newsTV = entWrap(newsTV, 'drop');
gardenChair = entWrap(gardenChair, 'rise'); phoneShot = entWrap(phoneShot, 'rise'); kontoCard = entWrap(kontoCard, 'swing'); giftBox = entWrap(giftBox, 'drop');
compactCar = entWrap(compactCar, 'drive'); lounger = entWrap(lounger, 'rise'); sofa = entWrap(sofa, 'rise'); bicycle = entWrap(bicycle, 'drive');
// money piles (bills stacked bit by bit) for the "eingezahlt" shots
function billStack(x, y, s, n, t0, col = '#2e8a4a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadowEll(0, 6, 200, 24, 0.4);
  for (let j = 0; j < n; j++) { const tt = t0 + j * 0.035; if (TT < tt) continue; const u = EZ.o3(clamp((TT - tt) / 0.22)), r = Math.floor(j / 3), c = j % 3;
    const bx = -110 + c * 74 + (r % 2) * 6, by = -40 - r * 34 - (1 - u) * 500; ctx.save(); ctx.translate(bx + 33, by + 17); ctx.rotate((1 - u) * (c % 2 ? 0.8 : -0.8)); ctx.translate(-33, -17);
    fillRR(0, 0, 70, 34, 4, col); fillRR(2, 2, 66, 14, 3, '#63d17e'); fillRR(28, 0, 14, 34, 2, '#f2e9d0'); ctx.restore(); }
  ctx.restore();
}
// the gap arrow between the two towers
function gapArrow(x, y0, y1, txt, t0, col = '#ff5a5a') { if (TT < t0) return; const k = sprK(t0); ctx.save(); ctx.globalAlpha = k; line(x, y0, x, y1, 8, col); poly([[x - 22, y1 + 10], [x + 22, y1 + 10], [x, y1 + 40]], col); poly([[x - 22, y0 - 10], [x + 22, y0 - 10], [x, y0 - 40]], col);
  ctx.translate(x, (y0 + y1) / 2); ctx.scale(k, k); fillRR(-130, -40, 260, 80, 20, '#141026'); tText(txt, 0, 2, 46, { color: col, shadow: false, maxW: 240 }); ctx.restore(); }
// the hook title card (first frame carries the hook)
function hookCard(t0) { const k = 1 + 0.03 * Math.sin(TT * 6); ctx.save(); ctx.translate(540, 480); ctx.scale(k, k); ctx.rotate(-0.03);
  fillRR(-480, -160, 960, 320, 40, 'rgba(10,14,30,0.94)'); tText('10 JAHRE GESPART', 0, -64, 86, { color: '#8fb6ff', shadow: false, maxW: 900 }); tText('VS. 37 JAHRE', 0, 66, 92, { color: '#5dffa0', shadow: false, maxW: 900 }); ctx.restore(); }
const PV = (v) => v.map((y, i) => [i / (v.length - 1), y]);
function zzz(x, y, t0) { for (let i = 0; i < 3; i++) { const u = ((TT - t0) * 0.7 + i / 3) % 1; if (TT < t0) return; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); tText('Z', x + u * 80 + i * 10, y - u * 220, 44 + i * 14, { color: '#ffffff', stroke: '#2a4677', strokeW: 8 }); ctx.restore(); } }
const SPAR_OPA = (t0, x = 540, y = 520) => stampMark('SPAR-OPA 👴', t0, x, y, '#ffd23f', 96, -0.1);

// =====================================================================  HOOK
// 1 · "Jonas spart zehn Jahre." — Jonas (20) next to his short tower of coins: 10 Jahre
Sx(0.0, { tr: 'cut', cam: [[0, 540, 1180, 2.4], [0.2, 540, 1200, 1.2], [WS(4), 540, 1190, 1.28]], shake: [[0.2, 16, 0.3]],
  draw() { setYears(); jn(400, FY, 1.0, { pose: [[0, 'calm'], [0.6, 'explainR']], emo: [[0, 'calm'], [0.6, 'happy']], turn: 0.25 }); coinTower(780, FY + 10, 12000, 50000, '#d9a62a', 'JONAS', { h: 700 }); },
  ui() { hookCard(0); }, sfx: [[0.05, 'impact'], [0.4, 'coinPour']] });
// 2 · "Kevin siebenunddreißig." — Kevin (20), cocky, with his 37 tally
Sx(WS(4) - 0.05, { tr: 'whipR', cam: MID(WS(4), WS(6), 540),
  draw() { setYears(); kv(540, FY, 1.0, { pose: [[WS(4), 'armsCross'], [WS(5), 'count']], emo: [[WS(4), 'smug']], turn: 0.05 }); },
  ui() { bigNumber('37 JAHRE', 540, 470, WS(5), 120, '#5dffa0'); }, sfx: [[WS(5), 'stamp']] });
// 3 · "Kevin zahlt fast viermal so viel ein." — two money piles: 12.000 vs 44.400, Kevin's grows four times as high
Sx(WS(6) - 0.05, { tr: 'zoomOut', cam: PROP(WS(6), WS(13), 540, 1330, 1.12, 1.18),
  draw() { setYears(); billStack(330, FY - 40, 1.45, 9, WS(6) + 0.1, '#3b6fd4'); billStack(750, FY - 40, 1.45, 36, WS(7), '#2e8a4a');
    popText('12.000 €', 330, FY - 300, WS(6) + 0.3, 66, '#8fb6ff'); popText('44.400 €', 750, FY - 700, WS(9), 72, '#5dffa0'); popText('×4', 540, FY - 560, WS(9) + 0.2, 130, '#ffd23f', -0.1); },
  ui() { info('EINGEZAHLT', WS(6) + 0.1, { y: 420 }); }, sfx: [[WS(9), 'cashReg'], [WS(7), 'paperPile']] });
// 4 · "Und verliert trotzdem." — Kevin's face falls; the red stamp
Sx(WS(13) - 0.05, { tr: 'glitch', cam: CU(WS(13), WS(16)), punch: [[WS(15), 0.12]], shake: [[WS(15), 18, 0.35]],
  draw() { setYears(); kv(540, FY, 1.0, { pose: [[WS(13), 'idle'], [WS(15), 'headGrab']], emo: [[WS(13), 'confused'], [WS(15), 'shock']] }); },
  ui() { stampMark('VERLIERT', WS(15), 540, 430, '#ff2e4d', 110, -0.12); }, sfx: [[WS(15), 'shockHit']] });
// 5 · "Gegen einen, der mit 30 aufgehört hat." — Jonas (30) leans back in a chair, a STOP sign over his plan
Sx(WS(16) - 0.05, { tr: 'whipL', cam: MID(WS(16), WS(23), 540),
  draw() { setLoft(); jnA(540, FY, 1.0, 30, { pose: [[WS(16), 'armsCross'], [WS(20), 'thumbsUp']], emo: [[WS(16), 'calm'], [WS(20), 'proud']] }); },
  ui() { info('STOPP MIT 30 ✋', WS(19), { y: 420, bg: '#e8762f' }); }, sfx: [[WS(20), 'ting']] });
// 6 · "Und das Bitterste kommt erst am Ende." — Kevin (67) alone, dark, staring at his phone; the teaser
Sx(WS(23) - 0.05, { tr: 'iris', cam: CU(WS(23), WS(30)), tense: 1,
  draw() { setCrashRoom(); kvA(540, FY, 1.0, 67, { pose: [[WS(23), 'phone']], emo: [[WS(23), 'sad']], holdR: holdPhone }); },
  ui() { info('DAS BITTERSTE KOMMT AM ENDE…', WS(25), { y: 420, bg: '#6a0e1a', size: 46 }); }, sfx: [[WS(25), 'dun']] });

// =====================================================================  AGE 20
// 7 · "Beide sind 20." — both walk into Jonas' first flat
Sx(WS(30) - 0.05, { tr: 'flash', cam: WIDEC(WS(30), WS(33)),
  draw() { setDorm(); kv(330, FY - 40, 0.95, { pose: [[WS(30), 'hips'], [WS(32), 'wave']], emo: [[WS(30), 'grin']], turn: 0.25, walk: [[WS(30), 1], [WS(31) + 0.3, 0, 0.3]] }); jn(760, FY - 40, 0.95, { pose: [[WS(30), 'idle'], [WS(32), 'wave']], emo: [[WS(30), 'happy']], turn: -0.25, walk: [[WS(30), 1], [WS(31) + 0.4, 0, 0.3]] }); },
  ui() { ageTag('MIT 20', WS(31)); }, sfx: [[WS(30), 'footsteps'], [WS(32), 'stamp']] });
// 8 · "Jonas legt 100 Euro im Monat" — Jonas at his laptop, presses START; a 100-euro bill flies into the screen
Sx(WS(33) - 0.05, { tr: 'whipR', cam: [[WS(33), 600, 1180, 1.3], [WS(39), 600, 1170, 1.42]],
  draw() { setDorm(); jn(400, FY, 1.0, { pose: [[WS(33), 'pointR'], [WS(36), 'pressR']], emo: [[WS(33), 'focus'], [WS(37), 'happy']], turn: 0.3 }); deskSetup(800, FY - 200, 0.85, () => brokerScreen({ done: TT > WS(37) }));
    if (TT > WS(35)) { const u = clamp((TT - WS(35)) / 0.6); ctx.save(); ctx.translate(lerp(380, 780, u), lerp(FY - 700, FY - 360, u)); ctx.rotate(u * 4); ctx.scale(1 - u * 0.6, 1 - u * 0.6); bill(0, 0, 160, 0); ctx.restore(); } },
  ui() { info('100 € / MONAT', WS(35), { y: 420, bg: '#2c8a5a' }); }, sfx: [[WS(36), 'click'], [WS(37), 'coin']] });
// 9 · "in einen ETF auf den" — the screen fills the frame: the savings plan
Sx(WS(39) - 0.05, { tr: 'zoomIn', cam: PROP(WS(39), WS(44), 540, 900, 1.0, 1.06),
  draw() { setDorm(); ctx.save(); ctx.translate(540, 900); ctx.scale(2.6, 2.6); fillRR(-190, -120, 380, 240, 16, '#2b2a3a'); ctx.save(); rrPath(-176, -106, 352, 212, 8); ctx.clip(); brokerScreen({ done: 1 }); ctx.restore(); ctx.restore(); },
  ui() { info('ETF = EIN KORB VOLLER AKTIEN', WS(41), { y: 420, size: 44 }); }, sfx: [[WS(41), 'popHi']] });
// 10 · "MSCI World." — a globe spinning, company blocks orbiting
Sx(WS(44) - 0.05, { tr: 'spin', cam: PROP(WS(44), WS(46), 540, 960, 1.0, 1.08),
  draw() { setYears(); glow(540, 960, 600, '#5ad1ff', 0.3); circ(540, 960, 300, '#1a6fc9'); ctx.save(); ctx.beginPath(); ctx.arc(540, 960, 300, 0, TAU); ctx.clip(); for (let i = 0; i < 7; i++) { const x = ((i * 190 + TT * 120) % 1330) - 125 + 540 - 600; ell(x + 300, 860 + (i % 3) * 110, 120, 70, '#3fb85a'); } ctx.restore();
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + TT * 0.8; fillRR(540 + Math.cos(a) * 420 - 34, 960 + Math.sin(a) * 160 - 22, 68, 44, 10, ['#ff5a5a', '#ffd23f', '#5dffa0', '#8fb6ff', '#ff8fb3'][i % 5]); } },
  ui() { info('MSCI WORLD 🌍', WS(44) + 0.1, { y: 420, bg: '#1a6fc9' }); }, sfx: [[WS(44), 'whooshUp']] });
// 11 · "Über 1.300 Firmen" — a counter flies up to 1.300 as company blocks rain into a box
Sx(WS(46) - 0.05, { tr: 'cut', cam: PROP(WS(46), WS(49), 540, 1100, 1.02, 1.1),
  draw() { setYears(); giftBox(540, FY - 60, 1.3, 0); for (let i = 0; i < 30; i++) { const tt = WS(46) + i * 0.05; if (TT < tt) continue; const u = clamp((TT - tt) / 0.4), R = RNG('fb', i); fillRR(540 + R.n(260) * (1 - u), lerp(300, FY - 300, EZ.i3(u)), 60, 40, 8, ['#ff5a5a', '#ffd23f', '#5dffa0', '#8fb6ff', '#ff8fb3'][i % 5]); } },
  ui() { bigNumber(fmtEur(countUp(WS(47), WS(48) + 0.2, 0, 1300)).replace(' €', ''), 540, 470, WS(47), 140, '#ffd23f', 'FIRMEN'); }, sfx: [[WS(47), 'coinTicks']] });
// 12 · "in einem Paket." — the box closes with a bow: one package
Sx(WS(49) - 0.05, { tr: 'push', cam: MID(WS(49), WS(52), 540),
  draw() { setDorm(); jn(540, FY, 1.0, { pose: [[WS(49), 'holdBoth'], [WS(51), 'thumbsUp']], emo: [[WS(49), 'happy']] }); giftBox(540, FY - 300, 0.8, 0); },
  ui() { info('1 PAKET 📦', WS(50), { y: 420, bg: '#e8762f' }); }, sfx: [[WS(51), 'ding']] });
// 13 · "Kevin lacht ihn aus." — Kevin bursts out laughing, points at Jonas
Sx(WS(52) - 0.05, { tr: 'whipL', cam: TWO(WS(52), WS(56), 560), punch: [[WS(53), 0.08]],
  draw() { setDorm(); jn(790, FY, 0.95, { pose: [[WS(52), 'idle']], emo: [[WS(52), 'confused']], turn: -0.4 }); kv(420, FY, 1.0, { pose: [[WS(52), 'laugh'], [WS(54), 'pointR']], emo: [[WS(52), 'laugh']], turn: 0.3 }); },
  ui() { popText('HAHA', 300, 560, WS(53), 90, '#5dffa0', -0.2); popText('HA!', 560, 470, WS(54), 70, '#5dffa0', 0.15); }, sfx: [[WS(53), 'boing']] });
// 14 · "„100 Euro für Opa-Kram?“" — Kevin CU, mocking; a cane and a rocking chair pop up
Sx(WS(56) - 0.05, { tr: 'cut', cam: CU(WS(56), WS(60)),
  draw() { setDorm(); kv(540, FY, 1.0, { pose: [[WS(56), 'shrug'], [WS(59), 'pointCam']], emo: [[WS(56), 'sly']] });
    if (TT > WS(58)) { const k = sprK(WS(58)); ctx.save(); ctx.translate(300, 1080); ctx.scale(k, k); ctx.rotate(-0.2); line(0, -120, 0, 120, 16, '#8a5a32'); ctx.beginPath(); ctx.arc(-30, -120, 30, 0, Math.PI, true); ctx.lineWidth = 16; ctx.strokeStyle = '#8a5a32'; ctx.stroke(); ctx.restore(); } },
  ui() { info('OPA-KRAM? 👴', WS(59), { y: 420, bg: '#8a5a32' }); }, sfx: [[WS(59), 'squeak']] });
// 15 · "Ich leb jetzt!" — Kevin throws both arms up: the festival
Sx(WS(60) - 0.05, { tr: 'flash', cam: MID(WS(60), WS(63)), punch: [[WS(62), 0.1]],
  draw() { setFestival(); kv(540, FY, 1.0, { pose: [[WS(60), 'fistPump'], [WS(62), 'cheer']], emo: [[WS(60), 'grin'], [WS(62), 'laugh']], jump: [[WS(62), 0], [WS(62) + 0.15, 80, 0.15], [WS(62) + 0.4, 0, 0.2]] }); },
  ui() { popText('ICH LEB JETZT!', 540, 470, WS(61), 90, '#ff8fb3', -0.05); }, sfx: [[WS(62), 'applause']] });
// 16 · "Festivals." — wide festival, Kevin jumping in the light beams
Sx(WS(63) - 0.05, { tr: 'whipU', cam: WIDEC(WS(63), WS(64)),
  draw() { setFestival(); kv(540, FY, 1.0, { pose: [[WS(63), 'cheer']], emo: [[WS(63), 'laugh']], jump: [[WS(63), 0], [WS(63) + 0.2, 90, 0.2], [WS(63) + 0.45, 0, 0.2]] }); },
  ui() { info('FESTIVALS 🎪', WS(63) + 0.05, { y: 420, bg: '#a8238a' }); }, sfx: [[WS(63), 'cashReg']] });
// 17 · "Jedes Jahr ein neues iPhone." — a row of phone boxes, one per year, Kevin holding the newest
Sx(WS(64) - 0.05, { tr: 'slide', cam: MID(WS(64), WS(69), 540),
  draw() { setLoft(); kv(540, FY, 1.0, { pose: [[WS(64), 'phone'], [WS(68), { la: [0.12, -0.14], ra: [1.45, -1.6], hr: 'hold' }]], emo: [[WS(64), 'proud']], holdR: holdPhoneNew });
    for (let i = 0; i < 4; i++) { const tt = WS(64) + 0.15 + i * 0.22; if (TT < tt) continue; const k = sprK(tt); ctx.save(); ctx.translate(240 + i * 200, 820); ctx.scale(k * 0.8, k * 0.8); fillRR(-60, -100, 120, 200, 16, '#f2f2f6'); fillRR(-44, -80, 88, 150, 10, '#1b1b22'); tText(String(2021 + i), 0, 120, 34, { color: '#ffffff', stroke: '#0b0912', strokeW: 6 }); ctx.restore(); } },
  ui() { info('JEDES JAHR NEU 📱', WS(64) + 0.1, { y: 330 }); }, sfx: [[WS(64) + 0.15, 'pop'], [WS(64) + 0.37, 'pop', 1.1], [WS(64) + 0.59, 'pop', 1.2], [WS(64) + 0.81, 'pop', 1.3]] });
// 18 · "Jonas hat ab heute einen Spitznamen:" — Kevin slaps a name tag on Jonas' chest
Sx(WS(69) - 0.05, { tr: 'whipR', cam: TWO(WS(69), WS(75), 520),
  draw() { setDorm(); jn(720, FY, 1.0, { pose: [[WS(69), 'idle'], [WS(73), 'shrug']], emo: [[WS(69), 'confused']], turn: -0.3 }); kv(330, FY, 1.0, { pose: [[WS(69), 'explainR'], [WS(73), 'pointR']], emo: [[WS(69), 'sly']], turn: 0.35 }); },
  ui() { info('NEUER SPITZNAME…', WS(72), { y: 420, bg: '#e8762f' }); }, sfx: [[WS(74), 'tension', 0.8]] });
// 19 · "Spar-Opa." — Jonas CU, the gold stamp; a white beard pops onto his chin
Sx(WS(75) - 0.05, { tr: 'zoomIn', cam: XCU(WS(75), WS(76)), punch: [[WS(75) + 0.1, 0.1]],
  draw() { setDorm(); jn(540, FY, 1.0, { pose: [[WS(75), 'facepalm']], emo: [[WS(75), 'sad']], extras: { look: TT > WS(75) + 0.25 ? { beard: '#f2f2f4' } : {} } }); },
  ui() { SPAR_OPA(WS(75) + 0.1); }, sfx: [[WS(75) + 0.1, 'stamp'], [WS(75) + 0.25, 'poof']] });

// =====================================================================  AGE 24: the broken car
// 20 · "Mit 24:" — roadside, Jonas (24) gets out of his small car
Sx(WS(76) - 0.05, { tr: 'flash', cam: WIDEC(WS(76), WS(78)),
  draw() { setRoadside(); compactCar(600, FY + 20, 1.0, '#3b6fd4'); jnA(220, FY, 0.95, 24, { pose: [[WS(76), 'idle'], [WS(77), 'shrug']], emo: [[WS(76), 'confused']], turn: 0.3 }); },
  ui() { ageTag('MIT 24', WS(76) + 0.05); }, sfx: [[WS(76), 'stamp'], [WS(76) + 0.1, 'carDoor']] });
// 21 · "Auto kaputt." — steam from the bonnet, hazard triangle, Jonas grabs his head
Sx(WS(78) - 0.05, { tr: 'cut', cam: MID(WS(78), WS(80), 520), shake: [[WS(79), 10, 0.3]],
  draw() { setRoadside(); compactCar(660, FY + 20, 1.0, '#3b6fd4'); steamPuffs('st', 930, FY - 160, WS(78)); hazard(230, FY - 10, WS(79)); jnA(380, FY, 1.0, 24, { pose: [[WS(78), 'idle'], [WS(79), 'headGrab']], emo: [[WS(78), 'shock']], turn: 0.2 }); },
  ui() { stampMark('KAPUTT', WS(79), 540, 430, '#ff2e4d', 100, -0.1); }, sfx: [[WS(78), 'spray'], [WS(79), 'crunch']] });
// 22 · "3.000 Euro." — the workshop bill
Sx(WS(80) - 0.05, { tr: 'whipU', cam: PROP(WS(80), WS(82), 540, 1000, 1.0, 1.06), punch: [[WS(80) + 0.2, 0.1]],
  draw() { setRoadside(); repairBill(540, 1000, 1.4, WS(80)); },
  ui() {}, sfx: [[WS(80) + 0.1, 'paperTear'], [WS(81), 'cashReg']] });
// 23 · "Er könnte ans Depot." — Jonas looks at his depot on the phone, the number glows, tempting
Sx(WS(82) - 0.05, { tr: 'push', cam: CU(WS(82), WS(86)), tense: 1,
  draw() { setRoadside(); jnA(540, FY, 1.0, 24, { pose: [[WS(82), 'phone']], emo: [[WS(82), 'focus'], [WS(84), 'sly']], holdR: holdPhone }); },
  ui() { phoneShot(800, 640, 0.5, () => { ctx.fillStyle = '#0b1a3a'; ctx.fillRect(-160, -310, 320, 620); tText('DEPOT', 0, -200, 34, { color: '#9fb4d8', shadow: false, letter: 3 }); tText('5.900 €', 0, -80, 70, { color: '#5dffa0', shadow: false }); fillRR(-110, 120, 220, 70, 30, '#e8762f'); tText('VERKAUFEN?', 0, 156, 30, { color: '#ffffff', shadow: false }); }); },
  sfx: [[WS(83), 'notify'], [WS(82), 'heartbeat', 0.12]] });
// 24 · "Macht er nicht." — he puts the phone away; a padlock snaps shut on the depot
Sx(WS(86) - 0.05, { tr: 'cut', cam: MID(WS(86), WS(89)), punch: [[WS(88), 0.08]],
  draw() { setRoadside(); jnA(540, FY, 1.0, 24, { pose: [[WS(86), 'phone'], [WS(87), 'armsCross']], emo: [[WS(86), 'serious']] }); },
  ui() { lockIcon(540, 470, 1.1, WS(87)); }, sfx: [[WS(87) + 0.05, 'ratchet']] });
// 25 · "Er fährt ein Jahr Fahrrad." — Jonas cycles through the rain
Sx(WS(89) - 0.05, { tr: 'whipL', cam: [[WS(89), 520, 1260, 1.15], [WS(94), 580, 1250, 1.25]],
  draw() { setRainStreet(); const x = 540 + Math.sin(TT * 0.5) * 20, by = FY + 30; bicycle(x, by, 1.25, TT * 9); jnA(x - 70, by - 380 + 230 * 1.0, 1.0, 24, { sit: 1, noShadow: 1, enter: false, pose: [[WS(89), 'wheel']], emo: [[WS(89), 'serious']], turn: 0.55 }); rain('rs2', 120); },
  ui() { info('1 JAHR FAHRRAD 🚲🌧️', WS(91), { y: 420, bg: '#2b3445' }); }, sfx: [[WS(89), 'bikeBell'], [WS(90), 'rain']] });
// 26 · "Kevin schickt ein Foto vom Strand:" — Kevin on a lounger, cocktail, selfie
Sx(WS(94) - 0.05, { tr: 'flash', cam: MID(WS(94), WS(100), 540),
  draw() { setBeach(); lounger(560, FY + 30, 1.4); kvA(540, FY, 1.0, 24, { pose: [[WS(94), 'phoneEar'], [WS(97), { la: [0.12, -0.14], ra: [2.2, -0.3], hr: 'hold' }]], emo: [[WS(94), 'grin']], holdR: holdPhoneNew, holdL: holdCocktail, extras: { look: { top: '#ff8a5a', topD: '#d8603a', topL: '#ffb08a' } } }); },
  ui() { info('📸 KLICK', WS(97), { y: 420, bg: '#e8a92f', fg: '#1a1206' }); }, sfx: [[WS(97) + 0.1, 'shutter'], [WS(94), 'waves']] });
// 27 · "„Schön strampeln,“" — the photo lands on Jonas' wet phone
Sx(WS(100) - 0.05, { tr: 'whipR', cam: CU(WS(100), WS(102)),
  draw() { setRainStreet(); jnA(540, FY, 1.0, 24, { pose: [[WS(100), 'phone']], emo: [[WS(100), 'confused'], [WS(101), 'angry']], holdR: holdPhone }); rain('rs3', 90); },
  ui() { selfieFrame(800, 640, 0.6, WS(100)); }, sfx: [[WS(100), 'notify']] });
// 28 · "Spar-Opa!" — Kevin's laughing face in the photo, the nickname again
Sx(WS(102) - 0.05, { tr: 'cut', cam: XCU(WS(102), WS(103)),
  draw() { setBeach(); kvA(540, FY, 1.0, 24, { pose: [[WS(102), 'laugh']], emo: [[WS(102), 'laugh']], extras: { look: { top: '#ff8a5a', topD: '#d8603a', topL: '#ffb08a' } } }); },
  ui() { SPAR_OPA(WS(102) + 0.05, 540, 480); }, sfx: [[WS(102) + 0.05, 'stamp']] });

// =====================================================================  AGE 27: the crash
// 29 · "Mit 27 der Albtraum:" — night, red light, Jonas (27) at his desk
Sx(WS(103) - 0.05, { tr: 'glitch', cam: WIDEC(WS(103), WS(107)), tense: 1,
  draw() { setCrashRoom(); jnA(400, FY, 1.0, 27, { pose: [[WS(103), 'idle'], [WS(105), 'headGrab']], emo: [[WS(103), 'focus'], [WS(105), 'scared']], turn: 0.3 }); deskSetup(800, FY - 200, 0.85, () => { ctx.fillStyle = '#2a0610'; ctx.fillRect(-176, -106, 352, 212); tText('▼ −12 %', 0, 0, 60, { color: '#ff3b4a', shadow: false }); }); },
  ui() { ageTag('MIT 27', WS(103) + 0.05, 540, 470, '#ff5a5a'); }, sfx: [[WS(103), 'stamp'], [WS(106), 'siren']] });
// 30 · "ein Crash wie 2008." — breaking news on the TV
Sx(WS(107) - 0.05, { tr: 'cut', cam: PROP(WS(107), WS(111), 540, 1000, 1.05, 1.12), shake: [[WS(108), 12, 0.4]],
  draw() { setCrashRoom(); newsTV(540, 1000, 1.15, 'BÖRSENCRASH WIE 2008', () => { crashChart(0, -60, 640, 260, clamp((TT - WS(107)) / 1.2)); }); },
  ui() {}, sfx: [[WS(108), 'alarmRing']] });
// 31 · "Minus 40 Prozent." — the chart dives, the number slams in
Sx(WS(111) - 0.05, { tr: 'rgb', cam: PROP(WS(111), WS(114), 540, 1050, 1.0, 1.08), punch: [[WS(112), 0.14]], shake: [[WS(112), 22, 0.5]],
  draw() { setCrashRoom(); crashChart(540, 1150, 860, 520, 0.6 + 0.4 * clamp((TT - WS(111)) / 0.6)); },
  ui() { bigNumber('−40 %', 540, 480, WS(112), 170, '#ff3b4a'); }, sfx: [[WS(112), 'bassDrop'], [WS(111), 'descend']] });
// 32 · "„Siehst du?“" — Kevin (27) on a video call, gloating
Sx(WS(114) - 0.05, { tr: 'whipL', cam: CU(WS(114), WS(116)),
  draw() { setLoft(); kvA(540, FY, 1.0, 27, { pose: [[WS(114), 'pointCam']], emo: [[WS(114), 'sly']] }); },
  ui() { info('🤳 VIDEOCALL', WS(114) + 0.05, { y: 400, bg: '#2c8a5a' }); }, sfx: [[WS(114), 'ringtone']] });
// 33 · "„Alles weg!“" — Kevin waves his hands: gone; bills burn away
Sx(WS(116) - 0.05, { tr: 'cut', cam: MID(WS(116), WS(118)), punch: [[WS(117), 0.08]],
  draw() { setLoft(); kvA(540, FY, 1.0, 27, { pose: [[WS(116), 'open'], [WS(117), 'shrug']], emo: [[WS(116), 'laugh']] }); for (let i = 0; i < 6; i++) { const tt = WS(116) + i * 0.08, u = clamp((TT - tt) / 0.8); if (TT < tt) continue; ctx.save(); ctx.globalAlpha = 1 - u; bill(200 + i * 140, 700 - u * 300, 130, u * 3); ctx.restore(); } },
  ui() { popText('ALLES WEG!', 540, 470, WS(117), 100, '#ff5a5a', 0.06); }, sfx: [[WS(117), 'poof']] });
// 34 · "Doch Jonas verkauft nicht." — Jonas' finger over the red SELL button… he pulls back
Sx(WS(118) - 0.05, { tr: 'zoomIn', cam: CU(WS(118), WS(122)), tense: 1,
  draw() { setCrashRoom(); jnA(540, FY, 1.0, 27, { pose: [[WS(118), 'pressR'], [WS(120), 'armsCross']], emo: [[WS(118), 'scared'], [WS(120), 'serious']] }); },
  ui() { const off = TT > WS(120); ctx.save(); ctx.translate(540, 470); fillRR(-220, -70, 440, 140, 40, off ? '#3a3a44' : '#e8262f'); tText('VERKAUFEN', 0, 4, 64, { color: off ? '#8a8a94' : '#ffffff', shadow: false }); ctx.restore(); if (off) stampMark('NEIN', WS(121), 540, 470, '#5dffa0', 100, -0.15); },
  sfx: [[WS(118), 'heartbeat', 0.12], [WS(119), 'heartbeat', 0.14], [WS(121), 'stamp']] });
// 35 · "Denn wer 2009 drin blieb," — the chart bottoms out in 2009 and turns
Sx(WS(122) - 0.05, { tr: 'push', cam: PROP(WS(122), WS(127), 540, 1060, 1.0, 1.06),
  draw() { setYears(); stockChart(160, 700, 760, 560, PV([0.6, 0.3, 0.2, 0.25, 0.35, 0.45]), clamp((TT - WS(122)) / 1.4), { col: '#2bd673' }); },
  ui() { info('2009 ⏳', WS(124), { y: 420, bg: '#2b3445' }); }, sfx: [[WS(124), 'tick']] });
// 36 · "sah, wie sich der MSCI World" — the line climbs and climbs
Sx(WS(127) - 0.05, { tr: 'whipU', cam: PUSH(WS(127), WS(133), 540, 1100, 1.0, 540, 900, 1.1),
  draw() { setYears(); stockChart(140, 680, 800, 680, PV([0.05, 0.1, 0.22, 0.3, 0.45, 0.5, 0.65, 0.8, 0.95]), clamp((TT - WS(127)) / 1.6), { col: '#2bd673' }); },
  ui() {}, sfx: [[WS(127), 'riserShort']] });
// 37 · "danach mehr als vervierfacht hat." — ×4 in gold, money rain, Jonas cheers
Sx(WS(133) - 0.05, { tr: 'flash', cam: MID(WS(133), WS(138)), punch: [[WS(136), 0.12]],
  draw() { setDorm(); jnA(540, FY, 1.0, 27, { pose: [[WS(133), 'fistPump'], [WS(136), 'cheer']], emo: [[WS(133), 'happy'], [WS(136), 'laugh']] }); cash('x4', WS(136), 22); },
  ui() { bigNumber('×4', 540, 470, WS(136), 190, '#ffd23f', 'MSCI WORLD SEIT 2009'); }, sfx: [[WS(136), 'sting'], [WS(136) + 0.1, 'moneyRain']] });

// =====================================================================  AGE 30: Jonas stops
// 38 · "Mit 30 wird Jonas Papa." — Jonas (30) holds his baby
Sx(WS(138) - 0.05, { tr: 'iris', cam: MID(WS(138), WS(143)),
  draw() { setMaternity(); jnA(540, FY, 1.0, 30, { pose: [[WS(138), { la: [0.55, -1.6], ra: [0.5, -1.7], hl: 'open', hr: 'open', g: 0.3 }]], emo: [[WS(138), 'happy'], [WS(142), 'proud']], holdR: holdBaby }); },
  ui() { ageTag('MIT 30', WS(138) + 0.05); info('PAPA 👶', WS(142), { y: 600, bg: '#5a8ac8' }); }, sfx: [[WS(138), 'stamp'], [WS(142), 'sparkle']] });
// 39 · "Deshalb stoppt er." — the savings plan: STOP
Sx(WS(143) - 0.05, { tr: 'cut', cam: PROP(WS(143), WS(146), 540, 900, 1.0, 1.06), punch: [[WS(144), 0.1]],
  draw() { setDorm(); ctx.save(); ctx.translate(540, 900); ctx.scale(2.6, 2.6); fillRR(-190, -120, 380, 240, 16, '#2b2a3a'); ctx.save(); rrPath(-176, -106, 352, 212, 8); ctx.clip(); brokerScreen({ done: 1 }); ctx.restore(); ctx.restore(); },
  ui() { stampMark('GESTOPPT', WS(144), 540, 900, '#ff2e4d', 110, -0.12); }, sfx: [[WS(144), 'stamp']] });
// 40 · "12.000 eingezahlt," — Jonas' small pile: 120 months × 100 €
Sx(WS(146) - 0.05, { tr: 'whipR', cam: PROP(WS(146), WS(148), 540, 1300, 1.05, 1.12),
  draw() { setYears(); billStack(540, FY - 80, 1.3, 12, WS(146), '#3b6fd4'); },
  ui() { mathLine(WS(146) + 0.05, [['120 × 100 €', '#ffffff', 64], ['=', '#ffffff', 64], ['12.000 €', '#8fb6ff', 72]], 520); }, sfx: [[WS(146), 'paperPile']] });
// 41 · "17.202 im Depot." — the depot counter rolls to 17.202
Sx(WS(148) - 0.05, { tr: 'zoomIn', cam: PROP(WS(148), WS(151), 540, 1000, 1.0, 1.08), punch: [[WS(148) + 1.0, 0.08]],
  draw() { setYears(); kontoCard(540, 1000, 1.4, 'DEPOT JONAS', fmtEur(countUp(WS(148), WS(148) + 1.0, 12000, 17202)), '#3b6fd4', { vcol: '#5dffa0' }); },
  ui() { popText('+5.202 € ZINSEN', 540, 1300, WS(149), 60, '#ffd23f'); }, sfx: [[WS(148), 'coinTicks'], [WS(148) + 1.0, 'cashReg']] });
// 42 · "Ab jetzt rührt er nichts mehr an." — Jonas closes the laptop, padlock, walks off with the baby
Sx(WS(151) - 0.05, { tr: 'slide', cam: MID(WS(151), WS(158), 540),
  draw() { setMaternity(); jnA(540, FY, 1.0, 30, { pose: [[WS(151), { la: [0.55, -1.6], ra: [0.5, -1.7], hl: 'open', hr: 'open', g: 0.3 }]], emo: [[WS(151), 'calm']], holdR: holdBaby, walk: [[WS(155), 0], [WS(155) + 0.2, 1, 0.3]] }); },
  ui() { lockIcon(540, 460, 1.0, WS(153)); info('37 JAHRE NICHTS ANRÜHREN', WS(155), { y: 640, size: 42 }); }, sfx: [[WS(153) + 0.05, 'ratchet']] });

// =====================================================================  KEVIN STARTS AT 30
// 43 · "Und genau jetzt legt Kevin los." — Kevin (30) cracks his knuckles at his laptop
Sx(WS(158) - 0.05, { tr: 'whipL', cam: [[WS(158), 600, 1180, 1.3], [WS(164), 600, 1170, 1.42]], punch: [[WS(162), 0.08]],
  draw() { setLoft(); kvA(400, FY, 1.0, 30, { pose: [[WS(158), 'stretch'], [WS(161), 'pressR']], emo: [[WS(158), 'smug'], [WS(162), 'proud']], turn: 0.3 }); deskSetup(800, FY - 200, 0.85, () => brokerScreen({ done: TT > WS(163) })); },
  ui() { ageTag('KEVIN, 30', WS(158) + 0.05, 540, 470, '#5dffa0'); }, sfx: [[WS(158), 'crunch'], [WS(163), 'click'], [WS(163) + 0.1, 'ding']] });
// 44 · "„Ich zahl 37 Jahre ein.“" — Kevin points straight at us
Sx(WS(164) - 0.05, { tr: 'cut', cam: CU(WS(164), WS(169)),
  draw() { setLoft(); kvA(540, FY, 1.0, 30, { pose: [[WS(164), 'explainR'], [WS(166), 'pointCam']], emo: [[WS(164), 'smug']] }); },
  ui() { bigNumber('37 JAHRE', 540, 470, WS(166), 120, '#5dffa0', '× 100 € IM MONAT'); }, sfx: [[WS(166), 'stamp']] });
// 45 · "„Dich hol ich im Schlaf ein.“" — Kevin flops on the sofa, eyes shut, smug: zzz
Sx(WS(169) - 0.05, { tr: 'whipU', cam: MID(WS(169), WS(175)),
  draw() { setLoft(); kvA(540, FY, 1.0, 30, { pose: [[WS(169), 'armsCross'], [WS(172), { la: [0.55, -2.3], ra: [0.55, -2.35], hl: 'fist', hr: 'fist', tilt: 0.18, nod: 0.12 }]], emo: [[WS(169), 'smug'], [WS(172), 'sleepy']] }); zzz(720, 860, WS(172)); },
  ui() { info('IM SCHLAF 😴', WS(172), { y: 420, bg: '#2a4677' }); }, sfx: [[WS(173), 'snore']] });

// =====================================================================  THE RACE: 40 / 50 / 60
const RACE = (jV, kV, age, t0, o = {}) => {
  setYears(); coinTower(390, FY + 10, jV, 160000, '#3b6fd4', 'JONAS', { lc: '#8fb6ff', h: 820, w: 200 }); coinTower(690, FY + 10, kV, 160000, '#2e8a4a', 'KEVIN', { lc: '#7ee0a8', h: 820, w: 200 });
  if (o.chars) { jnA(170, FY + 10, 0.72, age, { pose: [[t0, 'calm']], emo: [[t0, 'calm']], turn: 0.3 }); kvA(910, FY + 10, 0.72, age, { pose: [[t0, o.kpose || 'fistPump']], emo: [[t0, o.kemo || 'focus']], turn: -0.3 }); }
};
// 46 · "Mit 40" — the two towers, ages 40
Sx(WS(175) - 0.05, { tr: 'flash', cam: [[WS(175), 540, 1300, 0.98], [WS(180), 540, 1290, 1.04]],
  draw() { RACE(countUp(WS(175), WS(177), 17202, 33839), countUp(WS(175), WS(177), 0, 17202), 40, WS(175), { chars: 1 }); },
  ui() { ageTag('MIT 40', WS(175) + 0.05, 540, 330); }, sfx: [[WS(175), 'stamp'], [WS(175) + 0.1, 'coinPour']] });
// 47 · "fast doppelt so viel." — Jonas' tower is twice as high: ×2
Sx(WS(180) - 0.05, { tr: 'cut', cam: PROP(WS(180), WS(184), 540, 1200, 1.1, 1.18),
  draw() { RACE(33839, 17202, 40, WS(180)); },
  ui() { popText('FAST ×2', 390, 700, WS(181), 90, '#8fb6ff', -0.08); }, sfx: [[WS(181), 'ting']] });
// 48 · "Mit 50:" — Kevin's tower shoots up; ages 50, Kevin's beard starts going grey
Sx(WS(184) - 0.05, { tr: 'whipR', cam: [[WS(184), 540, 1300, 0.98], [WS(186), 540, 1290, 1.04]],
  draw() { RACE(countUp(WS(184), WS(185) + 0.5, 33839, 66566), countUp(WS(184), WS(185) + 0.5, 17202, 51041), 50, WS(184), { chars: 1 }); },
  ui() { ageTag('MIT 50', WS(184) + 0.05, 540, 330); }, sfx: [[WS(184), 'stamp'], [WS(184) + 0.1, 'coinPour']] });
// 49 · "nur noch gut 15.000 dahinter." — the gap arrow
Sx(WS(186) - 0.05, { tr: 'cut', cam: PROP(WS(186), WS(191), 540, 1100, 1.0, 1.08),
  draw() { RACE(66566, 51041, 50, WS(186)); gapArrow(540, FY + 10 - 820 * 66566 / 160000, FY + 10 - 820 * 51041 / 160000, '−15.525 €', WS(189)); },
  ui() { info('KEVIN HOLT AUF 🏃', WS(186) + 0.1, { y: 400, bg: '#2c8a5a' }); }, sfx: [[WS(189), 'whoosh']] });
// 50 · "Mit 60: 13.000." — ages 60, the gap shrinks again
Sx(WS(191) - 0.05, { tr: 'whipL', cam: [[WS(191), 540, 1300, 0.98], [WS(194), 540, 1290, 1.04]], tense: 1,
  draw() { RACE(countUp(WS(191), WS(193), 66566, 130945), countUp(WS(191), WS(193), 51041, 117606), 60, WS(191), { chars: 1, kemo: 'sly' }); gapArrow(540, FY + 10 - 820 * 130945 / 160000, FY + 10 - 820 * 117606 / 160000, '−13.339 €', WS(193) + 0.3); },
  ui() { ageTag('MIT 60', WS(191) + 0.05, 540, 330); }, sfx: [[WS(191), 'stamp'], [WS(191) + 0.1, 'coinPour']] });
// 51 · "Kevin riecht den Sieg." — Kevin (60) sniffs the air, eyes closed, a golden glow
Sx(WS(194) - 0.05, { tr: 'zoomIn', cam: XCU(WS(194), WS(198)),
  draw() { setYears(); glow(540, 1000, 700, '#ffd23f', 0.4); kvA(540, FY, 1.0, 60, { pose: [[WS(194), 'hips'], [WS(195), { la: [0.75, -2.15], ra: [0.75, -2.15], hl: 'fist', hr: 'fist', nod: -0.25 }]], emo: [[WS(194), 'smug'], [WS(195), 'calm']] }); },
  ui() { popText('🏆 SIEG?', 540, 470, WS(196), 96, '#ffd23f', -0.05); }, sfx: [[WS(195), 'breath'], [WS(196), 'choir']] });

// =====================================================================  67: THE RESULT
// 52 · "67. Rente." — sunset terrace, both old, side by side
Sx(WS(198) - 0.05, { tr: 'flash', cam: WIDEC(WS(198), WS(200)),
  draw() { setTerrace(); kvA(330, FY - 20, 0.95, 67, { pose: [[WS(198), 'hips']], emo: [[WS(198), 'smug']], turn: 0.25 }); jnA(760, FY - 20, 0.95, 67, { pose: [[WS(198), 'calm']], emo: [[WS(198), 'calm']], turn: -0.25 }); },
  ui() { ageTag('67 · RENTE', WS(198) + 0.05, 540, 470, '#ffb36b'); }, sfx: [[WS(198), 'stamp'], [WS(199), 'birds']] });
// 53 · "Kevin hat 44.400 Euro" — Kevin's big pile of paid-in money
Sx(WS(200) - 0.05, { tr: 'whipR', cam: TWO(WS(200), WS(203), 560),
  draw() { setTerrace(); kvA(380, FY, 1.0, 67, { pose: [[WS(200), 'explainR']], emo: [[WS(200), 'proud']], turn: 0.3 }); billStack(740, FY - 40, 1.0, 36, WS(200) + 0.1); },
  ui() { popText('44.400 €', 600, 560, WS(202), 90, '#5dffa0'); }, sfx: [[WS(200) + 0.1, 'paperPile'], [WS(202), 'cashReg']] });
// 54 · "eingezahlt." — 444 months of 100 €
Sx(WS(203) - 0.05, { tr: 'cut', cam: PROP(WS(203), WS(205), 540, 1300, 1.05, 1.1),
  draw() { setTerrace(); billStack(540, FY - 60, 1.3, 36, WS(203) - 2); },
  ui() { mathLine(WS(203), [['444 MONATE', '#ffffff', 64], ['× 100 €', '#5dffa0', 64]], 520); }, sfx: [[WS(203), 'tick']] });
// 55 · "Jonas 12.000." — Jonas' tiny pile next to it
Sx(WS(205) - 0.05, { tr: 'whipL', cam: TWO(WS(205), WS(207), 540),
  draw() { setTerrace(); billStack(720, FY - 40, 1.1, 12, WS(205) - 2, '#3b6fd4'); jnA(380, FY, 1.0, 67, { pose: [[WS(205), 'shrug']], emo: [[WS(205), 'calm']], turn: 0.3 }); },
  ui() { popText('12.000 €', 600, 560, WS(206), 90, '#8fb6ff'); }, sfx: [[WS(206), 'pop']] });
// 56 · "Kevin: 199.625." — Kevin's phone, the depot value rolling up
Sx(WS(207) - 0.05, { tr: 'zoomIn', cam: PROP(WS(207), WS(207) + 1.7, 540, 960, 1.0, 1.06), tense: 1,
  draw() { setTerrace(); bigPhoneValue(540, 960, 1.6, 'KEVIN', fmtEur(countUp(WS(208), WS(208) + 1.4, 0, 199625)), '#5dffa0'); },
  ui() {}, sfx: [[WS(208), 'coinTicks'], [WS(208) + 1.4, 'cashReg']] });
// 57 · (still the number) — Kevin smiles, wins?
Sx(WS(207) + 1.7, { tr: 'cut', cam: CU(WS(207) + 1.7, WS(209)),
  draw() { setTerrace(); kvA(540, FY, 1.0, 67, { pose: [[WS(207) + 1.7, 'fistPump']], emo: [[WS(207) + 1.7, 'proud']] }); },
  ui() { bigNumber('199.625 €', 540, 470, WS(207) + 1.75, 100, '#5dffa0'); }, sfx: [[WS(207) + 1.8, 'applause', 0.8]] });
// 58 · "Jonas: 210.269." — Jonas' phone rolls past it
Sx(WS(209) - 0.25, { tr: 'whipR', cam: PROP(WS(209) - 0.25, WS(209) + 1.6, 540, 960, 1.0, 1.06), tense: 1,
  draw() { setTerrace(); bigPhoneValue(540, 960, 1.6, 'JONAS', fmtEur(countUp(WS(209) + 0.1, WS(209) + 1.5, 0, 210269)), '#8fb6ff'); },
  ui() {}, sfx: [[WS(209) + 0.1, 'coinTicks'], [WS(209) + 1.5, 'shockHit']] });
// 59 · (the gap) — Jonas wins by 10.644 €, Kevin's tower falls short
Sx(WS(209) + 1.6, { tr: 'flash', cam: WIDEC(WS(209) + 1.6, WS(211)), punch: [[WS(209) + 1.7, 0.12]], shake: [[WS(209) + 1.7, 16, 0.4]],
  draw() { setYears(); coinTower(320, FY + 10, 210269, 230000, '#3b6fd4', 'JONAS', { lc: '#8fb6ff', h: 900, w: 240 }); coinTower(760, FY + 10, 199625, 230000, '#2e8a4a', 'KEVIN', { lc: '#7ee0a8', h: 900, w: 240 }); cash('win', WS(209) + 1.7, 16, { x0: 100, x1: 600 }); },
  ui() { stampMark('+10.644 € JONAS', WS(209) + 1.7, 540, 330, '#8fb6ff', 74, -0.08); }, sfx: [[WS(209) + 1.7, 'impact']] });
// 60 · "Kevin dreht sein Handy um." — the gag: Kevin flips his phone face-down
Sx(WS(211) - 0.05, { tr: 'cut', cam: CU(WS(211), WS(216)),
  draw() { setTerrace(); kvA(540, FY, 1.0, 67, { pose: [[WS(211), 'phone'], [WS(214), { la: [0.12, -0.14], ra: [1.2, -1.2], hr: 'hold' }]], emo: [[WS(211), 'shock'], [WS(214), 'confused']], holdR: holdPhone }); },
  ui() {}, sfx: [[WS(214) + 0.1, 'flip']] });
// 61 · "Dreht es zurück." — flips it back, squints
Sx(WS(216) - 0.05, { tr: 'whipL', cam: XCU(WS(216), WS(219)),
  draw() { setTerrace(); kvA(540, FY, 1.0, 67, { pose: [[WS(216), { la: [0.12, -0.14], ra: [1.2, -1.2], hr: 'hold' }], [WS(217), 'phone']], emo: [[WS(216), 'focus']], holdR: holdPhone }); },
  ui() {}, sfx: [[WS(217), 'flip']] });
// 62 · "Dieselbe Zahl." — the same number; Kevin's jaw drops
Sx(WS(219) - 0.05, { tr: 'zoomIn', cam: PROP(WS(219), WS(221), 540, 960, 1.0, 1.04), punch: [[WS(220), 0.1]],
  draw() { setTerrace(); bigPhoneValue(540, 960, 1.6, 'KEVIN', '199.625 €', '#5dffa0'); },
  ui() { stampMark('DIESELBE ZAHL', WS(220), 540, 420, '#ff2e4d', 64, -0.1); }, sfx: [[WS(220), 'sadTrombone', 0.8]] });

// =====================================================================  WHY: compound interest
// 63 · "Warum?" — Kevin (67) shrugs at us
Sx(WS(221) - 0.05, { tr: 'cut', cam: CU(WS(221), WS(222)),
  draw() { setTerrace(); kvA(540, FY, 1.0, 67, { pose: [[WS(221), 'shrug']], emo: [[WS(221), 'confused']] }); },
  ui() { popText('WARUM?', 540, 470, WS(221) + 0.05, 110, '#ffd23f'); }, sfx: [[WS(221), 'boing']] });
// 64 · "Zinseszins." — the snowball title
Sx(WS(222) - 0.05, { tr: 'whipU', cam: PROP(WS(222), WS(223), 540, 1000, 1.0, 1.06),
  draw() { setSnowHill(); const x = lerp(-300, 400, clamp((TT - WS(222)) / 1.2)); snowball(x, 90 + (x + 300) * 0.2, x / 60); },
  ui() { bigNumber('ZINSESZINS', 540, 470, WS(222), 120, '#ffd23f'); }, sfx: [[WS(222), 'sting']] });
// 65 · "Jonas' Geld hatte zehn Jahre Vorsprung," — Jonas' snowball starts high up the hill, Kevin's ten years later
Sx(WS(223) - 0.05, { tr: 'cut', cam: [[WS(223), 540, 1150, 1.0], [WS(229), 600, 1200, 1.06]],
  draw() { setSnowHill(); const u = clamp((TT - WS(223)) / 2.3), xj = lerp(80, 760, u), xk = lerp(-100, 300, clamp((TT - WS(226)) / 1.6));
    snowball(xj, 120 + (xj + 200) * 0.18, xj / 70); tText('JONAS', xj, slopeY(xj) - 320, 40, { color: '#3b6fd4', stroke: '#ffffff', strokeW: 8 });
    if (TT > WS(226)) { snowball(xk, 60 + (xk + 600) * 0.06, xk / 50); tText('KEVIN', xk, slopeY(xk) - 160, 36, { color: '#2e8a4a', stroke: '#ffffff', strokeW: 8 }); } },
  ui() { info('10 JAHRE VORSPRUNG', WS(226), { y: 420, bg: '#3b6fd4' }); }, sfx: [[WS(223), 'bikeRoll'], [WS(227), 'whoosh']] });
// 66 · "und darin verdienen auch die Zinsen" — each coin spawns a smaller coin
Sx(WS(229) - 0.05, { tr: 'push', cam: PROP(WS(229), WS(234), 540, 1000, 1.0, 1.08),
  draw() { setYears(); const gen = (x, y, r, d, t0) => { if (TT < t0 || d > 4) return; const k = sprK(t0); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); coin(0, 0, r); ctx.restore();
      gen(x - r * 1.6, y + r * 2.1, r * 0.72, d + 1, t0 + 0.28); gen(x + r * 1.6, y + r * 2.1, r * 0.72, d + 1, t0 + 0.36); };
    gen(540, 620, 120, 0, WS(229)); },
  ui() { info('ZINSEN BRINGEN ZINSEN', WS(232), { y: 400, bg: '#a8781a' }); }, sfx: [[WS(229), 'coin'], [WS(229) + 0.3, 'coin', 1.1], [WS(229) + 0.6, 'coin', 1.2], [WS(229) + 0.9, 'coin', 1.3], [WS(229) + 1.2, 'coin', 1.4]] });
// 67 · "wieder Zinsen." — the snowball is huge now
Sx(WS(234) - 0.05, { tr: 'cut', cam: PROP(WS(234), WS(237), 540, 1100, 1.0, 1.1),
  draw() { setSnowHill(); const x = lerp(300, 650, clamp((TT - WS(234)) / 1.2)); snowball(x, 300 + (x - 300) * 0.4, x / 80); },
  ui() {}, sfx: [[WS(235), 'rumble']] });
// 68 · "Bei 7 Prozent im Schnitt," — a 7 % badge on a long chart
Sx(WS(237) - 0.05, { tr: 'whipR', cam: PROP(WS(237), WS(242), 540, 1060, 1.0, 1.06),
  draw() { setYears(); stockChart(140, 820, 800, 520, PV([0.05, 0.12, 0.1, 0.2, 0.17, 0.3, 0.38, 0.32, 0.5, 0.62, 0.78, 0.95]), clamp((TT - WS(237)) / 1.4), { col: '#2bd673' }); },
  ui() { bigNumber('7 % / JAHR', 540, 470, WS(238), 110, '#5dffa0', 'IM SCHNITT'); }, sfx: [[WS(238), 'popHi']] });
// 69 · "Crashs eingerechnet," — the dips in the chart blink red
Sx(WS(242) - 0.05, { tr: 'cut', cam: PROP(WS(242), WS(244), 540, 1060, 1.06, 1.1),
  draw() { setYears(); stockChart(140, 820, 800, 520, PV([0.05, 0.12, 0.1, 0.2, 0.17, 0.3, 0.38, 0.32, 0.5, 0.62, 0.78, 0.95]), 1, { col: '#2bd673' }); if (Math.floor(TT * 5) % 2) for (const [u, v] of [[2 / 11, 0.1], [4 / 11, 0.17], [7 / 11, 0.32]]) { ctx.save(); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(140 + u * 800, 820 + 520 - v * 520, 40, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = '#ff3b4a'; ctx.stroke(); ctx.restore(); } },
  ui() { info('CRASHS INKLUSIVE ⚠️', WS(242) + 0.05, { y: 420, bg: '#a8141e' }); }, sfx: [[WS(242), 'beep'], [WS(242) + 0.4, 'beep']] });
// 70 · "verdoppelt sich Geld etwa alle zehn Jahre." — coin stacks double every decade
Sx(WS(244) - 0.05, { tr: 'push', cam: PROP(WS(244), WS(251), 540, 1350, 1.0, 1.04),
  draw() { setYears(); for (let i = 0; i < 4; i++) { const tt = WS(244) + i * 0.42; if (TT < tt) continue; const n = Math.pow(2, i); ctx.save(); ctx.translate(210 + i * 220, FY - 120); for (let k = 0; k < n; k++) { const tk = tt + k * 0.02; if (TT < tk) continue; const u = EZ.o3(clamp((TT - tk) / 0.2)); ell(0, -k * 40 - (1 - u) * 300, 90, 22, '#d9a62a'); ell(0, -k * 40 - 8 - (1 - u) * 300, 90, 18, '#f2c94c'); }
      tText(['0', '+10', '+20', '+30'][i] + ' J.', 0, 70, 44, { color: '#ffffff', stroke: '#0b0912', strokeW: 6 }); tText('×' + n, 0, -n * 40 - 70, 48, { color: '#ffd23f', stroke: '#0b0912', strokeW: 8 }); ctx.restore(); } },
  ui() { info('×2 ALLE ~10 JAHRE', WS(245), { y: 420, bg: '#a8781a' }); }, sfx: [[WS(244), 'coinPour'], [WS(244) + 0.42, 'coinPour'], [WS(244) + 0.84, 'coinPour'], [WS(244) + 1.26, 'coinPour']] });
// 71 · "Garantiert ist das nicht." — a calm disclaimer card
Sx(WS(251) - 0.05, { tr: 'cut', cam: MID(WS(251), WS(255)),
  draw() { setTerrace(); jnA(540, FY, 1.0, 67, { pose: [[WS(251), 'open']], emo: [[WS(251), 'serious']] }); },
  ui() { info('⚠️ KEINE GARANTIE', WS(251) + 0.1, { y: 420, bg: '#3a3a44' }); }, sfx: [[WS(252), 'tap']] });

// =====================================================================  THE BITTER PART
// 72 · "Und jetzt das Bittere:" — Kevin (67) in the dark, a spotlight
Sx(WS(255) - 0.05, { tr: 'iris', cam: CU(WS(255), WS(259)), tense: 1,
  draw() { setCrashRoom(); glow(540, 900, 500, '#ffffff', 0.25); kvA(540, FY, 1.0, 67, { pose: [[WS(255), 'idle']], emo: [[WS(255), 'scared']] }); },
  ui() { info('DAS BITTERE…', WS(257), { y: 420, bg: '#6a0e1a' }); }, sfx: [[WS(258), 'dun']] });
// 73 · "Kevin hätten 105 Euro im Monat gereicht." — 100 € → 105 €
Sx(WS(259) - 0.05, { tr: 'cut', cam: PROP(WS(259), WS(262), 540, 1000, 1.0, 1.06),
  draw() { setYears(); kontoCard(540, 1000, 1.4, 'KEVINS SPARPLAN', TT < WS(261) + 0.1 ? '100 € / Monat' : '105 € / Monat', '#2e8a4a', { vcol: TT < WS(261) + 0.1 ? '#ffffff' : '#ffd23f' }); },
  ui() { popText('HÄTTE GEREICHT', 540, 520, WS(261), 72, '#ffd23f'); }, sfx: [[WS(261), 'click'], [WS(261) + 0.05, 'ding']] });
Sx(WS(262) - 0.05, { tr: 'whipR', cam: PROP(WS(262), WS(266), 540, 1200, 1.05, 1.1),
  draw() { setYears(); coinTower(320, FY + 10, 210269, 230000, '#3b6fd4', 'JONAS', { lc: '#8fb6ff', h: 900, w: 240 }); coinTower(760, FY + 10, countUp(WS(263), WS(265), 199625, 210400), 230000, '#2e8a4a', 'KEVIN (105 €)', { lc: '#7ee0a8', h: 900, w: 240 }); },
  ui() { info('= GLEICHSTAND', WS(265), { y: 420, bg: '#2c8a5a' }); }, sfx: [[WS(263), 'coinPour'], [WS(265), 'ting']] });
// 74 · "Fünf Euro mehr." — a single 5-euro note, huge
Sx(WS(266) - 0.05, { tr: 'zoomIn', cam: PROP(WS(266), WS(269), 540, 960, 1.0, 1.08), punch: [[WS(266) + 0.2, 0.1]],
  draw() { setYears(); if (TT > WS(266)) { const k = sprK(WS(266)); ctx.save(); ctx.translate(540, 960); ctx.scale(k * 3, k * 3); ctx.rotate(-0.08); fillRR(-120, -60, 240, 120, 10, '#b8b0a8'); fillRR(-112, -52, 224, 104, 8, '#cfc6bc'); tText('5', -70, 0, 70, { color: '#6a5a50', shadow: false }); tText('EURO', 40, 26, 22, { color: '#6a5a50', shadow: false }); circ(50, -14, 28, 'rgba(106,90,80,0.3)'); ctx.restore(); } },
  ui() { popText('NUR +5 €', 540, 470, WS(267), 100, '#ffd23f'); }, sfx: [[WS(266) + 0.1, 'swish']] });
// 75 · "Weniger als ein Kinoticket." — the cinema, a ticket that costs more
Sx(WS(269) - 0.05, { tr: 'slide', cam: PROP(WS(269), WS(273), 540, 960, 1.0, 1.06),
  draw() { setCinema(); kinoTicket(540, 960, 1.5, -0.08, WS(269) + 0.1); if (TT > WS(272)) popcorn(880, 1400, 0.9); },
  ui() { info('5 € < 1 KINOTICKET 🎬', WS(271), { y: 420, bg: '#8a1424' }); }, sfx: [[WS(269) + 0.1, 'paperPile'], [WS(272), 'pop']] });
// 76 · "Stattdessen hat ihn das" — Kevin (67) waiting, a clock spinning through the years
Sx(WS(273) - 0.05, { tr: 'cut', cam: MID(WS(273), WS(277)),
  draw() { setCrashRoom(); kvA(540, FY, 1.0, 67, { pose: [[WS(273), 'facepalm']], emo: [[WS(273), 'sad']] }); },
  ui() { if (TT > WS(273)) { ctx.save(); ctx.translate(540, 520); circ(0, 0, 130, '#f4f4f6'); circ(0, 0, 116, '#ffffff'); line(0, 0, Math.cos(TT * 9) * 90, Math.sin(TT * 9) * 90, 10, '#16161c'); line(0, 0, Math.cos(TT * 0.9) * 60, Math.sin(TT * 0.9) * 60, 12, '#16161c'); ctx.restore(); } },
  sfx: [[WS(273), 'clockSpin']] });
// 77 · "Warten über 40.000 Euro gekostet." — bills fly away from Kevin, red −40.000
Sx(WS(277) - 0.05, { tr: 'whipL', cam: MID(WS(277), WS(282)), punch: [[WS(279), 0.12]], shake: [[WS(279), 18, 0.4]],
  draw() { setCrashRoom(); kvA(540, FY, 1.0, 67, { pose: [[WS(277), 'headGrab']], emo: [[WS(277), 'shock']] }); for (let i = 0; i < 12; i++) { const tt = WS(279) + i * 0.06; if (TT < tt) continue; const u = clamp((TT - tt) / 1.0), R = RNG('fly', i); ctx.save(); ctx.globalAlpha = 1 - u * 0.6; bill(540 + R.n(120) + u * (R.f() > 0.5 ? 1 : -1) * 700, 1000 - u * 700, 130, u * 6); ctx.restore(); } },
  ui() { bigNumber('−40.000 €', 540, 470, WS(279), 120, '#ff3b4a', 'DURCHS WARTEN'); }, sfx: [[WS(279), 'bassDrop'], [WS(279) + 0.1, 'moneyRain']] });

// =====================================================================  THE PAY-OFF
// 78 · "Jonas lehnt sich zurück." — Jonas (67) in his garden chair, relaxed
Sx(WS(282) - 0.05, { tr: 'flash', cam: MID(WS(282), WS(286)),
  draw() { setTerrace(); gardenChair(560, FY + 30, 1.2); jnA(540, FY - 30, 1.0, 67, { sit: 1, pose: [[WS(282), 'relax'], [WS(284), { la: [2.45, 1.75], ra: [2.45, 1.75], hl: 'open', hr: 'open', lean: -0.08 }]], emo: [[WS(282), 'calm'], [WS(284), 'smug']] }); },
  ui() {}, sfx: [[WS(283), 'creak']] });
// 79 · "„Und hätte ich nie aufgehört?“" — Jonas raises an eyebrow at Kevin
Sx(WS(286) - 0.05, { tr: 'cut', cam: CU(WS(286), WS(291)),
  draw() { setTerrace(); jnA(540, FY, 1.0, 67, { pose: [[WS(286), 'explainR']], emo: [[WS(286), 'sly']] }); },
  ui() { info('NIE AUFGEHÖRT?', WS(289), { y: 420, bg: '#3b6fd4' }); }, sfx: [[WS(290), 'popHi']] });
// 80 · "Fast 410.000." — the giant number, money rain
Sx(WS(291) - 0.05, { tr: 'zoomIn', cam: MID(WS(291), WS(293)), punch: [[WS(292) + 0.2, 0.14]], shake: [[WS(292) + 0.2, 14, 0.4]],
  draw() { setTerrace(); coinTower(540, FY + 10, countUp(WS(291), WS(292) + 0.6, 0, 409894), 420000, '#3b6fd4', 'JONAS BIS 67', { lc: '#8fb6ff', h: 900, w: 300, noVal: 1 }); cash('410', WS(292) + 0.2, 26); },
  ui() { bigNumber('≈ 410.000 €', 540, 430, WS(292) + 0.2, 110, '#ffd23f'); }, sfx: [[WS(291), 'coinTicks'], [WS(292) + 0.2, 'cashCannon']] });
// 81 · "Kevin, ganz leise:" — Kevin shrinks, takes off his beanie
Sx(WS(293) - 0.05, { tr: 'whipR', cam: CU(WS(293), WS(296)),
  draw() { setTerrace(); kvA(540, FY, 1.0, 67, { pose: [[WS(293), 'calm']], emo: [[WS(293), 'sad']], extras: { look: { beanie: null } } }); },
  ui() { popText('psst…', 760, 600, WS(294), 60, '#ffffff', 0.1); }, sfx: [[WS(294), 'breath']] });
// 82 · "„Spar-Opa …“" — Kevin turns to Jonas, embarrassed
Sx(WS(296) - 0.05, { tr: 'cut', cam: TWO(WS(296), WS(298)),
  draw() { setTerrace(); jnA(750, FY, 1.0, 67, { pose: [[WS(296), 'armsCross']], emo: [[WS(296), 'smug']], turn: -0.35 }); kvA(330, FY, 1.0, 67, { pose: [[WS(296), 'calm']], emo: [[WS(296), 'sad']], turn: 0.35, extras: { look: { beanie: null } } }); },
  ui() { SPAR_OPA(WS(296) + 0.05, 540, 480); }, sfx: [[WS(296) + 0.05, 'stamp']] });
// 83 · "zeigst du mir, wie das geht?" — Jonas shows him the app; both laugh
Sx(WS(298) - 0.05, { tr: 'push', cam: TWO(WS(298), WS(304)),
  draw() { setTerrace(); kvA(340, FY, 1.0, 67, { pose: [[WS(298), 'open'], [WS(302), 'laugh']], emo: [[WS(298), 'confused'], [WS(302), 'laugh']], turn: 0.35, extras: { look: { beanie: null } } }); jnA(740, FY, 1.0, 67, { pose: [[WS(298), 'phone'], [WS(301), { la: [0.12, -0.14], ra: [1.5, -0.35], hr: 'hold' }]], emo: [[WS(298), 'happy'], [WS(302), 'laugh']], turn: -0.35, holdR: holdPhone }); },
  ui() { info('SPARPLAN FÜR OPA 😂', WS(301), { y: 420, bg: '#2c8a5a' }); }, sfx: [[WS(302), 'boing']] });
// 84 · "In welchem Alter hast du angefangen?" — the question to the viewer, both look at us
Sx(WS(304) - 0.05, { tr: 'flash', cam: WIDEC(WS(304), DURATION),
  draw() { setTerrace(); kvA(330, FY - 20, 0.95, 67, { pose: [[WS(304), 'pointCam']], emo: [[WS(304), 'happy']], turn: 0.2, extras: { look: { beanie: null } } }); jnA(760, FY - 20, 0.95, 67, { pose: [[WS(304), 'pointCam']], emo: [[WS(304), 'happy']], turn: -0.2 }); },
  ui() { ctx.save(); const k = sprK(WS(304) + 0.1); ctx.translate(540, 480); ctx.scale(k, k); fillRR(-470, -120, 940, 240, 40, 'rgba(10,14,30,0.94)'); tText('IN WELCHEM ALTER', 0, -40, 72, { color: '#ffffff', shadow: false, maxW: 880 }); tText('HAST DU ANGEFANGEN? 👇', 0, 50, 66, { color: '#ffd23f', shadow: false, maxW: 880 }); ctx.restore(); },
  sfx: [[WS(304) + 0.1, 'sting']] });

// ---- for score.js: dramatic keys (riser + hit), tension beds, releases and accents on this piece's beats
const SP_KEYS = [[WS(15), 0.8, 1.0], [WS(25), 0.6, 0.8], [WS(75), 0.6, 0.9], [WS(79), 0.5, 0.9], [WS(112), 0.9, 1.1], [WS(136), 0.6, 1.0], [WS(144), 0.5, 0.9], [WS(193), 0.7, 0.9],
  [WS(209) + 1.7, 0.9, 1.2], [WS(220), 0.4, 0.9], [WS(222), 0.5, 0.9], [WS(279), 0.8, 1.1], [WS(292) + 0.2, 0.9, 1.2]];
const SP_TENSE = [[WS(23), WS(30) - 0.1], [WS(82), WS(86)], [WS(103), WS(111)], [WS(118), WS(121)], [WS(191), WS(198)], [WS(207), WS(209) + 1.6], [WS(255), WS(259)]];
const SP_REL = [WS(30), WS(87), WS(121) + 0.3, WS(136), WS(209) + 1.7, WS(282), WS(304)];
const SP_ACC = [[WS(6), 'dun'], [WS(46), 'bassDrop'], [WS(76), 'dun'], [WS(138), 'bassDrop'], [WS(158), 'dun'], [WS(175), 'bassDrop'], [WS(198), 'bassDrop']];
