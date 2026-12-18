// =====================================================================
//  REVISION (loaded last, so these scenes replace the first version): the women are shown IN PROFILE where the shape
//  matters (the natural curve of the glutes, hips, the lower back), and every place has DEPTH — small people walking far
//  behind, a light haze over the background, blurred pieces right in front of the lens.
// =====================================================================
const SIDE = (P, o) => o;   // (readability)
function bmBackWalkers(lt, y, n = 4, seed = 1, s = 0.42, list) {   // small people crossing far behind, in profile
  const L = list || [MOCA, HOMEM(0), JU, HOMEM(2), MULHER, HOMEM(1)];
  for (let i = 0; i < n; i++) { const R = RNG('bw' + seed + i), dir = R.r(0, 1) < 0.5 ? 1 : -1, sp = R.r(50, 90), x = mod(R.r(0, 1600) + dir * lt * sp, 1600) - 260;
    bmSide(x, y + R.r(-20, 20), s * R.r(0.9, 1.1), L[i % L.length], { walk: 0.9, f: dir, phase: R.r(0, 6), focus: null, noShadow: false }); }
}
const bmDepth = (y0, y1, col) => bmHaze(y0, y1, col || 'rgba(255,255,255,0.28)');
// ---------------------------------------------------------------- HOOK
scene('bmHook', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the boardwalk: she walks past in profile, his whole body turns after her; his girlfriend notices
    setBeach(lt); bmBackWalkers(lt, G - 170, 4, 1, 0.4); bmDepth(G - 600, G - 120);
    const u = clamp(ls / 1.4);
    hum(420, G + 40, 0.98, BM(JU, { arms: [[0.7, -2.3], 'down'], lean: sw(lt, 3, 0.04), mouth: ls > 0.8 ? 'frown' : 'smile', eyes: ls > 0.8 ? 'narrow' : 'open', look: ls > 0.8 ? 0.5 : 0, focus: null }));
    hum(640, G + 40, 1.0, BM(RAFA_BEACH, { arms: [[0.3, -0.4], [0.3 + u * 0.4, -0.4]], lean: lerp(0.08, -0.16, u), mouth: 'o', eyes: 'wide', look: turnHead(1 - u), tilt: lerp(0.1, -0.12, u) }));
    bmSide(lerp(1000, 160, u), G + 140, 1.1, MOCA_BEACH, { walk: 0.85, f: -1, mouth: 'smile', focus: 'moca', hairWind: 4 });
    if (ls > 0.8) fx(() => cbExcl(450, 700, 1.2, ls, 0.8)); bmFore('palm', lt);
  } else {   // close on him; her profile walking away out of focus in front
    setBeach(lt); bmDepth(G - 600, G - 120);
    hum(540, G + 40, 1.1, BM(RAFA_BEACH, { arms: [[2.4 + sw(lt, 6, 0.1), 0.6], [0.4, -2.4]], lean: -0.1 + sw(lt, 4, 0.04), mouth: 'o', eyes: 'wide', look: -0.4, jump: hopM(ls, 0.05, 40, 0.3) }));
    ctx.save(); ctx.filter = 'blur(5px)'; bmSide(lerp(300, -80, clamp(ls / 1.6)), G + 330, 1.45, MOCA_BEACH, { walk: 0.85, f: -1, focus: null }); ctx.restore();
    epBig('POR QUÊ?', 540, 470, 120, inK(ls, bmT(p, 'bumbum') - 0.1, 0.3), '#e0403a'); speedLines(lt, 0.12, '#ffffff');
  }
});
// ---------------------------------------------------------------- «Eles viram o pescoço… | na rua, | na praia, | na academia.»
scene('bmLugares', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the street: she walks past in profile in front of him, his neck turns
    setModernStreet(lt); bmBackWalkers(lt, G - 150, 3, 2, 0.4); bmDepth(G - 700, G - 100);
    const u = EZ.io(clamp(ls / 1.6));
    hum(560, G + 20, 0.95, BM(RAFA, { arms: [[0.2, -0.3], [0.9, -2.3]], lean: lerp(0, -0.18, u), mouth: 'o', eyes: 'wide', look: turnHead(1 - u), tilt: lerp(0.15, -0.2, u) }));
    bmSide(lerp(1000, 120, clamp(ls / 2.4)), G + 150, 1.12, MOCA, { walk: 0.85, f: -1, mouth: 'smile', focus: 'moca' });
    bmL('SEM NEM PERCEBER', inK(ls, bmT(p, 'sem'), 0.3), { bg: '#ffffff' }); bmFore('pole', lt);
  } else if (P === 1) {   // NA RUA: she walks away in the background, he walks into a lamp post looking back at her
    setStreetClose(lt); const hit = 0.45, u = clamp(ls / hit);
    bmSide(lerp(240, 60, clamp(ls / 1)), G - 120, 0.6, MOCA, { walk: 0.85, f: -1, focus: null }); bmDepth(G - 700, G - 60);
    ctx.save(); ctx.translate(shake(ls, hit, 18, 6), 0);
    cbLine([[700, G + 40], [700, 300]], { w: 30, c: '#4a5060' }); cbShape(cbP.rr(640, 260, 120, 60, 20), '#4a5060', { flat: true, shade: 0, lw: 5 });
    hum(lerp(380, 610, u), G + 40, 1.0, BM(RAFA, { walk: ls < hit ? 1.0 : 0, arms: ls < hit ? ['swing', 'swing'] : [armHead, [2.2, 0.3]], lean: ls < hit ? 0.05 : -0.25, mouth: ls < hit ? 'smile' : 'o', eyes: ls < hit ? 'open' : 'closed', look: -0.6, jump: hopM(ls, hit, 30, 0.25) }));
    if (ls > hit) cbSparks(680, 560, lt, hit, 10);
    ctx.restore(); bmL('NA RUA', pin(p, 0.3));
  } else if (P === 2) {   // NA PRAIA: she walks by in profile, the ice cream slides off his cone
    setBeach(lt); bmDepth(G - 600, G - 120); const drop = clamp((ls - 0.25) / 0.4);
    bmSide(lerp(900, 380, clamp(ls / 0.9)), G - 20, 0.85, MOCA_BEACH, { walk: 0.85, f: -1, focus: null });
    hum(720, G + 60, 1.0, BM(RAFA_BEACH, { arms: [[0.9, -1.6], 'down'], lean: -0.12, mouth: 'o', eyes: 'wide', look: -0.6, hold: (hx, hy) => { cbIceCream(hx, hy + 40, 1.2, '#ff9fb5', { scoops: drop < 0.05 ? 2 : 1 }); } }));
    if (drop > 0) cbShape(cbP.ell(lerp(760, 780, drop), lerp(1020, G + 40, EZ.i2(drop)), 40, 34), '#ff9fb5', { bb: [980, G + 60], shade: 6, lw: 5 });
    bmL('NA PRAIA', pin(p, 0.3), { bg: '#5bc0ff' }); bmFore('palm', lt);
  } else {   // NA ACADEMIA: she squats in profile in the background, the dumbbell lands on his foot
    setGym(lt); const drop = clamp((ls - 0.3) / 0.25), sq = 0.5 - 0.5 * Math.cos(lt * 5);
    bmSide(330, G - 40, 0.85, MOCA_GYM, { f: 1, legF: 0.9 * sq, kneeF: 1.6 * sq, legB: 0.9 * sq, kneeB: 1.6 * sq, jump: 120 * sq, lean: 0.45 * sq, arms: [[1.5, 0.1], [1.5, 0.1]], focus: null, mouth: 'smile' });
    hum(700, G + 60 + hopM(ls, 0.55, 60, 0.4), 1.0, BM(RAFA_GYM, { arms: drop < 1 ? [[2.0, -1.8], 'down'] : [armHead, [2.4, 0.4]], lean: drop < 1 ? -0.1 : 0.15, mouth: drop < 1 ? 'o' : 'shout', eyes: drop < 1 ? 'wide' : 'closed', look: -0.6 }));
    n2Dumbbell(lerp(660, 740, drop), lerp(840, G + 30, EZ.i2(drop)), 1.4, drop * 2); if (drop >= 1) cbSparks(740, G + 20, lt, 0.55, 10);
    bmL('NA ACADEMIA', pin(p, 0.3), { bg: '#ff8fb0' }); bmFore('gym', lt);
  }
});
// ---------------------------------------------------------------- the only primate: man and chimp side by side IN PROFILE
scene('bmPrimata', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {
    setStudio(lt, '#e8f4ec'); const a = Math.sin(ls * 2.4) * 0.3;
    hum(540, G + 40, 1.05, BM(RAFA, { arms: [[1.5 + a, -1.2], 'hip'], lean: 0.06 + sw(lt, 3, 0.04), mouth: 'smirk', eyes: 'narrow', look: 0.3 }));
    ctx.save(); ctx.translate(760 + a * 120, 800); ctx.lineWidth = 22; ctx.strokeStyle = '#6a4a2a'; ctx.beginPath(); ctx.moveTo(60, 60); ctx.lineTo(180, 180); ctx.stroke(); cbShape(cbP.ell(0, 0, 110, 110), 'rgba(190,230,255,0.5)', { flat: true, shade: 0, lw: 12 }); ctx.restore();
    bmL('DETALHE ESTRANHO', pin(p, 0.3), { bg: '#ffffff' }); bmFore('plant', lt);
  } else if (P === 1) {   // profile: the human glutes vs the chimp; a glow on the man's
    setForest(lt); bmDepth(G - 800, G - 100, 'rgba(220,240,220,0.3)');
    bmSide(380, G + 40, 1.02, RAFA, { arms: [[0.1, 0.2], [0.2, 0.25]], mouth: 'smile', eyes: 'happy', f: 1 }); cbGlow(320, G - 330, 120 + 20 * Math.sin(lt * 5), '#ffd23f', 0.5);
    n2Monkey(780, G + 40, 1.3, lt, { flip: true, jump: Math.sin(lt * 5) * 8 });
    bmL('O ÚNICO PRIMATA', inK(ls, bmT(p, 'único'), 0.3), { bg: '#3fae5a', fg: '#ffffff' }); bmMark(380, 700, 0.9, inK(ls, bmT(p, 'bumbum'), 0.3), true); bmFore('plant', lt);
  } else {
    setForest(lt); bmDepth(G - 800, G - 100, 'rgba(220,240,220,0.3)');
    n2Monkey(540, G + 40, 1.7, lt, { flip: mod(ls, 0.8) < 0.4, jump: -Math.abs(Math.sin(lt * 7)) * 20 });
    bmL('QUASE NADA', inK(ls, bmT(p, 'quase'), 0.3), { bg: '#ffffff' }); bmMark(800, 700, 0.9, inK(ls, bmT(p, 'tem'), 0.3), false); bmFore('plant', lt);
  }
});
// ---------------------------------------------------------------- walking & running, in profile (the march of progress)
scene('bmAndar', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {
    setSavanna(lt); bmDepth(G - 700, G - 100, 'rgba(255,240,210,0.35)'); const u = clamp(ls / 3.2);
    for (let i = 0; i < 4; i++) { const k = i / 3; bmSide(140 + i * 250 + u * 110, G + 40, lerp(0.8, 1.0, k), i < 3 ? CAVE(i * 2) : RAFA, { walk: 0.8, phase: i, lean: lerp(0.75, 0, k), legF: lerp(0.3, 0, k), kneeF: lerp(0.5, 0, k), kneeB: lerp(0.5, 0, k), mouth: i === 3 ? 'smile' : 'o', focus: i === 3 ? 'rafa' : null }); }
    bmL('EM DOIS PÉS', inK(ls, bmT(p, 'andar'), 0.3), { bg: '#ffffff' }); bmFore('grass', lt);
  } else {
    setSavanna(lt); bmDepth(G - 700, G - 100, 'rgba(255,240,210,0.35)'); const u = clamp(ls / 1.7);
    bmAntelope(lerp(700, 1100, u), G + 30, 0.9, lt);
    bmSide(lerp(160, 620, u), G + 40, 1.0, CAVE_M, { walk: 1.6, run: true, mouth: 'o', eyes: 'wide' }); cbGlow(lerp(160, 620, u) - 20, G - 310, 110, '#ffd23f', 0.45);
    s5Smoke(lerp(100, 560, u), G + 20, lt, 4, 0.8, '#e8c890', 0.5); speedLines(lt, 0.14, '#ffffff');
    bmL('E CORRER!', pin(p, 0.3), { bg: '#e0403a', fg: '#ffffff' }); bmFore('grass', lt);
  }
});
// ---------------------------------------------------------------- gluteus: a squat in profile, then the sprint
scene('bmGluteo', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {
    setGym(lt); const sq = 0.5 - 0.5 * Math.cos(lt * 4);
    bmSide(500, G + 40, 1.08, RAFA_GYM, { legF: 0.9 * sq, kneeF: 1.6 * sq, legB: 0.9 * sq, kneeB: 1.6 * sq, jump: 120 * sq, lean: 0.45 * sq, arms: [[1.5, 0.1], [1.5, 0.1]], mouth: 'grin', eyes: 'happy' });
    cbGlow(440, G - 300 + 120 * sq, 150, '#ffd23f', 0.6); fx(() => cbSparkle(380, 1000, 30));
    bmL('GLÚTEO MÁXIMO', inK(ls, bmT(p, 'glúteo'), 0.3), { bg: '#e0403a', fg: '#ffffff' }); bmL('O MAIOR MÚSCULO DO CORPO', inK(ls, bmT(p, 'maior'), 0.3), { y: 640, size: 46, bg: '#ffd23f' }); bmFore('gym', lt);
  } else {
    setSavanna(lt); bmDepth(G - 700, G - 100, 'rgba(255,240,210,0.35)'); const u = clamp(ls / 3.8), x = lerp(260, 760, u);
    bmSide(x, G + 40, 1.0, RAFA_GYM, { walk: 1.5, run: true, mouth: 'smile' }); cbGlow(x - 30, G - 310, 110, '#ffd23f', 0.5);
    for (let i = 0; i < 3; i++) { const q = mod(lt * 2.2 + i / 3, 1), ax = x - 150 - q * 240; ctx.save(); ctx.globalAlpha = 1 - q; cbLine([[ax, G - 310], [ax + 120, G - 310]], { w: 14, c: '#e0403a' }); cbShape(cbP.poly([[ax + 150, G - 310], [ax + 110, G - 340], [ax + 110, G - 280]]), '#e0403a', { flat: true, shade: 0, lw: 0 }); ctx.restore(); }
    bmL('TE MANTÉM EM PÉ', inK(ls, bmT(p, 'mantém'), 0.3), { bg: '#ffffff' }); bmL('E TE EMPURRA', inK(ls, bmT(p, 'empurra'), 0.3), { y: 640, size: 52 }); bmFore('grass', lt);
  }
});
// ---------------------------------------------------------------- women: the profile shows the hips and the curve
scene('bmMulheres', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  lRoom('#fbe2ec', '#d88aa8', { pattern: 'panel', boards: false });
  if (P === 0) {   // she walks in, stops in profile, hand on the hip, hair swings
    const u = EZ.o3(clamp(ls / 0.9)), walking = u < 1;
    bmSide(lerp(1000, 520, u), G + 40, 1.08, MULHER, { walk: walking ? 0.85 : 0, f: -1, arms: walking ? null : [[0.1, 0.2], [0.9, -1.9]], mouth: 'smile', eyes: 'happy', lean: walking ? 0 : -0.04 });
    bmL('NAS MULHERES', pin(p, 0.3), { bg: '#ff8fb0' }); bmFore('plant', lt);
  } else if (P === 1) {   // the oestrogen molecules fly to her hips
    const h = bmSide(560, G + 40, 1.08, MULHER, { f: -1, arms: [[0.1, 0.2], [0.9, -1.9]], mouth: 'o', eyes: 'open' });
    bmMolecules(-120, 500, 600, G - 330, clamp(ls / 1.6), '#ffd23f', 6, 1);
    bmL('ESTROGÊNIO', inK(ls, bmT(p, 'estrogênio'), 0.3), { bg: '#ffd23f' }); bmFore('plant', lt);
  } else {   // the gold glow settles on the hips, the thighs and the glutes, one word at a time
    const g2 = 0.5 + 0.5 * Math.sin(lt * 5);
    bmSide(520, G + 40, 1.12, MULHER, { f: -1, arms: [[0.1, 0.2], [0.9, -1.9]], mouth: 'smile', eyes: 'happy', lean: sw(lt, 2, 0.03) });
    for (const [w, x, y] of [['quadril', 540, G - 360], ['coxas', 520, G - 230], ['bumbum', 600, G - 330]]) { const k = clamp((ls - bmT(p, w)) / 0.3); if (k > 0) cbGlow(x, y, 140 + 30 * g2, '#ffd23f', 0.45 * k); }
    [['QUADRIL', 'quadril', 480], ['COXAS', 'coxas', 600], ['BUMBUM', 'bumbum', 720]].forEach(([s2, w, y], i) => bmL(s2, inK(ls, bmT(p, w), 0.3), { x: 540 + (i - 1) * 60, y, size: 54, bg: i === 2 ? '#ffd23f' : '#ffffff', rot: i % 2 ? 0.03 : -0.04 })); bmFore('plant', lt);
  }
});
// ---------------------------------------------------------------- men: the fat goes to the belly (profile, it inflates)
scene('bmHomens', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {
    lRoom('#dce8f8', '#6a8ac8', { pattern: 'panel', boards: false }); const inf = EZ.back(clamp((ls - 1.4) / 0.5));
    bmSide(520, G + 40, 1.06, RAFA, { belly: 0.9 * inf, arms: inf > 0 ? [[0.6, -1.2], [0.9 + sw(lt, 8, 0.2), -1.4]] : null, mouth: inf > 0 ? 'o' : 'smile', eyes: inf > 0 ? 'wide' : 'open', lean: -0.06 * inf });
    bmMolecules(1200, 500, 600, G - 300, clamp(ls / 1.4), '#5bc0ff', 6, 3);
    bmL('TESTOSTERONA', inK(ls, bmT(p, 'testosterona'), 0.3), { bg: '#5bc0ff' }); bmL('PRA BARRIGA', inK(ls, bmT(p, 'barriga'), 0.3), { y: 640, size: 52, bg: '#ffffff' }); bmFore('plant', lt);
  } else {   // side by side in profile: hers on the hips, his on the belly
    setStudio(lt, '#f4f0e8');
    bmSide(330, G + 40, 0.98, MULHER, { f: 1, mouth: 'smile', arms: [[0.1, 0.2], [0.9, -1.9]], focus: 'mulher' }); cbGlow(260, G - 320, 120, '#ffd23f', 0.5);
    bmSide(760, G + 40, 0.98, RAFA, { f: -1, belly: 0.8, mouth: 'o', arms: [[0.2, 0.2], [0.6, -1.3]], focus: null }); cbGlow(700, G - 290, 120, '#a8acb8', 0.5);
    fx(() => { const k = inK(ls, bmT(p, 'igual') - 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 900); ctx.scale(k, k); cbText('≠', 0, 40, 200, { color: '#e0403a', stroke: 12 }); ctx.restore(); });
    bmL('QUADRIL', pin(p, 0.3), { x: 300, y: 520, size: 50, bg: '#ffd23f' }); bmL('BARRIGA', pin(p, 0.3), { x: 780, y: 520, size: 50, bg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- the reserve (the payoff panel: pregnant, in profile)
{
  const _r = SCENES.bmReserva;
  scene('bmReserva', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
    if (p.panel !== 3) return _r(p);
    const ls = PT(p); lRoom('#fbe2ec', '#d88aa8', { pattern: 'panel', boards: false });
    bmSide(480, G + 40, 1.08, MULHER, { f: 1, belly: 1, arms: [[0.4, -0.9], [0.7, -1.2]], mouth: 'smile', eyes: 'happy', lean: -0.08 });
    cbHearts(520, 700, lt, 4); bmBattery(840, 900, 0.5, 1); bmL('A GRAVIDEZ', pin(p, 0.25), { bg: '#ff8fb0' }); bmFore('plant', lt);
  });
}
// ---------------------------------------------------------------- the ancestors' signal (profile by the fire)
scene('bmSinal', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {
    setSavanna(lt, { night: true }); bmCampfire(lt, 540);
    for (let i = 0; i < 3; i++) bmSide(80 + i * 140, G - 60, 0.6, CAVE(i), { f: 1, mouth: 'smile', focus: null, arms: [[0.9 + sw(lt, 5, 0.1, i), -0.4], [0.6, -0.6]] });
    bmSide(860, G + 40, 1.05, CAVE_F, { f: -1, mouth: 'smile', eyes: 'happy', arms: [[0.1, 0.2], [0.9, -1.9]], focus: 'cavef' }); cbGlow(900, G - 320, 160, '#ffd27a', 0.35);
    const k = EZ.o3(clamp((ls - bmT(p, 'sinal') + 0.6) / 0.6)); if (k > 0) bmSil(540, 760 - k * 40, 0.7, 0.7, { glow: k, c: '#ffe9a0' });
    bmL('NOSSOS ANCESTRAIS', inK(ls, bmT(p, 'ancestrais'), 0.3), { bg: '#ffffff' }); bmL('UM SINAL', inK(ls, bmT(p, 'sinal'), 0.3), { y: 640, size: 66, bg: '#ffd23f' }); bmFore('rock', lt, { blur: 5 });
  } else if (P === 1) {   // she walks past the fire in profile, he freezes, hearts
    setSavanna(lt, { night: true }); bmCampfire(lt, 900);
    hum(300, G + 40, 1.0, BM(CAVE_M, { arms: [[0.4, -0.5], [1.6, -0.3]], lean: -0.1, mouth: 'o', eyes: 'wide', look: 0.6, jump: hopM(ls, 0.2, 40, 0.3) }));
    bmSide(lerp(860, 600, clamp(ls / 1.6)), G + 60, 1.02, CAVE_F, { walk: 0.8, f: -1, mouth: 'smile', focus: null });
    cbHearts(300, 700, lt, 4); bmL('SEM PALAVRAS', pin(p, 0.3), { bg: '#ffffff' }); bmFore('rock', lt, { blur: 5 });
  } else {
    setSavanna(lt, { night: true }); bmCampfire(lt, 200);
    bmSide(640, G + 40, 1.1, CAVE_F, { f: -1, arms: [[0.1, 0.2], [0.9, -1.9]], mouth: 'smile', eyes: 'happy' }); cbGlow(680, G - 330, 170, '#ffd27a', 0.4);
    bmL('TEM SAÚDE', inK(ls, bmT(p, 'saúde') - 0.1, 0.3), { x: 360, y: 520, bg: '#ffffff' }); bmMark(640, 520, 0.6, inK(ls, bmT(p, 'saúde'), 0.3), true);
    bmL('TEM RESERVA', inK(ls, bmT(p, 'reserva') - 0.1, 0.3), { x: 360, y: 660, bg: '#ffffff' }); bmMark(660, 660, 0.6, inK(ls, bmT(p, 'reserva'), 0.3), true); bmFore('rock', lt, { blur: 5 });
  }
});
// ---------------------------------------------------------------- the 45° curve measured ON her profile
{
  const _c = SCENES.bmCurva;
  scene('bmCurva', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
    if (p.panel !== 2) return _c(p);
    const ls = PT(p); setDark('#141830', '#22284a'); cbSpot(560, -200, 0.8);
    const s = 1.15, x = 600, h = bmSide(x, G + 40, s, MULHER, { f: 1, arms: [[0.15, 0.2], [0.5, -0.6]], mouth: 'smile', eyes: 'open' });
    const k = clamp((ls - bmT(p, '45') + 0.6) / 0.8), px = x - 40 * s, py = h.hip[1] - 115 * s;
    ctx.save(); ctx.globalAlpha = clamp(ls * 3); cbShape(() => { ctx.moveTo(px, py); ctx.arc(px, py, 170, Math.PI * 0.5, Math.PI * 1.0); ctx.closePath(); }, 'rgba(255,210,63,0.3)', { flat: true, shade: 0, lw: 5, c: '#ffd23f' }); ctx.restore();
    const a = Math.PI * 0.5 + Math.PI * 0.25 * EZ.o3(k); cbLine([[px, py], [px, py + 190]], { w: 8, c: '#ffd23f' }); cbLine([[px, py], [px + Math.cos(a) * 190, py + Math.sin(a) * 190]], { w: 8, c: '#ffd23f' });
    if (k > 0.4) cbText(Math.round(45 * EZ.o3(k)) + '°', px - 150, py + 230, 80, { color: '#ffd23f' });
    bmL('A CURVA EXATA', inK(ls, bmT(p, 'curva'), 0.3), { y: 400, bg: '#ffd23f' });
  });
}
// ---------------------------------------------------------------- balance (pregnant, in profile)
scene('bmEquilibrio', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0 || P === 1) {
    lRoom('#e8f4ec', '#8ac8a0', { pattern: 'panel', boards: false }); cbLine([[100, G + 40], [980, G + 40]], { w: 14, c: '#e0a040' });
    const steady = P === 1 ? 1 : clamp((ls - 1.6) / 0.6), wob = Math.sin(lt * 6) * 0.14 * (1 - steady);
    const h = bmSide(520, G + 40, 1.1, MULHER, { f: 1, belly: 1, lean: -0.06 + wob, arms: [[1.1 - wob * 3, 0.3], [1.1 + wob * 3, 0.3]], mouth: steady > 0.5 ? 'smile' : 'o', eyes: steady > 0.5 ? 'happy' : 'wide' });
    if (steady > 0) { ctx.save(); ctx.globalAlpha = steady; cbLine([[480, G - 620], [462, G - 500], [470, G - 400], [455, G - 330]], { w: 12, c: '#3fd25a', curve: true }); ctx.restore(); }
    bmL(P === 0 ? 'SE EQUILIBRAR' : 'O PESO DA GRAVIDEZ', pin(p, 0.3), { bg: '#ffffff' }); bmFore('plant', lt);
  } else {
    setStudio(lt, '#e8f4ec');
    for (let i = 0; i < 8; i++) { const k = clamp((ls - i * 0.08) / 0.3); cbShape(cbP.rr(480 + Math.sin(i * 0.7) * 30, 600 + i * 80, 120, 60, 20), k > 0.5 ? '#3fd25a' : '#e8e0d8', { bb: [600 + i * 80, 660 + i * 80], shade: 6, lw: 6 }); }
    bmMark(780, 700, 1.0, inK(ls, 0.7, 0.3), true); bmL('COLUNA PROTEGIDA', pin(p, 0.3), { bg: '#3fd25a', fg: '#ffffff', y: 420 }); focusAt(540, 960, 1, 'FIX');
  }
});
// ---------------------------------------------------------------- prehistory (profile walks, fruit, the group)
scene('bmPre', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  setSavanna(lt); bmDepth(G - 700, G - 100, 'rgba(255,240,210,0.35)');
  if (P === 0) { const u = clamp(ls / 4); bmSide(lerp(200, 760, u), G + 40, 1.05, CAVE_F, { walk: 0.7, belly: 1, mouth: 'smile' }); bmL('PRÉ-HISTÓRIA', pin(p, 0.3), { bg: '#ffd23f' }); }
  else if (P === 1) { s5AppleTree(760, G + 40, 1.3, lt); const reach = EZ.io(clamp(ls / 0.6));
    bmSide(540, G + 40, 1.05, CAVE_F, { belly: 1, arms: [[0.1, 0.2], [lerp(0.3, 2.9, reach), 0.1]], mouth: 'smile', eyes: 'happy', hold: reach > 0.9 ? (hx, hy) => s5Apple(hx + 20, hy - 10, 1.2) : null }); bmL('BUSCANDO COMIDA', pin(p, 0.3), { bg: '#ffffff' }); }
  else { const u = clamp(ls / 1.8); for (let i = 0; i < 4; i++) bmSide(80 + i * 240 + u * 100, G + 40 - (i % 2) * 40, 0.85 - (i % 2) * 0.08, i === 2 ? CAVE_F : CAVE(i), { walk: 0.8, phase: i, belly: i === 2 ? 1 : 0, mouth: 'smile', focus: i === 2 ? 'cavef' : null });
    const m = 1 + Math.floor(ls * 4); bmL(m + (m > 1 ? ' MESES' : ' MÊS'), pin(p, 0.25), { bg: '#ffffff' }); }
  bmFore('grass', lt);
});
// ---------------------------------------------------------------- culture: the runway (profile walk + turn), the contest
{
  const _cu = SCENES.bmCultura;
  scene('bmCultura', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
    const P = p.panel, ls = PT(p);
    if (P === 2) return _cu(p);
    if (P === 0) { setRunway(lt); const u = clamp(ls / 4.5), back = u > 0.5;
      bmSide(back ? lerp(800, 300, (u - 0.5) * 2) : lerp(280, 800, u * 2), 1420, 0.95, MOCA, { walk: 0.8, f: back ? -1 : 1, mouth: 'smile', arms: [[0.1, 0.2], [0.9, -1.9]] });
      [['CULTURA', 'cultura'], ['MODA', 'moda'], ['GOSTO', 'gosto']].forEach(([s2, w], i) => bmL(s2, inK(ls, bmT(p, w), 0.3), { x: 300 + i * 240, y: 460 + (i % 2) * 70, size: 52, bg: ['#ffd23f', '#ff8fb0', '#5bc0ff'][i] })); bmFore('crowd', lt, { blur: 4 }); }
    else { setBeach(lt); cbFlagBR(860, 760, 1.0); cbShape(cbP.rr(140, G - 60, 800, 110, 16), '#f4f0e8', { bb: [G - 60, G + 50], shade: 6, lw: 6 });
      bmSide(500, G - 40, 1.02, MOCA_BEACH, { f: 1, arms: [[0.1, 0.2], [2.6 + sw(lt, 8, 0.12), 0.3]], mouth: 'grin', eyes: 'happy', jump: hopM(ls, 0.3, 30, 0.3) });
      cbConfetti('cc' + Math.floor(lt), 30, -100); bmL('CONCURSO DE BUMBUM', pin(p, 0.3), { bg: '#3fae5a', fg: '#ffffff', size: 56 }); bmFore('crowd', lt, { blur: 4 }); }
  });
}
// ---------------------------------------------------------------- the end: she passes in profile; the pull by the ear in profile
{
  const _fe = SCENES.bmFecho;
  scene('bmFecho', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
    const P = p.panel, ls = PT(p);
    if (P === 1) return _fe(p);
    setBeach(lt); bmBackWalkers(lt, G - 170, 3, 7, 0.4); bmDepth(G - 600, G - 120);
    if (P === 0) { const u = clamp(ls / 1.6);
      hum(420, G + 40, 0.98, BM(JU, { arms: ls > 1 ? ['cross', 'cross'] : ['down', 'down'], lean: sw(lt, 3, 0.04), mouth: ls > 1 ? 'frown' : 'smile', eyes: ls > 1 ? 'narrow' : 'open', look: 0.5, focus: null }));
      hum(660, G + 40, 1.0, BM(RAFA_BEACH, { arms: [[0.3, -0.4], [0.6, -2.2]], lean: lerp(0.05, -0.15, u), mouth: ls > 1.2 ? 'o' : 'smile', eyes: ls > 1.2 ? 'wide' : 'open', look: ls > 1.2 ? -0.6 : turnHead(1 - u), jump: hopM(ls, 1.2, 40, 0.3) }));
      bmSide(lerp(1000, 160, u), G + 150, 1.1, MOCA_BEACH, { walk: 0.85, f: -1, mouth: 'smile', focus: null });
      bmL('A DESCULPA', inK(ls, bmT(p, 'desculpa'), 0.3), { bg: '#ffd23f' }); }
    else { const pull = EZ.io(clamp((ls - 0.9) / 1.3)), w = pull > 0 && pull < 1 ? 0.9 : 0;
      bmSide(lerp(760, 360, pull), G + 40, 1.0, RAFA_BEACH, { walk: w, f: -1, lean: -0.2, arms: [[2.4, -0.4], [0.6, 0.2]], mouth: 'o', eyes: 'closed', tilt: -0.12, focus: 'rafab' });
      bmSide(lerp(560, 160, pull), G + 40, 1.0, JU, { walk: w, f: -1, arms: [[-1.4, -0.6], [0.2, 0.2]], mouth: 'frown', eyes: 'narrow', focus: null });
      stamp('MELHOR NÃO USAR', 540, 500, 64, ls, bmT(p, 'usar') - 0.2, '#e0403a'); }
    bmFore('palm', lt);
  });
}
