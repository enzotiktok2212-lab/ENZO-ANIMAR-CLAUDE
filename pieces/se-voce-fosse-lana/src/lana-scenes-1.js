// =====================================================================
//  SCENES «Se você fosse… Lana Rhoades» — part 1: the hook → Chicago childhood → 16 (prison) → diner → Los Angeles.
//  scene(name, cam, (p, lt) => …): lt = seconds since the action began; cue(p, 'word') = when that word is said;
//  p.setup = which shot of the action. Nothing explicit anywhere: the industry is told with doors, cameras, contracts.
// =====================================================================
const L2 = (o) => P2(LANA, o);
const pinkName = (str, x, y, s, k, rot = -0.03) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); const w = Math.max(420, cbTextW(str, 80) + 100);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowOffsetY = 14; ctx.shadowBlur = 18; cbShape(cbP.rr(-w / 2, -95, w, 190, 30), '#ffffff', { flat: true, shade: 0, lw: 7 }); ctx.restore();
  cbShape(cbP.rr(-w / 2, -95, w, 190, 30), '#ffffff', { bb: [-95, 95], shade: 6, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -95, w, 190, 30); ctx.clip(); ctx.fillStyle = '#ff4f9a'; ctx.fillRect(-w / 2, -95, w, 52); ctx.restore();
  ctx.beginPath(); ctx.roundRect(-w / 2, -95, w, 190, 30); ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke(); cbText(str, 0, 64, 80, { color: CB.line }); ctx.restore(); };
const plabel = (str, x, y, size, lt, t0, rot = -0.04) => label(str, x, y, size, inK(lt, t0, 0.3), '#ff4f9a', '#ffffff', rot);
function ageFlash(lt, t0) { flashOver(lt, t0, 0.2, 0.6); }

// ---------------------------------------------------------------- the hook: a red carpet → flashes → her name
scene('hook', { fixed: true }, (p, lt) => {
  const tL = cue(p, 'Lana'), tR = cue(p, 'Rhoades'), sh = p.setup, ls = TT - p.st;
  if (sh === 1) {   // «A sua vida…»: a polaroid of a little girl drops onto a table, the camera pushes in
    lRoom('#f4e2ea', '#c9a27a', { pattern: 'dots' }); cbTable(1250, -200, 1300, '#b98a5e');
    const k = EZ.o3(clamp(ls / 0.5)); ctx.save(); ctx.translate(540, lerp(300, 900, k)); ctx.rotate(lerp(-0.6, -0.08, k)); ctx.scale(1.6, 1.6);
    cbShape(cbP.rr(-170, -200, 340, 400, 8), '#ffffff', { bb: [-200, 200], shade: 6, lw: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(-140, -170, 280, 280); ctx.clip(); s5Grad(['#ffd9a0', '#ffb07a'], -170, 110); hum(0, 280, 0.42, P2(LANA_KID, { arms: ['wave', 'down'], eyes: 'happy', mouth: 'grin', focus: null })); ctx.restore();
    cbText('AMARA, 6', 0, 175, 40, { color: '#5a4a3a', stroke: 0 }); ctx.restore(); focusAt(540, 900, 380, 'pol');
  } else if (sh === 2) {   // «se você fosse»: the girl's photo flips — the woman on a red carpet
    s5Grad(['#1a1024', '#2a1838', '#3a2050']); cbSpot(540, -300, 0.7);
    cbShape(cbP.poly([[440, 900], [640, 900], [1100, 2400], [-20, 2400]]), '#c8203a', { bb: [900, 2400], shade: 8, lw: 6 });
    for (const x of [140, 940]) { cbLine([[x, 1100], [x, 1500]], { w: 10, c: '#c9a03a' }); cbShape(cbP.ell(x, 1100, 26, 26), '#e8c14a', { flat: true, shade: 0, lw: 4 }); }
    hum(540, G, 1.05, L2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.2, jump: hopM(ls, 0.05, 30) }));
    for (let i = 0; i < 6; i++) if (mod(lt * 3.3 + i * 0.29, 1) < 0.12) fx(() => cbGlow([100, 980, 200, 900, 60, 1020][i], [700, 760, 1100, 1150, 1400, 1300][i], 180, '#ffffff', 0.95));
  } else {   // «Lana Rhoades»: the name card slams in, paparazzi everywhere
    s5Grad(['#1a1024', '#2a1838', '#3a2050']); cbRays(540, 300, 1200, 1800, 0, 0.18);
    for (let i = 0; i < 4; i++) hum([110, 300, 790, 980][i], G + 60, 0.78, P2(PEOPLE(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'o', flip: i > 1, focus: null, hold: (hx, hy) => cbCamera(hx, hy - 30, 0.55, { flash: mod(lt * 2 + i * 0.3, 1) < 0.15 ? 1 : 0 }) }));
    hum(540, G + 20, 1.05, L2({ arms: lt > tR ? ['hip', 'cheer'] : ['hip', 'wave'], eyes: lt > tR ? 'closed' : 'happy', mouth: 'grin', look: lt > tR ? 0 : -0.5, jump: hopM(lt, tL, 40) }));
    flashPop(ls, 0); if (lt > tL) { flashPop(lt, tL); speedLines(lt, 0.25); }
    fx(() => pinkName('LANA RHOADES', 540, 470, 1, inK(lt, tL - 0.05, 0.3)));
    fx(() => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + lt; cbSparkle(540 + Math.cos(a) * 380, 470 + Math.sin(a) * 170, 24 + 8 * Math.sin(lt * 9 + i)); } });
    focusAt(540, 1000, 520, 'wide');
  }
});

// ---------------------------------------------------------------- 1996: a baby cries
scene('nasce', { z1: 1.1, z2: 1.3, ty: 980 }, (p, lt) => {
  const tY = cue(p, 'mil'), tS = cue(p, 'seis');
  setNursery({}); cbCrib(540, 1240, 1.25, true, {}); focusAt(540, 1080, 300, 'crib');
  hum(280, G, 0.95, P2(MOM_L, { focus: null, arms: lt > tS ? ['cheer', 'hold'] : ['hold', 'hold'], eyes: 'happy', mouth: 'grin', look: 0.6, jump: hopM(lt, tS, 30) }));
  if (mod(lt * 2.2, 1) < 0.7) { ctx.save(); ctx.translate(545, 990); ctx.rotate(-0.08 + Math.sin(lt * 20) * 0.04); cbText('BUÁÁÁ!', 0, 0, 52, { color: '#e0403a', stroke: 9 }); ctx.restore(); }
  for (let i = 0; i < 4; i++) { const k = inK(lt, tY + i * 0.18, 0.25); if (k > 0) { ctx.save(); ctx.translate(250 + i * 190, 470); ctx.scale(k, k); cbShape(cbP.rr(-80, -95, 160, 190, 22), '#ffffff', { bb: [-95, 95], shade: 6, lw: 7 }); cbText('1996'[i], 0, 50, 140, { color: '#ff4f9a' }); ctx.restore(); } }
});
// ---------------------------------------------------------------- the map: near Chicago, USA
scene('chicago', { z1: 0.95, z2: 1.35, ty: 880, wide: true }, (p, lt) => {
  const tC = cue(p, 'Chicago'), tU = cue(p, 'Unidos');
  usMap(lt, { pins: lt > tC ? [US_CHI] : [] }); focusAt(US_CHI[0], US_CHI[1], 280, 'map');
  if (lt > tC) for (let i = 0; i < 3; i++) { const u = mod((lt - tC) * 0.9 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 8; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.arc(US_CHI[0], US_CHI[1] - 20, 20 + u * 140, 0, TAU); ctx.stroke(); ctx.restore(); }
  ylabel('CHICAGO', 640, 560, 76, lt, tC, -0.05);
  if (lt > tU) { const k = inK(lt, tU, 0.3); ctx.save(); ctx.translate(380, 820); ctx.scale(k, k); cbFlagUS(0, 0, 1.1); ctx.restore(); }
});
// ---------------------------------------------------------------- her name: Amara Maple
scene('amara', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const tA = cue(p, 'Amara'), tM = cue(p, 'Maple');
  lRoom('#e6f0fa', '#c9a27a', { pattern: 'stripes' }); windowM(660, 260, 320, 300); lPlant(980, 1240, 1);
  hum(470, G, 1.0, P2(MOM_L, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smile', look: 0.4, hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 0.95, { blanket: '#ffb6d3', bow: '#ff4f9a' }) }));
  cbHearts(420, 880, lt, 6);
  if (lt > tA - 0.05) fx(() => pinkName(lt > tM - 0.05 ? 'AMARA MAPLE' : 'AMARA', 540, 470, 0.9, inK(lt, tA - 0.05, 0.35)));
  if (lt > tM) { ctx.save(); ctx.translate(860, 760); ctx.rotate(Math.sin(lt * 3) * 0.2); cbShape(cbP.smooth([[0, -60], [40, -20], [30, 40], [0, 60], [-30, 40], [-40, -20]]), '#e8452a', { bb: [-60, 60], shade: 6, lw: 5 }); ctx.restore(); ylabel('🍁 MAPLE = BORDO', 760, 650, 40, lt, tM + 0.1, 0.05); }
});
// ---------------------------------------------------------------- the single mother
scene('mae', { z1: 1.0, z2: 1.35, ty: 900 }, (p, lt) => {
  const tS = cue(p, 'sozinha');
  setSuburb(lt);
  hum(560, G, 1.0, P2(MOM_L, { arms: ['hold', 'hold'], eyes: lt > tS ? 'open' : 'happy', mouth: lt > tS ? 'flat' : 'smile', look: -0.3, walk: 0.9, hold: (hx, hy) => s5Bag(hx + 10, hy + 120, 0.8, '#c8a46a') }));
  hum(330, G + 20, 0.66, P2(LANA_KID, { arms: ['hold', 'down'], eyes: 'open', mouth: 'smile', look: 0.6, walk: 0.9, focus: null }));
  if (lt > tS) { const k = inK(lt, tS, 0.3); ctx.save(); ctx.translate(840, 560); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 110, 110), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbText('1', 0, 40, 120, { color: '#ff4f9a' }); ctx.restore(); ylabel('MÃE SOZINHA', 540, 420, 66, lt, tS, -0.04); }
});
// ---------------------------------------------------------------- everyone around the sister; Amara alone in a corner
scene('irma', { z1: 0.95, z2: 1.3, ty: 900, closeKey: 'kid' }, (p, lt) => {
  const tA = cue(p, 'atenção'), tI = cue(p, 'irmã');
  lRoom('#fff0d8', '#b98a5e', { pattern: 'dots' }); lPic(380, 260, 320, 220, (X, Y, WW, HH) => { s5Grad(['#9fd0ff', '#dff2ff'], Y, Y + HH); }); cbSpot(480, -200, lt > tA ? 0.6 : 0);
  hum(480, G, 0.62, P2(SIS, { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', jump: -Math.abs(Math.sin(lt * 6)) * 14, focus: null }));
  hum(300, G, 0.95, P2(MOM_L, { arms: ['hold', 'point'], eyes: 'happy', mouth: 'grin', look: 0.6, focus: null }));
  hum(660, G, 0.9, P2(PEOPLE(0), { arms: ['cheer', 'wave'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true, focus: null }));
  hum(950, G + 40, 0.66, P2(LANA_KID, { arms: ['down', 'down'], eyes: lt > tI ? 'teary' : 'open', mouth: 'frown', brows: 0.7, look: -0.7 }));
  if (lt > tA) cbHearts(480, 900, lt, 8);
  if (lt > tI) { ylabel('A IRMÃ', 470, 420, 66, lt, tI, -0.04); fx(() => { ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#1a1030'; ctx.fillRect(820, 0, 400, H); ctx.restore(); }); }
});
// ---------------------------------------------------------------- invisible: she fades out of the family photo
scene('invisivel', { z1: 1.05, z2: 1.35, ty: 900 }, (p, lt) => {
  const tI = cue(p, 'invisível'), fade = 1 - 0.75 * clamp((lt - tI + 0.2) / 0.6);
  lRoom('#e8e0f4', '#a8907a', { pattern: 'stripes' });
  ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.03); cbShape(cbP.rr(-440, -420, 880, 640, 14), '#7a5a3a', { bb: [-420, 220], shade: 8 }); cbShape(cbP.rr(-400, -380, 800, 560, 6), '#dff2ff', { flat: true, shade: 0, lw: 5 });
  ctx.save(); ctx.beginPath(); ctx.rect(-400, -380, 800, 560); ctx.clip(); s5Grad(['#ffe2b8', '#fff1d6'], -380, 180);
  hum(-170, 560, 0.62, P2(MOM_L, { arms: ['hold', 'down'], eyes: 'happy', mouth: 'grin', focus: null })); hum(30, 560, 0.42, P2(SIS, { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', focus: null }));
  ctx.save(); ctx.globalAlpha = fade; hum(230, 560, 0.44, P2(LANA_KID, { arms: ['down', 'down'], eyes: 'open', mouth: 'flat', focus: null })); ctx.restore();
  ctx.restore(); ctx.restore(); focusAt(540, 760, 420, 'photo');
  if (lt > tI) { stamp('INVISÍVEL', 640, 1180, 80, lt, tI, '#8a5aa8', 0.08); floaters(lt, '?', 680, 900, 900, 3, '#8a5aa8', 60, 'inv'); }
});
// ---------------------------------------------------------------- to be seen: gymnastics
scene('ginastica', { z1: 0.95, z2: 1.35, ty: 880 }, (p, lt) => {
  const tV = cue(p, 'vista'), tG = cue(p, 'ginástica');
  setGym(lt); balanceBeam(140, 940, 1150);
  const flip = lt > tG ? clamp((lt - tG) / 0.7) : 0, jy = flip > 0 && flip < 1 ? -Math.sin(flip * Math.PI) * 260 : 0;
  ctx.save(); ctx.translate(540, 1150 + jy); ctx.rotate(flip * TAU); ctx.translate(-540, -1150);
  hum(540, 1150, 0.82, P2(LANA_GYM, { arms: lt > tV ? ['up', 'up'] : ['wave', 'wave'], eyes: 'happy', mouth: 'grin' })); ctx.restore();
  for (let i = 0; i < 3; i++) hum([100, 300, 980][i], G + 120, 0.7, P2(PEOPLE(i + 1), { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', look: i === 2 ? -0.5 : 0.5, flip: i === 2, focus: null, jump: lt > tG + 0.7 ? hopM(lt, tG + 0.7, 30) : 0 }));
  if (lt > tG + 0.7) { ylabel('10.0', 860, 520, 100, lt, tG + 0.7, 0.06); cbConfetti('gym', 30); }
});
// ---------------------------------------------------------------- and a cheerleader
scene('torcida', { z1: 0.95, z2: 1.35, ty: 880 }, (p, lt) => {
  const tT = cue(p, 'torcida');
  setField(lt);
  for (let i = 0; i < 2; i++) hum([260, 820][i], G, 0.85, P2(LANA_CHEER, { key: 'ch' + i, focus: null, arms: mod(lt * 2 + i * 0.5, 1) < 0.5 ? ['up', 'hip'] : ['hip', 'up'], eyes: 'happy', mouth: 'grin', hair: { style: 'long', side: true, color: ['#c48a3a', '#2a1a12'][i] }, jump: -Math.abs(Math.sin(lt * 5 + i)) * 30 }));
  hum(540, G + 30, 1.0, P2(LANA_CHEER, { arms: lt > tT ? ['cheer', 'cheer'] : ['up', 'hip'], eyes: 'happy', mouth: 'grin', jump: lt > tT ? -Math.abs(Math.sin((lt - tT) * 6)) * 80 : 0,
    hold: (hx, hy) => cbShape(cbP.multi(...[0, 1, 2, 3, 4, 5].map((k) => cbP.ell(hx + Math.cos(k + lt * 8) * 30, hy - 20 + Math.sin(k + lt * 8) * 30, 34, 34))), '#ffd23f', { flat: true, shade: 0, lw: 3 }),
    holdL: (hx, hy) => cbShape(cbP.multi(...[0, 1, 2, 3, 4, 5].map((k) => cbP.ell(hx + Math.cos(k - lt * 8) * 30, hy - 20 + Math.sin(k - lt * 8) * 30, 34, 34))), '#e0403a', { flat: true, shade: 0, lw: 3 }) }));
  if (lt > tT) { ylabel('LÍDER DE TORCIDA', 540, 420, 58, lt, tT, -0.04); cbConfetti('cheer', 40); }
});
// ---------------------------------------------------------------- 16: a gang in Chicago
scene('gangue', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tG = cue(p, 'gangue'), tC = cue(p, 'Chicago');
  setAlley(lt);
  for (let i = 0; i < 3; i++) hum([200, 860, 1030][i], G - 10, 0.92, P2(GANG(i), { arms: i === 0 ? ['cross', 'cross'] : ['hip', 'point'], eyes: 'open', mouth: 'smile', brows: -0.6, look: i === 0 ? 0.5 : -0.5, flip: i > 0, focus: null }));
  hum(540, G + 20, 1.0, P2(LANA_TEEN, { arms: lt > tG ? ['cross', 'hip'] : ['down', 'down'], eyes: 'open', mouth: lt > tG ? 'smile' : 'flat', brows: -0.4, look: 0.2, walk: lt < tG ? 1 : 0 }));
  ylabel('UMA GANGUE', 540, 420, 70, lt, tG, -0.05);
});
// ---------------------------------------------------------------- one whole year locked up (juvenile detention)
scene('presa', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tA = cue(p, 'ano'), tP = cue(p, 'presa'), tJ = cue(p, 'juvenil');
  setCell(lt);
  hum(540, G, 1.0, P2(LANA_JAIL, { arms: lt > tP ? ['up', 'up'] : ['hold', 'hold'], eyes: lt > tP ? 'wide' : 'open', mouth: lt > tP ? 'o' : 'frown', brows: 0.6 }));
  cellBars(lt > tP - 0.1 ? EZ.o3(clamp((lt - tP + 0.1) / 0.3)) : 0); if (lt > tP) flashOver(lt, tP + 0.2, 0.2, 0.5);
  if (lt > tA) fx(() => { const k = inK(lt, tA, 0.3); ctx.save(); ctx.translate(840, 520); ctx.scale(k, k); cbCalendar(0, 0, 0.9, 365, { month: 'DIAS' }); ctx.restore(); });
  ylabel('CENTRO DE DETENÇÃO JUVENIL', 540, 380, 48, lt, tJ, -0.03);
});
// ---------------------------------------------------------------- sixteen, behind bars
scene('grades', { z1: 1.2, z2: 1.5, ty: 860 }, (p, lt) => {
  const tD = cue(p, 'Dezesseis'), tG = cue(p, 'grades');
  setCell(lt); fx(() => { ctx.save(); ctx.fillStyle = 'rgba(10,20,40,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); });
  hum(540, G, 1.05, P2(LANA_JAIL, { arms: ['hold', 'hold'], eyes: 'teary', mouth: 'wavy', brows: 0.8, look: 0.1 }));
  cellBars(1); cbRays(780, 360, 400, 1400, 0.1, 0.16);
  if (lt > tD) fx(() => bigText('16', 540, 520, 220, inK(lt, tD, 0.3), { rot: -0.06 }));
  if (lt > tG) { ctx.save(); ctx.globalAlpha = 0.5; cbText('💧', 600, 1000 + mod(lt * 300, 200), 40, { color: '#7ab8ff', stroke: 0 }); ctx.restore(); }
});
// ---------------------------------------------------------------- the diner: a waitress to pay the bills
scene('garconete', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tG = cue(p, 'garçonete'), tC = cue(p, 'contas');
  setDiner(lt);
  hum(220, G - 10, 0.9, P2(PEOPLE(3), { arms: ['point', 'hold'], eyes: 'open', mouth: 'o', look: 0.6, focus: null, hold: (hx, hy) => cbMug(hx + 10, hy - 30, 0.6, lt) }));
  hum(560, G + 10, 1.0, P2(LANA_WAIT, { arms: ['hold', 'up'], eyes: 'happy', mouth: 'smile', walk: lt < tG ? 1.1 : 0, look: -0.3,
    hold: (hx, hy) => { cbShape(cbP.ell(hx, hy - 20, 110, 18), '#c9d2da', { flat: true, shade: 0, lw: 4 }); cbMug(hx - 40, hy - 50, 0.5, lt, '#ffffff'); cbShape(cbP.poly([[hx + 10, hy - 30], [hx + 80, hy - 30], [hx + 60, hy - 80]]), '#e8a84a', { flat: true, shade: 0, lw: 3 }); } }));
  if (lt > tC) { cbWallet(880, 620, 1, lt); fx(() => moneyTag(820, 470, 0.8, 7, inK(lt, tC, 0.3), { pre: 'US$ ', count: clamp((lt - tC) / 0.6) })); }
  ylabel('GARÇONETE', 540, 400, 66, lt, tG, -0.05);
});
// ---------------------------------------------------------------- she wants more
scene('mais', { z1: 1.05, z2: 1.45, ty: 880 }, (p, lt) => {
  const tM = cue(p, 'mais'), tU = cue(p, 'Muito');
  s5Grad(['#ff8a5a', '#ffb07a', '#ffd9a0']); lSkyline(1250, '#7a4a6a', '#ffe28a', 'mais', 700); s5Ground(1250, '#5a4a58', '#3a3240', {});
  cbShape(cbP.rr(160, 180, 760, 420, 16), '#1b1424', { flat: true, shade: 0, lw: 7 }); lNeon('HOLLYWOOD?', 540, 430, 96, '#ffd23f', lt); for (let i = 0; i < 12; i++) cbSparkle(200 + i * 62, 220 + (i % 2) * 340, 12 + 6 * Math.sin(lt * 6 + i));
  hum(540, G, 1.0, P2(LANA_WAIT, { arms: lt > tU ? ['up', 'up'] : ['hold', 'down'], eyes: lt > tM ? 'wide' : 'open', mouth: lt > tU ? 'grin' : 'o', look: 0, _tilt: -0.08 }));
  if (lt > tM) { const n = lt > tU ? 6 : 3; for (let i = 0; i < n; i++) ylabel('MAIS', [200, 880, 260, 820, 540, 540][i], [700, 760, 980, 1020, 640, 1500][i], 54, lt, tM + i * 0.12, (i % 2 ? 0.1 : -0.1)); }
});
// ---------------------------------------------------------------- 19: off to Los Angeles (the map + the city)
scene('losangeles', { z1: 0.95, z2: 1.3, ty: 880, wide: true }, (p, lt) => {
  const tA = cue(p, 'Angeles'), tV = cue(p, 'vai');
  if (p.setup === 1) { usMap(lt, { pins: lt > tA ? [US_CHI, US_LA] : [US_CHI], route: clamp((lt - tV) / Math.max(0.4, tA - tV)) }); focusAt(420, 820, 380, 'map'); ylabel('LOS ANGELES', 300, 1080, 64, lt, tA, 0.04); }
  else { setLA(lt); hum(540, G, 1.0, L2({ arms: ['hold', 'wave'], eyes: 'happy', mouth: 'grin', walk: 1, look: 0.3, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.9, '#ff4f9a') })); ylabel('LOS ANGELES', 540, 420, 70, lt, 0, -0.04); }
});
// ---------------------------------------------------------------- she enters the adult industry: a dark «+18» door
scene('industria', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tE = cue(p, 'entra'), tA = cue(p, 'adulta'), open = clamp((lt - tE + 0.2) / 0.5);
  s5Grad(['#120c1a', '#1f1428', '#2a1a36']); s5Ground(1240, '#2a2030', '#140c18', {});
  cbShape(cbP.rr(330, 360, 420, 900, 10), '#0a0a10', { flat: true, shade: 0, lw: 8 }); cbGlow(540, 800, 400 * open, '#ff3a8a', 0.5 * open);
  ctx.save(); ctx.translate(330, 360); ctx.scale(1 - open * 0.75, 1); cbShape(cbP.rr(0, 0, 420, 900, 8), '#3a2a44', { bb: [0, 900], shade: 10, lw: 7 }); cbShape(cbP.ell(370, 470, 18, 18), '#e8c14a', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  cbShape(cbP.rr(420, 230, 240, 110, 16), '#e0303a', { flat: true, shade: 0, lw: 6 }); cbText('+18', 540, 312, 80, { color: '#ffffff', stroke: 0 }); cbGlow(540, 285, 200, '#ff3a3a', 0.4);
  hum(lerp(540, 600, open), G, 1.0, L2({ arms: ['hold', 'down'], eyes: lt > tA ? 'open' : 'open', mouth: lt > tA ? 'flat' : 'smile', look: 0.3, walk: lt > tE && lt < tE + 1 ? 0.8 : 0, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.9, '#ff4f9a') }));
  ylabel('INDÚSTRIA ADULTA', 540, 1560, 60, lt, tA, 0.03);
});
// ---------------------------------------------------------------- the new name: a badge «LANA RHOADES» over «AMARA»
scene('novonome', { z1: 1.0, z2: 1.4, ty: 880 }, (p, lt) => {
  const tL = cue(p, 'Lana'), tR = cue(p, 'Rhoades');
  setDressing(lt);
  hum(540, G, 1.02, L2({ arms: lt > tR ? ['hip', 'wave'] : ['hold', 'hip'], eyes: 'happy', mouth: lt > tL ? 'grin' : 'smile', look: -0.2, jump: hopM(lt, tR, 26) }));
  fx(() => { pinkName('AMARA', 540, 470, 0.85, 1 - clamp((lt - tL + 0.1) / 0.25) * 0.0); if (lt > tL - 0.1) { const u = clamp((lt - tL + 0.1) / 0.3); ctx.save(); ctx.globalAlpha = u; cbLine([[330, 520], [750, 430]], { w: 16, c: '#e0303a' }); ctx.restore(); } });
  if (lt > tL) fx(() => pinkName('LANA RHOADES', 540, 640, 0.95, inK(lt, tL, 0.3), 0.04));
});
// ---------------------------------------------------------------- fast… too fast: the stopwatch spins, flashes everywhere
scene('rapido', { z1: 1.0, z2: 1.4, ty: 880 }, (p, lt) => {
  const tR = cue(p, 'rápido'), tD = cue(p, 'demais');
  setStudio(lt); speedLines(lt, lt > tD ? 0.45 : 0.2);
  cbStopwatch(540, 520, 1.3, lt * (lt > tD ? 22 : 8));
  hum(540, G, 1.0, L2({ arms: ['up', 'hip'], eyes: lt > tD ? 'wide' : 'happy', mouth: lt > tD ? 'o' : 'grin', look: Math.sin(lt * 9) * 0.6 }));
  for (let i = 0; i < 6; i++) if (mod(lt * 4 + i * 0.23, 1) < 0.1) fx(() => cbGlow([120, 960, 220, 860, 60, 1020][i], [800, 760, 1100, 1150, 1300, 1400][i], 160, '#ffffff', 0.9));
  if (lt > tD) { ylabel('RÁPIDO DEMAIS', 540, 300, 66, lt, tD, -0.05); }
});
