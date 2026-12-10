// =====================================================================
//  SCENES «Schuften vs Zocken» (DE) — Jonas, 14 hours in the supermarket, against Kevin, Fortnite-style streaming in
//  bed. Every action starts on a word of the voice (src/timeline.js); p.setup changes the composition of each shot.
//  Look: the Nomes chibi style (ink line, gradients, cel shadow, hanging wooden signs) with the Kevin & Jonas energy
//  (money pop-ups, punches, detailed sets: dock at dawn, checkout, aisles, LED game room).
// =====================================================================
const J_ = (o = {}) => P_(KJ.jonas, { focus: 'jon', ...o });
const K_ = (o = {}) => P_(KJ.kevin, { focus: 'kev', ...o });
const talk = (lt, a = 0.5, f = 7) => (mod(lt * f, 1) < a ? 'o' : 'grin');
const kHop = (lt, t0, a = 50, d = 0.35) => (lt > t0 && lt < t0 + d ? -Math.sin((lt - t0) / d * Math.PI) * a : 0);
const kPop = (lt, t0, d = 0.25) => EZ.back(clamp((lt - t0 + 0.05) / d));
const money = (str, x, y, size, lt, t0, c = '#7dff7a', rot = -0.05) => fx(() => bigText(str, x, y, size, kPop(lt, t0) * (1 + 0.03 * Math.sin(TT * 12)), { color: c, rot }));
const pill = (str, x, y, size, k, bg, fg = '#ffffff') => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const w = cbTextW(str, size) + 60; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.75), bg, { flat: true, shade: 0, lw: 6 }); cbText(str, 0, size * 0.36, size, { color: fg, stroke: 0 }); ctx.restore(); };
// Kevin sitting up in bed (upper body above the duvet), playing on a controller
function kevBed(x, y, s, lt, o = {}) {
  const bx = x - 60 * s;
  kjBed(bx, y, s);
  ctx.save(); ctx.beginPath(); ctx.rect(-900, -900, W + 1800, y - 30 * s + 900); ctx.clip();
  const g = hum(bx - 270 * s, y + 210 * s, s * 0.95, K_({ arms: o.arms || ['hold', 'hold'], eyes: o.eyes || 'happy', mouth: o.mouth || 'grin', lean: o.lean ?? -0.04, hold: o.hold, noShadow: true, ...o.P }));
  ctx.restore();
  kjDuvet(bx, y, s, lt, { breath: 0.3, c: o.duvet || '#5bc0ff' });
  return g;
}
function controller(hx, hy, s = 0.8) { ctx.save(); ctx.translate(hx - 40, hy); ctx.scale(s, s); cbShape(cbP.smooth([[-90, -20], [90, -20], [120, 40], [80, 60], [40, 30], [-40, 30], [-80, 60], [-120, 40]]), '#2b2b36', { bb: [-20, 60], shade: 4, lw: 5 }); for (const [bx, c] of [[60, '#39ff88'], [80, '#ff5b5b'], [-60, '#ffffff']]) cbShape(cbP.ell(bx, 6, 10, 10), c, { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); }
// a two-minute timer face (screen space)
function timer(x, y, k, u, str) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 120, 120), '#fffdf6', { flat: true, shade: 0, lw: 8 }); ctx.save(); ctx.fillStyle = '#e0403a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 100, -Math.PI / 2, -Math.PI / 2 + TAU * u); ctx.closePath(); ctx.fill(); ctx.restore(); cbShape(cbP.rr(-24, -150, 48, 30, 8), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbText(str, 0, 22, 62, { color: CB.line, stroke: 10, strokeColor: '#ffffff' }); ctx.restore(); }
// the stream overlay on a screen-space frame: LIVE badge, viewers, chat lines
function streamUI(lt, viewers, chat, o = {}) {
  pill('● LIVE', 220, 330, 40, 1, '#e0403a');
  pill('👁 ' + viewers, 450, 330, 40, 1, 'rgba(29,27,46,0.85)');
  if (chat) { const y0 = o.chatY ?? 1120; chat.forEach((c, i) => { const k = kPop(lt, c[2] || 0, 0.2); if (k <= 0) return; ctx.save(); ctx.translate(o.x ?? 560, y0 + i * 76); ctx.scale(k, k); const w = Math.max(cbTextW(c[0] + ': ' + c[1], 36) + 50, 300); cbShape(cbP.rr(-w / 2, -32, w, 64, 20), 'rgba(29,27,46,0.88)', { flat: true, shade: 0, lw: 4 }); cbText(c[0] + ':', -w / 2 + 24 + cbTextW(c[0] + ':', 36) / 2, 12, 36, { color: c[3] || '#9be37a', stroke: 0 }); cbText(c[1], -w / 2 + 34 + cbTextW(c[0] + ':', 36) + cbTextW(c[1], 36) / 2, 12, 36, { color: '#ffffff', stroke: 0 }); ctx.restore(); }); }
}
const kNight = (a = 0.35) => { ctx.save(); ctx.fillStyle = `rgba(20,24,60,${a})`; ctx.fillRect(-900, -900, W + 1800, H + 1800); ctx.restore(); };

// ================================================================ HOOK «Du schleppst 14 Stunden Kisten. Dein Kumpel zockt Fortnite im Bett – und kriegt 3.000 Euro für 30 Sekunden.»
// (1) frame 0: the hook written big on a hanging board + Jonas under a tower of boxes at the dock, sweating;
// (2) «Kumpel»: Kevin in bed with the controller, LED room; (3) «und kriegt»: a 3.000 € notification, money rain
scene('hook', { z1: 0.9, ty: 900 }, (p, lt) => {
  const sh = p.setup, tK = cue(p, 'Kisten'), tB = cue(p, 'Bett'), t3 = cue(p, '3.000'), tS = cue(p, 'Sekunden');
  if (sh === 1) {
    setDock(lt, { wallX: 260 });
    kjPallet(840, G + 20, 0.9, { rows: 3 });
    const wob = Math.sin(lt * 7) * 0.06;
    hum(430, G, 1.0, J_({ arms: ['up', 'up'], eyes: 'wide', mouth: 'frown', brows: -0.6, sweat: 2, lean: wob, tired: 0.4, walk: 0.6,
      hold: (hx, hy) => { ctx.save(); ctx.translate(hx - 90, hy + 30); ctx.rotate(-wob * 0.8); for (let i = 0; i < 4; i++) kjCarton(Math.sin(i * 1.7 + lt * 3) * 6, -i * 92, 170, 92, { c: i % 2 ? '#c99a62' : '#d4a86e', label: i % 2 === 0 }); ctx.restore(); } }));
    fx(() => bigText('14 STD.', 540, 1180, 150, kPop(lt, tK), { color: '#ffd23f', rot: -0.06 }));
  } else if (sh === 2) {
    setGameRoom(lt, { day: 0.25, led: '#c04dff' });
    kjDesk(860, G - 160, 0.5, lt);
    kevBed(640, G + 40, 1.0, lt, { hold: (hx, hy) => controller(hx, hy), P: { brows: 0.2 } });
    for (let i = 0; i < 3; i++) { const u = mod(lt * 0.8 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('♪', 300 + i * 60, 700 - u * 200, 60, { color: '#ffd23f', stroke: 6 }); ctx.restore(); }
    fx(() => bigText('IM BETT', 540, 1180, 130, kPop(lt, tB), { color: '#c9a8ff', rot: 0.05 }));
  } else {
    setGameRoom(lt, { day: 0.25, led: '#39ff88' });
    sunburst4(540, 760, lt, ['#7a3dff', '#5a2ad8'], 16);
    const g = hum(540, G, 1.02, K_({ arms: ['cheer', 'cheer'], eyes: 'wide', mouth: 'shout', jump: kHop(lt, t3, 70, 0.4) }));
    kjMoneyRain(lt, t3 - 0.1, 26, 'hk');
    fx(() => { kjAlert(540, 560, kPop(lt, t3 - 0.1), 'ENERGY-DEAL', '+3.000 €', { msgSize: 86, top: '#39c46a', w: 640, h: 230 }); });
    fx(() => bigText('30 SEK.', 540, 1190, 140, kPop(lt, tS), { color: '#ffd23f', rot: -0.05 }));
    pow4(540, 700, lt, t3, 1.2, '#fff2a0');
  }
  cbDefer(() => svHangSign(540, 140, '3.000 € FÜR 30 SEK.?', null, sh === 1 ? 1 : 0, { seed: 3, w: 900 }));
});

// ================================================================ «Das ist Jonas. Das ist Kevin.» — the Nomes name sign
scene('intro', { z1: 1.0, ty: 980 }, (p, lt) => {
  const sh = p.setup;
  if (sh === 1) {
    setAisle({ label: 'GETRÄNKE', dept: '#2f6fb3' });
    hum(540, G, 1.05, J_({ arms: ['wave', 'hip'], eyes: 'happy', mouth: talk(lt, 0.4, 5), brows: 0.1 }));
    kjCart(860, G + 30, 0.8);
    sign('JONAS', '= FILIALLEITER', lt, 0, { y: 300 });
  } else {
    setGameRoom(lt, { day: 0.7, led: '#ff4dd2' });
    kjDesk(820, G - 40, 0.6, lt);
    hum(470, G, 1.05, K_({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin', jump: kHop(lt, 0.05, 40) }));
    sign('KEVIN', '= STREAMER', lt, 0, { y: 300 });
  }
});
function kjCart(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 200, 22, 0.3); ctx.save(); ctx.strokeStyle = CB.line; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-200, -380); ctx.lineTo(-160, -120); ctx.lineTo(170, -120); ctx.lineTo(210, -330); ctx.closePath(); ctx.stroke(); ctx.strokeStyle = '#b8c2cc'; ctx.lineWidth = 5; ctx.stroke(); for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-200 + i * 70, -370 + i * 8); ctx.lineTo(-160 + i * 66, -120); ctx.stroke(); } ctx.restore(); kjBoxP(-60, -190, 80, 110, '#e0403a', '#ffd23f'); kjBottle(30, -170, 44, 150, '#3f8fb8'); for (const wx of [-150, 150]) cbShape(cbP.ell(wx, -20, 24, 24), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbLine([[-160, -120], [-150, -40]], { w: 7, c: '#b8c2cc' }); cbLine([[170, -120], [150, -40]], { w: 7, c: '#b8c2cc' }); ctx.restore(); }

// ================================================================ «5 Uhr morgens. Der LKW ist da: 30 Paletten.»
scene('dock', { z1: 0.85, ty: 920 }, (p, lt) => {
  const sh = p.setup, t30 = cue(p, '30');
  setDock(lt, { wallX: sh === 1 ? 560 : 300 });
  if (sh === 1) {
    kjTruck(560, G - 10, 0.75, lt);
    hum(820, G, 0.92, J_({ arms: ['hold', 'down'], eyes: 'open', tired: 0.6, mouth: 'flat', hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); cbShape(cbP.rr(-40, -60, 80, 110, 10), '#3a3a44', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-30, -50, 60, 40, 4), '#bfe3ff', { flat: true, shade: 0, lw: 2 }); ctx.restore(); } }));
    cbText('Z', 760, 560 - mod(lt, 1) * 60, 50, { color: '#ffffff', stroke: 8 });
    clockSign('05:00 UHR', 'MORGENS', lt, 0);
  } else {
    for (let i = 0; i < 3; i++) kjPallet(180 + i * 380, G + 40 + (i % 2) * 30, 0.62, { rows: 2 + (i % 2) });
    for (let i = 0; i < 2; i++) kjPallet(360 + i * 380, G - 140, 0.5, { rows: 3 });
    hum(560, G + 80, 0.92, J_({ arms: ['shrug', 'shrug'], eyes: 'wide', mouth: 'o', brows: -0.5, jump: kHop(lt, t30, 40) }));
    fx(() => bigText('30 PALETTEN', 540, 1180, 120, kPop(lt, t30), { color: '#ffd23f', rot: -0.04 }));
  }
});
// ================================================================ «Zwei Mitarbeiter sind krank.»
scene('sick', { z1: 1.3, ty: 900 }, (p, lt) => {
  setDock(lt, { wallX: 200 });
  const scr = (x, y, w, h) => {
    ctx.fillStyle = '#e9f1ff'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#2f6fb3'; ctx.fillRect(x, y, w, 56); cbText('TEAM-CHAT', x + w / 2, y + 40, 26, { color: '#fff', stroke: 0 });
    [['Lena', 'Bin krank 🤒', 0.1], ['Murat', 'Ich auch… 🤧', 0.45]].forEach(([n, m, t], i) => { const k = kPop(lt, t, 0.2); if (k <= 0) return; ctx.save(); ctx.translate(x + 96, y + 130 + i * 120); ctx.scale(k, k); cbShape(cbP.rr(-86, -46, 172, 96, 18), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbText(n, 0, -12, 24, { color: '#2f6fb3', stroke: 0 }); cbText(m, 0, 28, 24, { color: CB.line, stroke: 0 }); ctx.restore(); });
  };
  hum(320, G, 1.0, J_({ arms: ['hold', 'hip'], eyes: 'wide', mouth: 'frown', brows: -0.7, look: 0.6, hold: (hx, hy) => kjPhone(hx + 10, hy - 40, 0.35, scr, { rot: 0.1 }) }));
  kjPhone(760, 880, 1.05, scr, { rot: 0.05 }); focusAt(560, 860, 330, 'ph');
  fx(() => cbStamp('2× KRANK', 540, 560, 96, clamp((lt - 0.55) / 0.2), '#e0403a', -0.1));
});
// ================================================================ «Also lädt Jonas alles selbst ab.»
scene('unload', { z1: 0.95, ty: 900 }, (p, lt) => {
  setDock(lt, { wallX: 420 });
  kjPallet(860, G - 60, 0.55, { rows: 3 });
  const push = EZ.io(clamp(lt / 1.6));
  kjPalletJack(lerp(120, 360, push), G + 60, 0.9, Math.sin(lt * 8) * 0.05);
  kjPallet(lerp(-10, 230, push), G + 30, 0.75, { rows: 3 });
  hum(lerp(470, 700, push), G + 60, 1.0, J_({ arms: [[1.3, -0.4], [1.2, -0.3]], lean: -0.22, eyes: 'closed', mouth: 'wavy', red: 0.5, sweat: 2, walk: 1.3, flip: true }));
  fx(() => pill('ALLEIN', 540, 600, 70, kPop(lt, 0.4), '#e0403a'));
});
// ================================================================ «Kevin schläft.»
scene('sleep', { z1: 1.05, ty: 900, closeKey: 'kev' }, (p, lt) => {
  setGameRoom(lt, { day: 0.1, led: '#3a2a7a', dark: 0.7 });
  kjBed(600, G, 1.1);
  cbHead(370, G - 290, 86, { ...KJ.kevinBed, eyes: 'closed', mouth: 'o', blush: 0.6, focus: 'kev' }); focusAt(370, G - 290, 120, 'kev');
  kjDuvet(600, G, 1.1, lt, { c: '#ff7a3d' });
  for (let i = 0; i < 3; i++) { const u = mod(lt * 0.7 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('Z', 470 + u * 160 + i * 20, G - 400 - u * 260, 50 + i * 16, { color: '#c9b8ff', stroke: 8 }); ctx.restore(); }
  kjPhone(900, G - 230, 0.5, (x, y, w, h) => { ctx.fillStyle = '#1d1d26'; ctx.fillRect(x, y, w, h); cbText('05:00', x + w / 2, y + 120, 54, { color: '#ffffff', stroke: 0 }); }, { rot: 0.1 });
});
// ================================================================ «8 Uhr. Die Kasse fällt aus.»
scene('kasse', { z1: 1.2, ty: 900 }, (p, lt) => {
  const tA = cue(p, 'Kasse');
  setAisle({ label: 'KASSE', dept: '#e0403a', seed: 'k' });
  hum(600, G - 40, 0.92, J_({ arms: lt > tA ? ['up', 'up'] : ['hold', 'down'], eyes: lt > tA ? 'wide' : 'open', mouth: lt > tA ? 'shout' : 'smile', jump: kHop(lt, tA, 50) }));
  kjCheckout(540, G + 130, 0.95, lt, { err: lt > tA, belt: lt < tA });
  focusAt(560, 880, 200, 'ks');
  clockSign('08:00 UHR', null, lt, 0);
  if (lt > tA) { const u = clamp((lt - tA) / 0.6); ctx.save(); ctx.globalAlpha = 1 - u; for (let i = 0; i < 6; i++) cbSparkle(760 + Math.cos(i) * 80 * u * 3, 580 - u * 200 + Math.sin(i * 2) * 60, 26, '#ffd23f'); ctx.restore(); }
});
// ================================================================ «40 Leute in der Schlange.»
scene('queue', { z1: 0.72, ty: 940, wide: true }, (p, lt) => {
  setAisle({ label: 'KASSE', dept: '#e0403a', seed: 'q' });
  for (let i = 7; i >= 0; i--) hum(160 + (i % 4) * 250 + (i > 3 ? 120 : 0), G - (i > 3 ? 180 : 0), i > 3 ? 0.62 : 0.8, P_(KJ.cust(i), { focus: i < 2 ? 'c' + i : null, arms: i % 2 ? ['cross', 'cross'] : ['hip', 'point'], eyes: 'squint', mouth: i % 3 ? 'frown' : 'shout', brows: -0.7, red: 0.3 + 0.1 * (i % 3), flip: i % 2 === 1 }));
  fx(() => bigText('40', 540, 1170, 200, kPop(lt, 0.05), { color: '#ff6a5a', rot: -0.05 }));
  for (let i = 0; i < 4; i++) { const u = mod(lt * 1.2 + i / 4, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText(['#!', '?!', '😡', '!!'][i], 200 + i * 230, 700 - u * 120, 54, { color: '#ffffff', stroke: 8 }); ctx.restore(); }
});
// ================================================================ «„Wo ist hier der Chef?!" – „Ich bin der Chef."»
scene('chef', { z1: 1.05, ty: 900 }, (p, lt) => {
  const sh = p.setup;
  setAisle({ label: 'KASSE', dept: '#e0403a', seed: 'c' });
  if (sh === 1) {
    hum(540, G, 1.08, P_(KJ.karen, { focus: 'kar', arms: ['point', 'hip'], eyes: 'wide', mouth: 'shout', brows: -0.9, red: 0.7, jump: kHop(lt, 0.1, 30) }));
    say('WO IST HIER DER CHEF?!', lt, 0.05, { y: 500, ty: 640, size: 54 });
  } else {
    hum(540, G, 1.08, J_({ arms: ['up', 'down'], eyes: 'open', tired: 0.5, mouth: 'flat', brows: -0.2 }));
    say('Ich bin der Chef.', lt, 0.05, { y: 500, ty: 640, size: 58 });
    fx(() => { ctx.save(); ctx.globalAlpha = kPop(lt, 0.3); pill('🏷 FILIALLEITER', 540, 1180, 56, kPop(lt, 0.3), '#2f6fb3'); ctx.restore(); });
  }
});
// ================================================================ «12 Uhr. Kevin wacht auf und startet den Stream.»
scene('wake', { z1: 1.0, ty: 900 }, (p, lt) => {
  const sh = p.setup, tS = cue(p, 'startet');
  if (sh === 1) {
    setGameRoom(lt, { day: 1, led: '#ff9f43' });
    cbLightWash(220, 470, 1000, '', 0.35);
    kevBed(640, G + 40, 1.0, lt, { arms: ['up', 'up'], eyes: 'closed', mouth: 'o', lean: 0.05, P: { headset: null } });
    clockSign('12:00 UHR', 'MITTAGS', lt, 0);
  } else {
    setGameRoom(lt, { day: 0.9, led: '#c04dff' });
    kjDesk(540, G - 80, 0.85, lt, { screen: (x, y, w, h, l, wh) => { if (lt < tS) { ctx.fillStyle = '#101018'; ctx.fillRect(x, y, w, h); } else kjGameScreen(x, y, w, h, l, wh); } });
    hum(250, G + 60, 0.9, K_({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'grin' }));
    fx(() => pill('● LIVE', 540, 1180, 70, kPop(lt, tS), '#e0403a'));
  }
});
// ================================================================ «„Guten Morgen, Chat!"»
scene('chat', { z1: 1.15, ty: 900 }, (p, lt) => {
  setGameRoom(lt, { day: 0.8, led: '#c04dff' });
  hum(540, G + 120, 1.15, K_({ arms: ['wave', 'hip'], eyes: 'happy', mouth: talk(lt, 0.5, 6) }));
  fx(() => streamUI(lt, '312', [['xXLeonXx', 'moin!!', 0.15], ['mia_07', 'endlich wach 😂', 0.4], ['Tobi99', 'es ist 12 Uhr bro', 0.65, '#ffd23f']], { chatY: 1040, x: 330 }));
});
// ================================================================ «Jonas isst sein Brötchen im Lager. Im Stehen. In zwei Minuten.»
scene('lunch', { z1: 1.05, ty: 900 }, (p, lt) => {
  const sh = p.setup, st = p.st - p.base;
  // the stock room: racks of cartons, a fluorescent tube
  s5Grad(['#cfc6b2', '#bdb39e', '#a89e8a']);
  for (let r = 0; r < 3; r++) { cbShape(cbP.rr(-200, 560 + r * 260, 1480, 20, 3), '#6f7781', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 9; i++) kjCarton(-120 + i * 160 + (r % 2) * 40, 556 + r * 260, 140, 120 + (i % 3) * 20, { label: (i + r) % 2 === 0 }); }
  for (const x of [-180, 520, 1240]) cbShape(cbP.rr(x, 420, 24, 1000, 3), '#5a626c', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(340, 330, 400, 26, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbGlow(540, 360, 400, '#f4fff4', 0.4 * (Math.sin(lt * 40) > -0.8 ? 1 : 0.3));
  s5Ground(1400, '#8a8478', '#6a6458', {});
  const bite = Math.floor(lt * 4) % 2;
  hum(540, G, 1.08, J_({ arms: ['hold', 'hip'], eyes: sh === 3 ? 'wide' : 'open', tired: sh === 3 ? 0 : 0.5, mouth: bite ? 'o' : 'flat', look: sh === 2 ? 0.6 : 0, hold: (hx, hy) => kjRoll(hx - 10, hy - 20, 1.0) }));
  if (sh === 2) fx(() => pill('KEIN STUHL', 540, 1180, 66, kPop(lt, st + 0.05), '#6a4a8a'));
  if (sh === 3) fx(() => timer(540, 1150, kPop(lt, st), clamp((lt - st) / 1.2), '2:00'));
});
// ================================================================ «Kevin verliert die erste Runde.»
scene('lose', { z1: 1.1, ty: 900 }, (p, lt) => {
  setGameRoom(lt, { day: 0.8, led: '#5bc0ff' });
  kjDesk(540, G + 300, 0.95, lt, { screen: (x, y, w, h, l, wh) => { kjGameScreen(x, y, w, h, l, wh, { hud: 'RUNDE 1' }); if (wh === 'main') { ctx.fillStyle = 'rgba(200,30,30,0.55)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.round(h * 0.2)}px ${CB.font}`; ctx.textAlign = 'center'; ctx.fillText('#87', x + w / 2, y + h * 0.58); ctx.textAlign = 'left'; } } });
  hum(540, G + 330, 1.15, K_({ arms: [[2.6, 1.9], 'down'], eyes: 'closed', mouth: 'frown', brows: 0.6, lean: 0.06 }));
  fx(() => cbStamp('RAUS!', 540, 560, 110, clamp((lt - 0.4) / 0.2), '#e0403a', -0.12));
});
// ================================================================ «Trotzdem: 10 Euro Spende. „Weil du so schlecht bist."»
scene('donate', { z1: 1.1, ty: 900 }, (p, lt) => {
  const sh = p.setup, t10 = cue(p, '10'), tW = cue(p, 'Weil');
  setGameRoom(lt, { day: 0.8, led: '#9146ff' });
  hum(540, G + 120, 1.12, K_({ arms: sh === 1 ? ['cheer', 'cheer'] : ['shrug', 'shrug'], eyes: sh === 1 ? 'wide' : 'happy', mouth: sh === 1 ? 'grin' : 'wavy', jump: kHop(lt, t10, 50) }));
  fx(() => kjAlert(540, 560, kPop(lt, sh === 1 ? t10 : 0), '💸 SPENDE: 10 €', sh === 1 ? 'Tobi99' : '„Weil du so schlecht bist"', { msgSize: sh === 1 ? 60 : 44, w: 860 }));
  if (sh === 1) n1CoinRain(lt, t10, 10, 300, 780, 'dn');
});
// ================================================================ «Bis hierhin führt Jonas klar: über 100 Euro. Kevin: 10.»  (the fake-out)
scene('score', { z1: 0.95, ty: 920 }, (p, lt) => {
  const sh = p.setup, tU = cue(p, 'über'), tK = cue(p, 'Kevin');
  if (sh === 3) {
    setGameRoom(lt, { day: 0.8, led: '#9146ff' });
    hum(540, G, 1.05, K_({ arms: ['shrug', 'hip'], eyes: 'open', mouth: 'flat', brows: 0.3 }));
    fx(() => pill('KEVIN: 10 €', 540, 1180, 80, kPop(lt, tK), '#e0403a'));
  } else {
    setAisle({ label: 'OBST & GEMÜSE', seed: 's' });
    hum(540, G, 1.05, J_({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin', jump: kHop(lt, tU, 50) }));
    if (sh === 1) fx(() => pill('JONAS FÜHRT', 540, 1180, 76, kPop(lt, 0.1), '#3f9a5a'));
    else { money('+113 €', 540, 1170, 160, lt, tU); n1CoinRain(lt, tU, 12, 200, 880, 'sc'); }
  }
});
// ================================================================ «Doch dann gewinnt Kevin. 2.000 Zuschauer.»
scene('win', { z1: 1.0, ty: 900 }, (p, lt) => {
  const sh = p.setup, tG = cue(p, 'gewinnt'), t2 = cue(p, '2.000');
  setGameRoom(lt, { day: 0.8, led: '#ffd23f' });
  if (sh === 1) {
    kjDesk(540, G + 260, 0.95, lt, { screen: (x, y, w, h, l, wh) => { kjGameScreen(x, y, w, h, l, wh, { hud: '1 ÜBRIG' }); if (wh === 'main' && lt > tG) { ctx.fillStyle = 'rgba(255,200,40,0.6)'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.round(h * 0.2)}px ${CB.font}`; ctx.textAlign = 'center'; ctx.fillText('#1 SIEG', x + w / 2, y + h * 0.58); ctx.textAlign = 'left'; } } });
    hum(540, G + 290, 1.15, K_({ arms: lt > tG ? ['cheer', 'cheer'] : ['hold', 'hold'], eyes: lt > tG ? 'wide' : 'open', mouth: lt > tG ? 'shout' : 'flat', jump: kHop(lt, tG, 70) }));
    if (lt > tG) fx(() => { cbConfetti('win', 50, -300); pill('🏆 #1 SIEG', 540, 470, 70, kPop(lt, tG), '#ffb020'); });
  } else {
    hum(540, G + 120, 1.1, K_({ arms: ['point', 'cheer'], eyes: 'wide', mouth: 'grin' }));
    const v = Math.round(lerp(312, 2000, EZ.o3(clamp((lt - t2 + 0.2) / 0.6))));
    fx(() => { streamUI(lt, v.toLocaleString('de-DE'), null); bigText(v.toLocaleString('de-DE'), 540, 1150, 170, kPop(lt, t2 - 0.2), { color: '#ffd23f' }); cbText('ZUSCHAUER', 540, 1250, 56, { color: '#ffffff', stroke: 10 }); });
  }
});
// ================================================================ «Eine Energy-Drink-Marke schreibt: „3.000 Euro, wenn du uns 30 Sekunden in die Kamera hältst."»
function zappCan(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-60, -170, 120, 340, 30), '#1d1d26', { bb: [-170, 170], shade: 6, lw: 6 }); cbShape(cbP.rr(-60, -60, 120, 120, 0), '#39ff88', { flat: true, shade: 0, lw: 0, line: false }); cbText('ZAPP', 0, 22, 50, { color: '#1d1d26', stroke: 0 }); ctx.save(); ctx.fillStyle = '#39ff88'; ctx.beginPath(); ctx.moveTo(10, -140); ctx.lineTo(-24, -86); ctx.lineTo(0, -86); ctx.lineTo(-12, -70); ctx.lineTo(26, -110); ctx.lineTo(4, -110); ctx.closePath(); ctx.fill(); ctx.restore(); cbShape(cbP.rr(-50, -180, 100, 18, 8), '#b8c2cc', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
scene('sponsor', { z1: 1.05, ty: 900 }, (p, lt) => {
  const sh = p.setup, t3 = cue(p, '3.000'), t30 = cue(p, '30');
  setGameRoom(lt, { day: 0.7, led: '#39ff88' });
  if (sh === 1) {
    hum(540, G + 120, 1.1, K_({ arms: ['hold', 'down'], eyes: 'wide', mouth: 'o', look: 0.5, hold: (hx, hy) => kjPhone(hx, hy - 140, 0.8, (x, y, w, h) => { ctx.fillStyle = '#1d1b2e'; ctx.fillRect(x, y, w, h); cbShape(cbP.ell(x + 40, y + 60, 26, 26), '#39ff88', { flat: true, shade: 0, lw: 3 }); cbText('ZAPP Energy', x + 120, y + 70, 22, { color: '#fff', stroke: 0 }); cbShape(cbP.rr(x + 14, y + 110, w - 28, 120, 16), '#2f2b48', { flat: true, shade: 0, lw: 2 }); cbText('Deal? 🤝', x + w / 2, y + 180, 30, { color: '#ffd23f', stroke: 0 }); }) }));
    fx(() => kjAlert(540, 520, kPop(lt, 0.1), '📩 NEUE NACHRICHT', 'ZAPP Energy', { top: '#39c46a', w: 760 }));
  } else if (sh === 2) {
    zappCan(540, 820, 1.4, Math.sin(lt * 3) * 0.08);
    fx(() => bigText('3.000 €', 540, 1170, 190, kPop(lt, t3), { color: '#7dff7a', rot: -0.04 }));
    kjMoneyRain(lt, t3, 18, 'sp');
  } else {
    const k = clamp((lt - (p.st - p.base)) / 1.5);
    const g = hum(540, G + 120, 1.1, K_({ arms: ['hip', [2.3, 0.9]], eyes: 'happy', mouth: 'grin', hold: (hx, hy) => zappCan(hx + 20, hy - 90, 0.55, -0.15) }));
    fx(() => { timer(250, 560, kPop(lt, p.st - p.base), k, '0:' + String(Math.max(0, Math.ceil(30 - k * 30))).padStart(2, '0')); pill('● LIVE', 220, 330, 40, 1, '#e0403a'); });
  }
});
// ================================================================ «Währenddessen kippt bei Jonas ein Regal. 60 Gurkengläser.»
scene('shelf', { z1: 0.85, ty: 900 }, (p, lt) => {
  const sh = p.setup, tK = cue(p, 'kippt'), t60 = cue(p, '60');
  setAisle({ label: 'KONSERVEN', dept: '#7b5cff', seed: 'sh' });
  if (sh === 1) {
    const fall = EZ.i2(clamp((lt - tK) / 0.7));
    ctx.save(); ctx.translate(820, G + 20); ctx.rotate(-fall * 0.5); kjShelf(-240, -760, 300, 760, 'gurk', { kind: 'jar', rows: 5 }); ctx.restore();
    hum(380, G + 40, 1.0, J_({ arms: [[2.2, 1.6], [2.2, 1.6]], eyes: 'wide', mouth: 'shout', brows: 0.8, red: 0.3, sweat: 2, lean: 0.12, jump: kHop(lt, tK + 0.3, 60) }));
  } else {
    kjMess(540, G + 40, 1.1, EZ.o3(clamp((lt - (p.st - p.base)) / 0.4)), lt);
    const R = RNG('jars'); for (let i = 0; i < 10; i++) { const st2 = (p.st - p.base) + R.r(-0.2, 0.3), u = clamp((lt - st2) / 0.5); if (u >= 1 || u <= 0) continue; kjJar(R.r(100, 980), lerp(300, G, EZ.i2(u)), 60, 80); }
    hum(540, G - 200, 0.8, J_({ arms: [[2.2, 1.6], [2.2, 1.6]], eyes: 'wide', mouth: 'o', brows: 0.8, red: 0.4 }));
    fx(() => bigText('60 GLÄSER', 540, 1180, 130, kPop(lt, t60), { color: '#c8e07a', rot: -0.05 }));
  }
});
// ================================================================ «Er wischt. Ein Kunde rutscht fast aus – und beschwert sich. Bei ihm.»
scene('mop', { z1: 0.95, ty: 900 }, (p, lt) => {
  const sh = p.setup;
  setAisle({ label: 'KONSERVEN', dept: '#7b5cff', seed: 'sh' });
  kjMess(540, G + 60, 1.0, 0.7, lt);
  kjWetSign(160, G + 60, 0.9);
  if (sh === 1) {
    const sw = Math.sin(lt * 9) * 0.35;
    hum(560, G, 1.05, J_({ arms: [[0.9 + sw, -0.7], [0.7 + sw, -0.5]], eyes: 'open', tired: 0.7, mouth: 'flat', sweat: 1, lean: sw * 0.1, hold: (hx, hy) => kjMop(hx, hy + 330, 1, 0.3 + sw * 0.6) }));
  } else if (sh === 2) {
    const slip = Math.sin(lt * 14) * 0.25 * Math.exp(-lt * 1.5);
    hum(560, G, 1.05, P_(KJ.cust(0), { focus: 'c0', arms: ['up', 'cheer'], eyes: 'wide', mouth: 'shout', lean: slip, brows: 0.8 }));
    hum(900, G + 40, 0.8, J_({ focus: null, arms: [[0.8, -0.6], 'down'], eyes: 'wide', mouth: 'o', hold: (hx, hy) => kjMop(hx, hy + 300, 0.8, 0.3) }));
    for (let i = 0; i < 4; i++) cbSparkle(460 + i * 60, G - 40 - Math.abs(Math.sin(lt * 9 + i)) * 40, 18, '#bfe3ff');
  } else if (sh === 3) {
    hum(380, G, 1.0, P_(KJ.cust(0), { focus: 'c0', arms: ['point', 'hip'], eyes: 'squint', mouth: 'shout', brows: -0.9, red: 0.6 }));
    hum(780, G, 0.95, J_({ arms: [[0.8, -0.6], 'down'], eyes: 'open', mouth: 'frown', tired: 0.4, hold: (hx, hy) => kjMop(hx, hy + 300, 0.9, 0.2) }));
    say('BESCHWERDE!', lt, 0.05, { x: 380, y: 500, tx: 380, ty: 640, size: 56 });
  } else {
    hum(540, G, 1.15, J_({ arms: [[0.8, -0.6], 'down'], eyes: 'open', tired: 0.9, mouth: 'flat', brows: -0.3, hold: (hx, hy) => kjMop(hx, hy + 300, 0.9, 0.2) }));
    fx(() => cbStamp('BEI IHM.', 540, 1170, 120, clamp(lt / 0.2), '#e0403a', -0.1));
  }
});
// ================================================================ «22 Uhr. Inventur. Jonas zählt Dosen. Kevin zählt Subs.»
scene('inv', { z1: 1.0, ty: 900 }, (p, lt) => {
  const sh = p.setup, st = p.st - p.base;
  if (sh <= 2) {
    setAisle({ label: 'KONSERVEN', dept: '#7b5cff', seed: 'iv', night: 1 });
    hum(540, G, 1.05, J_({ arms: ['hold', 'down'], eyes: 'open', tired: 0.95, mouth: 'flat', sweat: 1, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); cbShape(cbP.rr(-40, -60, 80, 110, 10), '#ffd23f', { bb: [-60, 50], shade: 3, lw: 4 }); cbShape(cbP.rr(-30, -50, 60, 40, 4), '#bfe3ff', { flat: true, shade: 0, lw: 2 }); ctx.restore(); if (Math.sin(lt * 8) > 0.5) { ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#ff3a3a'; ctx.beginPath(); ctx.moveTo(hx, hy - 30); ctx.lineTo(hx + 260, hy - 120); ctx.lineTo(hx + 260, hy - 100); ctx.closePath(); ctx.fill(); ctx.restore(); } } }));
    if (sh === 1) clockSign('22:00 UHR', 'INVENTUR', lt, 0);
    else fx(() => pill('DOSEN: ' + (1200 + Math.floor((lt - st) * 37)).toLocaleString('de-DE'), 540, 1180, 66, kPop(lt, st), '#2f6fb3'));
  } else {
    setGameRoom(lt, { day: 0.1, led: '#ff4dd2' });
    kjDesk(780, G - 60, 0.6, lt);
    hum(420, G + 60, 1.05, K_({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin' }));
    fx(() => { pill('SUBS: ' + (1200 + Math.floor((lt - st) * 140)).toLocaleString('de-DE'), 540, 1180, 66, kPop(lt, st), '#9146ff'); for (let i = 0; i < 4; i++) { const k = kPop(lt, st + 0.15 + i * 0.2, 0.2); if (k > 0) pill('⭐ NEUER SUB', 700 - (i % 2) * 300, 420 + i * 90, 36, k, 'rgba(145,70,255,0.9)'); } });
  }
});
// ================================================================ «Monatsende. Jonas: knapp 5.000 Euro brutto. Für über 300 Stunden.»
scene('month', { z1: 0.95, ty: 900 }, (p, lt) => {
  const sh = p.setup, st = p.st - p.base;
  if (sh === 1) {
    s5Grad(['#f6e8cc', '#efd9b0', '#e8c98e']); cbRoom('#efe0c4', '#c9b08a', 1400, { pattern: 'stripes' });
    cbCalendar(540, 760, 1.3, 31, { month: 'OKTOBER', flip: clamp(lt / 0.6), circle: clamp((lt - 0.5) / 0.4) });
    clockSign('MONATSENDE', null, lt, 0);
  } else if (sh === 2) {
    setAisle({ label: 'BÜRO', dept: '#2f6fb3', seed: 'm' });
    hum(260, G, 0.9, J_({ arms: ['hold', 'down'], eyes: 'open', tired: 0.8, mouth: 'flat' }));
    kjPaper(690, 900, 0.95, 0.04, [['Brutto', '4.958 €', '#fff3c8'], ['Netto', '3.120 €'], ['Stunden', '308'], ['Überstunden', '42', null, '#e0403a']], { title: 'GEHALT' });
    focusAt(600, 880, 320, 'pay');
    money('4.958 €', 540, 1170, 150, lt, st + 0.1, '#ffffff');
  } else {
    setAisle({ label: 'BÜRO', dept: '#2f6fb3', seed: 'm', night: 1 });
    hum(540, G, 1.1, J_({ arms: ['down', 'down'], eyes: 'open', tired: 1, mouth: 'wavy', sweat: 1, lean: 0.05 }));
    fx(() => bigText('300+ STUNDEN', 540, 1170, 116, kPop(lt, st + 0.1), { color: '#ff8a7a', rot: -0.04 }));
  }
});
// ================================================================ «Kevin: 9.000. Für 120 Stunden Zocken.»
scene('kevmonth', { z1: 1.0, ty: 900 }, (p, lt) => {
  const sh = p.setup, st = p.st - p.base;
  setGameRoom(lt, { day: 0.6, led: '#39ff88' });
  if (sh === 1) {
    sunburst4(540, 760, lt, ['#2fae5a', '#1f8a44'], 16);
    hum(540, G + 60, 1.08, K_({ arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', jump: kHop(lt, 0.2, 60) }));
    kjMoneyRain(lt, 0.1, 22, 'km');
    money('9.000 €', 540, 1160, 190, lt, 0.25);
  } else {
    kjDesk(540, G + 280, 0.95, lt);
    hum(540, G + 310, 1.1, K_({ arms: ['hip', 'hip'], eyes: 'happy', mouth: 'smile', lean: -0.05 }));
    fx(() => { kjAlert(540, 540, kPop(lt, st), 'EINNAHMEN', 'Subs + Spenden + ZAPP', { msgSize: 40, top: '#39c46a', w: 820 }); bigText('120 STD.', 540, 1170, 140, kPop(lt, st + 0.3), { color: '#7dff7a', rot: 0.04 }); });
  }
});
// ================================================================ «Also stellt Jonas sein Handy ins Regal. Titel: „14 Stunden Supermarkt – live." Start.»
function liveScreen(x, y, w, h, title, viewers, lt, o = {}) {
  // the phone camera sees Jonas in the aisle: shelves behind, his face and vest
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#efe6d4'); g.addColorStop(1, '#cfc6b6'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { ctx.fillStyle = KJ_PROD[(i + r * 2) % KJ_PROD.length]; ctx.fillRect(x + 6 + i * (w / 5), y + 50 + r * 60, w / 5 - 10, 44); }
  ctx.save(); ctx.translate(x + w / 2, y + h * 0.62); cbShape(cbP.smooth([[-80, 40], [80, 40], [96, 160], [-96, 160]]), '#ffc53a', { bb: [40, 160], shade: 4, lw: 3 }); cbHead(0, -10, 60, { ...KJ.jonas, eyes: o.eyes || 'open', mouth: o.mouth || 'flat', tired: 0.4, key: 'jsc' }); ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x, y, w, 44);
  ctx.fillStyle = '#e0403a'; ctx.fillRect(x + 8, y + 9, 64, 26); ctx.fillStyle = '#fff'; ctx.font = `900 18px ${CB.font}`; ctx.fillText('LIVE', x + 16, y + 29);
  ctx.fillStyle = '#fff'; ctx.font = `900 ${o.vs || 22}px ${CB.font}`; ctx.fillText('👁 ' + viewers, x + 84, y + 30);
  if (title) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(x, y + h - 44, w, 44); ctx.fillStyle = '#fff'; ctx.font = `900 18px ${CB.font}`; ctx.fillText(title, x + 10, y + h - 16); }
}
scene('golive', { z1: 1.0, ty: 900 }, (p, lt) => {
  const sh = p.setup, st = p.st - p.base;
  setAisle({ label: 'KONSERVEN', dept: '#7b5cff', seed: 'gl', night: 0.6 });
  if (sh === 1) {
    hum(420, G, 1.05, J_({ arms: ['point', 'down'], eyes: 'open', mouth: 'flat', brows: -0.4 }));
    kjPhone(780, 900, 0.75, (x, y, w, h) => liveScreen(x, y, w, h, '', '0', lt), { rot: -0.04 });
    focusAt(640, 900, 260, 'ph');
  } else if (sh === 2) {
    kjPhone(540, 860, 1.5, (x, y, w, h) => liveScreen(x, y, w, h, '14 Std. Supermarkt', '0', lt), {});
    focusAt(540, 860, 230, 'ph');
    fx(() => { const k = kPop(lt, st + 0.05); if (k > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); cbShape(cbP.rr(-420, -70, 840, 140, 24), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbText('„14 Stunden Supermarkt – live"', 0, 18, 44, { color: CB.line, stroke: 0 }); ctx.restore(); } });
  } else {
    kjPhone(540, 860, 1.5, (x, y, w, h) => { liveScreen(x, y, w, h, '14 Std. Supermarkt', '0', lt); }, {});
    focusAt(540, 860, 230, 'ph');
    const k = kPop(lt, st);
    fx(() => { if (k > 0) { ctx.save(); ctx.translate(540, 1170); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 110, 110), '#e0403a', { bb: [-110, 110], shade: 8, lw: 8 }); cbText('START', 0, 18, 46, { color: '#ffffff', stroke: 0 }); ctx.restore(); } });
    pow4(540, 860, lt, st + 0.15, 1.0);
  }
});
// ================================================================ «Ein Zuschauer. Kevin.»
scene('oneviewer', { z1: 1.05, ty: 900 }, (p, lt) => {
  const sh = p.setup;
  if (sh === 1) {
    setAisle({ label: 'KONSERVEN', dept: '#7b5cff', seed: 'gl', night: 0.8 });
    kjPhone(540, 860, 1.5, (x, y, w, h) => liveScreen(x, y, w, h, '14 Std. Supermarkt', '1', lt, { vs: 34 }));
    focusAt(540, 860, 230, 'ph');
    fx(() => bigText('1 ZUSCHAUER', 540, 1170, 120, kPop(lt, 0.05), { color: '#ffffff', rot: -0.03 }));
    for (let i = 0; i < 3; i++) { const u = mod(lt * 1.5 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('zirp', 200 + i * 340, 640 - u * 80, 40, { color: '#c9d4ff', stroke: 6 }); ctx.restore(); }
  } else {
    setGameRoom(lt, { day: 0.1, led: '#ff4dd2' });
    hum(540, G + 120, 1.12, K_({ arms: ['hold', 'hip'], eyes: 'happy', mouth: 'grin', hold: (hx, hy) => kjPhone(hx, hy - 140, 0.6, (x, y, w, h) => liveScreen(x, y, w, h, '', '1', lt)) }));
    fx(() => pill('👁 KEVIN', 540, 1180, 70, kPop(lt, 0.05), '#9146ff'));
  }
});
// ================================================================ «„Bruder, mach mal ein Gurkenglas auf."»
scene('jar', { z1: 1.1, ty: 900 }, (p, lt) => {
  setAisle({ label: 'KONSERVEN', dept: '#7b5cff', seed: 'gl', night: 0.6 });
  const tw = Math.sin(lt * 16) * 0.15;
  hum(540, G, 1.12, J_({ arms: ['hold', 'hold'], eyes: 'closed', mouth: 'wavy', red: 0.6, brows: -0.6, sweat: 1, lean: tw * 0.2, hold: (hx, hy) => { ctx.save(); ctx.translate(hx - 40, hy + 40); ctx.rotate(tw); kjJar(0, 0, 110, 150); ctx.restore(); } }));
  fx(() => streamUI(lt, '1', [['Kevin', 'Bruder, mach mal ein Gurkenglas auf 🥒', 0.1, '#ff9f43']], { chatY: 1180 }));
});
// ================================================================ «Dann springt die Zahl. 50. 800. 5.000…»
scene('boom', { z1: 1.0, ty: 900 }, (p, lt) => {
  const sh = p.setup, st = p.st - p.base;
  const vals = [1, 50, 800, 5000], v = vals[Math.min(sh - 1, 3)];
  if (sh === 1) {
    setAisle({ label: 'KONSERVEN', dept: '#7b5cff', seed: 'gl', night: 0.6 });
    hum(540, G, 1.1, J_({ arms: ['hold', 'down'], eyes: 'wide', mouth: 'o', look: 0.4, jump: kHop(lt, 0.4, 40), hold: (hx, hy) => kjJar(hx - 30, hy + 60, 100, 130) }));
    fx(() => pill('👁 1 → ?', 540, 1180, 70, kPop(lt, 0.1), '#e0403a'));
  } else {
    sunburst4(540, 860, lt, sh === 4 ? ['#ff4d6a', '#e0304a'] : sh === 3 ? ['#ff9f43', '#ff7a2a'] : ['#7b5cff', '#5a3ae0'], 18);
    kjPhone(540, 860, 1.4, (x, y, w, h) => liveScreen(x, y, w, h, '14 Std. Supermarkt', v.toLocaleString('de-DE'), lt, { vs: 34 }));
    focusAt(540, 860, 230, 'ph');
    for (let i = 0; i < 10 * (sh - 1); i++) { const R = RNG('ht' + i), u = mod(lt * R.r(0.6, 1.2) + R.r(0, 1), 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('❤', R.r(150, 930), 1300 - u * 700, R.r(40, 80), { color: '#ff4d6a', stroke: 0 }); ctx.restore(); }
    fx(() => bigText(v.toLocaleString('de-DE') + (sh === 4 ? '…' : ''), 540, 1170, 200, kPop(lt, st), { color: '#ffffff', rot: -0.04 }));
  }
});
// ================================================================ «Ehrlich: Wer von beiden hat sein Geld wirklich verdient?»
scene('ask', { z1: 0.78, ty: 960, wide: true }, (p, lt) => {
  // one picture of both: the aisle on the left half, the game room on the right half, joined by a jagged seam
  ctx.save(); ctx.beginPath(); ctx.moveTo(-900, -900); ctx.lineTo(560, -900); ctx.lineTo(500, 600); ctx.lineTo(580, 1000); ctx.lineTo(520, 2800); ctx.lineTo(-900, 2800); ctx.clip(); ctx.translate(-260, 0); setAisle({ label: 'KONSERVEN', dept: '#7b5cff', seed: 'ask' }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(560, -900); ctx.lineTo(2000, -900); ctx.lineTo(2000, 2800); ctx.lineTo(520, 2800); ctx.lineTo(580, 1000); ctx.lineTo(500, 600); ctx.clip(); ctx.translate(260, 0); setGameRoom(lt, { day: 0.6, led: '#c04dff' }); ctx.restore();
  cbLine([[560, -900], [500, 600], [580, 1000], [520, 2800]], { w: 14, c: '#ffffff' }); cbLine([[560, -900], [500, 600], [580, 1000], [520, 2800]], { w: 5 });
  hum(270, G, 0.95, J_({ arms: ['hip', 'point'], eyes: 'open', tired: 0.5, mouth: 'flat', brows: -0.3, hold: undefined }));
  hum(820, G, 0.95, K_({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'grin', flip: true }));
  fx(() => { pill('4.958 €', 270, 520, 54, kPop(lt, 0.2), '#2f6fb3'); pill('9.000 €', 820, 520, 54, kPop(lt, 0.35), '#9146ff'); });
  cbDefer(() => svHangSign(540, 140, 'WER HAT\'S VERDIENT?', null, inK(lt, cue(p, 'Wer'), 0.4), { seed: 5, w: 900 }));
});
