// =====================================================================
//  shots.js — "100 Millionen sofort oder mit 100 Euro zurück ins Jahr 2010?" (DE). ~75 shots on the voice (95.2 s, video 96 s).
//  Kevin (mustard hoodie, black beanie; red in the fan zone) takes 2010; Jonas (white sweater, purple stripe, glasses) takes the money.
//  Two eras, two looks: look2010() (warm camcorder) and the cool neon of 2026; the year chip at the top flips at every jump.
//  Times come from the words: WS(i) = start of word i (voice/words_asr.json, see data.js).
// =====================================================================
const WS = (i) => WORDS[i].s;
const kv = (x, y, s, T = {}) => char('kevin', x, y, s, T);
const kr = (x, y, s, T = {}) => char('kevin', x, y, s, { ...T, extras: { ...(T.extras || {}), look: REDTOP } });
const jn = (x, y, s, T = {}) => char('jonas', x, y, s, T);
function Sx(t0, o) { S(t0, { raise: 0, lift: 0, ...o }); }
const WIDEC = (t0, t1, x = 540) => [[t0, x, 1262, 1.02], [t1, x, 1246, 1.16]];
const MID = (t0, t1, x = 540) => [[t0, x, 1150, 1.5], [t1, x, 1136, 1.7]];
const CU = (t0, t1, x = 540) => [[t0, x, 1068, 2.15], [t1, x, 1056, 2.38]];
const XCU = (t0, t1, x = 540) => [[t0, x, 1050, 2.6], [t1, x, 1046, 2.75]];
const PROP = (t0, t1, x = 540, y = 960, z0 = 1.0, z1 = 1.08) => [[t0, x, y, z0], [t1, x, y - 10, z1 + (z1 - z0) * 0.8 + 0.04]];
const TWO = (t0, t1, x = 540) => [[t0, x, 1190, 1.22], [t1, x, 1180, 1.34]];
function popText(str, x, y, t0, size, col, rot = 0, rise = 0) { if (TT < t0) return; const k = springEase(TT - t0, 320, 12); ctx.save(); ctx.translate(x, y - (TT - t0) * rise); ctx.rotate(rot); ctx.scale(k, k); tText(str, 0, 0, size, { color: col, stroke: '#0b0912', strokeW: size * 0.2, maxW: 980 }); ctx.restore(); }
function info(str, t0, o = {}) { sticker(str, o.x ?? 540, o.y ?? 420, t0, { bg: o.bg ?? '#141026', fg: o.fg, size: o.size ?? 54, rot: o.rot ?? -0.03 }); }
function bigNumber(str, x, y, t0, size, col, sub) { if (TT < t0) return; const k = sprK(t0, 300, 12); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); glow(0, 0, size * 3, col, 0.35); tText(str, 0, 0, size, { color: col, stroke: '#0b0912', strokeW: size * 0.14, maxW: 980 }); if (sub) tText(sub, 0, size * 0.85, size * 0.36, { color: '#ffffff', stroke: '#0b0912', strokeW: 10, maxW: 900 }); ctx.restore(); }
function countUp(t0, t1, v0, v1) { return lerp(v0, v1, EZ.o3(clamp((TT - t0) / (t1 - t0)))); }
const cash = (seed, t0, n = 22, o = {}) => { if (TT > t0) billRain(seed, t0, n, { spread: 2.2, ...o }); };
setFanzone = blurSet(lightSet('setFanzone', setFanzone)); setBetShop = blurSet(lightSet('setBetShop', setBetShop)); setPark = blurSet(lightSet('setPark', setPark)); setAttic = blurSet(lightSet('setAttic', setAttic)); setYard = blurSet(lightSet('setYard', setYard)); setRoom10 = blurSet(lightSet('setRoom10', setRoom10)); setPost10 = blurSet(lightSet('setPost10', setPost10)); setDump = blurSet(lightSet('setDump', setDump));
const holdPhone = (side) => { ctx.save(); ctx.rotate(-0.15 * side); fillRR(-34, -20, 68, 126, 13, '#111'); fillRR(-28, -13, 56, 112, 9, '#12351f'); tText('70', 0, 32, 34, { color: '#5dffa0', shadow: false }); tText('MIO', 0, 62, 20, { color: '#5dffa0', shadow: false }); ctx.restore(); };
const holdOldPhone = (side) => { ctx.save(); ctx.rotate(-0.15 * side); fillRR(-27, -30, 54, 132, 14, '#3a4660'); fillRR(-20, -20, 40, 44, 4, '#9ed08a'); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) fillRR(-19 + c * 14, 32 + r * 15, 10, 10, 3, '#c9d2e4'); line(18, -30, 18, -64, 6, '#3a4660'); ctx.restore(); };
const holdHundred = () => { ctx.save(); ctx.rotate(0.12); euro100(0, 20, 210, 0); ctx.restore(); };
const holdSlip = () => { ctx.save(); ctx.translate(0, 30); betSlip(0, 0, 0.36, 0, 0.1); ctx.restore(); };
const holdVuvu = (rot = -0.4) => () => vuvuzela(0, 20, 0.8, rot, '#ffcf1f');
const holdPack = (o = {}) => () => parcel(0, 120, 0.62, { noShadow: 1, ...o });
const holdUsb = () => usbStick(0, 0, 0.42, 0.2);
const holdMarker = () => { ctx.save(); ctx.rotate(-0.5); fillRR(-13, -70, 26, 110, 9, '#e8262f'); fillRR(-9, -94, 18, 28, 4, '#2a2030'); ctx.restore(); };
function mathLine(t0, parts, y = 760, gap = 26) { const sizes = parts.map((p) => p[2] ?? 70), ws = parts.map((p, i) => textW(p[0], sizes[i])); let x = 540 - (ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1)) / 2; parts.forEach(([str, col, size], i) => { const tt = t0 + i * 0.22; if (TT >= tt) { const k = springEase(TT - tt, 360, 13); ctx.save(); ctx.translate(x + ws[i] / 2, y); ctx.scale(k, k); tText(str, 0, 0, sizes[i], { color: col ?? '#ffffff', stroke: '#0b0912', strokeW: sizes[i] * 0.16 }); ctx.restore(); } x += ws[i] + gap; }); }
// ---- entrance animations: each prop enters its shot with its own move; score.js gives each a sound
const ENT_AT = (i) => E0 + 0.04 + i * 0.1;
function entWrap(fn, kind) {
  return function (x, y, ...a) {
    const i = ENT_N++, t = TT - ENT_AT(i); if (t < 0) return;
    const u = EZ.o3(clamp(t / 0.38)), k = springEase(t, 300, 12), side = i % 2 ? 1 : -1; ctx.save(); ctx.translate(x, y);
    if (kind === 'drop') { ctx.translate(0, -(1 - u) * 700); const sq = t > 0.3 ? Math.exp(-(t - 0.3) * 10) * Math.sin((t - 0.3) * 30) * 0.06 : 0; ctx.scale(1 + sq, 1 - sq); }
    else if (kind === 'rise') { ctx.translate(0, (1 - u) * 800); ctx.rotate((1 - u) * 0.15 * side); }
    else if (kind === 'pop') ctx.scale(k, k);
    else if (kind === 'spin') { ctx.rotate((1 - u) * -1.4); ctx.scale(k, k); }
    else if (kind === 'drive') { const ud = EZ.o3(clamp(t / 0.5)); ctx.translate(-(1 - ud) * 1300, 0); }
    ctx.translate(-x, -y); fn(x, y, ...a); ctx.restore();
  };
}
const parcelIn = entWrap(parcel, 'drop'), desk10In = entWrap(desk10, 'rise'), bugattiIn = entWrap(bugatti, 'drive'), cupIn = entWrap(cup, 'spin'), usbIn = entWrap(usbStick, 'spin'), binIn = entWrap(bin, 'rise'), postBoxIn = entWrap(postBox, 'rise'), driveIn = entWrap(hardDrive, 'drop'), phoneIn = entWrap(phoneShot, 'rise');
// ---- small story helpers
function hookCard() {   // the two options, readable on the very first frame
  const k = 1 + 0.025 * Math.sin(TT * 7); for (const [x, a, b, bg, fg, rot, on] of [[285, '100 MIO. €', 'SOFORT', '#7a3e00', '#ffe27a', -0.04, 1], [795, 'ZURÜCK INS', 'JAHR 2010', '#0b2a6a', '#8fe9ff', 0.04, 1]]) { if (!on) continue; ctx.save(); ctx.translate(x, 470); ctx.rotate(rot); ctx.scale(k, k); fillRR(-232, -106, 480, 232, 34, 'rgba(0,0,0,0.4)'); fillRR(-240, -116, 480, 232, 34, bg); rrPath(-230, -106, 460, 212, 28); ctx.lineWidth = 6; ctx.strokeStyle = fg; ctx.stroke(); tText(a, 0, -44, 78, { color: '#ffffff', shadow: false, maxW: 430 }); tText(b, 0, 46, 84, { color: fg, shadow: false, maxW: 430 }); ctx.restore(); }
  ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.06); fillRR(-96, -46, 192, 92, 46, '#e8262f'); tText('ODER?', 0, 3, 54, { color: '#ffffff', shadow: false }); ctx.restore();
}
function slamNum(str, t0, y = 420, size = 112, col = PAL.yellow) { if (TT < t0) return; const k = springEase(TT - t0, 300, 11), sc = k * (1 + 0.6 * Math.max(0, 1 - (TT - t0) / 0.12)); ctx.save(); ctx.translate(540, y); ctx.scale(sc, sc); tText(str, 0, 0, size, { color: col, stroke: '#2a1400', strokeW: size * 0.2, maxW: 1000 }); ctx.restore(); }
// the two choice cards of the studio
function iconCard(x, y, top, big, sub, col, t0, icon) {
  if (TT < t0) return; const k = springEase(TT - t0, 260, 15), w = 470, h = 400; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; fillRR(-w / 2, -h / 2, w, h, 34, col); ctx.restore(); relief(-w / 2 - 6, -h / 2 - 6, w / 2 + 6, h / 2 + 6, () => { rrPath(-w / 2, -h / 2, w, h, 34); ctx.fillStyle = lin(0, -h / 2, 0, h / 2, [[0, mixHex(col, '#ffffff', 0.3)], [0.5, col], [1, mixHex(col, '#000000', 0.3)]]); ctx.fill(); }, { r: 16, rim: 0 }); rrPath(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 27); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.stroke(); tText(top, 0, -h / 2 + 38, 30, { color: '#ffffff', shadow: false, letter: 3, weight: 800 });
  const ik = springEase(TT - t0 - 0.12, 280, 12), bob = Math.sin(TT * 3 + x) * 4; ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2 + 22, -h / 2 + 66, w - 44, 184, 18); ctx.fillStyle = 'rgba(10,8,30,0.4)'; ctx.fill(); ctx.clip(); ctx.translate(0, -h / 2 + 158 + bob); ctx.scale(ik, ik);
  if (icon === 'cash') { glow(0, 0, 200, '#a6f0b4', 0.3); briefcase(0, 66, 0.46, 1); } else { portal(-92, -2, 72, {}); euro100(98, 4, 180, -0.1); } ctx.restore();
  tText(big, 0, h / 2 - 98, 52, { color: '#fff', maxW: w - 36 }); tText(sub, 0, h / 2 - 42, 30, { color: '#ffffff', shadow: false, weight: 800, maxW: w - 40 }); ctx.restore(); }
const cards = (t0) => { tText('WAS NIMMST DU?', 540, 230, 74, { color: PAL.yellow, stroke: '#240b5e', strokeW: 15, maxW: 1000 }); iconCard(282, 500, 'SOFORT', '100 MIO. €', 'AUF DIE HAND', PAL.green, t0, 'cash'); iconCard(798, 500, 'ZEITREISE', 'JAHR 2010', 'MIT 100 €', PAL.orange, t0 + 0.06, 'gate'); tText('VS', 540, 500, 54, { color: '#fff', stroke: PAL.red, strokeW: 28 }); };
const STUDIO = { ledL: '100 M', ledR: '2010' };
const YD = 900;
function splitEven(top, bottom) {
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -400, 1700, YD + 400); ctx.clip(); top(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-300, YD, 1700, 1500); ctx.clip(); bottom(); ctx.restore(); line(-300, YD, 1400, YD, 14, '#ffffff');
}
function lock(x, y, s, t0) { const k = zPop(t0); if (!k) return; ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s); ctx.beginPath(); ctx.arc(0, -46, 54, Math.PI, 0); ctx.lineWidth = 24; ctx.strokeStyle = '#c9ced8'; ctx.stroke(); fillRR(-86, -46, 172, 140, 24, '#ffd23f'); circ(0, 10, 18, '#7a5a10'); fillRR(-7, 10, 14, 46, 4, '#7a5a10'); ctx.restore(); }
function planBoard(x, y, s, t0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.03); fillRR(-300, -260, 620, 540, 14, 'rgba(0,0,0,0.35)'); fillRR(-310, -272, 620, 540, 14, '#fff8e4'); fillRR(-310, -272, 620, 84, 14, '#e0a020'); tText('KEVINS PLAN', 0, -228, 54, { color: '#ffffff', shadow: false }); [['1.', '⚽', 0], ['2.', '₿ ?', 0.22], ['3.', '€ € €', 0.44]].forEach(([n, v, d], i) => { if (TT < t0 + d) return; const k = zPop(t0 + d); ctx.save(); ctx.translate(0, -104 + i * 130); ctx.scale(k, k); tText(n, -210, 4, 80, { color: '#a8720e', shadow: false }); tText(v, 60, 4, 92, { color: i === 1 ? '#f7931a' : '#1f7a3a', shadow: false }); ctx.restore(); }); ctx.restore(); }
function crickets2(t0) { if (TT < t0) return; ctx.save(); ctx.globalAlpha = 0.9; fillRR(380, 440, 320, 130, 60, '#ffffff'); poly([[500, 560], [560, 560], [520, 610]], '#ffffff'); for (let i = 0; i < 3; i++) circ(460 + i * 80, 505, 20, TT > t0 + i * 0.12 ? '#1a1a24' : '#c9ced8'); ctx.restore(); }
const sweat = (x, y, t0, n = 3) => { for (let i = 0; i < n; i++) { const u = ((TT - t0) * 0.9 + i / n) % 1; if (TT < t0) return; ctx.save(); ctx.globalAlpha = 1 - u * 0.6; const px = x + (i % 2 ? 1 : -1) * (104 + i * 6), py = y - 40 + u * 170; ell(px, py, 9, 14, '#7fd0ff'); circ(px - 2, py - 4, 3, '#ffffff'); ctx.restore(); } };
const RAGE = { eye: 1.1, brow: -0.5, browA: 0.5, smile: -0.9, open: 0.45, wide: 1.15, teeth: 1 };
const smirkGlow = (c) => glow(540, 1000, 700, c, 0.22);

// =====================================================================  HOOK (the classic opening: the sum, the alternative, the studio with the two buttons)
// 1 · "100 Millionen Euro sofort?" — a mountain of cash slams in, the sum written big from frame one
Sx(0.0, { tr: 'cut', cam: [[0, 540, 960, 2.3], [0.22, 540, 960, 1.0], [WS(4), 540, 950, 1.1]], shake: [[0.3, 18, 0.4]],
  draw() { rays('#0f5a2a', '#24a24c', { cy: 920, spin: 0.35 }); glow(540, 1000, 700, '#d9ffd0', 0.35); cashMountain(540, 1320, 1.25, clamp(0.35 + TT / 0.4)); cash('h1', 0.3, 34, { burst: [540, 900], spread: 1.5 }); },
  ui() { tText('100 MILLIONEN SOFORT?', 540, 300, 84, { color: '#fff', stroke: '#06331a', strokeW: 18, maxW: 1000 }); slamNum('100.000.000 €', TT < 0.05 ? -1 : 0.02, 440, 124); }, sfx: [[0.02, 'impact'], [0.3, 'cashCannon'], [WS(3), 'bling']] });
// 2 · "Oder mit 100 Euro" — one single note flutters down into a spotlight
Sx(WS(4) - 0.05, { tr: 'whipL', cam: [[WS(4), 540, 1000, 1.0], [WS(8), 540, 990, 1.14]],
  draw() { setDark('#3a2a1a', '#0a0604', { cone: 1 }); const u = clamp((TT - WS(4)) / 0.5), y = lerp(-150, 1030, EZ.o3(u)); ell(540, 1190, 300, 50, 'rgba(0,0,0,0.4)'); euro100(540 + Math.sin(TT * 5) * 60 * (1 - u), y, 520, Math.sin(TT * 4.2) * 0.12, 1); twinkles('n2', 260, 880, 560, 320, 6, { s: 26 }); },
  ui() { tText('ODER…', 540, 300, 76, { color: '#fff', stroke: '#2a1400', strokeW: 15 }); slamNum('MIT 100 €', WS(5), 440, 128, '#7dff9e'); }, sfx: [[WS(4), 'whooshDown', 1.2], [WS(6), 'ding'], [WS(6) + 0.2, 'flip']] });
// 3 · "zurück ins" — the time tunnel, the years run backwards
Sx(WS(8) - 0.05, { tr: 'zoomIn', noCap: false, cam: PROP(WS(8), WS(11), 540, 960, 1.0, 1.14),
  draw() { setTunnel(); }, ui() { const v = Math.round(lerp(2026, 2010, EZ.io(clamp((TT - WS(8)) / 0.55)))), l = v === 2010, k = l ? 1 + 0.2 * (1 - springEase(TT - WS(8) - 0.52, 260, 10)) : 1; ctx.save(); ctx.translate(540, 860); ctx.scale(k, k); tText(String(v), 0, 0, 330, { color: l ? PAL.yellow : '#ffffff', stroke: '#2a1200', strokeW: 40 }); ctx.restore(); }, sfx: [[WS(8), 'tapeRewind'], [WS(8) + 0.05, 'clockSpin', 0.5], [WS(8) + 0.53, 'slam']] });
// 4 · "2010? Jonas" — the studio: both behind their buttons, the two cards above
Sx(WS(11) - 0.05, { tr: 'flash', cam: [[WS(11), 540, 1035, 1.0], [WS(13), 540, 1030, 1.04]],
  draw() { setStudio({ ...STUDIO, blur: 2 }); jn(300, FLOOR - 150, 0.72, { pose: [[0, 'idle']], emo: [[0, 'grin']], turn: 0.3 }); kv(780, FLOOR - 150, 0.72, { pose: [[0, 'idle']], emo: [[0, 'confused']], turn: -0.3 }); studioPodiums({ litL: 0.3 + 0.3 * Math.sin(TT * 9), litR: 0.3 + 0.3 * Math.cos(TT * 9) }); }, ui() { cards(WS(11)); }, sfx: [[WS(11), 'sting'], [WS(12), 'pop']] });
// 5 · "zögert nicht." — Jonas slams the green button
Sx(WS(13) - 0.05, { tr: 'whipR', lift: 90, raise: 60, cam: [[WS(13), 300, 1000, 1.18], [WS(15), 300, 1000, 1.28]], punch: [[WS(14) - 0.1, 0.1]], shake: [[WS(14) - 0.08, 22, 0.4]],
  draw() { const h = WS(14) - 0.1; setStudio({ ...STUDIO, blur: 8 }); impactLines(300, FLOOR - 270, 120, 440, 16, h, { w: 16, c: '#ffe27a' }); jn(300, FLOOR - 120, 0.9, { enter: false, pose: [[WS(13), 'raiseR'], [h - 0.1, { la: [0.3, -0.2], ra: [0.75, -0.95], lean: 0.1, nod: 0.25 }]], emo: [[0, 'grin'], [h, 'laugh']] }); podium(300, FLOOR + 140, 1.0, PAL.green, TT > h ? 1 - clamp((TT - h - 0.12) / 0.25) : 0, TT > h ? 1 : 0);  }, ui() { popText('KLATSCH! 💥', 540, 310, WS(14) - 0.08, 116, PAL.yellow, -0.06); }, sfx: [[WS(14) - 0.1, 'slam'], [WS(14) - 0.04, 'buzzerWin']] });
// 6 · "Die Millionen!" — cash rains on Jonas
Sx(WS(15) - 0.05, { tr: 'cut', cam: MID(WS(15), WS(17)), punch: [[WS(16), 0.08]],
  draw() { setStudio({ ...STUDIO, blur: 10 }); rimLight(540, 1050, 420, '#41f08a', 0.3); cash('m6b', WS(15) - 0.4, 16); jn(540, FY, 1.0, { pose: [[WS(15), 'cheer']], emo: [[WS(15), 'laugh']], jump: [[WS(15), 0], [WS(15) + 0.2, 70, 0.2], [WS(15) + 0.5, 0, 0.2]] }); cash('m6', WS(15) - 0.2, 16); }, ui() { slamNum('100 MIO. € 💰', WS(16), 330, 112, '#41f08a'); }, sfx: [[WS(15), 'moneyRain', 0.8], [WS(16), 'cashReg']] });
// 7 · "2010 gab's ja" — with a brick phone from back then, sneering
Sx(WS(17) - 0.05, { tr: 'cut', cam: [[WS(17), 540, 1130, 1.7], [WS(20), 540, 1120, 1.9]],
  draw() { setRoom10(); jn(540, FY, 1.0, { pose: [[WS(17), 'idle'], [WS(18), { la: [0.6, 1.0], ra: [0.95, -2.5], hl: 'open', hr: 'hold', shrug: 0.6 }]], emo: [[WS(17), 'confused'], [WS(19), 'smug']], holdR: holdOldPhone }); }, ui() {}, sfx: [[WS(18), 'beep'], [WS(18) + 0.15, 'beep', 1.2]] });
// 8 · "nicht mal Fortnite!" — an old monitor: locked until 2017
Sx(WS(20) - 0.05, { tr: 'glitch', cam: PROP(WS(20), WS(23), 540, 1000, 1.0, 1.1), punch: [[WS(22), 0.08]],
  draw() { setRoom10(); crt(540, 1040, 2.15, () => { ctx.fillStyle = lin(0, -118, 0, 94, [[0, '#4a2ad0'], [1, '#1a9ae0']]); ctx.fillRect(-160, -118, 320, 212); tText('FORTNITE', 0, -84, 50, { color: '#ffffff', shadow: false }); tText('ERST AB 2017', 0, 70, 34, { color: '#ffe27a', shadow: false }); }); lock(540, 1022, 0.8, WS(22)); }, ui() {}, sfx: [[WS(22), 'errorBuzz']] });
// 9 · "Kevin nimmt" — the orange button
Sx(WS(23) - 0.05, { tr: 'whipL', lift: 90, raise: 60, cam: [[WS(23), 780, 1000, 1.18], [WS(25), 780, 1000, 1.28]], punch: [[WS(24), 0.09]], shake: [[WS(24), 16, 0.35]],
  draw() { const h = WS(24); setStudio({ ...STUDIO, blur: 8 }); impactLines(780, FLOOR - 270, 120, 440, 16, h, { w: 16, c: '#ffe27a' }); kv(780, FLOOR - 120, 0.9, { enter: false, pose: [[WS(23), 'raiseR'], [h - 0.1, { la: [0.3, -0.2], ra: [0.75, -0.95], lean: 0.1, nod: 0.2 }]], emo: [[0, 'sly'], [h, 'grin']] }); podium(780, FLOOR + 140, 1.0, PAL.orange, TT > h ? 1 - clamp((TT - h - 0.12) / 0.25) : 0, TT > h ? 1 : 0);  }, ui() { popText('KLICK!', 540, 330, WS(24), 130, '#ffb070', -0.05); }, sfx: [[WS(24), 'slam'], [WS(24) + 0.05, 'powerOn']] });
// 10 · "2010." — the gate opens on the stage
Sx(WS(25) - 0.05, { tr: 'zoomIn', cam: [[WS(25), 540, 1200, 1.06], [WS(26), 580, 1130, 1.3]],
  draw() { setStudio({ ...STUDIO, blur: 4 }); portal(660, 1150, 400, { k: zPop(WS(25), 200, 14) }); const u = EZ.io(clamp((TT - WS(25) - 0.1) / 0.9)); kv(lerp(170, 560, u), FY, lerp(1.0, 0.92, u), { pose: [[WS(25), 'idle'], [WS(25) + 0.75, 'thumbsUp']], emo: [[WS(25), 'proud']], turn: 0.35, walk: [[WS(25), 1], [WS(25) + 0.8, 0, 0.3]] }); }, ui() { info('KEVIN NIMMT 2010 ⏳', WS(25) + 0.1, { bg: PAL.orange, size: 60 }); }, sfx: [[WS(25), 'whooshUp'], [WS(25) + 0.1, 'choir'], [WS(25) + 0.2, 'footsteps', 0.6]] });
// 11 · "Und er hat einen Plan." — a three-step plan
Sx(WS(26) - 0.05, { tr: 'slide', cam: [[WS(26), 540, 1130, 1.16], [WS(31), 540, 1115, 1.28]], tense: 1,
  draw() { setStudio({ ...STUDIO, blur: 9 }); planBoard(735, 960, 0.76, WS(27)); kv(290, FY, 1.0, { pose: [[WS(26), 'idle'], [WS(29), 'pointR']], emo: [[WS(26), 'sly']], turn: 0.3 }); }, ui() { info('GEHEIM 🤫', WS(30), { bg: PAL.red, size: 64 }); }, sfx: [[WS(27), 'pencil', 0.5], [WS(30), 'ting'], [WS(26), 'pizzSneak']] });
// 12 · "Wer am Ende weniger hat," — face to face
Sx(WS(31) - 0.05, { tr: 'blinds', cam: TWO(WS(31), WS(36)),
  draw() { setStudio({ ...STUDIO, blur: 5 }); kv(300, FY, 1.0, { pose: [[WS(31), 'explainR'], [WS(34), 'pointR']], emo: [[WS(31), 'sly']], turn: 0.5 }); jn(790, FY, 1.0, { pose: [[WS(31), 'armsCross']], emo: [[WS(31), 'smug']], turn: -0.5 }); }, ui() { fact('DIE WETTE 🤝', WS(32), 540, 330, { size: 80, bg: PAL.blue }); info('WER WENIGER HAT, ZAHLT!', WS(34), { y: 470, size: 48, bg: PAL.red }); }, sfx: [[WS(32), 'dun'], [WS(34), 'pop']] });
// 13 · "kauft dem anderen einen Bugatti." — the prize with a bow in the showroom
Sx(WS(36) - 0.05, { tr: 'spin', cam: PROP(WS(36), WS(41), 540, 1000, 1.0, 1.08), shake: [[WS(40), 12, 0.4]],
  draw() { setShowroom({ blur: 3 }); glow(540, 1150, 600, '#7fb8ff', 0.25); if (TT > WS(36) + 0.45) mirrorY(1352, 0.22, () => bugatti(540, 1322, 0.84, {})); bugattiIn(540, 1346, 0.84, { spin: Math.max(0, 1 - (TT - WS(36)) / 0.6) * -20 }); if (TT > WS(38)) { const k = zPop(WS(38)); ctx.save(); ctx.translate(540, 1150); ctx.scale(k, k); bigBow(0, 0, 0.95); ctx.restore(); } twinkles('t15', 150, 800, 800, 500, 12, { s: 26 }); }, ui() { fact('BUGATTI 🏎️', WS(40), 540, 420, { size: 96, bg: '#1f56e8', edge: '#ffffff' }); info('ÜBER 3 MIO. €', WS(40) + 0.15, { y: 570, size: 54 }); }, sfx: [[WS(36), 'engine'], [WS(37) + 0.2, 'skid'], [WS(40), 'bassDrop'], [WS(40) + 0.1, 'bling']] });
// 14 · "Deal!" — hands slam together
Sx(WS(41) - 0.05, { tr: 'cut', cam: [[WS(41), 540, 1150, 1.14], [WS(42), 540, 1140, 1.24]], shake: [[WS(41), 20, 0.3]],
  draw() { setStudio({ ...STUDIO, blur: 6 }); impactLines(540, 1430, 80, 460, 18, WS(41), { w: 18, c: '#ffe27a' }); kv(225, FY, 1.0, { pose: [[WS(41), { la: [0.12, -0.14], ra: [1.18, 0.05], lean: 0.08 }]], emo: [[WS(41), 'grin']], turn: 0.45, enter: false }); jn(855, FY, 1.0, { pose: [[WS(41), { la: [1.18, 0.05], ra: [0.12, -0.14], lean: -0.08 }]], emo: [[WS(41), 'grin']], turn: -0.45, enter: false });  }, ui() { popText('DEAL!', 540, 480, WS(41), 180, PAL.yellow, -0.06); }, sfx: [[WS(41), 'punch'], [WS(41) + 0.05, 'startGun']] });

// =====================================================================  JUNE 2010
// 14 · "Juni 2010." — Kevin drops out of the sky onto the fan mile
Sx(WS(42) - 0.05, { tr: 'zoomIn', cam: WIDEC(WS(42), WS(44)), shake: [[WS(42) + 0.42, 18, 0.35]], hud: HUD10(2026, WS(42)),
  draw() { setFanzone(); portal(540, 900, 210, { k: clamp(1 - (TT - WS(42) - 0.5) / 0.3) }); kv(540, FY, 1.0, { enter: false, pose: [[WS(42), 'cheer'], [WS(42) + 0.42, { la: [0.9, -0.6], ra: [0.9, -0.6], hl: 'open', hr: 'open', crouch: 0.45 }], [WS(42) + 0.8, 'hips']], emo: [[WS(42), 'shock'], [WS(42) + 0.7, 'grin']], jump: [[WS(42), 820], [WS(42) + 0.42, 0, 0.36]] }); dustPuff('ld', 540, FY, WS(42) + 0.42, 1.2); }, ui() { info('JUNI 2010', WS(42) + 0.5, { bg: '#d8231f', size: 76, y: 440 }); }, sfx: [[WS(42), 'whooshDown'], [WS(42) + 0.42, 'thud'], [WS(43), 'applause', 1]] });
// 15 · "Überall Vuvuzelas." — a wall of fans blowing
Sx(WS(44) - 0.05, { tr: 'whipL', cam: PROP(WS(44), WS(46), 540, 1180, 1.02, 1.14), shake: [[WS(45), 9, 0.8]], hud: HUD10(),
  draw() { setFanzone(); crowdRow(1230, 0.92, 7, 'party', 2); kv(540, FY + 40, 0.92, { pose: [[WS(44), 'idle'], [WS(45) - 0.1, 'headGrab']], emo: [[WS(44), 'happy'], [WS(45) - 0.1, 'scared']] }); fan(180, 1430, 1.15, 4, 'party'); fan(900, 1430, 1.15, 7, 'party'); vuvuzela(230, 1470, 1.0, -0.55, '#ffcf1f'); vuvuzela(850, 1470, 1.0, Math.PI + 0.55, '#dd1c1c'); soundWaves(450, 1330, -0.55, WS(45) - 0.1); soundWaves(630, 1330, Math.PI + 0.55, WS(45) - 0.1); }, ui() { popText('TRÖÖÖT!', 540, 480, WS(45), 130, '#ffcf1f', -0.08); }, sfx: [[WS(44), 'vuvu', 1.4], [WS(45), 'vuvu', 0.9]] });
// 16 · "Kevin weiß als Einziger," — he taps his temple; question marks over everyone else
Sx(WS(46) - 0.05, { tr: 'cut', cam: [[WS(46), 540, 1080, 1.75], [WS(50), 540, 1068, 1.98]], hud: HUD10(),
  draw() { setFanzone({ screen: false }); crowdRow(1200, 0.8, 7, 'party', 1, [540, 150]); for (let i = 0; i < 4; i++) popText('?', [240, 340, 740, 850][i], 1030 - (i % 2) * 60, WS(47) + i * 0.1, 92, '#ffffff', i % 2 ? 0.2 : -0.2); kv(540, FY, 1.0, { pose: [[WS(46), 'idle'], [WS(47), { la: [0.12, -0.14], ra: [2.0, -4.05], hr: 'point', tilt: 0.06 }]], emo: [[WS(46), 'sly']] }); }, ui() {}, sfx: [[WS(47), 'pop'], [WS(47) + 0.1, 'pop', 1.1], [WS(47) + 0.2, 'pop', 1.2], [WS(49), 'ting']] });
// 17 · "wer Weltmeister wird." — the cup, already in Spanish colours
Sx(WS(50) - 0.05, { tr: 'spin', cam: PROP(WS(50), WS(53), 540, 1000, 1.0, 1.1), hud: HUD10(),
  draw() { rays('#8a0f1c', '#c8202c', { cy: 1000 }); flagES(230, 1140, 620, 340, 14); cupIn(540, 1330, 1.55); twinkles('cup', 240, 700, 600, 600, 9, { s: 34 }); }, ui() { info('🤫 SPANIEN', WS(51) + 0.15, { bg: '#c60b1e', size: 72, y: 460 }); }, sfx: [[WS(51), 'bling']] });
// 18 · "Also setzt er seine 100 Euro" — the betting shop: the bill slides over the counter
Sx(WS(53) - 0.05, { tr: 'push', cam: [[WS(53), 540, 1235, 1.22], [WS(59), 540, 1230, 1.33]], hud: HUD10(),
  draw() { setBetShop({ board: false, sign: 852, blur: 1.5 }); kv(540, FY, 1.0, { pose: [[WS(53), 'toast'], [WS(56), { la: [0.3, -0.7], ra: [0.55, -0.85], hl: 'open', hr: 'open', lean: 0.04 }]], emo: [[WS(53), 'grin']], holdR: TT < WS(56) + 0.05 ? holdHundred : null }); shopCounter(); if (TT > WS(56)) { const u = EZ.o3(clamp((TT - WS(56)) / 0.35)); euro100(lerp(640, 540, u), lerp(1330, 1500, u), 330, lerp(0.5, -0.04, u)); } }, ui() {}, sfx: [[WS(56), 'swish'], [WS(57), 'slam']] });
// 19 · "auf Spanien." — the slip
Sx(WS(59) - 0.05, { tr: 'cut', cam: PROP(WS(59), WS(61), 540, 930, 1.0, 1.08), punch: [[WS(60), 0.1]], hud: HUD10(),
  draw() { setBetShop({ board: false }); betSlip(540, 960, 1.18, WS(59) - 0.05); }, ui() {}, sfx: [[WS(59), 'printer', 0.35], [WS(60), 'stamp']] });
// 20 · "Quote: fünf." — the board blinks; the sum
Sx(WS(61) - 0.05, { tr: 'whipU', cam: PROP(WS(61), WS(63), 540, 960, 1.02, 1.1), hud: HUD10(),
  draw() { setBetShop({ by: 880, bs: 1.06, hi: 0, t0: WS(61), tvs: false }); }, ui() { mathLine(WS(61) + 0.25, [['100 €', '#ffffff', 80], ['× 5', '#ffcf4a', 88], ['= 500 €', '#5dffa0', 84]], 1310, 44); }, sfx: [[WS(61), 'beep'], [WS(61) + 0.15, 'beep', 1.2], [WS(62), 'cashReg']] });
// 21 · "Halbfinale:" — floodlights over the fan mile
Sx(WS(63) - 0.05, { tr: 'slash', cam: PROP(WS(63), WS(64), 540, 1040, 1.05, 1.14), hud: HUD10(),
  draw() { setFanzone({ night: 1, screen: (w, h) => { ctx.fillStyle = lin(0, -h / 2, 0, h / 2, [[0, '#101a4a'], [1, '#2a4ab0']]); ctx.fillRect(-w / 2, -h / 2, w, h); tText('HALBFINALE', 0, -30, 118, { color: '#ffffff', shadow: false, maxW: w - 60 }); tText('7. JULI 2010', 0, 86, 60, { color: '#ffcf4a', shadow: false }); } }); crowdRow(1250, 0.85, 8, 'party', 3); crowdRow(1440, 1.05, 6, 'party', 6); }, ui() {}, sfx: [[WS(63), 'impact'], [WS(63) + 0.2, 'applause', 0.6]] });
// 22 · "Deutschland gegen Spanien." — the two flags clash
Sx(WS(64) - 0.05, { tr: 'blinds', cam: PROP(WS(64), WS(67), 540, 960, 1.0, 1.08), punch: [[WS(65), 0.08]], hud: HUD10(),
  draw() { rays('#16225e', '#22348a', { cy: 960 }); const u = EZ.o3(clamp((TT - WS(64)) / 0.3)), v = EZ.o3(clamp((TT - WS(66) + 0.1) / 0.3)); ctx.save(); ctx.translate(-(1 - u) * 900, 0); ctx.rotate(-0.04); flagDE(70, 640, 620, 380, 16); ctx.restore(); ctx.save(); ctx.translate((1 - v) * 900, 0); ctx.rotate(0.04); flagES(430, 980, 620, 380, 16); ctx.restore(); }, ui() { popText('VS', 540, 980, WS(65), 210, '#ffffff', -0.08); }, sfx: [[WS(64), 'whoosh'], [WS(65), 'slam'], [WS(66) - 0.1, 'whoosh', 1.2]] });
// 23 · "Null zu eins." — the header hits the net
Sx(WS(67) - 0.05, { tr: 'cut', cam: PROP(WS(67), WS(70), 540, 900, 1.0, 1.1), shake: [[WS(67) + 0.42, 20, 0.4]], hud: HUD10(),
  draw() { goalShot(WS(67)); }, ui() { scoreCard(WS(67) + 0.05, 540, 470); }, sfx: [[WS(67), 'swish'], [WS(67) + 0.42, 'punch'], [WS(67) + 0.75, 'shockHit']] });
// 24 · "Ganz Deutschland weint." — fountains of tears
Sx(WS(70) - 0.05, { tr: 'iris', cam: PROP(WS(70), WS(73), 540, 1230, 1.1, 1.24), hud: HUD10(),
  draw() { setFanzone({ night: 1, screen: (w, h) => pitchTV(w, h, { score: 'GER 0:1 ESP' }) }); crowdRow(1180, 0.8, 8, 'cry', 3); crowdRow(1360, 1.15, 5, 'cry', 6); }, ui() { popText('💔', 540, 470, WS(72), 130, '#ffffff'); }, sfx: [[WS(70), 'sadTrombone', 1.2], [WS(72), 'cry']] });
// 25 · "Nur Kevin jubelt." — in red, in the middle of them
Sx(WS(73) - 0.05, { tr: 'flash', cam: [[WS(73), 540, 1100, 1.3], [WS(76), 540, 1085, 1.42]], punch: [[WS(75), 0.1]], hud: HUD10(),
  draw() { setFanzone({ night: 1, screen: false }); crowdRow(1230, 0.85, 8, 'cry', 2, [540, 170]); confetti('es', WS(75), 60, { y: 1100, cols: ['#c60b1e', '#ffc400', '#ffffff'] }); kr(540, FY, 1.0, { pose: [[WS(73), 'fistPump'], [WS(75), 'cheer']], emo: [[WS(73), 'grin'], [WS(75), 'laugh']], jump: [[WS(75), 0], [WS(75) + 0.15, 110, 0.15], [WS(75) + 0.4, 0, 0.2]] }); fan(170, 1440, 1.2, 5, 'cry'); fan(910, 1440, 1.2, 9, 'cry'); }, ui() { popText('JAAAA!', 540, 425, WS(75), 130, '#ffc400', 0.05); }, sfx: [[WS(75), 'sting'], [WS(75) + 0.05, 'hop']] });
// 26 · "Und muss rennen." — the whole fan mile behind him
Sx(WS(76) - 0.05, { tr: 'whipR', cam: [[WS(76), 540, 1200, 1.2], [WS(79), 540, 1180, 1.32]], shake: [[WS(76), 10, 0.9]], hud: HUD10(),
  draw() { ctx.save(); ctx.translate(-((TT * 900) % 270), 0); setFanzone({ night: 1, screen: false }); ctx.restore(); silhouettes(1130, 9); kr(560, FY + 20, 1.0, { pose: [[WS(76), { la: [1.0, -1.7], ra: [1.0, -1.7], hl: 'fist', hr: 'fist', lean: 0.2 }]], emo: [[WS(76), 'scared']], turn: 0.5, walk: [[WS(76), 1.9]] }); sweat(600, 1090, WS(76)); speedLines(26, 0.35); }, ui() { info('LAUF, KEVIN! 🏃', WS(77), { bg: '#c60b1e', size: 64, y: 440 }); }, sfx: [[WS(76), 'footsteps', 1], [WS(76), 'vuvu', 0.8], [WS(78), 'crowdRoar', 0.8]] });

// =====================================================================  MEANWHILE, 2026
// 27 · "Währenddessen," — through the tunnel again, forwards
Sx(WS(79) - 0.05, { tr: 'rgb', noCap: true, cam: PROP(WS(79), WS(80), 540, 960, 1.0, 1.12), hud: HUD26(2010, WS(79)),
  draw() { setTunnel({ dir: -1 }); }, ui() { popText('WÄHRENDDESSEN…', 540, 860, WS(79), 88, '#ffffff', -0.04); }, sfx: [[WS(79), 'clockSpin', 0.7]] });
// 28 · "2026:" — Jonas strolls through a neon park
Sx(WS(80) - 0.05, { tr: 'zoomOut', cam: [[WS(80), 500, 1230, 1.08], [WS(81), 540, 1190, 1.26]], hud: HUD26(),
  draw() { setPark(); jn(lerp(330, 540, EZ.io(clamp((TT - WS(80)) / 1.4))), FY, 1.0, { pose: [[WS(80), 'idle'], [WS(80) + 0.9, 'hips']], emo: [[WS(80), 'proud']], turn: 0.2, walk: [[WS(80), 1], [WS(80) + 1.1, 0, 0.3]] }); cash('p28', WS(80), 14); }, ui() { info('JONAS IM JAHR 2026 😎', WS(80) + 0.35, { bg: '#8a4bff', size: 56, y: 430 }); }, sfx: [[WS(80), 'powerOn'], [WS(80) + 0.3, 'moneyRain', 1]] });
// 29 · "Jonas kauft sich einen Freizeitpark." — the gate lights up letter by letter
Sx(WS(81) - 0.05, { tr: 'whipU', cam: PROP(WS(81), WS(86), 540, 1130, 1.0, 1.08), punch: [[WS(85), 0.08]], hud: HUD26(),
  draw() { setPark({ wheel: true, wx: 540 }); parkGate(540, FY - 30, 0.96); jn(540, FY, 0.86, { pose: [[WS(81), 'open'], [WS(85), 'cheer']], emo: [[WS(81), 'proud'], [WS(85), 'laugh']] }); fireworks('pk', WS(85) - 0.1, 5); }, ui() {}, sfx: [[WS(81) + 0.1, 'coinTicks', 0.7, 14], [WS(85), 'sting'], [WS(85) + 0.2, 'boom']] });
// 30 · "30 Millionen." — the account drops from 100 to 70
Sx(WS(86) - 0.05, { tr: 'cut', cam: [[WS(86), 540, 1095, 1.4], [WS(88), 540, 1085, 1.55]], shake: [[WS(86) + 0.1, 12, 0.3]], hud: HUD26(),
  draw() { setPark({ coaster: false }); jn(540, FY, 1.0, { pose: [[WS(86), 'armsCross'], [WS(87), 'shrug']], emo: [[WS(86), 'smug']] }); }, ui() { bigNumber('−30 MIO. €', 540, 440, WS(86), 140, '#ff5a5a'); }, sfx: [[WS(86), 'cashReg'], [WS(87), 'descend']] });
// 31 · "Nur für sich allein." — one rider on the whole coaster
Sx(WS(88) - 0.05, { tr: 'whipL', cam: [[WS(88), 330, 900, 1.35], [WS(92), 830, 700, 1.5]], hud: HUD26(),
  draw() { setPark({ wheel: false }); coasterTrain(lerp(250, 900, clamp((TT - WS(88) + 0.05) / 1.2)), 'jonas', { pose: [[WS(88), 'cheer']], emo: [[WS(88), 'laugh']] }); }, ui() { info('BESUCHER HEUTE: 1', WS(89), { bg: '#141026', size: 66, y: 1300 }); }, sfx: [[WS(88), 'ratchet'], [WS(89), 'coasterRush', 1]] });
// 32 · "Dann räumt er seinen Dachboden aus." — junk flies through the attic
Sx(WS(92) - 0.05, { tr: 'push', cam: [[WS(92), 540, 1200, 1.12], [WS(98), 540, 1170, 1.3]], hud: HUD26(),
  draw() { setAttic(); jn(540, FY, 1.0, { pose: [[WS(92), 'open'], [WS(94), { la: [2.3, 0.3], ra: [0.4, -0.6], hl: 'open' }], [WS(96), { la: [0.4, -0.6], ra: [2.3, 0.3], hr: 'open' }]], emo: [[WS(92), 'calm'], [WS(94), 'focus']], turn: [[WS(92), 0], [WS(94), -0.5], [WS(96), 0.5]] }); [[WS(94), -1, 0], [WS(96), 1, 1], [WS(96) + 0.35, -1, 2]].forEach(([t, sd, i]) => { const u = (TT - t) / 0.7; if (u < 0 || u > 1.2) return; ctx.save(); ctx.translate(540 + sd * (190 + u * 760), 1180 - Math.sin(Math.min(1, u) * Math.PI) * 340 + u * 90); ctx.rotate(u * 7 * sd); if (i === 0) cardBox(0, 60, 170, 130, {}); else if (i === 1) football(0, 0, 62, 0); else crt(0, 0, 0.45, null); ctx.restore(); }); }, ui() { info('AUFRÄUMEN 🧹', WS(93), { bg: '#a8641c', size: 60, y: 440 }); }, sfx: [[WS(94), 'whoosh'], [WS(96), 'boing'], [WS(96) + 0.35, 'crunch'], [WS(92), 'creak']] });
// 33 · "Ganz hinten:" — a torch beam feels its way into the dark
Sx(WS(98) - 0.05, { tr: 'ink', cam: PROP(WS(98), WS(100), 540, 1200, 1.1, 1.3), tense: 1, hud: HUD26(),
  draw() { setAttic({ dark: 1 }); parcel(540, 1340, 0.74, { dust: 1 }); ctx.save(); const bx = lerp(180, 540, EZ.io(clamp((TT - WS(98)) / 0.55))); ctx.fillStyle = rad(bx, 1190, 150, 440, [[0, 'rgba(4,2,10,0)'], [1, 'rgba(4,2,10,0.93)']]); ctx.fillRect(-900, -600, 2900, 3300); ctx.restore(); glow(bx, 1190, 360, '#ffe9b0', 0.3); }, ui() {}, sfx: [[WS(98), 'creak'], [WS(98) + 0.1, 'heartbeat', 0.2], [WS(99), 'tension', 0.5]] });
// 34 · "ein verstaubtes Paket." — it lands in full view, cobwebs and all
Sx(WS(100) - 0.05, { tr: 'cut', cam: PROP(WS(100), WS(103), 540, 1000, 1.0, 1.1), hud: HUD26(),
  draw() { setAttic(); parcelIn(540, 1330, 1.42, { dust: 1 }); dustPuff('pk', 540, 1330, E0 + 0.36, 1.6); }, ui() {}, sfx: [[E0 + WS(100) + 0.32, 'thud'], [WS(101), 'cough']] });
// 35 · "Für Jonas." — he wipes the first label clean
Sx(WS(103) - 0.05, { tr: 'cut', cam: [[WS(103), 540, 1040, 1.3], [WS(105), 540, 1030, 1.44]], hud: HUD26(),
  draw() { setAttic(); const u = clamp((TT - WS(103)) / 0.4); parcel(540, 1330, 1.42, { dust: 1 - 0.65 * u }); for (let i = 0; i < 12; i++) { const R = RNG('wp', i), v = clamp((TT - WS(103)) / 0.7 - R.f() * 0.2); circ(540 + (R.f() - 0.3) * 620 + v * 260, 980 + R.n(60) - v * 120, 26 * (1 - v) + 4, `rgba(220,210,190,${0.6 * (1 - v)})`); } }, ui() {}, sfx: [[WS(103), 'breath'], [WS(104), 'ding']] });
// 36 · "Niemals wegwerfen!" — the red warning
Sx(WS(105) - 0.05, { tr: 'zoomIn', cam: [[WS(105), 540, 1160, 1.22], [WS(107), 540, 1175, 1.34]], punch: [[WS(105) + 0.12, 0.08], [WS(106), 0.06]], shake: [[WS(106), 12, 0.4]], hud: HUD26(),
  draw() { setAttic(); parcel(540, 1330, 1.42, { dust: 0.3 }); }, ui() {}, sfx: [[WS(105) + 0.08, 'stamp'], [WS(106), 'alarmRing', 0.5]] });
// 37 · "Von wem ist das denn?" — Jonas turns it over, no idea
Sx(WS(107) - 0.05, { tr: 'whipR', cam: [[WS(107), 540, 1120, 1.55], [WS(112), 540, 1108, 1.74]], hud: HUD26(),
  draw() { setAttic(); jn(540, FY, 1.0, { pose: [[WS(107), { la: [0.55, -1.25], ra: [0.55, -1.25], hl: 'open', hr: 'open', tilt: 0.14 }], [WS(110), { la: [0.55, -1.25], ra: [0.55, -1.25], hl: 'open', hr: 'open', tilt: -0.14 }]], emo: [[WS(107), 'confused']], g: 0 }); parcel(540, 1424, 0.46, { dust: 0.35, noShadow: 1, rot: Math.sin((TT - WS(107)) * 5) * 0.12 }); }, ui() { popText('?', 300, 640, WS(108), 170, '#ffffff', -0.2); popText('?', 790, 600, WS(110), 210, '#ffd23f', 0.18); }, sfx: [[WS(108), 'popHi'], [WS(110), 'popHi', 1.2]] });
// 38 · "Zack, in den Müll." — a perfect throw into the bin
Sx(WS(112) - 0.05, { tr: 'whipL', cam: PROP(WS(112), WS(116), 540, 1190, 1.02, 1.12), shake: [[WS(115), 18, 0.35]], hud: HUD26(),
  draw() { setYard(); jn(210, FY, 0.95, { pose: [[WS(112), { la: [2.3, 0.3], ra: [2.3, 0.3], hl: 'open', hr: 'open', lean: -0.12 }], [WS(112) + 0.18, { la: [1.2, 0], ra: [1.4, 0], hl: 'open', hr: 'open', lean: 0.16 }], [WS(115), 'thumbsUp']], emo: [[WS(112), 'smug'], [WS(115), 'grin']], turn: 0.5, enter: false }); const u = clamp((TT - WS(112) - 0.12) / (WS(115) - WS(112) - 0.12)); const px = lerp(300, 780, u), py = lerp(1120, 1300, u) - Math.sin(u * Math.PI) * 440; ctx.save(); if (u > 0.6) { ctx.beginPath(); ctx.rect(-900, -900, 3000, 900 + 1296); ctx.clip(); } if (u < 1) { ctx.save(); ctx.translate(px, py); ctx.rotate(u * 6.6); parcel(0, 110, 0.46, { dust: 0.35, noShadow: 1 }); ctx.restore(); } ctx.restore(); bin(780, FY + 10, 0.92, TT < WS(115) + 0.08 ? 1 : Math.max(0, 1 - (TT - WS(115) - 0.08) / 0.12)); }, ui() { popText('ZACK!', 540, 470, WS(112), 150, '#ff5a5a', -0.08); }, sfx: [[WS(112) + 0.12, 'whooshUp'], [WS(115), 'crunch'], [WS(115) + 0.2, 'doorSlam']] });

// =====================================================================  JULY 2010
// 39 · "Juli 2010." — back: the year chip flips
Sx(WS(116) - 0.05, { tr: 'flash', cam: WIDEC(WS(116), WS(118)), hud: HUD10(2026, WS(116)),
  draw() { setFanzone({ night: 1, screen: (w, h) => { ctx.fillStyle = '#7a0f1a'; ctx.fillRect(-w / 2, -h / 2, w, h); tText('FINALE', 0, 36, 160, { color: '#ffc400', shadow: false }); } }); crowdRow(1250, 0.85, 8, 'party', 4, [540, 160]); kr(540, FY, 1.0, { pose: [[WS(116), 'idle'], [WS(117), 'toast']], emo: [[WS(116), 'grin']], holdR: holdSlip }); }, ui() {}, sfx: [[WS(116), 'tapeRewind'], [WS(116) + 0.3, 'stamp']] });
// 40 · "Spanien ist Weltmeister," — cup and confetti
Sx(WS(118) - 0.05, { tr: 'zoomIn', cam: [[WS(118), 540, 1130, 1.2], [WS(121), 540, 1125, 1.3]], punch: [[WS(120), 0.1]], hud: HUD10(),
  draw() { rays('#8a0f1c', '#c8202c', { cy: 1000 }); flagES(120, 720, 840, 460, 18); kr(540, FY, 1.0, { pose: [[WS(118), { la: [2.55, 0.15], ra: [2.55, 0.15], hl: 'open', hr: 'open' }]], emo: [[WS(118), 'laugh']], jump: [[WS(120), 0], [WS(120) + 0.15, 60, 0.15], [WS(120) + 0.4, 0, 0.2]] }); cup(540, 858, 0.6); confetti('wm', WS(118), 80, { y: 900, cols: ['#c60b1e', '#ffc400', '#ffffff'], life: 4 }); }, ui() {}, sfx: [[WS(118), 'sting'], [WS(120), 'applause', 1]] });
// 41 · "Kevin hat 500 Euro." — five notes fan out
Sx(WS(121) - 0.05, { tr: 'whipL', cam: [[WS(121), 540, 1205, 1.4], [WS(125), 540, 1195, 1.52]], punch: [[WS(123), 0.08]], hud: HUD10(),
  draw() { setBetShop({ board: false }); kr(540, FY, 1.0, { pose: [[WS(121), 'explain']], emo: [[WS(121), 'proud'], [WS(123), 'laugh']] }); noteFan(540, 1400, 0.56, 5, WS(121) + 0.1); }, ui() { bigNumber('500 €', 540, 425, WS(123), 140, '#5dffa0'); }, sfx: [[WS(121) + 0.1, 'flip'], [WS(121) + 0.19, 'flip', 1.1], [WS(121) + 0.28, 'flip', 1.2], [WS(121) + 0.37, 'flip', 1.3], [WS(121) + 0.46, 'flip', 1.4], [WS(123), 'cashReg']] });
// 42 · "Und damit kauft er" — a teenager's room, a tube monitor
Sx(WS(125) - 0.05, { tr: 'slide', cam: [[WS(125), 540, 1210, 1.1], [WS(129), 580, 1180, 1.28]], hud: HUD10(),
  draw() { setRoom10(); desk10In(720, FY - 340, 0.82, 0); kv(260, FY, 1.0, { pose: [[WS(125), 'explainR'], [WS(127), { la: [0.2, -0.2], ra: [1.15, -0.3], hr: 'point', lean: 0.1 }]], emo: [[WS(125), 'focus']], turn: 0.5 }); }, ui() {}, sfx: [[WS(125), 'typing', 0.8], [WS(127), 'click']] });
// 43 · "Bitcoin." — the old forum: BUY
Sx(WS(129) - 0.05, { tr: 'cut', cam: PROP(WS(129), WS(130), 540, 980, 1.02, 1.1), punch: [[WS(129) + 0.25, 0.1]], hud: HUD10(),
  draw() { setRoom10(); crt(540, 1000, 2.4, () => forumScreen(TT > WS(129) + 0.25 ? 1 : 0)); }, ui() {}, sfx: [[WS(129) + 0.22, 'click'], [WS(129) + 0.3, 'coin']] });
// 44 · "Für fünf Cent das Stück." — one copper coin = one bitcoin
Sx(WS(130) - 0.05, { tr: 'whipR', cam: PROP(WS(130), WS(135), 540, 960, 1.0, 1.08), hud: HUD10(),
  draw() { rays('#3a2208', '#5a3812', { cy: 960 }); const a = zPop(WS(131) - 0.1), b = zPop(WS(133)); if (a) { ctx.save(); ctx.translate(290, 980); ctx.scale(a, a); circ(8, 12, 178, 'rgba(0,0,0,0.35)'); circ(0, 0, 176, '#b8642e'); circ(0, 0, 156, '#d98a4e'); tText('5', -30, 0, 210, { color: '#7a3a14', shadow: false }); tText('CENT', 62, 84, 40, { color: '#7a3a14', shadow: false }); ctx.restore(); } popText('=', 545, 980, WS(132) + 0.1, 170, '#ffffff'); if (b) btc(800, 980, 176 * b, { rot: 0.15 }); }, ui() { info('1 BITCOIN = 5 CENT', WS(132), { bg: '#f7931a', size: 66, y: 470 }); }, sfx: [[WS(131) - 0.1, 'coinBounce'], [WS(133), 'coin', 0.8]] });
// 45 · "10.000 Bitcoin." — the counter explodes
Sx(WS(135) - 0.05, { tr: 'flash', cam: [[WS(135), 540, 1125, 1.28], [WS(137), 540, 1115, 1.4]], punch: [[WS(136), 0.12]], shake: [[WS(136), 14, 0.35]], hud: HUD10(),
  draw() { setRoom10(); btcRain('b45', WS(135) - 0.4, 34); kv(540, FY, 1.0, { pose: [[WS(135), 'open'], [WS(136), 'cheer']], emo: [[WS(135), 'shock'], [WS(136), 'laugh']] }); }, ui() { bigNumber(fmtEur(countUp(WS(135), WS(136), 0, 10000)).replace(' €', ''), 540, 440, WS(135), 200, '#ffb347', 'BITCOIN'); }, sfx: [[WS(135), 'coinTicks', 0.8, 16], [WS(136), 'bassDrop'], [WS(136), 'coinPour', 0.6]] });
// 46 · "Auf einem einzigen" — all of them are sucked into one point
Sx(WS(137) - 0.05, { tr: 'cut', cam: PROP(WS(137), WS(140), 540, 960, 1.0, 1.12), tense: 1, hud: HUD10(),
  draw() { setRoom10(); ctx.save(); ctx.fillStyle = 'rgba(20,8,2,0.45)'; ctx.fillRect(-900, -600, 2900, 3300); ctx.restore(); for (let i = 0; i < 34; i++) { const R = RNG('sk', i), u = ((TT - WS(137)) * 1.1 + R.f()) % 1, a = R.f() * TAU + u * 2.4, q = 820 * Math.pow(1 - u, 1.4); btc(540 + Math.cos(a) * q, 960 + Math.sin(a) * q, 54 * (1 - u * 0.75), { sx: Math.cos(TT * 6 + i) }); } usbStick(540, 960, 0.75, 0, { glow: 0.6 }); }, ui() {}, sfx: [[WS(137), 'coinPour', 1], [WS(137), 'whooshUp']] });
// 47 · "USB-Stick." — the hero object
Sx(WS(140) - 0.05, { tr: 'zoomIn', cam: PROP(WS(140), WS(141), 540, 960, 1.0, 1.1), hud: HUD10(),
  draw() { rays('#5a2a00', '#8a4a08', { cy: 960 }); usbIn(540, 960, 1.55, 0.16, { glow: 0.5 }); twinkles('usb', 260, 620, 560, 700, 8, { s: 30 }); }, ui() { info('10.000 ₿ HIER DRIN', WS(140) + 0.12, { bg: '#141026', size: 66, y: 470 }); }, sfx: [[WS(140), 'bling'], [WS(140) + 0.05, 'dun']] });
// 48 · "Den packt er in ein Paket" — into the box it goes
Sx(WS(141) - 0.05, { tr: 'push', cam: [[WS(141), 540, 1130, 1.3], [WS(147), 540, 1130, 1.46]], hud: HUD10(),
  draw() { setRoom10(); const u = clamp((TT - WS(143)) / 0.4), shut = TT > WS(146); kv(540, FY, 1.0, { pose: [[WS(141), { la: [0.5, -1.2], ra: [1.5, -1.9], hl: 'open', hr: 'hold' }], [WS(143), { la: [0.55, -1.0], ra: [0.55, -1.0], hl: 'open', hr: 'open' }]], emo: [[WS(141), 'focus'], [WS(146), 'happy']], holdR: TT < WS(143) ? holdUsb : null }); parcel(540, FY - 60, 0.86, { name: 0, warn: 0, open: shut ? 0 : 1 }); if (u > 0 && u < 1) usbStick(lerp(770, 560, u), lerp(1230, 1360, EZ.i3(u)) - Math.sin(u * Math.PI) * 90, 0.42 * (1 - u * 0.4), u * 3); }, ui() {}, sfx: [[WS(143), 'swish'], [WS(143) + 0.35, 'pat'], [WS(146), 'paperTear']] });
// 49 · "und schickt es an Jonas." — the yellow post box; the name on the label
Sx(WS(147) - 0.05, { tr: 'whipL', cam: [[WS(147), 540, 1190, 1.06], [WS(152), 540, 1180, 1.18]], punch: [[WS(151), 0.08]], hud: HUD10(),
  draw() { setPost10(); postBoxIn(815, FY + 10, 0.88); kv(300, FY, 1.0, { pose: [[WS(147), { la: [0.75, -0.9], ra: [0.95, -0.7], hl: 'open', hr: 'open' }]], emo: [[WS(147), 'happy']], turn: 0.4 }); parcel(455, 1440, 0.6, { warn: 0, name: clamp((TT - WS(150) + 0.1) / 0.3), noShadow: 1, rot: -0.04 }); }, ui() { info('AN: JONAS 📦', WS(150), { bg: '#d8a80a', fg: '#2a2010', size: 66, y: 450 }); }, sfx: [[WS(150), 'pencil', 0.3], [WS(151), 'shockHit'], [WS(148), 'birds', 0.8]] });
// 50 · "Extra mit Warnung drauf:" — the marker writes
Sx(WS(152) - 0.05, { tr: 'cut', cam: PROP(WS(152), WS(156), 540, 1030, 1.08, 1.2), hud: HUD10(),
  draw() { setPost10(); const u = clamp((TT - WS(152) - 0.1) / 1.0); parcel(540, 1330, 1.42, { warn: u }); ctx.save(); ctx.translate(540 - 340 + 680 * u, 1176 + Math.sin(TT * 30) * 14); ctx.rotate(0.5); fillRR(-24, -230, 48, 190, 14, '#e8262f'); fillRR(-24, -230, 48, 44, 14, '#8a0f1a'); poly([[-16, -42], [16, -42], [5, 0], [-5, 0]], '#2a2030'); ctx.restore(); }, ui() {}, sfx: [[WS(152) + 0.1, 'pencil', 1.0]] });
// 51 · "Niemals" — clean, 2010
Sx(WS(156) - 0.05, { tr: 'cut', cam: [[WS(156), 540, 1110, 1.4], [WS(157), 540, 1110, 1.5]], punch: [[WS(156) + 0.04, 0.08]], hud: HUD10(),
  draw() { setPost10(); parcel(540, 1330, 1.42, {}); }, ui() {}, sfx: [[WS(156), 'stamp']] });
// 52 · "wegwerfen!" — the same frame, 16 years later, in the bin
Sx(WS(157) - 0.05, { tr: 'glitch', cam: [[WS(157), 540, 1110, 1.5], [WS(158), 540, 1120, 1.32]], shake: [[WS(157), 26, 0.5]], hud: HUD26(2010, WS(157) - 0.05),
  draw() { setYard(); ell(540, 1390, 560, 90, '#0c1a12'); parcel(540, 1330, 1.36, { dust: 0.35, rot: 0.16, noShadow: 1 }); for (let i = 0; i < 3; i++) junk('bn' + i, 180 + i * 360, 1420, 330, 7, 1.7); poly([[-200, 1410], [1280, 1410], [1240, 2300], [-160, 2300]], '#2f6f4a'); fillRR(-240, 1384, 1560, 60, 24, '#3a8a5c'); }, ui() { popText('OH NEIN…', 540, 450, WS(157) + 0.15, 130, '#ff5a5a', -0.05); }, sfx: [[WS(157), 'shockHit'], [WS(157) + 0.1, 'recordScratch']] });

// =====================================================================  BACK IN 2026
// 53 · "Zurück im Jahr" — Kevin flies through the tunnel
Sx(WS(158) - 0.05, { tr: 'zoomIn', cam: PROP(WS(158), WS(161), 540, 960, 1.0, 1.14), hud: HUD26(2010, WS(158)),
  draw() { setTunnel({ dir: -1 }); ctx.save(); ctx.translate(540, 960); ctx.rotate(Math.sin((TT - WS(158)) * 4) * 0.35); ctx.translate(-540, -960); kv(540, 1330, 0.95, { noShadow: 1, enter: false, pose: [[WS(158), { la: [2.5, 0.2], ra: [2.5, 0.2], hl: 'open', hr: 'open', ll: [0.35, 0.5], rl: [0.2, 0.9] }]], emo: [[WS(158), 'laugh']] }); ctx.restore(); }, ui() {}, sfx: [[WS(158), 'rocket', 0.8]] });
// 54 · "2026." — out of the gate, in front of JONASLAND
Sx(WS(161) - 0.05, { tr: 'flash', cam: [[WS(161), 540, 1250, 1.04], [WS(162), 540, 1200, 1.22]], shake: [[WS(161) + 0.35, 12, 0.3]], hud: HUD26(),
  draw() { setPark(); portal(300, 1230, 260, { k: clamp(1 - (TT - WS(161) - 0.7) / 0.3) }); const u = EZ.o3(clamp((TT - WS(161)) / 0.45)); kv(lerp(300, 380, u), FY, lerp(0.5, 1.0, u), { enter: false, pose: [[WS(161), 'open'], [WS(161) + 0.6, 'wave']], emo: [[WS(161), 'grin']], turn: 0.3, jump: [[WS(161), 200], [WS(161) + 0.35, 0, 0.3]] }); jn(800, FY, 1.0, { pose: [[WS(161), 'armsCross'], [WS(161) + 0.7, 'hips']], emo: [[WS(161), 'shock'], [WS(161) + 0.7, 'smug']], turn: -0.4 }); }, ui() { info('WER HAT MEHR? 💰', WS(161) + 0.6, { bg: '#8a4bff', size: 66, y: 440 }); }, sfx: [[WS(161) + 0.35, 'thud'], [WS(161) + 0.6, 'ding']] });
// 55 · "Jonas hält ihm sein Handy hin." — phone out, chin up
Sx(WS(162) - 0.05, { tr: 'cut', cam: TWO(WS(162), WS(168)), hud: HUD26(),
  draw() { setPark(); kv(290, FY, 1.0, { pose: [[WS(162), 'idle'], [WS(166), { la: [0.12, -0.14], ra: [0.12, -0.14], lean: 0.08 }]], emo: [[WS(162), 'calm']], turn: 0.5 }); jn(780, FY, 1.0, { pose: [[WS(162), 'idle'], [WS(163), { la: [1.35, -0.1], ra: [0.75, -2.15], hl: 'hold', hr: 'fist' }]], emo: [[WS(162), 'smug']], turn: -0.5, holdL: holdPhone }); }, ui() {}, sfx: [[WS(163), 'swish'], [WS(166), 'notify']] });
// 56 · "Ich hab noch 70 Millionen." — the balance fills the frame
Sx(WS(168) - 0.05, { tr: 'zoomIn', cam: PROP(WS(168), WS(173), 540, 960, 1.0, 1.08), punch: [[WS(171), 0.09]], hud: HUD26(),
  draw() { setPark({ coaster: false }); phoneIn(540, 905, 1.28, () => { ctx.fillStyle = lin(0, -300, 0, 300, [[0, '#2a1a66'], [1, '#0e0a2a']]); ctx.fillRect(-160, -310, 320, 620); circ(0, -190, 46, '#8a4bff'); tText('J', 0, -187, 54, { color: '#ffffff', shadow: false }); tText('KONTO JONAS', 0, -106, 26, { color: '#b9a8ee', shadow: false, letter: 3 }); tText(fmtEur(countUp(WS(170), WS(172), 0, 70000000)), 0, -36, 58, { color: '#5dffa0', shadow: false, maxW: 270 }); [['Freizeitpark', '−30 Mio.', '#ff6a6a'], ['100 Mio. sofort', '+100 Mio.', '#5dffa0']].forEach(([a, b, c], i) => { fillRR(-134, 40 + i * 84, 268, 70, 14, 'rgba(255,255,255,0.09)'); tText(a, -120, 62 + i * 84, 21, { color: '#ffffff', shadow: false, align: 'left' }); tText(b, 120, 90 + i * 84, 24, { color: c, shadow: false, align: 'right' }); }); }, -0.04); cash('k56', WS(171), 16); }, ui() {}, sfx: [[WS(170), 'coinTicks', 0.5, 16], [WS(171), 'cashReg']] });
// 57 · "Und du?" — right into the camera
Sx(WS(173) - 0.05, { tr: 'cut', cam: XCU(WS(173), WS(175)), hud: HUD26(),
  draw() { setPark(); jn(540, FY, 1.0, { pose: [[WS(173), 'pointCam']], emo: [[WS(173), 'smug']], tilt: 0.1 }); }, ui() {}, sfx: [[WS(174), 'pop']] });
// 58 · "10.000 Bitcoin." — Kevin, completely calm
Sx(WS(175) - 0.05, { tr: 'whipR', cam: CU(WS(175), WS(177)), hud: HUD26(),
  draw() { setPark({ coaster: false }); smirkGlow('#f7931a'); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + TT * 1.1; btc(540 + Math.cos(a) * 235, 1040 + Math.sin(a) * 70 - 150, 34 + Math.sin(a) * 9, { sx: Math.cos(TT * 3 + i) }); } kv(540, FY, 1.0, { pose: [[WS(175), 'calm']], emo: [[WS(175), 'sly']] }); }, ui() { info('10.000 ₿', WS(175) + 0.05, { bg: '#f7931a', size: 84, y: 440 }); }, sfx: [[WS(175), 'coin'], [WS(176), 'dun']] });
// 59 · "Heute über" — the sum
Sx(WS(177) - 0.05, { tr: 'push', cam: PROP(WS(177), WS(179), 540, 960, 1.0, 1.06), tense: 1, hud: HUD26(),
  draw() { rays('#1a1040', '#2a1a66', { cy: 900 }); btc(540, 820, 170, { sx: Math.cos((TT - WS(177)) * 5) }); }, ui() { mathLine(WS(177), [['10.000', '#ffb347', 82], ['×', '#ffffff', 82], ['~44.000 €', '#5dffa0', 82]], 1150); }, sfx: [[WS(177), 'tickRun', 0.7], [WS(178), 'riserShort', 0.4]] });
// 60 · "400 Millionen Euro." — it slams in; money and coins
Sx(WS(179) - 0.05, { tr: 'cut', cam: [[WS(179), 540, 1090, 1.32], [WS(182) - 0.3, 540, 1075, 1.45]], punch: [[WS(179) + 0.05, 0.14]], shake: [[WS(179) + 0.05, 28, 0.55]], hud: HUD26(),
  draw() { setPark(); btcRain('b60', WS(179) - 0.3, 30, { spread: 1.8 }); cash('c60', WS(179) - 0.2, 26); kv(540, FY, 1.0, { pose: [[WS(179), 'cheer'], [WS(181), 'armsCross']], emo: [[WS(179), 'grin'], [WS(181), 'smug']] }); }, ui() { bigNumber('> 400 MIO. €', 540, 450, WS(179), 150, '#5dffa0', 'KEVINS BITCOIN HEUTE'); }, sfx: [[WS(179), 'bassDrop'], [WS(179) + 0.05, 'cashCannon'], [WS(181), 'coinPour', 0.6]] });
// 61 · "Jonas schluckt." — the gulp
Sx(74.36, { tr: 'zoomIn', cam: XCU(74.36, WS(184)), tense: 1, hud: HUD26(),
  draw() { setPark({ coaster: false }); jn(540, FY, 1.0, { pose: [[74.36, 'idle']], emo: [[74.36, 'realize'], [WS(183), 'scared']], enter: false }); sweat(540, 1085, 74.4, 4); }, ui() { popText('GLUCK', 790, 800, WS(183), 96, '#8fd0ff', 0.12); }, sfx: [[74.42, 'gulp'], [WS(183), 'gulp'], [WS(182), 'heartbeat', 0.7]] });
// 62 · "Und … wo sind die?" — nervous
Sx(WS(184) - 0.05, { tr: 'cut', cam: MID(WS(184), WS(189)), hud: HUD26(),
  draw() { setPark(); jn(540, FY, 1.0, { pose: [[WS(184), { la: [0.5, -1.7], ra: [0.5, -1.7], hl: 'fist', hr: 'fist', shrug: 0.7 }], [WS(186), 'explain']], emo: [[WS(184), 'scared']], turn: -0.2 }); sweat(540, 1085, WS(184), 4); }, ui() { popText('👀', 850, 640, WS(187), 130, '#ffffff'); }, sfx: [[WS(186), 'pizzSneak']] });
// 63 · "Na, in dem Paket," — Kevin, cheerful, draws a box in the air
Sx(WS(189) - 0.05, { tr: 'whipL', cam: MID(WS(189), WS(193)), hud: HUD26(),
  draw() { setPark(); kv(540, FY, 1.0, { pose: [[WS(189), 'explain'], [WS(191), { la: [1.0, -1.5], ra: [1.0, -1.5], hl: 'open', hr: 'open' }]], emo: [[WS(189), 'happy']] }); if (TT > WS(191)) { const k = zPop(WS(191)); ctx.save(); ctx.translate(540, 1402); ctx.scale(k, k); parcel(0, 0, 0.42, { noShadow: 1 }); ctx.restore(); } }, ui() { info('IM PAKET 📦', WS(192), { bg: '#a8641c', size: 70, y: 440 }); }, sfx: [[WS(191), 'pop'], [WS(192), 'ding']] });
// 64 · "das ich dir geschickt hab." — Jonas remembers: the throw plays in his head
Sx(WS(193) - 0.05, { tr: 'cut', cam: [[WS(193), 540, 1000, 1.7], [WS(198), 540, 1010, 1.98]], tense: 1, hud: HUD26(),
  draw() { setPark({ coaster: false }); ctx.save(); ctx.fillStyle = 'rgba(6,4,20,0.5)'; ctx.fillRect(-900, -600, 2900, 3300); ctx.restore(); jn(540, FY, 1.0, { pose: [[WS(193), 'idle'], [WS(196), 'headGrab']], emo: [[WS(193), 'realize'], [WS(196), 'shock']], enter: false });
    const k = zPop(WS(193) + 0.05, 260, 15); if (k) { ctx.save(); ctx.translate(540, 822); ctx.scale(k, k); for (const [x, y, r] of [[-40, 128, 13], [-20, 104, 20]]) circ(x, y, r, '#ffffff'); ell(0, 0, 250, 108, '#ffffff'); ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 238, 97, 0, 0, TAU); ctx.clip(); ctx.fillStyle = '#5a4a8e'; ctx.fillRect(-260, -120, 520, 240); const u = ((TT - WS(193)) % 0.75) / 0.75; ctx.save(); ctx.translate(lerp(-190, 110, u), lerp(20, 10, u) - Math.sin(u * Math.PI) * 74); ctx.rotate(u * 6.3); parcel(0, 22, 0.11, { noShadow: 1 }); ctx.restore(); bin(120, 96, 0.24, 1); ctx.restore(); ctx.restore(); } }, ui() {}, sfx: [[WS(194), 'whoosh', 1.3], [WS(196), 'crunch'], [WS(197), 'dun']] });
// 65 · "Stille." — nobody moves
Sx(WS(198) - 0.05, { tr: 'cut', fg: false, cam: [[WS(198), 540, 1250, 1.05], [WS(199), 540, 1250, 1.07]], hud: HUD26(),
  draw() { setPark(); kv(290, FY, 1.0, { pose: [[WS(198), 'idle']], emo: [[WS(198), 'neutral']], turn: 0.5, enter: false }); jn(790, FY, 1.0, { pose: [[WS(198), 'idle']], emo: [[WS(198), 'scared']], enter: false }); ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(-900, -600, 2900, 3300); ctx.restore(); }, ui() { crickets2(WS(198) - 0.02); }, sfx: [[WS(198), 'crickets', 0.55]] });

// =====================================================================  THE LANDFILL
// 66 · "Eine Stunde später" — the title card, the clock
Sx(WS(199) - 0.05, { tr: 'slide', cam: PROP(WS(199), WS(202), 540, 1000, 1.0, 1.08), hud: HUD26(),
  draw() { setDump({ dx: 760 }); dumpFront('t'); }, ui() { info('1 STUNDE SPÄTER', WS(199) + 0.05, { bg: '#141026', size: 78, y: 470 }); }, sfx: [[WS(199), 'clockSpin', 0.6], [WS(200), 'gulls', 1]] });
// 67 · "stehen beide auf der Müllhalde." — both digging like mad
Sx(WS(202) - 0.05, { tr: 'whipL', cam: [[WS(202), 540, 1240, 1.06], [WS(207), 540, 1200, 1.24]], hud: HUD26(),
  draw() { setDump(); flyJunk(); const p = (id) => { const s = Math.sin(TT * 13 + id * 2); return { la: [0.8 + s * 0.3, -0.7], ra: [0.8 - s * 0.3, -0.7], hl: 'open', hr: 'open', crouch: 0.2, lean: 0.12 * (id ? -1 : 1), nod: 0.3 }; }; kv(320, FY, 1.0, { pose: [[WS(202), p(0)]], emo: [[WS(202), 'angry']], turn: 0.3 }); jn(770, FY, 1.0, { pose: [[WS(202), p(1)]], emo: [[WS(202), 'scared']], turn: -0.3 }); dumpFront('g'); }, ui() { info('WO IST DER STICK?!', WS(205), { bg: '#e8262f', size: 64, y: 440 }); }, sfx: [[WS(202), 'crunch'], [WS(203), 'rustle'], [WS(204), 'crunch'], [WS(205), 'crumple'], [WS(206), 'rustle']] });
// 68 · "Und einem Mann in Wales" — rain over another landfill, a man in a yellow coat
Sx(WS(207) - 0.05, { tr: 'iris', cam: [[WS(207), 540, 1220, 1.14], [WS(212), 540, 1180, 1.34]],
  draw() { setDump({ wales: 1, digger: false }); char('wales', 540, FY, 1.0, { pose: [[WS(207), { la: [0.12, -0.14], ra: [0.5, -0.6], hr: 'fist' }]], emo: [[WS(207), 'sad']], holdR: shovel }); dumpFront('w'); rainZ(120); }, ui() { info('🏴󠁧󠁢󠁷󠁬󠁳󠁿 WALES', WS(210), { bg: '#1f7a3a', size: 76, y: 440 }); }, sfx: [[WS(207), 'rain', 1.5], [WS(210), 'pop']] });
// 69 · "ist das wirklich passiert:" — TRUE STORY
Sx(WS(212) - 0.05, { tr: 'cut', cam: CU(WS(212), WS(216)), punch: [[WS(214), 0.08]],
  draw() { setDump({ wales: 1, digger: false }); char('wales', 540, FY, 1.0, { pose: [[WS(212), 'idle'], [WS(214), 'facepalm']], emo: [[WS(212), 'sad']] }); rainZ(90); }, ui() { stampMark('WAHRE STORY', WS(214), 540, 450, '#ffd23f', 104, -0.08); }, sfx: [[WS(214), 'stamp'], [WS(212), 'rain', 1]] });
// 70 · "rund 8.000 Bitcoin," — the hard drive
Sx(WS(216) - 0.05, { tr: 'zoomIn', cam: PROP(WS(216), WS(219), 540, 960, 1.0, 1.1), punch: [[WS(217), 0.08]],
  draw() { rays('#1d2a36', '#2b3d4e', { cy: 980 }); driveIn(540, 990, 1.2, -0.08); }, ui() { bigNumber('8.000 ₿', 540, 460, WS(217), 170, '#ffb347'); }, sfx: [[WS(216), 'ratchet'], [WS(217), 'coin'], [WS(218), 'coinTicks', 0.5, 12]] });
// 71 · "aus Versehen im Müll." — it slips into a bin bag
Sx(WS(219) - 0.05, { tr: 'whipU', cam: PROP(WS(219), WS(223), 540, 1080, 1.0, 1.1), shake: [[WS(222), 14, 0.35]],
  draw() { setDump({ wales: 1, digger: false }); const u = EZ.i3(clamp((TT - WS(219)) / (WS(222) - WS(219)))); ctx.save(); ell(540, 1190, 230, 46, '#0e0e14'); ctx.beginPath(); ctx.rect(-900, -900, 3000, 900 + 1200); ctx.clip(); hardDrive(540, lerp(640, 1420, u), 0.7, u * 0.6); ctx.restore(); ctx.beginPath(); ctx.moveTo(300, 1190); ctx.quadraticCurveTo(180, 1500, 250, 1700); ctx.quadraticCurveTo(540, 1790, 830, 1700); ctx.quadraticCurveTo(900, 1500, 780, 1190); ctx.quadraticCurveTo(540, 1262, 300, 1190); ctx.fillStyle = lin(200, 0, 880, 0, [[0, '#3a3a4a'], [0.4, '#23232e'], [1, '#101018']]); ctx.fill(); for (let i = 0; i < 5; i++) line(330 + i * 100, 1250, 300 + i * 116, 1640, 8, 'rgba(255,255,255,0.10)'); rainZ(90); }, ui() { info('UPS… 🗑️', WS(221), { bg: '#141026', size: 78, y: 450 }); }, sfx: [[WS(219), 'whooshDown'], [WS(222), 'crunch'], [WS(222) + 0.05, 'thud']] });
// 72 · "Er hat jahrelang danach gesucht." — day, night, day: the years fly by
Sx(WS(223) - 0.05, { tr: 'cut', cam: [[WS(223), 540, 1240, 1.08], [WS(228), 540, 1200, 1.26]],
  draw() { setDump({ wales: 1, dx: 860 }); const s = Math.sin(TT * 9); char('wales', 440, FY, 1.0, { pose: [[WS(223), { la: [0.7 + s * 0.25, -0.9], ra: [0.7 + s * 0.35, -0.7], hl: 'fist', hr: 'fist', lean: 0.1 + s * 0.08, crouch: 0.12 }]], emo: [[WS(223), 'focus']], turn: 0.3, holdR: shovel }); dumpFront('w'); const n = 0.5 - 0.5 * Math.cos((TT - WS(223)) * 9); ctx.save(); ctx.fillStyle = `rgba(8,10,50,${0.55 * n})`; ctx.fillRect(-900, -600, 2900, 3300); ctx.restore(); }, ui() { const y = Math.min(10, 1 + Math.floor((TT - WS(223)) / 0.16)); bigNumber(y >= 10 ? '10+ JAHRE' : y + (y === 1 ? ' JAHR' : ' JAHRE'), 540, 450, WS(223), 130, '#ffffff'); }, sfx: [[WS(223), 'tickRun', 1.5], [WS(225), 'crunch'], [WS(226), 'crunch']] });
// 73 · "Also …" — Jonas' head pops out of the rubbish
Sx(WS(228) - 0.05, { tr: 'whipR', cam: MID(WS(228), WS(230)), hud: HUD26(),
  draw() { setDump(); const u = EZ.o3(clamp((TT - WS(228)) / 0.3)); jn(540, FY + 420 * (1 - u) + 80, 1.0, { enter: false, noShadow: 1, pose: [[WS(228), 'idle']], emo: [[WS(228), 'sly']] }); heap('jp', 1500); if (u > 0.6) peel(540, 1040, 1.2); }, ui() {}, sfx: [[WS(228), 'pop'], [WS(228) + 0.1, 'rustle']] });
// 74 · "hab ich gewonnen?" — hopeful grin, thumbs up
Sx(WS(230) - 0.05, { tr: 'cut', cam: [[WS(230), 540, 1160, 1.95], [WS(233), 540, 1150, 2.15]], punch: [[WS(232), 0.07]], hud: HUD26(),
  draw() { setDump(); jn(540, FY + 80, 1.0, { enter: false, pose: [[WS(230), 'idle'], [WS(231), 'thumbsUp']], emo: [[WS(230), 'grin']] }); peel(540, 1040, 1.2); heap('jp', 1540); }, ui() { info('🏆 ???', WS(232), { bg: '#c07a10', size: 80, y: 430 }); }, sfx: [[WS(231), 'ting'], [WS(232), 'squeak']] });
// 75 · "Du hast meine" — Kevin explodes
Sx(WS(233) - 0.05, { tr: 'glitch', cam: CU(WS(233), WS(236)), shake: [[WS(233), 16, 0.6]], hud: HUD26(),
  draw() { setDump(); glow(540, 1000, 800, '#ff2e2e', 0.3); kv(540, FY, 1.0, { pose: [[WS(233), 'headGrab'], [WS(235), 'pointCam']], emo: [[WS(233), RAGE]], extras: { red: 1 }, enter: false }); steamZ(540, 960, WS(233)); }, ui() { popText('💢', 800, 560, WS(233) + 0.05, 150, '#ffffff', 0.1); }, sfx: [[WS(233), 'shockHit'], [WS(233) + 0.1, 'spray', 0.4]] });
// 76 · "400 Millionen" — the number, crossed out
Sx(WS(236) - 0.05, { tr: 'cut', cam: MID(WS(236), WS(238)), punch: [[WS(236), 0.1]], shake: [[WS(236), 20, 0.4]], hud: HUD26(),
  draw() { setDump(); kv(540, FY, 1.0, { pose: [[WS(236), 'cheer'], [WS(237), 'headGrab']], emo: [[WS(236), RAGE]], extras: { red: 1 }, enter: false }); }, ui() { bigNumber('400 MIO. €', 540, 450, WS(236), 160, '#5dffa0'); if (TT > WS(237)) { const u = clamp((TT - WS(237)) / 0.15); line(110, 500, 110 + 860 * u, 500 - 90 * u, 26, '#ff2e4d'); } }, sfx: [[WS(236), 'cashReg'], [WS(237), 'slam']] });
// 77 · "weggeworfen!" — he hurls a bag; Jonas ducks
Sx(WS(238) - 0.05, { tr: 'whipL', cam: TWO(WS(238), WS(239)), shake: [[WS(238) + 0.3, 14, 0.4]], hud: HUD26(),
  draw() { setDump(); kv(270, FY, 1.0, { pose: [[WS(238), { la: [0.4, -0.4], ra: [2.4, 0.3], hr: 'open', lean: -0.1 }], [WS(238) + 0.12, { la: [0.4, -0.4], ra: [1.3, 0], hr: 'open', lean: 0.18 }]], emo: [[WS(238), RAGE]], extras: { red: 1 }, turn: 0.5, enter: false }); jn(810, FY, 1.0, { pose: [[WS(238), 'idle'], [WS(238) + 0.18, { la: [2.45, 1.75], ra: [2.45, 1.75], crouch: 0.5 }]], emo: [[WS(238), 'scared']], turn: -0.4, enter: false }); dumpFront('g'); const u = clamp((TT - WS(238) - 0.12) / 0.5); ctx.save(); ctx.translate(lerp(420, 1200, u), 1050 - Math.sin(u * Math.PI) * 190); ctx.rotate(u * 9); junk('thr', 0, 40, 1, 1, 2.2); ctx.restore(); }, ui() { popText('WEG!', 540, 460, WS(238), 170, '#ff5a5a', -0.08); }, sfx: [[WS(238) + 0.12, 'whoosh'], [WS(238) + 0.45, 'crunch']] });
// 78 · "Wer schuldet hier wem den Bugatti?" — the even split screen: both enter at once, the captions on the dividing line
Sx(WS(239) - 0.05, { tr: 'flash', capY: YD, fg: false, cam: [[WS(239), 540, 960, 1.0], [96, 540, 960, 1.03]], enter: 'none',
  draw() { const k = springEase(TT - WS(239) + 0.03, 170, 13);
    splitEven(() => { rays('#0a6552', '#0f8f74', { cy: 520, spin: 0.08 }); jn(285 - (1 - k) * 760, 886, 0.67, { enter: false, pose: [[WS(239), 'shrug'], [WS(241), 'armsCross']], emo: [[WS(239), 'confused'], [WS(241), 'smug']], turn: 0.2 }); },
      () => { rays('#8a5a08', '#c98812', { cy: 1260, spin: -0.08 }); kv(285 + (1 - k) * 760, 1800, 0.67, { enter: false, pose: [[WS(239), 'hips'], [WS(241), 'armsCross']], emo: [[WS(239), 'angry']], turn: 0.2 }); if (TT > WS(243)) { const u = EZ.o3(clamp((TT - WS(243)) / 0.4)); bugatti(745 + (1 - u) * 700, 1640, 0.5, { bow: 1, spin: (1 - u) * -16 }); } }); },
  ui() { hud('JONAS · 2026', [[0, 70e6]], { x: 760, y: 590, scale: 0.86, t0: WS(239) + 0.05 }); hud('KEVIN · 2026', [[0, 400e6], [WS(240) + 0.1, 0]], { x: 760, y: 1190, scale: 0.86, t0: WS(239) + 0.05, color: TT > WS(240) + 0.1 ? '#ff5a5a' : null }); info('WER ZAHLT DEN BUGATTI? 🏎️', WS(241), { y: 225, bg: PAL.yellow, fg: '#1b1530', size: 56 }); }, sfx: [[WS(239), 'whoosh', 1.1], [WS(239) + 0.05, 'pop'], [WS(240) + 0.1, 'descend'], [WS(241), 'pop', 1.2], [WS(243), 'engine'], [WS(244), 'impact']] });
function flyJunk() { for (let i = 0; i < 12; i++) { const R = RNG('fj', i), u = ((TT - E0) * 1.2 + R.f()) % 1, sx = i % 2 ? 320 : 770; ctx.save(); ctx.translate(sx + R.n(420) * u, FY - 260 - Math.sin(u * Math.PI) * (420 + R.f() * 300)); ctx.rotate(u * 9); junk('fly' + i, 0, 30, 1, 1, 1.05, i); ctx.restore(); } }
function heap(seed, y0 = 1470) { for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) junk(seed + r + '_' + i, 60 + i * 190 + (r % 2) * 80, y0 + r * 95 + Math.abs(i - 2.5) * -16, 260, 8, 1.5, r); }
function rainZ(n) { ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < n; i++) { const R = RNG('rz', i), y = ((R.f() * 3000 + TT * (1700 + R.f() * 600)) % 3000) - 400, x = R.f() * 2300 - 600; line(x, y, x - 16, y + 66, 3, '#dbe9ff'); } ctx.restore(); }
function peel(x, y, s) { relief(x - 180 * s, y - 100 * s, x + 180 * s, y + 160 * s, () => peelFlat(x, y, s), { r: 22 * s, drop: 1, dark: '#a04a00' }); }
function peelFlat(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [a, l] of [[-1.15, 104], [-0.3, 88], [0.55, 92], [1.25, 108]]) { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(-18, -26); ctx.quadraticCurveTo(-26, l * 0.6, 0, l); ctx.quadraticCurveTo(26, l * 0.6, 18, -26); ctx.closePath(); ctx.fillStyle = a < 0 ? '#ffd23f' : '#f2b91a'; ctx.fill(); ctx.restore(); } ell(0, -20, 26, 20, '#ffd23f'); fillRR(-9, -58, 18, 36, 6, '#8a6a1a'); ctx.restore(); }
function steamZ(x, y, t0) { for (const sd of [-1, 1]) for (let i = 0; i < 7; i++) { const u = ((TT - t0) * 1.6 + i / 7) % 1; ctx.save(); ctx.globalAlpha = (1 - u) * 0.85; circ(x + sd * (120 + u * 210), y + 90 - u * 90 + Math.sin(i * 3) * 16, 16 + u * 46, '#ffffff'); ctx.restore(); } }

const SP_KEYS = [[0.3, 0, 0.8], [WS(8) + 0.53, 0.5, 0.9], [WS(14) - 0.08, 0.3, 0.8], [WS(40), 0.6, 0.9], [WS(60), 0.5, 0.7], [WS(105) + 0.08, 0.9, 0.9], [WS(136), 0.6, 0.9], [WS(157), 0.6, 1.1], [WS(179) + 0.05, 0.75, 1.15], [WS(197), 0.8, 1.0], [WS(244), 0.7, 0.9]];
const SP_TENSE = [[WS(26), WS(30)], [WS(98), WS(102)], [WS(137), WS(140) - 0.05], [74.4, WS(185)], [WS(193), WS(197)]];
const SP_REL = [WS(41), WS(140), WS(199)];
const SP_ACC = [[WS(42), 'bassDrop'], [WS(80), 'bassDrop'], [WS(151), 'dun'], [WS(206), 'sadTrombone', 0.8]];
