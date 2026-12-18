// =====================================================================
//  SCENES «Se você fosse… Neymar» — part 2: the PSG buys him → Qatar 2022 → Saudi Arabia → back to Santos →
//  the 6–0 and Davi's message → the last World Cup (Norway) → the closing question.
// =====================================================================
// ---------------------------------------------------------------- «E sabe o que o PSG faz com o time que humilhou eles? | Compra você. | Duzentos e vinte e dois milhões de euros. | Tanto dinheiro… que a liga se recusa a receber, | e os seus advogados levam em mãos»
scene('psg', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p), tC = cue(p, 'Compra');
  if (P === 0 || P === 1) {   // the Paris boardroom: the owner watches the 6–1 on a screen (P0), then slams the table (P1)
    setParisBoard(lt); fx(() => { ctx.save(); ctx.translate(540, 560); cbShape(cbP.rr(-330, -170, 660, 340, 20), '#14141a', { flat: true, shade: 0, lw: 6 }); cbText('6 × 1', 0, 40, 150, { color: '#e0403a' }); ctx.restore(); });
    if (P === 0) { hum(540, G + 40, 1.05, P2(QATARI, { arms: [[0.6, -2.3], [1.2 + sw(lt, 3, 0.2), -1.8]], lean: 0.12 + sw(lt, 2, 0.04), mouth: 'frown', eyes: 'open' })); epCard('E O PSG?', 540, 1080, 60, pin(p), '#1a2448', '#ffffff'); }
    else { const slam = Math.abs(Math.sin(lt * 7)); hum(540, G + 40, 1.05, P2(QATARI, { arms: [[1.0 + slam * 0.8, -0.3], [1.0 + slam * 0.8, -0.3]], lean: 0.1 + slam * 0.08, mouth: 'shout', eyes: 'wide', red: 0.4 })); cbTable(1220, 160, 920, '#3a2a22'); epCard('HUMILHADO', 540, 1080, 60, pin(p), '#e0403a', '#ffffff'); }
  } else if (P === 2) {   // «Compra você»: he signs, the owner hands him the PSG shirt, flashes
    setParisBoard(lt); hum(320, G + 40, 1.0, P2(QATARI, { arms: [[1.5, -0.2], 'hip'], lean: 0.12, mouth: 'smile', eyes: 'happy', look: 0.4 }));
    hum(770, G + 40, 1.05, N2(NEY_RICH, { arms: [[2.4 + sw(lt, 3, 0.1), 0.5], [2.4 + sw(lt, 3, 0.1), 0.5]], lean: -0.06 + sw(lt, 3, 0.04), mouth: 'smile', eyes: 'happy', flip: true, look: -0.2,
      hold: (hx, hy) => { ctx.save(); ctx.translate(hx - 60, hy - 60); cbShape(cbP.rr(-110, -120, 220, 240, 20), '#1a2448', { flat: true, shade: 0, lw: 5 }); ctx.scale(-1, 1); cbText('10', 0, 40, 100, { color: '#ffffff' }); ctx.restore(); } }));
    if (lt > tC) { flashOver(lt, tC, 0.12, 0.5); stamp('COMPRA VOCÊ', 540, 420, 76, lt, tC + 0.1, '#d0283a'); }
  } else if (P === 3 || P === 4) {   // the counter rolls to €222.000.000, bills rain, he spins with arms open
    s5Grad(['#0c1024', '#1a2448', '#d0283a'], -200, 2200); cbRays(540, 900, 1500, 1800, 0, 0.12);
    hum(540, G + 40, 1.0, N2(NEY_PSG, { arms: [armWave(lt, 9), armWave(lt, 9, 2)], lean: sw(lt, 6, 0.1), mouth: 'smile', eyes: 'happy', flip: mod(lt * 1.5, 1) < 0.5 }));
    fx(() => { for (let i = 0; i < 16; i++) { const R = RNG('pe' + i), u = mod(lt * 0.6 + R.r(0, 1), 1); cbBill(R.r(40, 1040), lerp(-100, 1900, u), 1.2, lt * R.r(-3, 3)); }
      const k = P === 3 ? inK(ls, 0, 0.3) : 1; if (k > 0) { const v = Math.round(222000000 * (P === 3 ? EZ.o3(clamp(ls / 1.1)) : 1)); ctx.save(); ctx.translate(540, 440); ctx.scale(k, k); ctx.rotate(-0.03); const str = '€ ' + v.toLocaleString('pt-BR'); const w = cbTextW(str, 90) + 90; cbShape(cbP.rr(-w / 2, -90, w, 180, 40), '#1f8a4a', { flat: true, shade: 0, lw: 8 }); cbText(str, 0, 32, 90, { color: '#ffe58a', stroke: 10 }); ctx.restore(); } });
    if (P === 4) epCard('2× O RECORDE', 540, 1180, 60, pin(p), '#ffd23f');
  } else if (P === 5) {   // the league office: a clerk pushes the briefcase back, RECUSADO
    lRoom('#d8d4cc', '#5a4a3a', { pattern: 'panel', fy: 1240 }); cbFlagUS; cbTable(1160, 100, 980, '#4a3424');
    fx(() => { ctx.save(); ctx.translate(540, 360); cbShape(cbP.rr(-220, -60, 440, 120, 12), '#f4f4f2', { flat: true, shade: 0, lw: 5 }); cbText('LIGA ESPANHOLA', 0, 18, 44, { color: '#c8202a', stroke: 0 }); ctx.restore(); });
    const u = EZ.o3(clamp(ls / 0.5)); hum(300, G + 40, 1.0, P2(LAWYER_N(0), { arms: [[1.0, -0.4], 'hip'], lean: 0.15 - u * 0.15, mouth: 'flat', eyes: 'open', look: 0.4 }));
    hum(790, G + 40, 1.0, P2(LAWYER_N(1), { arms: [[1.4 + sw(lt, 10, 0.2), -0.1], [1.6, 0.3]], lean: -0.1 + sw(lt, 8, 0.04), mouth: 'frown', eyes: 'open', flip: true, look: -0.4 }));
    ctx.save(); ctx.translate(lerp(620, 420, u), 1110); cbShape(cbP.rr(-120, -80, 240, 160, 14), '#3a2a1e', { bb: [-80, 80], shade: 6, lw: 5 }); cbShape(cbP.rr(-40, -110, 80, 34, 10), '#3a2a1e', { flat: true, shade: 0, lw: 4 }); ctx.restore();
    stamp('RECUSADO', 540, 780, 76, ls, 0.35, '#d8202a');
  } else {   // three lawyers march (P6), then hand the cash over at the club's door (P7) through Barcelona with briefcases of cash
    s5Grad(['#f4b870', '#ffd8a0', '#e8eef4'], -900, 900); s5Sun(900, 300, 100, lt); for (let k = 0; k < 9; k++) { const R = RNG('bc' + k); cbShape(cbP.rr(-500 + k * 260, 1000 - R.r(240, 520), 220, R.r(240, 520), 0), ['#e8d0b0', '#d8b890', '#f0dcc0'][k % 3], { bb: [400, 1000], shade: 6 }); }
    cbShape(cbP.smooth([[420, 1000], [440, 520], [500, 360], [540, 300], [580, 360], [640, 520], [660, 1000]]), '#c8a87a', { bb: [300, 1000], shade: 8 });   // a gothic spire
    s5Ground(1180, '#cfc4b0', '#a89c88', {});
    if (P === 7) { cbShape(cbP.rr(380, 780, 320, 460, 160), '#5a3a26', { bb: [780, 1240], shade: 8 }); cbShape(cbP.rr(410, 810, 260, 430, 130), '#3a2418', { flat: true, shade: 0, lw: 4 });
      hum(820, G + 40, 0.95, P2(RMADRID, { cloth: { type: 'tunic', color: '#1f3f8a' }, tie: '#a01e3a', arms: [[1.3, -0.2], armHead], lean: -0.1 + sw(lt, 4, 0.04), mouth: 'o', eyes: 'wide', flip: true, look: -0.4, focus: null })); }
    for (let i = 0; i < 3; i++) hum((P === 7 ? 140 : 260) + i * (P === 7 ? 190 : 260), G + 40, 0.95, P2(LAWYER_N(i), { walk: P === 7 ? 0 : 1.1, arms: [armRun(lt, i % 2, 6), 'hold'], lean: 0.06 + sw(lt, 6, 0.03, i), mouth: 'flat', eyes: 'open', look: 0.4, focus: i === 1 ? 'law' : null,
      hold: (hx, hy) => { cbShape(cbP.rr(hx - 70, hy - 10, 140, 100, 12), '#3a2a1e', { bb: [hy - 10, hy + 90], shade: 5, lw: 4 }); cbBill(hx, hy - 10, 0.6, 0.2); } }));
    epCard(P === 7 ? 'BARCELONA' : 'EM MÃOS', 540, 500, 70, pin(p), P === 7 ? '#1f3f8a' : '#ffd23f', P === 7 ? '#e8c040' : CB.line);
  }
});
// ---------------------------------------------------------------- «Na Copa do Catar, você faz um | golaço e iguala o Pelé. | Faltando três minutos, a | Croácia empata… | e o Brasil cai nos pênaltis.»
scene('catar', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p), st = { seed: 'qa', tent: true, crowd: ['#ffd23f', '#1f8a4a', '#d42a2a', '#ffffff'], stand: '#3a2a30', ads: ['#7a1a2a', '#f4ece0'] };
  if (P === 0) {   // a one-two, he sprints into the box past a Croatian
    setStadium(lt, { ...st, board: 'BRA 0 × 0 CRO', clock: "105'" }); const u = clamp(ls / 1.6);
    hum(lerp(700, 540, u), G + 60, 0.95, N2(CRO(1), { walk: 1.2, run: true, arms: [armRun(lt, 0), armRun(lt, 1)], lean: -0.15, mouth: 'o', flip: true, focus: null }));
    nyDribble(lerp(140, 760, u), G + 60, 1.0, NEY, lt); epCard('COPA DO CATAR', 540, 500, 60, pin(p), '#7a1a2a', '#ffffff');
  } else if (P === 1) {   // he rounds the keeper, scores, then points to the sky: 77 = PELÉ
    const tI = cue(p, 'iguala');
    if (lt < tI) { setStadium(lt, { ...st, board: 'BRA 0 × 0 CRO', clock: "105'" }); nyGoal(800, 1160, 0.9, clamp((ls - 0.5) / 0.2)); nyDribble(lerp(300, 640, clamp(ls / 0.6)), G + 60, 1.0, NEY, lt); nyKeeper(560, 1300, 0.85, EZ.io(clamp(ls / 0.5)), RIVAL(1, '#3a3f48', '#a8e040')); epCard('GOLAÇO', 540, 500, 70, inK(ls, 0.5, 0.3), '#1f8a4a', '#ffd23f'); }
    else { setStadium(lt, { ...st, board: 'BRA 1 × 0 CRO', confetti: true }); hum(540, G + 40, 1.05, N2(NEY, { arms: [[2.9, 0.1], [2.9 + sw(lt, 8, 0.1), 0.1]], lean: -0.1 + sw(lt, 4, 0.05), mouth: 'smile', eyes: 'happy', jump: hopM(lt, tI, 40, 0.35) }));
      fx(() => { const k = inK(lt, tI, 0.3); ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-360, -110, 720, 220, 30), '#ffffff', { flat: true, shade: 0, lw: 8 }); cbText('77 = PELÉ', 0, 44, 120, { color: '#1f8a4a' }); ctx.restore(); }); }
  } else if (P === 2) {   // the clock: 117', three minutes left; he looks at the bench, palms down «calm»
    setStadium(lt, { ...st, board: 'BRA 1 × 0 CRO', clock: "117'" });
    hum(540, G + 40, 1.05, N2(NEY, { arms: [[1.3 + sw(lt, 6, 0.2), -0.2], [1.3 + sw(lt, 6, 0.2, 1), -0.2]], lean: sw(lt, 3, 0.05), mouth: 'flat', eyes: 'open', look: -0.4 }));
    fx(() => { const k = inK(ls, 0, 0.3); ctx.save(); ctx.translate(840, 520); ctx.scale(k, k); cbStopwatch(0, 0, 1.4, lt * 4); ctx.restore(); }); epCard('FALTANDO 3 MINUTOS', 540, 500, 54, pin(p), '#e0403a', '#ffffff');
  } else if (P === 3) {   // a Croatian shot deflects in; he turns, hands on the head
    setStadium(lt, { ...st, board: 'BRA 1 × 1 CRO', clock: "117'" }); nyGoal(540, 1080, 0.8, clamp((ls - 0.4) / 0.2));
    const u = clamp(ls / 0.45); cbBall(lerp(900, 600, u), lerp(1400, 900, u), 30, lt * 12);
    hum(240, G + 60, 0.95, N2(CRO(0), { arms: [armPump(lt), armPump(lt, 10, 1)], lean: -0.15, mouth: 'shout', eyes: 'open', focus: null, jump: hopM(ls, 0.5, 40, 0.3) }));
    hum(760, G + 60, 1.05, N2(NEY, { arms: [armHead, armHead], lean: 0.12 + sw(lt, 4, 0.05), mouth: 'o', eyes: 'wide', look: -0.4 }));
  } else {   // the shoot-out lost: he sits alone on the grass, the Croatians run past celebrating
    setStadium(lt, { ...st, board: 'PÊNALTIS 2 × 4', calm: true }); for (let i = 0; i < 4; i++) hum(lerp(1300, -200, clamp(ls / 1.6)) + i * 150, G - 40, 0.7, N2(CRO(i), { walk: 1.6, run: true, arms: [armPump(lt, 10, i), armPump(lt, 10, i + 1)], mouth: 'shout', focus: null, noShadow: true }));
    nyKneel(540, G + 40, 1.05, N2(NEY, { arms: [armFace, armFace], lean: 0.12 + sw(lt, 4, 0.06), mouth: 'frown', eyes: 'teary' }));
    epCard('NEM CHEGA A BATER', 540, 500, 54, pin(p), '#1b1b20', '#ffffff'); epGrade('#2040a0', 0.2, 0.55);
  }
});
// ---------------------------------------------------------------- «Aí vem a Arábia Saudita, | com uma oferta de outro planeta. | Você joga sete partidas, | faz um gol… e pra ir embora, | abre mão de quase quatrocentos | milhões de reais. | Só pra voltar pro Santos.»
scene('arabia', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a private jet lands in the desert; he comes down the stairs waving, the sheikh opens his arms
    setTarmac(lt, {}); epJet(lerp(700, 560, EZ.o3(clamp(ls / 0.8))), 760, 0.9, 0); const u = EZ.o3(clamp(ls / 1.2));
    hum(lerp(620, 720, u), G + 40, 1.0, N2(NEY_CASUAL, { walk: u < 1 ? 0.8 : 0, arms: [armWave(lt, 12), [0.4, -0.3]], lean: sw(lt, 4, 0.05), mouth: 'smile', eyes: 'happy', look: -0.3 }));
    hum(280, G + 40, 1.0, P2(SHEIKH, { arms: [[2.0 + sw(lt, 3, 0.2), 0.6], [2.0 + sw(lt, 3, 0.2, 1), 0.6]], lean: -0.05 + sw(lt, 3, 0.03), mouth: 'smile', eyes: 'happy', look: 0.4 }));
    epCard('ARÁBIA SAUDITA', 540, 500, 64, pin(p), '#1f8a4a', '#ffffff'); epGrade('#c87a3a', 0.15, 0.4);
  } else if (P === 1) {   // the desert palace: a golden contract unrolls, he leans in, eyes huge
    setDesertPalace(lt); const u = EZ.o3(clamp(ls / 0.7));
    hum(300, G + 40, 1.0, P2(SHEIKH, { arms: [[1.3, -0.1], [1.0, -0.2]], lean: 0.08 + sw(lt, 3, 0.03), mouth: 'smile', eyes: 'happy', look: 0.4 }));
    ctx.save(); ctx.translate(560, 1000); cbShape(cbP.rr(-150, -200 * u, 300, 200 * u + 40, 10), '#f6e2a0', { bb: [-200, 40], shade: 6, lw: 5 }); if (u > 0.6) { cbText('CONTRATO', 0, -120, 40, { color: '#8a6a20', stroke: 0 }); cbText('$$$$$$', 0, -50, 46, { color: '#1f8a4a', stroke: 0 }); } cbSparkle(120, -180 * u, 16); ctx.restore();
    hum(820, G + 40, 1.05, N2(NEY_CASUAL, { arms: [armHead, [1.1, -0.2]], lean: -0.15 + sw(lt, 4, 0.05), mouth: 'o', eyes: 'wide', flip: true, look: -0.4 }));
    epCard('OFERTA DE OUTRO PLANETA', 540, 500, 50, pin(p), '#ffd23f');
  } else if (P === 2) {   // a night match in Riyadh: he goes down holding the knee
    setStadium(lt, { seed: 'sa', crowd: ['#1f5fd8', '#ffffff', '#1f5fd8'], stand: '#1a2440', ads: ['#1f5fd8', '#ffffff'], board: 'AL HILAL', boardC: '#ffffff' });
    const d = clamp((ls - 0.4) / 0.4); hum(540, G + 40 + d * 120, 1.05, N2(NEY_HILAL, { walk: d > 0 ? 0 : 1.2, run: d <= 0, arms: d > 0 ? [[0.9 + d * 0.5, -1.6], [0.9 + d * 0.5, -1.6]] : [armRun(lt, 0), armRun(lt, 1)], lean: lerp(0.1, 0.6, d), mouth: d > 0 ? 'shout' : 'flat', eyes: d > 0 ? 'closed' : 'open' }));
    nyXray(880, 640, 0.45, 'knee', inK(ls, 0.6, 0.3)); epCard('7 PARTIDAS', 540, 500, 64, pin(p), '#1f5fd8', '#ffffff');
  } else if (P === 3) {   // the board: 7 JOGOS · 1 GOL, he shrugs on the bench
    s5Grad(['#0c1430', '#1a2a5a']); cbSpot(540, -200, 0.8); cbShape(cbP.rr(140, 1180, 800, 60, 14), '#5a6070', { flat: true, shade: 0, lw: 4 });
    hum(540, G - 60, 1.0, N2(NEY_HILAL, { arms: ['shrug', 'shrug'], lean: sw(lt, 3, 0.06), mouth: 'flat', eyes: 'open' }));
    epBig('7 JOGOS · 1 GOL', 540, 560, 84, inK(ls, 0.1, 0.3), '#1f5fd8');
  } else if (P === 4) {   // he pushes away a trolley of cash
    setDesertPalace(lt); const u = EZ.o3(clamp(ls / 1.2));
    ctx.save(); ctx.translate(lerp(560, 1300, u), 1240); cbShape(cbP.rr(-220, -40, 440, 40, 8), '#7a7f8a', { flat: true, shade: 0, lw: 4 }); for (const wx of [-170, 170]) cbShape(cbP.ell(wx, 20, 26, 26), '#1b1b20', { flat: true, shade: 0, lw: 3 }); cbMoneyStack(0, -40, 1.2, 6, 1); ctx.restore();
    hum(lerp(360, 560, u), G + 40, 1.02, N2(NEY_CASUAL, { arms: [[1.5, 0.1], [1.4, 0.1]], lean: 0.25 + sw(lt, 6, 0.03), mouth: 'smirk', eyes: 'open', look: 0.4, walk: u < 1 ? 1 : 0 }));
    stamp('ABRE MÃO', 540, 420, 74, ls, 0.5, '#e0403a');
  } else if (P === 5) {   // the counter: R$ 400 MILHÕES, he walks away with a small bag, smiling
    s5Grad(['#1f8a4a', '#2fa060', '#e8f4ec'], -300, 2200); cbRays(540, 700, 1500, 1800, 0, 0.12); cbRealRain(lt, 18, 'ab');
    hum(540, G + 40, 1.0, N2(NEY_CASUAL, { walk: 0.8, arms: [armRun(lt, 0, 6), 'hold'], lean: 0.05 + sw(lt, 4, 0.04), mouth: 'smile', eyes: 'happy', look: 0.3, hold: (hx, hy) => cbShape(cbP.rr(hx - 50, hy, 100, 70, 12), '#3a2a1e', { bb: [hy, hy + 70], shade: 5, lw: 4 }) }));
    cbMoneyCounter(540, 420, 0.75, 400000000, inK(ls, 0, 0.3), { count: clamp(ls / 0.9) });
  } else {   // the Vila Belmiro full, the crowd waving shirts, he walks in with arms open
    setStadium(lt, { night: false, small: true, seed: 'vb', crowd: ['#ffffff', '#1b1b20', '#ffffff'], stand: '#5a5f68', ads: ['#1b1b20', '#ffffff'], flash: true, sky: ['#8ab8e0', '#bcd8ee', '#e8f2f8'] });
    hum(540, G + 40, 1.05, N2(NEY_SANTOS, { walk: 0.7, arms: [[2.3 + sw(lt, 5, 0.15), 0.5], [2.3 + sw(lt, 5, 0.15, 1), 0.5]], lean: -0.05 + sw(lt, 3, 0.04), mouth: 'smile', eyes: 'happy' }));
    epCard('DE VOLTA AO SANTOS', 540, 500, 58, pin(p), '#1b1b20', '#ffffff');
  }
});
// ---------------------------------------------------------------- «Só que lá, | você leva seis a zero do Vasco, dentro de | casa. Lembra do sete a um? | Esse é o seu. Você sai | chorando… e o Davi Lucca | te escreve: pai, | você é a minha inspiração.»
scene('seiszero', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p), st = { night: true, seed: 'mb', crowd: ['#ffffff', '#1b1b20', '#c8c8c8'], stand: '#3a3c44', calm: true };
  if (P === 0) {   // a Vasco player in black with a white sash bursts past him
    setStadium(lt, { ...st, board: 'SAN 0 × 0 VAS' }); const u = clamp(ls / 1.3);
    nyDribble(lerp(900, 200, u), G + 60, 1.0, RIVAL(0, '#1b1b20', '#ffffff'), lt, { dir: -1, flip: true });
    hum(lerp(700, 420, u), G + 40, 1.02, N2(NEY_SANTOS, { walk: 1.2, run: true, arms: [armRun(lt, 0), [1.6, 0.2]], lean: -0.2, mouth: 'shout', eyes: 'open', flip: true, look: -0.4 }));
    epCard('SANTOS × VASCO', 540, 500, 62, pin(p), '#1b1b20', '#ffffff');
  } else if (P === 1) {   // the scoreboard ticks up to 6–0, he kicks the air
    const n = Math.min(6, 1 + Math.floor(ls / 0.25)); setStadium(lt, { ...st, board: 'SAN 0 × ' + n + ' VAS' });
    hum(260, G + 60, 0.92, N2(RIVAL(0, '#1b1b20', '#ffffff'), { arms: [armPump(lt), armPump(lt, 10, 1)], lean: -0.1, mouth: 'shout', jump: hopM(mod(ls, 0.6), 0, 40, 0.3), focus: null }));
    hum(720, G + 40, 1.05, N2(NEY_SANTOS, { arms: [[0.5, -0.3], [1.8 + sw(lt, 10, 0.3), -0.5]], lean: 0.2 + sw(lt, 5, 0.08), mouth: 'frown', eyes: 'open', flip: true, look: -0.3 }));
    epCard('6 × 0 EM CASA', 540, 500, 60, inK(ls, 1.3, 0.3), '#e0403a', '#ffffff');
  } else if (P === 2) {   // a flash back: the 7×1 TV of 2014, desaturated
    setTVRoom(lt, { glow: '#c8c8c8' }); cbTV(540, 700, 1.0, lt, {}); fx(() => { ctx.save(); ctx.translate(540, 690); cbShape(cbP.rr(-250, -70, 500, 140, 16), '#14141a', { flat: true, shade: 0, lw: 5 }); cbText('BRA 1 × 7 ALE', 0, 24, 64, { color: '#ffffff', stroke: 0 }); ctx.restore();
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.globalAlpha = 0.85; ctx.fillRect(0, 0, W, H); ctx.restore(); });
    hum(540, G + 80, 0.95, N2(NEY_BR14, { cloth: { type: 'tunic', color: '#f4f4f0', trim: '#c8c8c8' }, outfit: undefined, shorts: undefined, pants: '#3a3f52', arms: [armHead, armHead], lean: sw(lt, 5, 0.1), mouth: 'o', eyes: 'wide' }));
    epCard('LEMBRA?', 540, 1180, 70, pin(p), '#ffffff');
  } else if (P === 3) {   // «ESSE É O SEU»: 6×0 stamped over him on the empty pitch
    setStadium(lt, { ...st, board: 'SAN 0 × 6 VAS' }); hum(540, G + 40, 1.05, N2(NEY_SANTOS, { arms: [armHead, armHead], lean: sw(lt, 3, 0.06), mouth: 'frown', eyes: 'open', look: -0.2 }));
    stamp('O SEU 7 × 1', 540, 440, 84, ls, 0.1, '#e0403a'); epGrade('#203060', 0.25, 0.6);
  } else if (P === 4) {   // he walks off crying into the tunnel, a hand on his face
    setTunnel(lt); hum(lerp(620, 500, clamp(ls / 1.5)), G + 40, 1.05, N2(NEY_SANTOS, { walk: 0.5, arms: [armFace, [0.4 + sw(lt, 5, 0.2), -0.6]], lean: 0.14 + sw(lt, 4, 0.04), mouth: 'frown', eyes: 'teary', look: -0.2 }));
    epCard('A PIOR DERROTA', 540, 500, 58, pin(p), '#1b1b20', '#ffffff');
  } else if (P === 5) {   // the boy, now a teen, types on his phone at home
    lRoom('#2a3040', '#4a3a30', { pattern: 'panel', fy: 1240 }); cbGlow(560, 760, 300, '#9ad0ff', 0.4);
    hum(540, G + 40, 1.05, P2(DAVI_TEEN, { arms: ['hold', [1.0 + Math.abs(Math.sin(lt * 14)) * 0.15, -1.7]], lean: 0.08 + sw(lt, 3, 0.04), mouth: 'flat', eyes: 'teary', look: -0.2, hold: (hx, hy) => cbPhone(hx, hy - 60, 0.5, {}) }));
    epCard('DAVI LUCCA', 540, 500, 66, pin(p), '#2a6ab0', '#ffffff');
  } else {   // the message fills the screen
    s5Grad(['#0e1a24', '#1a2c3a']); nyPhoneChat(540, 940, 1.35, 'Davi Lucca', 'pai, você é a|minha inspiração ❤', inK(ls, 0.1, 0.35), lt); focusAt(540, 960, 1, 'FIX');
  }
});
// ---------------------------------------------------------------- «Aos trinta e quatro, | vem a última Copa. | Dois gols do Haaland… e nos | acréscimos, pênalti pra você. | Você faz. O | brasileiro mais velho a marcar numa Copa. | Mas o Brasil cai… e você | chora, como prometido, | num gramado dos Estados Unidos.»
scene('copa26', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p), st = { seed: 'ml', crowd: ['#ffd23f', '#d4202e', '#ffffff', '#1f3a8a', '#1f8a4a'], stand: '#2a2f3e', roof: '#aab0bc', flags: (top) => { cbFlagUS(140, top + 150, 0.6); cbFlagBR(900, top + 180, 0.45); } };
  if (P === 0) {   // the coach reads the list at a press table, his name lights up
    lRoom('#1f2a4a', '#2a2a30', { pattern: 'panel', fy: 1240 }); for (let i = 0; i < 6; i++) if (mod(lt * 2 + i * 0.37, 1) < 0.12) cbGlow(100 + i * 180, 700, 90, '#ffffff', 0.8);
    hum(540, G - 40, 1.0, P2(ANCELOTTI, { arms: [[1.2, -1.4], [1.4 + sw(lt, 3, 0.15), -1.2]], lean: sw(lt, 2, 0.03), mouth: 'smirk', eyes: 'open', brows: 'raised', hold: (hx, hy) => cbShape(cbP.rr(hx - 60, hy - 90, 120, 160, 6), '#ffffff', { flat: true, shade: 0, lw: 3 }) }));
    cbTable(1180, 60, 1020, '#14141a');
    fx(() => { const k = inK(ls, 0.2, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); ctx.rotate(-0.03); cbShape(cbP.rr(-300, -150, 600, 300, 20), '#ffffff', { flat: true, shade: 0, lw: 7 }); ['ALISSON', 'VINI JR', 'NEYMAR'].forEach((n, i) => cbText(n, -20, -70 + i * 80, 54, { color: i === 2 ? '#1f8a4a' : '#8a8a90', stroke: 0 })); if (ls > 0.6) cbText('✓', 220, 90, 80, { color: '#1f8a4a', stroke: 0 }); ctx.restore(); });
    epCard('34 ANOS', 540, 1300, 60, pin(p), '#ffd23f');
  } else if (P === 1) {   // he jogs out onto the pitch in the USA, flags, the last World Cup
    setStadium(lt, { ...st, board: 'COPA 2026' }); hum(540, G + 40, 1.05, N2(NEY, { walk: 1.0, run: true, arms: [armRun(lt, 0), armRun(lt, 1)], lean: 0.08, mouth: 'smile', eyes: 'open' }));
    epCard('A ÚLTIMA COPA', 540, 500, 62, pin(p), '#ffd23f');
  } else if (P === 2) {   // Haaland celebrates, arms out, the board 0–2
    setStadium(lt, { ...st, board: 'BRA 0 × 2 NOR' }); hum(540, G + 40, 1.08, N2(HAALAND, { arms: [[1.6 + sw(lt, 6, 0.15), 0.1], [1.6 + sw(lt, 6, 0.15, 1), 0.1]], lean: -0.2 + sw(lt, 3, 0.05), mouth: 'shout', eyes: 'closed', jump: hopM(ls, 0.1, 40, 0.3) }));
    nameCard('HAALAND', 540, 520, 0.9, inK(ls, 0.1, 0.3));
  } else if (P === 3) {   // stoppage time: the ball on the spot, he breathes, the keeper bounces on the line
    setStadium(lt, { ...st, board: 'BRA 0 × 2 NOR', clock: "90+6'" }); nyGoal(540, 1060, 0.75);
    hum(540, 1110, 0.7, P2(KEEPER_NO, { arms: [[1.8 + sw(lt, 10, 0.3), 0.4], [1.8 + sw(lt, 10, 0.3, 1), 0.4]], lean: sw(lt, 8, 0.08), mouth: 'shout', eyes: 'open', jump: -Math.abs(Math.sin(lt * 6)) * 20, focus: null }));
    cbBall(540, 1360, 34, 0); hum(720, G + 160, 1.15, N2(NEY, { arms: ['hip', 'hip'], lean: 0.08 + Math.sin(lt * 2) * 0.05, mouth: 'flat', eyes: 'open', look: -0.4 }));
    epCard('PÊNALTI', 540, 500, 70, pin(p), '#ffd23f');
  } else if (P === 4) {   // «Você faz.»: the net bulges
    nyShotGoal(lt, 0.05, NEY, { st: { ...st, board: 'BRA 1 × 2 NOR', clock: "90+7'" }, label: 'GOL!', bx: 540, tx: 760, keeperP: KEEPER_NO });
  } else if (P === 5) {   // «o mais velho»: he runs to the corner, fists pumping; the age card
    setStadium(lt, { ...st, board: 'BRA 1 × 2 NOR', flash: true }); hum(540, G + 40, 1.05, N2(NEY, { walk: 1.2, run: true, arms: [armPump(lt), armPump(lt, 10, 1)], lean: -0.12 + sw(lt, 6, 0.05), mouth: 'shout', eyes: 'open' }));
    epBig('34 ANOS', 540, 560, 110, inK(ls, 0.1, 0.3), '#1f8a4a', 'O BRASILEIRO MAIS VELHO A MARCAR NUMA COPA');
  } else if (P === 6) {   // the final whistle: the Norwegians jump, the board says FIM
    setStadium(lt, { ...st, board: 'BRA 1 × 2 NOR', clock: 'FIM' }); hum(300, G + 40, 1.0, N2(HAALAND, { arms: [armPump(lt), armPump(lt, 10, 1)], lean: -0.1, mouth: 'shout', jump: -Math.abs(Math.sin(lt * 7)) * 50, focus: null }));
    hum(760, G + 40, 1.05, N2(NEY, { arms: [armHead, armHead], lean: 0.1 + sw(lt, 3, 0.05), mouth: 'o', eyes: 'wide', flip: true, look: -0.3 }));
    stamp('O BRASIL CAI', 540, 420, 74, ls, 0.1, '#e0403a');
  } else if (P === 7) {   // close: he drops to his knees, crying
    setStadium(lt, { ...st, board: 'BRA 1 × 2 NOR', clock: 'FIM', calm: true });
    nyKneel(540, G + 40, 1.12, N2(NEY, { arms: ls < 0.5 ? [[2.6 + sw(lt, 6, 0.1), 0.4], [2.6, 0.4]] : [armFace, armFace], lean: lerp(-0.1, 0.12, clamp(ls / 0.6)) + sw(lt, 4, 0.05), mouth: 'frown', eyes: 'teary' })); epGrade('#2040a0', 0.25, 0.6);
  } else {   // wide: the empty US stadium, flags, him small on his knees — the promise paid
    setStadium(lt, { ...st, board: 'BRA 1 × 2 NOR', clock: 'FIM', calm: true });
    nyKneel(540, G + 40, 0.8, N2(NEY, { arms: [armFace, [1.6 + sw(lt, 6, 0.2), -2.4]], lean: 0.12 + sw(lt, 4, 0.05), mouth: 'frown', eyes: 'teary', focus: null })); focusAt(540, 900, 520, 'wide');
    epCard('COMO PROMETIDO', 540, 500, 60, pin(p), '#1b1b20', '#ffd23f'); epGrade('#2040a0', 0.3, 0.65);
  }
});
// ---------------------------------------------------------------- «O bebê que driblou a morte… | nunca ganhou a Copa. | Agora o seu contrato acaba | no último dia do | ano. E o Brasil inteiro | pergunta: foi o último drible?»
scene('fecho', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the baby (in his mum's arms) next to the 34-year-old, both looking at each other
    s5Grad(['#f4d8b0', '#f8e8cc', '#e8eef4']); cbRays(540, 200, 1300, 1800, 0, 0.12); s5Ground(1240, '#e8d8c0', '#d4c0a0', {});
    hum(300, G + 40, 0.95, P2(NMAE, { arms: ['hold', 'hold'], lean: sw(lt, 2, 0.05), mouth: 'smile', eyes: 'happy', look: 0.4, hold: (hx, hy) => { cbShape(cbP.ell(hx - 20, hy - 30, 60, 40), '#f2f2ec', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(hx - 40, hy - 50, 26, 26), NSK, { flat: true, shade: 0, lw: 3 }); } }));
    hum(780, G + 40, 1.05, N2(NEY, { arms: [[1.6 + sw(lt, 3, 0.15), -0.6], 'hip'], lean: -0.06 + sw(lt, 2, 0.04), mouth: 'smile', eyes: 'teary', flip: true, look: -0.4 }));
  } else if (P === 1) {   // an empty pedestal in the spotlight: the cup he never lifted (dashed outline)
    s5Grad(['#08080e', '#14141c']); cbSpot(540, -200, 1); nyCup(540, 900, 1.3, lt, true);
    hum(860, G + 60, 0.9, N2(NEY, { arms: [[1.3 + sw(lt, 3, 0.2), -0.8], [0.3, -0.2]], lean: 0.1 + sw(lt, 2, 0.03), mouth: 'flat', eyes: 'open', flip: true, look: -0.5, focus: null })); focusAt(640, 950, 380, 'FIX');
    epCard('NUNCA GANHOU A COPA', 540, 500, 56, pin(p), '#ffd23f');
  } else if (P === 2) {   // the contract on a desk: SANTOS · ATÉ 31/12/2026, a pen rolling
    lRoom('#3a3040', '#4a3424', { pattern: 'panel', fy: 1240 }); cbTable(1160, 60, 1020, '#5a3a26');
    hum(540, G - 60, 0.95, N2(NEY_SANTOS, { arms: [[1.0 + sw(lt, 4, 0.2), -0.8], [1.2, -1.2]], lean: 0.1 + sw(lt, 3, 0.04), mouth: 'flat', eyes: 'open', look: 0.2 }));
    fx(() => { const k = inK(ls, 0, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); ctx.rotate(-0.05); cbShape(cbP.rr(-260, -200, 520, 400, 10), '#f8f4ea', { flat: true, shade: 0, lw: 6 }); cbText('CONTRATO', 0, -110, 56, { color: CB.line, stroke: 0 }); cbText('SANTOS', 0, -30, 50, { color: '#1b1b20', stroke: 0 }); cbText('ATÉ 31/12/2026', 0, 60, 50, { color: '#e0403a', stroke: 0 }); ctx.restore(); });
  } else if (P === 3) {   // the calendar flips to 31 DEZ
    lRoom('#e8e0d0', '#6a4a32', { pattern: 'panel', fy: 1240 }); cbCalendar(540, 760, 2.2, 31, { month: 'DEZEMBRO', circle: clamp((ls - 0.4) / 0.6), flip: clamp(ls / 0.4) });
    hum(860, G + 40, 0.95, N2(NEY_CASUAL, { arms: [[1.4 + sw(lt, 3, 0.2), -1.4], 'hip'], lean: sw(lt, 2.5, 0.05), mouth: 'flat', eyes: 'open', flip: true, look: -0.4, focus: null })); focusAt(540, 960, 1, 'FIX');
  } else if (P === 4) {   // a crowd of fans, all asking (question marks rising)
    setStadium(lt, { night: false, small: true, seed: 'q', crowd: ['#ffd23f', '#1f8a4a', '#ffffff'], calm: true });
    for (let i = 0; i < 5; i++) hum(120 + i * 210, G + 40 + (i % 2) * 30, 0.9, P2(FAN(i, i % 2 ? '#1f8a4a' : '#ffd23f'), { arms: [i % 2 ? 'shrug' : [1.5, -1.9], 'shrug'], lean: sw(lt, 4, 0.06, i), mouth: 'o', eyes: 'open', focus: i === 2 ? 'fan' : null }));
    fx(() => { for (let i = 0; i < 8; i++) { const R = RNG('qm' + i), u = mod(lt * 0.4 + R.r(0, 1), 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('?', R.r(80, 1000), lerp(1100, 300, u), R.r(60, 110), { color: '#ffd23f' }); ctx.restore(); } });
  } else {   // the ball on the penalty spot under one light; he looks at it — «o último drible?»
    s5Grad(['#04060c', '#0c1220']); cbSpot(540, -200, 1.1); s5Ground(1240, '#2a6a3a', '#1a4a2a', {}); cbBall(540, 1300, 40, 0);
    hum(780, G + 40, 1.0, N2(NEY, { arms: [[0.4, -0.3], [1.2 + sw(lt, 2, 0.15), -1.6]], lean: 0.12 + sw(lt, 2, 0.03), mouth: 'flat', eyes: 'open', flip: true, look: -0.6 }));
    epBig('O ÚLTIMO DRIBLE?', 540, 560, 84, inK(ls, 0.25, 0.3), '#e0403a');
  }
});
