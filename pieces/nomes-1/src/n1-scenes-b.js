// =====================================================================
//  SCENES «Nomes 1» — part B: the family that never told → the call to tag a friend → São Francisco →
//  Carlos → Paulo (small) → Saulo on the road.
// =====================================================================
Object.assign(BADGE, { fran1: 4, fran2: 4, fran3: 4, carlos1: 5, carlos2: 5, paulo1: 6, paulo2: 6 });
// ================================================================ 11 «Perdoou o quê… a família nunca contou.»
// a family lunch: the camera travels along the table; on «família» everyone looks away and whistles, grandma «shh!»
scene('joao2', { mv: 'trackR', z1: 0.82, ty: 900, amt: 1.2 }, (p, lt) => {
  const tQ = cue(p, 'quê'), tF = cue(p, 'família'), tN = cue(p, 'nunca');
  pl(0.45, () => { s5Grad(['#f6e0c0', '#f2d2a8', '#e8c090']); cbShape(cbP.rr(-400, 300, 1900, 60, 0), '#c8945a', { flat: true, shade: 0, lw: 4 });
    for (let i = 0; i < 4; i++) { const x = -250 + i * 430; cbShape(cbP.rr(x, 420, 200, 260, 8), '#fffaf0', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(x + 14, 434, 172, 232, 4), ['#a8d8ff', '#ffe08a', '#b8e8a0', '#ffc8d8'][i], { flat: true, shade: 0, lw: 3 }); cbHead(x + 100, 540, 50, { skin: [SK.tan, SK.light, SK.brown, SK.tan][i], hair: { style: ['bun', 'short', 'curly', 'messy'][i], color: HR.black }, eyes: 'happy', mouth: 'smile', key: 'ph' + i }); } });
  pl(1, () => {
    s5Ground(1240, '#b8804e', '#94603a', { planks: true });
    const away = lt > tF - 0.1;
    [[150, C1.uncle, 0], [390, C1.grandma, 1], [690, C1.aunt, 2], [930, C1.joao, 3]].forEach(([x, c, k]) => {
      const shh = k === 1 && lt > tN - 0.1;
      hum(x, 1300, 0.78, P_(c, { focus: 'fam' + k, look: away ? (k % 2 ? -1 : 1) : 0, eyes: away ? (shh ? 'open' : 'closed') : 'open', mouth: away ? (shh ? 'flat' : 'o') : 'smile', brows: away ? 0.3 : 0, noShadow: true,
        arms: shh ? ['down', [2.3, -2.55]] : (away ? ['hold', 'down'] : ['hold', 'hold']), flip: k >= 2, lean: away ? (k % 2 ? 0.05 : -0.05) : 0 })); });
    // the table in front of them, a lunch on it
    cbShape(cbP.rr(-60, 1080, 1200, 70, 14), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-40, 1150, 1160, 200, 0), '#8a5a30', { bb: [1150, 1350], shade: 8, lw: 5 });
    for (const [x, f] of [[160, 'rice'], [400, 'beans'], [680, 'meat'], [920, 'rice']]) { cbShape(cbP.ell(x, 1080, 90, 26), '#f6f6f6', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(x, 1068, 60, 18), f === 'rice' ? '#fffaf0' : f === 'beans' ? '#5a3a26' : '#b8542a', { flat: true, shade: 0, lw: 3 }); }
    cbShape(cbP.rr(520, 960, 60, 120, 14), '#2f8f4a', { bb: [960, 1080], shade: 5, lw: 4 });
    if (away) for (let k = 0; k < 3; k++) { const x = [150, 690, 930][k]; ctx.save(); ctx.globalAlpha = 0.9; cbText('♪', x + 70 + Math.sin(lt * 6 + k) * 10, 700 - mod(lt * 0.8 + k * 0.3, 1) * 120, 56, { color: '#2b2b30', stroke: 6 }); ctx.restore(); }
  });
  pl(1.7, () => { cbShape(cbP.rr(-300, 1560, 520, 500, 20), '#6a3a1e', { bb: [1560, 2060], shade: 10, lw: 6 }); cbShape(cbP.ell(80, 1560, 120, 30), '#f6f6f6', { flat: true, shade: 0, lw: 5 }); });
  if (lt > tQ - 0.1 && lt < tF) fx(() => bigText('O QUÊ?', 540, 700, 80, inK(lt, tQ - 0.1, 0.2), { color: '#ffe14a' }));
  if (lt > tN) fx(() => s4Tag('SEGREDO DE FAMÍLIA', 540, 730, inK(lt, tN, 0.3), '#ff9fb5'));
});
// ================================================================ 12 «Então, se você tem um amigo com qualquer nome desse vídeo… marca ele aqui.»
// a teen on a beanbag scrolls this very video; the camera pushes into her phone: the comments fill with tags
scene('cta1', { mv: 'pushThru', z1: 0.92, ty: 900, amt: 0.7, tin: 'iris' }, (p, lt) => {
  const tA = cue(p, 'amigo'), tM = cue(p, 'marca');
  pl(0.4, () => { s5Grad(['#3a3a6a', '#5a4a8a', '#7a5aa0']); for (let i = 0; i < 18; i++) { const R = RNG('lt' + i); cbGlow(R.r(-200, 1280), R.r(260, 360), 40, ACCENTS[i % 6], 0.7); cbShape(cbP.ell(R.r(-200, 1280), R.r(270, 350), 10, 14), ACCENTS[i % 6], { flat: true, shade: 0, lw: 2 }); }
    cbShape(cbP.rr(700, 500, 420, 300, 14), '#1f1f3a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(720, 520, 380, 260, 6), '#5bc0ff', { flat: true, shade: 0, lw: 3 }); cbText('NOMES', 910, 670, 56, { color: '#ffffff', stroke: 6 });
    cbShape(cbP.rr(-200, 560, 380, 640, 10), '#ff9fb5', { flat: true, shade: 0, lw: 5 }); });
  pl(1, () => {
    s5Ground(1250, '#5a4a7a', '#3a2e5a', {}); cbShape(cbP.ell(540, 1330, 500, 70), '#ff7fa8', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.smooth([[260, 1290], [230, 1120], [330, 1010], [540, 990], [750, 1010], [850, 1120], [820, 1290]]), '#ffd23f', { bb: [990, 1290], shade: 12, lw: 6 });
    const tag = lt > tM - 0.1;
    hum(540, 1310, 0.84, P_(C1.teen(1), { focus: 'grl', eyes: tag ? 'happy' : 'open', mouth: tag ? 'grin' : 'flat', look: 0.2, noShadow: true, arms: ['hold', 'hold'], hold: (hx, hy) => n1Phone(hx - 30, hy - 60, 0.45, { rot: -0.1, screen: '#ffffff' }) }));
  });
  // the phone screen card: the comments with the tags appear, one per name
  const k = inK(lt, tA - 0.3, 0.35);
  if (k > 0) fx(() => { ctx.save(); ctx.translate(540, 700); ctx.scale(k, k); ctx.rotate(-0.03);
    cbShape(cbP.rr(-300, -260, 600, 520, 40), '#2b2b30', { flat: true, shade: 0, lw: 8 }); cbShape(cbP.rr(-276, -236, 552, 472, 24), '#ffffff', { flat: true, shade: 0, lw: 2 });
    cbText('COMENTÁRIOS', 0, -180, 34, { color: '#7a7a8a', stroke: 0 });
    ['@zé_da_silva', '@joao.pedro', '@maria_amarga', '@tiago_rasteira'].forEach((s, i) => { const kk = clamp((lt - tM + 0.2 - i * 0.22) / 0.2); if (kk <= 0) return; ctx.save(); ctx.globalAlpha = kk; ctx.translate(0, -100 + i * 90 + (1 - kk) * 30);
      cbShape(cbP.ell(-210, 0, 30, 30), ACCENTS[i], { flat: true, shade: 0, lw: 3 }); cbText(s, 40, 12, 40, { color: '#2f6fd8', stroke: 0 }); ctx.restore(); });
    ctx.restore(); });
  if (lt > tM) fx(() => { const u = mod(lt * 1.4, 1); n1Heart(840, 1100 - u * 400, 1.0 - u * 0.3); });
});
// ================================================================ 13 «Ele precisa saber o que os pais dele fizeram.»
// Zé at home gets the notification, reads it and drops his jaw; behind him his parents freeze, grinning guiltily
scene('cta2', { mv: 'orbitL', z1: 0.86, ty: 900, amt: 1.0 }, (p, lt) => {
  const tS = cue(p, 'saber'), tP = cue(p, 'pais'), tF = cue(p, 'fizeram');
  pl(0.45, () => { s5Grad(['#d8f0e8', '#c0e4d8', '#a8d4c4']); for (let i = 0; i < 6; i++) cbShape(cbP.rr(-300 + i * 300, 300, 260, 50, 6), '#f6fbf8', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(-300, 700, 700, 500, 10), '#ffffff', { bb: [700, 1200], shade: 6, lw: 5 }); for (let i = 0; i < 3; i++) cbShape(cbP.rr(-260 + i * 210, 740, 180, 180, 8), '#e8eef2', { flat: true, shade: 0, lw: 3 });
    cbShape(cbP.rr(760, 540, 360, 300, 10), '#fffaf0', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(780, 560, 320, 260, 4), '#8ed0ff', { flat: true, shade: 0, lw: 3 }); });
  pl(0.85, () => { const guilty = lt > tP - 0.1;
    hum(250, 1250, 0.62, P_(C1.uncle, { focus: null, eyes: guilty ? 'wide' : 'happy', mouth: guilty ? 'grin' : 'smile', arms: guilty ? ['shrug', 'shrug'] : ['hold', 'down'] }));
    hum(860, 1250, 0.62, P_(C1.mom, { focus: null, eyes: guilty ? 'wide' : 'happy', mouth: guilty ? 'grin' : 'smile', arms: guilty ? ['down', [2.3, -2.4]] : ['hold', 'hold'], flip: true }));
    if (guilty) fx(() => { bigText('OPS…', 540, 600, 60, inK(lt, tP, 0.2), { color: '#ffffff', rot: 0.05 }); }); });
  pl(1, () => {
    s5Ground(1300, '#e8e0d4', '#c8beb0', { tiles: '#b8ae9e' });
    const shock = lt > tF - 0.1;
    hum(540, G + 60, 0.98, P_(C1.ze, { focus: 'ze', eyes: shock ? 'wide' : 'open', mouth: shock ? 'shout' : (lt > tS ? 'o' : 'flat'), arms: ['hold', shock ? 'up' : 'hold'], jump: shock ? -14 * Math.abs(Math.sin(lt * 14)) : 0,
      hold: (hx, hy) => n1Phone(hx, hy - 40, 0.5, { rot: 0.1, screen: '#ffffff', draw: () => { cbShape(cbP.rr(-56, -110, 112, 60, 10), '#ffd23f', { flat: true, shade: 0, lw: 2 }); cbText('@zé', 0, -70, 26, { color: '#2b2b30', stroke: 0 }); } }) }));
  });
  pl(1.6, () => { cbShape(cbP.rr(-200, 1660, 1480, 300, 30), '#3a6a5a', { bb: [1660, 1960], shade: 8, lw: 6 }); });
  if (lt > tS - 0.1) fx(() => s4Tag('NOTIFICAÇÃO: @ZÉ', 540, 730, inK(lt, tS - 0.1, 0.3), '#ffd23f'));
});
// ================================================================ 14 «Porque nem São Francisco era Francisco: era João.»
// a sunny Italian piazza (Assisi): the camera comes down the bell tower to the friar's statue with birds;
// on «era João» his plaque flips from FRANCISCO to JOÃO
scene('fran1', { mv: 'craneDown', z1: 0.86, ty: 900, amt: 1.1 }, (p, lt) => {
  const tF = cue(p, 'Francisco'), tJ = cue(p, 'João');
  pl(0.12, () => { n1Sky('#5ab0f0', '#a8dcff', '#fff0d8'); s5Clouds(lt, 260, 3); });
  pl(0.4, () => { cbShape(cbP.smooth([[-400, 1000], [0, 780], [400, 860], [800, 700], [1500, 980], [1500, 1200], [-400, 1200]]), '#8ab86a', { flat: true, shade: 0, lw: 5 });
    for (let i = 0; i < 12; i++) { const x = -260 + i * 140, h = 120 + (i % 3) * 50; cbShape(cbP.rr(x, 960 - h, 120, h, 3), '#f2d8c0', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[x - 8, 960 - h], [x + 60, 920 - h], [x + 128, 960 - h]]), '#d8704a', { flat: true, shade: 0, lw: 3 }); } });
  pl(0.7, () => { cbShape(cbP.rr(740, 100, 220, 1050, 4), '#f0dcc0', { bb: [100, 1150], shade: 10, lw: 5 }); cbShape(cbP.rr(790, 220, 120, 160, [60, 60, 0, 0]), '#5a4a3a', { flat: true, shade: 0, lw: 4 }); s3Bell(850, 290, 0.45, Math.sin(lt * 3) * 0.2);
    cbShape(cbP.poly([[720, 110], [850, 0], [980, 110]]), '#c4603a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-200, 700, 560, 460, 6), '#f6e6cc', { bb: [700, 1160], shade: 8, lw: 5 }); cbShape(cbP.ell(80, 820, 90, 90), '#e8c890', { flat: true, shade: 0, lw: 5 }); });
  pl(1, () => {
    s5Ground(1220, '#e8d4b0', '#c8b088', { stones: '#f2e2c4' });
    cbShape(cbP.rr(380, 1000, 320, 240, 8), '#d8ccb8', { bb: [1000, 1240], shade: 8, lw: 5 });
    // the statue: a stone friar, arms open, birds on his hands
    ctx.save(); ctx.filter = 'grayscale(0.85) brightness(1.15)'; hum(540, 1010, 0.82, P_(C1.frade, { focus: 'stat', eyes: 'happy', mouth: 'smile', arms: ['wave', 'wave'], noShadow: true })); ctx.restore();
    for (let i = 0; i < 4; i++) { const a = lt * 2 + i * 1.6, bx = 540 + Math.cos(a) * (200 + i * 30), by = 520 + Math.sin(a * 1.3) * 90; ctx.save(); ctx.translate(bx, by); cbShape(cbP.ell(0, 0, 24, 16), ['#8ab0e8', '#e8a06a', '#ffffff', '#c8c8d8'][i], { flat: true, shade: 0, lw: 3.5 }); cbLine([[-6, -4], [-26, -24 + Math.sin(lt * 20 + i) * 14]], { w: 6, c: '#5a5a6a' }); ctx.restore(); }
    // the plaque flips on «João»
    const fl = clamp((lt - tJ + 0.05) / 0.3), sc = Math.abs(Math.cos(fl * Math.PI));
    ctx.save(); ctx.translate(540, 1120); ctx.scale(1, Math.max(0.05, sc)); cbShape(cbP.rr(-150, -40, 300, 80, 10), fl > 0.5 ? '#ffd23f' : '#b8a888', { flat: true, shade: 0, lw: 5 }); cbText(fl > 0.5 ? 'JOÃO' : 'FRANCISCO', 0, 16, fl > 0.5 ? 50 : 40, { color: '#2b2b30', stroke: 0 }); ctx.restore();
  });
  pl(1.8, () => { cbShape(cbP.rr(-140, 400, 150, 1700, 10), '#e8d0b0', { bb: [400, 2100], shade: 10, lw: 6 }); for (let i = 0; i < 5; i++) cbShape(cbP.ell(-40 + (i % 2) * 40, 420 + i * 90, 60, 30), '#d870a0', { flat: true, shade: 0, lw: 3 }); });
  if (lt > tF - 0.1 && lt < tJ - 0.1) fx(() => bigText('SÃO FRANCISCO', 540, 640, 66, inK(lt, tF - 0.1, 0.25), { color: '#ffffff' }));
  sign('FRANCISCO', lt > tJ ? '= ERA JOÃO!' : null, lt, tF - 0.2);
});
// ================================================================ 15 «O pai, um comerciante rico, apelidou ele de "francesinho"…»
// the rich cloth shop: bolts of silk, a chest of coins; the father comes back from France with a trunk, puts a
// beret on the boy and hands him a baguette: «FRANCESINHO!»
scene('fran2', { mv: 'trackL', z1: 0.88, ty: 900, amt: 1.1 }, (p, lt) => {
  const tR = cue(p, 'rico'), tA = cue(p, 'apelidou'), tF = cue(p, 'francesinho');
  pl(0.45, () => { s5Grad(['#7a3a3a', '#9a5040', '#b06a48']); for (let c = 0; c < 6; c++) { const x = -260 + c * 300; cbShape(cbP.rr(x, 300, 260, 900, 6), '#6a3a24', { bb: [300, 1200], shade: 8, lw: 5 });
    for (let r = 0; r < 5; r++) for (let b = 0; b < 4; b++) cbShape(cbP.rr(x + 14 + b * 60, 330 + r * 170, 52, 150, 12), ['#e0403a', '#3a6ad8', '#ffd23f', '#3f9a5a', '#b89cff', '#ff9f43'][(c + r + b) % 6], { bb: [330 + r * 170, 480 + r * 170], shade: 5, lw: 3.5 }); } });
  pl(1, () => {
    s5Ground(1240, '#c89a6a', '#a87a4a', { planks: true });
    // the coin chest, glinting
    cbShape(cbP.rr(760, 1080, 260, 170, 14), '#7a4a1e', { bb: [1080, 1250], shade: 8, lw: 5 }); for (let i = 0; i < 7; i++) n1Coin(790 + i * 34, 1066 - (i % 2) * 14, 0.8, lt * 2 + i);
    if (lt > tR) n1Spark(890, 1020, lt, 5, 100);
    // the trunk «FRANÇA»
    cbShape(cbP.rr(120, 1120, 230, 130, 12), '#3a5a8a', { bb: [1120, 1250], shade: 8, lw: 5 }); cbText('FRANÇA', 235, 1200, 30, { color: '#ffffff', stroke: 4 });
    const giv = lt > tF - 0.25;
    hum(360, G, 0.92, P_(C1.pietro, { focus: 'pie', eyes: 'happy', mouth: lt > tA ? tk(lt) : 'grin', arms: [giv ? [1.5, -0.3] : 'hip', giv ? 'hold' : 'wave'], hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.8); cbShape(cbP.rr(-14, -150, 28, 210, 14), '#d89a4a', { bb: [-150, 60], shade: 5, lw: 4 }); for (let i = 0; i < 4; i++) cbLine([[-8, -120 + i * 44], [8, -104 + i * 44]], { w: 3, c: '#a86a2a' }); ctx.restore(); } }));
    const kid = hum(680, G, 0.72, P_(C1.francisco, { focus: 'fra', eyes: giv ? 'happy' : 'open', mouth: giv ? 'grin' : 'smile', arms: giv ? ['cheer', 'cheer'] : ['down', 'down'], flip: true, jump: giv ? hop1(lt, 14, 8) : 0 }));
    if (giv) { const [hx, hy] = kid.head; const dropY = lerp(-300, 0, EZ.back(clamp((lt - tF + 0.25) / 0.3))); s5Beret({ head: [hx, hy + dropY], r: kid.r }, '#2b2b40'); }
  });
  pl(1.7, () => { for (let i = 0; i < 3; i++) cbShape(cbP.rr(-260 + i * 40, 1560 + i * 60, 520, 90, 40), ['#e0403a', '#ffffff', '#3a6ad8'][i], { bb: [1560, 1660], shade: 6, lw: 5 }); });
  if (lt > tR - 0.1 && lt < tF - 0.2) fx(() => s4Tag('COMERCIANTE RICO', 540, 730, inK(lt, tR - 0.1, 0.3), '#ffd23f'));
  if (lt > tF - 0.1) fx(() => { const k = inK(lt, tF - 0.1, 0.25); ctx.save(); ctx.translate(540, 780); ctx.scale(k, k); ctx.rotate(-0.04); const w = 640; for (let i = 0; i < 3; i++) cbShape(cbP.rr(-w / 2 + i * w / 3, -60, w / 3, 120, i === 0 ? [20, 0, 0, 20] : i === 2 ? [0, 20, 20, 0] : 0), ['#2f5ad8', '#ffffff', '#e0403a'][i], { flat: true, shade: 0, lw: 6 }); cbText('FRANCESINHO', 0, 22, 64, { color: '#2b2b30', stroke: 10 }); ctx.restore(); });
  sign('FRANCISCO', '= FRANCESINHO', lt, tF);
});
// ================================================================ 16 «…e o francesinho largou a fortuna toda pra viver pobre.»
// outside the town gate: he drops the bag of gold (coins spill), throws off the rich cape, and walks off into the
// fields in a plain brown habit while the birds follow him
scene('fran3', { mv: 'orbitR', z1: 0.86, ty: 900, amt: 1.0 }, (p, lt) => {
  const tL = cue(p, 'largou'), tV = cue(p, 'viver');
  pl(0.12, () => { n1Sky('#ffb880', '#ffd8a8', '#fff2d0'); s5Sun(800, 600, 110, lt, '#fff0b0'); });
  pl(0.4, () => { cbShape(cbP.smooth([[-400, 1040], [100, 860], [500, 940], [900, 820], [1500, 1000], [1500, 1200], [-400, 1200]]), '#a8b86a', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 9; i++) { const x = -200 + i * 180; svTree(x, 990 - (i % 2) * 30, 0.32, 'cy' + i, '#5a8a3a'); } });
  pl(0.75, () => { cbShape(cbP.rr(-300, 600, 420, 620, 6), '#e2cca8', { bb: [600, 1220], shade: 8, lw: 5 }); cbShape(cbP.rr(-40, 860, 140, 360, [70, 70, 0, 0]), '#5a3a26', { flat: true, shade: 0, lw: 5 }); s5Merlons(-300, 120, 600, '#e2cca8', 70, 70); });
  pl(1, () => {
    s5Ground(1230, '#c8a870', '#a88850', { pebbles: '#987848', grass: '#7a8a3a' });
    const drop = clamp((lt - tL) / 0.3), poor = lt > tV - 0.3;
    // the cape on the ground, the bag and spilled coins
    if (drop > 0) { cbShape(cbP.smooth([[240, G - 6], [300, G - 50], [420, G - 40], [460, G - 4]]), '#c4302a', { flat: true, shade: 0, lw: 4 }); s5Bag(360, G - 4, 0.8, '#c8a46a'); for (let i = 0; i < 8; i++) { const R = RNG('cs' + i); n1Coin(360 + R.r(-140, 140) * drop, G - 10 - Math.sin(drop * Math.PI) * 60 * R.r(0.3, 1), 0.6, i); } }
    const x = poor ? 540 + (lt - tV + 0.3) * 90 : 480;
    hum(x, G, 0.92, P_(poor ? C1.frade : C1.francisco, { key: 'fra', focus: 'fra', eyes: 'happy', mouth: poor ? 'smile' : (drop > 0 ? 'grin' : 'flat'), arms: drop > 0 && !poor ? ['up', 'up'] : (poor ? ['swing', 'swing'] : ['hold', 'down']), walk: poor ? 0.8 : 0, hold: !drop ? (hx, hy) => s5Bag(hx, hy + 60, 0.55, '#c8a46a') : null }));
    for (let i = 0; i < 3; i++) { const bx = x + 120 + Math.cos(lt * 3 + i * 2) * 90, by = 700 + Math.sin(lt * 4 + i) * 60 - i * 50; ctx.save(); ctx.translate(bx, by); cbShape(cbP.ell(0, 0, 20, 14), ['#8ab0e8', '#e8a06a', '#ffffff'][i], { flat: true, shade: 0, lw: 3 }); cbLine([[-4, -4], [-22, -20 + Math.sin(lt * 22 + i) * 12]], { w: 5, c: '#5a5a6a' }); ctx.restore(); }
  });
  pl(1.8, () => { for (const x of [-80, 1160]) s5FrontLeaves(x < 540 ? -1 : 1, 1500, 1.1, '#5a8a2c'); });
  if (lt > tL) fx(() => bigText('LARGOU TUDO!', 540, 740, 70, inK(lt, tL, 0.2), { color: '#ffe14a', rot: -0.03 }));
  sign('FRANCISCO', null, lt, -1);
});
// ================================================================ 17 «Carlos, nome de rei?»
// a golden throne hall: a herald blows the trumpet, the camera pushes down the red carpet to King Carlos
scene('carlos1', { mv: 'dollyIn', z1: 0.9, ty: 900, amt: 1.2, tin: 'rise' }, (p, lt) => {
  const tR = cue(p, 'rei');
  pl(0.4, () => { s5Grad(['#5a2a5a', '#7a3a6a', '#9a5a7a']); for (const x of [-60, 260, 820, 1140]) { cbShape(cbP.rr(x - 50, 160, 100, 1100, 8), '#e8d0a8', { bb: [160, 1260], shade: 10, lw: 5 }); cbShape(cbP.rr(x - 64, 150, 128, 40, 6), '#c8a24a', { flat: true, shade: 0, lw: 4 }); }
    for (const x of [110, 970]) { cbShape(cbP.rr(x - 70, 280, 140, 520, 6), '#c4302a', { bb: [280, 800], shade: 6, lw: 4 }); cbShape(cbP.ell(x, 420, 40, 40), '#ffd23f', { flat: true, shade: 0, lw: 4 }); } });
  pl(1, () => {
    s5Ground(1220, '#e8d8b8', '#c8b898', { tiles: '#a8987a' });
    cbShape(cbP.poly([[440, 1220], [640, 1220], [900, 2000], [180, 2000]]), '#c4302a', { flat: true, shade: 0, lw: 5 });
    s3Throne(540, 1240, 0.9);
    hum(540, 1250, 0.88, P_(C1.king, { focus: 'kng', eyes: 'happy', mouth: lt > tR ? 'grin' : 'smile', arms: lt > tR ? ['up', 'hip'] : ['hip', 'hip'], noShadow: true }));
    const blow = Math.sin(lt * 8) > 0;
    hum(180, G + 20, 0.72, P_(C1.herald, { focus: null, eyes: 'closed', mouth: 'o', red: blow ? 0.4 : 0.1, arms: ['hold', 'hold'], hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 30); ctx.rotate(-0.25); cbShape(cbP.rr(0, -10, 200, 20, 8), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[190, -10], [260, -50], [260, 50], [190, 10]]), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(40, 10, 120, 80, 4), '#c4302a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }));
    if (blow) for (let i = 0; i < 3; i++) cbText('♪', 460 + i * 40, 1000 - i * 40 - mod(lt, 1) * 60, 48, { color: '#ffd23f', stroke: 6 });
  });
  pl(1.8, () => { for (const x of [-120, 1200]) { cbShape(cbP.rr(x - 70, 300, 140, 1800, 8), '#e8d0a8', { bb: [300, 2100], shade: 10, lw: 6 }); } });
  s5Dust(lt, 100, 980, 300, 1200, 22, '#ffe8a0');
  if (lt > tR - 0.1) fx(() => bigText('REI?', 540, 650, 96, inK(lt, tR - 0.1, 0.2), { color: '#ffd23f' }));
  sign('CARLOS', null, lt, 0.05);
});
// ================================================================ 18 «Queria dizer "homem comum". Sem título, sem terra e sem dinheiro.»
// the same face in a muddy field: the crown tumbles off on «título», a rope fence + «VENDIDO» on «terra», and he
// turns his empty pockets inside out on «dinheiro» — a moth flies out
scene('carlos2', { mv: 'trackR', z1: 0.86, ty: 900, amt: 1.0 }, (p, lt) => {
  const tC = cue(p, 'comum'), tT = cue(p, 'título'), tTe = cue(p, 'terra'), tD = cue(p, 'dinheiro');
  pl(0.12, () => { n1Sky('#a8b8c8', '#c8d4dc', '#e8e8e0'); s5Clouds(lt, 320, 4, 0.7); });
  pl(0.4, () => { cbShape(cbP.smooth([[-400, 1040], [200, 900], [600, 980], [1500, 900], [1500, 1200], [-400, 1200]]), '#8a9a6a', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 5; i++) { const x = -100 + i * 300; cbShape(cbP.rr(x, 920, 140, 110, 4), '#a89a7a', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[x - 10, 920], [x + 70, 860], [x + 150, 920]]), '#7a6a4a', { flat: true, shade: 0, lw: 3 }); } });
  pl(1, () => {
    s5Ground(1210, '#8a6a4a', '#6a4a2a', { pebbles: '#5a3a1e' }); for (let i = 0; i < 6; i++) cbShape(cbP.ell(-100 + i * 260, 1300 + (i % 2) * 60, 110, 22), '#5a3a1e', { flat: true, shade: 0, lw: 3 });
    if (lt > tTe - 0.1) { s5Fence(1250, 700, 1150, '#8a6a3a', 140, 110); const k = inK(lt, tTe - 0.1, 0.3); ctx.save(); ctx.translate(900, 1060); ctx.scale(k, k); ctx.rotate(0.06); cbShape(cbP.rr(-130, -50, 260, 100, 8), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('VENDIDO', 0, 16, 44, { color: '#c4302a', stroke: 0 }); ctx.restore(); }
    const pockets = lt > tD - 0.1;
    const g = hum(420, G, 0.92, P_(C1.peasant, { focus: 'kng', eyes: lt > tT ? 'teary' : 'open', mouth: lt > tT ? 'frown' : 'flat', brows: 0.4, arms: pockets ? ['shrug', 'shrug'] : ['down', 'hip'] }));
    if (pockets) for (const sd of [-1, 1]) cbShape(cbP.ell(420 + sd * 70, G - 320, 30, 22), '#e8dcc0', { flat: true, shade: 0, lw: 4 });
    // the crown: on his head, then it falls and rolls away on «título»
    const cf = clamp((lt - tT + 0.05) / 0.6), [hx, hy] = g.head;
    if (lt < tT - 0.05) s4Crown(hx, hy - g.r * 0.95, 0.5); else s4Crown(lerp(hx, hx + 260, cf), lerp(hy - g.r, G - 30, EZ.i2(Math.min(1, cf * 1.6))), 0.5, cf * 5);
    if (pockets) { const u = lt - tD; ctx.save(); ctx.translate(420 + 60 + u * 120, G - 340 - u * 260); cbShape(cbP.ell(0, 0, 12, 8), '#9a8a7a', { flat: true, shade: 0, lw: 2 }); for (const sd of [-1, 1]) cbShape(cbP.ell(sd * 14, -6 + Math.sin(lt * 30) * 6, 14, 9), '#c8bca8', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
  });
  pl(1.7, () => { cbShape(cbP.smooth([[-300, 1800], [-100, 1560], [200, 1620], [300, 1900]]), '#4a3220', { flat: true, shade: 0, lw: 6 }); });
  const items = [['SEM TÍTULO', tT], ['SEM TERRA', tTe], ['SEM DINHEIRO', tD]];
  fx(() => { items.forEach(([s, t], i) => { if (lt > t - 0.1) { ctx.save(); const k = inK(lt, t - 0.1, 0.25); ctx.translate(540, 560 + i * 90); ctx.scale(k, k); cbShape(cbP.rr(-200, -36, 400, 72, 14), '#2b2b30', { flat: true, shade: 0, lw: 5 }); cbText('✗ ' + s, 0, 14, 40, { color: '#ff7a6a', stroke: 0 }); ctx.restore(); } }); });
  sign('CARLOS', '= HOMEM COMUM', lt, tC - 0.2, { y: 260 });
});
// ================================================================ 19 «Paulo significa pequeno.»
// the tailor's shop: tiny Paulo stretches on tiptoe against the height chart, the tailor looks down over her glasses
scene('paulo1', { mv: 'dollyOut', z1: 0.95, ty: 900, amt: 1.0 }, (p, lt) => {
  const tP = cue(p, 'pequeno');
  pl(0.45, () => { s5Grad(['#e8d8f0', '#dccbe8', '#cbb8dc']); for (let i = 0; i < 5; i++) { cbLine([[-200 + i * 330, 300], [-200 + i * 330, 420]], { w: 4, c: '#7a6a8a' }); cbShape(cbP.smooth([[-280 + i * 330, 420], [-120 + i * 330, 420], [-110 + i * 330, 640], [-290 + i * 330, 640]]), ACCENTS[i % 6], { bb: [420, 640], shade: 6, lw: 4 }); }
    s4Mirror && cbShape(cbP.ell(980, 860, 120, 200), '#c8e8ff', { flat: true, shade: 0, lw: 8 }); });
  pl(1, () => {
    s5Ground(1240, '#c8a8d0', '#a888b0', { planks: true });
    // the height chart on the wall
    cbShape(cbP.rr(440, 380, 140, 870, 6), '#fffaf0', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i <= 12; i++) { const y = 1240 - i * 70; cbLine([[440, y], [i % 2 ? 480 : 510, y]], { w: 4 }); if (i % 2 === 0) cbText(String(i * 10 + 40), 545, y + 10, 26, { color: '#2b2b30', stroke: 0 }); }
    const tip = hop1(lt, 18, 5);
    hum(510, G, 0.55, P_(C1.pauloKid, { focus: 'pk', eyes: 'closed', mouth: 'flat', brows: -0.3, red: 0.3, arms: ['up', 'up'], jump: tip }));
    hum(810, G, 0.9, P_(C1.tailor, { focus: 'tlr', eyes: 'open', mouth: lt > tP ? 'smile' : 'flat', brows: 0.3, look: -1, arms: ['hip', 'hold'], flip: true, hold: (hx, hy) => { cbShape(cbP.rr(hx - 100, hy - 6, 200, 14, 4), '#ffd23f', { flat: true, shade: 0, lw: 3 }); } }));
  });
  pl(1.7, () => { cbShape(cbP.rr(-200, 1580, 1480, 160, 20), '#7a4a6a', { bb: [1580, 1740], shade: 8, lw: 6 }); for (let i = 0; i < 6; i++) cbShape(cbP.ell(-60 + i * 200, 1560, 70, 24), ACCENTS[i % 6], { flat: true, shade: 0, lw: 4 }); });
  if (lt > tP - 0.1) fx(() => bigText('PEQUENO', 540, 660, 92, inK(lt, tP - 0.1, 0.2), { color: '#5bc0ff', rot: -0.04 }));
  sign('PAULO', lt > tP ? '= PEQUENO' : null, lt, 0.05);
});
// ================================================================ 20 «E o apóstolo Paulo se chamava Saulo…»
// the dusty road to Damascus: the camera travels beside Saulo, riding fast, the city walls far behind
scene('paulo2', { mv: 'trackL', z1: 0.84, ty: 900, amt: 1.4, tin: 'glide' }, (p, lt) => {
  const tA = cue(p, 'apóstolo'), tS = cue(p, 'Saulo');
  pl(0.12, () => { n1Sky('#f0b070', '#ffd8a0', '#fff0c8'); s5Sun(260, 380, 100, lt, '#fff6c0'); });
  pl(0.3, () => { cbShape(cbP.smooth([[-500, 1000], [0, 880], [500, 940], [1000, 860], [1700, 960], [1700, 1200], [-500, 1200]]), '#e0b070', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(700, 820, 480, 140, 4), '#e8c890', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 4; i++) cbShape(cbP.ell(760 + i * 110, 810, 40, 50), '#f0d8a0', { flat: true, shade: 0, lw: 3 }); });
  pl(0.6, () => { for (let i = 0; i < 6; i++) s5Palm(-300 + i * 380, 1130, 0.55, lt); });
  pl(1, () => {
    s5Ground(1200, '#e8c890', '#c8a068', { pebbles: '#b88a50' });
    const x = 540 + Math.sin(lt * 2) * 20;
    rpHorse(x, 1330, 0.95, lt, { gallop: true });
    hum(x - 10, 1330 - 290, 0.7, P_(C1.saulo, { focus: 'sau', eyes: 'open', mouth: 'flat', brows: -0.4, arms: ['hold', 'hold'], noShadow: true }));
    for (let i = 0; i < 5; i++) { const u = mod(lt * 1.5 + i / 5, 1); ctx.save(); ctx.globalAlpha = 0.5 * (1 - u); cbShape(cbP.ell(x - 260 - u * 300, 1300 - u * 60, 40 + u * 50, 26 + u * 30), '#f2dcb0', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
  });
  pl(1.9, () => { for (let i = 0; i < 4; i++) cbShape(cbP.ell(-200 + i * 480, 1780, 160, 70), '#c89a5a', { bb: [1710, 1850], shade: 8, lw: 5 }); });
  if (lt > tA - 0.1 && lt < tS - 0.1) fx(() => s4Tag('O APÓSTOLO PAULO', 540, 730, inK(lt, tA - 0.1, 0.3), '#ffd23f'));
  sign(lt > tS - 0.1 ? 'SAULO' : 'PAULO', null, lt, 0.05);
});
