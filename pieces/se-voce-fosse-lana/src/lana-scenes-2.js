// =====================================================================
//  SCENES «Se você fosse… Lana Rhoades» — part 2: the studio → Johnny → Penthouse → the award → backstage (agent,
//  doctor, pressure) → 8 months, 200 films → she leaves → #1 searched → $12,000 → no rights.
// =====================================================================
// a film set with a director's chair and a «STUDIO» sign
function setFilmStudio(lt) { filmSet(lt); cbShape(cbP.rr(300, 140, 480, 110, 16), '#1b1424', { flat: true, shade: 0, lw: 6 }); lNeon('ESTÚDIO Nº1', 540, 222, 64, '#ffd23f', lt); }
scene('estudio', { z1: 0.92, z2: 1.3, ty: 880 }, (p, lt) => {
  const tF = cue(p, 'famoso'), tM = cue(p, 'mundo');
  setFilmStudio(lt);
  cbMovieCam(170, G + 20, 0.8, lt); boomMic(1250, 300, -560, 0.2 + Math.sin(lt * 1.5) * 0.05);
  hum(910, G - 20, 0.86, P2(CREW(1), { arms: ['hold', 'point'], eyes: 'open', mouth: 'shout', look: -0.6, flip: true, focus: null, hold: (hx, hy) => clapper(hx - 20, hy - 60, 0.4, mod(lt * 2, 1) < 0.2 ? 0.6 : 0) }));
  hum(540, G, 1.02, L2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: -0.3 }));
  if (lt > tM) { cbHearts(540, 700, lt, 5); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + lt; cbStar(540 + Math.cos(a) * 300, 560 + Math.sin(a) * 90, 22, '#ffd23f'); } }
  ylabel('O MAIS FAMOSO DO MUNDO', 540, 520, 52, lt, tF, -0.04);
});
// ---------------------------------------------------------------- «…e contracena com o careca mais famoso da internet: o Johnny Sins»
scene('johnny', { z1: 0.95, z2: 1.3, ty: 880, closeKey: 'johnny' }, (p, lt) => {
  const tC = cue(p, 'careca'), tJ = cue(p, 'Johnny'), tI = cue(p, 'internet');
  setStudio(lt, '#eaf2fb');
  hum(330, G, 1.0, L2({ arms: lt > tJ ? ['hip', 'point'] : ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.6 }));
  const jIn = clamp((lt - tC + 0.3) / 0.5);
  hum(lerp(1300, 760, EZ.o3(jIn)), G, 1.05, P2(JOHNNY, { arms: lt > tJ ? ['cheer', 'hip'] : ['wave', 'hip'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, walk: jIn < 1 ? 1 : 0, jump: hopM(lt, tJ, 30) }));
  if (lt > tC) { // the bald head shines
    const sh = hitK(lt, tC, 0.6); fx(() => { cbSparkle(760 + 0, 520, 40 + 20 * sh); });
    ylabel('O CARECA MAIS FAMOSO', 540, 520, 52, lt, tC, -0.04); }
  if (lt > tJ) { fx(() => nameCard('JOHNNY SINS', 760, 460, 0.7, inK(lt, tJ, 0.3), { rot: 0.05 })); for (let i = 0; i < 5; i++) { const R = RNG('jobs' + i), u = mod(lt * 0.6 + i / 5, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); cbText(['🩺', '👨‍🚒', '👷', '🧑‍🏫', '👨‍🚀'][i], 600 + R.r(0, 400), 900 - u * 260, 60, { color: '#fff', stroke: 0 }); ctx.restore(); } }
});
// ---------------------------------------------------------------- Penthouse: girl of the month (a magazine cover)
scene('penthouse', { fixed: true }, (p, lt) => {
  const tP = cue(p, 'Penthouse'), tM = cue(p, 'mês');
  setStudio(lt, '#fff0f6');
  const k = inK(lt, 0.05, 0.35) * (1 + 0.04 * hitK(lt, tP, 0.4));
  if (k > 0) { ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04 + 0.02 * Math.sin(lt * 2)); ctx.scale(k * 1.12, k * 1.12);
    cbShape(cbP.rr(-330, -440, 660, 880, 10), '#ffffff', { bb: [-440, 440], shade: 8, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.rect(-310, -420, 620, 840); ctx.clip(); s5Grad(['#ff9fc8', '#ffd1e6'], -420, 420);
    hum(0, 470, 0.66, L2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smile', focus: null })); ctx.restore();
    cbShape(cbP.rr(-310, -420, 620, 130, 0), '#1b1b20', { flat: true, shade: 0, lw: 0, line: false }); if (lt > tP - 0.05) cbText('PENTHOUSE', 0, -330, 84 * EZ.back(clamp((lt - tP + 0.05) / 0.25)), { color: '#ffffff', stroke: 0 });
    if (lt > tM) { ctx.save(); ctx.rotate(-0.15); cbShape(cbP.rr(-300, 250, 330, 110, 14), '#ffd23f', { bb: [250, 360], shade: 5, lw: 6 }); cbText('GAROTA', -135, 298, 44, { color: CB.line, stroke: 0 }); cbText('DO MÊS', -135, 344, 44, { color: CB.line, stroke: 0 }); ctx.restore(); }
    ctx.restore(); }
  focusAt(540, 760, 440, 'cover');
  for (let i = 0; i < 6; i++) if (mod(lt * 2.6 + i * 0.31, 1) < 0.1) fx(() => cbGlow([80, 1000, 150, 940, 60, 1020][i], [400, 460, 1200, 1150, 800, 900][i], 180, '#ffffff', 0.95));
});
// ---------------------------------------------------------------- the award: best new starlet
scene('premio', { z1: 0.95, z2: 1.35, ty: 880 }, (p, lt) => {
  const tP = cue(p, 'prêmio'), tR = cue(p, 'revelação');
  setAwards(lt);
  hum(540, G, 1.02, P2(LANA_STAR, { arms: lt > tP ? ['hip', 'up'] : ['hold', 'hip'], eyes: lt > tP ? 'happy' : 'wide', mouth: lt > tP ? 'grin' : 'o', jump: hopM(lt, tP, 40), hold: lt > tP ? (hx, hy) => cbTrophy(hx, hy - 90, 0.6, lt) : null }));
  if (lt > tP) { cbConfetti('award', 50); flashOver(lt, tP, 0.2, 0.6); }
  ylabel('REVELAÇÃO DO ANO', 540, 1230, 60, lt, tR, 0.03);
});
// ---------------------------------------------------------------- «but behind the cameras…»: the camera turns around
scene('bastidores', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tC = cue(p, 'câmeras'), tH = cue(p, 'história'), u = clamp((lt - tC + 0.1) / 0.6);
  if (u < 0.5) setAwards(lt); else setBackstage(lt);
  fx(() => { const w = Math.abs(Math.cos(u * Math.PI)); ctx.save(); ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - w; ctx.fillRect(0, 0, W, H); ctx.restore(); });
  hum(540, G, 1.0, P2(u < 0.5 ? LANA_STAR : LANA, { arms: u < 0.5 ? ['hip', 'wave'] : ['cross', 'cross'], eyes: u < 0.5 ? 'happy' : 'open', mouth: u < 0.5 ? 'grin' : 'frown', brows: u < 0.5 ? 0 : 0.6, look: u < 0.5 ? 0 : -0.4 }));
  if (lt > tH) ylabel('OUTRA HISTÓRIA', 540, 520, 64, lt, tH, -0.05);
});
// ---------------------------------------------------------------- the agent controls everything (puppet strings)
scene('agente', { z1: 0.95, z2: 1.3, ty: 880, closeKey: 'agent' }, (p, lt) => {
  const tA = cue(p, 'agente'), tT = cue(p, 'tudo');
  setAgentOffice(lt);
  hum(320, G, 1.0, P2(AGENT, { arms: ['hold', 'point'], eyes: 'open', mouth: 'smile', brows: -0.6, look: 0.6, hold: (hx, hy) => cbPhone(hx + 10, hy - 40, 0.6, {}) }));
  hum(780, G, 0.98, L2({ arms: ['up', 'up'], eyes: 'open', mouth: 'flat', brows: 0.6, look: -0.5, focus: null, jump: Math.sin(lt * 4) * 10 }));
  agentDesk(lt);
  if (lt > tT) { const k = clamp((lt - tT) / 0.4); ctx.save(); ctx.globalAlpha = k; ctx.translate(780, 0); for (const [sx, sy] of [[-110, 620], [110, 620], [0, 500]]) cbLine([[sx * 0.5, -400], [sx, sy + Math.sin(lt * 4) * 10]], { w: 4, c: '#f4f4f0' }); ctx.restore();
    ctx.save(); ctx.translate(560, 200 + Math.sin(lt * 4) * 6); cbShape(cbP.rr(-200, -20, 400, 40, 8), '#7a5a3a', { bb: [-20, 20], shade: 4 }); cbShape(cbP.rr(-20, -200, 40, 380, 8), '#7a5a3a', { bb: [-200, 180], shade: 4 }); ctx.restore(); }
  ylabel('O AGENTE', 320, 520, 64, lt, tA, -0.05); if (lt > tT) ylabel('CONTROLA TUDO', 700, 640, 54, lt, tT, 0.04);
});
// ---------------------------------------------------------------- not even a day off to see a doctor
scene('medico', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tM = cue(p, 'médico'), tF = cue(p, 'folgar'), shut = clamp((lt - tF + 0.1) / 0.3);
  setClinic(lt);
  hum(800, G, 0.98, P2(DOC, { arms: ['wave', 'hold'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true, focus: null }));
  hum(480, G, 1.0, L2({ arms: shut > 0 ? ['hold', 'down'] : ['point', 'hold'], eyes: shut > 0 ? 'teary' : 'open', mouth: shut > 0 ? 'frown' : 'o', look: 0.4 }));
  if (shut > 0) { // the agent's arm drags her away; a red «NÃO» stamp on the appointment card
    ctx.save(); ctx.translate(-100 + shut * 120, 0); hum(0, G, 1.0, P2(AGENT, { arms: ['point', 'point'], eyes: 'open', mouth: 'shout', brows: -0.8, look: 0.6, focus: null })); ctx.restore();
    stamp('SEM FOLGA', 640, 640, 70, lt, tF); }
  if (lt > tM) fx(() => { const k = inK(lt, tM, 0.3); ctx.save(); ctx.translate(780, 470); ctx.scale(k, k); cbShape(cbP.rr(-170, -80, 340, 160, 16), '#ffffff', { bb: [-80, 80], shade: 5, lw: 6 }); cbText('CONSULTA', 0, -14, 42, { color: '#3f8fd8', stroke: 0 }); cbText('MÉDICA', 0, 40, 42, { color: '#3f8fd8', stroke: 0 }); ctx.restore(); });
});
// ---------------------------------------------------------------- pushed toward heavier scenes: the contracts pile up
scene('pesadas', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tE = cue(p, 'empurra'), tP = cue(p, 'pesadas');
  setAgentOffice(lt);
  const push = clamp((lt - tE) / 0.5);
  hum(260 + push * 60, G, 1.0, P2(AGENT, { arms: ['point', 'point'], eyes: 'open', mouth: 'shout', brows: -0.8, look: 0.6, focus: null, lean: 0.1 * push }));
  hum(640 + push * 120, G, 1.0, L2({ arms: ['up', 'hold'], eyes: 'wide', mouth: 'o', brows: 0.7, look: -0.5, lean: 0.12 * push }));
  const n = Math.floor(clamp((lt - tE) / 1.6) * 10); for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(840 + Math.sin(i * 2.3) * 10, 1230 - i * 26); ctx.rotate(Math.sin(i * 1.7) * 0.06); cbShape(cbP.rr(-110, -12, 220, 24, 4), '#ffffff', { flat: true, shade: 0, lw: 3.5 }); ctx.restore(); }
  if (lt > tP) { ylabel('CENAS MAIS PESADAS', 540, 520, 56, lt, tP, -0.04); fx(() => { for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.5; cbText('!', 300 + i * 240, 620 + Math.sin(lt * 6 + i) * 20, 90, { color: '#e0303a', stroke: 8 }); ctx.restore(); } }); }
});
// ---------------------------------------------------------------- she says yes… but inside she falls apart (the mirror)
scene('desmorona', { z1: 1.0, z2: 1.45, ty: 880 }, (p, lt) => {
  const tS = cue(p, 'sim'), tD = cue(p, 'desmoronando');
  setDressing(lt, lt > tD ? 1 : 0);
  hum(540, G, 1.02, L2({ arms: lt > tD ? ['hold', 'hold'] : ['wave', 'hip'], eyes: lt > tD ? 'teary' : 'happy', mouth: lt > tD ? 'wavy' : 'grin', brows: lt > tD ? 0.8 : 0 }));
  if (lt > tS && lt < tD) ylabel('SIM!', 760, 520, 80, lt, tS, 0.08);
  if (lt > tD) { const u = clamp((lt - tD) / 0.6); ctx.save(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (const [a, b] of [[[540, 540], [400, 380]], [[540, 540], [700, 320]], [[540, 540], [760, 720]], [[540, 540], [300, 760]], [[400, 380], [260, 300]]]) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); ctx.stroke(); } ctx.restore();
    ylabel('POR DENTRO…', 540, 1230, 60, lt, tD, 0.03); }
});
// ---------------------------------------------------------------- only 8 months: a calendar sheds 8 pages
scene('oitomeses', { fixed: true }, (p, lt) => {
  const tO = cue(p, 'oito'), n = Math.min(8, Math.floor(clamp((lt - tO + 0.2) / 1.0) * 8));
  s5Grad(['#ff7ab0', '#ff9fc8', '#ffc1dc']); for (let i = 0; i < 18; i++) cbSparkle(mod(i * 173, 1080), mod(i * 311, 1920), 10);
  const MES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO'];
  for (let i = 0; i < n; i++) { const u = clamp((lt - tO + 0.2 - i * 0.12) / 0.8); ctx.save(); ctx.translate(540 + u * (i % 2 ? 500 : -500), 820 - u * 300 + u * u * 900); ctx.rotate(u * (i % 2 ? 2 : -2)); ctx.globalAlpha = 1 - u * 0.6; cbShape(cbP.rr(-220, -180, 440, 360, 20), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbText(MES[i], 0, 40, 120, { color: '#ff4f9a' }); ctx.restore(); }
  ctx.save(); ctx.translate(540, 820); cbShape(cbP.rr(-240, -280, 480, 520, 24), '#ffffff', { bb: [-280, 240], shade: 8, lw: 7 }); cbShape(cbP.rr(-240, -280, 480, 120, 24), '#e0403a', { flat: true, shade: 0, lw: 7 }); cbText('MESES', 0, -200, 64, { color: '#fff', stroke: 0 }); cbText(String(Math.max(1, n)), 0, 140, 260, { color: CB.line }); ctx.restore();
  focusAt(540, 820, 400, 'cal');
});
// ---------------------------------------------------------------- 200+ films: the shelves fill up, a counter runs
scene('filmes', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tD = cue(p, 'duzentos'), tN = cue(p, 'nome');
  setArchive(lt);
  hum(540, G, 1.0, L2({ arms: ['hold', 'down'], eyes: lt > tD ? 'wide' : 'open', mouth: lt > tD ? 'o' : 'flat', look: Math.sin(lt * 2) * 0.6 }));
  fx(() => { const v = Math.round(200 * EZ.o3(clamp((lt - tN) / Math.max(0.3, tD - tN + 0.4)))); ctx.save(); ctx.translate(540, 470); const k = inK(lt, tN, 0.3); ctx.scale(k, k); cbShape(cbP.rr(-260, -100, 520, 200, 30), '#1b1b20', { flat: true, shade: 0, lw: 7 }); cbText('+' + v, 0, 40, 130, { color: '#ffd23f', stroke: 0 }); ctx.restore(); });
  if (lt > tD) ylabel('FILMES', 540, 640, 66, lt, tD, 0.05);
});
// ---------------------------------------------------------------- at 20 she leaves, for good: the «+18» door slams
scene('sai', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tS = cue(p, 'sai'), tV = cue(p, 'vez'), slam = clamp((lt - tV + 0.05) / 0.2);
  setSuburb(lt);
  cbShape(cbP.rr(140, 380, 360, 880, 8), '#0a0a10', { flat: true, shade: 0, lw: 7 }); ctx.save(); ctx.translate(140, 380); ctx.scale(lt > tV ? 1 : 0.3, 1); cbShape(cbP.rr(0, 0, 360, 880, 8), '#3a2a44', { bb: [0, 880], shade: 10, lw: 7 }); ctx.restore();
  cbShape(cbP.rr(220, 260, 200, 100, 14), '#e0303a', { flat: true, shade: 0, lw: 6 }); cbText('+18', 320, 335, 70, { color: '#fff', stroke: 0 });
  hum(lerp(360, 760, EZ.o3(clamp((lt - tS + 0.2) / 0.8))), G, 1.0, L2({ arms: ['hold', 'wave'], eyes: 'happy', mouth: 'grin', walk: lt < tV ? 1.1 : 0, look: 0.4, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.9, '#ff4f9a') }));
  if (lt > tV) { stamp('FIM', 320, 800, 110, lt, tV); fx(() => { const s = shake(lt, tV, 18); ctx.translate(s, 0); }); }
  ylabel('VOCÊ SAI', 760, 520, 70, lt, tS, 0.05);
});
// ---------------------------------------------------------------- «and here comes the cruellest part»: thunder
scene('cruel', { z1: 1.1, z2: 1.5, ty: 880 }, (p, lt) => {
  const tC = cue(p, 'cruel');
  s5Grad(['#1a1a2a', '#2a2a40', '#3a3a58']); cbRainCloud(540, 280, 2.2, 1, lt); cbRainCloud(160, 200, 1.4, 1, lt); cbRainCloud(920, 220, 1.5, 1, lt);
  s5Ground(1240, '#3a3a48', '#22222c', {}); lLamp(900, 200, 0.6);
  hum(540, G, 1.0, L2({ arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', brows: 0.6, look: 0.2 }));
  if (lt > tC) { flashOver(lt, tC, 0.25, 0.9); if (lt < tC + 0.4) fx(() => cbBolt(620, 260, 900, 'cr' + Math.floor(lt * 8), 14)); ylabel('A PARTE MAIS CRUEL', 540, 1230, 58, lt, tC, 0.03); }
});
// ---------------------------------------------------------------- 2 years later: #1 most searched (the search screen)
scene('buscada', { fixed: true }, (p, lt) => {
  const tB = cue(p, 'buscada'), tM = cue(p, 'mundo');
  s5Grad(['#2f6fd0', '#3a7ce0', '#4a8af0']); for (let y = 0; y < H; y += 80) for (let x = (y / 80 % 2) * 40; x < W; x += 80) { ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(x, y, 5, 0, TAU); ctx.fill(); }
  searchBar(540, 620, 860, 'lana rhoades', clamp(lt / 1.2));
  const rows = [['LANA RHOADES', '#1'], ['RILEY REID', '#3'], ['MIA KHALIFA', '#2']]; const sorted = lt > tB ? rows : [rows[2], rows[1], rows[0]];
  sorted.forEach(([n, r], i) => { const k = inK(lt, 0.5 + i * 0.15, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 820 + i * 150); ctx.scale(k, k); const top = n === 'LANA RHOADES' && lt > tB;
    cbShape(cbP.rr(-420, -60, 840, 120, 26), top ? '#ffd23f' : '#ffffff', { bb: [-60, 60], shade: 5, lw: 6 }); cbText(lt > tB ? ['#1', '#2', '#3'][i] : '•', -340, 22, 56, { color: '#e0403a', stroke: 0 }); cbText(n, 40, 22, 52, { color: CB.line, stroke: 0 }); if (top) cbText('▲', 360, 22, 50, { color: '#3fae5a', stroke: 0 }); ctx.restore(); });
  if (lt > tB) { flashOver(lt, tB, 0.2, 0.6); ylabel('A MAIS BUSCADA', 540, 520, 70, lt, tB, -0.05); }
  focusAt(540, 900, 450, 'search');
});
// ---------------------------------------------------------------- «ahead even of Mia Khalifa»: Lana overtakes Mia on a podium
scene('miak', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tM = cue(p, 'Mia');
  s5Grad(['#2a1840', '#3a2058', '#4a2870']); cbSpot(540, -200, 0.6); s5Ground(1400, '#2a1a3a', '#1a1028', {});
  for (const [x, h, c, t] of [[540, 300, '#ffd23f', '1'], [220, 200, '#c9d0da', '2'], [860, 130, '#d89a5a', '3']]) { cbShape(cbP.rr(x - 150, 1400 - h, 300, h, 10), c, { bb: [1400 - h, 1400], shade: 8, lw: 6 }); cbText(t, x, 1400 - h / 2 + 30, 90, { color: CB.line }); }
  hum(540, 1100, 0.9, L2({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin', jump: hopM(lt, tM, 30) }));
  hum(220, 1200, 0.86, P2(MIA, { arms: ['cross', 'cross'], eyes: 'open', mouth: 'frown', brows: 0.5, look: 0.6, focus: null }));
  hum(860, 1270, 0.84, P2(PEOPLE(4), { arms: ['wave', 'down'], eyes: 'happy', mouth: 'smile', look: -0.5, focus: null }));
  if (lt > tM) { ylabel('NA FRENTE ATÉ DA MIA KHALIFA', 540, 520, 48, lt, tM, -0.04); cbConfetti('pod', 40); }
});
// ---------------------------------------------------------------- the next year again… and again: trophies stack
scene('denovo', { fixed: true }, (p, lt) => {
  const w = WORDS.filter((x) => x.t0 >= p.base - 0.02 && x.t0 < p.end && nrm(x.w).startsWith('novo')).map((x) => x.t0 - p.base);
  s5Grad(['#2a1840', '#3a2058', '#4a2870']); s5Ground(1400, '#2a1a3a', '#1a1028', {});
  hum(330, G, 1.0, L2({ arms: ['hip', 'point'], eyes: 'happy', mouth: 'grin', look: 0.6, jump: w[0] != null ? hopM(lt, w[0], 24) + (w[1] != null ? hopM(lt, w[1], 24) : 0) : 0 }));
  cbShape(cbP.rr(640, 1300, 300, 100, 10), '#5a3e2c', { bb: [1300, 1400], shade: 6 });
  const yrs = ['2019', '2020', '2021'];
  yrs.forEach((y, i) => { const t = i === 0 ? -1 : w[i - 1]; if (t == null || lt < t) return; const k = inK(lt, t, 0.3); ctx.save(); ctx.translate(790, 1110 - i * 300); ctx.scale(k, k); cbTrophy(0, 0, 1.1, lt); cbText(y, 0, 230, 54, { color: '#ffffff', stroke: 8 }); cbText('#1', 0, -40, 50, { color: '#e0303a', stroke: 0 }); ctx.restore(); });
  if (w[0] != null) ylabel('DE NOVO', 540, 1230, 70, lt, w[0], 0.03);
});
// ---------------------------------------------------------------- «and how much do you earn from it?»
scene('quanto', { z1: 1.05, z2: 1.45, ty: 880 }, (p, lt) => {
  const tQ = cue(p, 'quanto');
  lRoom('#f4e8d0', '#b98a5e', { pattern: 'stripes' }); lPic(380, 260, 320, 220, (X, Y, WW, HH) => { s5Grad(['#ff9fc8', '#ffd1e6'], Y, Y + HH); });
  hum(540, G, 1.02, L2({ arms: ['hold', 'shrug'], eyes: 'open', mouth: 'o', look: 0.2, hold: (hx, hy) => cbPhone(hx, hy - 50, 0.8, { screen: () => { cbText('$ ?', 0, 20, 60, { color: '#3fae5a', stroke: 0 }); } }) }));
  if (lt > tQ) { for (let i = 0; i < 5; i++) { const u = mod(lt * 0.8 + i / 5, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); cbText(['$', '?', '$', '?', '$'][i], 260 + i * 140, 800 - u * 280, 90, { color: i % 2 ? '#ffd23f' : '#3fae5a', stroke: 8 }); ctx.restore(); } ylabel('QUANTO?', 540, 520, 80, lt, tQ, -0.05); }
});
// ---------------------------------------------------------------- NOTHING: an empty wallet, crickets
scene('nada', { fixed: true }, (p, lt) => {
  s5Grad(['#3a3a48', '#4a4a5a', '#5a5a6a']);
  ctx.save(); ctx.translate(540, 980); ctx.rotate(Math.sin(lt * 2) * 0.05); ctx.translate(-540, -980); cbWallet(540, 980, 2.2, lt); ctx.restore();
  for (let i = 0; i < 3; i++) { const u = mod(lt * 0.5 + i / 3, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.7; cbShape(cbP.ell(500 + i * 40 + u * 60, 1080 - u * 120, 16, 10), '#c9d0da', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
  fx(() => bigText('NADA.', 540, 520, 200, inK(lt, 0.05, 0.25), { rot: -0.05 }));
  for (let i = 0; i < 2; i++) { ctx.save(); ctx.translate([300, 800][i], 1400 + Math.abs(Math.sin(lt * 12 + i)) * -10); cbShape(cbP.ell(0, 0, 40, 16), '#3a7a3a', { flat: true, shade: 0, lw: 3 }); cbText('cri', 0, -50, 36, { color: '#c9d0da', stroke: 0 }); ctx.restore(); }
  focusAt(540, 900, 400, 'wal');
});
// ---------------------------------------------------------------- «about twelve thousand dollars» (a few notes fall)
scene('dozemil', { fixed: true }, (p, lt) => {
  const tD = cue(p, 'doze');
  s5Grad(['#e8f4e0', '#d4ecc8', '#c0e0b0']);
  for (let i = 0; i < 5; i++) { const u = clamp((lt - tD - i * 0.2) / 1.6); if (u <= 0) continue; cbBill(300 + i * 120, -100 + u * 1500, 1.1, Math.sin(lt * 3 + i) * 0.6); }
  fx(() => moneyTag(540, 640, 1.4, 12000, inK(lt, tD, 0.3), { pre: 'US$ ', count: clamp((lt - tD) / 0.8) }));
  hum(540, G + 140, 1.1, L2({ arms: ['shrug', 'shrug'], eyes: 'open', mouth: 'frown', brows: 0.6, focus: null }));
  ylabel('NA CARREIRA INTEIRA', 540, 520, 58, lt, 0.1, -0.04); focusAt(540, 900, 500, 'money');
});
// ---------------------------------------------------------------- never saw a cent again: a payments app, 0,00
scene('centavo', { z1: 1.0, z2: 1.4, ty: 880 }, (p, lt) => {
  const tC = cue(p, 'centavo'), tN = cue(p, 'nunca');
  setNightBedroom(lt);
  hum(560, G, 1.0, L2({ arms: ['hold', 'down'], eyes: 'teary', mouth: 'frown', brows: 0.7, look: 0.3, hold: (hx, hy) => cbPhone(hx, hy - 60, 0.95, { screen: () => { cbText('SALDO', 0, -40, 28, { color: '#7a7f8c', stroke: 0 }); cbText('$ 0,00', 0, 20, 34, { color: '#e0303a', stroke: 0 }); } }) }));
  if (lt > tN) fx(() => { const k = inK(lt, tN, 0.3); ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 120, 120), '#c9884a', { bb: [-120, 120], shade: 8, lw: 7 }); cbText('¢', 0, 50, 150, { color: '#7a4a1a', stroke: 0 }); ctx.restore(); if (lt > tC) { ctx.save(); ctx.strokeStyle = '#e0303a'; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(540, 470, 150, 0, TAU); ctx.moveTo(434, 364); ctx.lineTo(646, 576); ctx.stroke(); ctx.restore(); } });
});
// ---------------------------------------------------------------- the videos aren't hers: a grey DELETE button with a padlock
scene('direitos', { fixed: true }, (p, lt) => {
  const tS = cue(p, 'seus'), tA = cue(p, 'apagar'), press = tA > 0 && lt > tA ? hitK(lt, tA, 0.5) : 0;
  s5Grad(['#1a1a24', '#22222e', '#2a2a38']);
  ctx.save(); ctx.translate(540, 820); cbShape(cbP.rr(-380, -440, 760, 880, 40), '#2f3240', { bb: [-440, 440], shade: 8, lw: 7 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { cbShape(cbP.rr(-330 + c * 225, -390 + r * 170, 200, 140, 14), '#4a4f62', { flat: true, shade: 0, lw: 4 }); cbText('▶', -230 + c * 225, -300 + r * 170, 50, { color: '#9aa2b4', stroke: 0 }); }
  ctx.translate(0, 300 + press * 8); cbShape(cbP.rr(-260, -60, 520, 120, 30), '#7a7f8c', { bb: [-60, 60], shade: 6, lw: 6 }); cbText('APAGAR', 0, 22, 60, { color: '#c9d0da', stroke: 0 }); ctx.restore();
  if (lt > tS) { const k = inK(lt, tS, 0.3); ctx.save(); ctx.translate(800, 1100); ctx.scale(k * 1.4, k * 1.4); cbShape(cbP.rr(-60, -20, 120, 100, 14), '#ffd23f', { bb: [-20, 80], shade: 6, lw: 6 }); ctx.lineWidth = 16; ctx.strokeStyle = '#c9a03a'; ctx.beginPath(); ctx.arc(0, -20, 42, Math.PI, 0); ctx.stroke(); ctx.restore(); }
  if (lt > tA) { stamp('SEM DIREITOS', 540, 420, 76, lt, tA); fx(() => { ctx.save(); ctx.translate(shake(lt, tA, 16), 0); ctx.restore(); }); }
  hum(200, G + 200, 0.8, L2({ arms: ['point', 'hold'], eyes: 'teary', mouth: 'frown', brows: 0.7, look: 0.6, focus: null }));
  focusAt(540, 900, 460, 'ui');
});
