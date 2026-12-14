// =====================================================================
//  SCENES — "Im Januar geboren zu sein ist gar nicht so schlimm" (German). One function per action; p.base = the
//  action's first word, p.setup = 1..n (its shots). lt = TT - p.base. Every action lands on its word (cue).
//  Own cast and one set per action (src/props-januar.js); the hero moves around the frame (left, right, small,
//  close), never the same pose twice in a row.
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
const labelW = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, size) + 70; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.6), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, size * 0.36, size, { color: fg }); ctx.restore(); };
const label = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => cbDefer(() => labelW(str, x, y, size, k, bg, fg, rot));
const say = (str, lt, t0, o = {}) => { if (lt > t0 - 0.05) cbBubble(str, o.x ?? 540, o.y ?? 520, o.tx ?? 540, o.ty ?? 700, { size: o.size || 60, t: TT - lt + t0 - 0.05 }); };
const drip = (x, y, lt, seed = 0) => { const u = mod(lt * 1.3 + seed, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(x, y + u * 90, 8, 12), '#9fd4ff', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); };
const tear = (x, y, lt, n = 2) => { for (let i = 0; i < n; i++) drip(x + (i ? 40 : -40), y, lt, i * 0.5); };
const HA = (lt, t0) => cbDefer(() => { for (let i = 0; i < 4; i++) bigText('HA', 170 + i * 250, 700 + (i % 2) * 90 + Math.sin(TT * 10 + i) * 10, 84, inK(lt, t0 + i * 0.12, 0.2), { color: CB.yellow, rot: (i % 2 ? 1 : -1) * 0.15 }); });
const SET = (lt, f) => f(lt);
const elifAt = (x, s, lt, o = {}) => personAt(x, FEET + 120, s, ELIF({ eyes: o.eyes || 'happy', mouth: o.mouth || 'smile', arms: o.arms || ['front', 'front'], red: o.red || 0, look: o.look || 0, lean: o.lean ?? wig(lt, 2, 0.03), brows: o.brows,
  hold: o.baby ? (hx, shY) => janBaby(0, shY + 150, 1.0, { eyes: o.babyEyes || 'happy', mouth: o.babyMouth || 'grin' }) : o.hold }));

// ---------------------------------------------------------------- 1 the hook: a night in the winter maternity, the title
scene('hook', { z1: 1.1, ty: 980 }, (p, lt) => {
  setMatNight(lt);
  const cry = lt < 1.6 && Math.sin(lt * 5.5) > -0.3;
  elifAt(430 + Math.sin(lt * 5) * 12, 1.0, lt, { eyes: 'happy', mouth: 'smile', baby: true, babyEyes: 'closed', babyMouth: cry ? 'shout' : 'smile', look: 0.4 });
  cbDefer(() => { const k = inK(lt, 0.1, 0.3); if (k > 0) cbCalJ(820, 820, 0.5 * k, '10', { rot: 0.1 }); });
  const ja = cue(p, 'Januar'), ga = cue(p, 'gar');
  cbDefer(() => {
    bigText('IM JANUAR', 540 + shake(lt, ja, 8), 380, 120, inK(lt, ja - 0.15, 0.25), { color: ICE, rot: -0.03 });
    bigText('GEBOREN ZU SEIN…', 540, 500, 70, inK(lt, ja + 0.3, 0.25), { color: '#fff', rot: 0.02 });
    bigText('GAR NICHT SO SCHLIMM!', 540, 610, 66, inK(lt, ga - 0.1, 0.25), { color: CB.yellow, rot: -0.02 });
  });
});
// 2 the promise: a snow globe with "25" shakes
scene('promise', { z1: 1.0, z2: 1.18, ty: 960, punch: '25' }, (p, lt) => {
  setDark('#16224a', '#2c3c78'); cbSnow(lt, 40, 'pr', { wind: 20 });
  const fn = cue(p, '25');
  cbSnowGlobe(540, 1000, 1.25, lt, '25'); focusAt(540, 960, 230, 'globe');
  label('WARUM?', 540, 400, 66, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.04);
  bigTextS('SPÄTESTENS MIT 25', 540 + shake(lt, fn, 8), 530, 74, inK(lt, fn - 0.15, 0.25), { color: CB.yellow, rot: 0.03 });
});
// 3 born on the 10th: Elif holds you by the snowy window, a calendar leaf flies off to "10"
scene('born10', { z1: 1.0, z2: 1.2, closeKey: 'elif', punch: '10' }, (p, lt) => {
  setHospital();
  const zn = cue(p, '10');
  elifAt(700, 0.95, lt, { baby: true, eyes: 'happy', mouth: 'grin', look: -0.5 });
  cbDefer(() => { const k = inK(lt, zn - 0.15, 0.3); if (k > 0) cbCalJ(290, 700, 0.62 * k, lt > zn ? '10' : '9', { rot: -0.08 });
    if (lt > zn) { const u = clamp((lt - zn) / 0.6); ctx.save(); ctx.globalAlpha = 1 - u; ctx.translate(290 + u * 260, 700 - u * 300); ctx.rotate(u * 3); cbShape(cbP.rr(-80, -60, 160, 120, 10), '#ffffff', { flat: true, shade: 0, lw: 5 }); ctx.restore(); } });
  if (lt > zn) sparkRing(290, 700, 170, 6, 14);
  label('10. JANUAR', 540, 400, 62, inK(lt, zn - 0.05, 0.25), JAN, '#fff', -0.03);
});
// 4 outside: −8 °C, a snowstorm in front of the hospital
scene('cold', { z1: 1.0, z2: 1.15, ty: 1000, punch: 'minus' }, (p, lt) => {
  setHospFront(lt);
  const mi = cue(p, 'minus');
  cbThermoDE(800, 760, 0.95, clamp((lt - mi + 0.3) / 0.8), lt); focusAt(800, 700, 160, 'thermo');
  personAt(330 + Math.sin(lt * 40) * 3, FEET + 180, 0.82, GREY(2, { tint: undefined, top: { type: 'jacket', color: '#4a6a8a', inner: '#ffffff' }, eyes: 'closed', mouth: 'wavy', arms: ['hug', 'hug'], key: 'pass', focus: undefined }));
  bigTextS('MINUS 8 GRAD', 540 + shake(lt, mi, 6), 420, 96, inK(lt, mi - 0.1, 0.25), { color: ICE, rot: -0.03 });
});
// 5 Elif worries: a thought bubble of empty chairs
scene('worry', { z1: 1.0, z2: 1.22, ty: 1000 }, (p, lt) => {
  setNursery2(lt); cbGlow(300, 700, 500, '#ffd8e8', 0.4);
  const so = cue(p, 'Sorge'), we = cue(p, 'Wer');
  elifAt(300, 1.0, lt, { baby: true, eyes: 'open', mouth: 'frown', brows: -0.6, look: 0.8, babyEyes: 'closed', babyMouth: 'smile' });
  cbDefer(() => { const k = inK(lt, so - 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(760, 820); ctx.scale(k, k);
    for (const [cx, cy, r] of [[-170, 220, 18], [-140, 160, 28]]) cbShape(cbP.ell(cx, cy, r, r), '#ffffff', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.smooth([[-230, 40], [-200, -140], [0, -190], [200, -140], [240, 40], [100, 120], [-100, 120]]), '#ffffff', { flat: true, shade: 0, lw: 6 });
    for (let i = 0; i < 3; i++) cbChair(-120 + i * 120, 60, 0.6, ['#ff8fb0', '#5bb8ff', '#ffd23f'][i]);
    const u = clamp((lt - we) / 1.2); cbBalloon(150, -60 + u * 60, '#ff5f8f', 0.7 - 0.3 * u); ctx.restore(); });
  label('WER KOMMT?', 540, 400, 64, inK(lt, we - 0.1, 0.25), '#ffffff', CB.line, -0.03);
});
// 6 the midwife laughs
scene('midwife', { z1: 1.0, z2: 1.25, ty: 980, closeKey: 'gerda' }, (p, lt) => {
  setCorridor(); cbLightWash(700, 300);
  const la = cue(p, 'lacht');
  personAt(620, FEET + 130 + (lt > la ? Math.abs(Math.sin(lt * 12)) * -10 : 0), 1.0, GERDA({ eyes: lt > la ? 'closed' : 'happy', mouth: lt > la ? 'grin' : 'smile', arms: lt > la ? ['hug', 'hip'] : ['front', 'hip'], lean: lt > la ? Math.sin(lt * 12) * 0.05 : 0 }));
  cbDefer(() => { if (lt > la) for (let i = 0; i < 3; i++) bigText('HA', 300 + i * 120, 760 - i * 70 + Math.sin(TT * 10 + i) * 8, 70, inK(lt, la + i * 0.12, 0.2), { color: CB.yellow, rot: -0.15 + i * 0.1 }); });
  label('DIE HEBAMME', 540, 400, 56, inK(lt, cue(p, 'Hebamme') - 0.1, 0.25), '#4fb3a8', '#fff', -0.03);
});
// 7 the fact: far fewer babies in January — a row of empty cribs
scene('fewBabies', { z1: 1.0, z2: 1.15, ty: 960, punch: 'weniger' }, (p, lt) => {
  setNursery2(lt);
  const we = cue(p, 'weniger');
  [[160, 0], [400, 0], [640, 1], [880, 0]].forEach(([x, b], i) => cbCrib(x, FEET - 40 + (i % 2) * 60, 0.85, b));
  focusAt(640, FEET - 160, 120, 'crib');
  cbDefer(() => { const k = inK(lt, we - 0.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 760); ctx.scale(k * 0.62, k * 0.62); cbBars(0, 0, 1, clamp((lt - we) / 0.8), 0); ctx.restore(); } });
  label('JANUAR', 540, 400, 56, inK(lt, 0.05, 0.25), JAN, '#fff', -0.03);
  bigTextS('VIEL WENIGER BABYS', 540, 520, 70, inK(lt, we - 0.05, 0.25), { color: ICE, rot: 0.02 });
});
// 8 the best room: the SUITE door swings open, light pours out
scene('suite', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'schönste' }, (p, lt) => {
  setSuiteHall(lt);
  const sc = cue(p, 'schönste'), al = cue(p, 'allein');
  cbSuiteDoor(540, FEET - 40, 1.0, EZ.o3(clamp((lt - sc + 0.2) / 0.5)), lt);
  personAt(330, FEET + 140, 0.82, GERDA({ eyes: 'happy', mouth: 'grin', arms: ['point', 'hip'], look: 0.8, focus: undefined }));
  elifAt(760, 0.82, lt, { baby: true, eyes: lt > sc ? 'wide' : 'happy', mouth: lt > sc ? 'o' : 'smile', look: -0.6 });
  if (lt > sc) sparkRing(540, 700, 260, 8, 18);
  bigTextS('DAS SCHÖNSTE ZIMMER', 540, 420, 72, inK(lt, sc - 0.05, 0.25), { color: CB.yellow, rot: -0.03 });
  label('GANZ FÜR EUCH ALLEIN', 540, 530, 44, inK(lt, al - 0.3, 0.25), '#ffffff', CB.line, 0.03);
});

// ---------------------------------------------------------------- age cards: each on its own new set, the hero doing something different
const AGE_SET = { 6: (lt) => setSnowPark(lt), 11: (lt) => setTreeOut(lt), 25: (lt) => setGreyMorning(lt) };
function ageBadge(lt, p) {
  cbDefer(() => { const k = inK(lt, 0.0, 0.3); ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); ctx.rotate(-0.04 + wig(lt, 5, 0.02));
    ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12; const w = Math.max(560, cbTextW(p.title, 140) + 120);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-w / 2, -120, w, 240, 120); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
    cbFlake(-w / 2 + 70, 0, 30); cbFlake(w / 2 - 70, 0, 30); cbText(p.title, 0, 50, 140, { color: p.c1 || JAN }); ctx.restore();
    if (p.sub) labelW(p.sub, 540, 660, 50, inK(lt, cue(p, p.subAt || '') - 0.1, 0.25), p.subBg || CB.yellow, CB.line, 0.03); });
}
scene('ageCard', { z1: 1.0, ty: 1060 }, (p, lt) => {
  AGE_SET[p.age](lt);
  const a = p.age, enter = EZ.o3(clamp(lt / 0.5));
  if (a === 6) {   // building a snowman, then a snowball into the air
    cbSnowman(300, FEET + 100, 0.75, lt);
    finnAt(680 - 300 * (1 - enter), FEET + 160 + bounceY(lt, 0.5, 40), 1.0, FINN(6, { top: { type: 'jacket', color: JAN, inner: '#ffffff' }, eyes: 'happy', mouth: 'grin', arms: ['high', 'up'], lean: -0.08 }), true);
    const u = clamp((lt - 0.4) / 0.7); if (u > 0 && u < 1) cbShape(cbP.ell(680 + u * 200, 700 - Math.sin(u * Math.PI) * 300, 26, 26), '#ffffff', { flat: true, shade: 0, lw: 4 });
  } else if (a === 11) {   // taking the star off the tree
    finnAt(560, FEET + 150, 1.0, FINN(11, { eyes: 'happy', mouth: 'smile', arms: ['high', 'hip'], look: -0.7, lean: -0.06 }));
    cbStar(380 + 80 * enter, 640 + 60 * enter, 40, '#ffd23f');
  } else if (a === 17) {   // keys in hand next to the L-car
    cbCarJ(320, FEET + 60, 0.75, 0, { lplate: true });
    const h = finnAt(760, FEET + 150, 1.0, FINN(17, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], look: -0.5 }), true);
    ctx.save(); ctx.translate(h.head[0] + 150, h.head[1] - 40 + Math.sin(lt * 10) * 8); cbShape(cbP.ell(0, 0, 26, 26), '#c9ced6', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-8, 20, 16, 60, 4), '#c9ced6', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  } else {   // 25: walking through the grey morning with a coffee, smiling
    const x = lerp(1250, 560, enter);
    finnAt(x, FEET + 150 + (enter < 1 ? walkY(lt, 3, 20) : 0), 1.0, FINN(25, { eyes: 'happy', mouth: 'smile', arms: ['front', 'down'], look: -0.4,
      hold: (hx, shY) => { cbShape(cbP.rr(-30, shY + 60, 60, 80, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-32, shY + 50, 64, 18, 6), JAN, { flat: true, shade: 0, lw: 3 }); } }));
  }
  ageBadge(lt, p);
});

// ---------------------------------------------------------------- 6: the football club counts the calendar year
scene('clubRule', { z1: 1.0, z2: 1.15, ty: 1000, closeKey: 'coach' }, (p, lt) => {
  setClubhouse(lt);
  const sj = cue(p, 'Schuljahr'), kj = cue(p, 'Kalenderjahr');
  cbDefer(() => { const k = inK(lt, sj - 0.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 700); ctx.scale(0.9 * k, 0.9 * k); cbDualCal(0, 0, 1, clamp((lt - sj) / 0.6) * 0.5 + (lt > kj ? 0.5 : 0) * clamp((lt - kj) / 0.4), lt); ctx.restore(); } });
  personAt(820, FEET + 160, 0.85, COACH({ eyes: 'happy', mouth: lt > kj ? 'grin' : 'open', arms: ['point', 'hip'], look: -0.8, lean: -0.04 }));
  personAt(260, FEET + 200, 0.75, FINN_T(6, 10, { eyes: 'open', mouth: 'o', arms: ['chin', 'down'], look: 0.7, focus: undefined }));
  label('IM FUSSBALLVEREIN', 540, 400, 52, inK(lt, 0.05, 0.25), '#2f6f4a', '#fff', -0.03);
});
// the oldest and strongest: the team lines up, Finn is a head taller, a crown drops
scene('oldestTeam', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Stärkste' }, (p, lt) => {
  setWinterPitch(lt);
  const al = cue(p, 'Älteste'), st = cue(p, 'Stärkste');
  [[140, 0], [300, 1], [780, 2], [940, 3]].forEach(([x, i]) => personAt(x, FEET + 230, 0.6, MATE(i, { eyes: 'open', mouth: 'smile', arms: ['down', 'down'], look: x < 540 ? 0.8 : -0.8 })));
  const h = finnAt(540, FEET + 200 + bounceY(lt, al, 30), 0.78, FINN_T(6, 10, { age: 'kid', eyes: 'happy', mouth: 'grin', arms: lt > st ? ['up', 'up'] : ['hip', 'hip'] }));
  if (lt > al - 0.1) { const y = springMove(p.base + al - 0.1, h.top - 300, h.top + 10, SPRING.playful); ctx.save(); ctx.translate(540, Math.min(y, h.top + 10)); cbShape(cbP.poly([[-70, 0], [-70, -60], [-35, -26], [0, -80], [35, -26], [70, -60], [70, 0]]), '#ffc928', { bb: [-80, 0], shade: 6 }); ctx.restore(); }
  label('DER ÄLTESTE', 540, 400, 58, inK(lt, al - 0.1, 0.25), JAN, '#fff', -0.03);
  bigTextS('& STÄRKSTE!', 540, 520, 90, inK(lt, st - 0.05, 0.25), { color: CB.yellow, rot: 0.03 });
});
// the others stumble over the ball (seen from the side, a tumble left to right)
scene('stumble', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  setWinterPitch(lt + 3);
  const st = cue(p, 'stolpern');
  [0, 1].forEach((i) => { const x = 280 + i * 420 + lt * 60, f = lt > st + i * 0.15; personAt(x, FEET + 200 - (f ? 0 : walkY(lt, 4, 20)), 0.72, MATE(i + 2, { eyes: f ? 'wide' : 'happy', mouth: f ? 'o' : 'grin', arms: f ? ['up', 'high'] : ['front', 'down'], lean: f ? 0.6 * EZ.o3(clamp((lt - st - i * 0.15) / 0.3)) : 0.1, focus: 'mates' })); });
  cbBall(560 + Math.sin(lt * 6) * 60, FEET + 160, 44, lt * 6);
  cbDefer(() => { if (lt > st) bigText('PLUMPS!', 700, 760, 80, inK(lt, st, 0.2), { color: '#fff', rot: 0.12 }); });
  label('DIE ANDEREN…', 540, 400, 56, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});
// Finn shoots: the ball into the net, TOR!
scene('goal', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Tore' }, (p, lt) => {
  setGoalArea(lt);
  const sh = cue(p, 'schießt'), to = cue(p, 'Tore');
  cbGoal(700, FEET - 30, 0.75);
  const u = clamp((lt - sh) / 0.5);
  const h = finnAt(300, FEET + 180, 0.9, FINN_T(6, 10, { age: 'kid', eyes: lt > to ? 'happy' : 'open', mouth: lt > to ? 'shout' : 'grin', arms: lt > to ? ['high', 'high'] : ['up', 'down'], lean: lt < sh + 0.2 ? -0.12 : 0 }));
  cbBall(lerp(400, 760, u), lerp(FEET + 160, FEET - 250, u) - Math.sin(u * Math.PI) * 120, 40, lt * 14);
  if (lt > to) cbConfetti('tor', 40);
  bigTextS('TOOOR!', 540 + shake(lt, to, 12), 440, 130, inK(lt, to - 0.05, 0.25), { color: CB.yellow, rot: -0.04 });
});
// 11: "Januar ist der teuerste Monat" — the parents at the kitchen table, bills, an empty wallet
scene('expensive', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'teuerste' }, (p, lt) => {
  setKitchenNight(lt);
  const te = cue(p, 'teuerste');
  cbBillsPile(540, FEET - 60, 0.8, lt); focusAt(540, FEET - 160, 140, 'bills');
  personAt(200, FEET + 200, 0.85, PAL(1, { key: 'papaJ', eyes: 'open', mouth: 'frown', brows: -0.6, arms: ['cheek', 'down'], look: 0.6 }));
  personAt(880, FEET + 200, 0.85, ELIF({ top: { type: 'cardigan', color: '#c8ecd8', inner: '#ffffff' }, eyes: 'wide', mouth: 'o', arms: ['down', 'cheek'], look: -0.6, focus: undefined }));
  cbWallet(540, 820, 0.6, lt);
  say('DER TEUERSTE MONAT!', lt, te - 0.3, { y: 420, ty: 560, size: 50 });
});
// the sale: the shop window, the banner swings in
scene('sale', { z1: 1.0, z2: 1.15, ty: 1000, punch: 'Winterschlussverkauf' }, (p, lt) => {
  setShopWindow(lt);
  const ws = cue(p, 'Winterschlussverkauf');
  finnAt(780, FEET + 170 + bounceY(lt, ws, 50), 0.9, FINN(11, { eyes: lt > ws ? 'wide' : 'happy', mouth: lt > ws ? 'shout' : 'smile', arms: lt > ws ? ['point', 'up'] : ['front', 'down'], look: -0.8 }), true);
  cbDefer(() => cbSaleSign(540, 560, 0.95, inK(lt, ws - 0.2, 0.3), lt));
  label('ABER GENAU DANN…', 540, 380, 48, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});
// double the presents: a wobbling tower of gifts in Finn's arms
scene('gifts', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'doppelt' }, (p, lt) => {
  setPartyRoom(lt);
  const dp = cue(p, 'doppelt'), n = lt > dp ? 7 : 3;
  const x = 440 + Math.sin(lt * 3) * 30;
  finnAt(x, FEET + 160, 0.95, FINN(11, { eyes: 'happy', mouth: 'grin', arms: ['up', 'up'], lean: Math.sin(lt * 3) * 0.05 }));
  cbGiftTower(x, FEET - 180, 0.75, n, lt, 1);
  if (lt > dp) for (let i = 0; i < 4; i++) cbGiftBox(760 + (i % 2) * 140, FEET + 120 - Math.floor(i / 2) * 120, 0.5, 0, ['#ff5f8f', '#9be37a', '#5bb8ff', '#ffd23f'][i]);
  bigTextS('2× GESCHENKE', 540 + shake(lt, dp, 8), 440, 100, inK(lt, dp - 0.05, 0.25), { color: '#ff5f8f', rot: -0.03 });
});
// the brother born in July can't believe it
scene('brother', { z1: 1.05, z2: 1.3, ty: 960, closeKey: 'leo', punch: 'fassen' }, (p, lt) => {
  setHallway(lt);
  const ju = cue(p, 'Juli'), fa = cue(p, 'fassen');
  personAt(620, FEET + 150, 1.05, BRO_LEO({ eyes: lt > fa - 0.3 ? 'wide' : 'open', mouth: lt > fa - 0.3 ? 'o' : 'flat', arms: lt > fa - 0.3 ? ['cheek', 'cheek'] : ['hip', 'hip'], sq: lt > fa ? 0.03 * Math.sin(lt * 30) : 0,
    hold: undefined }));
  cbDefer(() => { const k = inK(lt, ju - 0.15, 0.3); if (k > 0) { ctx.save(); ctx.translate(260, 760); ctx.scale(k, k); ctx.rotate(-0.1); cbSun(0, 0, 90, lt); ctx.restore(); labelW('JULI', 260, 900, 50, k, '#ff8a3a', '#fff', -0.06); } });
  cbGiftTower(900, FEET + 120, 0.5, 6, lt, 0.3);
  bigTextS('UNFASSBAR!', 540 + shake(lt, fa, 10), 430, 110, inK(lt, fa - 0.05, 0.25), { color: '#ff8a3a', rot: 0.03 });
});
// 17: the licence card flips in
scene('license', { z1: 1.0, z2: 1.2, ty: 960, punch: 'Führerschein' }, (p, lt) => {
  setDrivingSchool(lt + 2);
  const fs = cue(p, 'Führerschein'), er = cue(p, 'Erste');
  [[150, 0], [300, 3], [930, 4]].forEach(([x, i]) => personAt(x, FEET + 230, 0.62, MATE(i, { age: 'teen', top: { type: 'hoodie', color: ['#5bb8ff', '#9be37a', '#b89cff'][i % 3] }, eyes: 'open', mouth: 'flat', arms: ['down', 'down'], look: x < 540 ? 0.8 : -0.8 })));
  finnAt(560, FEET + 180, 0.9, FINN(17, { eyes: 'happy', mouth: 'grin', arms: ['high', 'hip'] }), true);
  cbDefer(() => { const k = inK(lt, fs - 0.2, 0.35); if (k > 0) { ctx.save(); ctx.translate(540, 880); ctx.scale(1, Math.abs(Math.cos((1 - k) * Math.PI))); cbLicenseDE(0, 0, 0.62, clamp((lt - fs) / 0.4)); ctx.restore(); } });
  ageBadge(lt, p);
});
// driving the whole team to the away game (the car rolls, the road scrolls)
scene('drive', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  setWinterRoad(lt);
  const au = cue(p, 'Auswärtsspielen');
  cbSignAuswaerts(860 - lt * 120, FEET - 260, 0.7);
  const cx = 470;
  cbCarJ(cx, FEET + 140, 1.15, lt, { run: true, lplate: true,
    driver: (x, y) => cbHead(x, y + 4, 44, { skin: CB.skin.light, hair: { style: 'spiky', color: '#f1e3b8' }, eyes: 'happy', mouth: 'grin', key: 'drvF' }),
    back: (x, y) => { cbHead(x - 40, y + 10, 36, { skin: CB.skin.dark, hair: { style: 'buzz', color: '#1d1412' }, eyes: 'happy', mouth: 'shout', key: 'bk1' }); cbHead(x + 40, y + 10, 36, { skin: CB.skin.brown, hair: { style: 'ponytail', color: '#2a1a14' }, eyes: 'happy', mouth: 'grin', key: 'bk2' }); } });
  focusAt(cx + 90, FEET - 30, 110, 'car');
  for (let i = 0; i < 4; i++) cbLine([[cx - 380 - i * 30, FEET + 20 + i * 30], [cx - 520 - i * 50, FEET + 20 + i * 30]], { w: 7, c: 'rgba(255,255,255,0.8)' });
  label('ALLE STEIGEN EIN!', 540, 400, 52, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('AUSWÄRTSSPIEL!', 540, 520, 86, inK(lt, au - 0.1, 0.25), { color: CB.yellow, rot: 0.02 });
});
// "Und das ist kein Zufall" + "Forscher haben herausgefunden": the researcher with a magnifier over player cards
scene('research', { z1: 1.0, z2: 1.22, ty: 1000, closeKey: 'drw' }, (p, lt) => {
  setLab(lt);
  const zu = cue(p, 'Zufall'), fo = cue(p, 'Forscher');
  personAt(700, FEET + 150, 0.95, DRW({ eyes: lt > fo ? 'wide' : 'happy', mouth: lt > fo ? 'o' : 'smile', arms: ['point', 'hip'], look: -0.6, lean: -0.05 }));
  cbMagnifier(330 + Math.sin(lt * 2) * 120, 380, 0.9);
  bigTextS('KEIN ZUFALL!', 540 + shake(lt, zu, 8), 760, 96, inK(lt, zu - 0.05, 0.25), { color: '#e0403a', rot: -0.03 });
  label('FORSCHER SAGEN:', 540, 880, 48, inK(lt, fo - 0.1, 0.25), '#ffffff', CB.line, 0.03);
});
// the Bundesliga chart under the floodlights
scene('chart', { z1: 1.0, z2: 1.15, ty: 960, punch: 'ersten' }, (p, lt) => {
  setStadiumNight(lt);
  const bu = cue(p, 'Bundesliga');
  cbChartDE(540, 930, 0.92, clamp((lt - bu + 0.2) / 1.2)); focusAt(540, 900, 260, 'chart');
  cbDefer(() => { const k = inK(lt, cue(p, 'ersten') - 0.1, 0.3); if (k > 0) { ctx.save(); ctx.translate(250, 780); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 130, 70), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 10 }); ctx.lineWidth = 10; ctx.strokeStyle = '#ffd23f'; ctx.beginPath(); ctx.ellipse(0, 0, 150, 90, -0.1, 0, TAU); ctx.stroke(); ctx.restore(); } });
  bigTextS('BUNDESLIGA', 540, 420, 100, inK(lt, bu - 0.1, 0.25), { color: '#fff', rot: -0.03 });
  label('JAN · FEB · MÄR', 540, 530, 50, inK(lt, cue(p, 'ersten') - 0.1, 0.25), JAN, '#fff', 0.03);
});
// "weil sie in der Jugend immer die Größten waren": the old team photo
scene('teamPhoto', { z1: 1.0, z2: 1.15, ty: 960, punch: 'Größten' }, (p, lt) => {
  setCard('#e8dcc8');
  const gr = cue(p, 'Größten');
  cbPhoto(540, 960, 1.0, -0.04 + wig(lt, 2, 0.01), () => {
    const g = ctx.createLinearGradient(0, -330, 0, 250); g.addColorStop(0, '#a8c8e8'); g.addColorStop(1, '#5aa868'); ctx.fillStyle = g; ctx.fillRect(-410, -330, 820, 580);
    [[-300, 0], [-150, 1], [150, 2], [300, 4]].forEach(([x, i]) => personAt(x, 240, 0.5, MATE(i, { eyes: 'happy', mouth: 'smile', arms: ['down', 'down'], noShadow: true })));
    const b = personAt(0, 240, 0.7, FINN_T(6, 10, { age: 'kid', eyes: 'happy', mouth: 'grin', arms: ['hip', 'hip'], noShadow: true }));
    if (lt > gr) { ctx.lineWidth = 10; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.ellipse(b.head[0], b.head[1], b.r * 1.5, b.r * 1.5, 0, 0, TAU * clamp((lt - gr) / 0.4)); ctx.stroke(); }
  });
  focusAt(540, 900, 200, 'photo');
  bigTextS('IMMER DIE GRÖSSTEN', 540, 420, 76, inK(lt, gr - 0.1, 0.25), { color: JAN, rot: -0.03 });
});
// 25: everybody hates January — three grey people, three signs
scene('hateJan', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  setBlueMonday(lt * 0.3); cbRainH(lt, 30, 0.4);
  const di = cue(p, 'Diät'), ge = cue(p, 'Geld'), li = cue(p, 'Licht');
  [[200, 0, di, 'DIÄT'], [540, 1, ge, 'KEIN GELD'], [880, 2, li, 'KAUM LICHT']].forEach(([x, i, t, s], k) => {
    personAt(x, FEET + 200, 0.78, GREY(i, { eyes: lt > t ? 'closed' : 'open', mouth: 'frown', brows: -0.7, arms: ['down', 'down'], look: 0, focus: k === 1 ? 'grey' : undefined }));
    cbDefer(() => labelW(s, x, 820 - k * 40, 40, inK(lt, t - 0.1, 0.25), ['#9be37a', '#ffd23f', '#5a6274'][k], k === 2 ? '#fff' : CB.line, (k - 1) * 0.06));
  });
  bigTextS('ALLE HASSEN JANUAR', 540, 420, 76, inK(lt, cue(p, 'hassen') - 0.1, 0.25), { color: '#c8d0e0', rot: -0.03 });
});
// only you not: the sun breaks through
scene('notYou', { z1: 1.05, z2: 1.3, ty: 960, punch: 'nicht' }, (p, lt) => {
  setSunny(lt);
  finnAt(540, FEET + 130, 1.08, FINN(25, { eyes: 'happy', mouth: 'grin', arms: ['up', 'up'], lean: Math.sin(lt * 4) * 0.05 }));
  sparkRing(540, 760, 320, 8, 20);
  bigTextS('NUR DU NICHT!', 540 + shake(lt, cue(p, 'nicht'), 10), 430, 112, inK(lt, 0.0, 0.25), { color: JAN, rot: -0.03 });
});
// the friends arrive: the door opens on the snow
scene('friends', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  const op = EZ.o3(clamp((lt - 0.15) / 0.5));
  setDoorSnow(lt, op); focusAt(540, 760, 170, 'door');
  [[420, 0], [560, 1], [700, 2]].forEach(([x, i], k) => { const e = EZ.o3(clamp((lt - 0.4 - k * 0.15) / 0.5)); if (e > 0) { const b = personAt(x, FEET + 150 + (1 - e) * 30, 0.78 * (0.8 + 0.2 * e), PAL(i, { eyes: 'happy', mouth: 'shout', arms: k === 1 ? ['high', 'high'] : ['wave', 'front'], focus: 'pals' })); cbBeanie(b.head[0], b.head[1], b.r, 0, ['#ff8fb0', '#3fbfa6', '#ffd23f'][i]); } });
  cbDefer(() => { if (lt > 0.4) bigText('ÜBERRASCHUNG!', 540, 760, 70, inK(lt, 0.5, 0.25), { color: CB.yellow, rot: 0.04 }); });
  label('DEINE FREUNDE', 540, 400, 56, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});
// the cake is the only light: a dark room, faces lit by the candles
scene('cakeLight', { z1: 1.0, z2: 1.22, ty: 980, punch: 'hell' }, (p, lt) => {
  setDarkRoom(lt);
  const he = cue(p, 'hell');
  personAt(230, FEET + 200, 0.75, PAL(0, { eyes: 'happy', mouth: 'smile', arms: ['hug', 'down'], look: 0.7, focus: undefined }));
  personAt(850, FEET + 200, 0.75, PAL(2, { eyes: 'happy', mouth: 'grin', arms: ['down', 'hug'], look: -0.7, focus: undefined }));
  finnAt(540, FEET + 120, 0.9, FINN(25, { eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], hold: (hx, shY) => cbCakeGlow(0, shY + 190, 0.5, lt) }));
  if (lt > he) cbGlow(540, 800, 900 * EZ.o3(clamp((lt - he) / 0.5)), '#ffd78a', 0.35);
  cbSnow(lt, 14, 'cl', { a: 0.4 });
  bigTextS('DAS EINZIGE LICHT', 540, 420, 80, inK(lt, he - 0.15, 0.25), { color: '#ffcf7a', rot: -0.03 });
});
// Blue Monday: commuters in the blue rain, a calendar
scene('blueMonday', { z1: 1.0, z2: 1.15, ty: 1000, punch: 'Blue' }, (p, lt) => {
  setBlueMonday(lt);
  const bl = cue(p, 'Blue'), tr = cue(p, 'traurigste');
  [[260, 0], [800, 1]].forEach(([x, i], k) => { const xx = x + (k ? -1 : 1) * lt * 40; personAt(xx, FEET + 200 + walkY(lt + k, 2, 10), 0.8, GREY(i, { tint: ['#3a5a9a', 0.35], eyes: 'closed', mouth: 'frown', arms: ['up', 'down'], look: 0, focus: 'grey', hold: undefined })); cbUmbrella(xx + 60, FEET - 160, 0.7, '#2a3a6a', 1, 0.1); });
  cbDefer(() => { const k = inK(lt, bl - 0.15, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 700); ctx.scale(0.62 * k, 0.62 * k); cbCal(0, 0, 1, 'MONTAG', '3.', { head: '#2a5ab8' }); ctx.restore(); } });
  bigTextS('BLUE MONDAY', 540 + shake(lt, bl, 8), 420, 106, inK(lt, bl - 0.05, 0.25), { color: '#7fb0ff', rot: -0.03 });
  label('DER TRAURIGSTE TAG', 540, 530, 48, inK(lt, tr - 0.1, 0.25), '#ffffff', '#2a3a6a', 0.03);
});
// a reason to smile: the friends at the table turn and smile at Finn
scene('reason', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Lächeln' }, (p, lt) => {
  setTable(lt);
  const la = cue(p, 'Lächeln');
  cbShape(cbP.rr(100, FEET - 40, 880, 50, 14), '#a8683c', { bb: [FEET - 40, FEET + 10], shade: 6 });
  [[200, 0], [880, 1]].forEach(([x, i]) => personAt(x, FEET + 60, 0.78, PAL(i, { eyes: 'happy', mouth: lt > la ? 'grin' : 'smile', arms: ['front', 'front'], look: x < 540 ? 0.8 : -0.8, focus: undefined })));
  finnAt(540, FEET + 40, 0.88, FINN(25, { eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], red: 0.3 }));
  if (lt > la) cbHearts(540, 700, lt - la, 6);
  bigTextS('EIN GRUND ZUM LÄCHELN', 540, 420, 70, inK(lt, la - 0.15, 0.25), { color: CB.yellow, rot: -0.03 });
});
// that reason is you: the group hug, snow turns to confetti
scene('youAre', { z1: 1.05, z2: 1.25, ty: 980, punch: 'du' }, (p, lt) => {
  setRadial('#ffd6e4', '#ffb8cc'); cbGlow(540, 900, 700, '#ffd9a0', 0.4);
  const du = cue(p, 'du');
  personAt(330, FEET + 170, 0.82, PAL(1, { eyes: 'happy', mouth: 'grin', arms: ['hug', 'up'], lean: 0.08, look: 0.6, focus: 'pals' }));
  personAt(750, FEET + 170, 0.82, PAL(2, { eyes: 'happy', mouth: 'grin', arms: ['up', 'hug'], lean: -0.08, look: -0.6, focus: 'pals' }));
  finnAt(540, FEET + 140, 0.95, FINN(25, { eyes: 'happy', mouth: 'shout', arms: ['hug', 'hug'], lean: Math.sin(lt * 3) * 0.04 }));
  if (lt > du) { cbConfetti('you', 40); flashOver(lt, du, 0.25, 0.6); }
  bigTextS('DAS BIST DU!', 540 + shake(lt, du, 10), 430, 116, inK(lt, du - 0.05, 0.25), { color: JAN, rot: -0.03 });
});
scene('question', { z1: 1.0, ty: 860 }, (p, lt) => {
  setCard('#dce8ff');
  const hi = lt < 1.0 ? Math.floor(lt * 14) % 12 : 0;
  cbMonthGridDE(540, 900, 0.62, hi, clamp(lt / 0.6)); focusAt(540, 860, 150, 'grid');
  cbDefer(() => { bigText('UND DU?', 540, 390, 84, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('WELCHER MONAT?', 540, 500, 80, inK(lt, 0.4, 0.25), { color: CB.yellow, rot: 0.02 }); });
});
