// =====================================================================
//  SCENES «Nomes 2» — part A: Jéssica (hook, the whole story in the first paragraph) → Maria → José.
//  One place per scene (all new, none from Nomes 1), drawn in depth layers pl(k, …) so the camera travels through
//  it (src/n1-cam.js). Everyone DOES something on the word the voice says.
// =====================================================================
Object.assign(BADGE, { jessJanela: 1, jessLadra: 1, jessOuro: 1, jessMacaco: 1, mariaPior: 2, mariaCafe: 2, mariaMilhoes: 2, jose1: 3, jose2: 3, jose3: 3 });
const tk = (lt, a = 0.5, f = 7) => (mod(lt * f, 1) < a ? 'o' : 'grin');   // talking mouth
const hop1 = (lt, a = 10, f = 6) => -Math.abs(Math.sin(lt * f)) * a;
function n1Sky(top, mid, bot) { s5Grad([top, mid, bot]); }
// Venetian palazzi along a canal: tall coloured facades with arched windows (lit at night)
function n2Palazzi(y, n, seed, night = 1, s = 1) { const R = RNG('pz' + seed); for (let i = 0; i < n; i++) { const x = -520 + i * (2160 / n) + R.r(-20, 20), w = R.r(220, 300) * s, h = R.r(560, 820) * s;
  const c = ['#c4553a', '#e0a46a', '#d88a6a', '#b86a8a', '#e8c48a', '#9a6a5a'][Math.floor(R.r(0, 6))];
  cbShape(cbP.rr(x, y - h, w, h, 4), cbTone(c, night ? -0.35 : 0), { bb: [y - h, y], shade: 8, lw: 4 });
  cbShape(cbP.rr(x - 10, y - h - 22, w + 20, 26, 4), cbTone(c, night ? -0.5 : -0.2), { flat: true, shade: 0, lw: 4 });
  for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) { const wx = x + 34 + k * (w - 110), wy = y - h + 80 + r * h * 0.27, lit = night && R.r(0, 1) > 0.45;
    cbShape(cbP.rr(wx, wy, 44 * s + 30, 90 * s + 20, [30, 30, 2, 2]), lit ? '#ffd27a' : (night ? '#2a2238' : '#5a4a6a'), { flat: true, shade: 0, lw: 3.5 }); if (lit) cbGlow(wx + 36, wy + 50, 70, '#ffd27a', 0.25); } } }

// ================================================================ 1 «Se o seu nome é Jéssica…»
// night in Venice: we push through the mooring poles toward a palazzo; Jéssica slides down a rope of knotted sheets
// with a sack of gold that drips coins; a gondola waits below
scene('jessJanela', { mv: 'pushThru', z1: 0.9, ty: 900, amt: 1.0 }, (p, lt) => {
  const tJ = cue(p, 'Jéssica');
  pl(0.1, () => { n1Sky('#141a3a', '#2a2a5a', '#4a3a6a'); s5Stars(70, 0.9); s5Moon(830, 330, 80); });
  pl(0.45, () => { n2Palazzi(1080, 8, 'v1', 1, 0.9); });
  pl(1, () => {
    n2Water(1240, lt);
    // her palazzo: a tall wall with the window she comes out of
    cbShape(cbP.rr(140, -200, 560, 1440, 4), '#7a4a4a', { bb: [-200, 1240], shade: 10, lw: 6 }); for (let r = 0; r < 12; r++) cbLine([[140, -150 + r * 120], [700, -150 + r * 120]], { w: 2.5, c: '#5a3434' });
    cbShape(cbP.rr(300, 180, 240, 330, [120, 120, 4, 4]), '#ffd27a', { flat: true, shade: 0, lw: 6 }); cbGlow(420, 340, 220, '#ffd27a', 0.35);
    cbShape(cbP.rr(270, 500, 300, 34, 6), '#c8b8a8', { flat: true, shade: 0, lw: 5 });
    // the rope of knotted sheets
    const sw = Math.sin(lt * 2.4) * 10; cbLine([[420, 510], [430 + sw, 900], [440 + sw * 1.4, 1240]], { w: 16, c: '#f2ead8', curve: true }); for (let k = 0; k < 4; k++) cbShape(cbP.ell(424 + sw * (k / 4), 620 + k * 160, 20, 14), '#f2ead8', { flat: true, shade: 0, lw: 3.5 });
    const down = EZ.io(clamp(lt / 1.8)), y = lerp(1080, 1300, down);
    n2Gondola(760, 1340, 0.95, lt);
    hum(470 + sw, y, 0.78, P_(C2.jessHood, { focus: 'jes', eyes: lt > tJ ? 'happy' : 'open', mouth: lt > tJ ? 'grin' : 'smile', brows: -0.3, arms: [[2.9, 0.1], 'hold'], noShadow: true, look: 1,
      hold: (hx, hy) => { s5Bag(hx + 30, hy + 60, 1.0, '#c8a46a'); } }));
    // coins dripping out of the sack into the canal
    for (let i = 0; i < 5; i++) { const u = mod(lt * 1.3 + i / 5, 1); n1Coin(520 + sw + i * 6, y - 150 + u * 420, 0.6, u * 8 + i); }
  });
  pl(1.9, () => { for (const [x, c] of [[40, '#2f4f8f'], [1040, '#c4302a']]) { cbShape(cbP.rr(x - 34, -300, 68, 2400, 10), '#f2ead8', { bb: [-300, 2100], shade: 8, lw: 6 }); for (let k = 0; k < 6; k++) cbShape(cbP.rr(x - 34, -200 + k * 400, 68, 160, 4), c, { flat: true, shade: 0, lw: 4 }); } });
  sign('JÉSSICA', null, lt, tJ - 0.1);
});
// ================================================================ 2 «…você tem nome de ladra.»
// a canal-side wall at night: a WANTED poster with her face; the stamp LADRA slams onto it; a guard's lantern swings in
scene('jessLadra', { mv: 'dollyIn', z1: 0.95, ty: 920, amt: 1.2, tin: 'zoomThru' }, (p, lt) => {
  const tL = cue(p, 'ladra');
  pl(0.2, () => { s5Grad(['#1a1a30', '#2a2a48', '#3a3a58']); });
  pl(0.6, () => { s5Blocks(-300, -300, 1700, 1600, '#5a4a5a'); s5Torch(120, 700, lt, 1.1, 1); s5Torch(960, 700, lt, 1.1, 2); });
  pl(1, () => {
    s5Ground(1300, '#5a5060', '#3a3040', { stones: '#6a6070' });
    // the poster
    ctx.save(); ctx.translate(540, 830); ctx.rotate(-0.04); cbShape(cbP.rr(-250, -330, 500, 640, 8), '#f2e2b8', { bb: [-330, 310], shade: 8, lw: 6 });
    cbText('PROCURA-SE', 0, -250, 62, { color: '#7a1f2a', stroke: 0 });
    cbShape(cbP.rr(-170, -210, 340, 330, 10), '#e8d4a0', { flat: true, shade: 0, lw: 4 }); ctx.restore();
    hum(540, 1050, 0.62, P_(C2.jess, { focus: 'jes', eyes: lt > tL ? 'happy' : 'open', mouth: lt > tL ? 'smirk' : 'smile', brows: -0.5, arms: ['down', 'down'], noShadow: true }));
    ctx.save(); ctx.translate(540, 830); ctx.rotate(-0.04); cbShape(cbP.rr(-250, 130, 500, 180, 8), '#f2e2b8', { flat: true, shade: 0, lw: 0, line: false }); cbText('RECOMPENSA', 0, 210, 52, { color: '#2b2b30', stroke: 0 }); cbText('1000 DUCADOS', 0, 270, 40, { color: '#7a1f2a', stroke: 0 }); ctx.restore();
    // a guard comes in from the side with a lantern and gasps at the poster
    const gx = lerp(1080, 880, EZ.o3(clamp(lt / 0.8)));
    hum(gx, G, 0.86, P_(C2.guard(0), { focus: null, eyes: lt > tL ? 'wide' : 'open', mouth: lt > tL ? 'o' : 'flat', arms: ['down', 'up'], flip: true, hold: (hx, hy) => s3Lantern(hx, hy + 40, 0.8, lt) }));
  });
  pl(1.7, () => { cbShape(cbP.rr(-260, -200, 230, 2400, 8), '#3a2a34', { bb: [-200, 2200], shade: 10, lw: 6 }); });
  if (lt > tL - 0.05) fx(() => cbStamp('LADRA', 540, 860, 110, clamp((lt - tL + 0.05) / 0.25), '#e0403a', -0.14));
  flashOver(lt, tL, 0.2, 0.5);
  sign('JÉSSICA', lt > tL ? '= LADRA' : null, lt, 0);
});
// ================================================================ 3 «A primeira Jéssica que existiu roubou o ouro do próprio pai…»
// the merchant's counting room by candlelight: the father snores over his ledger; Jéssica tiptoes in, opens the chest
// on «roubou», scoops the gold into her apron and tiptoes out on «pai»
scene('jessOuro', { mv: 'orbitL', z1: 0.85, ty: 920, amt: 1.0 }, (p, lt) => {
  const tR = cue(p, 'roubou'), tP = cue(p, 'pai');
  pl(0.3, () => { s5Grad(['#2a1a14', '#4a2e20', '#6a4430']); for (let k = 0; k < 3; k++) { cbShape(cbP.rr(-200 + k * 520, 240, 300, 420, [150, 150, 0, 0]), '#1a1a3a', { flat: true, shade: 0, lw: 6 }); }
    s4Shelf(900, 1100, 340, 3, (x, y) => { for (let i = 0; i < 3; i++) s5Bag(-110 + i * 100, y - 10, 0.5, '#c8a46a'); }); });
  pl(1, () => {
    s5Ground(1260, '#6a4a34', '#4a3424', { planks: true });
    // the desk with the sleeping father
    cbShape(cbP.rr(80, 1010, 480, 250, 8), '#5a3018', { bb: [1010, 1260], shade: 8, lw: 5 }); s3Candle(150, 1000, 0.9, lt, 1); s3Paper(380, 990, 0.8, -0.1, 'LIVRO');
    for (let i = 0; i < 6; i++) n1Coin(220 + i * 40, 1000 - (i % 2) * 20, 0.6, i);
    hum(330, G, 0.88, P_(C2.merchant, { focus: 'mer', eyes: 'closed', mouth: 'o', arms: ['hold', 'hold'], lean: 0.2 }));
    for (let i = 0; i < 2; i++) { const u = mod(lt * 0.8 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('Z', 430 + u * 80, 560 - u * 140, 50 + u * 20, { color: '#ffffff' }); ctx.restore(); }
    const open = clamp((lt - tR + 0.1) / 0.35), out = clamp((lt - tP) / 1.0);
    n2Chest(690, 1260, 0.9, open, lt);
    const x = open < 1 ? lerp(980, 820, EZ.o3(clamp(lt / Math.max(0.3, tR)))) : lerp(820, 1100, EZ.i2(out));
    hum(x, G, 0.88, P_(C2.jess, { focus: 'jes', eyes: open > 0 ? 'happy' : 'open', mouth: open > 0 ? 'grin' : 'smile', brows: -0.4, walk: out > 0 ? 1.2 : 0.4, arms: open > 0 ? ['hold', 'hold'] : [[0.9, -0.3], [0.9, -0.3]], flip: out <= 0, lean: open > 0 && out <= 0 ? 0.15 : 0,
      hold: open > 0.5 ? (hx, hy) => { s5Bag(hx, hy + 40, 0.9, '#c8a46a'); n1Spark(hx, hy, lt, 4, 60); } : null }));
  });
  pl(1.8, () => { s3Candle(1000, 1900, 2.0, lt, 3); cbShape(cbP.rr(-300, 1500, 500, 600, 20), '#3a2414', { flat: true, shade: 0, lw: 6 }); });
  if (lt > tR) fx(() => s4Tag('ROUBOU!', 540, 700, inK(lt, tR, 0.3), '#ffd23f'));
  if (lt > tP) fx(() => bigText('DO PRÓPRIO PAI', 540, 820, 64, inK(lt, tP, 0.25), { color: '#ffffff', rot: 0.03 }));
});
// ================================================================ 4 «…e trocou o anel da mãe… por um macaco.»
// a lantern-lit harbour market: she holds up her mother's ring; the trader offers a monkey; swap on «macaco»,
// the monkey jumps on her shoulder and grins
scene('jessMacaco', { mv: 'trackR', z1: 0.85, ty: 920, amt: 1.0 }, (p, lt) => {
  const tA = cue(p, 'anel'), tM = cue(p, 'macaco');
  pl(0.15, () => { n1Sky('#2a2a5a', '#5a3a6a', '#c86a5a'); s5Moon(200, 300, 60); });
  pl(0.4, () => { for (let i = 0; i < 4; i++) { cbLine([[-200 + i * 420, 1100], [-200 + i * 420, 400]], { w: 12, c: '#3a2a2a' }); cbShape(cbP.poly([[-190 + i * 420, 440], [-40 + i * 420, 960], [-190 + i * 420, 960]]), '#e8dcc0', { flat: true, shade: 0, lw: 5 }); }
    n2Water(1100, lt, '#3a4a7a', '#2a2a4a'); });
  pl(0.7, () => { cbLine([[-300, 520], [1400, 560]], { w: 4, c: '#2b2b30' }); for (let i = 0; i < 8; i++) s3Lantern(-200 + i * 200, 560 + i * 5, 0.6, lt + i); });
  pl(1, () => {
    s5Ground(1240, '#a88a6a', '#7a6a4a', { planks: true });
    cbShape(cbP.rr(620, 1000, 420, 240, 8), '#8a5a30', { bb: [1000, 1240], shade: 8, lw: 5 }); n1Crate(700, 1000, 140, 70, '#b07a44', '#ffd23f'); s3Barrel(980, 1000, 0.6);
    const swap = lt > tM - 0.1;
    hum(830, G, 0.88, P_(C2.trader, { focus: 'trd', eyes: 'happy', mouth: tk(lt), arms: ['hip', swap ? 'hold' : [1.2, -0.4]], flip: true,
      hold: swap ? (hx, hy) => n2Ring(hx, hy, 0.8, 1) : null }));
    if (!swap) n2Monkey(700, 870, 0.9, lt, { arms: 'up' });
    hum(330, G, 0.9, P_(C2.jess, { focus: 'jes', eyes: swap ? 'happy' : 'open', mouth: swap ? 'grin' : 'smile', arms: ['hip', swap ? 'hip' : [1.3, -0.3]],
      hold: !swap && lt > tA - 0.2 ? (hx, hy) => n2Ring(hx, hy - 10, 0.8, 1) : null }));
    if (swap) n2Monkey(260, 640 + hop1(lt - tM, 30, 8), 0.75, lt, { grin: true, arms: 'up' });
  });
  pl(1.8, () => { for (let i = 0; i < 3; i++) s3Barrel(-160 + i * 120, 2000, 1.6); cbShape(cbP.rr(1100, 300, 140, 1800, 10), '#3a2a2a', { bb: [300, 2100], shade: 10, lw: 6 }); });
  if (lt > tA && lt < tM) fx(() => s4Tag('O ANEL DA MÃE', 540, 700, inK(lt, tA, 0.3), '#3fd0c8'));
  if (lt > tM) fx(() => { bigText('POR UM MACACO?!', 540, 720, 76, inK(lt, tM, 0.22), { color: '#ffd23f', rot: -0.04 }); });
  sign('JÉSSICA', '= LADRA', lt, 0);
});
// ================================================================ 5 «Mas calma, que a Maria tá pior:»
// a sunny Brazilian rooftop with laundry lines: Maria hangs clothes, hears her name, turns with a peg in her mouth
scene('mariaPior', { mv: 'craneDown', z1: 0.9, ty: 920, amt: 1.0 }, (p, lt) => {
  const tM = cue(p, 'Maria'), tP = cue(p, 'pior');
  pl(0.12, () => { n1Sky('#3aa0f0', '#8ed0ff', '#e0f6ff'); s5Sun(880, 260, 70, lt, '#fff6c0'); s5Clouds(lt, 340, 3); });
  pl(0.35, () => { for (let i = 0; i < 9; i++) { const x = -300 + i * 190, h = 300 + (i * 97) % 260; cbShape(cbP.rr(x, 1100 - h, 170, h, 4), ['#f2c48a', '#e8e0d0', '#a8d8c0', '#ffb8a0'][i % 4], { bb: [1100 - h, 1100], shade: 6, lw: 4 }); cbShape(cbP.rr(x + 40, 1100 - h + 40, 40, 50, 3), '#5a6a8a', { flat: true, shade: 0, lw: 3 }); }
    cbShape(cbP.smooth([[-400, 1000], [0, 720], [300, 820], [700, 600], [1500, 1000]]), '#4f9a5a', { flat: true, shade: 0, lw: 5 }); });
  pl(1, () => {
    s5Ground(1250, '#c8b8a8', '#a89888', { tiles: '#9a8a7a' });
    cbShape(cbP.rr(-300, 1180, 1700, 70, 4), '#d8c8b8', { flat: true, shade: 0, lw: 5 });
    // laundry line with shirts waving
    cbLine([[-100, 560], [1200, 620]], { w: 4, c: '#2b2b30' });
    [['#ff9f43', 40], ['#5bc0ff', 250], ['#ffffff', 720], ['#ff5f7f', 930]].forEach(([c, x], i) => { const y = 562 + x * 0.046, w = Math.sin(lt * 4 + i) * 12;
      cbShape(cbP.poly([[x - 70, y], [x + 70, y], [x + 80 + w, y + 90], [x + 50 + w, y + 90], [x + 50 + w, y + 200], [x - 50 + w, y + 200], [x - 50 + w, y + 90], [x - 80 + w, y + 90]]), c, { flat: true, shade: 0, lw: 4 }); });
    const turned = lt > tM - 0.05;
    hum(520, G, 0.92, P_(C2.maria, { focus: 'mar', eyes: turned ? 'wide' : 'happy', mouth: lt > tP ? 'shout' : (turned ? 'o' : 'smile'), arms: turned ? ['point', 'hip'] : ['up', 'up'], flip: !turned, look: turned ? 0 : -1 }));
  });
  pl(1.7, () => { cbShape(cbP.rr(-120, 1500, 380, 500, 14), '#7a6a5a', { bb: [1500, 2000], shade: 8, lw: 6 }); for (let i = 0; i < 4; i++) cbShape(cbP.ell(-40 + i * 70, 1480, 40, 30), '#4f9a3a', { flat: true, shade: 0, lw: 4 }); });
  if (lt > tP) fx(() => bigText('EU?!', 540, 680, 110, inK(lt, tP, 0.22), { color: '#ffe14a', rot: 0.05 }));
});
// ================================================================ 6 «Maria significa "amarga".»
// a padaria counter: Maria takes a sip of black coffee with no sugar — the most bitter face; the barista laughs
scene('mariaCafe', { mv: 'orbitR', z1: 0.95, ty: 920, amt: 1.0, tin: 'iris' }, (p, lt) => {
  const tA = cue(p, 'amarga');
  pl(0.3, () => { s5Grad(['#f2d8b0', '#e8c49a', '#d8a87a']); for (let i = 0; i < 5; i++) cbShape(cbP.rr(-200 + i * 300, 300, 240, 200, 10), '#fff6e0', { flat: true, shade: 0, lw: 5 });
    cbText('PADARIA', 540, 260, 70, { color: '#7a3a1e', stroke: 10 }); s4Shelf(170, 1000, 320, 2, (x, y) => { for (let i = 0; i < 3; i++) cbShape(cbP.ell(-100 + i * 100, y - 40, 44, 34), '#e0a46a', { bb: [y - 74, y - 6], shade: 5, lw: 4 }); }); });
  pl(1, () => {
    s5Ground(1260, '#e8d8c0', '#c8b898', { tiles: '#b8a888' });
    const sip = lt > tA - 0.35, bit = lt > tA;
    hum(800, G, 0.86, P_(C2.barista, { focus: null, eyes: bit ? 'happy' : 'open', mouth: bit ? 'grin' : 'smile', arms: bit ? ['hip', 'point'] : ['hold', 'down'], flip: true }));
    hum(420, G, 0.92, P_(C2.maria, { focus: 'mar', eyes: bit ? 'closed' : 'open', mouth: bit ? 'wavy' : (sip ? 'o' : 'smile'), brows: bit ? -0.7 : 0, red: bit ? 0.25 : 0, jump: bit ? Math.sin(lt * 50) * 3 : 0,
      arms: ['hip', sip ? [2.3, -1.9] : 'hold'], hold: (hx, hy) => n2Cup(hx, hy, 1.0, lt) }));
    cbShape(cbP.rr(80, 1150, 920, 150, 10), '#7a4a2a', { bb: [1150, 1300], shade: 8, lw: 6 }); cbShape(cbP.rr(60, 1130, 960, 34, 8), '#c8a070', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(820, 1060, 120, 80, 10), '#e8e8e8', { flat: true, shade: 0, lw: 4 }); cbText('AÇÚCAR', 880, 1112, 22, { color: '#2b2b30', stroke: 0 });
    if (lt > tA - 0.6) { ctx.save(); ctx.translate(880, 1100); cbLine([[-80, -80], [80, 80]], { w: 10, c: '#e0403a' }); cbLine([[80, -80], [-80, 80]], { w: 10, c: '#e0403a' }); ctx.restore(); }
  });
  pl(1.7, () => { for (let i = 0; i < 4; i++) cbShape(cbP.ell(-80 + i * 380, 1880, 150, 70), '#e0a46a', { bb: [1810, 1950], shade: 6, lw: 6 }); });
  if (bitN(lt, tA)) fx(() => cbStamp('AMARGA', 540, 720, 96, clamp((lt - tA) / 0.25), '#7a3a1e', -0.1));
  sign('MARIA', lt > tA ? '= AMARGA' : null, lt, 0);
});
const bitN = (lt, t) => lt > t;
// ================================================================ 7 «São doze milhões de brasileiras… todas amargas.»
// a crowded Copacabana-style promenade: the camera rises over rows of Marias, each frowning, arms crossed; counter
scene('mariaMilhoes', { mv: 'craneUp', z1: 0.8, ty: 940, amt: 1.3 }, (p, lt) => {
  const tD = cue(p, 'doze'), tT = cue(p, 'todas');
  pl(0.12, () => { n1Sky('#3aa0f0', '#8ed0ff', '#e0f6ff'); s5Sun(200, 280, 70, lt, '#fff6c0'); });
  pl(0.3, () => { cbShape(cbP.smooth([[-400, 900], [-100, 540], [80, 700], [260, 620], [400, 900]]), '#3f7f4a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-400, 880, 1900, 140, 0), '#3a8ad8', { flat: true, shade: 0, lw: 4 });
    for (let i = 0; i < 7; i++) cbShape(cbP.rr(460 + i * 120, 600 + (i % 2) * 60, 100, 300 - (i % 2) * 60, 4), ['#f2f2f2', '#ffd8a8'][i % 2], { flat: true, shade: 0, lw: 4 }); });
  pl(0.6, () => { s5Ground(1020, '#f2e2c0', '#e8d0a0', {}); for (let i = 0; i < 12; i++) { ctx.save(); const x = -200 + i * 130; for (let k = 0; k < 4; k++) cbShape(cbP.poly([[x + k * 30, 1020], [x + k * 30 + 15, 990], [x + k * 30 + 30, 1020]]), k % 2 ? '#2b2b30' : '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); }
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) svCrowdDot(-120 + i * 170 + (r % 2) * 80, 1080 + r * 50, 0.42 + r * 0.04, i + r * 3); });
  pl(1, () => {
    const am = lt > tT - 0.1;
    [[150, 0], [340, 2], [540, 4], [740, 1], [930, 3]].forEach(([x, i], k) => { const v = C1.villager(i), m = { ...v, hair: v.hair, key: 'mm' + k, cloth: { ...v.cloth } };
      hum(x, G - (k % 2) * 40, 0.66, P_(m, { focus: k === 2 ? 'mm' : null, eyes: am ? 'open' : 'happy', mouth: am ? 'frown' : 'smile', brows: am ? -0.7 : 0, arms: am ? ['cross', 'cross'] : ['wave', 'down'] }));
      const hy = G - (k % 2) * 40 - 300; cbShape(cbP.rr(x - 70, hy - 30, 140, 56, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('MARIA', x, hy + 12, 30, { color: '#c4302a', stroke: 0 }); });
    if (am) n1Cloud(540, 420, 1.3, '#5a5a6a');
  });
  if (lt > tD - 0.1 && lt < tT) { const v = Math.round(12000000 * EZ.o3(clamp((lt - tD + 0.1) / 1.0))); fx(() => { const k = inK(lt, tD - 0.1, 0.3); ctx.save(); ctx.translate(540, 640); ctx.scale(k, k); cbShape(cbP.rr(-360, -80, 720, 150, 30), '#2b2b30', { flat: true, shade: 0, lw: 7 }); cbText(v.toLocaleString('pt-BR'), 0, 28, 84, { color: '#ffd23f', stroke: 0 }); ctx.restore(); }); }
  if (lt > tT) fx(() => cbStamp('TODAS AMARGAS', 540, 660, 70, clamp((lt - tT) / 0.25), '#e0403a', -0.08));
});
// ================================================================ 8 «José é "Deus vai dar mais um".»
// a maternity ward window: the nurse shows baby José to the proud dad behind the glass; on «mais um» a stork flies in
// with ANOTHER bundle; the dad's jaw drops
scene('jose1', { mv: 'trackL', z1: 0.88, ty: 920, amt: 1.0 }, (p, lt) => {
  const tD = cue(p, 'Deus'), tM = cue(p, 'mais');
  pl(0.4, () => { s5Grad(['#e8f6f8', '#d8eef2', '#c8e4ea']); cbShape(cbP.rr(160, 380, 760, 560, 12), '#bfe8f0', { flat: true, shade: 0, lw: 8 }); for (let i = 0; i < 3; i++) { cbShape(cbP.rr(220 + i * 230, 760, 170, 90, 30), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbBaby(305 + i * 230, 760, 0.35, { blanket: ['#ff9fb5', '#7ec8f2', '#ffd23f'][i], eyes: 'closed' }); }
    cbShape(cbP.rr(380, 240, 320, 100, 14), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('BERÇÁRIO', 540, 308, 48, { color: '#2f8f8a', stroke: 0 }); });
  pl(1, () => {
    s5Ground(1240, '#d8e4e8', '#b8c8cc', { tiles: '#a8b8bc' });
    hum(700, 1150, 0.82, P_(C2.nurse, { focus: 'nur', eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], flip: true, noShadow: true, hold: (hx, hy) => cbBaby(hx - 10, hy - 30, 0.55, { blanket: '#7ec8f2', eyes: 'happy' }) }));
    // the glass in front of the nurse
    ctx.save(); ctx.globalAlpha = 0.25; cbShape(cbP.rr(140, 400, 800, 760, 10), '#e8fbff', { flat: true, shade: 0, line: false }); ctx.restore(); cbShape(cbP.rr(120, 1150, 840, 50, 6), '#ffffff', { flat: true, shade: 0, lw: 6 });
    hum(300, G + 60, 0.95, P_(C2.dadJose, { focus: 'dj', eyes: lt > tM ? 'wide' : 'happy', mouth: lt > tM ? 'o' : 'grin', arms: lt > tM ? ['up', 'up'] : ['hip', 'wave'] }));
    if (lt > tM - 0.4) { const u = EZ.o3(clamp((lt - tM + 0.4) / 0.8)), sx = lerp(1300, 760, u), sy = lerp(300, 520, u); ctx.save(); ctx.translate(sx, sy);
      cbShape(cbP.ell(0, 0, 90, 46), '#ffffff', { bb: [-46, 46], shade: 6, lw: 5 }); cbShape(cbP.poly([[-80, -10], [-170, -30], [-80, 10]]), '#ffb02e', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-70, -40, 30, 30), '#ffffff', { flat: true, shade: 0, lw: 4 });
      const fl = Math.sin(lt * 14) * 50; cbShape(cbP.poly([[-20, -20], [40, -110 - fl], [80, -10]]), '#f2f2f2', { flat: true, shade: 0, lw: 4 }); cbLine([[-120, 0], [-120, 70]], { w: 4 }); cbShape(cbP.ell(-120, 100, 46, 34), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbBaby(-120, 120, 0.4, { blanket: '#ffd23f', eyes: 'happy' }); ctx.restore(); }
  });
  if (lt > tM) fx(() => { const k = inK(lt, tM, 0.35); bigText('+1', 540, 640, 150, k, { color: '#ffd23f', rot: -0.05 }); });
  sign('JOSÉ', '= MAIS UM', lt, tM - 0.05);
});
// ================================================================ 9 «E deu mesmo: o Brasil tem mais de cinco milhões de Josés.»
// a carnival street: a bloco of Zés dancing behind a little trio truck, everyone with a «ZÉ» tag; counter runs
scene('jose2', { mv: 'orbitL', z1: 0.8, ty: 940, amt: 1.3 }, (p, lt) => {
  const tB = cue(p, 'Brasil'), tC = cue(p, 'cinco');
  pl(0.12, () => { n1Sky('#ff9f6a', '#ffd08a', '#fff0c0'); s5Sun(880, 360, 90, lt, '#fff6c0'); });
  pl(0.4, () => { for (let i = 0; i < 9; i++) { const x = -300 + i * 200, h = 340 + (i % 3) * 90; cbShape(cbP.rr(x, 1060 - h, 180, h, 4), ['#3a9a6a', '#ffd23f', '#5bc0ff', '#ff7f6a'][i % 4], { bb: [1060 - h, 1060], shade: 6, lw: 4 }); for (let k = 0; k < 2; k++) cbShape(cbP.rr(x + 30 + k * 80, 1060 - h + 50, 50, 70, 4), '#ffffff', { flat: true, shade: 0, lw: 3 }); }
    for (let i = 0; i < 14; i++) { const x = -200 + i * 110; cbLine([[x, 520], [x + 110, 540]], { w: 3, c: '#2b2b30' }); cbShape(cbP.poly([[x + 20, 522], [x + 60, 526], [x + 40, 580]]), ACCENTS[i % 6], { flat: true, shade: 0, lw: 3 }); } });
  pl(0.7, () => { for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) svCrowdDot(-120 + i * 170 + (r % 2) * 80, 1080 + r * 50 + hop1(lt + i, 8, 8), 0.42 + r * 0.04, i + r * 3); });
  pl(1, () => {
    s5Ground(1250, '#8a8a90', '#6a6a74', { stones: '#9a9aa4' });
    [[150, 0], [330, 1], [540, 2], [750, 3], [930, 4]].forEach(([x, i], k) => { const j = hop1(lt + k * 0.3, 18, 7);
      hum(x, G - (k % 2) * 40, 0.66, P_(C1.villager(i), { focus: k === 2 ? 'ze' : null, eyes: 'happy', mouth: 'grin', arms: k % 2 ? ['cheer', 'cheer'] : ['wave', 'up'], jump: j }));
      const hx = x, hy = G - (k % 2) * 40 + j - 300; cbShape(cbP.rr(hx - 52, hy - 30, 104, 56, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('ZÉ', hx, hy + 12, 36, { color: '#c4302a', stroke: 0 }); });
  });
  pl(1.8, () => { for (let i = 0; i < 16; i++) { const R = RNG('cf' + i), x = R.r(-100, 1180), y = mod(R.r(0, 2000) + lt * 300, 2200) - 200; ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 3 + i); cbShape(cbP.rr(-14, -8, 28, 16, 3), ACCENTS[i % 6], { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } });
  if (lt > tC - 0.1) { const v = Math.round(5000000 * EZ.o3(clamp((lt - tC + 0.1) / 1.0))); fx(() => { const k = inK(lt, tC - 0.1, 0.3); ctx.save(); ctx.translate(540, 640); ctx.scale(k, k); cbShape(cbP.rr(-330, -80, 660, 150, 30), '#2b2b30', { flat: true, shade: 0, lw: 7 }); cbText(v.toLocaleString('pt-BR'), 0, 28, 84, { color: '#ffd23f', stroke: 0 }); ctx.restore(); cbText('JOSÉS', 540, 790, 56, { color: '#ffffff', stroke: 12 }); }); }
  else if (lt > tB - 0.1) fx(() => s4Tag('BRASIL', 540, 730, inK(lt, tB - 0.1, 0.3), '#9be37a'));
});
// ================================================================ 10 «Ou seja… todos vieram de brinde.»
// a supermarket aisle: a promo shelf «LEVE 2, PAGUE 1» — a cereal-style box with a baby José in the window; BRINDE
scene('jose3', { mv: 'dollyIn', z1: 0.95, ty: 940, amt: 1.2 }, (p, lt) => {
  const tB = cue(p, 'brinde');
  pl(0.4, () => { s5Grad(['#f6f8ff', '#e8eef8', '#d8e0ee']); for (let s = 0; s < 2; s++) s4Shelf(220 + s * 640, 1000, 420, 3, (x, y) => { for (let i = 0; i < 4; i++) cbShape(cbP.rr(-190 + i * 95, y - 120, 80, 120, 6), ACCENTS[(i + s) % 6], { flat: true, shade: 0, lw: 3.5 }); });
    cbShape(cbP.rr(300, 470, 480, 110, 14), '#e0403a', { flat: true, shade: 0, lw: 5 }); cbText('LEVE 2, PAGUE 1', 540, 542, 50, { color: '#ffffff', stroke: 0 }); });
  pl(1, () => {
    s5Ground(1220, '#e8e8f0', '#c8c8d4', { tiles: '#b8b8c8' });
    // the promo box with a baby in the window, a gift bow on top
    const pop = clamp((lt - tB + 0.3) / 0.3), wob = Math.sin(lt * 14) * 0.03 * (1 - pop);
    ctx.save(); ctx.translate(540, 1200); ctx.rotate(wob); cbFloorShadow(0, 0, 220, 30, 0.3);
    cbShape(cbP.rr(-200, -520, 400, 520, 16), '#ffd23f', { bb: [-520, 0], shade: 10, lw: 6 }); cbText('JOSÉ', 0, -440, 70, { color: '#c4302a', stroke: 10 });
    cbShape(cbP.rr(-130, -380, 260, 240, 20), '#bfe8f0', { flat: true, shade: 0, lw: 5 }); cbBaby(0, -240, 0.75 + 0.1 * pop, { blanket: '#7ec8f2', eyes: pop > 0.5 ? 'happy' : 'open', mouth: 'grin', bow: '#e0403a' }); focusAt(0, -300, 140, 'box');
    cbShape(cbP.rr(-200, -110, 400, 80, 6), '#e0403a', { flat: true, shade: 0, lw: 4 }); cbText('GRÁTIS', 0, -54, 46, { color: '#ffffff', stroke: 0 }); ctx.restore();
    hum(170, G + 40, 0.75, P_(C1.villager(1), { focus: null, eyes: lt > tB ? 'wide' : 'open', mouth: lt > tB ? 'o' : 'smile', arms: lt > tB ? ['up', 'up'] : ['hold', 'down'], hold: lt > tB ? null : (hx, hy) => cbShape(cbP.rr(hx - 50, hy - 20, 100, 70, 8), '#5bc0ff', { flat: true, shade: 0, lw: 4 }) }));
    if (pop > 0.9) n1Spark(540, 940, lt, 8, 260);
  });
  pl(1.6, () => { cbShape(cbP.rr(700, 1500, 500, 400, 20), '#8a8a98', { bb: [1500, 1900], shade: 8, lw: 6 }); for (let k = 0; k < 4; k++) cbLine([[720, 1540 + k * 80], [1180, 1540 + k * 80]], { w: 5, c: '#5a5a68' }); });
  if (lt > tB) fx(() => cbStamp('BRINDE', 540, 760, 96, clamp((lt - tB) / 0.25), '#e0403a', -0.12));
  sign('JOSÉ', '= BRINDE', lt, tB);
});
