// =====================================================================
//  SCENES «Nomes 5» — part A: Ana (hook) → Lucas → Márcia → Luís → Fernanda.
//  Silva pace: every action is cut into 1.2–2 s shots (src/timeline.js); everyone MOVES on the word the voice says.
//  Helpers tk4/hop4/hopAt4/slide4/sunburst4/pow4 come from n4-scenes-a.js.
// =====================================================================
Object.assign(BADGE, { ana1: 1, ana2: 1, lucas1: 2, lucas2: 2, lucas3: 2, marcia1: 3, marcia2: 3, luis1: 4, luis2: 4, fernanda1: 5, fernanda2: 5, fernanda3: 5 });
const cueX = (p, w, from = 0) => { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w) === nrm(w)); return x ? x.t0 - p.base : 0; };
const living5 = (lt) => { s4Wall('#ffe2c8', '#f6c8a8'); cbShape(cbP.rr(700, 300, 300, 380, 12), '#bfe3ff', { bb: [300, 680], shade: 4, lw: 8 }); cbLine([[850, 300], [850, 680]], { w: 8 }); cbLine([[700, 490], [1000, 490]], { w: 8 });
  cbShape(cbP.rr(80, 380, 220, 180, 10), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(100, 400, 180, 140, 6), '#ffb46a', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(190, 470, 40, 44), '#f2c8a0', { flat: true, shade: 0, lw: 3 }); };
const rome5 = (lt) => { s5Grad(['#ffcf8a', '#ffe8b8', '#fff6e0']); s5Sun(880, 300, 80, lt); n3Hills(1120, lt); for (const [x, h] of [[90, 360], [300, 300], [800, 340], [1000, 280]]) { cbShape(cbP.rr(x - 100, 1130 - h, 200, h, 6), '#f2dcc0', { bb: [1130 - h, 1130], shade: 6, lw: 5 }); cbShape(cbP.poly([[x - 120, 1130 - h], [x, 1050 - h], [x + 120, 1130 - h]]), '#c4553a', { flat: true, shade: 0, lw: 5 }); } };

// ================================================================ 1 «Se o seu nome é Ana, você tem nome de vó.»
// 4 fast shots cut ON the words: (1) frame 0 young Ana takes a selfie over a spinning sunburst; (2) «Ana»: name slam,
// confetti; (3) «você tem nome de…»: she freezes, the phone shows her own face; (4) «vó»: POOF — she turns into a granny
// with a grey bun, glasses and knitting, the rocking chair slides in under her, VÓ stamp
scene('ana1', { z1: 0.95, ty: 930 }, (p, lt) => {
  const tA = cue(p, 'Ana'), tC = cue(p, 'você'), tV = cueX(p, 'vó'), old = lt > tV - 0.05, sh = p.setup, st = p.st - p.base;
  pl(0.2, () => { if (sh <= 2) sunburst4(540, 760, lt, sh === 1 ? ['#ffb8d0', '#ff8fb5'] : ['#ffe07a', '#ffc94a']); else if (old) sunburst4(540, 700, lt, ['#c8b0ff', '#a88cf0']); else living5(lt); });
  pl(1, () => {
    s3Floor(1300, '#e8c8a0', '#c8a47a', { tiles: true });
    if (old) {
      const u = clamp((lt - tV) / 0.45);
      n5Rocker(560, 1300, 1.1, Math.sin(lt * 3) * 0.05);
      hum(540, G + 30, 1.0, P_(N5.anaVo, { focus: 'ana', eyes: 'wide', mouth: 'o', brows: 0.5, arms: ['hold', 'hold'], jump: hopAt4(lt, tV, 60, 0.3), hold: (hx, hy) => (hx < 540 ? n5Yarn(hx + 40, hy + 30, 42) : 0) }));
      n4SoldTag(760, 760, 1.0, EZ.back(clamp((lt - tV) / 0.25)), 'VÓ', 0.15);
      if (u < 1) n3Puff(540, G - 300, 1.6, u);
      pow4(540, G - 420, lt, tV, 1.3, '#f2e6ff');
    } else {
      const sel = sh <= 2, freeze = lt > tC - 0.05 && sh === 3;
      for (let i = 0; i < 2; i++) hum(slide4(lt, st + 0.05 + i * 0.1, [-260, 1340][i], [160, 920][i], 0.35), G, 0.72, P_(N5.moca(i), { focus: null, eyes: freeze ? 'wide' : 'happy', mouth: freeze ? 'o' : tk4(lt, 0.4, 5 + i), arms: freeze ? ['up', 'up'] : (i ? ['hip', 'point'] : ['point', 'hip']), flip: i === 1, jump: freeze ? 0 : hop4(lt, 8, 8 + i) }));
      const g = hum(540, G + 30, 1.0, P_(N5.ana, { focus: 'ana', eyes: freeze ? 'wide' : 'happy', mouth: freeze ? 'o' : (sel ? 'grin' : tk4(lt)), arms: [sel ? 'wave' : 'point', [2.5, -0.5]], jump: sh === 2 ? hop4(lt, 16, 9) : hopAt4(lt, tC, 30, 0.25), lean: sh === 1 ? Math.sin(lt * 6) * 0.08 : 0,
        hold: (hx, hy) => cbPhone(hx, hy - 40, 0.55, {}) }));
      if (sh === 1 && lt < 0.5) n3Puff(540, G - 200, 1.2, clamp(lt / 0.5));
      if (sh === 1) { const q = mod(lt, 0.5) / 0.5; if (q < 0.25) { ctx.save(); ctx.globalAlpha = 1 - q * 4; cbGlow(g.head[0] + 160, g.head[1] - 60, 160, '#ffffff', 0.8); ctx.restore(); } }
      pow4(540, G - 420, lt, tA, 1.1);
    }
  });
  if (sh === 2) fx(() => bigText('ANA', 540, 1180, 210, EZ.back(clamp((lt - tA + 0.05) / 0.25)) * (1 + 0.04 * Math.sin(lt * 12)), { rot: -0.06, color: '#ff8fb5' }));
  if (sh === 2 && lt > tA) fx(() => cbConfetti('a1', 40, -400));
  if (sh === 3 && lt > tC - 0.05) fx(() => bigText('VOCÊ...', 540, 1150, 150, EZ.back(clamp((lt - tC + 0.05) / 0.22)), { rot: 0.06, color: '#7fd6ff' }));
  if (old) fx(() => cbStamp('NOME DE VÓ', 540, 640, 110, clamp((lt - tV + 0.05) / 0.2), '#8a5ab8', -0.12));
  if (sh === 4) flashOver(lt, tV, 0.18, 0.6);
  sign('ANA', '= NOME DE VÓ?', lt, -1);
});
// ================================================================ 2 «A Ana mais famosa da história… é a avó de Jesus.»
// Nazareth: a dusty courtyard with a carpenter's bench; Santa Ana knits, Maria brings the little Jesus; on «avó» he runs
// into his grandma's arms, hearts, a gold frame «AVÓ Nº1»
scene('ana2', { z1: 0.88, ty: 930, closeKey: 'sta' }, (p, lt) => {
  const tF = cue(p, 'famosa'), tH = cue(p, 'história'), tA = cue(p, 'avó'), tJ = cue(p, 'Jesus'), hug = lt > tA - 0.05;
  pl(0.2, () => { s5Grad(['#ffd89a', '#ffeccc', '#fff8e8']); s5Sun(860, 320, 80, lt); for (const [x, h] of [[120, 420], [960, 380]]) { cbShape(cbP.rr(x - 150, 1140 - h, 300, h, 8), '#f2dcb8', { bb: [1140 - h, 1140], shade: 8, lw: 6 }); cbShape(cbP.rr(x - 50, 1140 - 170, 100, 170, [50, 50, 0, 0]), '#8a5a3a', { flat: true, shade: 0, lw: 5 }); } cbPalm(780, 1150, 0.9, lt); });
  pl(1, () => {
    s5Ground(1300, '#e8c48a', '#c8a46a', {});
    if (lt > tF - 0.1 && !hug) fx(() => { const k = EZ.back(clamp((lt - tF + 0.1) / 0.3)); ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); cbShape(cbP.rr(-250, -60, 500, 120, 20), '#ffd23f', { flat: true, shade: 0, lw: 6 }); cbText('A MAIS FAMOSA', 0, 22, 54, { color: '#7a3a1e', stroke: 0 }); ctx.restore(); });
    const ax = 380;
    const g = hum(ax, G + 30, 1.0, P_(N5.santaAna, { focus: 'sta', eyes: 'happy', mouth: hug ? 'grin' : tk4(lt, 0.4, 4), arms: hug ? [[2.0, 0.6], [2.0, 0.6]] : ['hold', 'hold'], hold: (hx, hy) => (!hug && hx < ax ? n5Yarn(hx + 40, hy + 30, 40, '#7fd6ff') : 0) }));
    const run = hug ? EZ.o3(clamp((lt - tA + 0.05) / 0.35)) : 0;
    hum(lerp(820, ax + 150, run), G + 30 - run * 260, 0.5, P_(N5.jesus, { focus: hug ? null : 'jes', eyes: 'happy', mouth: 'grin', arms: ['up', 'up'], walk: run > 0 && run < 1 ? 2.6 : 0, jump: hug ? 0 : hop4(lt, 14, 8) }));
    hum(900, G + 30, 0.86, P_(N5.maria, { focus: null, eyes: 'happy', mouth: 'smile', arms: hug ? ['wave', 'hip'] : ['point', 'hip'], flip: true }));
    if (hug) { s5Hearts(ax + 60, g.head[1] - 100, lt - tA, 6); n1Spark(ax + 80, g.head[1], lt, 8, 220); }
    if (lt > tH - 0.05 && !hug) { const k = inK(lt, tH - 0.05, 0.3); n3Book(220, 1240, 0.7 * k, 0.25, -0.1, '#7a1f2a'); }
  });
  if (hug) fx(() => cbStamp('AVÓ', 540, 640, 140, clamp((lt - tA + 0.05) / 0.22), '#e0403a', -0.1));
  if (lt > tJ - 0.05) fx(() => bigText('DE JESUS', 540, 800, 90, inK(lt, tJ - 0.05, 0.22), { color: '#ffd23f', rot: 0.05 }));
  sign('SANTA ANA', '= AVÓ DE JESUS', lt, 0);
});
// ================================================================ 3 «Lucas: elefante.»
// Lucas proud in a sunny square; on «elefante» an elephant DROPS behind him, its trunk sprays him with water
scene('lucas1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tE = cue(p, 'elefante'), on = lt > tE - 0.08;
  pl(0.2, () => { s5Grad(['#7fc8f8', '#b8e2ff', '#fff2d0']); for (let k = 0; k < 5; k++) s5Blocks(-160 + k * 280, 540 + (k % 2) * 80, 240, 900, ['#ffd23f', '#ff9f8a', '#9be37a', '#5bc0ff', '#b89cff'][k], { bh: 80, bw: 70 }); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', { stones: '#d8d8e0' });
    if (on) { const d = EZ.back(clamp((lt - tE + 0.08) / 0.3)); n5Elephant(760, lerp(-200, 1300, d), 0.95, lt, { trunk: 0.9, wide: true }); if (lt - tE < 0.4) n3Puff(760, 1300, 1.4, clamp((lt - tE) / 0.4)); }
    const wet = on && lt > tE + 0.3;
    hum(on ? 330 : 540, G + 30, 1.0, P_(N5.lucas, { focus: 'luc', eyes: on ? 'wide' : 'happy', mouth: on ? 'shout' : 'grin', arms: on ? ['up', 'up'] : ['hip', 'wave'], jump: hopAt4(lt, tE, 80, 0.35), lean: on ? -0.12 : 0 }));
    if (wet) { ctx.save(); ctx.globalAlpha = 0.8; for (let k = 0; k < 14; k++) { const q = mod(lt * 2 + k / 14, 1); cbShape(cbP.ell(lerp(560, 340, q) + Math.sin(k) * 30, lerp(560, 640, q) - Math.sin(q * Math.PI) * 120, 16, 20), '#7fd6ff', { flat: true, shade: 0, lw: 3 }); } ctx.restore(); }
  });
  if (on) fx(() => cbStamp('ELEFANTE', 540, 680, 110, clamp((lt - tE + 0.05) / 0.25), '#7a8a9a', -0.1));
  sign('LUCAS', '= ELEFANTE?', lt, 0);
});
// ================================================================ 4 «Os romanos viram o primeiro elefante na Lucânia…»
// a Roman village in the south: legionaries on patrol; on «viram» they FREEZE, helmets pop off; the war elephant with its
// tower walks in; «Lucânia»: a wooden road sign LUCÂNIA
scene('lucas2', { z1: 0.82, ty: 930 }, (p, lt) => {
  const tV = cue(p, 'viram'), tP = cue(p, 'primeiro'), tL = cue(p, 'Lucânia'), saw = lt > tV - 0.05;
  pl(0.2, () => rome5(lt));
  pl(1, () => {
    s5Ground(1300, '#d8c08a', '#b8a06a', {});
    s3Milestone(150, 1300, 0.9, 'LUCÂNIA', 0); if (lt > tL - 0.05) pow4(150, 1100, lt, tL, 0.6);
    const ex = lerp(1450, 760, EZ.o3(clamp((lt - tP + 0.3) / 1.2)));
    n5Elephant(ex, 1290, 0.75, lt, { tower: true, walk: ex > 770, trunk: saw ? 0.6 + 0.3 * Math.sin(lt * 3) : 0.2 });
    for (let i = 0; i < 3; i++) { const x = [260, 420, 560][i]; const g = hum(x, G + 20, 0.78, P_({ ...N5.legion(i), hat: saw && i !== 1 ? null : 'helmet' }, { focus: i === 1 ? 'lg' : null, eyes: saw ? 'wide' : 'open', mouth: saw ? 'o' : 'flat', arms: saw ? ['up', 'up'] : ['hold', 'down'], walk: saw ? 0 : 1.2, jump: saw ? hopAt4(lt, tV + i * 0.05, 60, 0.3) : 0, hold: saw ? undefined : (hx, hy) => s4Spear(hx, hy, -0.1, 0.8) }));
      if (saw && i !== 1) { const q = clamp((lt - tV) / 0.6); cbHelmet({ head: [g.head[0] + q * 80 * (i - 1), g.head[1] - 120 - 300 * q + 500 * q * q], r: g.r }, '#c9cdd3'); } }
  });
  if (saw) fx(() => cbStamp('O PRIMEIRO!', 540, 640, 100, clamp((lt - tV + 0.05) / 0.25), '#c4302a', -0.08));
  sign('LUCAS', '= DA LUCÂNIA', lt, 0);
});
// ================================================================ 5 «…e chamaram de «boi lucano».»
// the legionary scratches his head, looks at a little ox, then at the elephant: a speech bubble «BOI?»; on «lucano» the
// ox and the elephant side by side with a = sign
scene('lucas3', { z1: 0.84, ty: 930, closeKey: 'lg' }, (p, lt) => {
  const tC = cue(p, 'chamaram'), tB = cue(p, 'boi'), tL = cue(p, 'lucano'), on = lt > tB - 0.05;
  pl(0.2, () => rome5(lt));
  pl(1, () => {
    s5Ground(1300, '#d8c08a', '#b8a06a', {});
    n5Elephant(800, 1290, 0.7, lt, { tower: true, trunk: on ? 0.9 : 0.3 });
    n5Ox(470, 1300, 0.85, lt);
    const g = hum(200, G + 20, 0.9, P_(N5.legion(1), { focus: 'lg', eyes: on ? 'happy' : 'squint', mouth: on ? 'grin' : 'wavy', arms: on ? ['point', 'hip'] : [[2.6, 1.4], 'hip'], jump: hopAt4(lt, tB, 40, 0.3) }));
    if (lt > tC - 0.05) n3Bubble(g.head[0] + 210, g.head[1] - 150, on ? 'BOI?' : '...', inK(lt, tC - 0.05, 0.25), {});
    if (lt > tL - 0.05) { const k = inK(lt, tL - 0.05, 0.25); cbText('=', 640, 1060, 140 * k, { color: '#ffffff', stroke: 12 }); }
  });
  if (lt > tL - 0.05) fx(() => cbStamp('BOI LUCANO', 540, 660, 110, clamp((lt - tL + 0.05) / 0.25), '#a8643a', -0.08));
  sign('LUCAS', '= BOI LUCANO', lt, 0);
});
// ================================================================ 6 «Márcia: a guerreira de Marte.»
// Mars glowing red in the sky; Márcia puts on a Roman helmet and raises a flip-flop like a sword
scene('marcia1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tG = cue(p, 'guerreira'), tM = cue(p, 'Marte'), on = lt > tG - 0.05;
  pl(0.2, () => { s5Grad(['#5a2a4a', '#b8443a', '#ff9a5a']); n4Mars(800, 420, 150, lt); cbRays(540, 900, 1600, 1600, lt * 0.15, on ? 0.12 : 0.05); });
  pl(1, () => {
    s5Ground(1300, '#b8643a', '#8a4a2a', {});
    hum(540, G + 30, 1.0, P_({ ...N5.marcia, hat: on ? 'helmet' : null }, { focus: 'mca', eyes: on ? 'squint' : 'happy', mouth: on ? 'shout' : 'smile', brows: on ? -0.5 : 0, arms: on ? ['hip', [2.7, 0.3]] : ['hip', 'wave'], jump: hopAt4(lt, tG, 50, 0.3),
      hold: on ? (hx, hy) => n5Chinelo(hx, hy - 90, 0.75, 0.2 + Math.sin(lt * 10) * 0.1) : undefined }));
    if (lt > tM - 0.05) { cbGlow(800, 420, 260, '#ff6a3a', 0.4 + 0.2 * Math.sin(lt * 8)); pow4(800, 420, lt, tM, 0.7, '#ffd0a0'); }
  });
  if (on) fx(() => cbStamp('GUERREIRA', 540, 700, 100, clamp((lt - tG + 0.05) / 0.25), '#c4302a', -0.1));
  sign('MÁRCIA', '= GUERREIRA DE MARTE', lt, 0);
});
// ================================================================ 7 «Ou seja… nunca discuta com uma Márcia.»
// a kitchen: the husband wags his finger, arguing; Márcia turns slowly, the flip-flop rises; on «nunca» he RUNS off, the
// flip-flop spins after him
scene('marcia2', { z1: 0.86, ty: 930, closeKey: 'mca' }, (p, lt) => {
  const tN = cue(p, 'nunca'), tD = cue(p, 'discuta'), tM = cue(p, 'Márcia', 0.3), run = lt > tN - 0.05;
  pl(0.2, () => { s4Wall('#bfe8d8', '#9fd0c0'); for (let k = 0; k < 4; k++) cbShape(cbP.rr(80 + k * 240, 380, 200, 160, 10), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(0, 980, 1080, 40, 0), '#c8a46a', { flat: true, shade: 0, lw: 5 }); });
  pl(1, () => {
    s3Floor(1300, '#f2e6c8', '#d8c8a0', { tiles: true });
    const u = run ? EZ.i2(clamp((lt - tN) / 0.7)) : 0;
    hum(lerp(780, 1350, u), G + 30, 0.9, P_(N5.marido, { focus: run ? null : 'mrd', eyes: run ? 'wide' : 'squint', mouth: run ? 'shout' : tk4(lt, 0.5, 8), arms: run ? ['up', 'up'] : ['point', 'hip'], flip: !run, walk: run ? 3 : 0, lean: run ? 0.25 : -0.05, jump: run ? hop4(lt, 20, 12) : 0 }));
    const turn = clamp(lt / 0.6);
    hum(330, G + 30, 1.0, P_(N5.marcia, { focus: 'mca', eyes: lt > tD - 0.05 ? 'squint' : 'closed', mouth: lt > tD - 0.05 ? 'smirk' : 'flat', brows: -0.6, arms: ['hip', [lerp(0.4, 2.6, EZ.o3(turn)), 0.3]], hold: (hx, hy) => (run && lt > tM - 0.1 ? 0 : n5Chinelo(hx, hy - 80, 0.7, 0.3)) }));
    if (run && lt > tM - 0.1) { const q = clamp((lt - tM + 0.1) / 0.6); n5Chinelo(lerp(420, 1000, q), lerp(700, 860, q) - Math.sin(q * Math.PI) * 200, 0.7, lt * 18); }
    if (run) for (let k = 0; k < 3; k++) cbLine([[lerp(780, 1350, u) - 200 - k * 40, G - 300 - k * 140], [lerp(780, 1350, u) - 420 - k * 60, G - 300 - k * 140]], { w: 9, c: '#ffffff' });
  });
  if (run) fx(() => cbStamp('NUNCA!', 540, 660, 120, clamp((lt - tN + 0.05) / 0.22), '#e0403a', -0.1));
  sign('MÁRCIA', '= NÃO DISCUTA', lt, 0);
});
// ================================================================ 8 «Luís: guerreiro famoso.»
// a battlefield at sunrise: Luís in armour under the fleur-de-lis banner raises his sword; on «famoso» paparazzi flashes
scene('luis1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tG = cue(p, 'guerreiro'), tF = cue(p, 'famoso'), fam = lt > tF - 0.05;
  pl(0.2, () => { s5Grad(['#ffb46a', '#ffd89a', '#fff2d0']); s5Sun(540, 760, 130, lt); n3Hills(1120, lt); n5Fleur(140, 1150, 1.0, lt); n5Fleur(940, 1150, 1.0, lt + 1); });
  pl(1, () => {
    s5Ground(1300, '#8fc04a', '#6fa03a', {});
    hum(540, G + 30, 1.0, P_(N5.luis, { focus: 'lui', eyes: fam ? 'happy' : 'open', mouth: fam ? 'grin' : 'shout', arms: ['hip', lt > tG - 0.05 ? [2.8, 0.2] : 'hold'], jump: hopAt4(lt, tG, 40, 0.3), hold: (hx, hy) => s3Sword(hx, hy, lt > tG - 0.05 ? -0.1 : 0.8, 1.1) }));
    if (fam) for (let i = 0; i < 3; i++) { const x = [150, 900, 260][i], y = [1100, 1080, 1250][i]; const fl = mod(lt * 3 + i * 0.33, 1) < 0.15; s3Camera(x, y, 0.8, fl ? 1 : 0); if (fl) cbGlow(x, y - 40, 260, '#ffffff', 0.7); }
  });
  if (lt > tG - 0.05) fx(() => cbStamp('GUERREIRO', 540, 640, 96, clamp((lt - tG + 0.05) / 0.25), '#1f3a8a', -0.08));
  if (fam) fx(() => cbStamp('FAMOSO', 540, 780, 110, clamp((lt - tF + 0.05) / 0.25), '#e0a000', 0.06));
  sign('LUÍS', '= GUERREIRO FAMOSO', lt, 0);
});
// ================================================================ 9 «E o Luís Quatorze virou rei da França… com quatro anos.»
// the throne room: a tiny Luís XIV in a huge crown on a giant throne, feet dangling; courtiers bow; «quatro anos»: a
// birthday cake with 4 candles, balloons; he blows them out
scene('luis2', { z1: 0.84, ty: 930, closeKey: 'lk' }, (p, lt) => {
  const tR = cue(p, 'rei'), tQ = cue(p, 'quatro'), tA = cue(p, 'anos'), cake = lt > tQ - 0.05;
  pl(0.2, () => { s4Wall('#2f4f9a', '#1f3a7a'); for (let k = 0; k < 6; k++) { const x = 90 + k * 180; cbShape(cbP.ell(x, 420, 26, 30), '#ffd23f', { flat: true, shade: 0, lw: 3 }); } cbShape(cbP.rr(340, 300, 400, 700, [200, 200, 0, 0]), '#c4302a', { bb: [300, 1000], shade: 8, lw: 6 }); });
  pl(1, () => {
    s3Floor(1300, '#e8c14a', '#c8a03a', { tiles: true });
    s3Throne(540, 1300, 1.25);
    const kid = hum(540, G - 250, 0.68, P_(N5.luisKid, { focus: 'lk', eyes: cake ? 'happy' : 'open', mouth: cake ? (lt > tA ? 'o' : 'grin') : 'smile', arms: cake ? ['cheer', 'cheer'] : ['hold', 'down'], noShadow: true, jump: hopAt4(lt, tR, 40, 0.3) + (cake ? hop4(lt, 10, 9) : 0), hold: cake ? undefined : (hx, hy) => n2Crown(hx, hy - 30, 0.35, 0.2) }));
    for (const sd of [-1, 1]) cbLine([[kid.head[0] + sd * 20, G - 260], [kid.head[0] + sd * 24, G - 200 + Math.sin(lt * 8 + sd) * 14]], { w: 14, c: '#ffffff' });
    for (let i = 0; i < 3; i++) { const x = [120, 960, 870][i]; hum(x, G + 60, 0.6, P_(N5.courtier(i), { focus: null, eyes: 'closed', mouth: 'smile', arms: [[1.2, 0.4], 'hip'], lean: (x < 540 ? 1 : -1) * (0.3 + 0.1 * Math.sin(lt * 3)), flip: x > 540 })); }
    if (cake) { const k = inK(lt, tQ - 0.05, 0.3); n5Cake(540, 1300, 0.9 * k, 4, lt, lt < tA + 0.3 ? 1 : 0); for (let b = 0; b < 4; b++) cbBalloon(150 + b * 260, 700 - mod(lt * 80 + b * 50, 200), ['#ff5f8f', '#ffd23f', '#5bc0ff', '#9be37a'][b], 0.9); }
  });
  if (lt > tR - 0.05 && !cake) fx(() => cbStamp('REI DA FRANÇA', 540, 640, 92, clamp((lt - tR + 0.05) / 0.25), '#1f3a8a', -0.08));
  if (cake) fx(() => bigText('4 ANOS', 540, 620, 150, inK(lt, tQ - 0.05, 0.22) * (1 + 0.04 * Math.sin(lt * 12)), { color: '#ffd23f', rot: -0.05 }));
  sign('LUÍS XIV', '= REI COM 4 ANOS', lt, 0);
});
// ================================================================ 10 «Fernanda: a ousada.»
// a cliff by the sea: Fernanda in sunglasses runs and does a backflip into the water — big splash
scene('fernanda1', { fixed: true }, (p, lt) => {
  const tO = cue(p, 'ousada'), jump = clamp((lt - tO + 0.3) / 0.75);
  pl(0.2, () => { s5Grad(['#5bc0ff', '#9fdcff', '#e8f8ff']); s5Sun(880, 420, 80, lt); cbSea(1150, 400); });
  pl(1, () => {
    cbShape(cbP.smooth([[-200, 1600], [-200, 1260], [300, 1240], [440, 1290], [480, 1600]]), '#a8907a', { bb: [1240, 1600], shade: 10, lw: 6 }); cbShape(cbP.rr(-200, 1240, 660, 40, 14), '#7ab04a', { flat: true, shade: 0, lw: 5 });
    cbSea(1430, 700);
    let x = 250, y = 1250, rot = 0;
    if (jump > 0) { x = lerp(380, 760, jump); y = 1250 - Math.sin(jump * Math.PI) * 300 + jump * jump * 150; rot = -jump * TAU; }
    if (jump < 1) { ctx.save(); ctx.translate(x, y - 270); ctx.rotate(rot); hum(0, 270, 0.85, P_(N5.fernanda, { focus: 'fer', glasses: true, eyes: 'happy', mouth: jump > 0 ? 'shout' : 'grin', arms: jump > 0 ? ['up', 'up'] : ['hip', 'wave'], walk: jump <= 0 && lt > tO - 0.8 ? 2.4 : 0, noShadow: jump > 0 })); ctx.restore(); }
    if (jump >= 1) { const q = clamp((lt - tO - 0.45) / 0.7); cbSplash(760, 1440, 2.2, q); for (let k = 0; k < 12; k++) { const a = Math.PI + k / 11 * Math.PI, d = 300 * EZ.o3(q); cbShape(cbP.ell(760 + Math.cos(a) * d, 1430 + Math.sin(a) * d * 1.4 + q * q * 200, 16, 22), '#bfeaff', { flat: true, shade: 0, lw: 3 }); }
      if (q > 0.35) { const u = EZ.back(clamp((q - 0.35) / 0.4)); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1440); ctx.clip(); hum(760, lerp(1900, 1650, u), 0.85, P_(N5.fernanda, { focus: 'fer', glasses: true, eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], noShadow: true })); ctx.restore(); } }
  });
  if (lt > tO - 0.05) fx(() => cbStamp('OUSADA', 540, 680, 120, clamp((lt - tO + 0.05) / 0.25), '#18b8c8', -0.1));
  sign('FERNANDA', '= A OUSADA', lt, 0);
});
// ================================================================ 11 «Sim, igual aquele Fernando que ganhou uma ilha do rei…»
// the Lisbon palace: King Manuel hands Fernando a gift box; it opens and an ISLAND pops out with its palm tree
scene('fernanda2', { z1: 0.86, ty: 930, closeKey: 'fdo' }, (p, lt) => {
  const tF = cue(p, 'Fernando'), tG = cue(p, 'ganhou'), tI = cue(p, 'ilha'), tR = cue(p, 'rei'), open = lt > tI - 0.1;
  pl(0.2, () => { s4Wall('#f2dcb8', '#d8c098'); s4StainedGlass(540, 520, 280, 340, lt); s3Banner(160, 1100, 0.9, lt, '#c4302a'); s3Banner(920, 1100, 0.9, lt, '#1f3a8a'); });
  pl(1, () => {
    s3Floor(1300, '#c8a46a', '#a8843a', { tiles: true });
    hum(780, G + 30, 0.92, P_(N5.manuel, { focus: lt > tR - 0.1 ? 'man' : null, eyes: 'happy', mouth: tk4(lt, 0.4, 5), arms: lt > tG - 0.1 ? ['point', 'hip'] : ['hold', 'hip'], flip: true }));
    const k = EZ.o3(clamp((lt - tG + 0.2) / 0.5)), bx = lerp(640, 420, k);
    const g = hum(300, G + 30, 0.95, P_(N5.fernando, { focus: 'fdo', eyes: open ? 'wide' : 'happy', mouth: open ? 'o' : 'grin', arms: open ? ['up', 'up'] : ['hold', 'hold'], jump: hopAt4(lt, tF, 40, 0.3) + hopAt4(lt, tI, 50, 0.3) }));
    cbGiftBox(bx, G - 280, 0.9, open ? 1 : 0, '#ffd23f');
    if (open) { n5Island(bx, G - 420 - 120 * EZ.back(clamp((lt - tI + 0.1) / 0.4)), 0.55, lt, EZ.back(clamp((lt - tI + 0.1) / 0.4))); n1Spark(bx, G - 520, lt, 8, 220); }
  });
  if (open) fx(() => cbStamp('UMA ILHA!', 540, 640, 110, clamp((lt - tI + 0.05) / 0.25), '#2f9a4a', -0.1));
  sign('FERNANDO', 'DE NORONHA', lt, 0);
});
// ================================================================ 12 «…e nunca pisou lá.»
// split: the island far away in the sea, an empty beach chair; Fernando in Lisbon in pyjamas puts the map in a drawer
scene('fernanda3', { z1: 0.86, ty: 930, wide: 1 }, (p, lt) => {
  const tN = cue(p, 'nunca'), tP = cue(p, 'pisou'), on = lt > tN - 0.05;
  pl(0.2, () => { s5Grad(['#5bc0ff', '#9fdcff', '#e8f8ff']); cbSea(1000, 600); n5Island(800, 980, 0.7, lt); cbShape(cbP.rr(860, 930, 70, 20, 6), '#e0403a', { flat: true, shade: 0, lw: 3 }); });
  pl(1, () => {
    cbShape(cbP.rr(-100, 1040, 640, 300, 0), '#e8d8b8', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(40, 1080, 360, 40, 10), '#a8643a', { flat: true, shade: 0, lw: 5 });
    s3Desk(220, 1300, 360, 1);
    hum(320, G + 30, 0.9, P_({ ...N5.fernando, cloth: { type: 'robe', color: '#7fb8e8', trim: '#ffffff', sash: '#ffffff' }, hat: 'kerchief', hatC: '#5bc0ff' }, { focus: 'fdo', eyes: on ? 'closed' : 'happy', mouth: on ? 'smile' : tk4(lt), arms: on ? [[1.6, 0.4], 'hip'] : ['hold', 'hip'], lean: on ? 0.1 : 0, hold: (hx, hy) => (on ? 0 : s3Paper(hx, hy - 60, 0.5, 0.1, 'ILHA')) }));
    if (lt > tP - 0.05) { ctx.save(); ctx.translate(820, 880); cbNoSign(0, 0, 90, inK(lt, tP - 0.05, 0.25), () => { cbShape(cbP.ell(0, 10, 30, 44), '#a8643a', { flat: true, shade: 0, lw: 4 }); }); ctx.restore(); }
  });
  if (on) fx(() => cbStamp('NUNCA FOI', 540, 640, 110, clamp((lt - tN + 0.05) / 0.25), '#e0403a', -0.1));
  sign('FERNANDO', 'NUNCA PISOU LÁ', lt, 0);
});
