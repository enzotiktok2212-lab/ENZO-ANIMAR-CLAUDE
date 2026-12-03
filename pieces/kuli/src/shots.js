// =====================================================================
//  shots.js — "Dein Kumpel kritzelt mit deinem Kuli" (DE). 60 shots of ~1.0–1.4 s on the voice (75.5 s).
//  Du (teal hoodie) vs dein Kumpel (mustard bomber, auburn curls). Everything centred, a cut on almost every phrase.
//  HUD: the "Akte Kuli" file at the top (stage dots + damage).  Captions: chunk karaoke, spoken word on a box.
// =====================================================================
const du = (x, y, s, T = {}) => char('du', x, y, s, T);
const kp = (x, y, s, T = {}) => char('kumpel', x, y, s, T);
const cop = (x, y, s, T = {}) => char('cop', x, y, s, T);
const FY = FLOOR + 170;   // feet line of the standing characters (s ≈ 1.05 → head centre ≈ FY - 680)
function Sx(t0, o) { S(t0, { raise: 0, lift: 0, ...o }); }
function popText(str, x, y, t0, size, col, rot = 0, rise = 30) { if (TT < t0) return; const k = springEase(TT - t0, 300, 12); ctx.save(); ctx.translate(x, y - (TT - t0) * rise); ctx.rotate(rot); ctx.scale(k, k); tText(str, 0, 0, size, { color: col, stroke: '#0b0912', strokeW: size * 0.2, maxW: 980 }); ctx.restore(); }
function info(str, t0, o = {}) { sticker(str, o.x ?? 540, o.y ?? 440, t0, { bg: o.bg ?? '#141026', fg: o.fg, size: o.size ?? 52, rot: o.rot ?? -0.03 }); }
const CU = (t0, t1, z = 1.75, x = 540, y = 1010) => [[t0, x, y, z], [t1, x, y - 12, z + 0.14]];          // head-and-shoulders
const MID = (t0, t1, z = 1.25, x = 540, y = 1180) => [[t0, x, y, z], [t1, x, y - 15, z + 0.1]];          // waist up, two people
const FULL = (t0, t1, z0 = 1.0, z1 = 1.08, y = 960) => [[t0, 540, y, z0], [t1, 540, y - 8, z1]];
const cash = (seed, t0, n = 22, o = {}) => { if (TT > t0) billRain(seed, t0, n, { spread: 1.4, ...o }); };
const dim = (a = 0.35, c = '0,0,0') => { ctx.fillStyle = `rgba(${c},${a})`; ctx.fillRect(-700, -400, 2500, 2900); };
const darkRays = (c0 = '#1a1230', c1 = '#241a44') => rays(c0, c1, { cy: 960, n: 20, spin: 0.06 });
const holdPen = (sd) => kPen(10, -10, 0.3, -1.1);
const holdPencil = (sd) => kPencil(10, -10, 0.55, -1.1);
const holdShield = (sd) => shield(0, -150, 0.42, 0);
// the pen tip on the sheet: sheet(x,y,s,{rot}) draws the scribble at local (20,120) scaled (1.15,0.95)
function sheetPt(x, y, s, rot, P, u) { const n = Math.max(1, Math.floor(u * (P.length - 1))), [a, b] = P[n - 1], [c, d] = P[n], f = u * (P.length - 1) - (n - 1), X = 20 + 1.15 * lerp(a, c, f), Y = 120 + 0.95 * lerp(b, d, f);
  return [x + s * (X * Math.cos(rot) - Y * Math.sin(rot)), y + s * (X * Math.sin(rot) + Y * Math.cos(rot))]; }
function halo(x, y, s = 1) { ctx.save(); ctx.translate(x, y + Math.sin(TT * 4) * 6); ctx.scale(s, s); glow(0, 0, 160, '#fff2a0', 0.6); ctx.beginPath(); ctx.ellipse(0, 0, 90, 24, 0, 0, TAU); ctx.lineWidth = 16; ctx.strokeStyle = '#ffd23f'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#fff6c0'; ctx.stroke(); ctx.restore(); }
function bigX(x, y, t0, s = 1) { if (TT < t0) return; const k = sprK(t0, 340, 12); ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s); ctx.rotate(0.05); line(-150, -150, 150, 150, 54, '#7a0a14'); line(150, -150, -150, 150, 54, '#7a0a14'); line(-150, -150, 150, 150, 38, '#ff2e4d'); line(150, -150, -150, 150, 38, '#ff2e4d'); ctx.restore(); }
function bigCheck(x, y, t0, s = 1) { if (TT < t0) return; const k = sprK(t0, 340, 12); ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s); glow(0, 0, 300, '#41f08a', 0.5); ctx.beginPath(); ctx.moveTo(-160, 0); ctx.lineTo(-50, 120); ctx.lineTo(170, -150); ctx.lineWidth = 60; ctx.strokeStyle = '#0b5a2c'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineWidth = 42; ctx.strokeStyle = '#41f08a'; ctx.stroke(); ctx.restore(); }
function tumbleweed(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(TT * 5); ctx.scale(s, s); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 90, 40 + i * 5, i * 0.7, 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = i % 2 ? '#a07a40' : '#7a5a2a'; ctx.stroke(); } ctx.restore(); }
function zzz(x, y, t0) { for (let i = 0; i < 3; i++) { const u = ((TT - t0) * 0.7 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); tText('Z', x + u * 80 + i * 10, y - u * 220, 40 + i * 14, { color: '#ffffff', stroke: '#2a4677', strokeW: 8 }); ctx.restore(); } }
function rewindFX(t0, t1) { const u = clamp((TT - t0) / 0.6); if (u >= 1) return; ctx.save(); screenT(); ctx.globalAlpha = 0.6 * (1 - u); const R = RNG('vhs', Math.floor(TT * 30)); for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(0, R.f() * H, W, 3 + R.f() * 12); } tText('◀◀ ZURÜCK', 200, 330, 54, { color: '#ffffff', shadow: false, align: 'left' }); ctx.restore(); }
function bigNumber(str, x, y, t0, size, col, sub) { if (TT < t0) return; const k = sprK(t0, 300, 12); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); glow(0, 0, size * 3, col, 0.35); tText(str, 0, 0, size, { color: col, stroke: '#0b0912', strokeW: size * 0.14, maxW: 980 }); if (sub) tText(sub, 0, size * 0.85, size * 0.36, { color: '#ffffff', stroke: '#0b0912', strokeW: 10, maxW: 900 }); ctx.restore(); }

// =====================================================================  HOOK
// 1 · "Dein super Kumpel…" — written hook on frame one; the friend scribbles on your sheet, you behind, shocked
Sx(0.0, { tr: 'cut', cam: [[0, 540, 1100, 2.4], [0.22, 540, 1100, 1.15], [0.94, 540, 1090, 1.2]], shake: [[0.22, 16, 0.35]],
  draw() { setClassroom(); du(820, FY - 40, 0.92, { pose: [[0, 'idle']], emo: [[0, 'shock']], look: [-0.8, 0.3] }); kp(400, FY, 1.02, { pose: [[0, 'scribble']], emo: [[0, 'sly']], holdR: holdPen, extras: { cap: 1 } }); schoolDesk(430, 1330, 1.3); sheet(430, 1250, 0.32, { rot: 0.5, scrib: 0.3 + TT * 0.3 }); },
  ui() { const k = springEase(TT, 260, 12); ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); ctx.rotate(-0.03); fillRR(-500, -150, 1000, 300, 34, 'rgba(14,18,34,0.94)');
    tText('KUMPEL KRITZELT MIT', 0, -60, 70, { color: '#ffffff', shadow: false, maxW: 900 }); tText('DEINEM KULI = STRAFTAT?', 0, 50, 70, { color: '#ffd23f', shadow: false, maxW: 900 }); ctx.restore(); },
  sfx: [[0.02, 'impact'], [0.22, 'pencil', 0.7]] });
// 2 · "…kritzelt in der" — close on the friend's grin, scribbling hand in front
Sx(0.94, { tr: 'whipR', cam: CU(0.94, 1.68, 1.8, 540, 1020),
  draw() { setClassroom({ blur: 10 }); kp(540, FY, 1.05, { pose: [[0, 'scribble']], emo: [[0, 'sly']], holdR: holdPen, extras: { cap: 1 }, tilt: [[0.94, 0.05]] }); },
  ui() { info('KRITZEL KRITZEL ✏️', 1.0, { y: 420, bg: '#d98a2b' }); }, sfx: [[1.0, 'pencil', 0.7]] });
// 3 · "Schule auf dein Blatt" — top-down on the desk: the pen draws the scribble live
Sx(1.68, { tr: 'zoomIn', cam: [[1.68, 540, 960, 1.05], [2.73, 540, 950, 1.16]],
  draw() { setDeskTop(); const u = 0.15 + (TT - 1.68) * 0.7; sheet(540, 900, 1.2, { rot: -0.04, scrib: u }); const [px, py] = sheetPt(540, 900, 1.2, -0.04, SCR, u); kPen(px - 340 * 0.9 * Math.cos(-2.3), py - 340 * 0.9 * Math.sin(-2.3), 0.9, -2.3 + Math.PI); },
  ui() { info('DEIN BLATT 📄', 1.75, { y: 360, bg: '#1f7391' }); }, sfx: [[1.7, 'pencil', 1.0]] });
// 4 · "Und zwar mit" — you notice: shocked close-up
Sx(2.73, { tr: 'cut', cam: CU(2.73, 3.33, 1.85), punch: [[2.8, 0.08]],
  draw() { setClassroom({ blur: 12 }); du(540, FY, 1.05, { pose: [[0, 'headGrab']], emo: [[0, 'shock']] }); }, sfx: [[2.76, 'shockHit']] });
// 5 · "deinem Kuli." — the pen, hero shot
Sx(3.33, { tr: 'flash', cam: FULL(3.33, 4.22, 1.0, 1.1),
  draw() { darkRays('#0e1c3a', '#16305a'); glow(540, 960, 600, '#7fb0ff', 0.4); kPen(540, 960, 1.35, -0.35, { click: Math.max(0, Math.sin((TT - 3.4) * 12)) }); },
  ui() { popText('DEIN KULI!', 540, 520, 3.45, 110, '#7fd0ff', -0.04, 0); }, sfx: [[3.45, 'click'], [3.6, 'bling']] });
// 6 · "Klingt harmlos?" — the friend, innocent, with a halo
Sx(4.22, { tr: 'whipL', cam: CU(4.22, 5.09, 1.7),
  draw() { setClassroom({ blur: 10 }); kp(540, FY, 1.05, { pose: [[0, 'shrug']], emo: [[0, 'happy']], extras: { cap: 1 } }); halo(540, FY - 860, 1.0); },
  ui() { info('HARMLOS? 😇', 4.3, { y: 420, bg: '#5aa05a' }); }, sfx: [[4.3, 'choir']] });
// 7 · "Ist es aber nicht." — record scratch, you turn serious
Sx(5.09, { tr: 'glitch', cam: CU(5.09, 5.98, 1.8), shake: [[5.15, 14, 0.3]],
  draw() { setClassroom({ blur: 12 }); dim(0.25, '120,0,0'); du(540, FY, 1.05, { pose: [[0, 'armsCross']], emo: [[0, 'serious']] }); },
  ui() { fact('IST ES NICHT!', 5.35, 540, 430, { size: 72, bg: '#ff2e4d' }); }, sfx: [[5.1, 'recordScratch']] });

// =====================================================================  § 303
// 8 · "Das ist Sachbeschädigung," — the scribbled sheet gets the stamp
Sx(5.98, { tr: 'zoomIn', cam: [[5.98, 540, 960, 1.0], [7.41, 540, 960, 1.12]], shake: [[6.45, 20, 0.35]],
  draw() { setDeskTop(); sheet(540, 920, 1.15, { scrib: 1 }); },
  ui() { stampMark('SACHBESCHÄDIGUNG', 6.45, 540, 980, '#ff2e4d', 84, -0.14); }, sfx: [[6.45, 'stamp', 1.2]] });
// 9 · "Paragraf" — the law book slams open
Sx(7.41, { tr: 'push', cam: FULL(7.41, 8.3, 1.0, 1.1),
  draw() { darkRays('#2a0a10', '#3a1018'); lawBook(540, 980, 0.95, 1, { left: 'StGB', right: '§ 303' }); }, sfx: [[7.45, 'thud'], [7.6, 'flip']] });
// 10 · "303 StGB." — the golden plaque
Sx(8.3, { tr: 'flash', cam: FULL(8.3, 9.8, 1.0, 1.12),
  draw() { darkRays('#1a1206', '#2a1e0a'); paraPlaque(540, 960, 1.15, '§ 303', 'STRAFGESETZBUCH', 8.35); twinkles('p1', 100, 500, 880, 900, 14, { c: '#ffe9a0' }); } });
// 11 · "Denn er hat das Aussehen deines…" — before / after
Sx(9.8, { tr: 'slide', cam: FULL(9.8, 11.27, 1.0, 1.06),
  draw() { setDeskTop({ props: false }); sheet(300, 960, 0.62, { rot: -0.05 }); sheet(780, 960, 0.62, { rot: 0.05, scrib: 1 });
    tText('VORHER', 300, 640, 54, { color: '#ffffff', stroke: '#0b0912', strokeW: 12 }); if (TT > 10.3) tText('NACHHER', 780, 640, 54, { color: '#ff5a5a', stroke: '#0b0912', strokeW: 12 }); },
  sfx: [[10.3, 'swish']] });
// 12 · "Blattes dauerhaft verändert." — macro on the ink: it stays
Sx(11.27, { tr: 'zoomIn', cam: [[11.27, 600, 1060, 2.2], [12.57, 600, 1060, 2.45]],
  draw() { setDeskTop({ props: false }); sheet(540, 920, 1.15, { scrib: 1 }); },
  ui() { fact('DAUERHAFT VERÄNDERT', 11.6, 540, 430, { size: 64, bg: '#1f3fb8' }); }, sfx: [[11.6, 'stamp', 0.8]] });
// 13 · "Und genau diesen Satz gibt es eigentlich" — the law book, the line gets highlighted
Sx(12.57, { tr: 'whipU', cam: [[12.57, 540, 980, 1.0], [13.95, 540, 975, 1.1]],
  draw() { darkRays('#2a0a10', '#3a1018'); lawBook(540, 980, 0.95, 1, { left: 'StGB', right: '§ 303 Abs. 2', hl: 12.8, hy: -16, hlText: '…nicht nur vorübergehend verändert' }); },
  ui() { info('DIESER SATZ ☝️', 12.65, { y: 420, bg: '#a8252c' }); }, sfx: [[12.8, 'swish', 0.7]] });

// =====================================================================  GRAFFITI
// 14 · "…wegen Graffiti." — the tags spray onto the train, left to right
Sx(13.95, { tr: 'glitch', cam: [[13.95, 540, 1120, 1.02], [15.44, 540, 1110, 1.1]],
  draw() { setDepot({ spray: clamp((TT - 14.0) / 1.2) }); },
  ui() { popText('GRAFFITI! 🎨', 540, 560, 14.5, 100, '#ff4fa3', -0.05, 0); }, sfx: [[14.0, 'spray', 1.3], [14.5, 'sting']] });
// 15 · "Sprayer kosten die" — a hooded sprayer at night
Sx(15.44, { tr: 'whipR', cam: [[15.44, 560, 1050, 1.3], [16.28, 560, 1040, 1.4]],
  draw() { setDepot({ spray: 1, blur: 3 }); sprayer(560, 1560, 0.95); }, sfx: [[15.45, 'spray', 0.8]] });
// 16 · "Deutsche Bahn nämlich" — the red-white train, close, a tag dripping
Sx(16.28, { tr: 'slash', cam: [[16.28, 540, 1240, 1.9], [17.33, 520, 1240, 2.0]],
  draw() { setDepot({ spray: 1 }); },
  ui() { info('DEUTSCHE BAHN 🚆', 16.35, { y: 420, bg: '#c8202c' }); }, sfx: [[16.35, 'whoosh']] });
// 17 · "jedes Jahr Millionen." — the bill counter explodes
Sx(17.33, { tr: 'zoomIn', cam: FULL(17.33, 18.66, 1.0, 1.1), shake: [[17.9, 18, 0.4]],
  draw() { darkRays('#06301a', '#0b4a28'); const v = Math.min(1, (TT - 17.4) / 0.6); bigNumber(fmtEUR(Math.round(v * 7000000)), 540, 900, 17.4, 140, '#41f08a', 'JEDES JAHR'); cash('mio', 17.5, 30); }, sfx: [[17.5, 'cashCannon'], [17.9, 'cashReg']] });

// =====================================================================  PENALTY
// 18 · "Dafür drohen bis" — the friend in a cell, gulping
Sx(18.66, { tr: 'iris', cam: CU(18.66, 19.55, 1.75),
  draw() { setCell(); kp(540, FY, 1.05, { pose: [[0, 'idle']], emo: [[0, 'gulp']], extras: { sweat: 1, cap: 1 } }); }, sfx: [[18.7, 'creak']] });
// 19 · "zu zwei Jahre Freiheitsstrafe." — the bars slam down
Sx(19.55, { tr: 'cut', cam: MID(19.55, 21.13, 1.3, 540, 1150), shake: [[19.77, 26, 0.45]],
  draw() { setCell(); kp(540, FY, 1.05, { pose: [[0, 'idle'], [19.8, 'bars']], emo: [[0, 'scared']], extras: { sweat: 1, cap: 1 } }); cellBars(19.55); },
  ui() { fact('BIS ZU 2 JAHRE', 20.0, 540, 430, { size: 76, bg: '#ff2e4d' }); }, sfx: [[19.77, 'slam'], [20.0, 'stamp']] });
// 20 · "Oder eine Geldstrafe," — the wallet opens, coins fly out
Sx(21.13, { tr: 'whipL', cam: FULL(21.13, 22.45, 1.0, 1.1),
  draw() { darkRays('#2a1a06', '#3a2608'); wallet(540, 1000, 1.2, k3(21.3, 0.3)); for (let i = 0; i < 8; i++) { const R = RNG('wc', i), t = 21.4 + i * 0.07, u = TT - t; if (u < 0) continue; coin(540 + R.n(300) * u * 1.6, 900 - 900 * u + 1100 * u * u, 50, { sx: Math.cos(TT * 8 + i), label: '€' }); } },
  ui() { fact('ODER GELDSTRAFE', 21.25, 540, 430, { size: 70, bg: '#e8b33a', fg: '#2a1a00' }); }, sfx: [[21.4, 'coinBounce'], [21.3, 'flip']] });
// 21 · "und die richtet sich nach deinem Gehalt:" — the payslip slides in
Sx(22.45, { tr: 'push', cam: FULL(22.45, 24.15, 1.0, 1.08),
  draw() { setPolice({ blur: 14 }); dim(0.35); payslip(540, 980 + (1 - k3(22.5, 0.45)) * 900, 1.15, { rot: 0.02 }); },
  ui() { info('NACH DEINEM GEHALT 💶', 22.9, { y: 400, bg: '#2a4677' }); }, sfx: [[22.5, 'whoosh'], [22.95, 'flip']] });
// 22 · "Wer 1.500 Euro" — zoom on NETTO, the line lights up
Sx(24.15, { tr: 'zoomIn', cam: [[24.15, 540, 1000, 1.25], [25.57, 540, 1000, 1.38]],
  draw() { setPolice({ blur: 14 }); dim(0.35); payslip(540, 980, 1.15, { rot: 0.02, hl: 24.4 }); cash('netto', 24.6, 14); }, sfx: [[24.5, 'cashReg']] });
// 23 · "netto verdient," — the calculator: 1.500 € ÷ 30 Tage
Sx(25.57, { tr: 'whipR', cam: FULL(25.57, 26.42, 1.0, 1.08),
  draw() { darkRays('#0e1c3a', '#16305a'); calculator(540, 1000, 1.25, TT < 25.95 ? '1500:30' : '50', false, TT < 25.95 ? 6 : -1); },
  ui() { info('÷ 30 TAGE', 25.65, { y: 420, bg: '#1f7391' }); }, sfx: [[25.62, 'beep'], [25.75, 'beep', 1.1], [25.95, 'ding']] });
// 24 · "zahlt 50 Euro pro Tagessatz." — every day of the month turns into 50 €
Sx(26.42, { tr: 'blinds', cam: FULL(26.42, 28.47, 1.0, 1.1),
  draw() { darkRays('#2a0a10', '#3a1018'); dayCalendar(540, 1000, 1.08, 26.6); },
  ui() { fact('50 € PRO TAG', 27.0, 540, 400, { size: 76, bg: '#0b7a3c' }); }, sfx: [[26.6, 'clockSpin', 1.4], [27.0, 'cashReg']] });

// =====================================================================  PENCIL
// 25 · "Hätte der Held dagegen einen Bleistift" — rewind; the friend with a pencil instead
Sx(28.47, { tr: 'glitch', cam: CU(28.47, 30.16, 1.6, 540, 1050),
  draw() { setClassroom({ blur: 10 }); kp(540, FY, 1.05, { pose: [[0, 'holdR']], emo: [[0, 'happy']], holdR: holdPencil, extras: { cap: 1 } }); },
  ui() { rewindFX(28.47); info('MIT BLEISTIFT? ✏️', 28.9, { y: 420, bg: '#e8b33a', fg: '#2a1a00' }); }, sfx: [[28.5, 'tapeRewind'], [28.9, 'pop']] });
// 26 · "genommen, wäre alles wegradierbar." — the eraser wipes the graphite away
Sx(30.16, { tr: 'zoomIn', cam: FULL(30.16, 31.94, 1.0, 1.1),
  draw() { setDeskTop({ props: false }); const e = clamp((TT - 30.4) / 1.3); sheet(540, 920, 1.15, { graphite: 1, erase: e }); const R = RNG('er'); eraserBlock(560 + Math.sin(TT * 22) * 140, 1060 + Math.cos(TT * 11) * 90, 1.5, 0.3); },
  ui() { if (TT > 31.3) bigCheck(540, 700, 31.3, 0.8); }, sfx: [[30.4, 'eraser', 1.3], [31.3, 'ding']] });
// 27 · "Ein Staedtler für 50 Cent," — the pencil and its price
Sx(31.94, { tr: 'whipL', cam: FULL(31.94, 33.52, 1.0, 1.1),
  draw() { darkRays('#2a2006', '#3a2c08'); glow(540, 960, 500, '#ffe08a', 0.4); kPencil(540, 860, 1.35, -0.3); priceTag(560, 1120, 1.2, '0,50 €', 32.5); }, sfx: [[32.0, 'swish'], [32.5, 'cashReg']] });
// 28 · "und schon keine Straftat." — relief, a big green tick
Sx(33.52, { tr: 'iris', cam: CU(33.52, 34.84, 1.6, 540, 1050),
  draw() { setClassroom({ blur: 10 }); kp(540, FY, 1.05, { pose: [[0, 'cheer']], emo: [[0, 'relief']], extras: { cap: 1 } }); },
  ui() { fact('KEINE STRAFTAT ✓', 33.7, 540, 420, { size: 74, bg: '#0b7a3c' }); }, sfx: [[33.7, 'buzzerWin']] });

// =====================================================================  BUT: THE PEN
// 29 · "Aber er nahm" — glitch back: the friend scribbling with your pen, red light
Sx(34.84, { tr: 'glitch', cam: CU(34.84, 35.58, 1.85), shake: [[34.9, 18, 0.3]],
  draw() { setClassroom({ blur: 10 }); dim(0.3, '140,0,0'); kp(540, FY, 1.05, { pose: [[0, 'scribble']], emo: [[0, 'sly']], holdR: holdPen, extras: { cap: 1 } }); },
  ui() { stampMark('ABER: KULI!', 34.95, 540, 450, '#ff2e4d', 90, -0.1); }, sfx: [[34.9, 'shockHit']] });
// 30 · "deinen Kuli für" — the pen turns in the light
Sx(35.58, { tr: 'spin', cam: FULL(35.58, 36.68, 1.0, 1.1),
  draw() { darkRays('#0e1c3a', '#16305a'); glow(540, 960, 600, '#7fb0ff', 0.4); kPen(540, 960, 1.4, -0.35 + Math.sin(TT * 2) * 0.08); }, sfx: [[35.62, 'bling']] });
// 31 · "zwölf Euro." — the price tag swings in
Sx(36.68, { tr: 'cut', cam: [[36.68, 540, 1060, 1.35], [37.54, 540, 1060, 1.45]], punch: [[36.75, 0.07]],
  draw() { darkRays('#0e1c3a', '#16305a'); kPen(540, 900, 1.2, -0.35); priceTag(560, 1180, 1.4, '12,00 €', 36.72); cash('12', 36.8, 10); }, sfx: [[36.75, 'cashReg']] });
// 32 · "Und Kuli-Tinte kriegt nicht mal" — the eraser rubs, the ink stays
Sx(37.54, { tr: 'whipU', cam: [[37.54, 600, 1060, 1.6], [38.53, 600, 1060, 1.75]],
  draw() { setDeskTop({ props: false }); sheet(540, 920, 1.15, { scrib: 1 }); eraserBlock(600 + Math.sin(TT * 24) * 120, 1080 + Math.cos(TT * 12) * 60, 1.4, 0.3); },
  ui() { bigX(540, 700, 38.1, 0.6); }, sfx: [[37.6, 'eraser', 0.9], [38.1, 'errorBuzz']] });
// 33 · "ein Tintenkiller weg." — not even the ink killer
Sx(38.53, { tr: 'slash', cam: [[38.53, 600, 1060, 1.6], [39.98, 600, 1060, 1.72]],
  draw() { setDeskTop({ props: false }); sheet(540, 920, 1.15, { scrib: 1 }); inkKiller(620 + Math.sin(TT * 18) * 110, 1040 + Math.cos(TT * 9) * 60, 1.2, -0.5); },
  ui() { info('TINTENKILLER ✗', 38.6, { y: 420, bg: '#2f6df6' }); bigX(540, 760, 39.2, 0.7); }, sfx: [[38.6, 'eraser', 1.2], [39.2, 'errorBuzz']] });

// =====================================================================  STRAFANTRAG
// 34 · "Deshalb stellst du einen Strafantrag." — at the police counter (both facing camera)
Sx(39.98, { tr: 'whipR', cam: MID(39.98, 41.76, 1.22, 540, 1170),
  draw() { setPolice(); cop(760, FY - 60, 0.92, { pose: [[0, 'idle']], emo: [[0, 'serious']] }); du(330, FY, 1.02, { pose: [[0, 'pointR']], emo: [[0, 'determined']] }); counterDesk(1380); formDoc(560, 1430, 0.34, 'STRAFANTRAG', { rot: 0.05 }); },
  ui() { info('STRAFANTRAG 📝', 40.1, { y: 400, bg: '#2a4677' }); }, sfx: [[40.05, 'doorbell'], [40.6, 'flip']] });
// 35 · "Paragraf" — the form fills itself, ticks, signature
Sx(41.76, { tr: 'zoomIn', cam: FULL(41.76, 43.0, 1.0, 1.08),
  draw() { setPolice({ blur: 14 }); dim(0.3); formDoc(540, 960, 1.15, 'STRAFANTRAG', { fill: 41.8, tick: 42.3, sign: 42.5 }); }, sfx: [[41.85, 'typing', 0.6], [42.3, 'tick'], [42.5, 'pencil', 0.6]] });
// 36 · "303c StGB." — the plaque
Sx(43.0, { tr: 'flash', cam: FULL(43.0, 44.32, 1.0, 1.1),
  draw() { darkRays('#1a1206', '#2a1e0a'); paraPlaque(540, 960, 1.15, '§ 303c', 'STRAFANTRAG NÖTIG', 43.05); twinkles('p2', 100, 500, 880, 900, 12, { c: '#ffe9a0' }); } });
// 37 · "Ohne ihn passiert nämlich meistens gar nichts." — the officer dozes, a tumbleweed rolls by
Sx(44.32, { tr: 'blinds', cam: MID(44.32, 46.53, 1.25, 540, 1170),
  draw() { setPolice(); cop(540, FY - 40, 1.0, { pose: [[0, 'armsCross']], emo: [[0, 'sleepy']], tilt: [[44.32, 0.15]] }); counterDesk(1420); tumbleweed(-200 + (TT - 44.32) * 700, 1560, 0.8); },
  ui() { zzz(640, 620, 44.32); info('OHNE ANTRAG: NICHTS 😴', 44.5, { y: 400, bg: '#4a5568' }); }, sfx: [[44.4, 'snore'], [45.2, 'whoosh', 0.6]] });

// =====================================================================  STAATSANWALTSCHAFT
// 38 · "Doch zwei Wochen später" — calendar pages fly
Sx(46.53, { tr: 'whipL', cam: FULL(46.53, 48.02, 1.0, 1.08),
  draw() { darkRays('#2a0a10', '#3a1018'); const d = Math.min(26, 12 + Math.floor((TT - 46.6) * 12)); calendarPage(540, 960, 1.4, 'NOVEMBER', String(Math.max(12, d)), ((TT - 46.6) * 12) % 1); },
  ui() { fact('+ 14 TAGE', 46.8, 540, 420, { size: 80, bg: '#c8202c' }); }, sfx: [[46.6, 'clockSpin', 1.3]] });
// 39 · "kommt Post von der Staatsanwaltschaft:" — your mailbox, the letter pops out
Sx(48.02, { tr: 'zoomIn', cam: FULL(48.02, 49.29, 1.0, 1.15),
  draw() { setHallway(); mailboxes(540, 960, 1.15, 2, k3(48.3, 0.4)); },
  ui() { info('📬 STAATSANWALTSCHAFT', 48.4, { y: 400, bg: '#1b1530' }); }, sfx: [[48.3, 'creak', 1.4], [48.4, 'notify']] });
// 40 · "Verfahren eingestellt." — the letter, stamped
Sx(49.29, { tr: 'push', cam: FULL(49.29, 50.68, 1.0, 1.08), shake: [[49.65, 22, 0.35]],
  draw() { setHallway({ blur: 12 }); dim(0.3); officialLetter(540, 980, 1.1, {}); },
  ui() { stampMark('EINGESTELLT', 49.65, 540, 1000, '#ff2e4d', 104, -0.16); }, sfx: [[49.65, 'stamp', 1.3]] });
// 41 · "Wegen Geringfügigkeit." — under the magnifier the damage is tiny; the friend laughs
Sx(50.68, { tr: 'iris', cam: FULL(50.68, 51.97, 1.0, 1.08),
  draw() { setClassroom({ blur: 12 }); dim(0.3); magnifier(540, 900, 1.6, () => { ctx.save(); ctx.scale(0.25, 0.25); sheet(0, 0, 1, { scrib: 1 }); ctx.restore(); }); },
  ui() { info('GERINGFÜGIG 🤏', 50.75, { y: 420, bg: '#e8b33a', fg: '#2a1a00' }); }, sfx: [[50.75, 'boing']] });

// =====================================================================  SCHADENSERSATZ
// 42 · "Also verlangst du Schadensersatz." — you, determined, point; bills
Sx(51.97, { tr: 'whipR', cam: CU(51.97, 53.7, 1.6, 540, 1060),
  draw() { setHallway({ blur: 10 }); du(540, FY, 1.05, { pose: [[0, 'armsCross'], [52.3, 'pointR']], emo: [[0, 'determined']] }); cash('se', 52.9, 16); },
  ui() { fact('SCHADENSERSATZ!', 52.9, 540, 420, { size: 74, bg: '#0b7a3c' }); }, sfx: [[52.3, 'swish'], [52.9, 'cashReg']] });
// 43 · "Paragraf 823" — the scales of justice
Sx(53.7, { tr: 'zoomOut', cam: FULL(53.7, 54.9, 1.0, 1.08, 1000),
  draw() { darkRays('#0e1c3a', '#16305a'); balance(540, 1500, 1.15, Math.sin(TT * 2.2) * 0.12, () => tText('§', 0, -40, 90, { color: '#ffd23f' }), () => coin(0, -50, 50, { label: '€', sx: Math.cos(TT * 3) })); }, sfx: [[53.8, 'scaleCreak']] });
// 44 · "BGB." — the plaque
Sx(54.9, { tr: 'flash', cam: FULL(54.9, 56.16, 1.0, 1.1),
  draw() { darkRays('#1a1206', '#2a1e0a'); paraPlaque(540, 960, 1.15, '§ 823', 'BÜRGERLICHES GESETZBUCH', 54.95); twinkles('p3', 100, 500, 880, 900, 12, { c: '#ffe9a0' }); } });

// =====================================================================  INSURANCE
// 45 · "Zahlt das nicht seine Haftpflichtversicherung?" — the friend holds up his insurance shield
Sx(56.16, { tr: 'whipL', cam: [[56.16, 540, 900, 1.35], [58.08, 540, 890, 1.45]],
  draw() { setClassroom({ blur: 10 }); kp(540, FY, 1.05, { pose: [[0, 'raiseR']], emo: [[0, 'smug']], extras: { cap: 1 } }); shield(540, 600, 0.5, 0); },
  ui() { info('HAFTPFLICHT? 🛡️', 56.3, { y: 760, bg: '#2f6df6' }); }, sfx: [[56.3, 'bling']] });
// 46 · "Leider nein." — the shield cracks
Sx(58.08, { tr: 'cut', cam: FULL(58.08, 58.85, 1.15, 1.25), shake: [[58.35, 26, 0.4]],
  draw() { darkRays('#2a0a10', '#3a1018'); shield(540, 960, 1.2, k3(58.3, 0.25)); }, sfx: [[58.3, 'glassCrack']] });
// 47 · "Denn wer absichtlich etwas kaputt macht," — the insurer's letter: rejected, intent
Sx(58.85, { tr: 'push', cam: FULL(58.85, 60.67, 1.0, 1.08), shake: [[59.3, 18, 0.3]],
  draw() { setHallway({ blur: 12 }); dim(0.3); officialLetter(540, 980, 1.1, { from: 'VERSICHERUNG', subj: 'Ihr Schadensfall', subj2: 'Absicht (Vorsatz) ist nicht versichert' }); },
  ui() { stampMark('ABGELEHNT', 59.3, 540, 980, '#ff2e4d', 104, -0.14); info('ABSICHT = VORSATZ', 60.0, { y: 420, bg: '#a8252c' }); }, sfx: [[59.3, 'stamp', 1.2]] });
// 48 · "ist nicht versichert." — the friend goes pale
Sx(60.67, { tr: 'zoomIn', cam: CU(60.67, 61.71, 1.85), punch: [[60.75, 0.08]],
  draw() { setClassroom({ blur: 12 }); kp(540, FY, 1.05, { pose: [[0, 'headGrab']], emo: [[0, 'shock']], extras: { pale: 1, sweat: 1, cap: 1 } }); },
  ui() { fact('NICHT VERSICHERT', 60.75, 540, 420, { size: 72, bg: '#ff2e4d' }); }, sfx: [[60.75, 'shockHit']] });

// =====================================================================  BLECHEN
// 49 · "Folglich muss der Held selbst blechen:" — pockets out, a moth flies out of the wallet
Sx(61.71, { tr: 'whipR', cam: MID(61.71, 63.44, 1.3, 540, 1150),
  draw() { setClassroom({ blur: 8 }); kp(540, FY, 1.05, { pose: [[0, 'pocketsOut']], emo: [[0, 'sad']], extras: { cap: 1 } }); wallet(540, 1420, 0.45, 1, { moth: 62.3 }); },
  ui() { info('SELBST BLECHEN 💸', 61.8, { y: 400, bg: '#d98a2b' }); }, sfx: [[61.8, 'sadTrombone', 0.7], [62.3, 'squeak']] });
// 50 · "ein neues Blatt." — one fresh sheet floats down into a spotlight
Sx(63.44, { tr: 'iris', cam: FULL(63.44, 64.39, 1.0, 1.08),
  draw() { setDark('#141026', '#05030c'); glow(540, 960, 600, '#fff3c0', 0.45); const u = TT - 63.44; sheet(540 + Math.sin(u * 4) * 60, 700 + Math.min(1, u * 1.4) * 260, 0.9, { rot: Math.sin(u * 3) * 0.2, clean: true }); }, sfx: [[63.5, 'flip'], [63.6, 'bubble']] });

// =====================================================================  1 CENT
// 51 · "Dein Block ist von Aldi," — the discount-store aisle
Sx(64.39, { tr: 'whipL', cam: FULL(64.39, 65.56, 1.0, 1.1),
  draw() { setShop(); collegeBlock(540, 1000, 1.1, '#2f6df6'); },
  ui() { info('DISCOUNTER 🛒', 64.5, { y: 400, bg: '#c8202c' }); }, sfx: [[64.45, 'swish'], [64.6, 'beep']] });
// 52 · "100 Blatt für einen Euro." — the price tag
Sx(65.56, { tr: 'cut', cam: [[65.56, 540, 1020, 1.15], [67.16, 540, 1020, 1.25]], punch: [[66.4, 0.06]],
  draw() { setShop({ blur: 12 }); collegeBlock(540, 960, 1.15, '#2f6df6'); priceTag(600, 1260, 1.4, '1,00 €', 66.35); }, sfx: [[66.35, 'cashReg']] });
// 53 · "Dein Blatt ist also" — the division
Sx(67.16, { tr: 'blinds', cam: FULL(67.16, 68.41, 1.0, 1.06),
  draw() { darkRays('#06301a', '#0b4a28'); calculator(540, 1000, 1.25, TT < 67.7 ? '1:100' : '0,01', false, TT < 67.7 ? 3 : -1); },
  ui() { info('1 € ÷ 100 BLATT', 67.25, { y: 420, bg: '#0b7a3c' }); }, sfx: [[67.3, 'beep'], [67.5, 'beep', 1.1], [67.7, 'ding']] });
// 54 · "genau einen Cent wert." — a giant cent spins in
Sx(68.41, { tr: 'zoomIn', cam: FULL(68.41, 69.48, 1.0, 1.12), shake: [[69.03, 18, 0.35]],
  draw() { rays('#5a1e00', '#a8420f', { cy: 960, spin: 0.4 }); copperCent(540, 940, 280, { sx: 0.55 + 0.45 * Math.abs(Math.cos((TT - 68.4) * 2.4)) }); },
  ui() { bigNumber('0,01 €', 540, 1340, 69.03, 120, '#ffd23f'); }, sfx: [[68.45, 'coinBounce'], [69.03, 'ting']] });

// =====================================================================  MAHNBESCHEID
// 55 · "Und einklagen?" — the court house
Sx(69.48, { tr: 'whipU', cam: [[69.48, 540, 980, 1.0], [70.37, 540, 960, 1.12]],
  draw() { setCourt(); },
  ui() { info('EINKLAGEN? ⚖️', 69.55, { y: 1200, bg: '#6a5a3a' }); }, sfx: [[69.55, 'pop']] });
// 56 · "Allein der Mahnbescheid" — the form drops on the table
Sx(70.37, { tr: 'push', cam: FULL(70.37, 71.44, 1.0, 1.08), shake: [[70.6, 16, 0.3]],
  draw() { setCourt({ blur: 14 }); dim(0.35); formDoc(540, 960 - (1 - k3(70.4, 0.25)) * 1200, 1.1, 'MAHNBESCHEID', { col: '#8a1c22', dmg: '0,01 €', fill: 70.6 }); }, sfx: [[70.6, 'thud'], [70.65, 'typing', 0.6]] });
// 57 · "kostet dich über 30 Euro." — the scales: 1 cent against more than 30 €
Sx(71.44, { tr: 'zoomOut', cam: FULL(71.44, 73.12, 1.0, 1.08, 1000), shake: [[72.4, 18, 0.35]],
  draw() { darkRays('#2a0a10', '#3a1018'); const tl = lerp(0, -0.32, k3(72.3, 0.5)); balance(540, 1500, 1.15, -tl, () => copperCent(0, -40, 50, {}), () => { bill(0, -40, 160, -0.1, 1, { label: '€' }); bill(10, -80, 160, 0.1, 1, { label: '€' }); tText('30+ €', 0, -150, 56, { color: '#ffffff', stroke: '#0b0912', strokeW: 10 }); }); },
  ui() { fact('ÜBER 30 € FÜR 1 CENT', 72.4, 540, 420, { size: 64, bg: '#ff2e4d' }); }, sfx: [[72.3, 'scaleCreak'], [72.4, 'cashReg']] });

// =====================================================================  ENDING
// 58 · "Das weiß er natürlich." — the friend taps his temple, smug
Sx(73.12, { tr: 'whipL', cam: CU(73.12, 74.29, 1.75),
  draw() { setClassroom({ blur: 10 }); kp(540, FY, 1.05, { pose: [[0, 'tapTemple']], emo: [[0, 'sly']], extras: { cap: 1 } }); },
  ui() { info('🧠 GENAU DESHALB', 73.25, { y: 420, bg: '#d98a2b' }); }, sfx: [[73.2, 'popHi']] });
// 59 · "Und deshalb zahlt" — he strolls off whistling, you face-palm
Sx(74.29, { tr: 'slide', cam: MID(74.29, 75.2, 1.2, 540, 1170),
  draw() { setClassroom(); du(320, FY, 1.0, { pose: [[0, 'facepalm']], emo: [[0, 'angry']], extras: { angerMark: 1 } }); kp(700 + (TT - 74.29) * 90, FY, 1.0, { pose: [[0, 'hips']], emo: [[0, 'happy']], walk: 1, extras: { cap: 1 } }); },
  sfx: [[74.35, 'whistle']] });
// 60 · "er nicht." — the stamp on the file, end
Sx(75.2, { tr: 'cut', cam: FULL(75.2, 76.2, 1.05, 1.15), shake: [[75.3, 24, 0.4]],
  draw() { setDeskTop(); sheet(540, 920, 1.15, { scrib: 1 }); copperCent(820, 1300, 90, { sx: 1 }); },
  ui() { stampMark('ER ZAHLT NICHT', 75.3, 540, 960, '#ff2e4d', 96, -0.12); }, sfx: [[75.3, 'stamp', 1.4]] });

// ---- the file HUD from "Sachbeschädigung" on (stage + damage), not over the full-screen plaques
const STAGE_T = [5.98, 39.98, 46.53, 51.97, 56.16, 69.48];
for (const s of SHOTS) if (s.t0 >= 5.9 && !s.hud) s.hud = () => { const st = STAGE_T.filter((t) => TT >= t).length, dmg = TT >= 69.03 ? '0,01 €' : TT >= 63.44 ? '1 BLATT' : '1 BLATT?'; akteHud(st, dmg); };
