// =====================================================================
//  SCENES «Por que os homens são tão atraídos por bumbum?» — part 1: hook → everyday looks → "não é falta de educação"
//  → milhões de anos → the only primate → walking & running → gluteus → oestrogen / testosterone → the reserve.
//  Every panel is a new picture with an action done with the whole body; labels pop in; lt = since the action, PT(p) = since the panel.
// =====================================================================
const bmL = (str, k, o = {}) => epCard(str, o.x ?? 540, o.y ?? 520, o.size ?? 62, k, o.bg ?? '#ffd23f', o.fg ?? CB.line, o.rot ?? -0.03);
const bmT = (p, w) => cue(p, w) - (p.pst - p.base);   // a word's time relative to the PANEL start
const turnHead = (k) => lerp(-0.6, 0.6, k);           // look left → right

// ---------------------------------------------------------------- «Por que os homens são tão atraídos | por bumbum?»
scene('bmHook', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the boardwalk: a girl walks past, his whole body turns after her; his girlfriend notices
    setBeach(lt); const u = clamp(ls / 1.4);
    hum(lerp(980, 160, u), G + 10, 0.92, BM(MOCA_BEACH, { walk: 0.9, arms: ['swing', 'swing'], flip: true, mouth: 'smile', eyes: 'open', focus: null }));
    hum(430, G + 40, 1.0, BM(JU, { arms: [[0.7, -2.3], 'down'], lean: sw(lt, 3, 0.04), mouth: ls > 0.8 ? 'frown' : 'smile', eyes: ls > 0.8 ? 'narrow' : 'open', look: ls > 0.8 ? 0.5 : 0 }));
    hum(640, G + 40, 1.02, BM(RAFA_BEACH, { arms: [[0.3, -0.4], [0.3 + u * 0.4, -0.4]], lean: lerp(0.08, -0.16, u), mouth: 'o', eyes: 'wide', look: turnHead(1 - u), tilt: lerp(0.1, -0.12, u) }));
    if (ls > 0.8) fx(() => cbExcl(470, 700, 1.2, ls, 0.8));
  } else {   // close: his eyes pop, a giant question
    setBeach(lt);
    hum(540, G + 40, 1.1, BM(RAFA_BEACH, { arms: [[2.4 + sw(lt, 6, 0.1), 0.6], [0.4, -2.4]], lean: -0.1 + sw(lt, 4, 0.04), mouth: 'o', eyes: 'wide', look: -0.4, jump: hopM(ls, 0.05, 40, 0.3) }));
    epBig('POR QUÊ?', 540, 470, 120, inK(ls, bmT(p, 'bumbum') - 0.1, 0.3), '#e0403a'); speedLines(lt, 0.12, '#ffffff');
  }
});
// ---------------------------------------------------------------- «Eles viram o pescoço sem nem perceber… | na rua, | na praia, | na academia.»
scene('bmLugares', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the neck turns like an owl: three ghost heads trail behind the turn
    setModernStreet(lt); const u = EZ.io(clamp(ls / 1.6));
    hum(lerp(900, 200, clamp(ls / 2.4)), G + 20, 0.9, BM(MOCA, { walk: 0.9, arms: ['swing', 'swing'], flip: true, mouth: 'smile', focus: null }));
    const g = hum(600, G + 40, 1.05, BM(RAFA, { arms: [[0.2, -0.3], [0.9, -2.3]], lean: lerp(0, -0.18, u), mouth: 'o', eyes: 'wide', look: turnHead(1 - u), tilt: lerp(0.15, -0.2, u) }));
    bmL('SEM NEM PERCEBER', inK(ls, bmT(p, 'sem'), 0.3), { bg: '#ffffff' });
  } else if (P === 1) {   // NA RUA: he walks into a lamp post while looking back
    setStreetClose(lt); const hit = 0.45, u = clamp(ls / hit);
    ctx.save(); ctx.translate(shake(ls, hit, 18, 6), 0);
    cbLine([[700, G + 40], [700, 300]], { w: 30, c: '#4a5060' }); cbShape(cbP.rr(640, 260, 120, 60, 20), '#4a5060', { flat: true, shade: 0, lw: 5 });
    hum(lerp(380, 610, u), G + 40, 1.0, BM(RAFA, { walk: ls < hit ? 1.0 : 0, arms: ls < hit ? ['swing', 'swing'] : [armHead, [2.2, 0.3]], lean: ls < hit ? 0.05 : -0.25, mouth: ls < hit ? 'smile' : 'o', eyes: ls < hit ? 'open' : 'closed', look: -0.6, jump: hopM(ls, hit, 30, 0.25) }));
    if (ls > hit) { cbSparks(680, 560, lt, hit, 10); s5Stars && 0; }
    ctx.restore(); bmL('NA RUA', pin(p, 0.3));
  } else if (P === 2) {   // NA PRAIA: the ice cream slides off the cone onto his foot
    setBeach(lt); const drop = clamp((ls - 0.25) / 0.4);
    hum(560, G + 40, 1.0, BM(RAFA_BEACH, { arms: [[0.9, -1.6], 'down'], lean: -0.12, mouth: 'o', eyes: 'wide', look: -0.6, hold: (hx, hy) => { cbIceCream(hx, hy + 40, 1.2, '#ff9fb5', { scoops: drop < 0.05 ? 2 : 1 }); } }));
    if (drop > 0) cbShape(cbP.ell(lerp(600, 620, drop), lerp(1000, G + 20, EZ.i2(drop)), 40, 34), '#ff9fb5', { bb: [960, G + 40], shade: 6, lw: 5 });
    bmL('NA PRAIA', pin(p, 0.3), { bg: '#5bc0ff' });
  } else {   // NA ACADEMIA: the dumbbell slips and lands on his foot, he hops
    setGym(lt); const drop = clamp((ls - 0.3) / 0.25);
    hum(560, G + 40 + hopM(ls, 0.55, 60, 0.4), 1.0, BM(RAFA_GYM, { arms: drop < 1 ? [[2.0, -1.8], 'down'] : [armHead, [2.4, 0.4]], lean: drop < 1 ? -0.1 : 0.15, mouth: drop < 1 ? 'o' : 'shout', eyes: drop < 1 ? 'wide' : 'closed', look: -0.6 }));
    n2Dumbbell(lerp(520, 600, drop), lerp(820, G + 10, EZ.i2(drop)), 1.4, drop * 2);
    if (drop >= 1) cbSparks(600, G, lt, 0.55, 10);
    bmL('NA ACADEMIA', pin(p, 0.3), { bg: '#ff8fb0' });
  }
});
// ---------------------------------------------------------------- «E não é falta de educação.»
scene('bmEducacao', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const ls = PT(p);
  setStudio(lt, '#f4eef4');
  hum(540, G + 40, 1.05, BM(RAFA, { arms: ['shrug', 'shrug'], lean: sw(lt, 3, 0.05), mouth: 'smirk', eyes: 'happy', look: 0.1, jump: hopM(ls, 0.1, 30, 0.3) }));
  bmL('FALTA DE EDUCAÇÃO?', pin(p, 0.3), { bg: '#ffffff', size: 58 }); bmStrike(540, 520, 640, clamp((ls - bmT(p, 'educação')) / 0.35));
});
// ---------------------------------------------------------------- «É uma coisa que começou há milhões de anos… | e no final eu te dou a desculpa perfeita | pra quando te pegarem olhando.»
scene('bmMilhoes', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a time spiral pulls him back, a clock spinning backwards, the counter running into the millions
    setDark('#1a1030', '#2a1a4a'); bmSpiral(lt, 0.75);
    const k = EZ.i2(clamp(ls / 2.4));
    hum(540, G + 40 - k * 120, lerp(1.0, 0.7, k), BM(RAFA, { arms: [[2.6 + sw(lt, 9, 0.2), 0.5], [2.6 + sw(lt, 9, 0.2, 2), 0.5]], lean: Math.sin(lt * 5) * 0.2, mouth: 'shout', eyes: 'wide', tilt: Math.sin(lt * 4) * 0.2 }));
    fx(() => { ctx.save(); ctx.translate(540, 470); const n = Math.floor(EZ.i2(clamp(ls / 2)) * 2000000); cbShape(cbP.rr(-330, -80, 660, 140, 30), '#ffffff', { bb: [-80, 60], shade: 6, lw: 7 }); cbText('-' + n.toLocaleString('pt-BR') + ' ANOS', 0, 22, 70, { color: '#8a5ae0', stroke: 0 }); ctx.restore(); });
    focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // the promise: a gift box labelled DESCULPA, a big "NO FINAL" tag; he winks
    setStudio(lt, '#fff3e0'); const open = clamp((ls - 0.6) / 0.5);
    cbBox(760, G + 40, 1.3, open); if (open > 0.4) { cbGlow(760, G - 200, 300, '#ffd23f', 0.5 * open); fx(() => cbExcl(760, 820, 1.1, ls, 0.9)); }
    hum(380, G + 40, 1.02, BM(RAFA, { arms: [[1.3, 0.2], 'hip'], lean: sw(lt, 3, 0.05) + 0.06, mouth: 'smirk', eyes: mod(lt, 1.4) < 0.2 ? 'closed' : 'happy', look: 0.4 }));
    bmL('NO FINAL', pin(p, 0.3), { bg: '#e0403a', fg: '#ffffff' }); bmL('A DESCULPA PERFEITA', inK(ls, bmT(p, 'desculpa'), 0.3), { y: 640, size: 52, bg: '#ffffff' });
  } else {   // caught: the girlfriend appears behind him, arms crossed, tapping a foot
    setModernStreet(lt);
    hum(380, G + 40, 1.0, BM(JU, { arms: ['cross', 'cross'], lean: -0.06 + sw(lt, 6, 0.03), mouth: 'frown', eyes: 'narrow', look: 0.5, jump: mod(lt * 3, 1) < 0.15 ? -10 : 0 }));
    hum(680, G + 40, 1.02, BM(RAFA, { arms: [[0.2, -0.3], [1.2, -2.0]], lean: 0.1, mouth: ls > 0.6 ? 'o' : 'smile', eyes: ls > 0.6 ? 'wide' : 'open', look: ls > 0.6 ? -0.6 : 0.6, jump: hopM(ls, 0.6, 50, 0.3) }));
    if (ls > 0.6) fx(() => cbExcl(700, 640, 1.2, ls, 0.6)); bmL('PEGO NO FLAGRA', inK(ls, bmT(p, 'pegarem'), 0.3), { bg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- «Primeiro, um detalhe estranho: | o ser humano é o único primata com bumbum grande. | Um chimpanzé quase não tem.»
scene('bmPrimata', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a big magnifying glass sweeps over the screen
    setStudio(lt, '#e8f4ec'); const a = Math.sin(ls * 2.4) * 0.3;
    hum(540, G + 40, 1.05, BM(RAFA, { arms: [[1.5 + a, -1.2], 'hip'], lean: 0.06 + sw(lt, 3, 0.04), mouth: 'smirk', eyes: 'narrow', look: 0.3 }));
    ctx.save(); ctx.translate(760 + a * 120, 800); ctx.lineWidth = 22; ctx.strokeStyle = '#6a4a2a'; ctx.beginPath(); ctx.moveTo(60, 60); ctx.lineTo(180, 180); ctx.stroke(); cbShape(cbP.ell(0, 0, 110, 110), 'rgba(190,230,255,0.5)', { flat: true, shade: 0, lw: 12 }); ctx.restore();
    bmL('DETALHE ESTRANHO', pin(p, 0.3), { bg: '#ffffff' });
  } else if (P === 1) {   // the man and the chimp side by side in the jungle, a check above the man
    setForest(lt);
    hum(380, G + 40, 1.0, BM(RAFA, { arms: [[2.4 + sw(lt, 7, 0.1), 0.3], 'hip'], lean: -0.05 + sw(lt, 3, 0.04), mouth: 'smile', eyes: 'happy', look: 0.4 }));
    n2Monkey(760, G + 40, 1.3, lt, { flip: true, jump: Math.sin(lt * 5) * 8 });
    bmL('O ÚNICO PRIMATA', inK(ls, bmT(p, 'único'), 0.3), { bg: '#3fae5a', fg: '#ffffff' }); bmMark(380, 700, 0.9, inK(ls, bmT(p, 'bumbum'), 0.3), true);
  } else {   // the chimp turns round, shrugs; a red ✗
    setForest(lt);
    n2Monkey(540, G + 40, 1.7, lt, { flip: mod(ls, 0.8) < 0.4, jump: -Math.abs(Math.sin(lt * 7)) * 20 });
    bmL('QUASE NADA', inK(ls, bmT(p, 'quase'), 0.3), { bg: '#ffffff' }); bmMark(800, 700, 0.9, inK(ls, bmT(p, 'tem'), 0.3), false);
  }
});
// ---------------------------------------------------------------- «O nosso cresceu quando a gente começou a andar em dois pés… | e principalmente a correr.»
scene('bmAndar', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the march of progress: from bent to upright, walking left to right
    setSavanna(lt); const u = clamp(ls / 3.2);
    for (let i = 0; i < 4; i++) { const x = 150 + i * 260 + u * 120, lean = lerp(0.7, 0, i / 3), s = lerp(0.78, 1.0, i / 3);
      hum(x, G + 40, s, BM(i < 3 ? CAVE(i * 2) : RAFA, { walk: 0.9, arms: ['swing', 'swing'], lean, mouth: i === 3 ? 'smile' : 'o', eyes: 'open', focus: i === 3 ? 'rafa' : null, key: 'm' + i })); }
    bmL('EM DOIS PÉS', inK(ls, bmT(p, 'andar'), 0.3), { bg: '#ffffff' });
  } else {   // a caveman sprints after an antelope, dust behind
    setSavanna(lt); const u = clamp(ls / 1.7);
    bmAntelope(lerp(700, 1100, u), G + 30, 0.9, lt);
    hum(lerp(160, 620, u), G + 40, 1.0, BM(CAVE_M, { walk: 1.7, run: true, arms: [armRun(lt, 0, 12), armRun(lt, 1, 12)], lean: 0.2, mouth: 'shout', eyes: 'wide', look: 0.4 }));
    s5Dust && s5Smoke(lerp(100, 560, u), G + 20, lt, 4, 0.8, '#e8c890', 0.5); speedLines(lt, 0.14, '#ffffff');
    bmL('E CORRER!', pin(p, 0.3), { bg: '#e0403a', fg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- «Porque o glúteo máximo é o maior músculo do seu corpo: | é ele que te mantém em pé e te empurra pra frente a cada passada.»
scene('bmGluteo', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // he flexes on a podium; a glowing star at the hips and the label
    setGym(lt); const flex = 0.5 + 0.5 * Math.sin(lt * 4);
    hum(540, G + 40, 1.08, BM(RAFA_GYM, { arms: [[2.2 + flex * 0.3, 2.2], [2.2 + flex * 0.3, 2.2]], lean: sw(lt, 4, 0.04), mouth: 'grin', eyes: 'happy', jump: hopM(ls, 0.1, 30, 0.3) }));
    cbGlow(540, G - 330, 170 + 30 * flex, '#ffd23f', 0.55); fx(() => cbSparkle(600, 1000, 30));
    bmL('GLÚTEO MÁXIMO', inK(ls, bmT(p, 'glúteo'), 0.3), { bg: '#e0403a', fg: '#ffffff' }); bmL('O MAIOR MÚSCULO DO CORPO', inK(ls, bmT(p, 'maior'), 0.3), { y: 640, size: 46, bg: '#ffd23f' });
  } else {   // running on the track: push arrows behind him at each stride
    setSavanna(lt); const u = clamp(ls / 3.8);
    hum(lerp(260, 760, u), G + 40, 1.0, BM(RAFA_GYM, { walk: 1.6, run: true, arms: [armRun(lt, 0, 11), armRun(lt, 1, 11)], lean: 0.18, mouth: 'smile', eyes: 'open', look: 0.4 }));
    for (let i = 0; i < 3; i++) { const q = mod(lt * 2.2 + i / 3, 1), x = lerp(260, 760, u) - 160 - q * 240; ctx.save(); ctx.globalAlpha = 1 - q; cbLine([[x, G - 330], [x + 120, G - 330]], { w: 14, c: '#e0403a' }); cbShape(cbP.poly([[x + 150, G - 330], [x + 110, G - 360], [x + 110, G - 300]]), '#e0403a', { flat: true, shade: 0, lw: 0 }); ctx.restore(); }
    bmL('TE MANTÉM EM PÉ', inK(ls, bmT(p, 'mantém'), 0.3), { bg: '#ffffff' }); bmL('E TE EMPURRA', inK(ls, bmT(p, 'empurra'), 0.3), { y: 640, size: 52 });
  }
});
// ---------------------------------------------------------------- «Mas nas mulheres acontece uma coisa a mais. | Um hormônio, o estrogênio, | faz o corpo guardar gordura no quadril, nas coxas e no bumbum.»
scene('bmMulheres', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // she walks in and poses, hand on the hip; pink room
    lRoom('#fbe2ec', '#d88aa8', { pattern: 'panel', boards: false }); const u = EZ.o3(clamp(ls / 0.8));
    hum(lerp(900, 560, u), G + 40, 1.04, BM(MULHER, { walk: u < 1 ? 0.9 : 0, arms: u < 1 ? ['swing', 'swing'] : ['hip', [2.2 + sw(lt, 6, 0.1), 0.5]], lean: sw(lt, 3, 0.05), mouth: 'smile', eyes: 'happy', look: -0.2 }));
    bmL('NAS MULHERES', pin(p, 0.3), { bg: '#ff8fb0' });
  } else if (P === 1) {   // the oestrogen molecules fly in
    lRoom('#fbe2ec', '#d88aa8', { pattern: 'panel', boards: false });
    hum(420, G + 40, 1.04, BM(MULHER, { arms: ['hip', [1.4, 0.4]], lean: sw(lt, 3, 0.04), mouth: 'o', eyes: 'open', look: 0.5 }));
    bmMolecules(1100, 500, 560, 960, clamp(ls / 1.6), '#ffd23f', 6, 1);
    bmL('ESTROGÊNIO', inK(ls, bmT(p, 'estrogênio'), 0.3), { bg: '#ffd23f' });
  } else {   // yellow glow settles on the hips, thighs; the three words pop one by one
    lRoom('#fbe2ec', '#d88aa8', { pattern: 'panel', boards: false });
    const g2 = 0.5 + 0.5 * Math.sin(lt * 5);
    hum(540, G + 40, 1.05, BM(MULHER, { arms: ['hip', 'hip'], lean: sw(lt, 3, 0.05), mouth: 'smile', eyes: 'happy', tilt: sw(lt, 2, 0.05) }));
    for (const [w, y] of [['quadril', G - 400], ['coxas', G - 260], ['bumbum', G - 340]]) { const k = clamp((ls - bmT(p, w)) / 0.3); if (k > 0) cbGlow(540, y, 150 + 30 * g2, '#ffd23f', 0.45 * k); }
    [['QUADRIL', 'quadril', 480], ['COXAS', 'coxas', 600], ['BUMBUM', 'bumbum', 720]].forEach(([s2, w, y], i) => bmL(s2, inK(ls, bmT(p, w), 0.3), { x: 540 + (i - 1) * 60, y, size: 54, bg: i === 2 ? '#ffd23f' : '#ffffff', rot: i % 2 ? 0.03 : -0.04 }));
  }
});
// ---------------------------------------------------------------- «Nos homens, a testosterona manda essa gordura pra barriga. | E essa gordura do quadril não é igual à da barriga.»
scene('bmHomens', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // blue molecules hit his belly; the belly inflates, he pats it
    lRoom('#dce8f8', '#6a8ac8', { pattern: 'panel', boards: false }); const inf = EZ.back(clamp((ls - 1.4) / 0.5));
    hum(540, G + 40, 1.04, BM(RAFA, { arms: inf > 0 ? [[0.9, -1.9 + sw(lt, 8, 0.2)], [0.9, -1.9 + sw(lt, 8, 0.2, 2)]] : ['down', 'down'], lean: -0.06 * inf, mouth: inf > 0 ? 'o' : 'smile', eyes: inf > 0 ? 'wide' : 'open' }));
    if (inf > 0) cbShape(cbP.ell(540, G - 380, 120 * inf, 110 * inf), RAFA.cloth.color, { bb: [G - 490, G - 270], shade: 10, lw: 6 });
    bmMolecules(-100, 500, 540, G - 380, clamp(ls / 1.4), '#5bc0ff', 6, 3);
    bmL('TESTOSTERONA', inK(ls, bmT(p, 'testosterona'), 0.3), { bg: '#5bc0ff' }); bmL('PRA BARRIGA', inK(ls, bmT(p, 'barriga'), 0.3), { y: 640, size: 52, bg: '#ffffff' });
  } else {   // split: two jars — QUADRIL (gold) ≠ BARRIGA (grey)
    setStudio(lt, '#f4f0e8');
    for (const [x, c, s2] of [[300, '#ffd23f', 'QUADRIL'], [780, '#a8acb8', 'BARRIGA']]) { const bob = Math.sin(lt * 4 + x) * 10;
      cbShape(cbP.rr(x - 150, 760 + bob, 300, 420, 50), 'rgba(220,240,255,0.6)', { flat: true, shade: 0, lw: 8 }); cbShape(cbP.rr(x - 130, 900 + bob, 260, 260, 40), c, { bb: [900, 1160], shade: 10, lw: 5 }); cbShape(cbP.rr(x - 120, 720 + bob, 240, 60, 20), '#8a6a4a', { flat: true, shade: 4, lw: 6 });
      bmL(s2, pin(p, 0.3), { x, y: 1260 + bob, size: 46, bg: '#ffffff' }); }
    fx(() => { const k = inK(ls, bmT(p, 'igual') - 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 980); ctx.scale(k, k); cbText('≠', 0, 40, 200, { color: '#e0403a', stroke: 12 }); ctx.restore(); });
    focusAt(540, 980, 1, 'FIX');
  }
});
// ---------------------------------------------------------------- «É uma reserva especial, que o corpo quase não gasta, | cheia de ômega-3… | guardada pro momento que mais exige energia de uma mulher: | a gravidez.»
scene('bmReserva', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the vault slams shut, the padlock turns green
    setDark('#1a1e2e', '#2a3048'); cbSpot(540, -200, 0.7);
    const lock = EZ.back(clamp((ls - bmT(p, 'gasta') + 0.2) / 0.3));
    ctx.save(); ctx.translate(shake(ls, bmT(p, 'gasta') + 0.1, 10, 5), 0); bmSafe(540, 960, 1.4, lock, 1); ctx.restore();
    bmL('RESERVA ESPECIAL', inK(ls, bmT(p, 'reserva'), 0.3), { bg: '#ffd23f' }); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // a fish jumps in an arc into the vault
    setDark('#1a1e2e', '#2a3048'); cbSpot(540, -200, 0.7); bmSafe(540, 1100, 1.1, 1, 0.6);
    const u = clamp(ls / 1.1); bmFish(lerp(120, 540, u), 1000 - Math.sin(u * Math.PI) * 500, 1.1, lerp(-0.8, 0.9, u));
    bmL('ÔMEGA-3', pin(p, 0.3), { bg: '#ff8a4a', fg: '#ffffff' }); focusAt(540, 960, 1, 'FIX');
  } else if (P === 2) {   // the battery fills to 100 %
    setDark('#14201a', '#1e3a2a'); const k = EZ.io(clamp(ls / 3.2));
    bmBattery(540, 960, 1.2, k); bmL('ENERGIA GUARDADA', pin(p, 0.3), { y: 400, bg: '#3fd25a', fg: '#ffffff' }); focusAt(540, 960, 1, 'FIX');
  } else {   // the payoff: a pregnant woman smiles, the battery icon full beside her
    lRoom('#fbe2ec', '#d88aa8', { pattern: 'panel', boards: false });
    hum(500, G + 40, 1.05, BM(MULHER, { arms: [[0.9, -1.9], [0.9, -1.9]], lean: -0.08 + sw(lt, 3, 0.03), mouth: 'smile', eyes: 'happy' })); bmBelly(500, G + 40, 1.05, MULHER.cloth.color);
    cbHearts(500, 700, lt, 4); bmBattery(840, 900, 0.5, 1); bmL('A GRAVIDEZ', pin(p, 0.25), { bg: '#ff8fb0' });
  }
});
