// =====================================================================
//  «Três namorados» SCENES part 1 — hook → 1 ano → o erro → regra 1 → o nome errado → regra 2 (agenda) → regra 3 (mundos)
//  → regra 4 (nada que entregue). Every panel: one clear action, a face that reacts, a camera angle of its own
//  (front / profile / back / close-up / top-down), a visual effect on the key word.
// =====================================================================
const NM_BOYS = [[N_RAFA, 'RAFA', NM_C.rafa], [N_DIEGO, 'DIEGO', NM_C.diego], [N_LEO, 'LÉO', NM_C.leo]];

// «Como alguém consegue ter três namorados ao mesmo tempo… | sem nenhum deles descobrir?»
scene('nmHook', { z1: 0.95, z2: 1.3, ty: 900, wide: true }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // Bia in the middle; the three boys pop in around her one by one, a heart over each
    nmLiving(lt);
    const pos = [[230, G + 10], [850, G + 10], [540, G - 90]];
    NM_BOYS.forEach(([B, n, c], i) => { const t0 = 0.35 + i * 0.4, k = nmPop(ls, t0, 0.4); if (k <= 0) return; const [x, y] = pos[i];
      const g = (i === 2 ? (fn) => nmBlur(0, fn) : (fn) => fn());
      g(() => hum(x, y + (1 - k) * 60, (i === 2 ? 0.82 : 0.92) * Math.min(1, k), NM(B, { arms: ['wave', 'down'], mouth: 'grin', eyes: 'happy', look: i === 0 ? 0.5 : -0.5, jump: hopM(ls, t0, 50, 0.4), focus: i === 2 ? null : B.focus })));
      fx(() => { const hk = nmPop(ls, t0 + 0.15, 0.3); if (hk > 0) { ctx.save(); ctx.translate(x + 70, y - (i === 2 ? 640 : 700) - Math.sin(lt * 3 + i) * 10); ctx.scale(hk, hk); n1Heart(0, 0, 1.1, '#ff4f7a'); ctx.restore(); } });
      nmTag(n, x, y - (i === 2 ? 760 : 840), nmPop(ls, t0 + 0.2), c); });
    hum(540, G + 120, 1.0, NM(N_BIA, { arms: ['hip', ls > 1.6 ? 'up' : 'hip'], lean: sw(lt, 2.5, 0.04), mouth: ls > 1.6 ? 'grin' : 'smirk', eyes: mod(lt, 2.2) < 0.12 ? 'closed' : 'happy', look: Math.sin(lt * 1.5) * 0.5 }));
    nmL('3 NAMORADOS', nmPop(ls, nmT(p, 'três')), { bg: '#ff4f7a', fg: '#ffffff' });
    nmShine(540, 700, lt, 5, 260);
  } else {   // close-up: Bia leans to the lens, finger on the lips, a sly look — the three tags behind her, out of focus
    nmLiving(lt, { sofa: true });
    nmBlur(6, () => NM_BOYS.forEach(([B, n, c], i) => hum(200 + i * 340, G + 200, 0.9, NM(B, { arms: ['down', 'down'], mouth: 'smile', eyes: 'open', look: 0, focus: null }))));
    const k = EZ.o3(clamp(ls / 0.5));
    nmBust(540, 860 - k * 30, 230, N_BIA, { eyes: ls > 0.9 ? 'happy' : 'narrow', mouth: 'smirk', look: Math.sin(lt * 2) * 0.8, brows: -0.3, blush: 0.6, tilt: -0.06,
      hand: () => { const u = nmPop(ls, 0.3); if (u > 0) { ctx.save(); ctx.translate(30, 260 + (1 - u) * 300); cbShape(cbP.rr(-30, -150, 60, 230, 30), N_BIA.skin, { bb: [-150, 80], shade: 6, lw: 7 }); cbShape(cbP.rr(-60, 40, 120, 160, 50), N_BIA.skin, { bb: [40, 200], shade: 8, lw: 7 }); ctx.restore(); } } });
    nmL('SEM NINGUÉM DESCOBRIR', nmPop(ls, nmT(p, 'descobrir') - 0.2), { bg: '#ffffff' });
  }
});
// «A Bia faz isso há um ano. | E ela tem regras.»
scene('nmAno', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // profile: she strolls across the room, calendar pages fly past her like the year going by
    nmLiving(lt, { sofa: false });
    for (let i = 0; i < 10; i++) { const u = mod(ls * 0.9 + i / 10, 1), R = RNG('cal' + i); ctx.save(); ctx.translate(lerp(1200, -200, u), 600 + R.r(-200, 260) + Math.sin(u * 6 + i) * 40); ctx.rotate(u * 4 + i); ctx.globalAlpha = Math.sin(u * Math.PI); cbCalendar(0, 0, 0.32, 1 + (i * 3) % 28, { month: ['JAN', 'MAR', 'MAI', 'JUL', 'SET', 'NOV'][i % 6] }); ctx.restore(); }
    bmSide(lerp(260, 820, EZ.io(clamp(ls / 2))), G + 60, 1.05, N_BIA, { walk: 0.9, f: 1, mouth: 'smile', focus: 'bia', hairWind: 6 });
    nmL('HÁ 1 ANO', nmPop(ls, nmT(p, 'ano') - 0.1), { bg: '#ffffff' });
  } else {   // front: she flips open the notebook of rules, it glows
    nmLiving(lt);
    const op = nmPop(ls, 0.2, 0.4);
    hum(540, G + 80, 1.05, NM(N_BIA, { arms: [[0.9, -1.7], [0.9, -1.7]], lean: sw(lt, 2.5, 0.03), mouth: ls > 0.5 ? 'grin' : 'o', eyes: ls > 0.5 ? 'happy' : 'wide', look: 0,
      hold: (hx, hy) => { ctx.save(); ctx.translate(540, hy - 40); ctx.scale(0.35, 0.35 * op); nmNotebook(0, 0, 1, [['1. ???', 1], ['2. ???', 1], ['3. ???', 1]], { rot: 0 }); ctx.restore(); if (op > 0.5) nmGlow(540, hy - 80, 300, 'rgba(255,220,140,1)', 0.5); } }));
    nmL('AS REGRAS', nmPop(ls, nmT(p, 'regras') - 0.1), { bg: '#d8344f', fg: '#ffffff' }); nmShine(540, 900, lt, 5, 200);
  }
});
// «Só presta atenção… pra não cometer | o erro que ela comete no final.»
scene('nmErro', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p), pulse = 0.5 + 0.5 * Math.sin(lt * 7);
  if (P === 0) {   // front: Bia confident, hands on hips; behind her, a banana peel glows red
    nmLiving(lt, { sofa: false }); nmBanana(800, G - 60, 0.8, pulse);
    hum(500, G + 80, 1.05, NM(N_BIA, { arms: ['hip', 'hip'], lean: -0.04 + sw(lt, 2, 0.03), mouth: 'smirk', eyes: 'happy', look: -0.3, brows: -0.2 }));
    fx(() => { if (pulse > 0.5) epCard('ERRO', 800, 1080, 50, 1, '#e0403a', '#ffffff', 0.05); });
    nmL('PRESTA ATENÇÃO', nmPop(ls, 0.1), { bg: '#ffffff' });
  } else {   // from behind: she walks toward the peel, the screen pulses red at the edges
    nmLiving(lt, { sofa: false }); const u = clamp(ls / 2.2);
    nmBanana(540, G - 20, 1.0, pulse);
    nmBack(540, G + 380 - u * 120, 1.25 + 0.1 * u, N_BIA, { walk: 0.8, turn: Math.sin(lt) * 0.3 });
    fx(() => { const g = ctx.createRadialGradient(540, 960, 500, 540, 960, 1200); g.addColorStop(0, 'rgba(255,0,0,0)'); g.addColorStop(1, `rgba(255,30,30,${0.35 * pulse})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); });
    nmL('O ERRO DELA', nmPop(ls, nmT(p, 'erro') - 0.1), { bg: '#e0403a', fg: '#ffffff' });
    focusAt(540, 960, 1, 'FIX');
  }
});
// «Regra número um: | nunca chamar ninguém pelo nome. | Pros três, é «amor».»
scene('nmRegra1', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // top-down: the notebook on the table, her pen writes the first rule; the card drops
    nmWood(lt); const k = clamp((ls - 0.3) / 0.8);
    nmNotebook(540, 1040, 1.1, [['1. NUNCA O NOME', k, '#2b2b30']], { pen: [-185 + 300 * k, -100] });
    nmRule(1, ls, 0.05); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // close-up: she shakes her head "no"; the three name tags get crossed out one by one
    nmLiving(lt);
    nmBust(540, 900, 220, N_BIA, { eyes: 'narrow', mouth: 'flat', look: Math.sin(lt * 8) * 0.9, tilt: Math.sin(lt * 8) * 0.05, brows: 0.4 });
    NM_BOYS.forEach(([B, n, c], i) => { const x = 220 + i * 320, t0 = 0.15 + i * 0.25; nmTag(n, x, 470, nmPop(ls, t0), c); if (ls > t0 + 0.3) fx(() => nmX(x, 470, 36 * nmPop(ls, t0 + 0.3))); });
  } else {   // front: the three boys in a row; she says «amor» to each one, a heart bubble pops and he melts
    nmLiving(lt);
    NM_BOYS.forEach(([B, n, c], i) => { const x = [200, 540, 880][i], t0 = 0.2 + i * 0.35, hit = ls > t0;
      hum(x, i === 1 ? G - 60 : G + 40, i === 1 ? 0.82 : 0.9, NM(B, { arms: hit ? ['hug', 'hug'] : ['down', 'down'], lean: hit ? sw(lt, 3, 0.06) : 0, mouth: hit ? 'grin' : 'smile', eyes: hit ? 'happy' : 'open', jump: hopM(ls, t0, 30, 0.3), focus: i === 1 ? B.focus : null }));
      fx(() => { const k = nmPop(ls, t0, 0.3); if (k > 0) { n3Bubble(x, (i === 1 ? G - 60 : G + 40) - 780, 'amor', k, { size: 46, c: '#ff4f7a', color: '#ffffff' }); } });
      if (hit) nmHeartsUp(x, (i === 1 ? G - 60 : G + 40) - 640, lt, 3); });
    nmL('«AMOR» PROS TRÊS', nmPop(ls, nmT(p, 'amor') - 0.3), { bg: '#ff4f7a', fg: '#ffffff', y: 420 });
  }
});
// «Porque no dia que escapa o nome errado… | acabou tudo.»
scene('nmErrado', { z1: 1.0, z2: 1.35, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // sofa: Bia and Rafa cuddling; she says «Diego?» — his smile drops
    nmLiving(lt); const tw = nmT(p, 'errado') - 0.3, slip = ls > tw;
    hum(380, G + 60, 1.0, NM(N_BIA, { arms: [[0.5, -1.0], 'down'], lean: 0.08, mouth: slip ? (ls > tw + 0.5 ? 'o' : 'smile') : 'smile', eyes: slip && ls > tw + 0.5 ? 'wide' : 'happy', look: 0.6, focus: null }));
    hum(700, G + 60, 1.0, NM(N_RAFA, { arms: slip ? ['down', 'down'] : ['hug', 'down'], lean: slip ? 0.08 : -0.08, mouth: slip ? 'o' : 'grin', eyes: slip ? 'wide' : 'happy', look: -0.6, jump: hopM(ls, tw + 0.2, 40, 0.3) }));
    fx(() => { const k = nmPop(ls, tw, 0.3); if (k > 0) n3Bubble(400, 640, 'Diego?', k, { size: 58, tail: 1 }); if (ls > tw + 0.3) cbExcl(700, 600, 1.3, ls, tw + 0.3); });
    nmL('O NOME ERRADO', nmPop(ls, 0.15), { bg: '#ffffff' });
  } else {   // close-up: Rafa, red with anger; the screen cracks, a heart breaks
    nmDrama(lt, '#2a0c10', 'rgba(255,90,90,1)');
    const sh = nmKick(ls, 0.05, 30, 0.5); ctx.save(); ctx.translate(sh, 0);
    nmBust(540, 880, 230, N_RAFA, { eyes: 'narrow', mouth: 'frown', brows: 1, red: clamp(ls / 0.8) * 0.7, look: 0 });
    ctx.restore();
    fx(() => { cbBrokenHeart(540, 520, 1.4, clamp((ls - 0.25) / 0.5)); });
    fx(() => s5Crack(540, 960, clamp(ls / 0.15), 6));
    nmL('ACABOU TUDO', nmPop(ls, nmT(p, 'tudo') - 0.2), { bg: '#e0403a', fg: '#ffffff', y: 360 });
  }
});
// «Regra número dois: uma agenda. | Segunda e quinta, Rafa. Terça e sexta, Diego. Quarta e sábado, Léo. | E o domingo? | Domingo a Bia almoça com a mãe.»
scene('nmAgenda', { z1: 0.95, z2: 1.25, ty: 900, fixed: false }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  const done = { rafa: 1, diego: 1, leo: 1 };
  const fillAll = (kR, kD, kL, kM = 0) => [[0, 'Rafa', NM_C.rafa, kR], [3, 'Rafa', NM_C.rafa, kR], [1, 'Diego', NM_C.diego, kD], [4, 'Diego', NM_C.diego, kD], [2, 'Léo', NM_C.leo, kL], [5, 'Léo', NM_C.leo, kL], [6, kM > 0 ? 'Mãe' : '', NM_C.mae, kM]];
  if (P === 0) {   // the planner on the wall; the card drops; Bia (profile) uncaps a marker
    nmLiving(lt, { sofa: false }); nmAgenda(540, 900, 0.9, []);
    bmSide(880, G + 120, 0.95, N_BIA, { arms: [[-2.4, 0.4], [-1.6, -0.5]], f: -1, mouth: 'smirk', focus: null });
    nmRule(2, ls, 0.05, { y: 380 }); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // close on the planner: every name writes itself on the word, the boy's tag pops beside
    nmWood(lt, { light: 'rgba(255,220,170,1)' });
    const kR = clamp((ls - nmT(p, 'Rafa') + 0.1) / 0.4), kD = clamp((ls - nmT(p, 'Diego') + 0.1) / 0.4), kL = clamp((ls - nmT(p, 'Léo') + 0.1) / 0.4);
    const hi = (ls < nmT(p, 'Terça')) ? 0 : ls < nmT(p, 'Quarta') ? 1 : 2;
    nmAgenda(540, 960, 1.15, fillAll(kR, kD, kL));
    fx(() => { const [B, n, c] = NM_BOYS[hi]; const k = nmPop(ls, [nmT(p, 'Segunda'), nmT(p, 'Terça'), nmT(p, 'Quarta')][hi]); nmTag(n, 540, 400, k, c); });
    focusAt(540, 960, 1, 'FIX');
  } else if (P === 2) {   // close-up: Bia thinking, eyes up — the Sunday row blinks with a big question mark
    nmLiving(lt);
    nmBust(540, 900, 220, N_BIA, { eyes: 'open', mouth: 'o', look: 0.9, brows: 0.6, tilt: 0.08 });
    fx(() => { const k = nmPop(ls, 0.2); if (k > 0) { ctx.save(); ctx.translate(800, 480 + Math.sin(lt * 4) * 12); ctx.scale(k, k); cbText('?', 0, 60, 220, { color: '#ffd23f', stroke: 14 }); ctx.restore(); } });
    nmL('E O DOMINGO?', nmPop(ls, 0.1), { bg: '#ffffff', x: 400 });
  } else {   // Sunday lunch at mum's: hug, a big pot on the table; the planner's Sunday says «Mãe»
    nmKitchenMae(lt);
    const hug = ls > 0.5;
    hum(380, G + 60, 1.0, NM(N_MAE, { arms: hug ? ['hug', 'hug'] : ['wave', 'down'], lean: hug ? 0.1 : 0, mouth: 'grin', eyes: 'happy', look: 0.6, focus: null }));
    hum(680, G + 60, 1.02, NM(N_BIA, { arms: hug ? ['hug', 'hug'] : ['down', 'down'], lean: hug ? -0.1 : 0, mouth: 'grin', eyes: 'happy', look: -0.6, jump: hopM(ls, 0.4, 30, 0.3) }));
    nmDinner(540, G + 140, 820, lt, { candle: false, plates: [-1, 1] });
    if (hug) nmHeartsUp(530, 700, lt, 4);
    nmL('DOMINGO = MÃE', nmPop(ls, nmT(p, 'mãe') - 0.3), { bg: '#ff4f7a', fg: '#ffffff' });
  }
});
// «Regra número três: os mundos deles nunca podem se encostar. | O Rafa é da academia. | O Diego, do trabalho. | O Léo, de um aplicativo. | Nenhum amigo em comum. | Nem um.»
const nmWorlds = (lt, k, broken, draws) => {
  const C = [[540, 640], [300, 1080], [780, 1080]];
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) nmDash(C[i], C[j], k, broken);
  NM_BOYS.forEach(([B, n, c], i) => { nmWorld(C[i][0], C[i][1], 190, c, () => { draws[i](C[i][0], C[i][1]); }, nmPop(k * 2, i * 0.3)); nmTag(n, C[i][0], C[i][1] + 230, nmPop(k * 2, i * 0.3 + 0.2), c); });
};
const nmMiniRafa = (x, y) => { ctx.fillStyle = '#9aa4b0'; ctx.fillRect(x - 200, y - 200, 400, 400); hum(x, y + 260, 0.55, NM(N_RAFA, { arms: [[2.6, 0.3], [2.6, 0.3]], mouth: 'grin', eyes: 'happy', focus: null, hold: (hx, hy) => n2Dumbbell(hx, hy, 0.6, 0) })); };
const nmMiniDiego = (x, y) => { ctx.fillStyle = '#cfe6fa'; ctx.fillRect(x - 200, y - 200, 400, 400); hum(x, y + 260, 0.55, NM(N_DIEGO, { arms: [[0.9, -1.6], [0.9, -1.6]], mouth: 'smile', eyes: 'open', focus: null, hold: (hx, hy) => cbLaptop(x, hy + 20, 0.4) })); };
const nmMiniLeo = (x, y) => { ctx.fillStyle = '#1e2450'; ctx.fillRect(x - 200, y - 200, 400, 400); hum(x, y + 260, 0.55, NM(N_LEO, { arms: [[0.9, -1.7], 'down'], mouth: 'smile', eyes: 'happy', focus: null, hold: (hx, hy) => cbPhone(hx, hy - 30, 0.45, { bg: '#ff4f7a' }) })); };
scene('nmMundos', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // three separate worlds; the dotted links between them snap on «encostar»
    nmDrama(lt, '#1c1a2a', 'rgba(200,200,255,1)'); nmRule(3, ls, 0.05, { y: 330, s: 0.8 });
    nmWorlds(lt, clamp(ls / 1.2), clamp((ls - nmT(p, 'encostar') + 0.1) / 0.3), [nmMiniRafa, nmMiniDiego, nmMiniLeo]); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // GYM: Rafa curls the dumbbells, sweat flies; mirror behind
    nmGym(lt); const rep = (Math.sin(lt * 5) + 1) / 2;
    const g = hum(540, G + 80, 1.05, NM(N_RAFA, { arms: [[0.4 + rep * 2.2, -0.3 - rep * 1.6], [0.4 + (1 - rep) * 2.2, -0.3 - (1 - rep) * 1.6]], lean: sw(lt, 5, 0.03), mouth: rep > 0.8 ? 'shout' : 'grin', eyes: rep > 0.8 ? 'closed' : 'happy', brows: 0.4,
      hold: (hx, hy) => n2Dumbbell(hx, hy, 0.9, 0), holdL: (hx, hy) => n2Dumbbell(hx, hy, 0.9, 0) }));
    if (g && g.head) cbSweat(g.head, g.r, lt);
    nmTag('RAFA · ACADEMIA', 540, 470, nmPop(ls, 0.1), NM_C.rafa);
  } else if (P === 2) {   // OFFICE: Diego in profile, typing fast at his laptop, a coffee steaming
    nmOffice(lt);
    cbShape(cbP.rr(260, G - 300, 560, 30, 8), '#f4f4f4', { bb: [G - 300, G - 270], shade: 4, lw: 6 }); cbShape(cbP.rr(290, G - 270, 24, 330, 6), '#8a929c', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(766, G - 270, 24, 330, 6), '#8a929c', { flat: true, shade: 0, lw: 5 });
    cbLaptop(600, G - 300, 0.8, { screen: () => { ctx.fillStyle = '#3a6ab0'; ctx.fillRect(-140, -90, 280, 180); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(-120, -70 + i * 26, 60 + ((i * 53 + Math.floor(lt * 6) * 17) % 150), 10); } } });
    cbMug(760, G - 300, 0.5, lt, '#ffffff'); s5Smoke && s5Smoke(760, G - 360, lt, 3, 0.4);
    bmSide(430, G + 60, 1.0, N_DIEGO, { arms: [[1.25 + Math.sin(lt * 18) * 0.08, 0.55], [1.35 + Math.sin(lt * 18 + 1) * 0.08, 0.45]], f: 1, mouth: 'smile', focus: 'diego' });
    nmTag('DIEGO · TRABALHO', 540, 470, nmPop(ls, 0.1), NM_C.diego);
  } else if (P === 3) {   // close-up at night: Léo's face lit by the phone, he swipes; hearts fly out of the app
    nmRoomNight(lt);
    nmBust(540, 900, 220, N_LEO, { eyes: 'happy', mouth: 'grin', look: 0.2, brows: -0.2,
      hand: () => { ctx.save(); ctx.translate(0, 470); cbPhone(0, 0, 1.0, { bg: '#ff4f7a', screen: () => { n1Heart(0, -20, 0.9, '#ffffff'); cbText('match!', 0, 70, 30, { color: '#fff', stroke: 0 }); } }); cbShape(cbP.rr(-70, 40, 140, 160, 50), N_LEO.skin, { bb: [40, 200], shade: 8, lw: 7 }); ctx.restore(); } });
    nmGlow(540, 1300, 500, 'rgba(255,120,170,1)', 0.35); nmHeartsUp(820, 1000, lt, 5);
    nmTag('LÉO · APLICATIVO', 540, 470, nmPop(ls, 0.1), NM_C.leo);
  } else if (P === 4) {   // a friend tries to walk between the worlds and bounces off
    nmDrama(lt, '#1c1a2a', 'rgba(200,200,255,1)');
    nmWorlds(lt, 1, 1, [nmMiniRafa, nmMiniDiego, nmMiniLeo]);
    const u = clamp(ls / 0.9), bx = u < 0.6 ? lerp(-100, 540, u / 0.6) : lerp(540, 200, (u - 0.6) / 0.4), by = 880 - (u > 0.6 ? Math.sin((u - 0.6) / 0.4 * Math.PI) * 200 : 0);
    cbPersonIcon(bx, by, 1.1, '#f2c94c'); if (u > 0.6) nmImpact(540, 880, ls, 0.54, '#ffffff', 160);
    nmL('NENHUM AMIGO EM COMUM', nmPop(ls, 0.1), { bg: '#ffffff', y: 320, size: 52 }); focusAt(540, 960, 1, 'FIX');
  } else {   // the stamp: NEM UM
    nmDrama(lt, '#1c1a2a', 'rgba(200,200,255,1)'); nmWorlds(lt, 1, 1, [nmMiniRafa, nmMiniDiego, nmMiniLeo]);
    fx(() => cbStamp('NEM UM', 540, 900, 150, nmPop(ls, 0.05, 0.25))); focusAt(540, 960, 1, 'FIX');
  }
});
// «Regra número quatro: nada que entregue. | O mesmo perfume pros três. | Nada esquecido na casa de ninguém… nem um elástico de cabelo. | E presente, sempre diferente, pra ninguém ver a mesma coisa duas vezes.»
scene('nmNada', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a mirror check: Bia from the back, her reflection in front looks at us; the card drops
    nmLiving(lt, { sofa: false });
    cbShape(cbP.rr(290, 400, 500, 900, 250), '#d4a82a', { bb: [400, 1300], shade: 8, lw: 8 }); cbShape(cbP.rr(320, 430, 440, 840, 220), '#cfe0ea', { flat: true, shade: 0, lw: 5 });
    ctx.save(); ctx.beginPath(); ctx.roundRect(320, 430, 440, 840, 220); ctx.clip(); ctx.globalAlpha = 0.9; hum(540, 1300, 0.75, NM(N_BIA, { arms: ['hip', [1.4, -2.3]], mouth: 'flat', eyes: 'narrow', brows: 0.3, look: 0, focus: null })); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(320, 430, 440, 840); ctx.restore();
    nmBack(540, G + 300, 1.2, N_BIA, { arms: [0.3, 1.6], turn: 0 });
    nmRule(4, ls, 0.05, { y: 330 }); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // close-up of the perfume: one spray, the mist floats to the three tags
    nmWood(lt); const sp = clamp((ls - 0.3) / 0.3);
    nmPerfume(420, 1250, 1.2, sp, lt);
    NM_BOYS.forEach(([B, n, c], i) => nmTag(n, 820, 620 + i * 130, nmPop(ls, 0.7 + i * 0.2), c));
    nmL('O MESMO PERFUME', nmPop(ls, 0.1), { bg: '#ffffff', y: 380 }); focusAt(540, 960, 1, 'FIX');
  } else if (P === 2) {   // she spots her hair tie on his couch, snatches it with a gasp — poof, gone
    nmLiving(lt, { sofaC: '#5a4a3a' }); const grab = nmT(p, 'elástico') - 0.1, got = ls > grab;
    if (!got) { nmHairTie(700, G - 140, 0.6); nmGlow(700, G - 140, 160, 'rgba(255,60,60,1)', 0.5 + 0.3 * Math.sin(lt * 9)); }
    s4Poof(700, G - 140, ls, grab, 120);
    hum(470, G + 80, 1.05, NM(N_BIA, { arms: got ? [[1.0, -1.3], 'down'] : [[0.6, -0.4], 'down'], lean: got ? -0.1 : 0.12, mouth: got ? 'grin' : 'o', eyes: got ? 'happy' : 'wide', look: 0.7, jump: hopM(ls, grab, 40, 0.3), hold: got ? (hx, hy) => nmHairTie(hx, hy, 0.35) : null }));
    if (!got && ls > 0.3) fx(() => cbExcl(470, 600, 1.2, ls, 0.3));
    nmL('NEM UM ELÁSTICO', nmPop(ls, nmT(p, 'elástico') - 0.4), { bg: '#ffffff' });
  } else {   // three different presents slide out and open: a watch, a book, headphones
    nmWood(lt);
    [['watch', NM_C.rafa], ['book', NM_C.diego], ['phones', NM_C.leo]].forEach(([kd, c], i) => { const t0 = 0.15 + i * 0.35, k = EZ.o3(clamp((ls - t0) / 0.4)); if (k <= 0) return; const x = 220 + i * 320;
      nmGift(lerp(x, x, k), 1250 + (1 - k) * 500, 0.85, kd, c, clamp((ls - t0 - 0.5) / 0.4)); nmTag(NM_BOYS[i][1], x, 1340, nmPop(ls, t0 + 0.4), c); });
    nmL('SEMPRE DIFERENTE', nmPop(ls, nmT(p, 'diferente') - 0.4), { bg: '#ffd23f', y: 420 }); focusAt(540, 960, 1, 'FIX');
  }
});
