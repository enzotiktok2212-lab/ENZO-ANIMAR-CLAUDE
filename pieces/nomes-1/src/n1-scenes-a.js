// =====================================================================
//  SCENES «Nomes 1» — part A: Maria (hook) → «o que passa a perna» → José → João.
//  One place per scene (never the same one twice in a row), drawn in depth layers pl(k, …) so the camera can travel
//  through it (src/n1-cam.js). Everyone DOES something on the word the voice says.
// =====================================================================
Object.assign(BADGE, { mariaLimao: 1, mariaAmarga: 1, naoSouEu: 1, jose1: 2, jose2: 2, jose3: 2, joao1: 3, joao2: 3 });
const tk = (lt, a = 0.5, f = 7) => (mod(lt * f, 1) < a ? 'o' : 'grin');   // talking mouth
const hop1 = (lt, a = 10, f = 6) => -Math.abs(Math.sin(lt * f)) * a;
const sw1 = (lt, a = 0.25, f = 10) => Math.sin(lt * f) * a;
// sky + far hills + village roofs, shared building blocks of the outdoor sets
function n1Sky(top, mid, bot) { s5Grad([top, mid, bot]); }
function n1Roofs(y, n, seed, c1 = '#e8d8c0', c2 = '#c4553a', s = 1) { const R = RNG('rf' + seed); for (let i = 0; i < n; i++) { const x = -500 + i * (2100 / n) + R.r(-30, 30), w = R.r(150, 230) * s, h = R.r(120, 200) * s;
  cbShape(cbP.rr(x, y - h, w, h, 4), cbTone(c1, R.r(-0.08, 0.06)), { bb: [y - h, y], shade: 6, lw: 4 });
  cbShape(cbP.poly([[x - 16, y - h], [x + w / 2, y - h - 80 * s], [x + w + 16, y - h]]), cbTone(c2, R.r(-0.1, 0.05)), { flat: true, shade: 0, lw: 4 });
  for (let k = 0; k < 2; k++) cbShape(cbP.rr(x + 24 + k * (w - 72), y - h + 34, 26 * s + 6, 34 * s + 6, 3), '#5a4a6a', { flat: true, shade: 0, lw: 3 }); } }
function n1Awning(x, y, w, c1, c2, lt) { const n = Math.round(w / 70); for (let i = 0; i < n; i++) { const sw = Math.sin(lt * 2 + i) * 4; cbShape(cbP.poly([[x + i * w / n, y], [x + (i + 1) * w / n, y], [x + (i + 1) * w / n, y + 70 + sw], [x + (i + 0.5) * w / n, y + 92 + sw], [x + i * w / n, y + 70 + sw]]), i % 2 ? c1 : c2, { flat: true, shade: 0, lw: 4 }); } }
function n1Crate(x, y, w, h, c = '#b07a44', fruit) { cbShape(cbP.rr(x - w / 2, y - h, w, h, 6), c, { bb: [y - h, y], shade: 6, lw: 4.5 }); for (let k = 1; k < 3; k++) cbLine([[x - w / 2 + 8, y - h * k / 3], [x + w / 2 - 8, y - h * k / 3]], { w: 3, c: cbTone(c, -0.3) });
  if (fruit) { const R = RNG('fr' + x); for (let i = 0; i < 9; i++) { const fx = x + R.r(-w / 2 + 26, w / 2 - 26), fy = y - h - R.r(0, 34); cbShape(cbP.ell(fx, fy, 24, 21), fruit, { bb: [fy - 21, fy + 21], shade: 4, lw: 3.5 }); } } }

// ================================================================ 1 «Se o seu nome é Maria…»
// morning fruit market: we push THROUGH the hanging lemons to Maria, who bites one on «Maria» and makes a sour face
scene('mariaLimao', { mv: 'pushThru', z1: 0.9, ty: 900, amt: 1.1 }, (p, lt) => {
  const tM = cue(p, 'Maria');
  pl(0.12, () => { n1Sky('#7ec8f2', '#c8ecff', '#ffe8c8'); s5Sun(860, 300, 70, lt, '#fff2b0'); s5Clouds(lt, 380, 3); });
  pl(0.4, () => { n1Roofs(1000, 9, 'm1', '#f2e2c8', '#d0603a', 0.9); s5Haze(1000, 260, '#fff2dc', 0.4); });
  pl(0.7, () => { for (const [x, c1, c2] of [[-260, '#ffffff', '#3f8f5a'], [1060, '#ffffff', '#2f6fb3']]) { cbShape(cbP.rr(x, 760, 300, 420, 6), '#c49a6a', { bb: [760, 1180], shade: 8, lw: 5 }); n1Awning(x - 20, 700, 340, c1, c2, lt); n1Crate(x + 150, 1180, 260, 90, '#a8743f', ['#ff8a2a', '#e0403a'][x > 0 ? 1 : 0]); }
    for (let i = 0; i < 4; i++) svCrowdDot(120 + i * 260, 1210, 0.55, i); });
  pl(1, () => {
    s5Ground(1240, '#d8c4a0', '#b8a07a', { stones: '#e8d8b8' });
    // Maria's stall: counter of lemons behind her, awning above
    cbShape(cbP.rr(140, 1020, 800, 230, 8), '#a8743f', { bb: [1020, 1250], shade: 8, lw: 5 }); n1Awning(110, 560, 860, '#ffe14a', '#ffffff', lt);
    cbLine([[140, 600], [140, 1250]], { w: 14, c: '#6a4a2a' }); cbLine([[940, 600], [940, 1250]], { w: 14, c: '#6a4a2a' });
    n1Crate(300, 1020, 240, 80, '#b07a44', '#ffe14a'); n1Crate(780, 1020, 240, 80, '#b07a44', '#9be37a');
    const bit = lt > tM - 0.05, sour = lt > tM + 0.1;
    hum(540, G, 0.92, P_(C1.maria, { focus: 'maria', eyes: sour ? 'closed' : 'happy', mouth: sour ? 'wavy' : (bit ? 'o' : 'smile'), brows: sour ? -0.5 : 0, red: sour ? 0.25 : 0, arms: ['hip', bit ? [2.25, -1.85] : 'hold'],
      hold: (hx, hy) => n1Lemon(hx, hy - 10, 0.85, bit ? 1 : 0), jump: sour ? Math.sin(lt * 50) * 3 : 0 }));
    if (sour) fx(() => { bigText('AZEDO!', 540, 760, 74, inK(lt, tM + 0.1, 0.2), { color: '#ffe14a', rot: -0.06 }); });
  });
  // hanging lemons and leaves right in front of the lens: the push goes through them
  pl(1.9, () => { for (const [x, y] of [[90, 420], [990, 520], [210, 1640], [900, 1720]]) { cbLine([[x, -200], [x, y - 40]], { w: 6, c: '#5a3a26' }); n1Lemon(x, y, 1.6, 0); s5FrontLeaves(x < 540 ? -1 : 1, y - 60, 0.7, '#4f8f2c'); } });
  sign('MARIA', null, lt, tM - 0.1);
});
// ================================================================ 2 «…você é amarga.»
// she walks down a narrow lane under her own little rain cloud; neighbours at doors step back, a cat hisses
scene('mariaAmarga', { mv: 'trackL', z1: 0.85, ty: 900, amt: 1.2 }, (p, lt) => {
  const tA = cue(p, 'amarga');
  pl(0.15, () => n1Sky('#9ab8d8', '#c8d8e8', '#e8e0d0'));
  pl(0.55, () => { n1Roofs(1050, 10, 'm2', '#e8dcc8', '#9a5a3a', 1.1); });
  pl(1, () => {
    s5Ground(1230, '#a89a88', '#7a6a5a', { stones: '#b8aa98' });
    // doors along the lane with neighbours who step back
    [[120, 0, -1], [960, 1, 1]].forEach(([x, i, sd]) => { cbShape(cbP.rr(x - 120, 800, 240, 430, [110, 110, 0, 0]), '#6a4a3a', { bb: [800, 1230], shade: 8, lw: 5 });
      hum(x - sd * (lt > tA ? 40 : 0), 1225, 0.72, P_(C1.villager(i + 2), { focus: 'n' + i, eyes: lt > tA ? 'wide' : 'open', mouth: lt > tA ? 'o' : 'flat', arms: lt > tA ? ['up', 'up'] : ['down', 'hip'], flip: sd > 0, lean: lt > tA ? -sd * 0.12 : 0 })); });
    const x = 540 + lt * 20;
    hum(x, G, 0.92, P_(C1.maria, { focus: 'maria', eyes: 'open', brows: -0.7, mouth: 'frown', walk: 0.9, arms: ['cross', 'cross'] }));
    // her own grey cloud, raining only on her
    n1Cloud(x, 380 + Math.sin(lt * 3) * 10, 1.1, '#5a5a6a'); n1Rain(lt, x - 130, x + 130, 440, 1300, 20);
    if (lt > tA) n1Bolt(x + 40, 520, 0.6, lt < tA + 0.25 ? 1 : 0.0);
  });
  pl(1.7, () => { cbShape(cbP.rr(-200, 300, 170, 1800, 8), '#7a5a4a', { bb: [300, 2100], shade: 10, lw: 6 }); cbShape(cbP.rr(1080, 200, 180, 1900, 8), '#7a5a4a', { bb: [200, 2100], shade: 10, lw: 6 }); });
  if (lt > tA - 0.05) fx(() => cbStamp('AMARGA', 540, 650, 96, clamp((lt - tA + 0.05) / 0.25), '#e0403a', -0.1));
  sign('MARIA', '= AMARGA', lt, tA - 0.05);
  flashOver(lt, tA, 0.2, 0.6);
});
// ================================================================ 3 «E não sou eu que tô dizendo: é o que o seu nome significa.»
// an old library: the camera comes DOWN the tall bookshelves to the scholar, who raises his hands («not me!») then
// opens the huge book: «MARIA — do hebraico MAR = amargo»
scene('naoSouEu', { mv: 'craneDown', z1: 0.95, ty: 900, amt: 0.8 }, (p, lt) => {
  const tN = cue(p, 'não'), tS = cue(p, 'significa');
  pl(0.3, () => { s5Grad(['#3a2a24', '#5a3e30', '#7a5640']); for (let k = 0; k < 2; k++) { cbShape(cbP.rr(-100 + k * 1000, 200, 240, 600, [120, 120, 0, 0]), '#ffe8b0', { flat: true, shade: 0, lw: 6 }); cbRays(20 + k * 1000, 300, 900, 1400, 0.18, 0.08); } });
  pl(0.65, () => { for (let c = 0; c < 6; c++) { const x = -250 + c * 290; cbShape(cbP.rr(x, -300, 270, 1550, 6), '#5a3a26', { bb: [-300, 1250], shade: 10, lw: 5 });
    for (let r = 0; r < 8; r++) { const y = -120 + r * 175; cbShape(cbP.rr(x + 10, y, 250, 16, 4), '#7a4a2a', { flat: true, shade: 0, lw: 3 }); const R = RNG('bk' + c + r); let bx = x + 16; while (bx < x + 240) { const bw = R.r(18, 34), bh = R.r(90, 150); s4Book(bx, y, bh, ['#c4302a', '#2f4f8f', '#3f8f5a', '#e0a42a', '#7a3a8a'][Math.floor(R.r(0, 5))]); bx += bw + 2; } } } });
  pl(1, () => {
    s5Ground(1250, '#6a4a34', '#4a3424', { planks: true });
    // the lectern with the big book
    cbShape(cbP.poly([[560, 1250], [640, 1000], [800, 1000], [880, 1250]]), '#6a3a1e', { bb: [1000, 1250], shade: 8, lw: 5 });
    const open = clamp((lt - tS + 0.4) / 0.4);
    ctx.save(); ctx.translate(720, 985); cbShape(cbP.rr(-230, -120, 460, 150, 12), '#7a1f2a', { flat: true, shade: 0, lw: 6 });
    if (open > 0) { ctx.scale(1, Math.max(0.05, open)); cbShape(cbP.rr(-220, -330, 440, 330, 10), '#fbf3dc', { bb: [-330, 0], shade: 6, lw: 5 }); cbLine([[0, -330], [0, 0]], { w: 4, c: '#c8b890' });
      cbText('MARIA', -110, -230, 50, { color: '#2b2b30', stroke: 0 }); cbText('MAR =', 110, -230, 48, { color: '#7a1f2a', stroke: 0 }); cbText('AMARGO', 110, -170, 40, { color: '#7a1f2a', stroke: 0 }); focusAt(0, -200, 120, 'book'); }
    ctx.restore();
    const not = lt > tN && lt < tS - 0.3;
    hum(400, G, 0.92, P_(C1.scholar, { focus: 'sch', eyes: not ? 'closed' : 'open', mouth: tk(lt), brows: not ? 0.3 : 0, arms: not ? ['shrug', 'shrug'] : ['hip', lt > tS ? 'point' : 'down'] }));
    s3Candle(980, 1000, 1.0, lt, 1);
  });
  pl(1.6, () => { s3Candle(80, 1900, 1.9, lt, 2); cbShape(cbP.rr(-200, 1600, 600, 600, 20), '#4a2a1a', { flat: true, shade: 0, lw: 6 }); });
  s5Dust(lt, 100, 980, 300, 1200, 26);
  if (lt > tN && lt < tS - 0.3) fx(() => bigText('NÃO SOU EU!', 540, 700, 66, inK(lt, tN, 0.2), { color: '#ffffff', rot: -0.03 }));
});
// ================================================================ 4 «E isso nem é o pior.»
// the village square goes dark: storm clouds roll in, a bolt strikes the bell tower, the villagers gasp and huddle
scene('nemPior', { mv: 'dollyIn', z1: 0.9, ty: 940, amt: 1.3, tin: 'zoomThru' }, (p, lt) => {
  const tP = cue(p, 'pior');
  pl(0.12, () => { n1Sky('#2a2a40', '#4a4a68', '#7a7090'); for (let i = 0; i < 5; i++) n1Cloud(-100 + i * 300 + Math.sin(lt + i) * 30, 260 + (i % 2) * 90, 1.4, i % 2 ? '#3a3a52' : '#46465e'); });
  pl(0.45, () => { cbShape(cbP.rr(420, 420, 240, 640, 6), '#b8a898', { bb: [420, 1060], shade: 10, lw: 5 }); cbShape(cbP.poly([[400, 430], [540, 260], [680, 430]]), '#7a3a2a', { flat: true, shade: 0, lw: 5 }); s3Bell(540, 560, 0.8, lt);
    n1Roofs(1080, 10, 'm4', '#c8bca8', '#7a4a3a', 0.95); if (lt > tP - 0.2) n1Bolt(600, 300, 1.3, lt < tP + 0.25 ? 1 : 0); });
  pl(1, () => {
    s5Ground(1220, '#8a8a90', '#5a5a64', { stones: '#9a9aa4' });
    const sc = lt > tP - 0.1;
    [[200, 0], [400, 1], [680, 3], [880, 5]].forEach(([x, i], k) => hum(x + (sc ? (k < 2 ? 30 : -30) : 0), G - (k % 2) * 30, 0.8, P_(C1.villager(i), { focus: 'vp' + k, eyes: sc ? 'wide' : 'open', mouth: sc ? 'o' : 'flat', arms: sc ? ['up', 'up'] : ['down', 'down'], flip: k >= 2, jump: sc ? Math.sin(lt * 40 + k) * 3 : 0 })));
  });
  n1Rain(lt, -100, 1180, -200, 1500, 40);
  flashOver(lt, tP - 0.15, 0.3, 0.85);
  if (lt > tP) fx(() => bigText('NEM É O PIOR!', 540, 700, 72, inK(lt, tP, 0.22), { color: '#ffe14a', rot: 0.03 }));
});
// ================================================================ 5 «Tem um nome aqui que significa "o que passa a perna"…»
// a busy fair lane: a hooded stranger leans on a post, sticks his foot out on «perna», the egg-seller trips and the eggs fly
scene('passaPerna', { mv: 'orbitR', z1: 0.85, ty: 920, amt: 1.1 }, (p, lt) => {
  const tPa = cue(p, 'passa'), tPe = cue(p, 'perna');
  pl(0.15, () => { n1Sky('#ffb070', '#ffd6a0', '#fff0d0'); s5Sun(200, 420, 90, lt, '#fff0b0'); });
  pl(0.4, () => { for (let i = 0; i < 7; i++) { const x = -300 + i * 280; cbShape(cbP.poly([[x, 1080], [x + 120, 760], [x + 240, 1080]]), i % 2 ? '#e8d0a0' : '#d8805a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[x + 100, 760], [x + 120, 700], [x + 140, 760]]), '#e0403a', { flat: true, shade: 0, lw: 3 }); } });
  pl(0.7, () => { for (let i = 0; i < 6; i++) svCrowdDot(-60 + i * 240, 1180, 0.6, i + 3); cbLine([[-300, 640], [1400, 700]], { w: 4, c: '#5a3a26' }); for (let i = 0; i < 12; i++) cbShape(cbP.poly([[-260 + i * 140, 646 + i * 4], [-200 + i * 140, 650 + i * 4], [-230 + i * 140, 710 + i * 4]]), ACCENTS[i % 6], { flat: true, shade: 0, lw: 3 }); });
  pl(1, () => {
    s5Ground(1220, '#d8b888', '#b89868', { pebbles: '#a88a5a' });
    cbShape(cbP.rr(260, 760, 34, 470, 6), '#6a4a2a', { bb: [760, 1230], shade: 5, lw: 4 });
    const foot = lt > tPe - 0.35;
    hum(330, G, 0.9, P_(C1.tiagoHood, { focus: 'hood', eyes: 'happy', mouth: foot ? 'grin' : 'smile', brows: -0.4, arms: ['cross', 'cross'], lean: foot ? -0.12 : -0.05, flip: false }));
    if (foot) cbShape(cbP.smooth([[380, G - 40], [470, G - 30], [520, G - 12], [470, G + 4], [380, G - 6]]), '#2b2b30', { flat: true, shade: 0, lw: 4.5 });
    // the egg-seller walks in from the right, trips on the foot, falls flat; the eggs fly
    const u = clamp(lt / (tPe + 0.05)), fall = clamp((lt - tPe) / 0.35), x = lerp(980, 620, u);
    hum(x + fall * 40, G - (fall > 0 ? 0 : 0), 0.9, P_(C1.villager(1), { focus: 'egg', eyes: fall > 0 ? 'wide' : 'happy', mouth: fall > 0 ? 'shout' : 'smile', walk: fall > 0 ? 0 : 1.1, arms: fall > 0 ? ['up', 'up'] : ['hold', 'hold'], flip: true, lean: -fall * 1.35, jump: -fall * 60 * Math.sin(fall * Math.PI) }));
    if (fall <= 0) cbShape(cbP.ell(x - 60, G - 360, 70, 34), '#c8a46a', { bb: [G - 394, G - 326], shade: 5, lw: 4 });
    for (let i = 0; i < 6; i++) { const e = clamp((lt - tPe - 0.05) / 0.8); if (e <= 0) break; const ex = x - 60 + (i - 2.5) * 70 * e, ey = G - 380 - 380 * e + 700 * e * e; cbShape(cbP.ell(ex, Math.min(ey, G - 10), 22, 28), '#fff6e8', { flat: true, shade: 0, lw: 3.5 }); if (ey >= G - 10) cbShape(cbP.ell(ex, G - 6, 34, 10), '#ffd23f', { flat: true, shade: 0, lw: 2 }); }
  });
  pl(1.8, () => { cbShape(cbP.rr(1180, 600, 120, 1600, 10), '#7a4a2a', { bb: [600, 2200], shade: 10, lw: 6 }); for (let i = 0; i < 3; i++) cbShape(cbP.rr(-220, 1560 + i * 120, 260, 110, 10), '#c49a6a', { flat: true, shade: 0, lw: 5 }); });
  if (lt > tPe) fx(() => { bigText('TOMBO!', 540, 760, 70, inK(lt, tPe + 0.1, 0.2), { color: '#ffffff', rot: -0.05 }); });
  if (lt > tPa - 0.1) fx(() => s4Tag('QUAL NOME?', 540, 730, inK(lt, tPa - 0.1, 0.3), '#b89cff'));
});
// ================================================================ 6 «…e você com certeza conhece um.»
// today, a living room: three friends on the sofa glance at each other… and all point at the one in the hoodie
scene('conheceUm', { mv: 'trackR', z1: 0.85, ty: 920, amt: 1.0 }, (p, lt) => {
  const tC = cue(p, 'conhece');
  pl(0.5, () => { s5Grad(['#ffe2c4', '#ffd0b0', '#f2b890']); cbShape(cbP.rr(-300, 300, 1700, 900, 0), '#f6d4b4', { flat: true, shade: 0, lw: 0, line: false }); for (let i = 0; i < 3; i++) { cbShape(cbP.rr(-100 + i * 480, 420, 260, 200, 10), '#fffaf0', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-80 + i * 480, 440, 220, 160, 6), ['#7ec8f2', '#ffd23f', '#9be37a'][i], { flat: true, shade: 0, lw: 3 }); }
    cbShape(cbP.rr(820, 640, 300, 560, 10), '#3a6a4a', { bb: [640, 1200], shade: 8, lw: 5 }); cbShape(cbP.ell(970, 600, 150, 110), '#4f9a3a', { flat: true, shade: 0, lw: 5 }); });
  pl(1, () => {
    s5Ground(1200, '#c89060', '#a87048', { planks: true }); cbShape(cbP.ell(540, 1330, 520, 80), '#e0603a', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(60, 940, 960, 290, 60), '#5a6ab8', { bb: [940, 1230], shade: 10, lw: 6 }); cbShape(cbP.rr(20, 1050, 1040, 200, 50), '#6a7ac8', { bb: [1050, 1250], shade: 8, lw: 6 });
    const pt = lt > tC;
    [[250, 0], [540, 3], [830, 1]].forEach(([x, i], k) => { const look = Math.sin(lt * 5 + k * 2);
      hum(x, 1300, 0.78, P_(k === 1 ? C1.ze : C1.teen(i), { focus: 'f' + k, look: pt && k !== 1 ? (k === 0 ? 1 : -1) : look, eyes: k === 1 && pt ? 'wide' : 'open', mouth: k === 1 && pt ? 'o' : (pt ? 'grin' : 'flat'), brows: k !== 1 ? -0.4 : 0, noShadow: true,
        arms: pt && k !== 1 ? (k === 0 ? ['down', 'point'] : ['point', 'down']) : (k === 1 && pt ? ['shrug', 'shrug'] : ['hold', 'down']), flip: k === 2 })); });
    if (pt) fx(() => bigText('?!', 540, 640, 90, inK(lt, tC, 0.2), { color: '#ffe14a' }));
  });
  pl(1.6, () => { cbShape(cbP.rr(-200, 1640, 1480, 260, 30), '#8a5a3a', { bb: [1640, 1900], shade: 8, lw: 6 }); cbShape(cbP.ell(300, 1610, 80, 26), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(760, 1600, 60, 60), '#e0403a', { flat: true, shade: 0, lw: 4 }); });
});
// ================================================================ 7 «José é "Deus vai dar mais um".»
// a carpenter's workshop at sunrise: the parents hold baby José, a beam of light comes through the window and a
// golden «+1» floats down on «mais um»
scene('jose1', { mv: 'orbitL', z1: 0.88, ty: 920, amt: 1.0 }, (p, lt) => {
  const tD = cue(p, 'Deus'), tM = cue(p, 'mais');
  pl(0.4, () => { s5Grad(['#6a4a30', '#8a6440', '#a8804e']); for (let i = 0; i < 8; i++) cbShape(cbP.rr(-300 + i * 230, 200, 220, 1100, 4), i % 2 ? '#8a6440' : '#7e5a3a', { flat: true, shade: 0, lw: 3 });
    cbShape(cbP.rr(380, 260, 320, 300, 10), '#ffe8a0', { flat: true, shade: 0, lw: 8 }); cbLine([[540, 260], [540, 560]], { w: 8 }); cbLine([[380, 410], [700, 410]], { w: 8 });
    for (let i = 0; i < 6; i++) { cbLine([[-200 + i * 70, 380], [-200 + i * 70, 520]], { w: 6, c: '#5a3a26' }); } });
  pl(1, () => {
    s5Ground(1240, '#c8a070', '#a07a4a', { planks: true });
    cbShape(cbP.rr(700, 1080, 420, 170, 8), '#8a5a30', { bb: [1080, 1250], shade: 8, lw: 5 }); for (let i = 0; i < 4; i++) cbShape(cbP.ell(760 + i * 90, 1070, 30, 10), '#f2d8a8', { flat: true, shade: 0, lw: 2.5 });
    if (lt > tD - 0.3) { ctx.save(); ctx.globalAlpha = 0.45 * clamp((lt - tD + 0.3) / 0.4); ctx.globalCompositeOperation = 'screen'; cbShape(cbP.poly([[400, 260], [700, 260], [820, 1250], [260, 1250]]), '#fff2b0', { flat: true, shade: 0, line: false }); ctx.restore(); }
    hum(380, G, 0.9, P_(C1.carpenter, { focus: 'dad', eyes: lt > tM ? 'wide' : 'happy', mouth: lt > tM ? 'o' : 'smile', arms: ['hip', lt > tD ? 'up' : 'down'] }));
    hum(680, G, 0.88, P_(C1.mom, { focus: 'mom', eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], flip: true, hold: (hx, hy) => cbBaby(hx - 10, hy - 30, 0.55, { blanket: '#7ec8f2', eyes: 'happy' }) }));
  });
  pl(1.7, () => { cbShape(cbP.rr(-160, 1500, 520, 500, 14), '#7a4a2a', { bb: [1500, 2000], shade: 10, lw: 6 }); s4Hoe && cbLine([[150, 1500], [260, 1100]], { w: 16, c: '#6a4a2a' }); });
  s5Dust(lt, 260, 820, 300, 1200, 18, '#fff6c0');
  if (lt > tM) fx(() => { const k = inK(lt, tM, 0.35); bigText('+1', 540, lerp(520, 760, EZ.o3(clamp((lt - tM) / 0.5))), 150, k, { color: '#ffd23f', rot: -0.05 }); });
  sign('JOSÉ', '= MAIS UM', lt, tM - 0.05);
});
// ================================================================ 8 «E deu mesmo: o Brasil tem mais de cinco milhões de Josés.»
// a sunny Brazilian avenue: the camera rises over a sea of people, every one with a «ZÉ» name tag; the counter runs
scene('jose2', { mv: 'craneUp', z1: 0.8, ty: 940, amt: 1.3 }, (p, lt) => {
  const tB = cue(p, 'Brasil'), tC = cue(p, 'cinco');
  pl(0.12, () => { n1Sky('#3aa0f0', '#8ed0ff', '#e0f6ff'); s5Sun(880, 260, 70, lt, '#fff6c0'); s5Clouds(lt, 300, 3); });
  pl(0.35, () => { cbShape(cbP.smooth([[-400, 1000], [-100, 640], [120, 760], [300, 560], [500, 800], [900, 600], [1500, 1000]]), '#4f9a5a', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(260, 560, 14, 120, 3), '#e8e8e8', { flat: true, shade: 0, lw: 3 }); cbLine([[200, 600], [340, 600]], { w: 10, c: '#e8e8e8' });
    for (let i = 0; i < 9; i++) cbShape(cbP.rr(-300 + i * 190, 820 - (i % 3) * 80, 150, 260 + (i % 3) * 80, 6), ['#f2f2f2', '#ffd8a8', '#a8d8ff'][i % 3], { flat: true, shade: 0, lw: 4 }); });
  pl(0.7, () => { for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) svCrowdDot(-120 + i * 170 + (r % 2) * 80, 1060 + r * 50, 0.42 + r * 0.04, i + r * 3); });
  pl(1, () => {
    s5Ground(1250, '#e8e0d0', '#c8c0b0', { tiles: '#9a9080' });
    [[150, 0], [330, 1], [540, 2], [750, 3], [930, 4]].forEach(([x, i], k) => { const j = hop1(lt + k * 0.3, 14, 7);
      const h = hum(x, G - (k % 2) * 40, 0.66, P_(C1.villager(i), { focus: k === 2 ? 'ze' : 'z' + k, eyes: 'happy', mouth: 'grin', arms: k % 2 ? ['cheer', 'cheer'] : ['wave', 'down'], jump: j }));
      ctx.save(); const hx = x, hy = G - (k % 2) * 40 + j - 300; cbShape(cbP.rr(hx - 52, hy - 30, 104, 56, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('ZÉ', hx, hy + 12, 36, { color: '#c4302a', stroke: 0 }); ctx.restore(); });
  });
  pl(1.8, () => { for (const [x, c] of [[-40, '#2f9a3a'], [1120, '#ffd23f']]) { cbLine([[x, 2000], [x + 60, 600]], { w: 12, c: '#6a4a2a' }); cbShape(cbP.poly([[x + 60, 600], [x + 260, 640 + Math.sin(lt * 5) * 20], [x + 60, 760]]), c, { flat: true, shade: 0, lw: 5 }); } });
  if (lt > tC - 0.1) { const v = Math.round(5000000 * EZ.o3(clamp((lt - tC + 0.1) / 1.0))); fx(() => { const k = inK(lt, tC - 0.1, 0.3); ctx.save(); ctx.translate(540, 640); ctx.scale(k, k); cbShape(cbP.rr(-330, -80, 660, 150, 30), '#2b2b30', { flat: true, shade: 0, lw: 7 }); cbText(v.toLocaleString('pt-BR'), 0, 28, 84, { color: '#ffd23f', stroke: 0 }); ctx.restore(); cbText('JOSÉS', 540, 790, 56, { color: '#ffffff', stroke: 12 }); }); }
  else if (lt > tB - 0.1) fx(() => s4Tag('BRASIL', 540, 730, inK(lt, tB - 0.1, 0.3), '#9be37a'));
});
// ================================================================ 9 «Ou seja… todos vieram de brinde.»
// a toy-shop counter: a big gift box bounces, the lid pops and baby José pops out with a bow on his head; BRINDE stamp
scene('jose3', { mv: 'dollyIn', z1: 0.95, ty: 940, amt: 1.2 }, (p, lt) => {
  const tT = cue(p, 'todos'), tB = cue(p, 'brinde');
  pl(0.4, () => { s5Grad(['#ffd0e0', '#ffe4ee', '#fff4f8']); s4Shelf(220, 1000, 360, 3, (x, y) => { cbShape(cbP.rr(-140, y - 110, 90, 110, 8), '#5bc0ff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(40, y - 50, 50, 50), '#ff9f43', { flat: true, shade: 0, lw: 4 }); });
    s4Shelf(880, 1000, 360, 3, (x, y) => { cbShape(cbP.rr(-150, y - 100, 120, 100, 8), '#9be37a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(20, y - 130, 80, 130, 8), '#b89cff', { flat: true, shade: 0, lw: 4 }); }); });
  pl(1, () => {
    s5Ground(1180, '#e8a0b8', '#c87898', { tiles: '#b06888' });
    cbShape(cbP.rr(140, 1100, 800, 260, 12), '#7a4a6a', { bb: [1100, 1360], shade: 8, lw: 6 });
    const open = clamp((lt - tB + 0.3) / 0.3), wob = lt < tB - 0.3 ? Math.sin(lt * 22) * 0.06 : 0;
    ctx.save(); ctx.translate(540, 1100); ctx.rotate(wob); ctx.translate(-540, -1100);
    if (open > 0) { const up = EZ.back(open); ctx.save(); ctx.translate(540, 1000 - 140 * up); cbBaby(0, 0, 1.0, { blanket: '#7ec8f2', eyes: open >= 1 ? 'happy' : 'wide', mouth: 'grin', bow: '#ffd23f' }); ctx.restore(); focusAt(540, 900 - 140 * up, 70, 'baby'); }
    else focusAt(540, 950, 80, 'box');
    n1Gift(540, 1100, 1.1, open, '#e0403a', '#ffd23f'); ctx.restore();
    if (open > 0.9) n1Spark(540, 860, lt, 8, 220);
    // the shop clerk, delighted
    hum(150, G + 40, 0.75, P_(C1.villager(4), { focus: null, eyes: 'happy', mouth: lt > tB ? 'grin' : 'smile', arms: lt > tB ? ['cheer', 'cheer'] : ['hip', 'down'] }));
  });
  pl(1.6, () => { for (let i = 0; i < 7; i++) { const x = -60 + i * 190; cbLine([[x, -100], [x + 40, 160 + (i % 2) * 60]], { w: 3, c: '#2b2b30' }); cbShape(cbP.ell(x + 40, 200 + (i % 2) * 60, 46, 56), ACCENTS[i % 6], { bb: [140, 260], shade: 6, lw: 4 }); } });
  if (lt > tB) fx(() => cbStamp('BRINDE', 540, 760, 92, clamp((lt - tB) / 0.25), '#e0403a', -0.12));
  else if (lt > tT) fx(() => bigText('TODOS?', 540, 660, 72, inK(lt, tT, 0.2), { color: '#ffffff' }));
  sign('JOSÉ', '= BRINDE', lt, tB);
});
// ================================================================ 10 «João é "Deus perdoou".»
// inside a stone chapel: João whispers through the confessional grille; the priest's eyes go huge, he fans himself
scene('joao1', { mv: 'orbitR', z1: 0.9, ty: 920, amt: 1.0 }, (p, lt) => {
  const tP = cue(p, 'perdoou');
  pl(0.3, () => { s5Grad(['#3a3048', '#5a4a6a', '#7a6a8a']); s4StainedGlass(540, 820, 300, 560, lt); cbRays(540, 500, 1200, 1500, 0.22, 0.1);
    for (const x of [140, 940]) { cbShape(cbP.rr(x - 50, 200, 100, 1100, 6), '#8a7a9a', { bb: [200, 1300], shade: 10, lw: 5 }); } });
  pl(1, () => {
    s5Ground(1240, '#9a8a8a', '#6a5a5a', { tiles: '#5a4a4a' });
    // the confessional: two booths, a carved grille in between
    cbShape(cbP.rr(260, 640, 560, 600, [40, 40, 0, 0]), '#6a3a1e', { bb: [640, 1240], shade: 10, lw: 6 }); cbShape(cbP.poly([[240, 650], [540, 520], [840, 650]]), '#5a2a14', { flat: true, shade: 0, lw: 6 });
    cbShape(cbP.rr(500, 820, 80, 200, 6), '#3a2414', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 4; i++) cbLine([[508, 840 + i * 45], [572, 840 + i * 45]], { w: 4, c: '#c8a46a' });
    const shock = lt > tP;
    const pr = hum(700, G, 0.86, P_(C1.priest, { focus: 'pri', eyes: shock ? 'wide' : 'closed', mouth: shock ? 'o' : 'flat', arms: shock ? ['hip', [2.4, -1.4 + Math.sin(lt * 20) * 0.3]] : ['hold', 'hold'], flip: true, jump: shock ? -8 : 0 }));
    hum(360, G, 0.86, P_(C1.joao, { focus: 'joa', eyes: 'happy', mouth: mod(lt * 6, 1) < 0.5 ? 'o' : 'smile', arms: ['hold', [2.0, -2.3]], lean: 0.06 }));
    if (shock) s5Sweat(pr, lt);
  });
  pl(1.7, () => { cbShape(cbP.rr(-140, 1500, 1360, 140, 20), '#5a3a26', { bb: [1500, 1640], shade: 8, lw: 6 }); cbShape(cbP.rr(-140, 1640, 80, 400, 10), '#4a2a1a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(1060, 1640, 80, 400, 10), '#4a2a1a', { flat: true, shade: 0, lw: 5 }); });
  if (lt > tP) fx(() => s4Tag('PERDOADO!', 540, 730, inK(lt, tP, 0.3), '#9be37a'));
  sign('JOÃO', lt > tP ? '= DEUS PERDOOU' : null, lt, cue(p, 'João') - 0.1);
});
