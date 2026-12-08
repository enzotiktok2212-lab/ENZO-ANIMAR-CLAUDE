// =====================================================================
//  SCENES «Nomes 2» — part B: Ana → João → Antônio → Pedro.
// =====================================================================
Object.assign(BADGE, { ana1: 4, ana2: 4, joao1: 5, joao2: 5, ant1: 6, ant2: 6, ant3: 6, pedro1: 7, pedro2: 7, pedro3: 7 });

// ================================================================ 11 «Já a Ana significa "graça".»
// a registry office (cartório): the clerk stamps Ana's name card; a golden «GRAÇA» glows above it, she curtsies
scene('ana1', { mv: 'orbitR', z1: 0.9, ty: 920, amt: 1.0 }, (p, lt) => {
  const tA = cue(p, 'Ana'), tG = cue(p, 'graça');
  pl(0.35, () => { s5Grad(['#e8f0e0', '#d8e4cc', '#c8d8b8']); for (let i = 0; i < 4; i++) cbShape(cbP.rr(-160 + i * 340, 260, 260, 360, 8), '#f8f4e8', { flat: true, shade: 0, lw: 5 });
    s4Shelf(170, 1020, 320, 3, (x, y) => { for (let i = 0; i < 5; i++) cbShape(cbP.rr(-140 + i * 56, y - 130, 46, 130, 4), ['#c8a46a', '#a8c4e8', '#e8c4a8'][i % 3], { flat: true, shade: 0, lw: 3 }); });
    cbShape(cbP.rr(620, 260, 360, 110, 10), '#2f6f5a', { flat: true, shade: 0, lw: 5 }); cbText('CARTÓRIO', 800, 332, 46, { color: '#ffffff', stroke: 0 }); });
  pl(1, () => {
    s5Ground(1250, '#c8b898', '#a89878', { planks: true });
    const st = lt > tG - 0.1;
    hum(760, G, 0.86, P_(C2.clerk, { focus: null, eyes: 'open', mouth: st ? 'smile' : 'flat', arms: ['hip', st ? [2.2, -0.3] : [1.2, -0.6]], flip: true, hold: (hx, hy) => { cbShape(cbP.rr(hx - 26, hy - 20, 52, 60, 8), '#7a3a1e', { flat: true, shade: 0, lw: 4 }); } }));
    s3Desk(620, 1250, 560, 1);
    ctx.save(); ctx.translate(600, 1010); cbShape(cbP.rr(-150, -60, 300, 120, 8), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('ANA', 0, 20, 60, { color: '#2b2b30', stroke: 0 }); if (st) cbStamp('GRAÇA', 70, 10, 34, clamp((lt - tG + 0.1) / 0.2), '#3f8f5a', -0.2); ctx.restore();
    hum(330, G, 0.9, P_(C2.ana, { focus: 'ana', eyes: st ? 'happy' : 'open', mouth: st ? 'grin' : 'smile', arms: st ? ['hip', 'wave'] : ['hold', 'down'], jump: st ? hop1(lt - tG, 14, 7) : 0 }));
    if (st) { cbGlow(330, 520, 200, '#fff2a0', 0.4); n1Spark(330, 560, lt, 6, 120); }
  });
  pl(1.7, () => { cbShape(cbP.rr(-200, 1560, 1480, 400, 20), '#6a4a2a', { bb: [1560, 1960], shade: 8, lw: 6 }); s3Paper(860, 1620, 1.4, 0.2, ''); });
  if (st2(lt, tG)) fx(() => bigText('GRAÇA', 540, 720, 100, inK(lt, tG, 0.25), { color: '#9be37a', rot: -0.04 }));
  sign('ANA', lt > tG ? '= GRAÇA' : null, lt, tA - 0.1);
});
const st2 = (lt, t) => lt > t;
// ================================================================ 12 «Três milhões de Anas… e nenhuma pagou nada pelo nome. Saiu de graça.»
// a supermarket checkout with a queue of three Anas; each puts her name tag on the belt, the screen shows R$ 0,00;
// on «graça» confetti and a GRÁTIS stamp
scene('ana2', { mv: 'trackR', z1: 0.82, ty: 930, amt: 1.1 }, (p, lt) => {
  const tT = cue(p, 'Três'), tN = cue(p, 'nenhuma'), tG = cue(p, 'graça');
  pl(0.35, () => { s5Grad(['#fff2e0', '#ffe6cc', '#ffd8b0']); for (let i = 0; i < 6; i++) cbShape(cbP.rr(-300 + i * 290, 300, 30, 900, 4), '#ffffff', { flat: true, shade: 0, lw: 3 });
    for (let s = 0; s < 3; s++) s4Shelf(-100 + s * 600, 1000, 380, 3, (x, y) => { for (let i = 0; i < 4; i++) cbShape(cbP.rr(-170 + i * 88, y - 110, 74, 110, 6), ACCENTS[(i + s * 2) % 6], { flat: true, shade: 0, lw: 3 }); }); });
  pl(1, () => {
    s5Ground(1250, '#e8e0d8', '#c8c0b8', { tiles: '#b8b0a8' });
    hum(900, G, 0.84, P_(C2.cashier, { focus: null, eyes: lt > tN ? 'wide' : 'open', mouth: lt > tN ? 'o' : 'smile', arms: ['hold', 'down'], flip: true }));
    // the belt + the till screen
    cbShape(cbP.rr(380, 1080, 460, 170, 8), '#5a5a68', { bb: [1080, 1250], shade: 8, lw: 5 }); cbShape(cbP.rr(380, 1060, 460, 30, 6), '#2b2b30', { flat: true, shade: 0, lw: 4 });
    for (let i = 0; i < 6; i++) cbLine([[400 + mod(i * 80 - lt * 120, 440), 1064], [400 + mod(i * 80 - lt * 120, 440), 1086]], { w: 4, c: '#5a5a68' });
    cbShape(cbP.rr(700, 820, 200, 140, 12), '#2b2b30', { flat: true, shade: 0, lw: 5 }); cbLine([[800, 960], [800, 1060]], { w: 12, c: '#2b2b30' });
    cbText(lt > tN ? 'R$ 0,00' : 'R$ ---', 800, 908, 40, { color: lt > tN ? '#9be37a' : '#ffd23f', stroke: 0 });
    // the three Anas in line, each with an «ANA» card
    [[C2.ana3, 120, 0], [C2.ana2, 300, 1], [C2.ana, 520, 2]].forEach(([c, x, k]) => {
      const on = lt > tT + k * 0.3, pay = lt > tG - 0.05;
      hum(x, G - (2 - k) * 10, 0.8 - (2 - k) * 0.04, P_(c, { focus: k === 2 ? 'ana' : null, eyes: pay ? 'happy' : 'open', mouth: pay ? 'grin' : 'smile', arms: pay ? ['cheer', 'cheer'] : ['down', on ? 'hold' : 'down'], jump: pay ? hop1(lt + k, 16, 7) : 0,
        hold: on && !pay ? (hx, hy) => { cbShape(cbP.rr(hx - 50, hy - 30, 100, 56, 8), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('ANA', hx, hy + 8, 30, { color: '#c4302a', stroke: 0 }); } : null }));
    });
  });
  pl(1.8, () => { cbShape(cbP.rr(-300, 1580, 700, 400, 20), '#c8c0b8', { bb: [1580, 1980], shade: 8, lw: 6 }); for (let i = 0; i < 3; i++) cbShape(cbP.rr(-200 + i * 140, 1500, 110, 90, 10), ACCENTS[i], { flat: true, shade: 0, lw: 4 }); });
  if (lt > tT && lt < tN) { fx(() => { const k = inK(lt, tT, 0.3); ctx.save(); ctx.translate(540, 650); ctx.scale(k, k); cbShape(cbP.rr(-330, -80, 660, 150, 30), '#2b2b30', { flat: true, shade: 0, lw: 7 }); cbText('3.000.000', 0, 28, 84, { color: '#ffd23f', stroke: 0 }); ctx.restore(); }); }
  if (lt > tG - 0.05) { fx(() => cbStamp('GRÁTIS', 540, 700, 100, clamp((lt - tG + 0.05) / 0.25), '#3f8f5a', -0.1)); n1CoinRain(lt, tG, 14, 100, 980, 'ana'); }
  sign('ANA', '= GRAÇA', lt, 0);
});
// ================================================================ 13 «João é "Deus perdoou".»
// a courtroom: João in the dock biting his nails; the judge lifts the gavel… and on «perdoou» bangs it: PERDOADO
scene('joao1', { mv: 'dollyIn', z1: 0.9, ty: 920, amt: 1.1, tin: 'iris' }, (p, lt) => {
  const tJ = cue(p, 'João'), tP = cue(p, 'perdoou');
  pl(0.3, () => { s5Grad(['#5a3a2a', '#7a5038', '#9a6a4a']); for (let i = 0; i < 7; i++) cbShape(cbP.rr(-300 + i * 260, 200, 220, 1100, 4), i % 2 ? '#8a5a3a' : '#7a4e32', { flat: true, shade: 0, lw: 3 });
    cbShape(cbP.ell(540, 340, 110, 110), '#e8c14a', { bb: [230, 450], shade: 8, lw: 6 }); cbText('⚖', 540, 380, 110, { color: '#7a4a2a', stroke: 0 }); });
  pl(1, () => {
    s5Ground(1250, '#8a5a3a', '#6a4028', { planks: true });
    // the bench
    cbShape(cbP.rr(520, 780, 520, 470, 10), '#5a3018', { bb: [780, 1250], shade: 10, lw: 6 });
    const up = lt < tP, bang = clamp((lt - tP) / 0.12);
    hum(780, 1000, 0.8, P_(C2.judge, { focus: 'jdg', eyes: up ? 'open' : 'closed', mouth: up ? 'flat' : 'smile', brows: up ? -0.5 : 0.2, arms: ['hold', up ? 'up' : [1.6, -0.6]], flip: true, noShadow: true,
      hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(up ? -0.6 : 0.6); cbLine([[0, 0], [0, -110]], { w: 12, c: '#7a4a2a' }); cbShape(cbP.rr(-50, -150, 100, 50, 10), '#5a3018', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } }));
    cbShape(cbP.rr(500, 1000, 560, 60, 8), '#7a4a2a', { flat: true, shade: 0, lw: 5 });
    if (!up && bang < 1) s3RingWaves(700, 1010, lt, tP, 2, '#ffd23f');
    // the dock
    cbShape(cbP.rr(110, 1080, 380, 170, 8), '#7a4a2a', { bb: [1080, 1250], shade: 8, lw: 5 });
    hum(300, 1160, 0.86, P_(C2.joao, { focus: 'joa', eyes: up ? 'wide' : 'happy', mouth: up ? 'wavy' : 'grin', arms: up ? [[2.4, -2.6], 'hold'] : ['cheer', 'cheer'], jump: up ? Math.sin(lt * 30) * 2 : hop1(lt - tP, 18, 8), noShadow: true }));
  });
  pl(1.7, () => { for (let i = 0; i < 2; i++) cbShape(cbP.rr(-200 + i * 1000, 1600, 480, 400, 16), '#5a3018', { bb: [1600, 2000], shade: 8, lw: 6 }); });
  if (lt > tP) fx(() => cbStamp('PERDOADO', 540, 720, 90, clamp((lt - tP) / 0.25), '#3f8f5a', -0.1));
  flashOver(lt, tP, 0.15, 0.4);
  sign('JOÃO', lt > tP ? '= DEUS PERDOOU' : null, lt, tJ - 0.1);
});
// ================================================================ 14 «Perdoou o quê… a family nunca contou.»
// Sunday lunch at the family table: João asks «o quê?»; grandma whistles, the uncle hides behind the newspaper, the aunt
// stuffs her mouth; behind them a closet door creaks open and shut on a giant «?»
scene('joao2', { mv: 'orbitL', z1: 1.05, ty: 960, amt: 1.0 }, (p, lt) => {
  const tQ = cue(p, 'quê'), tF = cue(p, 'família'), tN = cue(p, 'nunca');
  pl(0.35, () => { s5Grad(['#ffe8c8', '#ffd8b0', '#f2c090']); cbShape(cbP.rr(-300, 260, 1700, 120, 0), '#e8b080', { flat: true, shade: 0, lw: 0, line: false });
    cbShape(cbP.rr(760, 380, 260, 760, 8), '#8a5a3a', { bb: [380, 1140], shade: 10, lw: 6 }); const op = lt > tN ? Math.max(0, Math.sin((lt - tN) * 6)) * 0.6 : 0;
    if (op > 0.05) { cbShape(cbP.rr(780, 400, 220, 720, 4), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbText('?', 890, 840, 240, { color: '#ffd23f', stroke: 14 }); }
    ctx.save(); ctx.translate(760, 380); ctx.scale(1 - op, 1); cbShape(cbP.rr(0, 0, 260, 760, 8), '#a86a40', { bb: [0, 760], shade: 8, lw: 6 }); cbShape(cbP.ell(220, 380, 14, 14), '#e8c14a', { flat: true, shade: 0, lw: 3 }); ctx.restore();
    cbShape(cbP.rr(60, 420, 300, 240, 10), '#fffaf0', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(80, 440, 260, 200, 6), '#7ec8f2', { flat: true, shade: 0, lw: 3 }); });
  pl(1, () => {
    s5Ground(1250, '#c89060', '#a87048', { planks: true });
    const q = lt > tQ - 0.2, f = lt > tF - 0.1;
    hum(170, G, 0.82, P_(C2.joao, { focus: 'joa', eyes: 'open', mouth: q ? 'o' : 'flat', brows: 0.4, arms: q ? ['shrug', 'shrug'] : ['down', 'down'] }));
    hum(400, G, 0.8, P_(C2.granny, { focus: null, eyes: f ? 'closed' : 'open', mouth: f ? 'o' : 'smile', look: f ? -1 : 0, arms: ['hold', 'hold'] }));
    if (f) for (let i = 0; i < 2; i++) { const u = mod(lt * 1.2 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('♪', 470 + u * 60, 640 - u * 80, 50, { color: '#2b2b30', stroke: 0 }); ctx.restore(); }
    hum(620, G, 0.82, P_(C2.uncle, { focus: null, eyes: 'open', mouth: 'flat', arms: ['hold', 'hold'], hold: f ? (hx, hy) => { cbShape(cbP.rr(hx - 130, hy - 260, 220, 280, 6), '#f2f2f2', { flat: true, shade: 0, lw: 5 }); for (let k = 0; k < 6; k++) cbLine([[hx - 110, hy - 220 + k * 40], [hx + 70, hy - 220 + k * 40]], { w: 4, c: '#8a8a98' }); cbText('JORNAL', hx - 20, hy - 228, 28, { color: '#2b2b30', stroke: 0 }); } : null }));
    hum(880, G, 0.8, P_(C2.aunt, { focus: null, eyes: f ? 'closed' : 'open', mouth: f ? 'wavy' : 'smile', red: f ? 0.2 : 0, arms: ['down', f ? [2.4, -2.2] : 'down'], flip: true }));
    // the table in front with the lunch
    cbShape(cbP.rr(-60, 1150, 1200, 150, 10), '#ffffff', { bb: [1150, 1300], shade: 6, lw: 6 }); for (let i = 0; i < 4; i++) cbShape(cbP.ell(120 + i * 260, 1140, 70, 24), '#e8e0d0', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.ell(540, 1120, 120, 50), '#c86a3a', { bb: [1070, 1170], shade: 6, lw: 5 });
  });
  pl(1.8, () => { cbShape(cbP.rr(-200, 1640, 1480, 300, 20), '#8a5a3a', { bb: [1640, 1940], shade: 8, lw: 6 }); cbShape(cbP.ell(860, 1620, 90, 50), '#3a8a3a', { flat: true, shade: 0, lw: 5 }); });
  if (lt > tQ - 0.2 && lt < tN) fx(() => bigText('PERDOOU O QUÊ?', 540, 700, 66, inK(lt, tQ - 0.2, 0.22), { color: '#ffffff', rot: -0.03 }));
  if (lt > tN) fx(() => s4Tag('SEGREDO DE FAMÍLIA', 540, 700, inK(lt, tN, 0.3), '#ff9fb5'));
});
// ================================================================ 15 «Com o Antônio é ainda pior: ninguém sabe o que ele significa.»
// a dictionary library-shop at night: Antônio flips a giant dictionary — the page under «ANTÔNIO» is blank; question marks
scene('ant1', { mv: 'craneDown', z1: 0.9, ty: 920, amt: 0.9 }, (p, lt) => {
  const tA = cue(p, 'Antônio'), tN = cue(p, 'ninguém');
  pl(0.3, () => { s5Grad(['#24304a', '#34446a', '#4a5a8a']); for (let c = 0; c < 6; c++) { const x = -250 + c * 290; cbShape(cbP.rr(x, -300, 270, 1550, 6), '#3a2a24', { bb: [-300, 1250], shade: 10, lw: 5 });
    for (let r = 0; r < 8; r++) { const y = -120 + r * 175; cbShape(cbP.rr(x + 10, y, 250, 16, 4), '#5a3a2a', { flat: true, shade: 0, lw: 3 }); const R = RNG('ab' + c + r); let bx = x + 16; while (bx < x + 240) { s4Book(bx, y, R.r(90, 150), ['#c4302a', '#2f4f8f', '#3f8f5a', '#e0a42a', '#7a3a8a'][Math.floor(R.r(0, 5))]); bx += R.r(20, 36); } } } s3Lantern(540, 260, 0.9, lt); });
  pl(1, () => {
    s5Ground(1250, '#4a3a34', '#2a2024', { planks: true });
    cbShape(cbP.poly([[380, 1250], [440, 1050], [720, 1050], [780, 1250]]), '#5a3018', { bb: [1050, 1250], shade: 8, lw: 5 });
    ctx.save(); ctx.translate(580, 1040); const fl = clamp((lt - tA) / 0.6);
    cbShape(cbP.rr(-260, -330, 520, 330, 10), '#fbf3dc', { bb: [-330, 0], shade: 6, lw: 5 }); cbLine([[0, -330], [0, 0]], { w: 4, c: '#c8b890' });
    cbText('ANTÔNIO', -130, -270, 40, { color: '#2b2b30', stroke: 0 }); for (let k = 0; k < 4; k++) cbLine([[60, -260 + k * 50], [220, -260 + k * 50]], { w: 5, c: '#c8b890' });
    if (lt > tN) cbText('???', -130, -160, 80, { color: '#c4302a', stroke: 0 }); else for (let k = 0; k < 3; k++) cbLine([[-220, -200 + k * 50], [-40, -200 + k * 50]], { w: 5, c: fl > 0.5 ? '#fbf3dc' : '#c8b890' });
    if (fl < 1) { ctx.save(); ctx.scale(1 - 2 * fl, 1); cbShape(cbP.rr(0, -330, 250, 330, 8), '#fff8e8', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
    focusAt(0, -180, 120, 'book'); ctx.restore();
    hum(250, G, 0.9, P_(C2.antonio, { focus: 'ant', eyes: lt > tN ? 'wide' : 'open', mouth: lt > tN ? 'o' : 'flat', arms: lt > tN ? ['shrug', 'shrug'] : ['hold', 'point'] }));
    if (lt > tN) for (let i = 0; i < 4; i++) { const u = mod(lt * 0.8 + i / 4, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('?', 160 + i * 220, 760 - u * 200, 70 + i * 6, { color: '#ffd23f', stroke: 10 }); ctx.restore(); }
  });
  pl(1.7, () => { s3Candle(980, 1900, 2.0, lt, 1); cbShape(cbP.rr(-260, 1600, 600, 500, 20), '#3a2414', { flat: true, shade: 0, lw: 6 }); });
  if (lt > tN) fx(() => bigText('NINGUÉM SABE', 540, 700, 72, inK(lt, tN, 0.22), { color: '#ffffff', rot: 0.03 }));
  sign('ANTÔNIO', lt > tN ? '= ???' : null, lt, tA - 0.1);
});
// ================================================================ 16 «Nem os romanos sabiam.»
// the Roman forum: three senators lean over a scroll, argue, then all shrug together on «sabiam»
scene('ant2', { mv: 'trackL', z1: 0.85, ty: 920, amt: 1.1 }, (p, lt) => {
  const tR = cue(p, 'romanos'), tS = cue(p, 'sabiam');
  pl(0.12, () => { n1Sky('#7ec8f2', '#c8ecff', '#fff2d8'); s5Sun(860, 300, 70, lt, '#fff2b0'); });
  pl(0.4, () => { s3Colosseum(900, 1080, 0.7); for (let i = 0; i < 6; i++) { const x = -200 + i * 200; cbShape(cbP.rr(x, 620, 60, 460, 4), '#f2ead8', { bb: [620, 1080], shade: 6, lw: 4 }); } cbShape(cbP.rr(-260, 560, 1260, 70, 4), '#e8dcc0', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[-260, 560], [370, 420], [1000, 560]]), '#e8dcc0', { flat: true, shade: 0, lw: 5 }); });
  pl(1, () => {
    s5Ground(1250, '#e8dcc0', '#c8b898', { stones: '#d8ccb0' });
    const sh = lt > tS - 0.05;
    [[230, 0], [540, 1], [850, 2]].forEach(([x, i], k) => hum(x, G, 0.86, P_(C2.roman(i), { focus: k === 1 ? 'r1' : null, eyes: sh ? 'closed' : 'open', mouth: sh ? 'flat' : tk(lt + k), brows: sh ? 0.4 : -0.3, flip: k === 2, arms: sh ? ['shrug', 'shrug'] : (k === 1 ? ['hold', 'hold'] : ['point', 'down']),
      hold: !sh && k === 1 ? (hx, hy) => s5Scroll(hx, hy - 60, 220, 120, 1, 'ANTONIUS = ?') : null })));
  });
  pl(1.8, () => { cbShape(cbP.rr(1060, 200, 180, 1900, 6), '#f2ead8', { bb: [200, 2100], shade: 10, lw: 6 }); cbShape(cbP.rr(-220, 1700, 500, 300, 10), '#d8ccb0', { flat: true, shade: 0, lw: 6 }); });
  if (lt > tR - 0.1) fx(() => s4Tag('ROMA', 540, 700, inK(lt, tR - 0.1, 0.3), '#ff9f43'));
  if (lt > tS) fx(() => bigText('NINGUÉM SABIA!', 540, 820, 78, inK(lt, tS, 0.22), { color: '#ffffff' }));
});
// ================================================================ 17 «Por isso o Marco Antônio espalhou que a família dele descendia de Hércules.»
// a sculptor's courtyard: Marco Antônio poses next to a marble Hércules, copies the flex, and hangs a banner with a
// family tree «ANTÔNIO ← HÉRCULES»; townsfolk roll their eyes
scene('ant3', { mv: 'orbitR', z1: 0.85, ty: 920, amt: 1.1 }, (p, lt) => {
  const tE = cue(p, 'espalhou'), tH = cue(p, 'Hércules');
  pl(0.15, () => { n1Sky('#ffb070', '#ffd6a0', '#fff0d0'); });
  pl(0.45, () => { cbShape(cbP.rr(-300, 640, 1700, 460, 4), '#e8d8b8', { bb: [640, 1100], shade: 8, lw: 5 }); for (let i = 0; i < 5; i++) cbShape(cbP.rr(-200 + i * 300, 700, 160, 300, [80, 80, 0, 0]), '#c8b088', { flat: true, shade: 0, lw: 4 });
    for (let i = 0; i < 3; i++) svCrowdDot(80 + i * 160, 1100, 0.6, i + 4); });
  pl(1, () => {
    s5Ground(1250, '#d8c8a8', '#b8a888', { stones: '#e8d8b8' });
    // the plinth + marble Hércules flexing, a stone lion pelt
    cbShape(cbP.rr(160, 1140, 300, 110, 6), '#e8e4dc', { bb: [1140, 1250], shade: 8, lw: 5 });
    hum(310, 1140, 0.9, P_(C2.hercules, { focus: null, eyes: 'closed', mouth: 'flat', arms: ['up', 'up'], noShadow: true }));
    // Marco Antônio copies the pose
    const pose = lt > tE;
    hum(720, G, 0.9, P_(C2.marcoAnt, { focus: 'mka', eyes: 'happy', mouth: 'grin', brows: -0.3, arms: pose ? ['up', 'up'] : ['hip', 'point'], flip: true, jump: pose ? hop1(lt, 6, 3) : 0 }));
    // the family-tree banner unrolls on «Hércules»
    const un = clamp((lt - tH + 0.2) / 0.5); if (un > 0) { ctx.save(); ctx.translate(540, 300); cbShape(cbP.rr(-230, 0, 460, 300 * un, 8), '#f2ead8', { flat: true, shade: 0, lw: 5 });
      if (un > 0.8) { cbText('HÉRCULES', 0, 70, 40, { color: '#7a3a1e', stroke: 0 }); cbLine([[0, 90], [0, 170]], { w: 6, c: '#7a3a1e' }); cbText('… ANTÔNIO', 0, 230, 40, { color: '#c4302a', stroke: 0 }); } ctx.restore(); }
  });
  pl(1.8, () => { cbShape(cbP.rr(-260, 1500, 420, 500, 10), '#e8e4dc', { bb: [1500, 2000], shade: 8, lw: 6 }); cbShape(cbP.ell(1000, 1700, 200, 120), '#4f8f3a', { flat: true, shade: 0, lw: 6 }); });
  if (lt > tH) fx(() => s4Tag('PARENTE DO HÉRCULES?', 540, 760, inK(lt, tH, 0.3), '#ffd23f'));
  sign('ANTÔNIO', '= ???', lt, 0);
});
// ================================================================ 18 «E nem o Pedro escapa. Ele se chamava Simão, até Jesus dizer: "tu és pedra".»
// the Sea of Galilee at dawn: the fisherman Simão hauls his net into the boat, a warm light from the shore, his
// name plank on the boat «SIMÃO» flips to «PEDRO» on «pedra» and a rock thuds onto the deck
scene('pedro1', { mv: 'trackR', z1: 0.85, ty: 930, amt: 1.0 }, (p, lt) => {
  const tP = cue(p, 'Pedro'), tS = cue(p, 'Simão'), tJ = cue(p, 'Jesus'), tR = cue(p, 'pedra');
  pl(0.1, () => { n1Sky('#ffb88a', '#ffd8b0', '#fff2e0'); s5Sun(220, 820, 110, lt, '#fff2c0'); });
  pl(0.35, () => { cbShape(cbP.smooth([[-400, 900], [-100, 740], [200, 820], [600, 700], [1000, 800], [1500, 760], [1500, 900]]), '#8a7a6a', { flat: true, shade: 0, lw: 5 }); n2Water(880, lt, '#5aa0c8', '#2a6a9a'); });
  pl(1, () => {
    if (lt > tJ - 0.2) { cbRays(-100, 300, 900, 1400, -0.5, 0.25 * clamp((lt - tJ + 0.2) / 0.4)); cbGlow(0, 700, 400, '#fff2b0', 0.4 * clamp((lt - tJ + 0.2) / 0.4)); }
    // the boat
    ctx.save(); ctx.translate(560, 1230 + Math.sin(lt * 2) * 8); ctx.rotate(Math.sin(lt * 1.5) * 0.02);
    cbShape(cbP.smooth([[-380, -120], [-300, 40], [300, 40], [400, -140], [-380, -140]]), '#8a5a30', { bb: [-140, 40], shade: 10, lw: 6 });
    const fl = clamp((lt - tR) / 0.3); ctx.save(); ctx.translate(0, -60); ctx.scale(1, Math.abs(1 - 2 * fl) || 0.05);
    cbShape(cbP.rr(-150, -40, 300, 80, 8), '#f2ead8', { flat: true, shade: 0, lw: 4 }); cbText(fl < 0.5 ? 'SIMÃO' : 'PEDRO', 0, 24, 54, { color: fl < 0.5 ? '#2f4f8f' : '#c4302a', stroke: 0 }); ctx.restore();
    ctx.restore();
    const haul = Math.sin(lt * 3) * 0.3;
    hum(500, 1110, 0.86, P_(C2.simao, { focus: 'sim', eyes: lt > tR ? 'wide' : 'open', mouth: lt > tR ? 'o' : (lt > tJ ? 'o' : 'flat'), arms: lt > tJ ? ['hold', 'hold'] : [[1.2 + haul, -0.5], [1.2 - haul, -0.5]], look: lt > tJ ? -1 : 0, noShadow: true }));
    // the net hanging over the side
    ctx.save(); ctx.globalAlpha = 0.8; for (let k = 0; k < 6; k++) cbLine([[640 + k * 30, 1100], [700 + k * 34, 1260]], { w: 3, c: '#e8dcc0' }); for (let k = 0; k < 4; k++) cbLine([[640, 1120 + k * 40], [880, 1130 + k * 40]], { w: 3, c: '#e8dcc0' }); ctx.restore();
    if (lt > tR) { const d = EZ.o3(clamp((lt - tR) / 0.3)); s3Boulder(350, lerp(700, 1110, d), 70); if (d >= 1) s3RingWaves(350, 1110, lt, tR + 0.3, 2, '#ffffff'); }
  });
  pl(1.8, () => { for (const x of [-60, 1140]) { cbShape(cbP.smooth([[x - 140, 2000], [x - 60, 1500], [x + 60, 1480], [x + 140, 2000]]), '#6a5a4a', { bb: [1480, 2000], shade: 8, lw: 6 }); } for (let i = 0; i < 4; i++) s5FrontLeaves(i % 2 ? 1 : -1, 1500 + i * 60, 0.7, '#5a8a3a'); });
  if (lt > tJ && lt < tR) fx(() => cbBubble('TU ÉS PEDRA', 300, 520, 160, 700, { size: 52, t: TT - lt + tJ }));
  if (lt > tR) fx(() => cbStamp('PEDRA', 540, 760, 96, clamp((lt - tR) / 0.25), '#6a6a74', -0.1));
  sign('PEDRO', lt > tR ? '= PEDRA' : null, lt, tP - 0.1);
});
// ================================================================ 19 «Só que, na hora do aperto, a pedra negou ele três vezes.»
// a palace courtyard at night by a brazier: a maid points «you're one of them!», Pedro waves his hands NO, NO, NO —
// a counter 1-2-3, and the rooster on the wall crows
scene('pedro2', { mv: 'orbitL', z1: 0.85, ty: 920, amt: 1.0, tin: 'dissolve' }, (p, lt) => {
  const tA = cue(p, 'aperto'), tN = cue(p, 'negou'), tT = cue(p, 'três'), tV = cue(p, 'vezes');
  pl(0.15, () => { n1Sky('#141a3a', '#24284a', '#3a3456'); s5Stars(50, 0.8); s5Moon(860, 300, 60); });
  pl(0.5, () => { s5Blocks(-300, 560, 1700, 640, '#6a5a6a'); s5Merlons(-300, 1400, 560, '#6a5a6a'); s5Torch(80, 900, lt, 1, 1); });
  pl(1, () => {
    s5Ground(1250, '#6a6070', '#4a4050', { stones: '#7a7080' });
    s5Brazier(540, 1250, lt, 0.9);
    n2Rooster(920, 1250, 0.9, lt, tV + 0.1);
    const ns = [tN, tT, tV].filter((t) => lt > t - 0.05).length;
    hum(340, G, 0.84, P_(C2.maid, { focus: null, eyes: 'open', mouth: lt > tA ? tk(lt) : 'flat', brows: -0.5, arms: ['hip', lt > tA ? 'point' : 'down'] }));
    hum(740, G, 0.9, P_(C2.simao, { focus: 'sim', eyes: ns ? 'wide' : 'open', mouth: ns ? 'shout' : 'flat', arms: ns ? ['wave', 'wave'] : ['down', 'down'], flip: true, lean: ns ? -0.08 * Math.sin(lt * 14) : 0 }));
    if (ns) fx(() => { for (let i = 0; i < ns; i++) bigText('NÃO!', 760, 560 - i * 110, 56, inK(lt, [tN, tT, tV][i] - 0.05, 0.2), { color: '#ffffff', rot: (i - 1) * 0.08 }); });
  });
  pl(1.8, () => { cbShape(cbP.rr(-280, -200, 240, 2400, 8), '#4a3a4a', { bb: [-200, 2200], shade: 10, lw: 6 }); });
  if (lt > tT) fx(() => s3Count(Math.min(3, 1 + Math.floor((lt - tT) / 0.4)), 540, 1520, inK(lt, tT, 0.3)));
});
// ================================================================ 20 «Pedra… mas amolece rápido.»
// a pastry-shop window: a grey stone on a cake stand… a poke on «amolece» and it turns into a wobbling pink jelly
scene('pedro3', { mv: 'dollyIn', z1: 0.95, ty: 940, amt: 1.2 }, (p, lt) => {
  const tA = cue(p, 'amolece');
  pl(0.35, () => { s5Grad(['#ffe2ee', '#ffd0e0', '#ffc0d4']); for (let i = 0; i < 3; i++) s4Shelf(-100 + i * 600, 900, 340, 2, (x, y) => { for (let k = 0; k < 3; k++) cbShape(cbP.ell(-100 + k * 100, y - 40, 40, 36), ['#ff9fb5', '#ffd23f', '#9be37a'][k], { bb: [y - 76, y - 4], shade: 5, lw: 4 }); }); });
  pl(1, () => {
    s5Ground(1250, '#f2d8e0', '#d8b8c4', { tiles: '#c8a8b4' });
    cbShape(cbP.rr(140, 1100, 800, 150, 10), '#ffffff', { bb: [1100, 1250], shade: 6, lw: 6 });
    cbShape(cbP.rr(420, 1040, 240, 26, 8), '#e8e0e8', { flat: true, shade: 0, lw: 4 }); cbLine([[540, 1066], [540, 1100]], { w: 14, c: '#e8e0e8' });
    const k = clamp((lt - tA) / 0.5); n2Stone(540, 1040, 0.85, k, lt); focusAt(540, 900, 140, 'stone');
    hum(860, G, 0.84, P_(C2.simao, { focus: null, eyes: k > 0 ? 'wide' : 'open', mouth: k > 0 ? 'o' : 'flat', arms: ['hip', lt > tA - 0.3 ? [1.4, -0.2] : 'down'], flip: true }));
  });
  pl(1.7, () => { for (let i = 0; i < 6; i++) cbShape(cbP.ell(-60 + i * 240, 1900, 110, 80), ['#ff9fb5', '#ffd23f', '#ffffff'][i % 3], { bb: [1820, 1980], shade: 6, lw: 6 }); });
  if (lt < tA) fx(() => s4Tag('PEDRA…', 540, 700, inK(lt, 0, 0.3), '#c8c8d0'));
  else fx(() => bigText('AMOLECE!', 540, 720, 92, inK(lt, tA, 0.22), { color: '#ff5f7f', rot: Math.sin(lt * 18) * 0.05 }));
  sign('PEDRO', '= PEDRA', lt, 0);
});
