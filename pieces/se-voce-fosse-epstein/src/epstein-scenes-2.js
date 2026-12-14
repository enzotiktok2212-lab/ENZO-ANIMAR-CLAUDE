// =====================================================================
//  SCENES «Se você fosse… Jeffrey Epstein» — part 2: the island → the temple → the Boeing → famous friends →
//  the complaint → the FBI → the secret deal → 13 months → Gates. From the complaint on, the light turns cold.
// =====================================================================
// ---------------------------------------------------------------- «Mas o que todo mundo quer saber… é da ilha»
scene('ilha', { z1: 0.9, z2: 1.25, ty: 900 }, (p, lt) => {
  const tI = cue(p, 'ilha');
  // the camera drops out of the clouds onto the island
  const u = EZ.io(clamp(lt / 1.6)); ctx.save(); ctx.translate(540, 960); ctx.scale(lerp(0.55, 1, u), lerp(0.55, 1, u)); ctx.translate(-540, -960); setIsland(lt, { yacht: 1 }); ctx.restore();
  for (let i = 0; i < 5; i++) { const R = RNG('cl' + i), k = clamp(1 - u * 1.4 + i * 0.1); if (k > 0) { ctx.save(); ctx.globalAlpha = k; cbShape(cbP.ell(R.r(-200, 1300), R.r(200, 1500), R.r(300, 500), R.r(90, 150)), '#ffffff', { flat: true, shade: 0, lw: 0, line: false }); ctx.restore(); } }
  if (lt > tI) epLabel('A ILHA', 540, 400, 90, lt, tI, -0.05);
  focusAt(540, 900, 520, 'isl');
});
// ---------------------------------------------------------------- «Em 1998, você compra Little Saint James, uma ilha no Caribe… por quase oito milhões de dólares»
scene('compra', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tY = cue(p, 'mil'), tL = cue(p, 'Little'), tC = cue(p, 'Caribe'), tO = cue(p, 'oito');
  if (p.setup % 2 === 1) {   // a beach office: the deed, the pen, the map pin
    setIsland(lt, { temple: 0 });
    hum(540, G + 40, 1.04, E2({ outfit: 'shirt', arms: lt > tO ? ['cheer', 'hip'] : ['hold', 'hip'], mouth: lt > tO ? 'grin' : 'smirk', eyes: lt > tO ? 'happy' : 'open', jump: hopM(lt, tO, 30), hold: lt > tO ? null : (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 50); ctx.rotate(-0.1); cbShape(cbP.rr(-70, -90, 140, 180, 6), '#f4eede', { bb: [-90, 90], shade: 4, lw: 4 }); cbText('ESCRITURA', 0, -50, 20, { color: '#3a2a1a', stroke: 0 }); ctx.restore(); } }));
    fx(() => { for (let i = 0; i < 4; i++) { const k = inK(lt, tY + i * 0.12, 0.25); if (k > 0) { ctx.save(); ctx.translate(250 + i * 190, 430); ctx.scale(k, k); cbShape(cbP.rr(-80, -95, 160, 190, 22), '#ffffff', { bb: [-95, 95], shade: 6, lw: 7 }); cbText('1998'[i], 0, 50, 140, { color: '#1fa0c0' }); ctx.restore(); } } });
  } else {   // a map of the Caribbean with the pin, the price counter
    s5Grad(['#bfe8f6', '#8fd0ec']); for (let i = 0; i < 9; i++) { const R = RNG('car' + i); cbShape(cbP.ell(R.r(-100, 1200), R.r(300, 1500), R.r(40, 160), R.r(20, 60), R.r(-0.5, 0.5)), '#7ac06a', { bb: [0, 2000], shade: 4 }); }
    cbPin(640, 820, 1.4); for (let i = 0; i < 3; i++) { const v = mod((lt) * 0.9 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - v; ctx.lineWidth = 8; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.arc(640, 840, 20 + v * 160, 0, TAU); ctx.stroke(); ctx.restore(); }
    nameCard('LITTLE SAINT JAMES', 640, 640, 0.7, inK(lt, Math.min(tL, lt), 0.3), { rot: -0.03 });
    if (lt > tO) { const v = Math.floor(7950000 * EZ.o3(clamp((lt - tO) / 0.8))); fx(() => { ctx.save(); ctx.translate(540, 1140); cbShape(cbP.rr(-380, -90, 760, 180, 24), '#1b2430', { bb: [-90, 90], shade: 6, lw: 7 }); cbText('US$ ' + v.toLocaleString('pt-BR'), 0, 30, 84, { color: '#3fe06a', stroke: 0 }); ctx.restore(); }); }
    if (lt > tC) epLabel('CARIBE', 300, 420, 64, lt, tC, -0.05);
    focusAt(640, 900, 380, 'map');
  }
});
// ---------------------------------------------------------------- «No ponto mais alto, você constrói um prédio estranho: listrado de azul e branco, com uma cúpula dourada»
scene('templo', { z1: 1.0, z2: 1.4, ty: 920 }, (p, lt) => {
  const tP = cue(p, 'ponto'), tE = cue(p, 'estranho'), tL = cue(p, 'listrado'), tD = cue(p, 'dourada');
  s5Grad(['#5cb8f0', '#a8dcf8', '#e4f6fc'], -900, 900); s5Clouds(lt, 160, 3, 0.9); s5Sun(1200, 200, 100, lt);
  cbShape(cbP.smooth([[-560, 1400], [-200, 1080], [300, 940], [780, 960], [1300, 1120], [1700, 1400], [1700, 2400], [-560, 2400]]), '#3f9a5a', { bb: [940, 1400], shade: 12 });
  for (const [x, s] of [[-250, 0.7], [1250, 0.75]]) lPalm(x, 1250, s, lt);
  // the temple builds itself: walls → stripes → dome
  const b = clamp((lt - tP) / 0.8), st = clamp((lt - tL) / 0.5), dm = clamp((lt - tD + 0.2) / 0.4);
  ctx.save(); ctx.translate(540, 1010); ctx.scale(2.2, 2.2);
  if (b > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-130, -150 * b, 260, 150 * b); ctx.clip(); cbShape(cbP.rr(-120, -150, 240, 150, 4), '#ffffff', { bb: [-150, 0], shade: 6 });
    if (st > 0) { ctx.save(); ctx.globalAlpha = st; for (let k = -4; k < 5; k++) { ctx.fillStyle = '#2f6ab8'; ctx.fillRect(-120, -150 + k * 34 + 17, 240, 17); } ctx.restore(); }
    cbShape(cbP.rr(-26, -80, 52, 80, [26, 26, 0, 0]), '#3a2418', { flat: true, shade: 0, lw: 4 }); ctx.restore(); ctx.beginPath(); ctx.rect(-120, -150 * b, 240, 150 * b); ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke(); }
  if (dm > 0) { ctx.save(); ctx.translate(0, -150 - (1 - EZ.back(dm)) * 200); cbShape(() => { ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-90, -120, 0, -130); ctx.quadraticCurveTo(90, -120, 90, 0); ctx.closePath(); }, '#f2c440', { bb: [-130, 0], shade: 10 }); ctx.restore(); if (lt > tD) cbSparkle(40, -260, 20); }
  ctx.restore();
  if (lt > tD) cbGlow(540, 600, 300, '#ffe080', 0.4);
  hum(150, G + 20, 0.86, E2({ outfit: 'sweater', cloth: { ...EP_ISLAND.cloth }, arms: ['hip', 'point'], mouth: 'smirk', look: 0.6 }));
  if (lt > tE) epLabel('UM PRÉDIO ESTRANHO', 540, 380, 54, lt, tE, -0.04);
  focusAt(540, 800, 380, 'temple');
});
// ---------------------------------------------------------------- «Ninguém sabe pra que servia»
scene('misterio', { z1: 1.05, z2: 1.4, ty: 940 }, (p, lt) => {
  const tN = cue(p, 'Ninguém'), tS = cue(p, 'servia');
  setIsland(lt, { night: 1 }); ctx.save(); ctx.globalAlpha = 0.5; lFill('#06081a'); ctx.restore();
  // the door, shut, a padlock; question marks float around the temple
  ctx.save(); ctx.translate(600, 720); cbShape(cbP.rr(-160, -320, 320, 320, 6), '#ffffff', { bb: [-320, 0], shade: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(-160, -320, 320, 320); ctx.clip(); for (let k = -5; k < 6; k++) { ctx.fillStyle = '#2f6ab8'; ctx.fillRect(-160, -320 + k * 46 + 23, 320, 23); } ctx.restore();
  cbShape(cbP.rr(-50, -170, 100, 170, [50, 50, 0, 0]), '#2a1810', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-22, -90, 44, 40, 6), '#d8b040', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + lt * 0.8; fx(() => cbText('?', 600 + Math.cos(a) * 300, 560 + Math.sin(a) * 160, 90, { color: '#ffd23f', stroke: 10 })); }
  epShaft(600, -200, 200, 1200, 0, 'rgba(180,200,255,0.2)');
  if (lt > tS) epLabel('NINGUÉM SABE', 540, 1120, 60, lt, tN, 0.04);
  focusAt(600, 560, 340, 'door');
});
// ---------------------------------------------------------------- «Anos depois, um furacão arranca a cúpula… e ela some no mar»
scene('furacao', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tF = cue(p, 'furacão'), tA = cue(p, 'arranca'), tM = cue(p, 'mar');
  const off = clamp((lt - tA) / 1.2); setIsland(lt, { storm: 1, dome: off > 0 ? 0 : 1 });
  if (off > 0) { const x = lerp(600, 1400, off), y = 720 - Math.sin(off * Math.PI) * 400 + off * 600; ctx.save(); ctx.translate(x, y); ctx.rotate(off * 9); cbShape(() => { ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-90, -120, 0, -130); ctx.quadraticCurveTo(90, -120, 90, 0); ctx.closePath(); }, '#f2c440', { bb: [-130, 0], shade: 10 }); ctx.restore(); }
  if (lt > tM) { const u = clamp((lt - tM) / 0.6); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.arc(1300, 1300, 40 + u * 200, 0, TAU); ctx.stroke(); ctx.restore(); }
  // the hurricane spiral
  fx(() => { ctx.save(); ctx.globalAlpha = 0.35; ctx.translate(540, 300); ctx.rotate(lt * 2); ctx.lineWidth = 16; ctx.strokeStyle = '#e8eef4'; for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let a = 0; a < 9; a += 0.2) { const r = a * 30; ctx.lineTo(Math.cos(a + k * 2.1) * r, Math.sin(a + k * 2.1) * r * 0.6); } ctx.stroke(); } ctx.restore(); });
  epLabel('FURACÃO', 540, 520, 80, lt, tF, -0.05); if (lt > tM) epLabel('SUMIU NO MAR', 760, 1120, 50, lt, tM, 0.05);
  focusAt(600, 800, 420, 'storm');
});
// ---------------------------------------------------------------- «Os convidados chegam no seu Boeing setecentos e vinte e sete»
scene('boeing', { z1: 0.9, z2: 1.25, ty: 920, wide: true }, (p, lt) => {
  const tC = cue(p, 'convidados'), tB = cue(p, 'Boeing');
  setTarmac(lt, { day: 1 }); const land = EZ.o3(clamp(lt / 1.2)); epJet(lerp(1500, 600, land), lerp(600, 1060, land), 1.05, lerp(-0.12, 0, land), { name: 'N908JE' });
  cbShape(cbP.poly([[300, 1240], [380, 1240], [470, 1050], [420, 1050]]), '#d8dce4', { bb: [1050, 1240], shade: 4 });
  if (lt > tC) for (let i = 0; i < 3; i++) { const k = clamp((lt - tC - i * 0.25) / 0.8); hum(lerp(420, 120 + i * 120, k), G + 60, 0.78, P2(RICHGUEST(i + 1), { arms: ['hold', 'wave'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true, walk: k < 1 ? 1 : 0, focus: null, hold: (hx, hy) => cbShape(cbP.rr(hx - 30, hy - 10, 60, 70, 8), '#6a4a2a', { flat: true, shade: 0, lw: 3 }) })); }
  if (lt > tB) fx(() => { const k = inK(lt, tB, 0.3); ctx.save(); ctx.translate(800, 460); ctx.scale(k, k); cbShape(cbP.rr(-200, -70, 400, 140, 20), '#ffffff', { bb: [-70, 70], shade: 6, lw: 7 }); cbText('BOEING 727', 0, 24, 60, { color: '#2f4a7a' }); ctx.restore(); });
  focusAt(600, 1000, 460, 'jet');
});
// ---------------------------------------------------------------- «E os moradores da região dão um apelido pro avião: Lolita Express»
scene('apelido', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tM = cue(p, 'moradores'), tA = cue(p, 'apelido'), tL = cue(p, 'Lolita');
  s5Grad(['#ff9a6a', '#ffc89a', '#8ab4d8'], -900, 900); s5Sun(200, 700, 130, lt, '#ffe0a0');
  // a Caribbean village street: colorful houses, a church bell, locals looking up
  for (let k = 0; k < 6; k++) { const x = -480 + k * 380, c = ['#ffb84a', '#6ac8a8', '#ff7a7a', '#8a9aff', '#ffd23f', '#7ad07a'][k]; cbShape(cbP.rr(x, 760, 340, 480, 8), c, { bb: [760, 1240], shade: 8 }); cbShape(cbP.poly([[x - 20, 770], [x + 360, 770], [x + 170, 620]]), '#b8553a', { bb: [620, 770], shade: 5 }); cbShape(cbP.rr(x + 120, 1040, 100, 200, 6), '#5a3a26', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(x + 40, 860, 80, 80, 6), '#f4f0e0', { flat: true, shade: 0, lw: 4 }); }
  s5Ground(1240, '#d8c4a0', '#b8a480', {});
  const fly = mod(lt * 0.4, 1); epJet(lerp(1600, -500, fly), 300 + Math.sin(fly * 3) * 20, 0.6, -0.05);
  for (let i = 0; i < 3; i++) hum([200, 540, 880][i], G + 40, 0.86, P2(PEOPLE(i + 6), { arms: ['point', 'hip'], eyes: lt > tL ? 'wide' : 'open', mouth: lt > tL ? 'o' : 'flat', look: -0.3, focus: null, lean: -0.05 }));
  if (lt > tL) fx(() => { const k = inK(lt, tL, 0.3); ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.04); ctx.scale(k, k); cbShape(cbP.rr(-330, -70, 660, 140, 16), '#e0303a', { bb: [-70, 70], shade: 6, lw: 7 }); cbText('“LOLITA EXPRESS”', 0, 24, 60, { color: '#ffffff', stroke: 0 }); ctx.restore(); });
  if (lt > tA && lt < tL) epLabel('O APELIDO…', 540, 560, 56, lt, tA, -0.04);
  epGrade('#ff9060', 0.15, 0.45);
});
// ---------------------------------------------------------------- «Porque, com esse dinheiro, você coleciona amigos famosos»
scene('amigos', { z1: 0.95, z2: 1.3, ty: 930 }, (p, lt) => {
  const tD = cue(p, 'dinheiro'), tC = cue(p, 'coleciona'), tF = cue(p, 'famosos');
  lRoom('#2a1e2e', '#1e141e', { pattern: 'panel' }); for (let k = 0; k < 3; k++) { cbShape(cbP.ell(-100 + k * 640, 140, 140, 60), '#f2d070', { bb: [80, 200], shade: 4 }); cbGlow(-100 + k * 640, 220, 420, '#ffe0a0', 0.45); }
  // a wall of framed photos filling up, one by one
  for (let i = 0; i < 8; i++) { const k = inK(lt, tC + i * 0.12, 0.25); if (k > 0) { const x = 30 + (i % 4) * 280, y = 300 + Math.floor(i / 4) * 300; ctx.save(); ctx.translate(x + 110, y + 110); ctx.scale(k, k); ctx.translate(-x - 110, -y - 110); lPic(x, y, 220, 220, (xx, yy, w, h) => { s5Grad(['#d8c8b8', '#a89888'], yy, yy + h); hum(xx + 70, yy + h + 160, 0.4, P2(EP, { arms: ['hip', 'hip'], focus: null })); hum(xx + 160, yy + h + 160, 0.4, P2(RICHGUEST(i), { arms: ['hip', 'hip'], focus: null, hat: i % 3 === 0 ? 'crown' : null })); }, '#d8b040'); ctx.restore(); } }
  hum(540, G + 30, 1.02, E2({ cloth: EP_RICH.cloth, outfit: 'suit', tie: '#6a8ac8', pants: '#1c2233', boots: '#141418', arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smirk', look: -0.2 }));
  if (lt > tF) epLabel('AMIGOS FAMOSOS', 540, 1120, 58, lt, tF, 0.04);
});
// ---------------------------------------------------------------- «O ex-presidente Bill Clinton voa no seu avião… mas diz que nunca pisou na ilha»
scene('clinton', { z1: 1.0, z2: 1.35, ty: 930, closeKey: 'clinton' }, (p, lt) => {
  const tB = cue(p, 'Bill'), tV = cue(p, 'voa'), tN = cue(p, 'nunca'), tI = cue(p, 'ilha');
  setCabin(lt); epSeat(220, G + 20, 1.1); epSeat(860, G + 20, 1.1);
  hum(300, G - 40, 0.96, E2({ cloth: EP_RICH.cloth, outfit: 'suit', tie: '#6a8ac8', pants: '#1c2233', boots: '#141418', arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smirk', look: 0.6 }));
  hum(780, G - 40, 1.0, P2(CLINTON, { arms: lt > tN ? ['point', 'hip'] : ['hip', 'wave'], eyes: lt > tN ? 'open' : 'happy', mouth: lt > tN ? 'flat' : 'grin', look: -0.6, flip: true }));
  fx(() => nameCard('BILL CLINTON', 780, 460, 0.7, inK(lt, tB, 0.3), { rot: 0.04 }));
  if (lt > tV && lt < tN) epLabel('EX-PRESIDENTE DOS EUA', 540, 1140, 46, lt, tV, -0.04);
  if (lt > tI) fx(() => { const k = inK(lt, tI, 0.3); ctx.save(); ctx.translate(540, 1140); ctx.scale(k, k); cbShape(cbP.rr(-330, -60, 660, 120, 14), '#ffffff', { bb: [-60, 60], shade: 5, lw: 6 }); cbText('“NUNCA PISEI NA ILHA”', 0, 20, 44, { color: CB.line, stroke: 0 }); ctx.restore(); });
});
// ---------------------------------------------------------------- «O Donald Trump aparece com você em festas na Flórida… e diz que depois te expulsou do clube dele»
scene('trump', { z1: 0.95, z2: 1.3, ty: 930, closeKey: 'trump' }, (p, lt) => {
  const tD = cue(p, 'Donald'), tF = cue(p, 'festas'), tE = cue(p, 'expulsou');
  setPalmClub(lt);
  const kick = clamp((lt - tE) / 0.6);
  hum(lerp(340, -80, EZ.i2(kick)), G, 0.98, E2({ cloth: EP_RICH.cloth, outfit: 'suit', tie: '#6a8ac8', pants: '#1c2233', boots: '#141418', arms: kick > 0 ? ['up', 'up'] : ['hip', 'wave'], eyes: kick > 0 ? 'wide' : 'happy', mouth: kick > 0 ? 'o' : 'grin', look: 0.6, lean: -kick * 0.5 }));
  hum(760, G, 1.02, P2(TRUMP, { arms: kick > 0 ? ['point', 'hip'] : ['hip', 'wave'], eyes: 'open', mouth: kick > 0 ? 'shout' : 'grin', look: -0.6, flip: true }));
  fx(() => nameCard('DONALD TRUMP', 760, 460, 0.7, inK(lt, tD, 0.3), { rot: 0.04 }));
  if (lt > tF && lt < tE) { cbConfetti('club', 20); epLabel('FESTAS NA FLÓRIDA', 540, 1140, 46, lt, tF, -0.04); }
  if (lt > tE) epRed('“EXPULSEI DO CLUBE”', 540, 1140, 46, lt, tE, -0.04);
});
// ---------------------------------------------------------------- «E o príncipe Andrew… sai numa foto abraçado com uma jovem de dezessete anos» — the girl is NEVER drawn: a blurred, censored area
scene('andrew', { z1: 1.0, z2: 1.3, ty: 920, closeKey: 'andrew' }, (p, lt) => {
  const tP = cue(p, 'príncipe'), tF = cue(p, 'foto'), tD = cue(p, 'dezessete');
  setPalace(lt);
  if (lt < tF) { hum(540, G, 1.04, P2(ANDREW, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smile', look: 0, hat: 'crown' })); }
  else {   // the photograph: Andrew on the left, the right half censored with a heavy blur block
    const k = EZ.back(clamp((lt - tF) / 0.4)); ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04); ctx.scale(k, k);
    cbShape(cbP.rr(-380, -440, 760, 860, 10), '#ffffff', { bb: [-440, 420], shade: 6, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.rect(-350, -410, 700, 700); ctx.clip(); s5Grad(['#e8dcc8', '#c8b8a0'], -410, 290);
    hum(-140, 640, 0.62, P2(ANDREW, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', focus: null, look: 0.3 }));
    ctx.fillStyle = '#9a8a7a'; ctx.fillRect(40, -410, 310, 700); for (let y = -410; y < 290; y += 40) for (let x = 40; x < 350; x += 40) { ctx.fillStyle = `rgba(${150 + ((x + y) % 3) * 20},${130 + ((x * y) % 5) * 8},120,1)`; ctx.fillRect(x, y, 40, 40); }
    ctx.restore(); cbText('CENSURADO', 195, -40, 40, { color: '#ffffff', stroke: 6 }); ctx.restore();
    if (lt > tD) fx(() => { const k2 = inK(lt, tD, 0.3); ctx.save(); ctx.translate(760, 640); ctx.scale(k2, k2); cbShape(cbP.ell(0, 0, 100, 100), '#e0303a', { flat: true, shade: 0, lw: 7 }); cbText('17', 0, 30, 90, { color: '#ffffff', stroke: 0 }); ctx.restore(); });
  }
  fx(() => nameCard('PRÍNCIPE ANDREW', 540, 360, 0.75, inK(lt, tP, 0.3), { rot: -0.03 }));
  focusAt(540, 900, 460, 'photo');
});
// ---------------------------------------------------------------- «O nome dela é Virginia. Guarda esse nome também.»
scene('virginia', { fixed: true }, (p, lt) => {
  const tV = cue(p, 'Virginia'), tG = cue(p, 'Guarda');
  s5Grad(['#1a1424', '#2a1e34']); cbRays(540, 900, 1400, 2000, lt * 0.1, 0.08);
  // the censored photo pinned to a board, a red tag with her name tied to it
  ctx.save(); ctx.translate(540, 820); ctx.rotate(0.03); cbShape(cbP.rr(-260, -300, 520, 600, 8), '#ffffff', { bb: [-300, 300], shade: 6, lw: 6 }); ctx.fillStyle = '#9a8a7a'; ctx.fillRect(-230, -270, 460, 470); for (let y = -270; y < 200; y += 36) for (let x = -230; x < 230; x += 36) { ctx.fillStyle = `rgba(${150 + ((x + y + 999) % 3) * 20},${130 + ((Math.abs(x * y)) % 5) * 8},120,1)`; ctx.fillRect(x, y, 36, 36); } ctx.restore();
  cbPin(540, 520, 1);
  if (lt > tV - 0.1) fx(() => { const k = EZ.back(clamp((lt - tV + 0.1) / 0.35)); ctx.save(); ctx.translate(540, 1240); ctx.rotate(-0.05); ctx.scale(k, k); cbShape(cbP.rr(-260, -80, 520, 160, 20), '#fff27a', { bb: [-80, 80], shade: 6, lw: 7 }); cbText('VIRGINIA', 0, 30, 84, { color: '#c8203a', stroke: 0 }); ctx.restore(); });
  if (lt > tG) fx(() => { const k = inK(lt, tG, 0.3); ctx.save(); ctx.translate(540, 360); ctx.rotate(0.04); ctx.scale(k, k); cbShape(cbP.rr(-300, -60, 600, 120, 8), '#ffffff', { bb: [-60, 60], shade: 5, lw: 6 }); cbText('GUARDA ESSE NOME', 0, 20, 52, { color: CB.line, stroke: 0 }); ctx.restore(); });
  epGrade('#6040a0', 0.15, 0.6);
});
// ---------------------------------------------------------------- «Até que uma mãe vai à polícia da Flórida»
scene('denuncia', { z1: 0.95, z2: 1.3, ty: 930 }, (p, lt) => {
  const tM = cue(p, 'mãe'), tP = cue(p, 'polícia');
  s5Grad(['#4a5a7a', '#8a9ab8', '#c8d0dc'], -900, 900); cbRain(0.5);
  cbShape(cbP.rr(-120, 300, 1320, 940, 6), '#d8dce4', { bb: [300, 1240], shade: 8 }); cbShape(cbP.rr(200, 360, 680, 110, 10), '#1e3a6a', { bb: [360, 470], shade: 5 }); cbText('POLÍCIA', 540, 440, 70, { color: '#ffffff', stroke: 0 });
  cbShape(cbP.rr(420, 760, 240, 480, 6), '#3a4a5a', { flat: true, shade: 0, lw: 5 }); cbGlow(540, 1000, 220, '#ffe8b0', 0.3);
  for (const x of [80, 1000]) { cbShape(cbP.rr(x - 90, 560, 180, 160, 6), '#2a3a4a', { flat: true, shade: 0, lw: 4 }); cbGlow(x, 640, 90, '#ffe8b0', 0.3); }
  s5Ground(1240, '#7a8088', '#5a6068', {}); if (mod(lt * 1.5, 1) < 0.5) cbGlow(1300, 600, 300, '#3a6aff', 0.25);
  const k = clamp((lt - 0.1) / 1.4); hum(lerp(-60, 440, EZ.io(k)), G, 1.0, P2(MOM_E, { arms: ['hold', 'down'], eyes: 'open', mouth: 'flat', brows: 0.6, look: 0.6, walk: k < 1 ? 1 : 0, hold: (hx, hy) => { cbLine([[hx, hy], [hx, hy - 120]], { w: 5, c: '#3a3a40' }); cbShape(() => { ctx.moveTo(hx - 120, hy - 120); ctx.quadraticCurveTo(hx, hy - 220, hx + 120, hy - 120); ctx.closePath(); }, '#3a4a6a', { flat: true, shade: 0, lw: 4 }); } }));
  epLabel('UMA MÃE', 300, 620, 60, lt, tM, -0.05); if (lt > tP) epLabel('FLÓRIDA', 760, 1120, 50, lt, tP, 0.04);
  epGrade('#4060a0', 0.2, 0.55);
});
// ---------------------------------------------------------------- «Ela não tem os seus advogados, nem o seu dinheiro. Só a verdade: a filha dela, de catorze anos, tinha sido levada até a sua mansão»
scene('verdade', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const tA = cue(p, 'advogados'), tD = cue(p, 'dinheiro'), tV = cue(p, 'verdade'), tC = cue(p, 'catorze'), tM = cue(p, 'mansão');
  if (lt < tV - 0.05) {   // the balance: his lawyers + money on one side
    lRoom('#2a2a34', '#1e1e26', { pattern: 'panel' }); cbGlow(540, 300, 500, '#ffe8b0', 0.25);
    ctx.save(); ctx.translate(540, 480); cbLine([[0, 0], [0, 700]], { w: 14, c: '#d8b040' }); const tilt = clamp((lt - tA) / 0.6) * 0.18; ctx.rotate(tilt); cbLine([[-360, 0], [360, 0]], { w: 12, c: '#d8b040' });
    for (const sd of [-1, 1]) { cbLine([[sd * 360, 0], [sd * 300, 200]], { w: 3 }); cbLine([[sd * 360, 0], [sd * 420, 200]], { w: 3 }); cbShape(cbP.ell(sd * 360, 210, 120, 26), '#d8b040', { flat: true, shade: 0, lw: 5 }); } ctx.restore();
    if (lt > tA) for (let i = 0; i < 3; i++) hum(-30 + 540 - 360 + (i - 1) * 70, 480 + 200 + Math.sin(0.18) * -360 + 170, 0.3, P2(LAWYER(i), { arms: ['hip', 'hip'], focus: null }));
    if (lt > tD) cbMoneyStack(540 - 360, 480 + 140, 0.5, 4, inK(lt, tD, 0.3));
    epLabel('ADVOGADOS', 220, 1100, 48, lt, tA, -0.04); if (lt > tD) epLabel('DINHEIRO', 520, 1180, 48, lt, tD, 0.04);
    focusAt(540, 700, 440, 'scale');
  } else {   // the police desk: the mother tells the officer; a file with «14 ANOS» and the mansion's address
    setPolice(lt);
    hum(330, G, 1.0, P2(MOM_E, { arms: ['point', 'hip'], eyes: 'teary', mouth: 'frown', brows: 0.8, look: 0.6 }));
    hum(780, G - 40, 0.98, P2(GUARD_E(0), { cloth: { type: 'tunic', color: '#2a3a5a', belt: '#1b1b20' }, arms: ['hold', 'hip'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true, hold: (hx, hy) => cbClipboard(hx, hy - 40, 0.6, '', 1) }));
    fx(() => { const k = inK(lt, tV - 0.05, 0.3); ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); cbShape(cbP.rr(-220, -60, 440, 120, 14), '#ffffff', { bb: [-60, 60], shade: 5, lw: 6 }); cbText('A VERDADE', 0, 22, 60, { color: '#1e3a6a', stroke: 0 }); ctx.restore(); });
    if (lt > tC) epRed('14 ANOS', 540, 1120, 64, lt, tC, -0.05);
    if (lt > tM) epLabel('A SUA MANSÃO', 540, 600, 46, lt, tM, 0.04);
  }
  epGrade('#4060a0', 0.18, 0.55);
});
// ---------------------------------------------------------------- «O FBI encontra trinta e seis meninas» — 36 case cards on the board, no faces
scene('fbi36', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tF = cue(p, 'FBI'), tT = cue(p, 'trinta'), tM = cue(p, 'meninas');
  setEvidence(lt);
  const n = lt > tT ? Math.min(36, Math.floor((lt - tT) * 40)) : 0;
  for (let i = 0; i < 36; i++) { const x = -120 + (i % 9) * 150, y = 220 + Math.floor(i / 9) * 190; if (i < n) { cbShape(cbP.rr(x, y, 120, 160, 6), '#f4eede', { bb: [y, y + 160], shade: 4, lw: 4 }); cbText('#' + (i + 1), x + 60, y + 50, 30, { color: '#3a2a1a', stroke: 0 }); cbShape(cbP.rr(x + 20, y + 80, 80, 8, 4), '#c8b8a0', { flat: true, shade: 0, lw: 0, line: false }); cbShape(cbP.ell(x + 60, y, 10, 10), '#e0303a', { flat: true, shade: 0, lw: 2 }); } }
  hum(1080, G + 60, 0.9, P2(AGENT_F(0), { arms: ['point', 'hip'], eyes: 'open', mouth: 'flat', brows: 0.6, look: -0.6, flip: true }));
  if (n > 0) fx(() => { ctx.save(); ctx.translate(540, 1140); cbShape(cbP.rr(-220, -90, 440, 180, 24), '#e0303a', { bb: [-90, 90], shade: 6, lw: 7 }); cbText(String(n), 0, 50, 140, { color: '#ffffff', stroke: 0 }); ctx.restore(); });
  if (lt > tM) epLabel('MENINAS', 540, 960, 56, lt, tM, -0.04);
  focusAt(540, 600, 520, 'board');
});
// ---------------------------------------------------------------- «Você pode pegar prisão perpétua»
scene('perpetua', { z1: 1.0, z2: 1.35, ty: 930 }, (p, lt) => {
  const tP = cue(p, 'prisão'), tE = cue(p, 'perpétua');
  setCourtE(lt);
  hum(540, G, 1.02, P2(EP_RICH, { arms: ['down', 'down'], eyes: lt > tE ? 'wide' : 'open', mouth: lt > tE ? 'o' : 'flat', look: 0, brows: 0.5 }));
  if (lt > tP) { const k = clamp((lt - tP) / 0.4); for (let b = 0; b < 9; b++) { const x = -40 + b * 140; cbLine([[x, lerp(-600, 200, EZ.back(k))], [x, lerp(-600, 200, EZ.back(k)) + 1300]], { w: 18, c: '#6a7078' }); } }
  if (lt > tE) { stamp('PRISÃO PERPÉTUA', 540, 520, 58, lt, tE); flashOver(lt, tE, 0.15, 0.5, '255,60,60'); }
  epGrade('#304060', 0.2, 0.6);
});
// ---------------------------------------------------------------- «Só que os seus advogados fecham um acordo secreto: você assume só dois crimes…»
scene('acordo', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const tA = cue(p, 'acordo'), tS = cue(p, 'secreto'), tD = cue(p, 'dois');
  lRoom('#1e1a1a', '#141010', { pattern: 'panel' }); cbLamp(540, 200);
  cbShape(cbP.rr(140, 1060, 800, 60, 8), '#4a2e1e', { bb: [1060, 1120], shade: 5 });
  hum(260, G, 0.98, P2(LAWYER(0), { arms: ['point', 'hip'], eyes: 'open', mouth: 'smirk', look: 0.6 }));
  hum(820, G, 0.98, P2(LAWYER(2), { tie: '#2a2a30', arms: ['hip', 'point'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true }));
  if (lt > tA) fx(() => { const k = inK(lt, tA, 0.3); ctx.save(); ctx.translate(540, 980); ctx.rotate(-0.04); ctx.scale(k, k); cbShape(cbP.rr(-200, -140, 400, 280, 8), '#f4eede', { bb: [-140, 140], shade: 5, lw: 6 }); cbText('ACORDO', 0, -70, 44, { color: '#3a2a1a', stroke: 0 });
    if (lt > tD) { cbText('2 CRIMES', 0, 10, 50, { color: '#e0303a', stroke: 0 }); } ctx.restore(); });
  if (lt > tS) stamp('SECRETO', 760, 560, 64, lt, tS);
  epShaft(540, 260, 200, 1100, 0, 'rgba(255,220,160,0.22)'); epGrade('#a06030', 0.15, 0.7);
});
// ---------------------------------------------------------------- «e mesmo preso, sai da cadeia doze horas por dia»
scene('dozehoras', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tP = cue(p, 'preso'), tS = cue(p, 'sai'), tD = cue(p, 'doze');
  s5Grad(['#ffd8a0', '#f4ecdf', '#c8d8e8'], -900, 900);
  cbShape(cbP.rr(-560, 300, 1100, 940, 4), '#b8b4a8', { bb: [300, 1240], shade: 8 }); for (let k = 0; k < 5; k++) cbShape(cbP.rr(-500 + k * 200, 420, 120, 160, 4), '#4a5058', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.rr(-60, 360, 520, 90, 8), '#4a4a50', { bb: [360, 450], shade: 4 }); cbText('CADEIA', 200, 424, 56, { color: '#ffffff', stroke: 0 });
  const open = clamp((lt - tS) / 0.5); cbShape(cbP.rr(80, 760, 240, 480, 6), '#5a6068', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.translate(80, 760); ctx.scale(1 - open * 0.8, 1); cbShape(cbP.rr(0, 0, 240, 480, 6), '#8a9098', { bb: [0, 480], shade: 4 }); ctx.restore();
  s5Ground(1240, '#a8a098', '#8a8278', {}); cbCar(900, G + 40, 1.0, lt, { color: '#141418' });
  const w = clamp((lt - tS) / 1.2); hum(lerp(200, 720, w), G, 1.0, P2(EP_RICH, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.6, walk: w > 0 && w < 1 ? 1 : 0 }));
  if (lt > tD) { fx(() => { const k = inK(lt, tD, 0.3); ctx.save(); ctx.translate(780, 560); ctx.scale(k, k); cbClock(0, 0, 1.4, mod(lt * 4, 12), mod(lt * 48, 60)); cbText('12h', 0, 160, 70, { color: '#e0303a', stroke: 8 }); ctx.restore(); }); }
  if (lt > tP && lt < tS) epLabel('PRESO…', 540, 1120, 60, lt, tP, -0.04);
});
// ---------------------------------------------------------------- «Em treze meses, está livre»
scene('livre', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tT = cue(p, 'treze'), tL = cue(p, 'livre');
  setSunrise(lt);
  if (lt > tT) { const m = Math.min(13, Math.floor((lt - tT) / 0.07)); fx(() => { ctx.save(); ctx.translate(250, 520); cbShape(cbP.rr(-130, -140, 260, 280, 16), '#ffffff', { bb: [-140, 140], shade: 6, lw: 7 }); cbShape(cbP.rr(-130, -140, 260, 70, [16, 16, 0, 0]), '#e0403a', { flat: true, shade: 0, lw: 7 }); cbText(String(m), 0, 90, 130, { color: CB.line }); cbText('MESES', 0, -90, 34, { color: '#ffffff', stroke: 0 }); ctx.restore(); }); }
  hum(620, G, 1.04, P2(EP_RICH, { arms: lt > tL ? ['cheer', 'cheer'] : ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0, jump: hopM(lt, tL, 50) }));
  if (lt > tL) { cbConfetti('free', 30); epLabel('LIVRE', 620, 560, 90, lt, tL, -0.05); }
});
// ---------------------------------------------------------------- «Treze meses… por trinta e seis meninas. Uns onze dias por cada uma.» — 36 candles, a calendar of 11 days
scene('onzedias', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const tT = cue(p, 'trinta'), tO = cue(p, 'onze'), tC = cue(p, 'cada');
  s5Grad(['#0e0a14', '#1a1220', '#241828']);
  const n = lt > tT ? Math.min(36, Math.floor((lt - tT) * 30)) : 0;
  for (let i = 0; i < 36; i++) { const x = 80 + (i % 12) * 84, y = 980 + Math.floor(i / 12) * 130; cbShape(cbP.rr(x - 16, y - 70, 32, 80, 6), '#f4eede', { bb: [y - 70, y + 10], shade: 4, lw: 3 }); if (i < n) { cbFlame(x, y - 74, 0.5, 1, Math.sin(lt * 3 + i) * 0.2, i); cbGlow(x, y - 90, 60, '#ffb040', 0.5); } }
  if (lt > tO) fx(() => { const k = inK(lt, tO, 0.3); ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); cbShape(cbP.rr(-240, -150, 480, 300, 20), '#ffffff', { bb: [-150, 150], shade: 6, lw: 7 }); cbShape(cbP.rr(-240, -150, 480, 70, [20, 20, 0, 0]), '#e0403a', { flat: true, shade: 0, lw: 7 }); cbText('11 DIAS', 0, 70, 110, { color: CB.line }); ctx.restore(); });
  if (lt > tC) epLabel('POR CADA UMA', 540, 780, 52, lt, tC, 0.04);
  focusAt(540, 900, 460, 'candles');
});
// ---------------------------------------------------------------- «E mesmo assim, os poderosos continuam vindo. O Bill Gates, da Microsoft, se encontra com você várias vezes… e depois diz que foi um erro»
scene('gates', { z1: 0.95, z2: 1.3, ty: 930, closeKey: 'gates' }, (p, lt) => {
  const tP = cue(p, 'poderosos'), tB = cue(p, 'Bill'), tM = cue(p, 'Microsoft'), tV = cue(p, 'várias'), tE = cue(p, 'erro');
  setStudy(lt);
  hum(320, G, 1.0, P2(EP, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smirk', look: 0.6 }));
  if (lt > tB - 0.3) hum(780, G, 1.0, P2(GATES, { arms: lt > tE ? ['hold', 'hip'] : ['hip', 'wave'], eyes: 'open', mouth: lt > tE ? 'frown' : 'smile', look: -0.6, flip: true, hold: lt > tE ? (hx, hy) => { cbShape(cbP.ell(hx, hy - 30, 30, 30), '#f3d2b8', { flat: true, shade: 0, lw: 3 }); } : null }));
  else for (let i = 0; i < 2; i++) hum([760, 980][i], G + 40, 0.86, P2(RICHGUEST(i + 2), { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, focus: null }));
  if (lt > tB) fx(() => nameCard('BILL GATES', 780, 460, 0.7, inK(lt, tB, 0.3), { rot: 0.04 }));
  if (lt > tM) fx(() => { const k = inK(lt, tM, 0.3); ctx.save(); ctx.translate(980, 620); ctx.scale(k * 0.8, k * 0.8); const c = ['#f25022', '#7fba00', '#00a4ef', '#ffb900']; for (let i = 0; i < 4; i++) { ctx.fillStyle = c[i]; ctx.fillRect(-52 + (i % 2) * 54, -52 + Math.floor(i / 2) * 54, 50, 50); } ctx.restore(); });
  if (lt > tV && lt < tE) { for (let i = 0; i < 4; i++) { const k = inK(lt, tV + i * 0.12, 0.25); if (k > 0) cbCalendar(160 + i * 0, 420 + i * 0, 0.7, ['2011', '2012', '2013', '2014'][Math.min(3, Math.floor((lt - tV) / 0.25))], {}); } }
  if (lt > tE) epRed('“FOI UM ERRO”', 540, 1140, 54, lt, tE, -0.04);
  if (lt < tB && lt > tP) epLabel('OS PODEROSOS', 540, 1140, 54, lt, tP, -0.04);
  epGrade('#ff9050', 0.12, 0.5);
});
