// =====================================================================
//  SCENES «Se você fosse… Jeffrey Epstein» — part 3: the arrest on the runway → the safe → the cell → the cameras →
//  Barr → after his death (Maxwell, JPMorgan, Andrew, Virginia, Congress) → the boy at the piano → the end.
//  His death is never shown: a closed cell door, a report, a sheet of paper. Virginia appears only as an adult.
// =====================================================================
// ---------------------------------------------------------------- «Mas onze anos depois, o seu jatinho pousa, voltando de Paris… e o FBI está te esperando na pista»
scene('pista', { z1: 0.9, z2: 1.25, ty: 920, wide: true }, (p, lt) => {
  const tO = cue(p, 'onze'), tJ = cue(p, 'jatinho'), tPa = cue(p, 'Paris'), tF = cue(p, 'FBI'), tPi = cue(p, 'pista');
  setTarmac(lt, {});
  const land = EZ.o3(clamp((lt - tJ + 0.2) / 1.4)); epJet(lerp(1700, 640, land), lerp(500, 1050, land), 1.0, lerp(-0.15, 0, land), { flip: true });
  if (lt > tPa && lt < tF) fx(() => { const k = inK(lt, tPa, 0.3); ctx.save(); ctx.translate(300, 480); ctx.scale(k, k); cbShape(cbP.rr(-160, -60, 320, 120, 16), '#ffffff', { bb: [-60, 60], shade: 5, lw: 6 }); cbText('PARIS → NY', 0, 20, 46, { color: '#2f4a7a', stroke: 0 }); ctx.restore(); });
  if (lt > tF) { for (let i = 0; i < 4; i++) { const k = clamp((lt - tF - i * 0.12) / 0.5); hum(lerp(-300, 60 + i * 150, EZ.o3(k)), G + 60, 0.84, P2(AGENT_F(i), { arms: ['point', 'hip'], eyes: 'open', mouth: 'flat', brows: 0.6, look: 0.6, walk: k < 1 ? 1.4 : 0, focus: null })); }
    cbCar(-200, G + 120, 0.9, lt, { color: '#141418' }); for (let i = 0; i < 2; i++) if (mod(lt * 3 + i * 0.5, 1) < 0.5) cbGlow(-260 + i * 120, G - 60, 120, i ? '#ff2a2a' : '#2a5aff', 0.6); }
  if (lt > tO && lt < tJ + 0.5) epLabel('11 ANOS DEPOIS', 540, 420, 58, lt, tO, -0.04);
  if (lt > tPi) epRed('FBI NA PISTA', 540, 420, 60, lt, tPi, -0.04);
  focusAt(540, 1000, 520, 'runway');
});
// ---------------------------------------------------------------- «Na sua mansão, eles acham centenas de fotos íntimas de garotas… algumas menores de idade» — only evidence boxes and envelopes, nothing shown
scene('fotos', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const tM = cue(p, 'mansão'), tC = cue(p, 'centenas'), tMe = cue(p, 'menores');
  lRoom('#3a2a24', '#2a1c16', { pattern: 'panel' }); for (let k = 0; k < 4; k++) epShaft(-200 + k * 460, -200, 60, 1800, 0.2, 'rgba(200,220,255,0.12)');
  // flashlights sweeping; evidence envelopes stacking up on a table (backs only)
  cbShape(cbP.rr(160, 1060, 760, 60, 6), '#5a3a26', { bb: [1060, 1120], shade: 4 });
  const n = lt > tC ? Math.min(14, Math.floor((lt - tC) * 18)) : 0;
  for (let i = 0; i < n; i++) { const R = RNG('env' + i); ctx.save(); ctx.translate(300 + R.r(0, 480), 1040 - i * 10); ctx.rotate(R.r(-0.2, 0.2)); cbShape(cbP.rr(-110, -40, 220, 80, 4), '#d9b57a', { bb: [-40, 40], shade: 3, lw: 3 }); cbText('EVIDÊNCIA', 0, 12, 24, { color: '#7a2a2a', stroke: 0 }); ctx.restore(); }
  for (let i = 0; i < 2; i++) hum([200, 880][i], G + 40, 0.94, P2(AGENT_F(i + 1), { arms: ['hold', 'hip'], eyes: 'open', mouth: 'flat', brows: 0.6, look: i ? -0.6 : 0.6, flip: i > 0, hold: (hx, hy) => { cbShape(cbP.rr(hx - 14, hy - 30, 28, 60, 6), '#2a2a30', { flat: true, shade: 0, lw: 3 }); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,250,200,0.25)'; ctx.beginPath(); ctx.moveTo(hx, hy - 30); ctx.lineTo(hx + (i ? -500 : 500), hy - 300 + Math.sin(lt * 2 + i) * 100); ctx.lineTo(hx + (i ? -500 : 500), hy + 100 + Math.sin(lt * 2 + i) * 100); ctx.closePath(); ctx.fill(); ctx.restore(); } }));
  if (lt > tC) fx(() => { ctx.save(); ctx.translate(540, 440); cbShape(cbP.rr(-230, -80, 460, 160, 20), '#1b1b20', { bb: [-80, 80], shade: 5, lw: 6 }); cbText('CENTENAS', 0, 28, 72, { color: '#ffd23f', stroke: 0 }); ctx.restore(); });
  if (lt > tMe) stamp('MENORES DE IDADE', 540, 640, 50, lt, tMe);
  epGrade('#304070', 0.2, 0.65);
});
// ---------------------------------------------------------------- «E aquela história de agente secreto? No seu cofre tem 70 mil, 48 diamantes… e um passaporte falso, com a sua foto e o nome de outra pessoa»
scene('cofre', { z1: 1.0, z2: 1.35, ty: 930 }, (p, lt) => {
  const tA = cue(p, 'agente'), tCo = cue(p, 'cofre'), tS = cue(p, 'setenta'), tD = cue(p, 'diamantes'), tP = cue(p, 'passaporte'), tN = cue(p, 'nome');
  lRoom('#2a2a30', '#1e1e24', { pattern: 'panel' }); cbGlow(540, 600, 600, '#ffe0a0', 0.15);
  if (lt < tCo) { hum(540, G, 1.0, P2(EP, { tie: '#1b1b20', cloth: { type: 'tunic', color: '#141418', belt: false }, outfit: 'suit', pants: '#141418', arms: ['hip', 'point'], eyes: 'open', mouth: 'smirk', look: 0.4 })); stamp('TOP SECRET?', 540, 520, 60, lt, tA); }
  else { // the safe swings open, a light from inside
    ctx.save(); ctx.translate(540, 900); cbShape(cbP.rr(-360, -360, 720, 720, 20), '#4a4e58', { bb: [-360, 360], shade: 10, lw: 7 }); cbShape(cbP.rr(-300, -300, 600, 600, 10), '#1a1a20', { flat: true, shade: 0, lw: 5 });
    cbGlow(0, 0, 360, '#ffe8a0', 0.45);
    if (lt > tS) cbMoneyStack(-160, 220, 0.9, 5, inK(lt, tS, 0.3));
    if (lt > tD) for (let i = 0; i < 6; i++) { const k = inK(lt, tD + i * 0.06, 0.25); ctx.save(); ctx.translate(60 + (i % 3) * 70, 200 - Math.floor(i / 3) * 60); ctx.scale(k, k); cbShape(cbP.poly([[-24, -10], [-12, -26], [12, -26], [24, -10], [0, 26]]), '#bfefff', { bb: [-26, 26], shade: 4, lw: 3 }); cbSparkle(14, -24, 8 + 4 * Math.sin(lt * 9 + i)); ctx.restore(); }
    if (lt > tP) { const k = EZ.back(clamp((lt - tP) / 0.4)); ctx.save(); ctx.translate(0, -100); ctx.rotate(-0.08); ctx.scale(k * 1.2, k * 1.2); cbShape(cbP.rr(-150, -110, 300, 220, 12), '#8a2030', { bb: [-110, 110], shade: 6, lw: 6 }); cbText('PASSAPORTE', 0, -60, 28, { color: '#f2d070', stroke: 0 });
      cbShape(cbP.rr(-130, -40, 110, 130, 6), '#e8e0d0', { flat: true, shade: 0, lw: 3 }); ctx.save(); ctx.beginPath(); ctx.rect(-126, -36, 102, 122); ctx.clip(); hum(-75, 160, 0.26, P2(EP_BANK, { arms: ['hip', 'hip'], focus: null })); ctx.restore();
      cbText(lt > tN ? '???' : '', 70, 20, 40, { color: '#f2d070', stroke: 0 }); ctx.restore(); if (lt > tN) stamp('FALSO', 160, 0, 54, lt, tN); }
    ctx.restore();
    if (lt > tS) epLabel('US$ 70 MIL', 230, 400, 48, lt, tS, -0.04); if (lt > tD) epLabel('48 DIAMANTES', 820, 400, 44, lt, tD, 0.04);
    focusAt(540, 900, 420, 'safe'); }
  epGrade('#806040', 0.12, 0.6);
});
// ---------------------------------------------------------------- «Um mês depois, numa madrugada de agosto… você é encontrado morto na sua cela» — only the closed door, the clock, the light
scene('morto', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const tM = cue(p, 'madrugada'), tA = cue(p, 'agosto'), tE = cue(p, 'encontrado'), tMo = cue(p, 'morto');
  setPrisonBlock(lt, { dark: true });
  // a heavy cell door with a small window, the corridor clock at 6:30, a guard running
  cbShape(cbP.rr(320, 380, 440, 860, 8), '#4a5258', { bb: [380, 1240], shade: 8, lw: 7 }); cbShape(cbP.rr(470, 480, 140, 110, 6), '#0a0e10', { flat: true, shade: 0, lw: 5 });
  if (lt > tE) { epShaft(540, 590, 160, 900, 0, 'rgba(255,255,255,0.16)'); }
  cbClock(1020, 320, 1, 6, 30); if (lt > tA) cbCalendar(140, 420, 0.8, '10 AGO', {});
  if (lt > tE) { const k = clamp((lt - tE) / 0.6); hum(lerp(1300, 900, k), G, 0.98, P2(GUARD_E(0), { arms: ['point', 'up'], eyes: 'wide', mouth: 'shout', look: -0.7, flip: true, walk: k < 1 ? 1.5 : 0 })); flashOver(lt, tMo, 0.2, 0.3); }
  if (lt > tM && lt < tE) epLabel('MADRUGADA', 540, 1120, 56, lt, tM, -0.04);
  if (lt > tMo) epRed('ENCONTRADO MORTO', 540, 1120, 52, lt, tMo, -0.04);
  epGrade('#203040', 0.25, 0.7);
});
// ---------------------------------------------------------------- «Oficialmente: suicídio.»
scene('oficial', { fixed: true }, (p, lt) => {
  const tS = cue(p, 'suicídio');
  lRoom('#2a2e34', '#1e2024', { pattern: 'panel' }); cbTable(1300, -300, 1400, '#4a3a2e'); cbLamp(800, 200);
  ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04); cbShape(cbP.rr(-300, -400, 600, 800, 8), '#f4f2ea', { bb: [-400, 400], shade: 6, lw: 6 });
  cbText('RELATÓRIO OFICIAL', 0, -320, 40, { color: '#1b1b20', stroke: 0 }); for (let k = 0; k < 8; k++) cbLine([[-240, -240 + k * 50], [k % 3 ? 240 : 140, -240 + k * 50]], { w: 4, c: '#b8b4a8' }); ctx.restore();
  if (lt > tS - 0.1) stamp('SUICÍDIO', 540, 1000, 80, lt, tS - 0.1);
  epGrade('#304050', 0.2, 0.65);
});
// ---------------------------------------------------------------- «Mas lembra das câmeras? Naquela noite, quase nenhuma gravou.»
scene('cameras', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tL = cue(p, 'lembra'), tN = cue(p, 'Naquela'), tG = cue(p, 'gravou');
  setCCTV(lt, lt > tN ? 1 : 0.15);
  if (lt > tL && lt < tN) epLabel('LEMBRA DAS CÂMERAS?', 540, 1120, 50, lt, tL, -0.04);
  if (lt > tG) epRed('QUASE NENHUMA GRAVOU', 540, 1120, 48, lt, tG, -0.04);
});
// ---------------------------------------------------------------- «Os guardas que deviam te olhar a cada meia hora passam horas sem olhar… e falsificam os registros»
scene('guardas', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const tM = cue(p, 'meia'), tH = cue(p, 'horas'), tF = cue(p, 'falsificam');
  setPrisonBlock(lt, { dark: false }); cbShape(cbP.rr(140, 1080, 800, 60, 6), '#5a5a60', { bb: [1080, 1140], shade: 4 });
  cbClock(540, 380, 1.1, mod(lt * 6, 12), mod(lt * 72, 60)); if (lt > tM && lt < tH) epLabel('A CADA 30 MIN', 540, 560, 50, lt, tM, -0.04);
  for (let i = 0; i < 2; i++) hum([330, 760][i], G, 0.98, P2(GUARD_E(i), { arms: lt > tF && i === 0 ? ['hold', 'hip'] : ['cross', 'cross'], eyes: lt > tF && i === 0 ? 'open' : 'closed', mouth: lt > tF && i === 0 ? 'smirk' : 'flat', look: i ? -0.4 : 0.4, flip: i > 0, lean: lt < tF || i ? 0.1 + Math.sin(lt * 1.5 + i) * 0.03 : 0, hold: (hx, hy) => { cbShape(cbP.rr(hx - 50, hy - 70, 100, 130, 6), '#f4eede', { flat: true, shade: 0, lw: 3 }); for (let k = 0; k < 4; k++) cbLine([[hx - 34, hy - 50 + k * 26], [hx + 34, hy - 50 + k * 26]], { w: 3, c: '#8a8a90' }); cbLine([[hx - 30, hy + 30], [hx + 30, hy - 40]], { w: 5, c: '#e0303a' }); } }));
  if (lt > tH && lt < tF) fx(() => { for (let i = 0; i < 3; i++) cbText('Z', 380 + i * 40 + Math.sin(lt * 3 + i) * 8, 600 - i * 50 - mod(lt * 40, 40), 60 - i * 10, { color: '#ffffff', stroke: 6 }); });
  if (lt > tF) stamp('REGISTRO FALSO', 540, 640, 54, lt, tF);
  epGrade('#60a080', 0.15, 0.6);
});
// ---------------------------------------------------------------- «E no vídeo divulgado anos depois… falta um minuto»
scene('minuto', { fixed: true }, (p, lt) => {
  const tV = cue(p, 'vídeo'), tF = cue(p, 'falta');
  lFill('#0c1014'); cbShape(cbP.rr(80, 380, 920, 640, 16), '#1b2026', { flat: true, shade: 0, lw: 6 });
  ctx.save(); ctx.beginPath(); ctx.rect(100, 400, 880, 600); ctx.clip(); ctx.fillStyle = '#2a3430'; ctx.fillRect(100, 400, 880, 600); for (let k = 0; k < 4; k++) cbShape(cbP.rr(160 + k * 220, 520, 160, 400, 4), '#1a2220', { flat: true, shade: 0, lw: 3 });
  const R = RNG('scan' + Math.floor(lt * 20)); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(100, R.r(400, 1000), 880, 3); } ctx.restore();
  // the timecode: 23:58:58 → JUMP → 00:00:00
  const jump = lt > tF; const tc = jump ? '00:00:00' : '23:58:' + String(58 + Math.min(1, Math.floor(lt * 0.5))).padStart(2, '0');
  cbText(tc, 540, 470, 56, { color: '#9affb0', stroke: 0 }); cbShape(cbP.ell(950, 440, 14, 14), '#ff2a2a', { flat: true, shade: 0, lw: 2 });
  cbShape(cbP.rr(80, 1100, 920, 40, 20), '#2a2e34', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(80, 1100, 920 * 0.62, 40, 20), '#3fa0ff', { flat: true, shade: 0, lw: 0, line: false });
  if (lt > tF) { cbShape(cbP.rr(80 + 920 * 0.6, 1080, 60, 80, 8), '#e0303a', { flat: true, shade: 0, lw: 4 }); stamp('FALTA 1 MINUTO', 540, 1300, 64, lt, tF); flashOver(lt, tF, 0.15, 0.5); }
  if (lt > tV && lt < tF) epLabel('O VÍDEO', 540, 1300, 60, lt, tV, -0.04);
});
// ---------------------------------------------------------------- «E quem é o ministro da Justiça dos Estados Unidos nessa noite?»
scene('ministro', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tQ = cue(p, 'quem'), tJ = cue(p, 'Justiça'), tN = cue(p, 'noite');
  setDOJ(lt);
  hum(540, G, 1.04, P2(BARR_W, { arms: ['hip', 'hip'], eyes: 'open', mouth: 'flat', look: 0, focus: 'wbarr' }));
  fx(() => { ctx.save(); ctx.globalAlpha = lt < tN ? 0.85 : 0; ctx.fillStyle = '#0a0a10'; ctx.beginPath(); ctx.ellipse(540, 560, 150, 200, 0, 0, TAU); ctx.fill(); cbText('?', 540, 620, 180, { color: '#ffd23f', stroke: 10 }); ctx.restore(); });
  if (lt > tJ) epLabel('MINISTRO DA JUSTIÇA', 540, 1120, 50, lt, tJ, -0.04);
});
// ---------------------------------------------------------------- «William Barr. O filho do Donald Barr… o diretor daquela escola onde tudo começou.»
scene('williambarr', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tW = cue(p, 'William'), tF = cue(p, 'filho'), tD = cue(p, 'diretor');
  setDOJ(lt);
  hum(330, G, 1.02, P2(BARR_W, { arms: ['hip', 'point'], eyes: 'open', mouth: 'flat', look: 0.5 }));
  fx(() => nameCard('WILLIAM BARR', 330, 440, 0.75, inK(lt, tW - 0.05, 0.3), { rot: -0.03 }));
  if (lt > tF) { // the father's portrait slides in, a red string joins them
    const k = EZ.o3(clamp((lt - tF) / 0.5)); ctx.save(); ctx.translate(lerp(1400, 820, k), 700); ctx.rotate(0.04); lPic(-150, -180, 300, 360, (x, y, w, h) => { s5Grad(['#4a3a2a', '#2a1e16'], y, y + h); hum(x + w / 2, y + h + 250, 0.55, P2(BARR_D, { arms: ['hip', 'hip'], eyes: 'open', mouth: 'flat', focus: null })); }, '#c8a040');
    cbText('DONALD BARR', 0, 240, 36, { color: '#ffd23f', stroke: 6 }); ctx.restore();
    if (k > 0.9) { ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = '#e0303a'; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(420, 620); ctx.quadraticCurveTo(600, 520, 700, 600); ctx.stroke(); ctx.restore(); epLabel('PAI E FILHO', 620, 1120, 54, lt, tF + 0.4, 0.04); } }
  if (lt > tD) { fx(() => { const k = inK(lt, tD, 0.3); ctx.save(); ctx.translate(820, 380); ctx.scale(k, k); cbShape(cbP.rr(-200, -60, 400, 120, 12), '#d8b040', { bb: [-60, 60], shade: 5, lw: 6 }); cbText('DIRETOR DA ESCOLA', 0, 18, 34, { color: '#4a2a0a', stroke: 0 }); ctx.restore(); }); }
  epGrade('#506080', 0.15, 0.55);
});
// ---------------------------------------------------------------- «Você morre sem ir a julgamento. Mas os seus segredos não morrem com você.»
scene('julgamento', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tJ = cue(p, 'julgamento'), tS = cue(p, 'segredos');
  setCourtE(lt);
  // the empty defendant's chair under a light, the gavel never falls
  cbShape(cbP.rr(420, 1000, 240, 260, 20), '#5a3a26', { bb: [1000, 1260], shade: 8 }); cbShape(cbP.rr(400, 1180, 280, 70, 12), '#6a4430', { bb: [1180, 1250], shade: 5 }); epPool(540, 1320, 360, 90, 'rgba(255,230,180,0.45)');
  if (lt > tJ) stamp('SEM JULGAMENTO', 540, 640, 56, lt, tJ);
  if (lt > tS) { for (let i = 0; i < 12; i++) { const R = RNG('sec' + i), u = clamp((lt - tS - i * 0.04) / 0.8); ctx.save(); ctx.translate(lerp(540, R.r(-100, 1180), u), lerp(1100, R.r(200, 900), EZ.o3(u))); ctx.rotate(R.r(-1, 1) * u); cbShape(cbP.rr(-60, -40, 120, 80, 4), '#d9b57a', { bb: [-40, 40], shade: 3, lw: 3 }); ctx.restore(); } epLabel('OS SEGREDOS', 540, 1120, 56, lt, tS, 0.04); }
  epGrade('#a07040', 0.12, 0.6);
});
// ---------------------------------------------------------------- «A sua parceira, Ghislaine Maxwell, pega vinte anos de prisão por recrutar meninas pra você»
scene('maxwell', { z1: 0.95, z2: 1.3, ty: 920, closeKey: 'max' }, (p, lt) => {
  const tG = cue(p, 'Ghislaine'), tV = cue(p, 'vinte'), tR = cue(p, 'recrutar');
  setCourtE(lt);
  hum(540, G, 1.02, P2(MAXWELL, { arms: lt > tV ? ['down', 'down'] : ['hip', 'hip'], eyes: 'open', mouth: lt > tV ? 'frown' : 'flat', look: 0, brows: lt > tV ? 0.6 : 0 }));
  hum(1000, G - 40, 0.92, P2(JUDGE_E, { arms: ['hold', 'hip'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 20); ctx.rotate(lt > tV && lt < tV + 0.3 ? 0.8 : -0.3); cbShape(cbP.rr(-14, -80, 28, 90, 6), '#6a4430', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(-40, -110, 80, 40, 10), '#6a4430', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }));
  fx(() => nameCard('GHISLAINE MAXWELL', 540, 400, 0.72, inK(lt, tG, 0.3), { rot: -0.03 }));
  if (lt > tV) { flashOver(lt, tV, 0.12, 0.4); epRed('20 ANOS DE PRISÃO', 540, 1120, 54, lt, tV, -0.04); }
});
// ---------------------------------------------------------------- «O JPMorgan, o banco do seu dinheiro, paga duzentos e noventa milhões de dólares às vítimas»
scene('jpmorgan', { z1: 0.95, z2: 1.3, ty: 920, wide: true }, (p, lt) => {
  const tJ = cue(p, 'JPMorgan'), tD = cue(p, 'duzentos'), tV = cue(p, 'vítimas');
  setWallSt(lt);
  ctx.save(); ctx.translate(540, 0); cbShape(cbP.rr(-300, 640, 600, 600, 6), '#2a3a4a', { bb: [640, 1240], shade: 8 }); cbShape(cbP.rr(-320, 600, 640, 90, 6), '#1a2a3a', { flat: true, shade: 0, lw: 5 }); cbText('JPMORGAN', 0, 664, 54, { color: '#e8e0c8', stroke: 0 }); cbShape(cbP.rr(-80, 980, 160, 260, 6), '#141c24', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  if (lt > tD) { const v = Math.floor(290 * EZ.o3(clamp((lt - tD) / 0.9))); for (let i = 0; i < 18; i++) { const R = RNG('jp' + i), u = mod((lt - tD) * 0.9 + R.r(0, 1), 1); cbBill(lerp(540, R.r(-100, 1180), u), lerp(1100, R.r(1300, 1500), u) - Math.sin(u * Math.PI) * 500, 0.6, u * 6 + i); }
    fx(() => { ctx.save(); ctx.translate(540, 420); cbShape(cbP.rr(-360, -90, 720, 180, 24), '#1b2430', { bb: [-90, 90], shade: 6, lw: 7 }); cbText('US$ ' + v + ' MILHÕES', 0, 30, 72, { color: '#3fe06a', stroke: 0 }); ctx.restore(); }); }
  if (lt > tV) epLabel('PARA AS VÍTIMAS', 540, 1120, 54, lt, tV, 0.04);
  focusAt(540, 900, 460, 'bank');
});
// ---------------------------------------------------------------- «O príncipe Andrew faz um acordo milionário com a Virginia… e o rei Charles, o próprio irmão, tira dele o título de príncipe»
scene('andrewtitulo', { z1: 0.95, z2: 1.3, ty: 920, closeKey: 'andrew' }, (p, lt) => {
  const tA = cue(p, 'acordo'), tR = cue(p, 'rei'), tT = cue(p, 'tira'), tP = cue(p, 'título');
  setPalace(lt);
  const crownOff = clamp((lt - tT) / 0.7);
  hum(400, G, 1.0, P2(ANDREW, { arms: crownOff > 0 ? ['up', 'up'] : ['hip', 'hold'], eyes: crownOff > 0 ? 'wide' : 'open', mouth: crownOff > 0 ? 'o' : 'flat', look: 0.5, hat: crownOff > 0 ? null : 'crown', hold: lt > tA && crownOff === 0 ? (hx, hy) => cbMoneyStack(hx + 20, hy + 20, 0.4, 3, 1) : null }));
  if (crownOff > 0) { ctx.save(); ctx.translate(lerp(400, 820, EZ.io(crownOff)), lerp(530, 620, crownOff) - Math.sin(crownOff * Math.PI) * 140); ctx.rotate(crownOff * 0.5); svHat('crown', 0, 0, 60, {}); ctx.restore(); }
  if (lt > tR - 0.3) hum(820, G, 1.02, P2({ ...ANDREW, hair: { style: 'bald', color: '#c8c4bc' }, cloth: { type: 'robe', color: '#8a1a2a', belt: false }, key: 'charles', focus: 'charles' }, { arms: crownOff > 0 ? ['hold', 'hip'] : ['point', 'hip'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true, hat: 'crown' }));
  fx(() => nameCard('PRÍNCIPE ANDREW', 400, 400, 0.68, inK(lt, 0, 0.3), { rot: -0.03 }));
  if (lt > tR) fx(() => nameCard('REI CHARLES', 820, 520, 0.6, inK(lt, tR, 0.3), { rot: 0.04 }));
  if (lt > tA && lt < tR) epLabel('ACORDO MILIONÁRIO', 540, 1120, 50, lt, tA, -0.04);
  if (lt > tP) epRed('SEM TÍTULO', 540, 1120, 60, lt, tP, -0.04);
});
// ---------------------------------------------------------------- «Mas a Virginia não chega a ver isso.» — an adult woman by a rainy window, from behind
scene('naove', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const tV = cue(p, 'Virginia'), tN = cue(p, 'chega');
  lRoom('#4a4a5a', '#3a3440', { pattern: 'stripes' }); epWindow(300, 220, 480, 560, skyNight, { ang: 0, light: 'rgba(180,200,255,0.2)' });
  fx(() => { ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 20; i++) { const R = RNG('wr' + i), y = mod(lt * 200 + R.r(0, 560), 560); cbLine([[300 + R.r(0, 480), 220 + y], [300 + R.r(0, 480), 240 + y]], { w: 3, c: '#c8d8ff' }); } ctx.restore(); });
  hum(540, G, 1.02, P2(VIRGINIA, { arms: ['down', 'down'], eyes: 'closed', mouth: 'flat', look: 0, focus: 'vir' }));
  if (lt > tV) fx(() => nameCard('VIRGINIA', 540, 420, 0.7, inK(lt, tV, 0.3), { rot: -0.03 }));
  if (lt > tN) epLabel('NÃO CHEGA A VER', 540, 1120, 52, lt, tN, 0.04);
  epGrade('#4050a0', 0.22, 0.6);
});
// ---------------------------------------------------------------- «Ela passa a vida lutando pra ser ouvida… e morre em 2025, com 41 anos.»
scene('luta', { z1: 0.95, z2: 1.3, ty: 930 }, (p, lt) => {
  const tL = cue(p, 'lutando'), tO = cue(p, 'ouvida'), tM = cue(p, 'morre'), tQ = cue(p, 'quarenta');
  if (lt < tM - 0.05) { setPress(lt); lectern(540, 1);
    hum(540, G - 60, 1.0, P2(VIRGINIA, { arms: ['point', 'hip'], eyes: 'open', mouth: 'shout', look: 0, brows: 0.5 }));
    for (let i = 0; i < 6; i++) if (mod(lt * 2.6 + i * 0.31, 1) < 0.1) fx(() => cbGlow([80, 1000, 150, 940, 60, 1020][i], [400, 460, 1200, 1150, 800, 900][i], 160, '#ffffff', 0.9));
    if (lt > tO) epLabel('PRA SER OUVIDA', 540, 1120, 52, lt, tO, 0.04);
  } else {   // a single candle and a dated card
    s5Grad(['#0e0a14', '#1a1220']); cbFlame(540, 960, 1.6, 1, Math.sin(lt * 3) * 0.15, 1); cbShape(cbP.rr(490, 960, 100, 220, 10), '#f4eede', { bb: [960, 1180], shade: 5 }); cbGlow(540, 900, 420, '#ffb040', 0.45);
    fx(() => { const k = inK(lt, tM, 0.4); ctx.save(); ctx.globalAlpha = k; cbText('2025', 540, 520, 130, { color: '#ffffff', stroke: 0 }); if (lt > tQ) cbText('41 ANOS', 540, 640, 70, { color: '#ffd23f', stroke: 0 }); ctx.restore(); });
    focusAt(540, 800, 400, 'candle'); }
  epGrade('#6050a0', 0.12, 0.55);
});
// ---------------------------------------------------------------- «Antes, deixa um pedido: se eu morrer, publiquem o meu livro mesmo assim.»
scene('pedido', { z1: 1.0, z2: 1.35, ty: 930 }, (p, lt) => {
  const tP = cue(p, 'pedido'), tS = cue(p, 'morrer'), tL = cue(p, 'livro');
  lRoom('#3a2e28', '#2a2018', { pattern: 'panel' }); cbTable(1250, -300, 1400, '#6a4a30'); cbLamp(540, 200);
  // a handwritten letter appears line by line
  ctx.save(); ctx.translate(540, 880); ctx.rotate(-0.03); cbShape(cbP.rr(-320, -380, 640, 760, 8), '#fbf6ea', { bb: [-380, 380], shade: 5, lw: 6 });
  const lines = ['Se eu morrer,', 'publiquem', 'o meu livro', 'mesmo assim.'], start = [tS, tS + 0.35, tL - 0.1, tL + 0.3];
  lines.forEach((s, i) => { const k = clamp((lt - start[i]) / 0.35); if (k > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-300, -300 + i * 130 - 60, 600 * k, 110); ctx.clip(); cbText(s, 0, -260 + i * 130, 62, { color: '#2a3a7a', stroke: 0 }); ctx.restore(); } });
  cbText('— V.', 200, 300, 48, { color: '#2a3a7a', stroke: 0 }); ctx.restore();
  if (lt > tP && lt < tS) epLabel('UM PEDIDO', 540, 400, 60, lt, tP, -0.04);
  epGrade('#ff9050', 0.15, 0.6);
});
// ---------------------------------------------------------------- «Seis meses depois, ele sai. O título? «A garota de ninguém».»
scene('livro', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tS = cue(p, 'Seis'), tT = cue(p, 'título'), tG = cue(p, 'garota');
  setBookstore(lt);
  // a stack of copies in the window, the cover turns to face us
  const k = EZ.back(clamp((lt - tT) / 0.5)); ctx.save(); ctx.translate(540, 820); ctx.scale(k * 1.1 + 0.001, 1.1);
  cbShape(cbP.rr(-220, -320, 440, 640, 10), '#f4efe6', { bb: [-320, 320], shade: 8, lw: 7 }); cbShape(cbP.rr(-220, -320, 440, 220, [10, 10, 0, 0]), '#2a3a5a', { flat: true, shade: 0, lw: 7 });
  if (lt > tG - 0.1) { cbText('A GAROTA', 0, -10, 62, { color: '#1b1b20', stroke: 0 }); cbText('DE NINGUÉM', 0, 70, 62, { color: '#c8203a', stroke: 0 }); }
  cbText('VIRGINIA ROBERTS GIUFFRE', 0, 240, 26, { color: '#5a5a60', stroke: 0 }); ctx.restore();
  for (let i = 0; i < 4; i++) { cbShape(cbP.rr(60 + i * 30, 1120 - i * 30, 200, 40, 4), '#2a3a5a', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(820 - i * 30, 1120 - i * 30, 200, 40, 4), '#2a3a5a', { flat: true, shade: 0, lw: 3 }); }
  if (lt > tS && lt < tT) epLabel('6 MESES DEPOIS', 540, 400, 60, lt, tS, -0.04);
  focusAt(540, 820, 380, 'book');
});
// ---------------------------------------------------------------- «E o Congresso vota pra abrir os seus arquivos: quatrocentos e vinte e sete votos a um.»
scene('congresso', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tC = cue(p, 'Congresso'), tA = cue(p, 'abrir'), tQ = cue(p, 'quatrocentos'), tU = cue(p, 'um');
  if (p.setup % 2 === 1) { setCapitol(lt); epLabel('CONGRESSO DOS EUA', 540, 400, 54, lt, tC, -0.04); for (let i = 0; i < 5; i++) hum(100 + i * 220, G + 60, 0.8, P2(LAWYER(i), { arms: lt > tA ? ['up', 'hip'] : ['hip', 'hip'], eyes: 'open', mouth: 'flat', look: 0, focus: null })); }
  else { lRoom('#3a2a24', '#2a1c16', { pattern: 'panel' }); cbGlow(540, 600, 700, '#ffe0a0', 0.2);
    ctx.save(); ctx.translate(540, 760); cbShape(cbP.rr(-440, -300, 880, 600, 20), '#14181e', { bb: [-300, 300], shade: 6, lw: 8 }); cbText('ARQUIVOS EPSTEIN', 0, -200, 46, { color: '#ffd23f', stroke: 0 });
    const yes = lt > tQ ? Math.floor(427 * EZ.o3(clamp((lt - tQ) / 1.0))) : 0; cbText('SIM', -200, -60, 50, { color: '#3fe06a', stroke: 0 }); cbText(String(yes), -200, 110, 150, { color: '#3fe06a', stroke: 0 });
    cbText('NÃO', 220, -60, 50, { color: '#ff5a5a', stroke: 0 }); cbText(lt > tU ? '1' : '0', 220, 110, 150, { color: '#ff5a5a', stroke: 0 }); ctx.restore();
    if (lt > tU) { cbConfetti('vote', 30); } focusAt(540, 760, 460, 'board'); }
});
// ---------------------------------------------------------------- «Saem mais de três milhões de páginas… e a cada página, cai mais alguém.»
scene('paginas', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tT = cue(p, 'três'), tC = cue(p, 'cai');
  setDOJ(lt);
  // an avalanche of pages pouring out of the building's doors
  for (let i = 0; i < 40; i++) { const R = RNG('pg' + i), u = mod(lt * 0.5 + R.r(0, 1), 1); ctx.save(); ctx.translate(lerp(540, R.r(-200, 1280), u), lerp(900, R.r(1200, 1500), u) - Math.sin(u * Math.PI) * R.r(200, 600)); ctx.rotate(u * R.r(-6, 6)); cbShape(cbP.rr(-50, -66, 100, 132, 3), '#f8f6ee', { bb: [-66, 66], shade: 2, lw: 3 }); ctx.restore(); }
  if (lt > tT) fx(() => { const k = inK(lt, tT, 0.3); ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); cbShape(cbP.rr(-330, -90, 660, 180, 24), '#ffffff', { bb: [-90, 90], shade: 6, lw: 7 }); cbText('3.000.000', 0, 26, 90, { color: '#e0403a' }); cbText('DE PÁGINAS', 0, 76, 30, { color: CB.line, stroke: 0 }); ctx.restore(); });
  if (lt > tC) { // dominoes: suited figures topple one after another
    for (let i = 0; i < 5; i++) { const f = clamp((lt - tC - i * 0.15) / 0.4); ctx.save(); ctx.translate(80 + i * 230, G + 80); ctx.rotate(f * 1.35); hum(0, 0, 0.7, P2(RICHGUEST(i), { arms: ['up', 'up'], eyes: f > 0 ? 'wide' : 'open', mouth: f > 0 ? 'o' : 'flat', focus: null, noShadow: true })); ctx.restore(); }
    epRed('CAI MAIS ALGUÉM', 540, 640, 56, lt, tC, -0.04); }
});
// ---------------------------------------------------------------- «O menino que tocava piano no Brooklyn… construiu uma vida inteira pra que ninguém fizesse perguntas.»
scene('menino', { z1: 1.0, z2: 1.35, ty: 940 }, (p, lt) => {
  const tM = cue(p, 'menino'), tV = cue(p, 'vida'), tP = cue(p, 'perguntas');
  setPianoRoom(lt); epPiano(700, G - 60, 0.95, lt, 1);
  // the boy at the piano fades into the old man in the same chair
  const f = clamp((lt - tV) / 1.2);
  ctx.save(); ctx.globalAlpha = 1 - f; hum(560, G - 20, 0.86, P2(EP_KID, { arms: ['hold', 'hold'], eyes: 'closed', mouth: 'smile', look: 0.5 })); ctx.restore();
  if (f > 0) { ctx.save(); ctx.globalAlpha = f; hum(560, G - 20, 0.95, P2(EP, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', look: 0.5 })); ctx.restore(); }
  cbShape(cbP.rr(430, G - 160, 240, 60, 10), '#5a3420', { bb: [G - 160, G - 100], shade: 4 });
  if (lt > tP) fx(() => { for (let i = 0; i < 4; i++) { const k = inK(lt, tP + i * 0.1, 0.25); ctx.save(); ctx.globalAlpha = 0.9; ctx.translate(200 + i * 220, 480 - (i % 2) * 60); ctx.scale(k, k); cbText('?', 0, 0, 100, { color: '#ffffff', stroke: 8 }); cbLine([[-60, -70], [60, 40]], { w: 12, c: '#e0303a' }); ctx.restore(); } });
  epGrade('#a08060', 0.2 + f * 0.2, 0.5 + f * 0.2);
});
// ---------------------------------------------------------------- «Mas as meninas que ninguém quis ouvir… hoje são ouvidas pelo mundo inteiro.» — grown women, standing together at sunrise, microphones
scene('meninas', { z1: 0.9, z2: 1.2, ty: 920, wide: true }, (p, lt) => {
  const tN = cue(p, 'ninguém'), tH = cue(p, 'Hoje'), tM = cue(p, 'mundo');
  setSunrise(lt);
  for (let i = 0; i < 5; i++) hum(120 + i * 210, G + (i % 2) * 40, 0.86, P2({ ...VIRGINIA, hair: { style: 'long', color: ['#c89a5a', '#3a2216', '#7a4a2a', '#1b120c', '#d8b070'][i] }, skin: ['#f3d2b6', '#c98a5e', '#f0c9a8', '#7a4a30', '#e2ad85'][i], cloth: { type: 'tunic', color: ['#e8e0d4', '#7a9cc0', '#c87a6a', '#6a8a6a', '#a87ac0'][i], belt: false }, key: 'w' + i },
    { arms: lt > tH ? ['up', 'hip'] : ['hip', 'hip'], eyes: lt > tH ? 'happy' : 'open', mouth: lt > tH ? 'smile' : 'flat', look: 0, focus: i === 2 ? 'w' : null }));
  if (lt > tH) for (let i = 0; i < 3; i++) { const u = mod((lt - tH) * 0.8 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 8; ctx.strokeStyle = '#ffffff'; ctx.beginPath(); ctx.arc(540, 700, 120 + u * 600, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.restore(); }
  if (lt > tM) { cbGlobe(540, 420, 140, lt * 20, 10, {}); epLabel('O MUNDO INTEIRO', 540, 1120, 56, lt, tM, 0.04); }
  else if (lt > tN) epLabel('NINGUÉM QUIS OUVIR', 540, 1120, 50, lt, tN, -0.04);
});
