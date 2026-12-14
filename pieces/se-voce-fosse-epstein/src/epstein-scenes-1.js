// =====================================================================
//  SCENES «Se você fosse… Jeffrey Epstein» — part 1: the hook → Brooklyn → schools → Wall Street → Wexner → the mansion.
//  scene(name, cam, (p, lt) => …): lt = seconds since the action began; cue(p, 'word') = when that word is said.
//  Rules: one action per sentence, every set new, nothing explicit, no victim ever drawn near him.
// =====================================================================
const epLabel = (str, x, y, size, lt, t0, rot = -0.04) => label(str, x, y, size, inK(lt, t0, 0.3), '#ffd23f', CB.line, rot);
const epRed = (str, x, y, size, lt, t0, rot = -0.04) => label(str, x, y, size, inK(lt, t0, 0.3), '#e0303a', '#ffffff', rot);
// a manila case file with a red CONFIDENCIAL stamp and his polaroid clipped on
function epFile(x, y, s, rot, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-230, -300, 460, 600, 14), '#d9b57a', { bb: [-300, 300], shade: 8, lw: 6 }); cbShape(cbP.rr(-230, -340, 190, 60, [14, 14, 0, 0]), '#d9b57a', { bb: [-340, -280], shade: 3, lw: 6 });
  cbText(o.title || 'EPSTEIN', 0, -200, 52, { color: '#3a2a1a', stroke: 0 }); cbLine([[-180, -170], [180, -170]], { w: 4, c: '#8a6a40' });
  for (let k = 0; k < 4; k++) cbLine([[-180, -110 + k * 40], [k % 2 ? 120 : 180, -110 + k * 40]], { w: 4, c: '#a8885a' });
  if (o.photo !== false) { ctx.save(); ctx.translate(90, 120); ctx.rotate(0.08); cbShape(cbP.rr(-110, -120, 220, 250, 6), '#ffffff', { bb: [-120, 130], shade: 5, lw: 5 }); ctx.save(); ctx.beginPath(); ctx.rect(-92, -102, 184, 184); ctx.clip(); s5Grad(['#b8c8d8', '#8a9aaa'], -102, 82); hum(0, 250, 0.42, P2(EP, { arms: ['hip', 'hip'], focus: null, eyes: 'open' })); ctx.restore(); ctx.restore(); }
  cbStamp(o.stamp || 'CONFIDENCIAL', -40, 220, 46, 1, '#d8202a', -0.18); ctx.restore(); }

// ---------------------------------------------------------------- the hook: the files → him on the island → his name
scene('hook', { fixed: true }, (p, lt) => {
  const tJ = cue(p, 'Jeffrey'), sh = p.setup, ls = TT - p.st;
  if (sh === 1) {   // «A sua vida…»: a pile of FBI files drops on a desk, his photo on top, the camera pushes in
    lRoom('#2a2e38', '#3a2a22', { pattern: 'panel' }); cbTable(1250, -300, 1400, '#5a3a26'); cbLamp(900, 250);
    for (let k = 0; k < 3; k++) epFile(300 + k * 60, 1130 - k * 26, 0.75, -0.2 + k * 0.08, lt, { photo: false, title: 'ARQUIVO ' + (k + 1) });
    const k = EZ.o3(clamp(ls / 0.45)); epFile(540, lerp(300, 900, k), 1.25, lerp(-0.5, -0.05, k), lt); focusAt(540, 900, 420, 'file');
    epGrade('#4060a0', 0.2, 0.6);
  } else if (sh === 2) {   // «se você fosse»: him on the island beach, the striped temple behind, his jet passing
    setIsland(lt, {}); epJet(lerp(1500, -300, clamp(ls / 1.4)), 240, 0.5, -0.05);
    hum(540, G + 40, 1.12, E2({ cloth: { ...EP_ISLAND.cloth }, outfit: 'sweater', arms: ['hip', 'wave'], mouth: 'smirk', look: -0.2 }));
  } else {   // «Jeffrey Epstein»: the name card slams in, press flashes, the files and a cell door behind
    s5Grad(['#0e0a14', '#1e1428', '#2a1a34']); cbRays(540, 300, 1200, 1800, 0, 0.12);
    for (let i = 0; i < 4; i++) hum([110, 300, 790, 980][i], G + 60, 0.78, P2(PEOPLE(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'o', flip: i > 1, focus: null, hold: (hx, hy) => cbCamera(hx, hy - 30, 0.55, { flash: mod(lt * 2 + i * 0.3, 1) < 0.15 ? 1 : 0 }) }));
    hum(540, G + 20, 1.08, E2({ arms: ['cross', 'cross'], mouth: 'smirk', eyes: 'open', look: 0 }));
    flashPop(ls, 0); if (lt > tJ) { flashPop(lt, tJ); speedLines(lt, 0.2); }
    fx(() => nameCard('JEFFREY EPSTEIN', 540, 330, 1.05, inK(lt, tJ - 0.05, 0.3), { rot: -0.03 }));
    focusAt(540, 1000, 520, 'wide');
  }
});
// ---------------------------------------------------------------- «uma ilha particular, um Boeing e amigos príncipes e presidentes»
scene('promessa', { z1: 0.95, z2: 1.25, ty: 900, wide: true }, (p, lt) => {
  const tI = cue(p, 'ilha'), tB = cue(p, 'Boeing'), tP = cue(p, 'príncipes'), tR = cue(p, 'presidentes');
  setIsland(lt, { yacht: 1 }); if (lt > tB - 0.2) epJet(lerp(1600, -400, clamp((lt - tB + 0.2) / 1.6)), 300, 0.6, -0.04);
  hum(540, G + 60, 1.05, E2({ outfit: 'sweater', cloth: { ...EP_ISLAND.cloth }, arms: lt > tP ? ['cheer', 'hip'] : ['point', 'hip'], mouth: 'smirk', look: -0.4 }));
  if (lt > tP) { hum(170, G + 60, 0.85, P2(RICHGUEST(0), { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.5, focus: null, hat: 'crown', jump: hopM(lt, tP, 24) })); }
  if (lt > tR) { hum(910, G + 60, 0.85, P2(RICHGUEST(2), { arms: ['wave', 'hip'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true, focus: null, jump: hopM(lt, tR, 24) })); fx(() => cbFlagUS(910, 560, 0.7)); }
  epLabel('ILHA PARTICULAR', 540, 360, 54, lt, tI, -0.04); if (lt > tB) epLabel('BOEING', 300, 480, 50, lt, tB, 0.05);
});
// ---------------------------------------------------------------- «e vai terminar numa cela… onde, justo naquela noite, as câmeras não gravam»
scene('cela', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const tC = cue(p, 'cela'), tN = cue(p, 'noite'), tG = cue(p, 'gravam');
  setPrisonBlock(lt, { dark: lt > tN });
  // a CCTV camera on the wall: its red REC light goes out on «gravam»
  ctx.save(); ctx.translate(900, 300); ctx.rotate(0.3 + Math.sin(lt) * 0.05); cbShape(cbP.rr(-90, -40, 180, 80, 14), '#d8dce0', { bb: [-40, 40], shade: 6 }); cbShape(cbP.rr(80, -24, 40, 48, 6), '#2a2e34', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  cbLine([[820, 260], [820, 160]], { w: 10, c: '#8a9094' });
  const rec = lt < tG; cbShape(cbP.ell(850, 300, 14, 14), rec ? '#ff2a2a' : '#3a2020', { flat: true, shade: 0, lw: 3 }); if (rec && mod(lt * 2, 1) < 0.6) cbGlow(850, 300, 60, '#ff2a2a', 0.7);
  if (lt > tG) stamp('REC ✕', 860, 430, 60, lt, tG);
  hum(380, G, 1.0, P2(EP_JAIL, { arms: ['down', 'down'], eyes: 'open', mouth: 'flat', look: 0.3 }));
  epLabel('UMA CELA', 380, 520, 60, lt, tC, -0.05);
});
// ---------------------------------------------------------------- «Mas tudo começa no Brooklyn… colado na praia de Coney Island, com um pai jardineiro da prefeitura»
scene('brooklyn', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tB = cue(p, 'Brooklyn'), tC = cue(p, 'Coney'), tP = cue(p, 'pai');
  setConey(lt);
  hum(380, G, 1.0, P2(EP_KID, { arms: lt > tC ? ['point', 'hip'] : ['wave', 'hip'], eyes: 'happy', mouth: 'grin', look: -0.4, jump: hopM(lt, tC, 26) }));
  if (lt > tP - 0.3) { const k = clamp((lt - tP + 0.3) / 0.5); hum(lerp(1300, 760, EZ.o3(k)), G, 1.02, P2(DAD_E, { arms: ['hold', 'wave'], eyes: 'happy', mouth: 'smile', look: -0.5, flip: true, walk: k < 1 ? 1 : 0, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); cbLine([[0, 0], [40, -160]], { w: 8, c: '#8a6a48' }); cbShape(cbP.poly([[20, -170], [70, -150], [60, -200]]), '#7a8a6a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } })); }
  epLabel('BROOKLYN', 540, 420, 72, lt, tB, -0.05); if (lt > tP) epLabel('PAI JARDINEIRO', 760, 560, 46, lt, tP, 0.04);
});
// ---------------------------------------------------------------- «Dinheiro? Quase nenhum.»
scene('pobre', { z1: 1.05, z2: 1.35, ty: 940 }, (p, lt) => {
  const tQ = cue(p, 'Quase');
  setKitchenE(lt);
  hum(540, G, 1.0, P2(EP_KID, { arms: ['hold', 'hip'], eyes: lt > tQ ? 'open' : 'wide', mouth: lt > tQ ? 'frown' : 'o', look: 0.2, hold: (hx, hy) => cbWallet(hx, hy - 20, 0.7, lt) }));
  if (lt > tQ) { for (let i = 0; i < 2; i++) { const u = clamp((lt - tQ - i * 0.2) / 0.6); cbCoin(600 + i * 40, lerp(900, 1360, EZ.i2(u)), 0.6); } fx(() => { ctx.save(); ctx.globalAlpha = 0.8; cbText('🦗', 760, 1100 + Math.sin(lt * 9) * 6, 60, { color: '#fff', stroke: 0 }); ctx.restore(); }); }
  epLabel('QUASE NADA', 540, 520, 66, lt, tQ, -0.05);
});
function cbCoin(x, y, s) { cbShape(cbP.ell(x, y, 34 * s, 34 * s), '#e8b830', { flat: true, shade: 0, lw: 4 }); cbText('¢', x, y + 14 * s, 40 * s, { color: '#8a6210', stroke: 0 }); }
// ---------------------------------------------------------------- «Aos cinco anos, você já toca piano»
scene('piano', { z1: 1.0, z2: 1.35, ty: 940 }, (p, lt) => {
  const tC = cue(p, 'cinco'), tP = cue(p, 'piano');
  setPianoRoom(lt); epPiano(700, G - 60, 0.95, lt, lt > tP ? 1 : 0);
  hum(560, G - 20, 0.86, P2(EP_KID, { arms: lt > tP ? ['hold', 'hold'] : ['hip', 'wave'], eyes: lt > tP ? 'closed' : 'happy', mouth: 'grin', look: 0.5, lean: lt > tP ? Math.sin(lt * 5) * 0.05 : 0 }));
  cbShape(cbP.rr(430, G - 160, 240, 60, 10), '#5a3420', { bb: [G - 160, G - 100], shade: 4 });
  if (lt > tP) cbNotes(760, 640, lt, 6, '#ffd23f');
  for (let i = 0; i < 2; i++) { const k = inK(lt, tC + i * 0.15, 0.25); if (k > 0) { ctx.save(); ctx.translate(200, 520); ctx.scale(k, k); cbShape(cbP.rr(-90, -110, 180, 220, 24), '#ffffff', { bb: [-110, 110], shade: 6, lw: 7 }); cbText('5', 0, 60, 170, { color: '#e0403a' }); ctx.restore(); } }
  epGrade('#ffd0a0', 0.15, 0.4);
});
// ---------------------------------------------------------------- «Pula duas séries na escola…»
scene('pula', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tP = cue(p, 'Pula'), tD = cue(p, 'duas');
  setSchool60(lt, () => cbChalk(540, 470, 800, 300, ['7ª → 9ª'], {}));
  // a staircase of grades: he hops over two steps
  const steps = ['6ª', '7ª', '8ª', '9ª'];
  steps.forEach((s, i) => { const x = 160 + i * 230, h = 90 + i * 90; cbShape(cbP.rr(x - 105, G - h, 210, h, 8), ['#ffd23f', '#3f8fd8', '#e0403a', '#3fae6a'][i], { bb: [G - h, G], shade: 6 }); cbText(s, x, G - h + 60, 50, { color: '#ffffff' }); });
  const u = clamp((lt - tD + 0.1) / 0.6), x = lerp(390, 850, EZ.io(u)), y = G - lerp(180, 360, u) - Math.sin(u * Math.PI) * 240;
  hum(x, y, 0.82, P2(EP_KID, { arms: u > 0 && u < 1 ? ['cheer', 'cheer'] : ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.4, noShadow: true }));
  if (lt > tD) epLabel('+2 SÉRIES', 540, 360, 66, lt, tD, -0.05);
});
// ---------------------------------------------------------------- «mas abandona duas faculdades»
scene('faculdades', { z1: 0.95, z2: 1.3, ty: 920, wide: true }, (p, lt) => {
  const tA = cue(p, 'abandona'), tF = cue(p, 'faculdades');
  setCampus(lt);
  const k = clamp((lt - tA + 0.1) / 1.0);
  hum(lerp(540, 980, k), G, 1.0, P2(EP_YOUNG, { cloth: { type: 'tunic', color: '#3a5a8a', belt: false }, outfit: 'sweater', arms: ['down', 'wave'], eyes: 'open', mouth: 'smirk', look: 0.6, walk: k > 0 && k < 1 ? 1.2 : 0 }));
  if (lt > tA) for (let i = 0; i < 3; i++) { const u = clamp((lt - tA - i * 0.1) / 0.6); ctx.save(); ctx.translate(lerp(560, 300 - i * 60, u), lerp(980, 1360, EZ.i2(u))); ctx.rotate(u * 3 + i); cbShape(cbP.rr(-50, -36, 100, 72, 6), ['#8a2a2a', '#2a4a6a', '#3a5a3a'][i], { bb: [-36, 36], shade: 4 }); ctx.restore(); }
  if (lt > tF) { stamp('ABANDONOU', -120 + 120, 640, 48, lt, tF); stamp('ABANDONOU', 760, 640, 48, lt, tF + 0.2); }
});
// ---------------------------------------------------------------- «Mesmo sem diploma, vira professor de matemática numa das escolas mais caras de Nova York»
scene('professor', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tD = cue(p, 'diploma'), tP = cue(p, 'professor'), tC = cue(p, 'caras');
  setSchool60(lt, () => cbChalk(540, 470, 800, 300, ['a² + b² = c²', 'π ≈ 3,14'], {}));
  hum(540, G, 1.02, P2(EP_YOUNG, { arms: ['hip', 'point'], eyes: 'open', mouth: 'smirk', look: -0.4, hold: null }));
  for (let i = 0; i < 3; i++) hum([140, 940, 1180][i], G + 140, 0.74, P2(PEOPLE(i + 3), { child: true, arms: ['hip', 'hip'], eyes: 'open', mouth: 'smile', look: i ? -0.6 : 0.6, flip: i > 0, focus: null }));
  if (lt > tD && lt < tP + 0.6) { const k = inK(lt, tD, 0.25); ctx.save(); ctx.translate(820, 640); ctx.scale(k, k); ctx.rotate(-0.1); cbShape(cbP.rr(-120, -60, 240, 120, 10), '#f4eede', { bb: [-60, 60], shade: 5, lw: 5 }); cbText('DIPLOMA', 0, 14, 36, { color: '#3a2a1a', stroke: 0 }); cbLine([[-130, 70], [130, -70]], { w: 14, c: '#e0303a' }); ctx.restore(); }
  if (lt > tC) { epLabel('US$ 💲💲💲', 300, 380, 56, lt, tC, -0.05); }
  epLabel('PROFESSOR', 760, 1060, 54, lt, tP, 0.04);
});
// ---------------------------------------------------------------- «Uma escola que, meses antes, era dirigida por um tal de Donald Barr»
scene('barr', { z1: 1.0, z2: 1.35, ty: 920, closeKey: 'dbarr' }, (p, lt) => {
  const tM = cue(p, 'meses'), tD = cue(p, 'Donald');
  setEliteSchool(lt);
  // the headmaster's oil portrait in a gold frame, with a brass plaque
  lPic(330, 240, 420, 480, (x, y, w, h) => { s5Grad(['#4a3a2a', '#2a1e16'], y, y + h); hum(x + w / 2, y + h + 330, 0.7, P2(BARR_D, { arms: ['hip', 'hip'], eyes: 'open', mouth: 'flat', focus: null })); }, '#c8a040');
  cbShape(cbP.rr(390, 760, 300, 60, 6), '#d8b040', { bb: [760, 820], shade: 4 }); cbText('DIRETOR', 540, 802, 30, { color: '#5a3a10', stroke: 0 });
  if (lt > tD) { fx(() => nameCard('DONALD BARR', 540, 940, 0.75, inK(lt, tD, 0.3), { rot: 0.03 })); }
  hum(980, G, 0.92, P2(EP_YOUNG, { arms: ['hip', 'point'], eyes: 'open', mouth: 'smirk', look: -0.7, flip: true }));
  if (lt > tM && lt < tD) epLabel('MESES ANTES…', 540, 1100, 48, lt, tM, -0.04);
  focusAt(540, 520, 260, 'dbarr');
});
// ---------------------------------------------------------------- «Guarda esse nome.»
scene('guarda', { fixed: true }, (p, lt) => {
  s5Grad(['#1a1218', '#2a1a24']); cbRays(540, 900, 1400, 2000, lt * 0.1, 0.1);
  const k = EZ.back(clamp(lt / 0.35)); ctx.save(); ctx.translate(540, 880); ctx.scale(k * 1.6, k * 1.6); ctx.rotate(-0.04);
  cbShape(cbP.rr(-300, -80, 600, 160, 14), '#d8b040', { bb: [-80, 80], shade: 8, lw: 7 }); cbText('DONALD BARR', 0, 26, 70, { color: '#4a2a0a', stroke: 0 }); ctx.restore();
  // a magnifier sweeps over it, a red marker circles it
  const a = clamp((lt - 0.3) / 0.6); ctx.save(); ctx.globalAlpha = 0.9; ctx.lineWidth = 12; ctx.strokeStyle = '#e0303a'; ctx.beginPath(); ctx.ellipse(540, 880, 560, 190, -0.05, 0, TAU * a); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(lerp(900, 760, a), lerp(1300, 1080, a)); cbShape(cbP.ell(0, 0, 120, 120), 'rgba(200,230,255,0.25)', { flat: true, shade: 0, lw: 12 }); cbLine([[80, 80], [220, 220]], { w: 30, c: '#3a2418' }); ctx.restore();
  fx(() => { const k2 = inK(lt, 0.4, 0.3); if (k2 > 0) { ctx.save(); ctx.translate(540, 560); ctx.rotate(0.05); ctx.scale(k2, k2); cbShape(cbP.rr(-260, -70, 520, 140, 8), '#fff27a', { bb: [-70, 70], shade: 5, lw: 6 }); cbText('GUARDA ESSE NOME', 0, 22, 54, { color: CB.line, stroke: 0 }); ctx.restore(); } });
  epGrade('#ffb060', 0.15, 0.6);
});
// ---------------------------------------------------------------- «E é ali que a sua vida muda: o pai de um aluno manda no Bear Stearns… e te oferece um emprego»
scene('bearstearns', { z1: 0.95, z2: 1.3, ty: 920, wide: true }, (p, lt) => {
  const tPa = cue(p, 'pai'), tB = cue(p, 'Bear'), tW = cue(p, 'Wall'), tE = cue(p, 'emprego');
  if (lt < tB) { setEliteSchool(lt); hum(330, G, 0.98, P2(EP_YOUNG, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smirk', look: 0.6 })); if (lt > tPa) hum(760, G, 1.0, P2(BANKER, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true })); epLabel('O PAI DE UM ALUNO', 540, 480, 52, lt, tPa, -0.04); }
  else { setWallSt(lt);
    const shake = lt > tE ? 1 : 0; hum(360, G, 1.0, P2(EP_BANK, { arms: shake ? ['hip', 'point'] : ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.6, jump: hopM(lt, tE, 30) }));
    hum(740, G, 1.02, P2(BANKER, { arms: ['hip', 'point'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true }));
    fx(() => nameCard('BEAR STEARNS', 540, 380, 0.85, inK(lt, tB, 0.3), { rot: -0.03 }));
    if (lt > tW) epLabel('WALL STREET', 540, 560, 50, lt, tW, 0.04);
    if (lt > tE) { cbConfetti('job', 30); epLabel('EMPREGO!', 540, 1100, 60, lt, tE, -0.05); } }
});
// ---------------------------------------------------------------- «Quatro anos depois, você já é sócio»
scene('socio', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tQ = cue(p, 'Quatro'), tS = cue(p, 'sócio');
  setTrading(lt);
  hum(540, G, 1.02, P2(EP_BANK, { arms: lt > tS ? ['cheer', 'hip'] : ['hold', 'hip'], eyes: lt > tS ? 'happy' : 'open', mouth: lt > tS ? 'grin' : 'smirk', look: 0.2, jump: hopM(lt, tS, 40), hold: lt > tS ? null : (hx, hy) => cbPhone(hx, hy - 40, 0.6, {}) }));
  for (let i = 0; i < 4; i++) { const k = inK(lt, tQ + i * 0.12, 0.25); if (k > 0) { ctx.save(); ctx.translate(200 + i * 0, 500); ctx.scale(k, k); ctx.restore(); } }
  if (lt > tQ) cbCalendar(200, 560, 0.9, '+4', {});
  if (lt > tS) { cbMoneyStack(860, G - 10, 0.9, 5, inK(lt, tS, 0.4)); fx(() => { const k = inK(lt, tS, 0.3); ctx.save(); ctx.translate(540, 700); ctx.scale(k, k); cbShape(cbP.rr(-200, -50, 400, 100, 12), '#d8b040', { bb: [-50, 50], shade: 6, lw: 6 }); cbText('SÓCIO', 0, 22, 64, { color: '#3a2a0a', stroke: 0 }); ctx.restore(); }); }
});
// ---------------------------------------------------------------- «Só que o banco te manda embora… e você nunca explica o porquê»
scene('demitido', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const tE = cue(p, 'embora'), tN = cue(p, 'nunca'), tP = cue(p, 'porquê');
  setCornerOffice(lt, lt > tN ? 0.3 : 0);
  const out = clamp((lt - tE) / 0.8);
  hum(lerp(540, 200, EZ.io(out)), G, 1.0, P2(EP_BANK, { arms: ['hold', 'hold'], eyes: 'open', mouth: lt > tN ? 'smirk' : 'flat', look: lt > tN ? 0.8 : -0.3, walk: out > 0 && out < 1 ? 1 : 0, hold: (hx, hy) => cbBox(hx - 60, hy - 30, 0.55, 1) }));
  if (lt > tE) stamp('DEMITIDO', 720, 560, 60, lt, tE);
  if (lt > tN) { fx(() => { for (let i = 0; i < 3; i++) { const k = inK(lt, tN + i * 0.15, 0.25); ctx.save(); ctx.translate(820 + i * 90, 820 - i * 60); ctx.scale(k, k); cbText('?', 0, 0, 110 - i * 20, { color: '#ffd23f', stroke: 10 }); ctx.restore(); } }); }
  if (lt > tP) epLabel('SEM EXPLICAÇÃO', 540, 1120, 50, lt, tP, 0.04);
});
// ---------------------------------------------------------------- «Então você começa a se vender como caçador de fortunas perdidas…»
scene('cacador', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tC = cue(p, 'caçador'), tF = cue(p, 'fortunas');
  setFixerDen(lt);
  hum(420, G, 1.0, P2(EP_BANK, { tie: null, outfit: 'blazer', cloth: { type: 'tunic', color: '#3a3040', belt: false }, arms: ['hip', 'hold'], eyes: 'open', mouth: 'smirk', look: 0.5,
    hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 40); cbShape(cbP.ell(0, -40, 60, 60), 'rgba(200,230,255,0.3)', { flat: true, shade: 0, lw: 9 }); cbLine([[30, 0], [60, 60]], { w: 16, c: '#3a2418' }); ctx.restore(); } }));
  if (lt > tF) for (let i = 0; i < 3; i++) { const k = inK(lt, tF + i * 0.12, 0.3); if (k > 0) { ctx.save(); ctx.translate(760 + i * 110, 1140 - i * 30); ctx.scale(k, k); cbShape(cbP.smooth([[-60, 40], [-50, -20], [-20, -50], [20, -50], [50, -20], [60, 40]]), '#c8a060', { bb: [-50, 40], shade: 6 }); cbText('$', 0, 26, 56, { color: '#3a6a2a', stroke: 0 }); ctx.restore(); } }
  epLabel('CAÇADOR DE FORTUNAS', 540, 420, 50, lt, tC, -0.04);
});
// ---------------------------------------------------------------- «e conta pra alguns que é agente secreto»
scene('agente', { z1: 1.0, z2: 1.35, ty: 930, closeKey: 'bank' }, (p, lt) => {
  const tA = cue(p, 'alguns'), tS = cue(p, 'secreto');
  lRoom('#1e2030', '#14141c', { pattern: 'stripes' }); cbGlow(540, 300, 500, '#3a5aa0', 0.3); epShaft(540, -300, 260, 1900, 0, 'rgba(160,190,255,0.16)');
  hum(380, G, 1.0, P2(EP_BANK, { tie: '#1b1b20', cloth: { type: 'tunic', color: '#141418', belt: false }, outfit: 'suit', pants: '#141418', arms: ['hip', 'point'], eyes: 'open', mouth: 'smirk', look: 0.6 }));
  hum(780, G, 0.96, P2(RICHGUEST(1), { arms: ['hold', 'hip'], eyes: lt > tS ? 'wide' : 'open', mouth: lt > tS ? 'o' : 'smile', look: -0.6, flip: true, focus: null, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 30); cbShape(cbP.rr(-14, -60, 28, 70, 6), '#e8e0c8', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }));
  if (lt > tA) fx(() => { const k = inK(lt, tA, 0.25); ctx.save(); ctx.translate(560, 640); ctx.scale(k, k); cbShape(cbP.rr(-110, -50, 220, 100, 40), '#ffffff', { bb: [-50, 50], shade: 4, lw: 5 }); cbText('psiu…', 0, 18, 44, { color: CB.line, stroke: 0 }); ctx.restore(); });
  if (lt > tS) { stamp('TOP SECRET', 760, 480, 54, lt, tS); fx(() => { ctx.save(); ctx.translate(380, 0); ctx.restore(); }); }
  epLabel('AGENTE SECRETO?', 540, 1120, 54, lt, tS, 0.04);
  epGrade('#3050a0', 0.2, 0.6);
});
// ---------------------------------------------------------------- «É assim que você chega no Les Wexner, o bilionário dono da Victoria's Secret»
scene('wexner', { z1: 0.95, z2: 1.3, ty: 930, wide: true }, (p, lt) => {
  const tL = cue(p, 'Les'), tB = cue(p, 'bilionário'), tV = cue(p, 'Victoria');
  setVSStore(lt);
  hum(330, G, 1.0, P2(EP_RICH, { hair: { ...EP_BANK.hair }, old: false, arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.6 }));
  hum(760, G, 1.0, P2(WEXNER, { arms: lt > tB ? ['hip', 'cheer'] : ['hip', 'wave'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true, jump: hopM(lt, tB, 20) }));
  fx(() => nameCard('LES WEXNER', 760, 520, 0.7, inK(lt, tL, 0.3), { rot: 0.04 }));
  if (lt > tB) { cbMoneyStack(1060, G + 40, 0.7, 4, inK(lt, tB, 0.4)); epLabel('BILIONÁRIO', 760, 680, 44, lt, tB, -0.04); }
  if (lt > tV) cbHearts(540, 560, lt, 5);
});
// ---------------------------------------------------------------- «Ele te deixa assinar cheques, comprar e vender… tudo no nome dele»
scene('cheques', { z1: 1.0, z2: 1.35, ty: 940 }, (p, lt) => {
  const tA = cue(p, 'assinar'), tC = cue(p, 'comprar'), tV = cue(p, 'vender'), tN = cue(p, 'nome');
  setStudy(lt);
  hum(540, G - 30, 1.0, P2(EP_RICH, { hair: { ...EP_BANK.hair }, old: false, arms: ['hip', 'hold'], eyes: 'open', mouth: 'smirk', look: 0.3, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(0.6 + Math.sin(lt * 14) * 0.15); cbShape(cbP.rr(-6, -70, 12, 90, 4), '#1b1b20', { flat: true, shade: 0, lw: 2 }); cbShape(cbP.rr(-6, -80, 12, 14, 3), '#d8b040', { flat: true, shade: 0, lw: 2 }); ctx.restore(); } }));
  // a cheque flies off the desk on every verb
  [tA, tC, tV].forEach((t, i) => { if (lt > t) { const u = clamp((lt - t) / 0.7); ctx.save(); ctx.translate(lerp(560, [150, 900, 300][i], u), lerp(1080, 420 + i * 80, EZ.o3(u))); ctx.rotate(u * (i - 1) * 0.6); cbShape(cbP.rr(-150, -60, 300, 120, 8), '#e8f4e0', { bb: [-60, 60], shade: 5, lw: 5 }); cbText('US$ ' + ['1.000.000', '5.000.000', '20.000.000'][i], 0, 6, 28, { color: '#2a5a2a', stroke: 0 }); cbLine([[40, 34], [130, 30]], { w: 3, c: '#1b1b20', curve: true }); ctx.restore(); } });
  if (lt > tN) epLabel('NO NOME DELE', 540, 1180, 56, lt, tN, 0.04);
});
// ---------------------------------------------------------------- «Até a mansão dele em Manhattan, de sete andares, acaba ficando com você»
scene('mansao', { z1: 0.85, z2: 1.2, ty: 920, wide: true }, (p, lt) => {
  const tM = cue(p, 'mansão'), tS = cue(p, 'sete'), tF = cue(p, 'ficando');
  const fl = lt > tS ? Math.min(7, 1 + Math.floor((lt - tS) / 0.09)) : 0; setTownhouse(lt, fl || 7);
  if (lt > tS) fx(() => { const k = inK(lt, tS, 0.3); ctx.save(); ctx.translate(160, 520); ctx.scale(k, k); cbShape(cbP.rr(-110, -100, 220, 200, 24), '#ffffff', { bb: [-100, 100], shade: 6, lw: 7 }); cbText(String(fl), 0, 50, 140, { color: '#e0403a' }); cbText('ANDARES', 0, 90, 26, { color: CB.line, stroke: 0 }); ctx.restore(); });
  hum(540, G, 1.02, P2(EP_RICH, { arms: lt > tF ? ['cheer', 'hip'] : ['hold', 'hip'], eyes: lt > tF ? 'happy' : 'open', mouth: lt > tF ? 'grin' : 'smirk', look: 0, jump: hopM(lt, tF, 30), hold: lt > tF ? null : (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 30); cbShape(cbP.rr(-30, -14, 60, 28, 8), '#d8b040', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(-40, 0, 20, 20), '#d8b040', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }));
  if (lt > tF) { cbConfetti('keys', 26); epLabel('AGORA É SUA', 540, 640, 54, lt, tF, -0.04); }
  epLabel('MANHATTAN', 540, 360, 60, lt, tM, 0.03);
});
// ---------------------------------------------------------------- «E ninguém pergunta de onde vem tanto dinheiro»
scene('ninguem', { z1: 0.95, z2: 1.3, ty: 930, wide: true }, (p, lt) => {
  const tN = cue(p, 'ninguém'), tD = cue(p, 'dinheiro');
  lRoom('#3a2430', '#2a1820', { pattern: 'panel' }); for (let k = 0; k < 3; k++) { cbShape(cbP.ell(-100 + k * 640, 140, 120, 50), '#f2d070', { bb: [90, 190], shade: 4 }); cbGlow(-100 + k * 640, 200, 380, '#ffe0a0', 0.4); }
  for (let i = 0; i < 4; i++) hum([120, 330, 760, 960][i], G + 40, 0.86, P2(RICHGUEST(i), { arms: ['hold', 'hip'], eyes: 'happy', mouth: 'grin', look: i < 2 ? 0.5 : -0.5, flip: i > 1, focus: null, hold: (hx, hy) => { cbShape(cbP.poly([[hx - 14, hy - 70], [hx + 14, hy - 70], [hx, hy - 30]]), 'rgba(255,240,200,0.8)', { flat: true, shade: 0, lw: 3 }); cbLine([[hx, hy - 30], [hx, hy]], { w: 3 }); } }));
  hum(540, G, 1.02, P2(EP_RICH, { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', look: 0 }));
  if (lt > tD) { for (let i = 0; i < 14; i++) { const R = RNG('mr' + i), u = mod((lt - tD) * 0.7 + R.r(0, 1), 1); cbBill(R.r(-100, 1180), lerp(-200, 1500, u), 0.6, R.r(-1, 1) + u * 3); } }
  epLabel('NINGUÉM PERGUNTA', 540, 420, 56, lt, tN, -0.04);
  epGrade('#ffb060', 0.15, 0.5);
});
