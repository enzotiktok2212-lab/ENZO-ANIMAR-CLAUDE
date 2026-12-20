// =====================================================================
//  SCENES — "Im März geboren zu sein ist gar nicht so schlimm" (German). One function per action; p.base = the
//  action's first word, p.setup = 1..n (its shots). lt = TT - p.base. Every action lands on its word (cue).
//  Own cast and one set per action (src/props-maerz.js). Spring everywhere: petals, pollen, birds and butterflies
//  in the air, the light warms up as the film goes on; nobody stands still: people run in, jump, hunt eggs, twirl.
// =====================================================================
const SCENES = {}, SCENE_CAM = {};
function scene(name, cam, fn) { SCENE_CAM[name] = cam || {}; SCENES[name] = (p) => fn(p, TT - p.base, p.end - p.base); }
const nrm = (s) => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
function cue(p, w, from = 0) { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w).startsWith(nrm(w))); return x ? x.t0 - p.base : 0; }
const sparkRing = (x, y, r, n = 8, s = 20) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + TT * 1.5; cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, s + 8 * Math.sin(TT * 7 + i)); } };
const bigText = (str, x, y, size, k, o = {}) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText(str, 0, size * 0.36, size, { color: o.color || CB.yellow, stroke: o.stroke ?? Math.max(12, size * 0.14) }); ctx.restore(); };
const bigTextS = (str, x, y, size, k, o = {}) => cbDefer(() => bigText(str, x, y, size, k, o));
const flashOver = (lt, t0, d = 0.25, a = 0.9, c = '255,255,255') => { const u = (lt - t0) / d; if (u >= 0 && u < 1) cbDefer(() => { ctx.save(); ctx.fillStyle = `rgba(${c},${a * (1 - u)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
const shake = (lt, t0, a = 14, d = 6) => (lt > t0 ? Math.sin(lt * 80) * a * Math.exp(-(lt - t0) * d) : 0);
const labelW = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, size) + 70; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.6), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, size * 0.36, size, { color: fg }); ctx.restore(); };
const label = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => cbDefer(() => labelW(str, x, y, size, k, bg, fg, rot));
const sp = (p, t0, a, b, kind = 'playful') => (TT < p.base + t0 ? a : springMove(p.base + t0, a, b, SPRING[kind] || SPRING.playful));
const pop = (lt, t0) => EZ.back(clamp((lt - t0) / 0.28));
const person = (x, y, s, P) => personAt(x, y, s, P);
const speedLines = (lt, a = 0.5, dir = -1) => cbDefer(() => { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; const R = RNG('spd'); for (let i = 0; i < 18; i++) { const y = R.r(300, 1300), x = mod(R.r(0, W) + dir * lt * 2600, W + 400) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dir * R.r(120, 260), y); ctx.stroke(); } ctx.restore(); });
const notes = (x, y, lt, n = 4) => { for (let i = 0; i < n; i++) { const u = mod(lt * 0.8 + i / n, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); ctx.translate(x + Math.sin(u * 6 + i) * 60 + (i - n / 2) * 50, y - u * 260); cbShape(cbP.ell(0, 0, 16, 12, -0.4), [CROC, MZ2, '#ff7a59'][i % 3], { flat: true, shade: 0, lw: 3 }); cbLine([[14, -4], [14, -50], [34, -40]], { w: 5, c: [CROC, MZ2, '#ff7a59'][i % 3] }); ctx.restore(); } };
// a butterfly fluttering on a figure-eight
function cbButterfly(x, y, s, lt, seed = 0, c = '#ffb347') {
  const px = x + Math.sin(lt * 1.3 + seed) * 120, py = y + Math.sin(lt * 2.6 + seed) * 50, f = Math.abs(Math.sin(lt * 18 + seed));
  ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
  for (const sx of [-1, 1]) { ctx.save(); ctx.scale(sx * (0.3 + 0.7 * f), 1); cbShape(cbP.multi(cbP.ell(20, -14, 22, 18, 0.4), cbP.ell(16, 12, 14, 12, -0.3)), c, { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  cbShape(cbP.rr(-3, -20, 6, 38, 3), CB.line, { flat: true, shade: 0, line: false }); ctx.restore();
}
// spring life in the air (screen layer): k = how much spring (0 grey … 1 full bloom)
function springAir(lt, k, seed = 'air', o = {}) {
  if (k <= 0) return;
  cbDefer(() => { cbPetals(lt, Math.round(16 * k), seed, { a: 0.9, s: 0.9, wind: 70 }); if (o.pollen) cbPollen(lt, Math.round(26 * k), seed + 'p', 0.7);
    if (o.bf) for (let i = 0; i < o.bf; i++) cbButterfly(200 + i * 620, 640 + i * 90, 0.9, lt, i * 2.1, [SUNY, '#ff9fc8', '#5bc0ff'][i % 3]); });
}
const warmLight = (k) => { if (k <= 0) return; cbDefer(() => { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.35 * k; const g = ctx.createRadialGradient(860, 200, 50, 860, 200, 1500); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
// Nadia holding the baby (drawn in front of her), returns the baby's head on screen
function nadiaBaby(x, y, s, lt, o = {}) {
  const b = person(x, y, s, NADIA({ eyes: o.eyes || 'happy', mouth: o.mouth || 'smile', arms: ['front', 'front'], look: o.look || 0, lean: o.lean ?? wig(lt, 2, 0.03), top: o.top }));
  const bx = x + (o.dx || 0), by = b.chest + 36 * s, bs = 0.95 * s;
  idaBaby(bx, by + Math.sin(lt * 9) * (o.rock ? 6 : 0), bs, { eyes: o.babyEyes || 'happy', mouth: o.babyMouth || 'grin' });
  focusAt(bx, by - 40 * bs, 60 * bs, 'baby');
  return [bx, by - 38 * bs];
}

// ---------------------------------------------------------------- 1 HOOK: sunrise in the delivery room, a crocus shoots up through the frame
scene('hook', { z1: 1.1, ty: 990 }, (p, lt) => {
  setDawnDelivery(lt);
  const mz = cue(p, 'März'), ga = cue(p, 'gar');
  person(870, FEET + 140 + bounceY(lt, 0.15, 30), 0.8, BIRGIT({ eyes: 'happy', mouth: 'grin', arms: ['up', 'hip'], look: -0.6, focus: undefined }));
  const cry = Math.sin(lt * 8) > -0.25;
  nadiaBaby(460 + shake(lt, 0.05, 10), FEET + 130, 1.0, lt, { eyes: 'closed', mouth: 'smile', babyEyes: 'closed', babyMouth: cry ? 'shout' : 'open', rock: true, look: 0.3 });
  cbDefer(() => { const k = clamp((lt - mz + 0.15) / 0.5); cbCrocus(160, H - 380, 2.2, k, CROC, 1); cbCrocus(930, H - 360, 1.6, clamp(k - 0.25), '#ffffff', 2); if (k > 0) sparkRing(160, H - 620, 180, 6, 16);
    bigText('IM MÄRZ', 540 + shake(lt, mz, 10), 390, 140, inK(lt, mz - 0.12, 0.22), { color: CROC2, rot: -0.04 });
    bigText('GEBOREN ZU SEIN…', 540, 520, 66, inK(lt, mz + 0.3, 0.22), { color: '#fff', rot: 0.02 });
    bigText('GAR NICHT SO SCHLIMM!', 540, 626, 64, inK(lt, ga - 0.1, 0.22), { color: SUNY, rot: -0.03 }); });
  springAir(lt, clamp((lt - mz) / 0.6), 'hk');
  flashOver(lt, 0.05, 0.2, 0.7, '255,245,230');
});
// 2 born on 21 March: the calendar leaf flies in, Papa bursts in with a pot of crocuses
scene('born', { z1: 1.0, z2: 1.2, closeKey: 'nadia', punch: '21' }, (p, lt) => {
  setSpringBedroom(lt);
  const nr = cue(p, '21'), we = cue(p, 'Welt');
  nadiaBaby(400, FEET + 140, 0.95, lt, { eyes: 'happy', mouth: 'grin', look: 0.5, babyEyes: 'happy', babyMouth: lt > we ? 'grin' : 'smile' });
  if (lt > we - 0.4) { const x = sp(p, we - 0.4, 1300, 790, 'smooth'); const b = person(x, FEET + 150 + walkY(lt, 3.5, x > 820 ? 22 : 0), 0.95, TOM({ eyes: 'happy', mouth: 'shout', arms: ['front', 'front'], look: -0.6, lean: x > 820 ? -0.12 : wig(lt, 6, 0.04), focus: undefined }));
    ctx.save(); ctx.translate(x - 20, b.chest + 70); cbShape(cbP.smooth([[-70, -30], [70, -30], [50, 60], [-50, 60]]), '#c8683a', { bb: [-30, 60], shade: 8, lw: 5 }); for (let i = 0; i < 3; i++) cbCrocus(-40 + i * 40, -26, 0.55, 1, [CROC, '#ffffff', CROC2][i], i); ctx.restore(); }
  cbDefer(() => { const k = inK(lt, nr - 0.25, 0.3); if (k > 0) { ctx.save(); ctx.translate(sp(p, nr - 0.25, -260, 790), 720); ctx.rotate(0.08 + wig(lt, 4, 0.05)); ctx.scale(0.62 * k, 0.62 * k); cbCal(0, 0, 1, 'MÄRZ', '21', { head: CROC }); ctx.restore(); } });
  if (lt > nr) sparkRing(790, 720, 170, 6, 14);
  bigTextS('21. MÄRZ', 540 + shake(lt, nr, 8), 420, 110, inK(lt, nr - 0.1, 0.25), { color: SUNY, rot: -0.03 });
  springAir(lt, 0.6, 'bn');
});
// 3 "boring": a grey Sunday, the relatives yawn on the sofa, rain on the window
scene('boring', { z1: 1.0, z2: 1.2, ty: 1000, closeKey: 'onkel', punch: 'langweilig' }, (p, lt) => {
  setGreyWindow(lt);
  const la = cue(p, 'langweilig');
  const yawn = lt > la - 0.1;
  person(300, FEET + 170 - (yawn ? 0 : 0), 0.85, TOM({ key: 'onkel', hair: { style: 'bald', color: '#6a5a4a' }, beard: '#6a5a4a', glasses: undefined, top: { type: 'cardigan', color: '#8a8070', inner: '#c8c0b0' }, eyes: yawn ? 'closed' : 'open', mouth: yawn ? 'shout' : 'flat', arms: yawn ? ['high', 'down'] : ['front', 'down'], lean: yawn ? wig(lt, 2, 0.08) : 0, focus: 'onkel' }));
  person(780, FEET + 170, 0.85, JANA({ key: 'tante', hair: { style: 'grey-bun', color: '#b8b8c0' }, top: { type: 'cardigan', color: '#9a8aa0', inner: '#d8d0dc' }, eyes: 'closed', mouth: yawn ? 'o' : 'flat', arms: ['cheek', 'down'], lean: Math.sin(lt * 1.5) * 0.08, focus: undefined }));
  if (yawn) for (let i = 0; i < 3; i++) { const u = mod(lt * 0.6 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('Z', 900 + u * 80 + i * 10, 640 - u * 200, 50 + i * 14, { color: '#ffffff', stroke: 8 }); ctx.restore(); }
  label('ALLE SAGEN…', 540, 400, 56, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('LANGWEILIG', 540 + shake(lt, la, 6), 530, 104, inK(lt, la - 0.05, 0.25), { color: '#c8ccd4', rot: 0.03 });
});
// 4 no holidays, no party, only grey and pollen — three stamps, then the sneeze
scene('noFun', { z1: 1.0, z2: 1.2, ty: 1000, closeKey: 'tom', punch: 'Pollen' }, (p, lt) => {
  setGreyStreet(lt);
  const fe = cue(p, 'Ferien'), fs = cue(p, 'Fest'), gr = cue(p, 'grau'), po = cue(p, 'Pollen');
  const sneeze = lt > po + 0.15;
  const b = person(540 + shake(lt, po + 0.15, 14), FEET + 160, 1.0, TOM({ eyes: sneeze ? 'closed' : lt > po - 0.1 ? 'teary' : 'open', mouth: sneeze ? 'shout' : lt > po - 0.1 ? 'o' : 'frown', arms: sneeze ? ['chin', 'down'] : ['front', 'hip'], lean: sneeze ? 0.14 * Math.exp(-(lt - po - 0.15) * 4) - 0.05 : -0.04 }));
  if (sneeze) cbSneeze(b.head[0] + 120, b.head[1] + 40, 1.0, clamp((lt - po - 0.15) / 0.4));
  cbDefer(() => {
    cbNoSign(250, 520, 110, pop(lt, fe - 0.1) * (1 + 0.15 * Math.exp(-(lt - fe) * 8) * (lt > fe)), (x, y) => iconSuitcase(x, y, 0.8));
    cbNoSign(540, 470, 110, pop(lt, fs - 0.1), (x, y) => iconBalloon(x, y, 0.75));
    if (lt > gr - 0.2) cbGreyCloud(830, 520 + Math.sin(lt * 2) * 10, 0.7 * pop(lt, gr - 0.2), lt, 1);
    if (sneeze) bigText('HATSCHI!', 760, 760, 92, inK(lt, po + 0.15, 0.2), { color: '#ffffff', rot: 0.12 });
  });
  label('KEINE FERIEN · KEIN FEST', 540, 680, 44, inK(lt, fe - 0.1, 0.25), '#ffffff', CB.line, 0.03);
});
// 5 BUT in front of the hospital the crocuses colour the whole meadow purple — Nadia carries the baby out into it
scene('crocus', { z1: 1.0, z2: 1.2, ty: 1000, closeKey: 'nadia', punch: 'lila' }, (p, lt) => {
  setCrocusMeadow(lt);
  const ab = cue(p, 'Aber'), fa = cue(p, 'färben'), li = cue(p, 'lila');
  const k = clamp((lt - fa + 0.2) / 1.6);
  meadowStrip(FLOOR + 30, lt, k, 'cr');
  if (k > 0.15) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.4 * k; ctx.fillStyle = CROC; ctx.fillRect(-400, FLOOR, W + 800, H); ctx.restore(); }
  const x = lerp(560, 520, clamp(lt / 3));
  nadiaBaby(x, FEET + 150 + walkY(lt, 2.4, lt < 1.6 ? 12 : 0), 0.9, lt, { top: { type: 'coat', color: '#ffd8a8' }, eyes: lt > li ? 'wide' : 'happy', mouth: lt > li ? 'o' : 'grin', look: Math.sin(lt * 1.2) * 0.6, babyEyes: lt > fa ? 'wide' : 'happy', babyMouth: lt > li ? 'o' : 'smile' });
  for (let i = 0; i < 2; i++) cbBee(260 + i * 560, 860 + i * 60, 0.8, lt, i * 3);
  springAir(lt, k, 'cr', { bf: 2 });
  label('ABER…', 540, 400, 60, inK(lt, ab - 0.05, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('ALLES LILA!', 540 + shake(lt, li, 8), 530, 104, inK(lt, li - 0.1, 0.25), { color: CROC2, rot: -0.03 });
  flashOver(lt, fa, 0.3, 0.35, '200,170,255');
});
// 6 "only for you": the crocuses bend towards the baby and form a heart
scene('forYou', { z1: 1.0, ty: 960 }, (p, lt) => {
  setRadial('#e9dcff', '#c9b2f2', { cy: 900 });
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); cbCrocus(540 + hx * 22, 980 + hy * 22, 0.6, clamp(lt * 3 - i * 0.08), i % 2 ? CROC : '#ffffff', i); }
  idaBaby(540, 900 + Math.sin(lt * 4) * 6, 1.25, { eyes: 'happy', mouth: 'grin' }); focusAt(540, 860, 90, 'baby');
  cbHearts(540, 760, lt, 5);
  bigTextS('NUR FÜR DICH', 540, 420, 96, inK(lt, 0.0, 0.22), { color: '#ffffff', rot: -0.03 });
});

// ---------------------------------------------------------------- age cards: a flower badge (petals spin open round the age)
function flowerBadge(lt, p) {
  cbDefer(() => { const k = inK(lt, 0.0, 0.32); if (k <= 0) return; const cx = 540, cy = 470;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.rotate(-0.06 + 0.06 * EZ.o3(clamp(lt / 0.5)) + wig(lt, 3, 0.015));
    const w = Math.max(560, cbTextW(p.title, 116) + 140);
    ctx.save(); ctx.rotate(lt * 0.6); for (let i = 0; i < 10; i++) { ctx.save(); ctx.rotate(i / 10 * TAU); cbShape(cbP.ell(0, -w * 0.36, 70, 110), i % 2 ? (p.c1 || CROC) : CROC2, { bb: [-w * 0.36 - 110, -w * 0.36 + 110], shade: 6, lw: 6 }); ctx.restore(); } ctx.restore();
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 12; cbShape(cbP.rr(-w / 2, -95, w, 190, 95), '#fff8e8', { flat: true, shade: 0, lw: 8 }); ctx.restore();
    cbText(p.title, 0, 40, p.title.length > 9 ? 96 : 116, { color: p.c1 || MZ2, stroke: 12 }); ctx.restore();
    if (lt < 0.7) { const R = RNG('fb' + p.title); for (let i = 0; i < 20; i++) { const a = R.r(0, TAU), d = 140 + 520 * EZ.o3(clamp(lt / 0.7)); ctx.save(); ctx.globalAlpha = 1 - lt / 0.7; ctx.translate(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.6); ctx.rotate(i + lt * 6); cbShape(cbP.ell(0, 0, 14, 9), [CROC, CROC2, SUNY, '#ffffff'][i % 4], { flat: true, shade: 0, lw: 2 }); ctx.restore(); } }
    if (p.sub) labelW(p.sub, cx, 680, 50, inK(lt, cue(p, p.subAt || '') - 0.1, 0.25), p.subBg || MZ, '#ffffff', 0.03); });
}
function setTerrace(lt) {   // 15: the patio door slides open onto the garden in the sun
  cbRoom('#f4ead8', '#c8a070', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  const o = EZ.o3(clamp((lt - 0.2) / 0.6));
  cbWindow(170, 180, 740, FLOOR - 200, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#9fdcff'); g.addColorStop(1, '#e8f8ff'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); cbSun(x + w - 140, y + 140, 60, lt); ctx.fillStyle = '#8ad070'; ctx.fillRect(x, y + h * 0.62, w, h); for (let i = 0; i < 8; i++) cbFlower(x + 50 + i * 90, y + h - 30, 0.5, [CROC, SUNY, '#ff9fc8', '#ffffff'][i % 4], 1, i); }, { cross: false, frame: '#ffffff' });
  ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#e8f6ff'; ctx.fillRect(170 + 370 * o, 180, 370, FLOOR - 200); ctx.restore(); cbLine([[170 + 370 * o, 180], [170 + 370 * o, FLOOR - 20]], { w: 8, c: '#c8ccd4' });
  cbLightWash(540, 900, 900, 'ffe8b0', 0.35 * o);
}
function setEasterCal(lt) { setRadial('#ffe2ee', '#ffc8dc', { cy: 900 }); const R = RNG('ecal'); for (let i = 0; i < 8; i++) cbEgg(R.r(80, 1000), R.r(1150, 1350), 0.8, ['#ff9fc8', '#5bc0ff', SUNY, CROC2][i % 4], i, R.r(-0.4, 0.4)); }
const AGE_SET = { 6: setKitaYard, 11: setEasterCal, 15: setTerrace, 18: setYucatanSky, 25: setGreyOffice };
scene('ageCard', { z1: 1.0, ty: 1060 }, (p, lt) => {
  AGE_SET[p.age](lt);
  const a = p.age;
  if (a === 6) {   // Ida runs in with her backpack and jumps; two Kita kids wave
    const x = sp(p, 0.05, -200, 560);
    person(x, FEET + 170 + bounceY(lt, 0.6, 70) + walkY(lt, 4, x < 500 ? 20 : 0), 1.0, IDA(6, { eyes: 'happy', mouth: 'shout', arms: ['high', 'wave'], lean: x < 500 ? 0.1 : 0 }));
    for (let i = 0; i < 2; i++) person(140 + i * 800, FEET + 220 + bounceY(lt, 0.3 + i * 0.2, 30), 0.66, KITA(i, { eyes: 'happy', mouth: 'grin', arms: ['up', 'wave'], look: i ? -0.7 : 0.7, focus: undefined }));
    springAir(lt, 0.6, 'a6', { bf: 1 });
  } else if (a === 11) {   // the calendar: the Easter holidays fill March, her birthday inside them
    ctx.save(); ctx.translate(540, 930); ctx.rotate(-0.03 + wig(lt, 3, 0.02)); ctx.scale(0.8 * pop(lt, 0.05), 0.8 * pop(lt, 0.05)); cbCal(0, 0, 1, 'MÄRZ', '21', { head: CROC }); ctx.restore(); focusAt(540, 930, 170, 'cal');
    person(830, FEET + 40 + bounceY(lt, cue(p, 'Osterferien'), 60), 0.82, IDA(11, { eyes: 'happy', mouth: lt > cue(p, 'Osterferien') ? 'shout' : 'grin', arms: lt > cue(p, 'Osterferien') ? ['high', 'high'] : ['point', 'hip'], look: -0.7, focus: undefined }));
  } else if (a === 15) {   // she slides the patio door open and steps out with a bowl of strawberries
    const x = sp(p, 0.4, 400, 560, 'smooth');
    const b = person(x, FEET + 150 + walkY(lt, 3, lt < 1.2 ? 16 : 0), 1.0, IDA(15, { eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], look: 0.3 }));
    cbShape(cbP.smooth([[x - 80, b.chest + 50], [x + 80, b.chest + 50], [x + 60, b.chest + 110], [x - 60, b.chest + 110]]), '#ffffff', { bb: [b.chest + 50, b.chest + 110], shade: 6, lw: 4 });
    for (let i = 0; i < 5; i++) cbShape(cbP.ell(x - 50 + i * 25, b.chest + 46, 14, 16), '#e8303a', { flat: true, shade: 0, lw: 3 });
  } else if (a === 18) {   // the plane over the jungle, Ida and her friends at the windows
    const x = lerp(220, 860, clamp(lt / 2.2));
    cbPlane(x, 760 + Math.sin(lt * 3) * 18, 1.0, -0.06, { brand: 'MEXICO' }); focusAt(x, 760, 160, 'plane');
    [IDA(18), TEEN(0), TEEN(1)].forEach((P, i) => cbHead(x - 120 + i * 50, 752, 13, { ...P, eyes: 'happy', mouth: 'grin', key: 'w' + i }));
    speedLines(lt, 0.35, -1);
  } else {   // 25: the grey office — the colleagues grumble at the rain
    person(330, FEET + 160, 0.92, GRAU({ eyes: 'open', mouth: 'frown', arms: ['hip', 'cheek'], look: 0.4, lean: wig(lt, 2, 0.03), focus: 'grau' }));
    person(780, FEET + 160, 0.9, JANA({ eyes: 'open', mouth: 'wavy', arms: ['front', 'hip'], look: -0.5, focus: 'jana' }));
    cbShape(cbP.ell(560, FEET - 70, 50, 20), '#ffffff', { bb: [FEET - 90, FEET - 50], shade: 4 });
  }
  flowerBadge(lt, p);
});

// ---------------------------------------------------------------- 6: the Kita spring festival
scene('costume', { z1: 1.0, z2: 1.25, ty: 1000, closeKey: 'ida6', punch: 'Blume' }, (p, lt) => {
  setKitaStage(lt);
  const bl = cue(p, 'Blume');
  const tw = lt > bl - 0.1 ? Math.sin((lt - bl) * 10) * 0.12 : 0;
  const b = person(540, FEET + 170 + (lt > bl ? bounceY(lt, bl, 36) : 0), 1.0, IDA(6, { eyes: 'happy', mouth: lt > bl ? 'shout' : 'grin', arms: lt > bl ? ['high', 'high'] : ['hip', 'hip'], lean: tw, top: { type: 'dress', color: MZ } }));
  cbFlowerCostume(b.head, b.r, lt, SUNY, CROC2);
  [[140, 0], [940, 1]].forEach(([x, i]) => person(x, FEET + 230, 0.66, KITA(i + 2, { eyes: 'happy', mouth: 'grin', arms: lt > bl ? ['front', 'front'] : ['down', 'down'], look: x < 540 ? 0.7 : -0.7, focus: undefined })));
  if (lt > bl) { sparkRing(b.head[0], b.head[1], b.r * 2.2, 8, 16); cbDefer(() => cbPetals(lt - bl, 20, 'cst', { a: 1, wind: 0 })); }
  bigTextS('ALS BLUME!', 540 + shake(lt, bl, 8), 430, 104, inK(lt, bl - 0.1, 0.25), { color: SUNY, rot: -0.03 });
});
scene('sing', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Geburtstag' }, (p, lt) => {
  setKitaRoom(lt);
  const ge = cue(p, 'Geburtstag');
  person(170, FEET + 170, 0.84, SOMMER({ eyes: 'happy', mouth: 'shout', arms: ['wave', 'up'], look: 0.7, focus: undefined }));
  for (let i = 0; i < 3; i++) person(720 + i * 140, FEET + 230 + bounceY(lt, 0.2 + i * 0.12, 26), 0.62, KITA(i, { eyes: 'happy', mouth: 'shout', arms: ['up', 'wave'], look: -0.6, focus: undefined }));
  const b = person(470, FEET + 200, 0.84, IDA(6, { eyes: 'happy', mouth: lt > ge ? 'shout' : 'grin', arms: lt > ge ? ['high', 'high'] : ['front', 'front'] }));
  cbCrocusCake(470, FEET - 20 + sp(p, 0.1, 300, 0), 0.55, lt, 6); focusAt(470, FEET - 160, 140, 'cake');
  notes(250, 780, lt); notes(860, 820, lt + 0.3);
  if (lt > ge) cbConfetti('kg', 34);
  bigTextS('DEIN GEBURTSTAG!', 540 + shake(lt, ge, 8), 430, 84, inK(lt, ge - 0.1, 0.25), { color: SUNY, rot: -0.03 });
});
// ---------------------------------------------------------------- 11: Easter holidays — everyone is free, everyone comes: an egg hunt
scene('party', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'alle' }, (p, lt) => {
  setEasterGarden(lt);
  const fr = cue(p, 'frei'), al = cue(p, 'alle', 0.8), pa = cue(p, 'Party');
  const pals = [[180, 0, 0.1], [900, 1, 0.35], [360, 2, fr + 0.2]];
  pals.forEach(([x, i, t0]) => { if (lt < t0) return; const xx = sp(p, t0, i === 1 ? 1300 : -250, x, 'smooth'); person(xx, FEET + 200 + bounceY(lt, t0 + 0.4, 50) + walkY(lt, 4, Math.abs(xx - x) > 20 ? 20 : 0), 0.78, OSTPAL(i, { eyes: 'happy', mouth: 'shout', arms: lt > al ? ['high', 'wave'] : ['up', 'front'], look: xx < 540 ? 0.6 : -0.6, focus: undefined })); });
  const b = person(640, FEET + 170 + bounceY(lt, pa, 50), 0.92, IDA(11, { eyes: 'happy', mouth: lt > al ? 'shout' : 'grin', arms: ['front', 'wave'], look: -0.3 }));
  cbBasket(b.head[0] - 40, b.chest + 140, 0.6, Math.min(4, 1 + Math.floor(lt / 0.8)), lt);
  const R = RNG('eggs'); for (let i = 0; i < 6; i++) { const ex = R.r(80, 1000), ey = R.r(FLOOR + 40, FLOOR + 200), found = lt > 0.5 + i * 0.4; if (!found) cbEgg(ex, ey, 0.7, ['#ff9fc8', '#5bc0ff', SUNY, CROC2][i % 4], i, R.r(-0.4, 0.4)); else if (lt < 0.8 + i * 0.4) { const u = (lt - 0.5 - i * 0.4) / 0.3; cbEgg(ex, ey - 200 * Math.sin(u * Math.PI), 0.7, ['#ff9fc8', '#5bc0ff', SUNY, CROC2][i % 4], i, u * 6); sparkRing(ex, ey - 100, 60, 5, 12); } }
  springAir(lt, 0.8, 'pt', { bf: 1 });
  label('OSTERFERIEN = ALLE HABEN FREI', 540, 400, 40, inK(lt, fr - 0.15, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('ALLE KOMMEN!', 540 + shake(lt, al, 8), 520, 100, inK(lt, al - 0.1, 0.25), { color: SUNY, rot: 0.02 });
});
// ---------------------------------------------------------------- 15: the first garden party: warm sun, the birds are back, everything blooms
scene('garden', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'blüht' }, (p, lt) => {
  setGardenParty(lt);
  const so = cue(p, 'Sonne'), vo = cue(p, 'Vögel'), bl = cue(p, 'blüht');
  [[200, 0], [880, 1]].forEach(([x, i]) => person(x, FEET + 180 + bounceY(lt, i * 0.3, 24), 0.82, TEEN(i, { eyes: 'happy', mouth: 'grin', arms: lt > bl ? ['high', 'wave'] : (Math.sin(lt * 4 + i) > 0 ? ['up', 'hip'] : ['hip', 'up']), lean: wig(lt + i, 4, 0.06), look: x < 540 ? 0.6 : -0.6, focus: undefined })));
  const b = person(540, FEET + 160 + (lt > bl ? bounceY(lt, bl, 50) : 0), 0.98, IDA(15, { eyes: lt > so && lt < vo ? 'closed' : 'happy', mouth: lt > bl ? 'shout' : 'smile', arms: lt > so && lt < vo ? ['high', 'high'] : lt > bl ? ['high', 'wave'] : ['front', 'hip'], look: lt > vo && lt < bl ? -0.5 : 0 }));
  if (lt > so) cbGlow(840, 260, 420 * pop(lt, so), '#fff0a0', 0.5);
  if (lt > vo - 0.2) for (let i = 0; i < 3; i++) { const u = clamp((lt - vo + 0.2 - i * 0.15) / 0.8), bx = lerp(1250 + i * 120, 300 + i * 220, EZ.o3(u)), by = lerp(260 + i * 60, 600 + (i % 2) * 40, EZ.o3(u)); cbBird(bx, by, 0.9, lt, i, true, u < 1); }
  if (lt > bl) { cbFlowerBed(FLOOR + 40, clamp((lt - bl) / 0.6), 'gbl', 12, 0.9); cbDefer(() => cbPetals(lt, 18, 'gbp', { a: 1 })); }
  springAir(lt, 0.8, 'gd', { bf: 2 });
  label('DIE ERSTE WARME SONNE', 540, 400, 48, inK(lt, so - 0.4, 0.25), SUNY, CB.line, -0.03);
  bigTextS('ALLES BLÜHT!', 540 + shake(lt, bl, 8), 530, 100, inK(lt, bl - 0.1, 0.25), { color: '#ffffff', rot: 0.02 });
  warmLight(0.8);
});
// ---------------------------------------------------------------- 18: Chichén Itzá at the equinox — the shadow serpent crawls down, thousands watch with you
scene('pyramid', { z1: 0.95, z2: 1.15, ty: 1000, punch: 'Schlange' }, (p, lt, d) => {
  setEquinoxSite(lt);
  const sc = cue(p, 'Schlange'), hi = cue(p, 'hinunter'), ta = cue(p, 'tausende');
  const sv = clamp((lt - sc + 0.3) / (hi - sc + 0.8));
  ctx.save(); ctx.translate(540, FLOOR + 30); ctx.scale(0.86, 0.86); cbPyramid(0, 0, 1, sv, { shadow: 0.3 }); ctx.restore(); focusAt(470, FLOOR - 260, 185, 'pyr');
  if (sv > 0.95) sparkRing(400, FLOOR - 20, 120, 6, 14);
  const R = RNG('crowd'); for (let i = 0; i < 14; i++) { const x = 40 + i * 78 + R.r(-12, 12), y = FEET + 330 + (i % 2) * 40; const up = lt > ta - 0.1; cbHead(x, y - (up ? 30 : 0) - (up ? Math.abs(Math.sin(lt * 6 + i)) * 12 : 0), 34, { ...([TEEN(i), OSTPAL(i), KITA(i)][i % 3]), age: 'adult', eyes: lt > sc ? 'wide' : 'open', mouth: up ? 'shout' : 'o', key: 'cr' + i }); if (up && i % 3 === 0) cbPhone(x + 30, y - 110, 0.35, { case: '#1f2430', bg: '#ffd8a0' }); }
  const b = person(790, FEET + 60, 0.66, IDA(18, { eyes: lt > sc ? 'wide' : 'happy', mouth: lt > hi ? 'shout' : 'o', arms: ['point', 'cheek'], look: -0.8, focus: undefined }));
  person(940, FEET + 90, 0.58, TEEN(1, { eyes: 'wide', mouth: 'o', arms: ['cheek', 'cheek'], look: -0.8, focus: undefined }));
  label('TAGUNDNACHTGLEICHE', 540, 400, 46, inK(lt, 0.15, 0.25), '#ff7a3a', '#ffffff', -0.03);
  bigTextS('EINE SCHLANGE AUS SCHATTEN', 540 + shake(lt, sc, 6), 520, 56, inK(lt, sc - 0.1, 0.25), { color: SUNY, rot: 0.02 });
  bigTextS('TAUSENDE!', 540 + shake(lt, ta, 8), 640, 96, inK(lt, ta - 0.05, 0.25), { color: '#ffffff', rot: -0.04 });
  warmLight(1);
});
// ---------------------------------------------------------------- the fact: day and night almost equally long
scene('equinox', { z1: 1.0, z2: 1.15, ty: 980, punch: 'gleich' }, (p, lt) => {
  setSplitSky(lt);
  const ta = cue(p, 'Tag'), na = cue(p, 'Nacht', 2.5), gl = cue(p, 'gleich');
  cbSun(250, 520 + sp(p, 0.2, 300, 0), 80, lt); const my = 520 + sp(p, 0.5, 300, 0); cbShape(cbP.ell(830, my, 80, 80), '#fff3c4', { bb: [my - 80, my + 80], shade: 8 }); cbShape(cbP.ell(860, my - 20, 72, 72), '#24306a', { flat: true, shade: 0, line: false });
  cbDayNightClock(540, 900, 0.75, lt, pop(lt, 0.1)); focusAt(540, 900, 200, 'clock');
  const tilt = lt > gl ? 0 : 0.25 * Math.sin(lt * 3);
  person(540 + (lt < gl ? Math.sin(lt * 2) * 80 : 0), FEET + 60, 0.62, IDA(18, { eyes: 'happy', mouth: lt > gl ? 'shout' : 'grin', arms: lt > gl ? ['high', 'high'] : ['point', 'point'], lean: tilt * 0.3, focus: undefined }));
  label('UND EINE SPANNENDE SACHE…', 540, 400, 44, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('FAST GLEICH LANG!', 540 + shake(lt, gl, 8), 520, 88, inK(lt, gl - 0.1, 0.25), { color: SUNY, rot: 0.02 });
});
scene('balance', { z1: 1.0, ty: 960, punch: 'Nacht' }, (p, lt) => {
  setRadial('#2e3e7a', '#ffd88a', { cy: 1000 });
  const z2 = cue(p, 'zwölf', 0.6), na = cue(p, 'Nacht');
  const tilt = lt < z2 ? -0.35 * Math.exp(-lt * 1.5) * Math.cos(lt * 8) - 0.18 : 0.18 * Math.exp(-(lt - z2) * 3) * Math.cos((lt - z2) * 12);
  cbBalance(540, 1080, 1.0, tilt, lt); focusAt(540, 860, 220, 'bal');
  if (lt > na) sparkRing(540, 780, 300, 8, 16);
  bigTextS('12 STUNDEN LICHT', 540, 420, 74, inK(lt, 0.0, 0.25), { color: SUNY, rot: -0.03 });
  bigTextS('12 STUNDEN NACHT', 540, 530, 74, inK(lt, z2 - 0.05, 0.25), { color: '#ffffff', rot: 0.02 });
});
// ---------------------------------------------------------------- 25: "Du nicht!" — the sun bursts into the office
scene('duNicht', { z1: 1.05, z2: 1.3, ty: 980, closeKey: 'ida25', punch: 'nicht' }, (p, lt) => {
  setSunOffice(lt);
  const ni = cue(p, 'nicht');
  const b = person(540, FEET + 150 + bounceY(lt, ni, 50), 1.05, IDA(25, { eyes: 'happy', mouth: 'shout', arms: lt > ni ? ['high', 'point'] : ['front', 'hip'], lean: wig(lt, 8, 0.05) }));
  const gy = sp(p, ni - 0.2, b.head[1] - 300, b.head[1] - b.r * 0.12, 'bouncy');
  for (const sx of [-1, 1]) cbShape(cbP.rr(b.head[0] + sx * b.r * 0.42 - b.r * 0.3, gy - b.r * 0.19, b.r * 0.6, b.r * 0.38, b.r * 0.14), '#2b2233', { flat: true, shade: 0, lw: 4 });
  cbLine([[b.head[0] - b.r * 0.14, gy - b.r * 0.08], [b.head[0] + b.r * 0.14, gy - b.r * 0.08]], { w: 5 });
  sparkRing(b.head[0], b.head[1], b.r * 2, 8, 18);
  bigTextS('DU NICHT!', 540 + shake(lt, ni, 12), 430, 140, inK(lt, ni - 0.15, 0.2), { color: SUNY, rot: -0.05 });
  flashOver(lt, 0.0, 0.25, 0.8, '255,240,180');
});
scene('longer', { z1: 1.0, z2: 1.15, ty: 960, punch: 'länger' }, (p, lt) => {
  setHorizon(lt);
  const ge = cue(p, 'Geburtstag'), la = cue(p, 'länger');
  const h = lerp(330, 520, EZ.io(clamp((lt - ge) / 1.4)));
  cbSunArc(540, 1150, 900, h, clamp(0.15 + lt / 3), lt, { r: 64 });
  const d = lerp(0.5, 0.58, EZ.io(clamp((lt - la + 0.3) / 0.8)));
  cbDefer(() => cbDayBar(540, 680, 860, d, ['TAG', 'NACHT'])); focusAt(540, 900, 180, 'arc');
  person(540, FEET + 170, 0.82, IDA(25, { eyes: 'happy', mouth: lt > la ? 'shout' : 'grin', arms: lt > la ? ['high', 'high'] : ['point', 'hip'], look: 0.2, focus: undefined }));
  springAir(lt, 0.7, 'lg', { bf: 1 });
  bigTextS('TAGE > NÄCHTE', 540 + shake(lt, la, 8), 450, 104, inK(lt, la - 0.1, 0.25), { color: '#ffffff', rot: -0.03 });
  warmLight(1);
});
// ---------------------------------------------------------------- finale: everything blooms again — and it's your birthday
scene('finale', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Geburtstag' }, (p, lt) => {
  setBloomPark(lt);
  const au = cue(p, 'aufblüht'), ge = cue(p, 'Geburtstag');
  person(180, FEET + 190 + bounceY(lt, ge, 30), 0.78, NADIA({ top: { type: 'coat', color: '#ffd8a8' }, eyes: 'happy', mouth: 'grin', arms: lt > ge ? ['high', 'wave'] : ['front', 'down'], look: 0.7, focus: undefined }));
  person(900, FEET + 190 + bounceY(lt, ge + 0.1, 30), 0.78, TOM({ eyes: 'happy', mouth: 'shout', arms: lt > ge ? ['high', 'high'] : ['wave', 'down'], look: -0.7, focus: undefined }));
  const b = person(540, FEET + 150, 0.98, IDA(25, { top: { type: 'jacket', color: MZ, inner: '#fff8e8' }, eyes: 'happy', mouth: lt > ge ? 'shout' : 'smile', arms: ['front', 'front'] }));
  cbCrocusCake(540, b.chest + 210, 0.42, lt, 1);
  if (lt > au) { cbDefer(() => cbPetals(lt, 30, 'fin', { a: 1 })); }
  if (lt > ge) { cbConfetti('fin', 40); sparkRing(540, b.chest, 300, 10, 18); }
  springAir(lt, 1, 'fn', { bf: 2, pollen: true });
  bigTextS('ALLES BLÜHT AUF…', 540, 420, 80, inK(lt, au - 0.2, 0.25), { color: '#ffffff', rot: -0.03 });
  bigTextS('…UND DU HAST GEBURTSTAG!', 540, 530, 60, inK(lt, ge - 0.15, 0.25), { color: SUNY, rot: 0.02 });
  warmLight(1);
});
scene('question', { z1: 1.0, ty: 860 }, (p, lt) => {
  setCard('#8e5bd9');
  const hi = lt < 1.0 ? Math.floor(lt * 14) % 12 : 2;
  cbMonthGridDE(540, 900, 0.62, hi, clamp(lt / 0.6)); focusAt(540, 860, 150, 'grid');
  cbDefer(() => { cbPetals(lt, 14, 'q', { a: 0.9 }); bigText('UND DU?', 540, 390, 84, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('WELCHER MONAT?', 540, 500, 80, inK(lt, 0.4, 0.25), { color: SUNY, rot: 0.02 }); });
});
