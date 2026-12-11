// =====================================================================
//  SCENES «Estados 1» — o que o seu estado diz sobre você. One chapter (ESTADO #n) per state; every sentence is split
//  into shots of ~1.5 s cut ON the words (src/timeline.js, `at`), and EVERY shot shows something new (another action,
//  another prop, another place): sh = p.setup picks what the shot shows. Shot 1 of a state: the place + the state's
//  name; shot 2: «você é [LABEL]» stamped; then the proof in 2–3 different pictures.
// =====================================================================
Object.assign(BADGE, { sp1: 1, sp2: 1, rj1: 2, rj2: 2, mg1: 3, mg2: 3, ba1: 4, ba2: 4, pr1: 5, pr2: 5, rs1: 6, rs2: 6, pe1: 7, pe2: 7, ce1: 8, ce2: 8, pa1: 9, pa2: 9, es1: 10, es2: 10, sc1: 11, sc2: 11, go1: 12, go2: 12, ac1: 13, ac2: 13 });
const stamp = (str, lt, t0, c, y = 1080, rot = -0.1) => { if (lt > t0 - 0.05) fx(() => cbStamp(str, 540, y, str.length > 12 ? 70 : str.length > 9 ? 88 : 110, clamp((lt - t0 + 0.05) / 0.25), c, rot)); };
const H_ = (who, x, s, o = {}) => hum(x, G + 30, s, P_(who, o));
const at0 = (p) => p.st - p.base;   // start of this shot, in the action's time
const slam = (str, lt, t, c) => { if (lt < t + 1.2) teamSlam(str, lt, t, c, 1120); };
const pinPop = (lt, t) => fx(() => e1Pin(540, 760, 1.1, EZ.back(clamp((lt - t + 0.05) / 0.3))));
const hit = (lt, t) => { if (lt - t > -0.05 && lt - t < 0.4) n3Puff(540, 1250, 1.3, clamp((lt - t) / 0.4)); };
const city = (c = ['#9aa8b8', '#c8d0da', '#e8ecf0'], bc = ['#7a8494', '#8a92a2', '#6a7484', '#9098a8', '#7e8898']) => { s5Grad(c); for (let k = 0; k < 6; k++) s5Blocks(-180 + k * 230, 380 + (k % 3) * 120, 220, 1000, bc[k % bc.length], { bh: 70, bw: 60 }); };
const beach = (lt) => { s5Grad(['#4ab0f0', '#9cd8ff', '#e8f8ff']); s5Sun(860, 320, 90, lt); s5Clouds(lt, 260, 3); svSea(1120); s5Ground(1300, '#f6dca0', '#e8c888', {}); };
const room = (w1, w2, f1, f2) => { s4Wall(w1, w2); s3Floor(1300, f1, f2, {}); };
const extras = (lt, n, x0, dx, s, o = {}) => { for (let i = 0; i < n; i++) H_(extra(i + (o.seed || 0)), x0 + i * dx, s, { eyes: o.eyes || 'open', mouth: o.mouth || 'flat', arms: o.arms || ['down', 'down'], jump: o.jump ? hop4(lt, 14, 8 + i) : 0, flip: i % 2 === 1, lean: o.lean ? Math.sin(lt * 8 + i) * 0.12 : 0, brows: o.brows || 0 }); };

// ================================================================ 1 SÃO PAULO «Se você nasceu em São Paulo… você é viciado em trabalho.»
scene('sp1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tS = cue(p, 'São'), tV = cue(p, 'viciado');
  if (sh === 1) {   // the grey city, cars passing, he hurries with a coffee and the phone at his ear
    pl(0.2, () => city());
    pl(1, () => { s5Ground(1300, '#8a8a92', '#76767e', {}); for (let k = 0; k < 2; k++) s5Car(mod(lt * 420 + k * 700, 1500) - 250, 1300, 0.6, ['#e0302a', '#ffd23f'][k], lt);
      const g = H_(E1.sp, 540, 1.0, { focus: 'sp', eyes: 'open', mouth: tk4(lt, 0.5, 8), arms: ['swing', [2.6, -2.2]], walk: 1.6 }); cbPhone(g.head[0] + g.r * 0.9, g.head[1] + 10, 0.4); });
    pinPop(lt, tS); slam('SÃO PAULO', lt, tS, '#e0302a');
  } else {   // the office: papers pile up, he types like crazy
    pl(0.2, () => { room('#dfe6ee', '#cfd8e2', '#b8c0cc', '#a8b0bc'); cbWindow(540, 300, 600, 380, () => city()); });
    pl(1, () => { const g = H_(E1.sp, 540, 0.95, { focus: 'sp', eyes: 'wide', mouth: 'flat', brows: -0.5, arms: [[1.2 + Math.sin(lt * 30) * 0.15, -0.9], [1.2 + Math.cos(lt * 30) * 0.15, -0.9]] });
      e1Desk(540, 1230, 640); cbLaptop(540, 1190, 0.9, { screen: () => { for (let k = 0; k < 5; k++) cbLine([[-120, -60 + k * 26], [-120 + 100 + mod(lt * 300 + k * 50, 140), -60 + k * 26]], { w: 8, c: '#7fd6ff' }); } });
      e1Papers(270, 1190, 4 + Math.min(12, Math.floor((lt - at0(p)) * 8)), lt); e1Papers(810, 1190, 6 + Math.min(10, Math.floor((lt - at0(p)) * 6)), lt); s5Sweat(g, lt); });
    stamp('VICIADO EM TRABALHO', lt, tV, '#2b3a5a');
  }
  sign('SÃO PAULO', '= VICIADO EM TRABALHO', lt, -1);
});
// «Tira férias… e responde e-mail da praia.»
scene('sp2', { z1: 0.9, ty: 930 }, (p, lt) => {
  const sh = p.setup, tF = cue(p, 'férias'), tE = cue(p, 'e-mail');
  pl(0.2, () => beach(lt));
  pl(1, () => {
    e1BeachChair(540, 1330, 1.1); cbPalm(140, 1330, 1.0, lt);
    if (sh === 1) { H_(E1.sp, 560, 0.9, { focus: 'sp', eyes: 'closed', mouth: 'smile', arms: [[2.6, -2.3], [2.6, -2.3]], jump: -60, cloth: { color: '#ff8a2a', trim: '#ffd23f' } }); fx(() => bigText('FÉRIAS!', 540, 1100, 140, inK(lt, tF - 0.05, 0.25), { color: '#ffd23f', rot: -0.05 })); }
    else { const g = H_(E1.sp, 560, 0.9, { focus: 'sp', eyes: 'wide', mouth: 'flat', brows: -0.5, arms: [[1.3 + Math.sin(lt * 30) * 0.12, -1.0], [1.3 + Math.cos(lt * 30) * 0.12, -1.0]], jump: -60, cloth: { color: '#ff8a2a', trim: '#ffd23f' } });
      cbLaptop(560, 1160, 0.7, { screen: () => cbText('E-MAIL', 0, 14, 44, { color: '#ffffff', stroke: 0 }) }); s5Sweat(g, lt);
      const n = Math.min(99, 1 + Math.floor(Math.max(0, lt - tE) * 40)); e1Mail(820, 760, 1.0, inK(lt, tE - 0.05, 0.25), n); }
  });
  if (sh === 2) stamp('DA PRAIA?!', lt, tE + 0.3, '#2a8ad8');
  sign('SÃO PAULO', '= VICIADO EM TRABALHO', lt, -1);
});
// ================================================================ 2 RIO «Se você é do Rio de Janeiro… você é mentiroso.»
scene('rj1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tR = cue(p, 'Rio'), tM = cue(p, 'mentiroso');
  pl(0.2, () => { s5Grad(['#ff9a7a', '#ffc8a8', '#fff0e0']); cbRioMountains({}); svSea(1180); s5Ground(1300, '#f2dca8', '#e0c890', {}); });
  pl(1, () => {
    if (sh === 1) { const g = H_(E1.rj, 540, 1.0, { focus: 'rj', eyes: 'happy', mouth: 'grin', arms: ['hip', 'wave'], jump: hop4(lt, 10, 7) }); s5Shades(g); }
    else { const grow = clamp((lt - tM + 0.05) / 0.6); const g = H_(E1.rj, 520, 1.0, { focus: 'rj', eyes: grow > 0 ? 'wide' : 'happy', mouth: grow > 0 ? 'o' : 'smirk', arms: grow > 0 ? ['up', 'up'] : ['hip', 'point'] }); e1Nose(g, 0.15 + 1.0 * EZ.o3(grow)); if (grow > 0) n1Spark(g.head[0] + g.r * 2.6, g.head[1], lt, 5, 60); }
  });
  if (sh === 1) { pinPop(lt, tR); slam('RIO DE JANEIRO', lt, tR, '#ffd23f'); }
  else stamp('MENTIROSO', lt, tM, '#e0302a');
  sign('RIO DE JANEIRO', '= MENTIROSO', lt, -1);
});
// «Daqueles que diz “tô chegando”… ainda no banho.»
scene('rj2', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tT = cue(p, 'tô'), tB = cue(p, 'banho');
  if (sh === 1) {   // the friend waits at the bar, checks the watch: the message TÔ CHEGANDO! pops on her phone
    pl(0.2, () => { s5Grad(['#ffb07a', '#ffd8b0', '#fff4e6']); cbRioMountains({}); s5Ground(1300, '#c8b8a0', '#b8a890', {}); });
    pl(1, () => { cbShape(cbP.rr(260, 1080, 560, 40, 10), '#a8743f', { bb: [1080, 1120], shade: 6, lw: 6 }); const g = H_(extra(1), 540, 0.95, { focus: 'x1', eyes: 'open', mouth: 'flat', brows: -0.6, arms: ['hip', [1.6, -1.6]] });
      const h = g.hand(1); cbPhone(h[0] + 20, h[1] - 80, 0.6, { screen: () => { if (lt > tT - 0.05) { cbShape(cbP.rr(-52, -40, 104, 60, 10), '#3cc46a', { flat: true, shade: 0, lw: 3 }); cbText('TÔ', 0, -16, 24, { color: '#fff', stroke: 0 }); cbText('CHEGANDO!', 0, 10, 18, { color: '#fff', stroke: 0 }); } } }); });
    if (lt > tT - 0.05) fx(() => bigText('“TÔ CHEGANDO!”', 540, 1080, 96, inK(lt, tT - 0.05, 0.25), { color: '#3cc46a', rot: -0.04 }));
  } else {   // reveal: he is still in the shower, foam on the head, typing
    pl(0.2, () => e1Bathroom(lt));
    pl(1, () => { e1ShowerHead(540, 360, lt, 1); const g = H_(E1.rj, 540, 1.0, { focus: 'rj', eyes: 'happy', mouth: 'grin', arms: ['hip', [1.6, -1.6]], cloth: { color: E1.rj.skin, trim: E1.rj.skin } }); e1Foam(g, lt); const h = g.hand(1); cbPhone(h[0] + 20, h[1] - 80, 0.55); });
    stamp('NO BANHO', lt, tB, '#2a8ad8');
  }
  sign('RIO DE JANEIRO', '= MENTIROSO', lt, -1);
});
// ================================================================ 3 MINAS «Se você nasceu em Minas… você é mão de vaca.»
scene('mg1', { z1: 0.9, ty: 930, wide: true }, (p, lt) => {
  const sh = p.setup, tM = cue(p, 'Minas'), tV = cue(p, 'vaca');
  pl(0.2, () => { s5Grad(['#7ac0f0', '#b8e0ff', '#f0f8ff']); s5Clouds(lt, 300, 3); svHills(1000, {}); s5Ground(1300, '#7fb64e', '#6aa03e', {}); });
  pl(1, () => {
    if (sh === 1) { s5Fence(1250, -40, 1120); H_(E1.mg, 540, 1.0, { focus: 'mg', eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'] }); }
    else { const cow = lt > tV - 0.05; if (cow) s5Cow(slide4(lt, tV - 0.05, 1500, 790, 0.35), 1300, 0.85, lt, { moo: true });
      const g = H_(E1.mg, 330, 1.0, { focus: 'mg', eyes: 'open', mouth: 'flat', brows: -0.6, arms: ['cross', 'cross'] }); cbWallet(g.head[0] + 10, g.head[1] + g.r * 3.2, 0.4, lt); }
  });
  if (sh === 1) { pinPop(lt, tM); slam('MINAS GERAIS', lt, tM, '#c4302a'); } else stamp('MÃO DE VACA', lt, tV, '#7a4a2a');
  sign('MINAS GERAIS', '= MÃO DE VACA', lt, -1);
});
// «Tem dinheiro escondido numa meia… e jura que tá liso.»
scene('mg2', { z1: 0.9, ty: 930, wide: true }, (p, lt) => {
  const sh = p.setup, tM = cue(p, 'meia'), tL = cue(p, 'liso');
  pl(0.2, () => room('#f2dcc0', '#e8ccaa', '#c8a070', '#b08858'));
  pl(1, () => {
    if (sh === 1) { e1Wardrobe(720, 1300, 1); const g = H_(E1.mg, 380, 1.0, { focus: 'mg', eyes: 'open', mouth: 'smirk', arms: ['down', [2.3, -0.3]], look: 1 }); const h = g.hand(1);
      e1Sock(h[0], h[1] + 40, 1.1 * inK(lt, tM - 0.2, 0.3), 0.2); if (lt > tM) for (let k = 0; k < 4; k++) { const q = mod((lt - tM) * 0.8 + k / 4, 1); cbBill(h[0] + (k - 1.5) * 80 * q, h[1] - 120 - 300 * q, 0.5, q * 5 + k); } }
    else { const g = H_(E1.mg, 360, 0.95, { focus: 'mg', eyes: 'wide', mouth: 'wavy', arms: ['shrug', 'shrug'] }); e1Pockets(g, inK(lt, tL - 0.3, 0.3)); s5Sweat(g, lt);
      H_(extra(3), 700, 0.85, { eyes: 'open', mouth: 'flat', brows: -0.6, arms: ['cross', 'cross'], flip: true }); fx(() => n3Bubble(540, 600, 'ME EMPRESTA?', inK(lt, at0(p), 0.25), {})); }
  });
  if (sh === 1) { if (lt > tM - 0.05) fx(() => bigText('NA MEIA', 540, 1100, 120, inK(lt, tM - 0.05, 0.25), { color: '#3cc46a', rot: 0.05 })); } else stamp('TÁ LISO?', lt, tL, '#e0302a');
  sign('MINAS GERAIS', '= MÃO DE VACA', lt, -1);
});
// ================================================================ 4 BAHIA «Se você é da Bahia… você é a pessoa mais alegre do Brasil.»
const pelo = (lt) => { s5Grad(['#4ab0f0', '#9cd8ff', '#e8f8ff']); for (let k = 0; k < 6; k++) s5Blocks(-160 + k * 220, 520 + (k % 2) * 60, 210, 900, ['#ffd23f', '#ff6a8a', '#5bc0ff', '#9be37a', '#ff9f4a', '#b89cff'][k], { bh: 80, bw: 70 }); s5Ground(1300, '#d8c8a8', '#c8b898', {}); cbBunting(0, 420, 1080, 'party'); };
scene('ba1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tB = cue(p, 'Bahia'), tA = cue(p, 'alegre');
  pl(0.2, () => (sh === 1 ? pelo(lt) : sunburst4(540, 760, lt, ['#ffd23f', '#ff9f4a'])));
  pl(1, () => {
    if (sh === 1) H_(E1.ba, 540, 1.0, { focus: 'ba', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], lean: Math.sin(lt * 6) * 0.15, jump: hop4(lt, 14, 7) });
    else { H_(E1.ba, 540, 1.0, { focus: 'ba', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop4(lt, 30, 8) }); fx(() => cbConfetti('ba', 50, -400)); }
  });
  if (sh === 1) { pinPop(lt, tB); slam('BAHIA', lt, tB, '#ff4f7a'); } else stamp('A MAIS ALEGRE', lt, tA, '#ff4f7a');
  sign('BAHIA', '= A MAIS ALEGRE DO BRASIL', lt, -1);
});
// «Chega numa festa morta… e em cinco minutos tá todo mundo dançando.»
scene('ba2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const sh = p.setup, tM = cue(p, 'morta'), tC = cue(p, 'cinco'), tD = cue(p, 'dançando'), on = sh === 3;
  pl(0.2, () => { room(on ? '#3a2a5a' : '#8a8a92', on ? '#2a1a4a' : '#7a7a82', on ? '#4a3a6a' : '#9a9aa2', on ? '#3a2a5a' : '#8a8a92'); if (on) cbDiscoLights(lt, 120); });
  pl(1, () => {
    if (sh === 1) { extras(lt, 4, 180, 240, 0.82, { eyes: 'closed', mouth: 'flat' }); }
    else if (sh === 2) { extras(lt, 3, 160, 200, 0.78, { eyes: 'wide', mouth: 'o' }); H_(E1.ba, slide4(lt, at0(p), 1300, 820, 0.35), 0.95, { focus: 'ba', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], jump: hop4(lt, 20, 8) }); cbNotes(820, 600, lt, 5, '#ffd23f'); }
    else { extras(lt, 4, 140, 200, 0.75, { eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], jump: true, lean: true }); H_(E1.ba, 940, 0.8, { focus: 'ba', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'cheer'], jump: hop4(lt, 26, 9), lean: Math.sin(lt * 8) * 0.2 }); fx(() => cbConfetti('ba2', 40, -300)); }
  });
  if (sh === 1) { if (lt > tM - 0.05) fx(() => bigText('FESTA MORTA...', 540, 1080, 100, inK(lt, tM - 0.05, 0.25), { color: '#c8ccd4', rot: -0.03 })); }
  else if (sh === 2) { if (lt > tC - 0.05) fx(() => bigText('5 MINUTOS', 540, 1080, 110, inK(lt, tC - 0.05, 0.25), { color: '#ffd23f', rot: 0.04 })); }
  else stamp('TODO MUNDO!', lt, Math.min(tD, at0(p) + 0.3), '#ff4f7a');
  sign('BAHIA', '= A MAIS ALEGRE DO BRASIL', lt, -1);
});
// ================================================================ 5 PARANÁ «Se você nasceu no Paraná… você é teimoso.»
const pinhais = (lt) => { s5Grad(['#8ab0d0', '#c0d8ea', '#eef4f8']); s5Clouds(lt, 300, 4, 0.9); for (const [x, s] of [[120, 1.0], [360, 0.8], [760, 0.9], [980, 1.1]]) t1Araucaria(x, 1240, s); s5Ground(1300, '#7fae5e', '#6a9a4e', {}); };
scene('pr1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tP = cue(p, 'Paraná'), tT = cue(p, 'teimoso');
  pl(0.2, () => pinhais(lt));
  pl(1, () => {
    if (sh === 1) { const g = H_(E1.pr, 540, 1.0, { focus: 'pr', eyes: 'open', mouth: 'smile', arms: ['hip', 'wave'] }); ctx.save(); ctx.globalAlpha = 0.6; cbShape(cbP.ell(g.head[0] + g.r * 1.2 + mod(lt, 1) * 40, g.head[1] + 20, 30 + mod(lt, 1) * 20, 20), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); }
    else H_(E1.pr, 540, 1.0, { focus: 'pr', eyes: 'open', mouth: 'flat', brows: -0.7, arms: ['cross', 'cross'], look: Math.sin(lt * 12) * 18 });
  });
  if (sh === 1) { pinPop(lt, tP); slam('PARANÁ', lt, tP, '#2f6fb3'); } else stamp('TEIMOSO', lt, tT, '#2f6fb3');
  sign('PARANÁ', '= TEIMOSO', lt, -1);
});
// «Fala “leite quente” do seu jeito… e jura que o resto do Brasil é que fala errado.»
scene('pr2', { z1: 0.88, ty: 930, wide: true }, (p, lt) => {
  const sh = p.setup, tL = cue(p, 'leite'), tE = cue(p, 'errado');
  pl(0.2, () => pinhais(lt));
  pl(1, () => {
    if (sh === 1) { H_(E1.pr, 540, 1.0, { focus: 'pr', eyes: 'happy', mouth: tk4(lt, 0.5, 6), arms: ['hip', 'point'] }); fx(() => bigText('LEITE QUENTE', 540, 640, 110, inK(lt, tL - 0.05, 0.25), { color: '#ffffff', rot: -0.03 })); }
    else if (sh === 2) { extras(lt, 3, 200, 340, 0.85, { eyes: 'happy', mouth: 'grin', arms: ['hip', 'wave'], seed: 2 }); fx(() => bigText('LEITCHI QUENTCHI', 540, 640, 90, inK(lt, at0(p), 0.25), { color: '#ffd23f', rot: 0.03 })); }
    else { extras(lt, 2, 700, 230, 0.8, { eyes: 'wide', mouth: 'o', seed: 2 }); H_(E1.pr, 300, 1.0, { focus: 'pr', eyes: 'open', mouth: 'shout', brows: -0.7, arms: ['hip', 'point'], jump: hopAt4(lt, tE, 30, 0.3) }); fx(() => svBigX(820, 900, 200, inK(lt, tE - 0.05, 0.25))); }
  });
  if (sh === 3) stamp('ERRADO!', lt, tE, '#e0302a');
  sign('PARANÁ', '= TEIMOSO', lt, -1);
});
// ================================================================ 6 RIO GRANDE DO SUL «Se você é gaúcho… você é orgulhoso.»
const pampa = (lt) => { s5Grad(['#6ab0e8', '#a8d8f8', '#eef8ff']); s5Clouds(lt, 280, 3); svHills(1050, {}); s5Ground(1300, '#8ac05a', '#76aa4a', {}); };
scene('rs1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tG = cue(p, 'gaúcho'), tO = cue(p, 'orgulhoso');
  pl(0.2, () => pampa(lt));
  pl(1, () => {
    if (sh === 1) { const g = H_(E1.rs, 540, 1.0, { focus: 'rs', eyes: 'happy', mouth: 'smile', arms: ['hip', [1.7, -1.7]] }); const h = g.hand(1); e1Cuia(h[0], h[1], 0.9); }
    else { e1FlagRS(700, 760, 1.4, lt); const g = H_(E1.rs, 420, 1.05, { focus: 'rs', eyes: 'closed', mouth: 'smirk', arms: ['hip', 'hip'], lean: -0.08 }); n1Spark(g.head[0], g.head[1], lt, 6, 140); }
  });
  if (sh === 1) { pinPop(lt, tG); slam('RIO GRANDE DO SUL', lt, tG, '#1f8a3a'); } else stamp('ORGULHOSO', lt, tO, '#1f8a3a');
  sign('RIO GRANDE DO SUL', '= ORGULHOSO', lt, -1);
});
// «Sabe o hino do seu estado… melhor que o do Brasil.»
scene('rs2', { z1: 0.9, ty: 930 }, (p, lt) => {
  const sh = p.setup, tH = cue(p, 'hino'), tB = cue(p, 'Brasil');
  pl(0.2, () => pampa(lt));
  pl(1, () => {
    if (sh === 1) { e1FlagRS(780, 760, 1.6, lt); const g = H_(E1.rs, 400, 1.05, { focus: 'rs', eyes: 'closed', mouth: tk4(lt, 0.5, 5), arms: ['down', [1.2, -2.3]] }); cbNotes(g.head[0] + 120, g.head[1] - 60, lt, 6, '#1f8a3a'); }
    else { cbFlagBR(800, 820, 0.7 * inK(lt, at0(p), 0.3)); const g = H_(E1.rs, 400, 1.05, { focus: 'rs', eyes: 'wide', mouth: 'wavy', arms: ['shrug', 'shrug'] }); s5Sweat(g, lt); fx(() => n3Bubble(540, 600, 'LÁ LÁ LÁ...?', inK(lt, tB - 0.1, 0.25), {})); }
  });
  if (sh === 1) { if (lt > tH - 0.05) fx(() => bigText('HINO DO RS', 540, 1080, 120, inK(lt, tH - 0.05, 0.25), { color: '#ffd23f', rot: -0.04 })); } else stamp('E O DO BRASIL?', lt, tB, '#1f4ab8');
  sign('RIO GRANDE DO SUL', '= ORGULHOSO', lt, -1);
});
// ================================================================ 7 PERNAMBUCO «Se você nasceu em Pernambuco… você é exagerado.»
const olinda = (lt) => { s5Grad(['#4ab0f0', '#9cd8ff', '#e8f8ff']); for (let k = 0; k < 5; k++) s5Blocks(-140 + k * 260, 560 + (k % 2) * 80, 240, 900, ['#ff9f4a', '#5bc0ff', '#ffd23f', '#ff6a8a', '#9be37a'][k], { bh: 80, bw: 70 }); s5Ground(1300, '#d8c8a8', '#c8b898', {}); };
scene('pe1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tP = cue(p, 'Pernambuco'), tE = cue(p, 'exagerado');
  pl(0.2, () => (sh === 1 ? olinda(lt) : sunburst4(540, 760, lt, ['#ff6a5a', '#ffd23f'])));
  pl(1, () => {
    if (sh === 1) { const g = H_(E1.pe, 540, 1.0, { focus: 'pe', eyes: 'happy', mouth: 'grin', arms: ['cheer', [2.6, -0.2]], jump: hop4(lt, 40, 7), lean: Math.sin(lt * 7) * 0.12 }); const h = g.hand(1); e1Umbrella(h[0], h[1], 0.9, lt); }
    else { const s = lerp(0.9, 1.45, EZ.back(clamp((lt - tE + 0.05) / 0.4))); const g = H_(E1.pe, 540, s, { focus: 'pe', eyes: 'wide', mouth: 'shout', arms: ['hip', [1.6, -0.3]] }); const h = g.hand(1); e1Megaphone(h[0] - 10, h[1] - 20, 0.8 * s, -0.2); }
  });
  if (sh === 1) { pinPop(lt, tP); slam('PERNAMBUCO', lt, tP, '#ffd23f'); } else stamp('EXAGERADO', lt, tE, '#e0302a');
  sign('PERNAMBUCO', '= EXAGERADO', lt, -1);
});
// «Tudo lá é “o maior do mundo”… e você vai brigar com a Paraíba aqui nos comentários.»
scene('pe2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const sh = p.setup, tM = cue(p, 'maior'), tP = cue(p, 'Paraíba'), tC = cue(p, 'comentários');
  pl(0.2, () => { s5Grad(['#1a1a4a', '#3a2a6a', '#6a3a7a']); s5Stars(40, 0.7); cbBunting(0, 380, 1080, 'party'); cbBunting(0, 520, 1080, 'party'); s5Ground(1300, '#b8a078', '#a89068', {}); });
  pl(1, () => {
    if (sh === 1) { e1Fogueira(800, 1300, 1.2, lt); H_(E1.pe, 380, 1.0, { focus: 'pe', eyes: 'happy', mouth: 'shout', arms: ['cheer', 'point'], jump: hopAt4(lt, tM, 40, 0.3) }); fx(() => bigText('O MAIOR DO MUNDO!', 540, 680, 92, inK(lt, tM - 0.05, 0.25), { color: '#ffd23f', rot: -0.04 })); }
    else if (sh === 2) { const x = slide4(lt, at0(p), 1400, 760, 0.35); H_(E1.pb, x, 0.95, { focus: 'pb', eyes: 'open', mouth: 'shout', brows: -0.7, arms: ['point', 'hip'], flip: true }); H_(E1.pe, 320, 0.95, { focus: 'pe', eyes: 'open', mouth: 'shout', brows: -0.7, arms: ['hip', 'point'] }); fx(() => bigText('PARAÍBA', 760, 640, 100, inK(lt, tP - 0.05, 0.25), { color: '#ffffff', rot: 0.04 })); }
    else { H_(E1.pb, 760, 0.9, { eyes: 'open', mouth: tk4(lt, 0.5, 9), brows: -0.7, arms: ['point', 'swing'], flip: true }); H_(E1.pe, 320, 0.9, { focus: 'pe', eyes: 'open', mouth: tk4(lt, 0.5, 8), brows: -0.7, arms: ['swing', 'point'] });
      for (let k = 0; k < 6; k++) { const t = at0(p) + k * 0.12; if (lt > t) n2Comment(160 + (k % 3) * 380, 520 + Math.floor(k / 3) * 230, 0.8 * EZ.back(clamp((lt - t) / 0.25)), lt); } }
  });
  if (sh === 3) stamp('BRIGA NOS COMENTÁRIOS', lt, tC, '#e0302a', 1140);
  sign('PERNAMBUCO', '= EXAGERADO', lt, -1);
});
// ================================================================ 8 CEARÁ «Se você é do Ceará… você é palhaço.»
scene('ce1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tC = cue(p, 'Ceará'), tP = cue(p, 'palhaço');
  pl(0.2, () => (sh === 1 ? beach(lt) : sunburst4(540, 760, lt, ['#ff8a2a', '#ffd23f'])));
  pl(1, () => {
    const g = H_(E1.ce, 540, 1.0, { focus: 'ce', eyes: sh === 1 ? 'happy' : 'closed', mouth: 'grin', arms: sh === 1 ? ['hip', 'wave'] : [[2.4, 0.8], [2.4, 0.8]], jump: hop4(lt, sh === 1 ? 10 : 22, 9), lean: sh === 2 ? Math.sin(lt * 10) * 0.1 : 0 });
    if (sh === 2 && lt > tP - 0.05) { ctx.save(); const k = EZ.back(clamp((lt - tP + 0.05) / 0.25)); ctx.translate(g.head[0], g.head[1]); ctx.scale(k, k); ctx.translate(-g.head[0], -g.head[1]); e1ClownNose(g); ctx.restore(); }
  });
  if (sh === 1) { pinPop(lt, tC); slam('CEARÁ', lt, tC, '#ff8a2a'); } else { stamp('PALHAÇO', lt, tP, '#e0302a'); if (lt > tP) fx(() => { for (let i = 0; i < 2; i++) cbText('KKKK', [200, 880][i], 780 + Math.sin(lt * 9 + i) * 12, 72, { color: '#ffd23f', stroke: 8 }); }); }
  sign('CEARÁ', '= PALHAÇO', lt, -1);
});
// «Ri na hora mais séria… até em velório.»
scene('ce2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const sh = p.setup, tS = cue(p, 'séria'), tV = cue(p, 'velório');
  pl(0.2, () => { room('#3a3448', '#2a2438', '#4a4250', '#3a3240'); for (const x of [160, 920]) s3Candle(x, 1000, 1.2, lt, x); });
  pl(1, () => {
    n4Coffin(540, 1180, 0.9, 0, 0);
    const laugh = sh === 2;
    extras(lt, 2, 160, 760, 0.82, { eyes: laugh ? 'open' : 'teary', mouth: laugh ? 'flat' : 'wavy', brows: laugh ? -0.7 : 0.4, seed: 4 });
    const g = H_(E1.ce, 540, 0.85, { focus: 'ce', eyes: laugh ? 'closed' : 'wide', mouth: laugh ? 'grin' : 'flat', arms: laugh ? [[2.4, 0.8], 'hip'] : [[1.9, -2.2], [1.9, -2.2]], jump: laugh ? hop4(lt, 16, 11) : 0, cloth: { color: '#2b2b30', trim: '#4a4a58' } });
    if (!laugh) { ctx.save(); ctx.globalAlpha = 0.5; cbShape(cbP.ell(g.head[0] - g.r * 0.6, g.head[1] + g.r * 0.25, g.r * 0.25, g.r * 0.2), '#ff9a9a', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(g.head[0] + g.r * 0.6, g.head[1] + g.r * 0.25, g.r * 0.25, g.r * 0.2), '#ff9a9a', { flat: true, shade: 0, line: false }); ctx.restore(); }
  });
  if (sh === 1) { if (lt > tS - 0.05) fx(() => bigText('SEGURA...', 540, 1080, 120, inK(lt, tS - 0.05, 0.25), { color: '#c8ccd4', rot: -0.03 })); }
  else { stamp('ATÉ EM VELÓRIO', lt, tV, '#e0302a'); fx(() => cbText('KKKKK', 540, 720 + Math.sin(lt * 12) * 10, 90, { color: '#ffd23f', stroke: 9 })); }
  sign('CEARÁ', '= PALHAÇO', lt, -1);
});
// ================================================================ 9 PARÁ «Se você nasceu no Pará… você é ciumento. Do seu açaí.»
const rio = (lt) => { s5Grad(['#5ab8e0', '#a8e0f0', '#f0fcff']); s5Clouds(lt, 300, 3); for (const x of [80, 260, 860, 1020]) svTree(x, 1150, 1.3, 'pa' + x, '#2f8a3a'); svSea(1150); s5Ground(1300, '#c8a878', '#b89868', {}); };
scene('pa1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tP = cue(p, 'Pará'), tC = cue(p, 'ciumento'), tA = cue(p, 'açaí');
  pl(0.2, () => (sh === 2 ? sunburst4(540, 760, lt, ['#b85ad8', '#7a2a8a']) : rio(lt)));
  pl(1, () => {
    if (sh === 1) { const g = H_(E1.pa, 540, 1.0, { focus: 'pa', eyes: 'happy', mouth: 'smile', arms: [[1.1, -1.4], [1.1, -1.4]] }); e1Acai(540, g.head[1] + g.r * 3.6, 0.7, lt); }
    else if (sh === 2) { const g = H_(E1.pa, 540, 1.0, { focus: 'pa', eyes: 'open', mouth: 'flat', brows: -0.7, arms: [[0.9, -1.9], [0.9, -1.9]] }); e1Acai(540, g.head[1] + g.r * 4.2, 0.85, lt); }
    else { e1Acai(400, 1180, 1.3, lt); e1Fish(820, 1130, 1.2); s5Hearts(540, 700, lt, 5, '#b85ad8'); }
  });
  if (sh === 1) { pinPop(lt, tP); slam('PARÁ', lt, tP, '#7a2a8a'); } else if (sh === 2) stamp('CIUMENTO', lt, tC, '#7a2a8a'); else stamp('DO AÇAÍ!', lt, tA, '#7a2a8a');
  sign('PARÁ', '= CIUMENTO', lt, -1);
});
// «Se alguém botar granola… acabou a amizade.»
scene('pa2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const sh = p.setup, tG = cue(p, 'granola'), tA = cue(p, 'acabou');
  pl(0.2, () => room('#f2e2f6', '#e6d0ec', '#c8a8d0', '#b898c0'));
  pl(1, () => {
    s5Table(1180, 700);
    const gr = sh === 1 ? clamp((lt - tG + 0.1) / 0.6) : 1; e1Acai(540, 1150, 0.9, lt, gr);
    const fr = H_(extra(5), 820, 0.9, { focus: 'x5', eyes: sh === 1 ? 'happy' : 'wide', mouth: sh === 1 ? 'smile' : 'o', arms: sh === 1 ? ['hip', [1.6, 0.4]] : ['up', 'up'], flip: true });
    if (sh === 1) { const h = fr.hand(1); e1Granola(h[0] - 40, h[1] - 40, 0.7, lt); }
    H_(E1.pa, 260, 0.95, { focus: 'pa', eyes: sh === 1 ? 'wide' : 'open', mouth: sh === 1 ? 'o' : 'shout', brows: sh === 1 ? 0.5 : -0.8, arms: sh === 1 ? ['up', 'up'] : ['hip', 'point'] });
    if (sh === 2) n3BrokenHeart(540, 640, 1.4, clamp((lt - tA) / 0.3));
  });
  if (sh === 1) { if (lt > tG - 0.05) fx(() => bigText('GRANOLA?!', 540, 520, 110, inK(lt, tG - 0.05, 0.25), { color: '#d8a85a', rot: 0.04 })); } else stamp('ACABOU A AMIZADE', lt, tA, '#e0302a');
  sign('PARÁ', '= CIUMENTO', lt, -1);
});
// ================================================================ 10 ESPÍRITO SANTO «Se você é do Espírito Santo… você é ladrão.»
scene('es1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tE = cue(p, 'Espírito'), tL = cue(p, 'ladrão');
  pl(0.2, () => (sh === 1 ? beach(lt) : (s5Grad(['#141a3a', '#2e2f63', '#3e3a70']), s5Stars(50, 0.8), s5Moon(840, 300, 70), s5Ground(1300, '#4a4a5a', '#3a3a4a', {}))));
  pl(1, () => {
    if (sh === 1) H_(E1.es, 540, 1.0, { focus: 'es', eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'] });
    else { const g = H_(E1.es, 520, 1.0, { focus: 'es', eyes: 'open', mouth: 'smirk', arms: [[0.8, -1.6], [1.4, -0.6]], walk: 0.6, lean: 0.12 }); e1Mask(g); e1Sack(g.hand(1)[0] + 40, g.hand(1)[1] + 120, 0.9); }
  });
  if (sh === 1) { pinPop(lt, tE); slam('ESPÍRITO SANTO', lt, tE, '#2a8ad8'); } else stamp('LADRÃO', lt, tL, '#e0302a');
  sign('ESPÍRITO SANTO', '= LADRÃO', lt, -1);
});
// «Ladrão do Wi-Fi do vizinho… e ainda reclama que tá lento.»
scene('es2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const sh = p.setup, tW = cue(p, 'Wi-Fi'), tL = cue(p, 'lento');
  pl(0.2, () => { s5Grad(['#7ac0f0', '#b8e0ff', '#f0f8ff']); cbHouse(830, 1300, 1.0, {}); s5Ground(1300, '#9ac06a', '#86ac5a', {}); s5Fence(1300, 580, 1100); });
  pl(1, () => {
    e1Router(830, 900, 0.8, lt);
    if (sh === 1) { e1Wifi(830, 860, 1.4, -0.9, lt); const g = H_(E1.es, 300, 1.0, { focus: 'es', eyes: 'happy', mouth: 'smirk', arms: ['down', [1.6, -1.6]] }); const h = g.hand(1); cbPhone(h[0] + 20, h[1] - 80, 0.55, { screen: () => e1Wifi(0, 20, 0.5, 0, lt) }); }
    else { const g = H_(E1.es, 300, 1.0, { focus: 'es', eyes: 'open', mouth: 'shout', brows: -0.8, arms: ['hip', [1.6, -1.6]], jump: hopAt4(lt, tL, 30, 0.3) }); const h = g.hand(1); cbPhone(h[0] + 20, h[1] - 80, 0.55, { bg: '#2b3a5a', screen: () => e1Spinner(0, 0, 34, lt) }); s5Sweat(g, lt); }
  });
  if (sh === 1) { if (lt > tW - 0.05) fx(() => bigText('WI-FI DO VIZINHO', 540, 1120, 96, inK(lt, tW - 0.05, 0.25), { color: '#2a8ad8', rot: -0.04 })); } else stamp('TÁ LENTO!', lt, tL, '#e0302a');
  sign('ESPÍRITO SANTO', '= LADRÃO', lt, -1);
});
// ================================================================ 11 SANTA CATARINA «Se você nasceu em Santa Catarina… você é metido.»
scene('sc1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tS = cue(p, 'Santa'), tM = cue(p, 'metido');
  pl(0.2, () => (sh === 1 ? beach(lt) : sunburst4(540, 760, lt, ['#c8b8f0', '#8a5ab8'])));
  pl(1, () => {
    if (sh === 1) H_(E1.sc, 540, 1.0, { focus: 'sc', eyes: 'open', mouth: 'smile', arms: ['hip', 'wave'], walk: 0.8 });
    else { const g = H_(E1.sc, 540, 1.0, { focus: 'sc', eyes: 'closed', mouth: 'smirk', arms: ['cross', 'cross'], lean: -0.1 }); s5Shades(g); n1Spark(g.head[0], g.head[1], lt, 6, 150); }
  });
  if (sh === 1) { pinPop(lt, tS); slam('SANTA CATARINA', lt, tS, '#8a5ab8'); } else stamp('METIDO', lt, tM, '#8a5ab8');
  sign('SANTA CATARINA', '= METIDO', lt, -1);
});
// «Acha que mora na Europa… só porque tem uma casinha alemã na sua rua.»
scene('sc2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const sh = p.setup, tE = cue(p, 'Europa'), tC = cue(p, 'casinha');
  pl(0.2, () => { s5Grad(['#7ac0f0', '#b8e0ff', '#f0f8ff']); s5Clouds(lt, 280, 3);
    if (sh === 1) { e1Enxaimel(540, 1300, 1.2); } else { for (let k = 0; k < 4; k++) s5Blocks(-160 + k * 300, 800, 260, 600, ['#e8d8b8', '#c8d8e8', '#f0c8a8', '#d8e8c8'][k], { bh: 80, bw: 70 }); e1Enxaimel(540, 1300, 0.5); }
    s5Ground(1300, '#a8a8b0', '#98989e', {}); });
  pl(1, () => {
    if (sh === 1) { e1EUFlag(180, 900, 0.9, lt); const g = H_(E1.sc, 780, 0.95, { focus: 'sc', eyes: 'happy', mouth: 'grin', arms: ['hip', [2.6, -0.6]] }); const h = g.hand(1); cbPhone(h[0], h[1] - 60, 0.5); fx(() => bigText('EUROPA!', 540, 640, 130, inK(lt, tE - 0.05, 0.25), { color: '#1f3a9a', rot: -0.04 })); }
    else { H_(E1.sc, 820, 0.8, { focus: 'sc', eyes: 'happy', mouth: 'grin', arms: ['hip', 'point'] }); extras(lt, 2, 160, 180, 0.75, { eyes: 'open', mouth: 'flat', seed: 6 }); }
  });
  if (sh === 2) stamp('UMA CASINHA', lt, tC, '#c4553a', 760);
  sign('SANTA CATARINA', '= METIDO', lt, -1);
});
// ================================================================ 12 GOIÁS «Se você é de Goiás… você é romântico.»
const cerrado = (lt, warm) => { s5Grad(warm ? ['#ff8a5a', '#ffc08a', '#ffe8c8'] : ['#7ac0f0', '#b8e0ff', '#f0f8ff']); s5Sun(860, 360, 90, lt, warm ? '#ffb05a' : '#ffd27a'); svHills(1060, {}); for (const x of [120, 950]) svTree(x, 1200, 1.0, 'go' + x, '#6a9a3a'); s5Ground(1300, '#c8b060', '#b8a050', {}); };
scene('go1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tG = cue(p, 'Goiás'), tR = cue(p, 'romântico');
  pl(0.2, () => cerrado(lt, sh === 2));
  pl(1, () => {
    if (sh === 1) H_(E1.go, 540, 1.0, { focus: 'go', eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'] });
    else { const g = H_(E1.go, 540, 1.0, { focus: 'go', eyes: 'closed', mouth: tk4(lt, 0.5, 4), arms: [[1.2, -1.6], [0.9, -1.0]] }); e1Viola(g.head[0] - 10, g.head[1] + g.r * 3.8, 0.9, -0.9); s5Hearts(g.head[0] + 120, g.head[1] - 60, lt, 5); }
  });
  if (sh === 1) { pinPop(lt, tG); slam('GOIÁS', lt, tG, '#3cc46a'); } else stamp('ROMÂNTICO', lt, tR, '#ff4f7a');
  sign('GOIÁS', '= ROMÂNTICO', lt, -1);
});
// «Chora ouvindo sertanejo… sem estar sofrendo por ninguém.»
scene('go2', { z1: 0.9, ty: 930 }, (p, lt) => {
  const sh = p.setup, tS = cue(p, 'sertanejo'), tN = cue(p, 'ninguém');
  pl(0.2, () => (sh === 1 ? room('#e8d0b0', '#dcc0a0', '#b08858', '#a07848') : s5Grad(['#4a5a8a', '#7a8ab8', '#b8c8e8'])));
  pl(1, () => {
    const g = H_(E1.go, 540, 1.0, { focus: 'go', eyes: 'teary', mouth: 'wavy', brows: 0.6, arms: sh === 1 ? [[2.2, -2.4], [2.2, -2.4]] : ['shrug', 'shrug'] });
    e1Headphones(g); e1Tears(g, lt, 1); cbNotes(g.head[0] + 160, g.head[1] - 80, lt, 5, '#ff4f7a');
    if (sh === 2) fx(() => n3Bubble(540, 600, 'POR QUEM?', inK(lt, at0(p), 0.25), {}));
  });
  if (sh === 1) { if (lt > tS - 0.05) fx(() => bigText('SERTANEJO', 540, 1120, 120, inK(lt, tS - 0.05, 0.25), { color: '#ffd23f', rot: 0.04 })); } else stamp('POR NINGUÉM', lt, tN, '#2a4a7a');
  sign('GOIÁS', '= ROMÂNTICO', lt, -1);
});
// ================================================================ 13 ACRE «Se você é do Acre… você é invisível.»
const mata = (lt) => { s5Grad(['#6ab8a0', '#a8d8c0', '#e8f8f0']); for (let k = 0; k < 7; k++) svTree(-40 + k * 190, 1180 + (k % 2) * 40, 1.4, 'ac' + k, ['#2f8a3a', '#3f9a4a', '#2a7a34'][k % 3]); s5Ground(1300, '#6a9a4a', '#5a8a3a', {}); };
scene('ac1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const sh = p.setup, tA = cue(p, 'Acre'), tI = cue(p, 'invisível');
  pl(0.2, () => mata(lt));
  pl(1, () => {
    const a = sh === 1 ? 1 : 1 - 0.85 * clamp((lt - tI + 0.1) / 0.5);
    ctx.save(); ctx.globalAlpha = a; H_(E1.ac, 540, 1.0, { focus: 'ac', eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'] }); ctx.restore();
    if (sh === 2 && a < 0.5) n1Spark(540, 900, lt, 8, 200);
  });
  if (sh === 1) { pinPop(lt, tA); slam('ACRE', lt, tA, '#3cc46a'); } else stamp('INVISÍVEL', lt, tI, '#2f8a3a');
  sign('ACRE', '= INVISÍVEL', lt, -1);
});
// «Manda um “oi” nos comentários, que eu ainda não acredito que você existe.»
scene('ac2', { z1: 0.9, ty: 930 }, (p, lt) => {
  const sh = p.setup, tO = cue(p, 'oi'), tX = cue(p, 'existe');
  pl(0.2, () => (sh === 1 ? sunburst4(540, 760, lt, ['#7fe0a0', '#3cc46a']) : mata(lt)));
  pl(1, () => {
    if (sh === 1) { cbPhone(540, 980, 2.2, { bg: '#ffffff', screen: () => { cbShape(cbP.rr(-50, -60, 100, 50, 12), '#e8eef4', { flat: true, shade: 0, lw: 2 }); cbText('OI!', 0, -26, 26, { color: '#2b2b30', stroke: 0 }); cbShape(cbP.rr(-50, 10, 100, 50, 12), '#e8eef4', { flat: true, shade: 0, lw: 2 }); cbText('OI', 0, 44, 26, { color: '#2b2b30', stroke: 0 }); } }); n2Comment(840, 640, inK(lt, tO - 0.05, 0.25), lt); }
    else { ctx.save(); ctx.globalAlpha = 0.25 + 0.15 * Math.sin(lt * 6); H_(E1.ac, 540, 1.0, { focus: 'ac', eyes: 'happy', mouth: 'grin', arms: ['hip', 'wave'] }); ctx.restore(); for (let k = 0; k < 3; k++) fx(() => cbText('?', 240 + k * 300, 640 + Math.sin(lt * 5 + k) * 20, 130, { color: '#ffd23f', stroke: 9 })); }
  });
  if (sh === 1) { if (lt > tO - 0.05) fx(() => bigText('MANDA UM "OI"', 540, 1380, 100, inK(lt, tO - 0.05, 0.25), { color: '#ffffff', rot: -0.03 })); } else stamp('VOCÊ EXISTE?', lt, tX, '#2f8a3a');
  sign('ACRE', '= INVISÍVEL', lt, -1);
});
// ================================================================ FECHO «E se o seu estado não apareceu… você é o mais bonito. Eu guardei pro próximo.»
scene('fim1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const sh = p.setup, tA = cue(p, 'apareceu'), tB = cue(p, 'bonito'), tP = cue(p, 'próximo');
  if (sh === 1) {   // the crowd of the states that didn't show up, looking around
    pl(0.2, () => { s5Grad(['#ffd27a', '#ffeccc', '#fff8e8']); cbFlagBR(540, 700, 1.3); s5Ground(1300, '#9ac06a', '#86ac5a', {}); });
    pl(1, () => extras(lt, 5, 120, 210, 0.72, { eyes: 'wide', mouth: 'o', arms: ['shrug', 'shrug'], lean: true, seed: 1 }));
    if (lt > tA - 0.05) fx(() => bigText('E O MEU?', 540, 1100, 130, inK(lt, tA - 0.05, 0.25), { color: '#ffffff', rot: -0.04 }));
  } else if (sh === 2) {   // spotlight: the most beautiful, with the crown and the mirror
    pl(0.2, () => { s5Grad(['#1a1030', '#2a1a4a', '#3a2a5a']); cbSpot(540, 1300, 1); });
    pl(1, () => { e1Mirror(860, 1300, 0.8, lt); const g = H_(E1.lindo, 460, 1.0, { focus: 'lindo', eyes: 'happy', mouth: 'grin', arms: ['hip', 'wave'] }); n1Spark(g.head[0], g.head[1], lt, 10, 200); });
    stamp('O MAIS BONITO', lt, tB, '#e8b83a');
  } else {   // the gift box for part 2
    pl(0.2, () => sunburst4(540, 760, lt, ['#ffd23f', '#ff9f4a']));
    pl(1, () => { const k = EZ.back(clamp((lt - at0(p)) / 0.35)); ctx.save(); ctx.translate(540, 1300); ctx.scale(k, k); cbShape(cbP.rr(-230, -380, 460, 380, 20), '#e0302a', { bb: [-380, 0], shade: 8, lw: 7 }); cbShape(cbP.rr(-40, -380, 80, 380, 4), '#ffd23f', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-260, -470, 520, 100, 16), '#e0302a', { bb: [-470, -370], shade: 6, lw: 7 }); cbShape(cbP.rr(-40, -470, 80, 100, 4), '#ffd23f', { flat: true, shade: 0, lw: 5 }); for (const sd of [-1, 1]) cbShape(cbP.ell(sd * 70, -500, 80, 40, sd * 0.4), '#ffd23f', { flat: true, shade: 0, lw: 5 }); ctx.restore(); });
    fx(() => bigText('PARTE 2', 540, 760, 150, inK(lt, tP - 0.05, 0.25), { color: '#ffffff', rot: -0.05 }));
  }
});
// «Comenta o seu estado… e diz se eu acertei quem você é.»
scene('pergunta', { fixed: true }, (p, lt) => {
  const sh = p.setup;
  pl(0.2, () => { s5Grad(['#4ab0f0', '#9cd8ff', '#e8f8ff']); cbRays(540, 700, 1600, 1600, lt * 0.15, 0.08); cbBunting(0, 420, 1080, 'party'); s5Ground(1300, '#9ac06a', '#86ac5a', {}); });
  pl(1, () => {
    const T = ['rj', 'ba', 'rs', 'ce', 'es', 'go', 'sp', 'mg', 'pr', 'pe', 'pa', 'sc', 'ac'];
    T.forEach((t, i) => { const x = i < 6 ? 130 + i * 164 : 70 + (i - 6) * 157; H_(E1[t], x, i < 6 ? 0.6 : 0.7, { eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], jump: hop4(lt, 16, 8 + i * 0.7) - (i < 6 ? 90 : 0), flip: i % 2 === 1 }); });
    n2Comment(540, 470, 1.1 * EZ.back(clamp(lt / 0.35)), lt);
  });
  fx(() => bigText('COMENTA', 540, 650, 150, EZ.back(clamp((lt - 0.1) / 0.3)), { color: '#ffd23f', rot: -0.05 }));
  fx(() => bigText(sh === 1 ? 'O SEU ESTADO!' : 'EU ACERTEI?', 540, 800, 110, EZ.back(clamp((lt - at0(p) - 0.1) / 0.3)), { color: '#ffffff', rot: 0.04 }));
});
