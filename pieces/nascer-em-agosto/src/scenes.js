// =====================================================================
//  SCENES — "Por que é chato nascer em agosto". One function per action. p = shot params: p.base = the action's
//  start (a word), p.end, p.setup (1..n). lt = TT - p.base. Everything is drawn in world coords (1080x1920);
//  cards and bubbles go through cbDefer and stay sharp in screen space. Every scene moves on its own.
//  Heads drawn with focus:'…' (or focusAt) are the shot's subject: the camera (src/timeline.js) centres them
//  above the captions.
// =====================================================================
const SCENES = {}, SCENE_CAM = {};
function scene(name, cam, fn) { SCENE_CAM[name] = cam || {}; SCENES[name] = (p) => fn(p, TT - p.base, p.end - p.base); }
const nrm = (s) => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
function cue(p, w, from = 0) { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w).startsWith(nrm(w))); return x ? x.t0 - p.base : 0; }
const sparkRing = (x, y, r, n = 8, s = 20) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + TT * 1.5; cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, s + 8 * Math.sin(TT * 7 + i)); } };
const bigText = (str, x, y, size, k, o = {}) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText(str, 0, size * 0.36, size, { color: o.color || CB.yellow, stroke: o.stroke ?? Math.max(12, size * 0.14) }); ctx.restore(); };
const bigTextS = (str, x, y, size, k, o = {}) => cbDefer(() => bigText(str, x, y, size, k, o));   // in screen space (top band)
const flashOver = (lt, t0, d = 0.25, a = 0.9, c = '255,255,255') => { const u = (lt - t0) / d; if (u >= 0 && u < 1) cbDefer(() => { ctx.save(); ctx.fillStyle = `rgba(${c},${a * (1 - u)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
const shake = (lt, t0, a = 14, d = 6) => (lt > t0 ? Math.sin(lt * 80) * a * Math.exp(-(lt - t0) * d) : 0);
const sigh = (x, y, lt, t0) => { const u = clamp((lt - t0) / 0.9); if (u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.multi(cbP.ell(x + u * 160, y + u * 40, 40 + 30 * u, 26 + 20 * u), cbP.ell(x + u * 160 + 40, y + u * 40 - 16, 26 + 20 * u, 20 + 14 * u)), '#ffffff', { flat: true, shade: 0, lw: 3, outer: true }); ctx.restore(); };
const labelW = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, size) + 70; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.6), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, size * 0.36, size, { color: fg }); ctx.restore(); };
const label = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => cbDefer(() => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, size) + 70; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.6), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, size * 0.36, size, { color: fg }); ctx.restore(); });
// a bubble above the subject: the tail points down to the head the camera centred (screen x 540)
const say = (str, lt, t0, o = {}) => { if (lt > t0 - 0.05) cbBubble(str, o.x ?? 540, o.y ?? 520, o.tx ?? 540, o.ty ?? 700, { size: o.size || 60, t: TT - lt + t0 - 0.05 }); };
// a two-line speech card (for long lines)
const say2 = (l1, l2, lt, t0, o = {}) => cbDefer(() => { const k = inK(lt, t0 - 0.05, 0.28); if (k <= 0) return; const size = o.size || 54, w = Math.max(cbTextW(l1, size), cbTextW(l2, size)) + 80, h = size * 2.6;
  ctx.save(); ctx.translate(540, o.y ?? 520); ctx.scale(k, k); ctx.rotate(o.rot ?? -0.02);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.moveTo(-24, h / 2 - 2); ctx.lineTo(0, h / 2 + 70); ctx.lineTo(24, h / 2 - 2); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-24, h / 2); ctx.lineTo(0, h / 2 + 70); ctx.lineTo(24, h / 2); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(-21, h / 2 - 9, 42, 12);
  cbText(l1, 0, -size * 0.25, size, { color: o.c1 || CB.line }); cbText(l2, 0, size * 1.0, size, { color: o.c2 || CB.coral }); ctx.restore(); });

// ---------------------------------------------------------------- sets used here
function setBathroom() {
  cbRoom('#cfeaf2', '#e9e3d4', FLOOR, { pattern: 'tiles', tileFrom: 200, floorPattern: 'checker' });
  cbShape(cbP.rr(170, 230, 740, 760, 30), '#d9c7a3', { bb: [230, 990], shade: 8 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(196, 256, 688, 708, 22); ctx.clip();
  const g = ctx.createLinearGradient(0, 256, 0, 964); g.addColorStop(0, '#e8f6fb'); g.addColorStop(1, '#bfe0ec'); ctx.fillStyle = g; ctx.fillRect(196, 256, 688, 708);
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.moveTo(230, 964); ctx.lineTo(520, 256); ctx.lineTo(600, 256); ctx.lineTo(310, 964); ctx.fill();
  ctx.restore();
  cbShape(cbP.rr(120, FLOOR - 220, 840, 60, 14), '#ffffff', { bb: [FLOOR - 220, FLOOR - 160], shade: 6 });
  cbShape(cbP.rr(470, FLOOR - 270, 26, 60, 8), '#b9c0c9', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(470, FLOOR - 270, 80, 20, 8), '#b9c0c9', { flat: true, shade: 0, lw: 4 });
  for (const [x, c] of [[240, CB.pink], [300, CB.mint], [820, '#ffd23f']]) cbShape(cbP.rr(x, FLOOR - 310, 40, 90, 12), c, { bb: [FLOOR - 310, FLOOR - 220], shade: 5 });
  cbShape(cbP.rr(40, 300, 90, 520, 20), '#ff9fb5', { bb: [300, 820], shade: 8 });
  cbLightWash(540, 200);
}
function setGarden(o = {}) { setOutside(); cbArch(540, FLOOR + 120, 1.0); for (let i = 0; i < 18; i++) { const R = RNG('pet', i); const x = mod(R.r(0, W) + TT * 40 * R.r(0.5, 1.2), W + 100) - 50, y = mod(R.r(0, H) + TT * 90, H); cbShape(cbP.ell(x, y, 10, 6, TT * 2 + i), i % 2 ? CB.pink : '#ffffff', { flat: true, shade: 0, lw: 2 }); } }
function setNightKitchen() {   // the kitchen at midnight: dark blue, a warm hanging lamp
  cbRoom('#3c4677', '#4a3f5c', FLOOR, { pattern: 'tiles', tileFrom: 520, floorPattern: 'checker' });
  cbWindow(380, 230, 320, 260, (x, y, w, h) => { ctx.fillStyle = '#16204a'; ctx.fillRect(x, y, w, h); cbShape(cbP.ell(x + w * 0.7, y + h * 0.35, 46, 46), '#fff4c2', { flat: true, shade: 0, line: false }); const R = RNG('kst'); ctx.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(TT * 3 + i); ctx.beginPath(); ctx.arc(x + R.r(0, w), y + R.r(0, h), 2.5, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }, { sky: '#16204a', sky2: '#2b3470' });
  cbShape(cbP.rr(800, 300, 230, 830, 20), '#9aa3c4', { bb: [300, 1130], shade: 10 });
  cbLine([[540, -100], [540, 160]], { w: 5 }); cbShape(cbP.poly([[440, 240], [640, 240], [580, 160], [500, 160]]), '#ffb84d', { bb: [160, 240], shade: 6 });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 700, 760, '#ffcf7a', 0.55 + 0.04 * Math.sin(TT * 9)); ctx.restore();
}
function setParty(o = {}) {   // the living room dressed for a party
  setHome(); cbBunting(-20, 220, W + 40, 'party');
  for (let i = 0; i < 4; i++) cbBalloon(80 + i * 300 + Math.sin(TT * 2 + i) * 14, 420 + (i % 2) * 70, [CB.coral, CB.mint, CB.pink, '#5bc0ff'][i], 0.75);
}
function setYard() { setOutside(); cbFence(FLOOR - 120); cbBunting(-20, 300, W + 40, 'party'); }
function setHistory(lines = ['HISTÓRIA', 'DO BRASIL'], o = {}) { setSchool(lines, { size: 92, wall: '#f3dfc0', ...o }); cbShape(cbP.rr(40, 330, 90, 120, 6), '#1f9a4a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[50, 390], [85, 345], [120, 390], [85, 435]]), '#ffd21f', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(85, 390, 20, 20), '#2b4ea2', { flat: true, shade: 0, lw: 3 }); }
// the hero's face as a little sticker (comment boxes, phones)
const gabiHead = (x, y, r, o = {}) => cbHead(x, y, r, { skin: HERO_SKIN, hair: { style: 'puffs', color: HERO_HAIR, tie: '#ff7a59' }, eyes: o.eyes || 'happy', mouth: o.mouth || 'grin', key: 'gh' + r, blush: 0.4 });

// ---------------------------------------------------------------- the hook: three scenes in the first line
function hookTitle() {
  const t = TT, tc = (w) => { const x = WORDS.find((q) => nrm(q.w).startsWith(nrm(w))); return x ? x.t0 : 0; };
  cbDefer(() => {
    bigText('POR QUE É CHATO', 540, 420, 88, inK(t, 0.0, 0.25), { color: '#fff', rot: -0.03 });
    bigText('NASCER EM AGOSTO?', 540 + shake(t, tc('agosto'), 10), 545, 98, inK(t, tc('nascer') - 0.05, 0.25), { color: CB.yellow, rot: 0.02 });
  });
}
// 1 "Por que é chato": a stormy night, the wall calendar flips its pages to AGOSTO, lightning, a black cat walks by
scene('hookA', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setDark('#2a2140', '#46345f');
  const R = RNG('hkst'); ctx.fillStyle = '#fff'; for (let i = 0; i < 30; i++) { ctx.globalAlpha = 0.4 + 0.4 * Math.sin(TT * 4 + i); ctx.beginPath(); ctx.arc(R.r(0, W), R.r(0, 900), 3, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  const flips = Math.min(4, Math.floor(lt / 0.16)), months = ['MARÇO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO'];
  cbAgosto(540, 980, 1.05, { month: flips < 4 ? months[flips] : 'AGOSTO', head: flips < 4 ? '#7b8ba3' : '#e8742b', rot: wig(lt, 5, 0.03) });
  if (flips < 4) { const u = mod(lt, 0.16) / 0.16; ctx.save(); ctx.translate(540, 980 - 270 * 1.05); ctx.scale(1, Math.cos(u * Math.PI / 2)); cbShape(cbP.rr(-240, 0, 480, 540, 26), '#fffaf0', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  focusAt(540, 980, 230, 'cal');
  cbBlackCat(lerp(-200, 1250, clamp(lt / 1.4)), FEET + 230, 0.9, lt);
  if (flips >= 4) flashOver(lt, 0.64, 0.25, 0.85);
  hookTitle();
});
// 2 "nascer": the newborn in a crib, crying, a rain cloud over her
scene('hookB', { z1: 1.0, ty: 1020 }, (p, lt) => {
  setHospital({ monitor: true }); ctx.save(); ctx.fillStyle = 'rgba(40,40,70,0.25)'; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore();
  cbCrib(540, FEET + 180, 1.6, false);
  ctx.save(); ctx.translate(540 + shake(lt, 0, 6, 1), 1120); ctx.scale(2.2, 2.2); cbBaby(0, Math.sin(lt * 20) * 2, 1, { blanket: '#ff9f43', skin: HERO_SKIN, eyes: 'closed', mouth: 'shout', bow: '#ff7a59', focus: 'baby' }); ctx.restore();
  cbRainCloud(540, 700 + Math.sin(lt * 3) * 8, 1.0, 1, lt);
  for (let i = 0; i < 2; i++) { const u = mod(lt * 2 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.ellipse(540 + (i ? 120 : -120) + (i ? 1 : -1) * u * 80, 1000 + u * 120, 10, 16, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  hookTitle();
});
// 3 "agosto": the DESGOSTO stamp slams onto the August page; wind and leaves
scene('hookC', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setDark('#e8742b', '#c9582b');
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + lt * 0.8; ctx.fillStyle = i % 2 ? '#ffd23f' : '#ff9f43'; ctx.beginPath(); ctx.moveTo(540, 980); ctx.arc(540, 980, 1600, a, a + TAU / 28); ctx.fill(); } ctx.restore();
  cbAgosto(540 + shake(lt, 0.15, 14, 6), 980, 1.05, { stamp: clamp((lt - 0.12) / 0.22), rot: -0.04 });
  focusAt(540, 980, 230, 'cal');
  cbLeaves(lt, 12, 0.8, 'hk');
  hookTitle();
});

// ---------------------------------------------------------------- birth: a Sunday in August, grandma and the calendar
scene('born', { z1: 1.0, z2: 1.3, closeKey: 'mom' }, (p, lt) => {
  setHospital({ monitor: true });
  cbAgosto(860, 560, 0.55, { day: 10, circle: clamp((lt - 0.6) / 0.5), rot: 0.05 });
  const top = cbBed(150, FEET + 60, 780, { sheet: '#ffffff' });
  const m = personAt(520, FEET + 20, 1.0, MOM({ eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], top: { type: 'gown', color: '#bfe8cf' }, lean: wig(lt, 2, 0.03), focus: 'mom',
    hold: (x, shY) => cbBaby(0, shY + 90 + Math.sin(lt * 3) * 4, 0.9, { blanket: '#ff9f43', skin: HERO_SKIN, eyes: 'closed', mouth: 'smile', bow: '#ff7a59' }) }));
  cbHearts(520, m.top, lt, 5); sparkRing(520, m.head[1] + 160, 260, 8, 16);
  label('DOMINGO', 860, 330, 46, inK(lt, cue(p, 'domingo') - 0.1, 0.25), '#ff7a59', '#fff', 0.06);
});
scene('vovoCal', { z1: 1.0, z2: 1.35, ty: 900 }, (p, lt) => {
  setHospital({ monitor: false });
  const sus = cue(p, 'suspira');
  cbAgosto(390, 820, 0.8, { day: 10, circle: 1, rot: -0.06 + wig(lt, 2, 0.02) });
  const v = personAt(760, FEET + 90, 1.05, VOVO_B({ eyes: lt > sus ? 'closed' : 'open', mouth: lt > sus ? 'o' : 'flat', brows: lt > sus ? 0.6 : -0.3, arms: lt > sus ? ['cheek', 'down'] : ['point', 'hip'], look: lt > sus ? 0 : -1.2, lean: -0.05 + wig(lt, 2, 0.02) }));
  sigh(v.head[0] - 40, v.head[1] + 40, lt, sus);
  if (lt > sus) { const u = clamp((lt - sus) / 0.6); ctx.save(); ctx.globalAlpha = 1 - u; cbText('ai, ai…', v.head[0] + 40, v.top - 20 - u * 60, 54, { color: '#fff', stroke: 10 }); ctx.restore(); }
});
scene('vovoSays', { z1: 1.1, z2: 1.45, ty: 920 }, (p, lt) => {
  setHospital({ monitor: false });
  const mes = cue(p, 'mês');
  const v = personAt(540, FEET + 90, 1.1, VOVO_B({ eyes: 'open', mouth: lt > mes ? 'frown' : 'o', brows: 0.7, arms: ['cheek', 'cheek'], lean: wig(lt, 3, 0.03) }));
  say('LOGO EM AGOSTO…', lt, 0.0, { size: 62, y: 450 });
  if (lt > mes - 0.1) { ctx.save(); ctx.globalAlpha = 0.25 * fadeK(lt, mes, 0.3); ctx.fillStyle = '#4a4f8f'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); cbRainCloud(v.head[0], v.top - 120 + Math.sin(lt * 3) * 6, 0.7 * inK(lt, mes - 0.1, 0.3), 1, lt); }
  cbDefer(() => { const k = inK(lt, mes - 0.1, 0.25); if (k <= 0) return; ctx.save(); ctx.translate(540 + shake(lt, mes, 8, 5), 610); ctx.scale(k, k); ctx.rotate(0.05); ctx.lineWidth = 12; ctx.strokeStyle = CB.red; ctx.fillStyle = 'rgba(255,250,240,0.95)'; ctx.beginPath(); ctx.roundRect(-330, -70, 660, 140, 22); ctx.fill(); ctx.stroke(); cbText('MÊS DO DESGOSTO', 0, 28, 74, { color: CB.red }); ctx.restore(); });
});

// ---------------------------------------------------------------- age cards (as in the series)
scene('ageCard', { z1: 1.0, ty: 1040 }, (p, lt) => {
  ({ 5: () => setParty(), 7: () => setHome(), 10: () => setYard(), 13: () => setHistory(), 17: () => setStreet(), 18: () => setNightKitchen(), 26: () => setGarden(), 30: () => setHospital({ monitor: true }) }[p.age] || setHome)();
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.3);
    ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-0.04 + wig(lt, 5, 0.02));
    ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12;
    const w = Math.max(560, cbTextW(p.title, 150) + 120);
    ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-w / 2, -130, w, 260, 36); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
    cbText(p.title, 0, 56, 150, { color: p.c1 || CB.coral });
    ctx.restore();
  });
  const y = FEET + 140 + 420 * (1 - EZ.back(clamp((lt - 0.05) / 0.35)));
  const b = personAt(540, y + bounceY(lt, 0.4, 40), p.age >= 26 ? 0.95 : 1.05, BIA(p.age, { eyes: p.age === 18 ? 'open' : 'happy', mouth: 'grin', arms: ['wave', 'up'], lean: wig(lt, 7, 0.06) }));
  if (p.age === 5 || p.age === 10) cbPartyHat(b.head[0], b.top + b.r * 0.35, 0.8, -0.15, p.age === 5 ? '#5bc0ff' : '#ff5f8f');
  cbConfetti('age' + p.age, 30);
});

// ---------------------------------------------------------------- 5: the birthday on Father's Day
scene('paisDay', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setParty();
  const dia = cue(p, 'Dia'), slap = clamp((lt - dia + 0.05) / 0.2);
  cbAgosto(540 + shake(lt, dia + 0.1, 10, 6), 900, 1.0, { day: 10, circle: clamp((lt - 0.2) / 0.5), rot: -0.03,
    icon: slap > 0 ? (x, y) => { ctx.save(); ctx.translate(x + 30, y - 10); ctx.scale(1 + 1.5 * (1 - EZ.o3(slap)), 1 + 1.5 * (1 - EZ.o3(slap))); ctx.rotate(0.4); cbTie(0, -60, 0.9, '#2b6fd6'); ctx.restore(); } : null });
  focusAt(540, 900, 230, 'cal');
  const b = personAt(250, FEET - 20, 0.55, BIA(5, { eyes: lt > dia ? 'wide' : 'happy', mouth: lt > dia ? 'o' : 'grin', arms: lt > dia ? ['cheek', 'cheek'] : ['up', 'up'], focus: null }));
  cbPartyHat(b.head[0], b.top + b.r * 0.35, 0.55, -0.2, '#5bc0ff');
  label('2º DOMINGO: DIA DOS PAIS', 540, 400, 46, inK(lt, dia - 0.1, 0.25), '#2b6fd6', '#fff', 0.04);
});
scene('cakePais', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt) => {
  setParty();
  const fel = cue(p, 'Feliz');
  const pa = personAt(330, FEET - 40, 0.9, PAI_G({ eyes: 'happy', mouth: 'grin', arms: ['high', 'wave'], lean: wig(lt, 6, 0.06), focus: null }));
  cbTie(pa.head[0], pa.chest - 30, 0.9, '#e0403a');
  const vo = personAt(760, FEET - 40, 0.9, VOVO_P({ eyes: 'happy', mouth: 'grin', arms: ['wave', 'high'], lean: -wig(lt, 6, 0.06) }));
  cbTie(vo.head[0], vo.chest - 30, 0.9, '#2b6fd6');
  cbTable(FEET + 20, 60, 1020, '#d79b5f', '#ffffff');
  cbCake(540, FEET + 20, 0.95, { lines: [['FELIZ DIA', 64, '#2b6fd6'], ['DOS PAIS!', 64, '#2b6fd6']], candles: 1, c1: '#bfe3ff', c2: '#ffffff' });
  focusAt(540, FEET - 200, 210, 'cake');
  if (lt > fel) { cbConfetti('pais', 40); bigTextS('FELIZ DIA DOS PAIS!', 540, 470, 82, inK(lt, fel - 0.05, 0.25), { color: '#5bc0ff', rot: -0.03 }); }
});
scene('tinyName', { z1: 1.05, z2: 1.4, ty: 900 }, (p, lt) => {
  setParty();
  const peq = cue(p, 'Pequenininho');
  cbTable(FEET + 80, 60, 1020, '#d79b5f', '#ffffff');
  cbCake(700, FEET + 80, 0.85, { lines: [['FELIZ DIA', 58, '#2b6fd6'], ['DOS PAIS!', 58, '#2b6fd6']], candles: 1, c1: '#bfe3ff', c2: '#ffffff' });
  // the tiny line under the big one
  ctx.save(); ctx.translate(700, FEET + 80 - 0.85 * 64); ctx.scale(0.85, 0.85); cbText('e parabéns, Gabi', 0, 0, 16, { color: '#ff5f8f', weight: 800 }); ctx.restore();
  const b = personAt(300, FEET + 40, 0.95, BIA(5, { eyes: lt > peq ? 'teary' : 'open', mouth: lt > peq ? 'frown' : 'flat', arms: ['down', 'point'], lean: wig(lt, 2, 0.03) }));
  cbPartyHat(b.head[0], b.top + b.r * 0.35, 0.7, -0.4, '#5bc0ff');
  if (lt > peq - 0.15) cbDefer(() => {   // a magnifying glass over the tiny name (screen space)
    const k = inK(lt, peq - 0.15, 0.3);
    ctx.save(); ctx.translate(760, 760); ctx.scale(k, k); ctx.rotate(-0.1);
    cbLine([[90, 90], [190, 190]], { w: 26, c: '#8a6143' });
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, 0, TAU); ctx.clip(); ctx.fillStyle = '#ffffff'; ctx.fillRect(-140, -140, 280, 280); cbText('e parabéns,', 0, -10, 46, { color: '#ff5f8f', weight: 800 }); cbText('Gabi', 0, 50, 52, { color: '#ff5f8f', weight: 900 }); ctx.restore();
    ctx.lineWidth = 16; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, 0, 130, 0, TAU); ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, 118, 3.6, 4.4); ctx.stroke();
    ctx.restore();
  });
});

// ---------------------------------------------------------------- 7: the dog and grandma's rule
scene('wantDog', { z1: 1.0, z2: 1.35, ty: 920 }, (p, lt) => {
  setHome();
  const b = personAt(480, FEET + 100 + bounceY(lt, 0.1, 30), 1.0, BIA(7, { eyes: 'happy', mouth: 'grin', arms: ['hug', 'hug'], lean: wig(lt, 5, 0.06) }));
  cbPuppy(660, FEET + 120 + Math.abs(Math.sin(lt * 7)) * -20, 0.75, lt, { flip: true });
  cbPartyHat(690, FEET - 140 + Math.abs(Math.sin(lt * 7)) * -20, 0.5, -0.3, CB.yellow);
  cbHearts(b.head[0] + 80, b.top, lt, 5);
  cbThought(800, 520, 170, () => { cbBunting(640, 470, 320, 'party'); cbPuppy(800, 640, 0.45, lt, {}); cbPartyHat(820, 515, 0.35, 0.2, CB.yellow); });
});
scene('vovoForbid', { z1: 1.05, z2: 1.4, ty: 920 }, (p, lt) => {
  setHome();
  const pr = cue(p, 'proíbe'), ag = cue(p, 'Agosto');
  const v = personAt(560, FEET + 80 + (lt > pr ? bounceY(lt, pr, 24) : 0), 1.08, VOVO_B({ eyes: 'wide', mouth: lt > pr ? 'shout' : 'o', brows: -0.9, arms: lt > pr ? ['hip', 'point'] : ['hip', 'hip'], lean: wig(lt, 4, 0.03) }));
  if (lt > pr) cbExcl(v.head[0] + 180, v.top - 20, 0.8, lt, pr);
  // the puppy hides behind her legs, shaking
  cbPuppy(250 + shake(lt, pr, 6, 0.5), FEET + 40, 0.6, lt, { tilt: 0.3, tongue: false });
  if (lt > ag - 0.1) say2('AGOSTO É MÊS DO', 'CACHORRO LOUCO!', lt, ag, { size: 58 });
});
scene('dogBathroom', { z1: 1.05, z2: 1.4, ty: 960 }, (p, lt) => {
  setBathroom();
  const tr = cue(p, 'trancado');
  ctx.save(); ctx.fillStyle = 'rgba(30,40,70,0.18)'; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore();
  cbPuppy(560, FEET + 120, 1.0, lt * 0.3, { tilt: -0.25, tongue: false });
  cbPartyHat(640, FEET - 120, 0.55, 0.35, CB.yellow);
  focusAt(640, FEET - 50, 120, 'pup');
  cbNotes(150, 520, lt, 5, CB.coral);   // the party, muffled, through the wall
  for (let i = 0; i < 2; i++) { const u = mod(lt * 1.4 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.beginPath(); ctx.ellipse(600 + i * 70, FEET - 50 + u * 60, 8, 13, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  cbDefer(() => { const k = inK(lt, tr - 0.1, 0.25); if (k <= 0) return; ctx.save(); ctx.translate(820, 560); ctx.scale(k, k); ctx.rotate(Math.sin(lt * 10) * 0.05);
    cbShape(cbP.rr(-70, -10, 140, 120, 18), '#ffd23f', { bb: [-10, 110], shade: 8 }); ctx.lineWidth = 20; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, -10, 46, Math.PI, 0); ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = '#b9c0c9'; ctx.stroke(); cbShape(cbP.ell(0, 46, 14, 18), CB.line, { flat: true, shade: 0, line: false }); ctx.restore(); });
});

// ---------------------------------------------------------------- 10: the party in the windy yard
scene('yardParty', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt) => {
  setYard();
  for (let i = 0; i < 2; i++) personAt(i ? 900 : 180, FEET - 10, 0.72, KID(i + 1, { age: 'kid', eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], key: 'yp' + i, lean: wig(lt + i, 6, 0.06) }));
  const b = personAt(540, FEET + 120 + bounceY(lt, 0.1, 40), 1.0, BIA(10, { eyes: 'happy', mouth: 'grin', arms: ['high', 'high'], lean: wig(lt, 6, 0.05) }));
  cbPartyHat(b.head[0], b.top + b.r * 0.35, 0.75, -0.15, '#ff5f8f');
  cbConfetti('yard', 40);
});
scene('windy', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt) => {
  const ven = cue(p, 'ventania');
  setOutside(); cbFence(FLOOR - 120);
  // the bunting whips sideways; kites in the sky; leaves and swirls blow across
  for (let i = 0; i < 3; i++) cbKite(200 + i * 340 + Math.sin(lt * 2 + i) * 40, 330 + (i % 2) * 120 + Math.sin(lt * 3 + i) * 30, 0.6, [CB.yellow, '#5bc0ff', '#ff5f8f'][i], Math.sin(lt * 3 + i) * 0.4, lt);
  const b = personAt(540, FEET + 120, 1.0, BIA(10, { eyes: lt > ven ? 'wide' : 'open', mouth: 'o', arms: ['cheek', 'hip'], lean: 0.12 + Math.sin(lt * 9) * 0.04 }));
  cbPartyHat(b.head[0] + 10, b.top + b.r * 0.35, 0.75, 0.35 + Math.sin(lt * 14) * 0.15, '#ff5f8f');
  cbWindLines(lt, 1, 'w1'); cbLeaves(lt, 18, 1, 'w1');
  bigTextS('VENTANIA!', 540 + shake(lt, ven, 12, 4), 480, 120, inK(lt, ven - 0.1, 0.25), { color: '#bfe3ff', rot: -0.06 });
});
scene('windCandles', { z1: 1.0, z2: 1.35, ty: 900 }, (p, lt) => {
  setYard();
  const ap = cue(p, 'apaga'), ped = cue(p, 'pedido'), out = (i) => 1 - clamp((lt - ap + 0.15 - i * 0.05) / 0.15);
  const b = personAt(540, FEET - 30, 1.0, BIA(10, { eyes: lt > ped - 0.1 ? 'wide' : 'closed', mouth: lt > ped - 0.1 ? 'o' : 'flat', arms: lt > ped - 0.1 ? ['cheek', 'cheek'] : ['front', 'front'], sq: lt < ped - 0.1 ? 0.03 * Math.sin(lt * 5) : 0 }));
  if (lt < ped - 0.1) for (const sx of [-1, 1]) cbShape(cbP.ell(b.head[0] + sx * b.r * 0.42, b.head[1] + b.r * 0.42, b.r * 0.26, b.r * 0.2), '#f39a8a', { flat: true, shade: 0, line: false });   // puffed cheeks
  cbPartyHat(b.head[0], b.top + b.r * 0.35, 0.75, -0.15, '#ff5f8f');
  cbTable(FEET + 90, 60, 1020, '#d79b5f', '#ff9fb5');
  cbCake(540, FEET + 90, 0.8, { lines: [['10', 120, '#ff5f8f']], candles: 5, lit: out, lean: lt > ap - 0.4 ? -0.8 : 0 });
  if (lt > ap - 0.35 && lt < ap + 0.5) cbWindLines(lt * 1.3, 1, 'w2');
  if (lt > ap - 0.3) cbLeaves(lt, 10, 0.9, 'w2');
});
scene('hatFly', { z1: 1.0, z2: 1.3, ty: 940 }, (p, lt) => {
  setYard();
  const u = clamp((lt - 0.15) / 1.6);
  const b = personAt(540 + EZ.io(clamp((lt - 0.4) / 1.6)) * 120, FEET + 120 + walkY(lt, 3.5, 20), 1.0, BIA(10, { eyes: 'wide', mouth: 'shout', arms: ['high', 'down'], lean: 0.1 }));
  const hx = b.head[0] + u * 700, hy = b.top - u * 700 + Math.sin(u * 9) * 60;
  cbPartyHat(lt < 0.15 ? b.head[0] : hx, lt < 0.15 ? b.top + b.r * 0.35 : hy, 0.75, lt < 0.15 ? -0.15 : lt * 9, '#ff5f8f');
  cbWindLines(lt, 0.9, 'w3'); cbLeaves(lt, 14, 0.9, 'w3');
  cbDefer(() => { const k = inK(lt, cue(p, 'chapeuzinho') - 0.1, 0.25); if (k > 0) bigText('TCHAU, CHAPÉU!', 540, 470, 86, k, { color: '#fff', rot: 0.04 }); });
});

// ---------------------------------------------------------------- 13: history class
scene('historyClass', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt) => {
  setHistory(['HISTÓRIA', 'DO BRASIL'], { chars: Math.floor(lt * 22) });
  setDesks(FEET - 20);
  personAt(540, FEET + 120, 0.95, BIA(13, { eyes: 'open', mouth: 'flat', arms: ['chin', 'front'], lean: wig(lt, 1.5, 0.03) }));
  for (let i = 0; i < 3; i++) { const u = mod(lt * 0.6 + i / 3, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbText('z', 700 + i * 30 + u * 60, 900 - u * 160, 50 + i * 10, { color: '#fff', stroke: 8 }); ctx.restore(); }
});
scene('agostoFama', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt) => {
  const az = cue(p, 'azarado');
  setHistory(lt > az - 0.1 ? ['AGOSTO', '= AZAR?'] : ['AGOSTO'], { chars: lt > az - 0.1 ? 6 + Math.floor((lt - az + 0.1) * 20) : Math.floor(lt * 16) });
  const t = personAt(540, FEET + 60, 1.0, PROF({ eyes: 'wide', mouth: lt > az ? 'o' : 'smile', brows: 0.5, arms: ['point', 'cheek'], lean: wig(lt, 3, 0.04), focus: 'prof' }));
  cbBlackCat(lerp(1250, -250, clamp((lt - 0.2) / 2.4)), FEET + 260, 0.8, lt, true);
  if (lt > az) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#2a2140'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); flashOver(lt, az, 0.2, 0.6); }
});
// the three dates: a portrait, the date on a calendar page, a fact card
function historyCard(p, lt, who, name, line, date, day) {
  setHistory(['', ''], {});
  ctx.save(); ctx.fillStyle = 'rgba(40,25,20,0.35)'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
  cbSpot(540, 1000, 1);
  const k = inK(lt, 0.0, 0.35);
  ctx.save(); ctx.translate(540, 1010); ctx.scale(k, k); ctx.translate(-540, -1010);
  cbPortrait(540, 1010, 1.05, who, { rot: wig(lt, 2, 0.03) - 0.02 });
  ctx.restore();
  focusAt(540, 980, 220, 'portrait');
  const kd = inK(lt, 0.35, 0.3);
  if (kd > 0) { ctx.save(); ctx.translate(820, 800); ctx.scale(kd * 0.5, kd * 0.5); ctx.rotate(0.12); cbCalendar(0, 0, 1, day, { month: 'AGOSTO', head: '#e8742b', circle: clamp((lt - 0.6) / 0.4) }); ctx.restore(); }
  cbCard([{ text: name, size: 70, color: CB.line }, { text: line, size: 46, color: CB.red }, { text: date, size: 40, color: '#8a7f75', weight: 800 }], 540, 520, { t: p.base + 0.1 });
}
scene('getulio', { z1: 1.0, ty: 1020 }, (p, lt) => historyCard(p, lt, 'getulio', 'GETÚLIO VARGAS', 'MORREU EM 24 DE AGOSTO', '1954', 24));
scene('janio', { z1: 1.0, ty: 1020 }, (p, lt) => { historyCard(p, lt, 'janio', 'JÂNIO QUADROS', 'RENUNCIOU EM 25 DE AGOSTO', '1961', 25); cbBroom(250, 1180, 0.7 * inK(lt, 0.4, 0.3), -0.3 + Math.sin(lt * 8) * 0.25); });
scene('jk', { z1: 1.0, ty: 1020 }, (p, lt) => historyCard(p, lt, 'jk', 'JUSCELINO KUBITSCHEK', 'MORREU EM 22 DE AGOSTO', '1976', 22));
scene('classTurns', { z1: 1.0, z2: 1.2, ty: 900 }, (p, lt) => {
  setHistory(['AGOSTO', '= AZAR?'], {});
  [[FLOOR + 40, 0.55, 5, 0.0], [FLOOR + 200, 0.68, 4, 0.12], [FLOOR + 400, 0.82, 3, 0.24]].forEach(([y, s, n, d], r) => {
    const turned = lt > 0.15 + d;
    for (let i = 0; i < n; i++) { const x = 540 + (i - (n - 1) / 2) * 1000 / n;
      personAt(x, y + (turned ? bounceY(lt, 0.15 + d, 16) : 0), s, KID(i + r * 2, { age: 'kid', eyes: turned ? 'wide' : 'closed', mouth: turned ? 'o' : 'flat', brows: turned ? 0.6 : 0, look: turned ? 0 : (i % 2 ? 1.2 : -1.2), arms: ['down', 'down'], key: 'ct' + r + i, focus: r === 2 && i === 1 ? 'kid' : null })); }
    cbShape(cbP.rr(-60, y - 10, W + 120, 30, 10), '#d79b5f', { bb: [y - 10, y + 20], shade: 4 });
  });
  if (lt > 0.15 && lt < 0.7) for (let i = 0; i < 6; i++) cbLine([[100 + i * 180, 700], [140 + i * 180, 620]], { w: 8, c: 'rgba(255,255,255,0.85)' });
  cbDefer(() => { const k = inK(lt, 0.5, 0.25); if (k > 0) { ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); cbShape(cbP.rr(-300, -54, 600, 108, 54), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbText('TODO MUNDO OLHA…', 0, 22, 56, { color: CB.line }); ctx.restore(); } });
});
scene('squadAgo', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setLockers({ c: '#ff9f43' });
  const xs = [200, 380, 700, 880];
  xs.forEach((x, i) => personAt(x, FEET + 60 + bounceY(lt, 0.05 + i * 0.06, 24), 0.75, KID(i, { age: 'teen', eyes: 'happy', mouth: 'grin', arms: i % 2 ? ['up', 'down'] : ['down', 'up'], key: 'sq' + i, focus: null })));
  const b = personAt(540, FEET + 120, 0.82, BIA(13, { eyes: 'open', mouth: 'smile', arms: ['down', 'down'], lean: wig(lt, 2, 0.03) }));
  cbRainCloud(b.head[0], b.top - 20 + Math.sin(lt * 3) * 6, 0.4, 1, lt);
  labelW('A DE AGOSTO', 540, b.top - 150, 44, inK(lt, 0.3, 0.25), '#ff9f43', '#fff', 0.04);
  if (mod(lt, 1.2) < 0.08) flashOver(0, 0, 1, 0.5);
});
scene('comment', { z1: 1.0, z2: 1.25, ty: 1060 }, (p, lt) => {
  setBedroom();
  personAt(540, FEET + 120 + bounceY(lt, 0.0, 20), 0.95, BIA(13, { eyes: 'happy', mouth: 'smile', arms: ['down', 'wave'] }));
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.3); ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); ctx.rotate(-0.02);
    ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-430, -150, 860, 300, 34); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke();
    cbText('COMENTA O NOME DELA', 0, -70, 56, { color: CB.line });
    cbShape(cbP.rr(-380, -20, 760, 110, 55), '#f1f3f6', { flat: true, shade: 0, lw: 4 });
    const name = '@a_de_agosto', n = Math.floor(clamp((lt - 0.3) / 0.9) * name.length);
    cbText(name.slice(0, n) + (mod(lt, 0.5) < 0.25 ? '|' : ''), -340, 55, 52, { color: '#fe2c55', align: 'left' });
    ctx.restore();
    const kk = inK(lt, 0.8, 0.3); if (kk > 0) { ctx.save(); ctx.translate(890, 760 + Math.sin(lt * 6) * 10); ctx.scale(kk, kk); cbHeart(0, 0, 60, '#fe2c55'); cbText(String(Math.floor(clamp((lt - 0.8) / 1.0) * 888)), 0, 120, 52, { color: '#fff', stroke: 10 }); ctx.restore(); }
  });
});

// ---------------------------------------------------------------- 17: the breakup, in August
function setPark() { setOutside(); cbFence(FLOOR - 120); cbShape(cbP.rr(200, FEET - 120, 680, 40, 12), '#a2714b', { bb: [FEET - 120, FEET - 80], shade: 6 }); cbShape(cbP.rr(200, FEET - 250, 680, 30, 12), '#a2714b', { bb: [FEET - 250, FEET - 220], shade: 6 }); for (const lx of [240, 820]) cbShape(cbP.rr(lx, FEET - 80, 20, 120, 6), '#6b4a30', { flat: true, shade: 0, lw: 4 }); }
scene('breakup', { z1: 1.0, z2: 1.3, ty: 940 }, (p, lt) => {
  setPark();
  const ac = cue(p, 'acaba'), gone = clamp((lt - 0.3) / 1.4);
  personAt(lerp(700, 1300, EZ.i2(gone)), FEET + 80 + walkY(lt, 3, 16), 0.95, NAMORADO({ eyes: 'closed', mouth: 'flat', arms: ['down', 'wave'], look: 1, focus: null }));
  const b = personAt(400, FEET + 80, 0.95, BIA(17, { eyes: lt > ac ? 'teary' : 'open', mouth: lt > ac ? 'frown' : 'o', arms: lt > ac ? ['cheek', 'down'] : ['reach', 'down'] }));
  cbBrokenHeart(b.head[0] + 10, b.top - 150, 0.9 * inK(lt, 0.1, 0.3), clamp((lt - ac + 0.1) / 0.6));
});
scene('emAgosto', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setDark('#46345f', '#2a2140');
  cbRain(0.8);
  cbAgosto(540 + shake(lt, 0.3, 12, 6), 950, 1.0, { stamp: clamp((lt - 0.25) / 0.22), stampText: 'DE NOVO?', rot: 0.03 });
  focusAt(540, 950, 230, 'cal');
});
scene('vovoAvisei', { z1: 1.1, z2: 1.45, ty: 920 }, (p, lt) => {
  setHome();
  const av = cue(p, 'Eu');
  const v = personAt(540, FEET + 90, 1.1, VOVO_B({ eyes: 'happy', mouth: lt > av ? 'grin' : 'smile', brows: 0.5, arms: ['hug', 'hug'], lean: -0.06 + wig(lt, 2, 0.02) }));
  if (lt > av) { sparkRing(v.head[0], v.head[1], v.r * 1.6, 6, 18); say('EU AVISEI.', lt, av, { size: 70 }); }
});

// ---------------------------------------------------------------- 18: midnight, grandma waited up, the corn cake
scene('midnight', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt) => {
  setNightKitchen();
  const m = 58 + clamp(lt / 0.5) * 2;
  cbClock(540, 900, 1.6, 11, m >= 60 ? 60 : m, {});
  focusAt(540, 900, 240, 'clock');
  if (lt > 0.5) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; const r = 300 + 40 * Math.sin(lt * 10); cbLine([[540 + Math.cos(a) * r, 900 + Math.sin(a) * r], [540 + Math.cos(a) * (r + 60), 900 + Math.sin(a) * (r + 60)]], { w: 8, c: '#fff4c2' }); }
  bigTextS('MEIA-NOITE', 540, 480, 110, inK(lt, 0.0, 0.25), { color: '#fff4c2', rot: -0.03 });
});
scene('vovoWaited', { z1: 1.0, z2: 1.35, ty: 920 }, (p, lt) => {
  setNightKitchen();
  cbTable(FEET - 60, 120, 960, '#8a6143', '#ffd8a8');
  const v = personAt(560, FEET - 40, 1.0, VOVO_B({ eyes: lt > 0.6 ? 'happy' : 'closed', mouth: lt > 0.6 ? 'grin' : 'flat', arms: ['front', 'front'], top: { type: 'dress', color: '#7b5cff' }, lean: lt > 0.6 ? 0 : 0.06 + Math.sin(lt * 4) * 0.04 }));
  if (lt < 0.6) for (let i = 0; i < 3; i++) { const u = mod(lt * 0.8 + i / 3, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbText('z', v.head[0] + 120 + u * 60, v.top - u * 150, 44 + i * 8, { color: '#fff', stroke: 8 }); ctx.restore(); }
  else cbExcl(v.head[0] + 170, v.top, 0.6, lt, 0.6);
  personAt(1000, FEET + 150, 0.85, BIA(18, { eyes: 'wide', mouth: 'o', arms: ['cheek', 'down'], focus: null }));
});
scene('fubaCake', { z1: 1.0, z2: 1.35, ty: 980 }, (p, lt) => {
  setNightKitchen();
  ctx.save(); ctx.fillStyle = 'rgba(10,10,30,0.35)'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
  cbTable(FEET + 40, 60, 1020, '#8a6143', '#ffd8a8');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(440, FEET - 260, 520, '#ffb84d', 0.7 + 0.08 * Math.sin(lt * 14)); ctx.restore();
  cbFuba(540, FEET + 40, 1.25, { lit: 1 });
  focusAt(540, FEET - 150, 200, 'cake');
  label('BOLO DE FUBÁ', 540, 450, 54, inK(lt, 0.05, 0.25), '#e8a93c', CB.line, -0.03);
  const um = cue(p, 'Uma'); if (lt > um - 0.1) labelW('1 VELA', 840, 1080, 46, inK(lt, um - 0.1, 0.25), '#ffffff', '#ff5f8f', 0.08);
});
scene('vovoTease', { z1: 1.05, z2: 1.4, ty: 920 }, (p, lt) => {
  setNightKitchen();
  const v = personAt(560, FEET + 90, 1.05, VOVO_B({ eyes: 'happy', mouth: 'grin', brows: 0.3, arms: ['front', 'front'], top: { type: 'dress', color: '#7b5cff' }, lean: wig(lt, 3, 0.04),
    hold: (x, shY) => cbFuba(0, shY + 150, 0.45, { lit: 1 }) }));
  personAt(130, FEET + 160, 0.8, BIA(18, { eyes: 'happy', mouth: 'smile', arms: ['down', 'down'], focus: null }));
  say('LOGO EM AGOSTO, NÉ?', lt, 0.0, { size: 58 });
  sparkRing(v.head[0], v.head[1], v.r * 1.5, 5, 16);
});
scene('bestDesgosto', { z1: 1.0, z2: 1.3, ty: 940 }, (p, lt) => {
  setNightKitchen();
  const hug = EZ.o3(clamp(lt / 0.5));
  personAt(lerp(380, 450, hug), FEET + 90, 1.0, BIA(18, { eyes: 'teary', mouth: 'smile', arms: ['hug', 'hug'], lean: 0.1 * hug, focus: 'bia' }));
  const v = personAt(lerp(720, 640, hug), FEET + 90, 1.0, VOVO_B({ eyes: 'happy', mouth: 'smile', arms: ['hug', 'hug'], top: { type: 'dress', color: '#7b5cff' }, lean: -0.1 * hug }));
  cbHearts(540, v.top - 40, lt, 7);
  say2('FOI O MELHOR DESGOSTO', 'DA MINHA VIDA.', lt, 0.0, { size: 54 });
});
scene('loveAugust', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt) => {
  setDark('#ffb07a', '#ff7a59');
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + lt * 0.5; ctx.fillStyle = i % 2 ? '#ffd23f' : '#fff4c2'; ctx.beginPath(); ctx.moveTo(540, 1000); ctx.arc(540, 1000, 1600, a, a + TAU / 32); ctx.fill(); } ctx.restore();
  cbAgosto(780, 760, 0.6, { stamp: clamp((lt - cue(p, 'ama') + 0.1) / 0.25), stampText: '♥ AMO ♥', stampColor: '#ff3d6e', rot: 0.08 });
  const b = personAt(440, FEET + 120 + bounceY(lt, 0.1, 40), 1.05, BIA(18, { eyes: 'happy', mouth: 'grin', arms: ['high', 'high'], lean: wig(lt, 5, 0.05) }));
  sparkRing(b.head[0], b.head[1], b.r * 1.7, 9, 22); cbHearts(b.head[0], b.top, lt, 6);
});

// ---------------------------------------------------------------- 26: the August wedding
const BRIDE = (o = {}) => BIA(26, { hair: { style: 'puffs', color: HERO_HAIR, tie: '#ffffff', veil: true }, top: { type: 'dress', color: '#ffffff' }, ...o });
scene('goodNews', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setDark('#3fbf6a', '#2b9a52');
  ctx.save(); ctx.globalAlpha = 0.2; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU - lt * 0.7; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(540, 1000); ctx.arc(540, 1000, 1600, a, a + TAU / 28); ctx.fill(); } ctx.restore();
  const k = inK(lt, 0.0, 0.3);
  ctx.save(); ctx.translate(540, 980); ctx.scale(k, k); ctx.rotate(-0.05 + wig(lt, 4, 0.03)); cbShape(cbP.rr(-360, -150, 720, 300, 40), CB.yellow, { bb: [-150, 150], shade: 10, lw: 8 }); cbText('NOTÍCIA', 0, -10, 120, { color: CB.line }); cbText('BOA!', 0, 110, 120, { color: '#ff5f8f' }); ctx.restore();
  focusAt(540, 980, 240, 'card');
  cbConfetti('news', 60);
});
scene('wedding26', { z1: 1.0, z2: 1.3, closeKey: 'bia' }, (p, lt) => {
  setGarden();
  const n = personAt(420, FEET + 60 + bounceY(lt, 0.1, 30), 0.95, BRIDE({ eyes: 'happy', mouth: 'grin', arms: ['high', 'down'] }));
  cbCrown(n.head, n.r);
  const g = personAt(690, FEET + 70, 0.95, NOIVO({ eyes: 'happy', mouth: 'grin', arms: ['down', 'wave'], focus: null }));
  cbShape(cbP.multi(cbP.poly([[g.head[0] - 40, g.chest - 50], [g.head[0], g.chest - 36], [g.head[0] - 40, g.chest - 22]]), cbP.poly([[g.head[0] + 40, g.chest - 50], [g.head[0], g.chest - 36], [g.head[0] + 40, g.chest - 22]])), CB.line, { flat: true, shade: 0, lw: 2 });
  label('NO SEU ANIVERSÁRIO!', 540, 460, 50, inK(lt, cue(p, 'aniversário') - 0.1, 0.25), '#ff9f43', '#fff', 0.03);
  cbConfetti('wed', 50);
});
scene('warnAll', { z1: 1.0, z2: 1.25, ty: 920 }, (p, lt) => {
  setGarden();
  for (let i = 0; i < 4; i++) { const x = 160 + i * 250, t0 = 0.05 + i * 0.1; personAt(x, FEET + 80 + bounceY(lt, t0, 20), 0.78, GUEST(i, { eyes: lt > t0 ? 'wide' : 'open', mouth: lt > t0 ? 'shout' : 'smile', arms: lt > t0 ? ['cheek', 'point'] : ['down', 'down'], lean: (i < 2 ? 0.1 : -0.1) * (lt > t0), focus: i === 1 || i === 2 ? 'guest' : null })); if (lt > t0) cbExcl(x + 70, FEET - 360, 0.5, lt, t0); }
});
scene('azar', { z1: 1.0, z2: 1.35, ty: 900, closeKey: 'vo' }, (p, lt) => {
  setGarden(); ctx.save(); ctx.fillStyle = 'rgba(40,30,60,0.2)'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
  personAt(250, FEET + 110, 0.82, GUEST(0, { eyes: 'wide', mouth: 'shout', arms: ['high', 'cheek'], focus: null }));
  personAt(830, FEET + 110, 0.82, GUEST(2, { eyes: 'wide', mouth: 'shout', arms: ['cheek', 'high'], focus: null }));
  const v = personAt(540, FEET + 70 + bounceY(lt, 0.05, 30), 1.0, VOVO_B({ eyes: 'wide', mouth: 'shout', brows: -0.9, arms: ['point', 'hip'], lean: shake(lt, 0.05, 0.05, 3) }));
  cbBlackCat(lerp(-250, 1300, clamp((lt - 0.2) / 1.6)), FEET + 280, 0.7, lt);
  say2('CASAR EM AGOSTO', 'DÁ AZAR!', lt, 0.0, { size: 64, c2: CB.red });
  flashOver(lt, 0.05, 0.2, 0.5);
});
scene('lowSeason', { z1: 1.0, z2: 1.3, ty: 940 }, (p, lt) => {
  setGarden();
  const n = personAt(420, FEET + 80, 0.92, BRIDE({ eyes: 'happy', mouth: 'smile', arms: ['hip', 'down'], lean: wig(lt, 2, 0.03) }));
  cbCrown(n.head, n.r);
  personAt(680, FEET + 90, 0.92, NOIVO({ eyes: 'happy', mouth: 'smile', arms: ['down', 'hip'], focus: null }));
  label('BAIXA TEMPORADA', 540, 470, 64, inK(lt, cue(p, 'baixa') - 0.1, 0.25), '#3fbf6a', '#ffffff', -0.04);
  for (let i = 0; i < 2; i++) cbTumbleweed(lerp(-100, 1200, mod(lt * 0.35 + i * 0.5, 1)), FEET + 40 - i * 30, 40, lt * 6);
});
scene('halfPrice', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setGarden();
  const me = cue(p, 'metade');
  const n = personAt(190, FEET + 150 + (lt > me ? bounceY(lt, me + 0.2, 40) : 0), 0.85, BRIDE({ eyes: 'happy', mouth: 'grin', arms: lt > me ? ['high', 'high'] : ['front', 'front'], focus: null }));
  cbCrown(n.head, n.r);
  personAt(890, FEET + 150 + (lt > me ? bounceY(lt, me + 0.25, 40) : 0), 0.85, NOIVO({ eyes: 'happy', mouth: 'grin', arms: lt > me ? ['high', 'high'] : ['down', 'down'], focus: null }));
  cbPriceTag(560, 820, 0.95 * inK(lt, 0.0, 0.3), 'R$ 20.000', '50% OFF', clamp((lt - me + 0.2) / 0.7));
  focusAt(540, 840, 220, 'tag');
  if (lt > me + 0.3) { cbConfetti('price', 50); for (let i = 0; i < 6; i++) { const u = mod(lt * 1.2 + i / 6, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('$', 200 + i * 140, 1250 - u * 500, 70, { color: '#3fbf6a', stroke: 10 }); ctx.restore(); } }
});

// ---------------------------------------------------------------- the share call
scene('share', { z1: 1.0, z2: 1.15, ty: 960 }, (p, lt) => {
  setBedroom();
  const manda = cue(p, 'manda'), sent = lt > manda + 0.35;
  const py = 980 + Math.sin(lt * 2) * 8;
  cbShape(cbP.ell(600, py + 380, 200, 140), HERO_SKIN, { bb: [py + 240, py + 520], shade: 8 });
  cbPhone(540, py, 3.2, { screen: () => {
    ctx.fillStyle = '#fffaf0'; ctx.fillRect(-60, -120, 120, 240);
    ctx.fillStyle = '#ffd9b0'; ctx.fillRect(-52, -110, 104, 96); ctx.save(); ctx.translate(0, -62); ctx.scale(0.28, 0.28); cbAgosto(0, 0, 1, { stamp: 1 }); ctx.restore();
    cbText('Enviar para', 0, 8, 12, { color: CB.line });
    for (let i = 0; i < 4; i++) { const x = -42 + i * 28, sel = i === 1; cbHead(x, 34, 11, { skin: [CB.skin.light, CB.skin.tan, CB.skin.dark, CB.skin.brown][i], hair: GUESTS[i].hair, eyes: 'happy', mouth: 'smile', key: 'av' + i });
      if (sel && lt > manda - 0.2) { ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fe2c55'; ctx.beginPath(); ctx.arc(x, 34, 15, 0, TAU); ctx.stroke(); ctx.restore(); } }
    cbShape(cbP.rr(-40, 70, 80, 26, 13), lt > manda ? '#fe2c55' : '#b9c0c9', { flat: true, shade: 0, lw: 2 }); cbText('ENVIAR', 0, 88, 12, { color: '#fff' });
  } });
  focusAt(540, py - 140, 170, 'phone');
  if (sent) { const u = clamp((lt - manda - 0.35) / 0.8); ctx.save(); ctx.translate(540 + u * 600, 1100 - u * 900); ctx.rotate(-0.7); cbShape(cbP.poly([[-80, 30], [90, 0], [-80, -30], [-40, 0]]), '#ffffff', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  if (lt < manda) for (let i = 0; i < 2; i++) { const u = mod(lt * 1.2 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('?', i ? 960 : 120, 1000 - u * 200, 110, { color: '#fff', stroke: 14 }); ctx.restore(); }
  label('NASCEU EM AGOSTO?', 540, 470, 52, inK(lt, 0.1, 0.25), '#ff9f43', '#fff', -0.03);
});

// ---------------------------------------------------------------- 30: her daughter, a Sunday in August, great-grandma
scene('bornDaughter', { z1: 1.0, z2: 1.3 }, (p, lt) => {
  setHospital({ monitor: true });
  cbBed(140, FEET + 60, 800, { sheet: '#ffffff' });
  const b = personAt(540, FEET + 20, 1.0, BIA(30, { eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], top: { type: 'gown', color: '#bfe8cf' }, lean: wig(lt, 2, 0.03),
    hold: (x, shY) => cbBaby(0, shY + 90 + Math.sin(lt * 3) * 4, 0.9, { blanket: '#ff9f43', skin: HERO_SKIN, eyes: 'closed', mouth: 'smile', bow: '#ff7a59' }) }));
  cbHearts(540, b.top, lt, 6); sparkRing(540, b.head[1], 300, 8, 16);
});
scene('domingo', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setHospital({ monitor: false });
  cbAgosto(540 + shake(lt, cue(p, 'agosto') - 0.05, 10, 6), 930, 1.0, { day: 10, circle: clamp((lt - 0.15) / 0.5), rot: -0.03,
    icon: lt > 0.9 ? (x, y) => { const s = clamp((lt - 0.9) / 0.2); ctx.save(); ctx.translate(x + 30, y - 10); ctx.scale(1 + 1.5 * (1 - EZ.o3(s)), 1 + 1.5 * (1 - EZ.o3(s))); ctx.rotate(0.4); cbTie(0, -60, 0.9, '#2b6fd6'); ctx.restore(); } : null });
  focusAt(540, 930, 230, 'cal');
  label('DOMINGO', 540, 470, 64, inK(lt, 0.05, 0.25), '#ff7a59', '#fff', -0.04);
  if (lt > 1.0) labelW('DE NOVO!', 790, 1180, 44, inK(lt, 1.0, 0.25), CB.yellow, CB.line, 0.1);
});
scene('bisavo', { z1: 1.05, z2: 1.4, ty: 920, closeKey: 'bisa' }, (p, lt) => {
  setHospital({ monitor: false });
  const sus = cue(p, 'suspira'), logo = cue(p, 'Logo'), walk = EZ.o3(clamp(lt / 1.6));
  personAt(260, FEET + 120, 0.88, BIA(30, { eyes: 'happy', mouth: 'smile', arms: ['front', 'front'], top: { type: 'gown', color: '#bfe8cf' }, focus: null,
    hold: (x, shY) => cbBaby(0, shY + 90, 0.8, { blanket: '#ff9f43', skin: HERO_SKIN, eyes: 'open', mouth: 'smile', bow: '#ff7a59' }) }));
  const v = personAt(lerp(980, 660, walk), FEET + 90 + walkY(lt * (walk < 1), 2, 10), 1.0, BISA({ eyes: lt > sus && lt < logo ? 'closed' : 'open', mouth: lt > sus && lt < logo ? 'o' : 'smile', brows: lt > sus ? 0.6 : 0, arms: ['down', 'point'], lean: -0.08, focus: 'bisa' }));
  cbCane(v.head[0] + 140, FEET + 90, 1.0);
  labelW('BISAVÓ', v.head[0], v.top - 70, 44, inK(lt, cue(p, 'bisavó') - 0.1, 0.25), '#8f6fb8', '#fff', 0.05);
  sigh(v.head[0] - 60, v.head[1] + 40, lt, sus);
  if (lt > logo - 0.05) say('LOGO EM AGOSTO…', lt, logo, { size: 62 });
});
scene('smileFinal', { z1: 1.05, z2: 1.35, ty: 920 }, (p, lt) => {
  setHospital({ monitor: false });
  const b = personAt(460, FEET + 110, 1.02, BIA(30, { eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], top: { type: 'gown', color: '#bfe8cf' }, lean: wig(lt, 1.5, 0.03),
    hold: (x, shY) => cbBaby(0, shY + 90 + Math.sin(lt * 3) * 4, 0.85, { blanket: '#ff9f43', skin: HERO_SKIN, eyes: 'happy', mouth: 'smile', bow: '#ff7a59' }) }));
  personAt(900, FEET + 150, 0.85, BISA({ eyes: 'happy', mouth: 'grin', arms: ['cheek', 'cheek'], focus: null }));
  say('O MELHOR DESGOSTO, VÓ.', lt, cue(p, 'O') - 0.05, { size: 54 });
  cbHearts(b.head[0], b.top, lt, 6);
});
scene('question', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setDark('#ffb07a', '#ff7a59');
  ctx.save(); ctx.globalAlpha = 0.2; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + lt * 0.6; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(540, 1000); ctx.arc(540, 1000, 1600, a, a + TAU / 32); ctx.fill(); } ctx.restore();
  const hi = lt < 1.6 ? Math.floor(lt * 9) % 12 : 7;
  cbMonthGrid(540, 980, 0.8, hi, clamp(lt / 0.5));
  focusAt(540, 980, 220, 'grid');
  cbDefer(() => { bigText('VOCÊ EM QUAL', 540, 420, 92, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('MÊS NASCEU?', 540, 540, 104, inK(lt, 0.25, 0.25), { color: CB.yellow, rot: 0.02 });
    const k = inK(lt, 1.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 1300 + Math.sin(lt * 6) * 8); ctx.scale(k, k); cbShape(cbP.rr(-250, -50, 500, 100, 50), '#fe2c55', { flat: true, shade: 0, lw: 6 }); cbText('COMENTA', -30, 20, 54, { color: '#fff' }); cbShape(cbP.poly([[150, -6], [200, -6], [175, 30]]), '#fff', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } });
});
