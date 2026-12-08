// =====================================================================
//  SCENES «Nomes 1» — part D: the one nobody dares to tell → Cláudio (lame, the emperor) → Tiago unmasked →
//  Santiago/Iago/Jacó → Jacó trips Esaú → «cuidado com o seu amigo Tiago» → Maria «amada» → the question.
// =====================================================================
Object.assign(BADGE, { cla1: 10, cla2: 10, tiago1: 11, tiago2: 11, tiago3: 11, tiago4: 11, maria2: 1 });
function n1Laurel(g) { const [x, y] = g.head, r = g.r; for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + sd * (0.5 + i * 0.32); ctx.save(); ctx.translate(x + Math.cos(a) * r * 0.98, y - r * 0.15 + Math.sin(a) * r * 0.9); ctx.rotate(a + sd * 0.9); cbShape(cbP.ell(0, 0, r * 0.22, r * 0.1), '#5a9a3a', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } }
function n1Column(x, y, h, w = 90, c = '#f2ead8') { cbShape(cbP.rr(x - w / 2, y - h, w, h, 4), c, { bb: [y - h, y], shade: 10, lw: 5 }); for (let k = 1; k < 4; k++) cbLine([[x - w / 2 + k * w / 4, y - h + 30], [x - w / 2 + k * w / 4, y - 20]], { w: 3, c: cbTone(c, -0.2) }); cbShape(cbP.rr(x - w / 2 - 16, y - h - 30, w + 32, 34, 6), c, { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(x - w / 2 - 16, y - 24, w + 32, 30, 6), c, { flat: true, shade: 0, lw: 4 }); }
function n1Tent(x, y, s, c = '#e8d0a0', st = '#c4553a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.poly([[-240, 0], [-180, -260], [0, -340], [180, -260], [240, 0]]), c, { bb: [-340, 0], shade: 10, lw: 6 }); for (let i = -2; i <= 2; i++) cbLine([[i * 40, -330], [i * 96, -4]], { w: 8, c: st }); cbShape(cbP.poly([[-60, 0], [0, -180], [60, 0]]), '#5a3a26', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
// ================================================================ 31 «Mas o próximo… ninguém tem coragem de contar pra ele.»
// a Roman villa corridor: three servants peek round a column at a closed door marked CLÁUDIO, push each other
// forward («you go!»), sweating; a heartbeat thumps
scene('proximo', { mv: 'orbitR', z1: 0.86, ty: 900, amt: 1.0, tin: 'dissolve' }, (p, lt) => {
  const tN = cue(p, 'ninguém'), tC = cue(p, 'coragem');
  pl(0.4, () => { s5Grad(['#c87a4a', '#d8946a', '#e8b088']); cbShape(cbP.rr(-300, 300, 1700, 950, 0), '#e8c8a0', { flat: true, shade: 0, lw: 0, line: false }); for (let i = 0; i < 10; i++) cbShape(cbP.rr(-300 + i * 180, 300, 170, 60, 0), i % 2 ? '#c4302a' : '#2b2b30', { flat: true, shade: 0, lw: 2 });
    cbShape(cbP.rr(700, 600, 300, 640, [150, 150, 0, 0]), '#6a3a1e', { bb: [600, 1240], shade: 10, lw: 6 }); cbShape(cbP.rr(760, 760, 180, 60, 8), '#ffd23f', { flat: true, shade: 0, lw: 4 }); cbText('CLÁUDIO', 850, 802, 30, { color: '#2b2b30', stroke: 0 }); cbShape(cbP.ell(950, 960, 14, 14), '#ffd23f', { flat: true, shade: 0, lw: 3 }); });
  pl(1, () => {
    s5Ground(1240, '#e8d8b8', '#c8b898', { tiles: '#a89878' });
    const push = lt > tC - 0.2, beat = Math.max(0, Math.sin(lt * 9)) ** 8;
    [[150, 0], [330, 1], [500, 2]].forEach(([x, i], k) => { const pushed = push && k === 2;
      hum(x + (pushed ? 50 * Math.sin(lt * 5) ** 2 : 0), G, 0.82, P_(C1.roman(i), { focus: 'sv' + k, eyes: 'wide', mouth: k === 2 ? (pushed ? 'wavy' : 'flat') : 'flat', brows: 0.6, look: 1, lean: pushed ? 0.1 : -0.04,
        arms: k < 2 && push ? ['point', 'down'] : (k === 2 ? ['shrug', 'shrug'] : ['down', [2.3, -2.5]]), jump: beat * -4 })); });
    n1Column(620, 1240, 940, 110);
    for (const x of [150, 330, 500]) { const u = mod(lt * 1.6 + x, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(x + 40, 760 + u * 40, 8, 12), '#9fd4ff', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
  });
  pl(1.8, () => { n1Column(-60, 2200, 2000, 200); n1Column(1150, 2200, 2000, 200); });
  if (lt > tC - 0.2) fx(() => bigText('VAI VOCÊ!', 540, 740, 72, inK(lt, tC - 0.2, 0.2), { color: '#ffffff', rot: -0.04 }));
  else if (lt > tN - 0.1) fx(() => s4Tag('NINGUÉM TEM CORAGEM', 540, 730, inK(lt, tN - 0.1, 0.3), '#ff9f43'));
});
// ================================================================ 32 «Cláudio quer dizer manco.»
// a Roman street of columns: Cláudio limps along with a cane, a step and a hop; a dog trots beside him
scene('cla1', { mv: 'trackL', z1: 0.88, ty: 900, amt: 1.2 }, (p, lt) => {
  const tM = cue(p, 'manco');
  pl(0.12, () => n1Sky('#7ac0f0', '#c0e6ff', '#fff2dc'));
  pl(0.4, () => { s3Colosseum(900, 1080, 0.55); for (let i = 0; i < 6; i++) cbShape(cbP.rr(-300 + i * 220, 820, 200, 300, 4), '#f0dcc0', { flat: true, shade: 0, lw: 3 }); });
  pl(0.7, () => { for (let i = 0; i < 7; i++) n1Column(-300 + i * 280, 1180, 560, 70); cbShape(cbP.rr(-360, 580, 2000, 60, 4), '#f2ead8', { flat: true, shade: 0, lw: 4 }); });
  pl(1, () => {
    s5Ground(1220, '#d8c8a8', '#b8a888', { stones: '#e8d8b8' });
    const step = Math.max(0, Math.sin(lt * 5)), x = 540 + Math.sin(lt * 1.2) * 20;
    hum(x, G, 0.92, P_(C1.claudio, { focus: 'cla', eyes: 'open', mouth: 'flat', brows: 0.3, lean: 0.08 * step - 0.03, jump: -step * 16, walk: 0.5, arms: ['swing', 'hold'], hold: (hx, hy) => { cbLine([[hx, hy], [hx + 30, G]], { w: 12, c: '#6a4a2a' }); cbShape(cbP.ell(hx, hy - 6, 18, 12), '#6a4a2a', { flat: true, shade: 0, lw: 3 }); } }));
    cbPuppy(x - 230, G, 0.7, lt, {});
  });
  pl(1.8, () => { n1Column(-80, 2200, 1900, 200); });
  if (lt > tM - 0.1) fx(() => cbStamp('MANCO', 540, 760, 92, clamp((lt - tM + 0.1) / 0.25), '#e0403a', -0.1));
  sign('CLÁUDIO', lt > tM ? '= MANCO' : null, lt, 0.05);
});
// ================================================================ 33 «E o imperador Cláudio, de Roma… mancava de verdade.»
// the palace steps over Rome: the emperor in purple and laurels limps down the stairs; the senators gasp and catch him
scene('cla2', { mv: 'craneDown', z1: 0.86, ty: 900, amt: 1.1, tin: 'rise' }, (p, lt) => {
  const tI = cue(p, 'imperador'), tR = cue(p, 'Roma'), tV = cue(p, 'verdade');
  pl(0.12, () => { n1Sky('#f0a070', '#ffd0a0', '#fff0d0'); s5Sun(220, 520, 90, lt, '#fff0b0'); });
  pl(0.35, () => { s3Colosseum(300, 1000, 0.8); for (let i = 0; i < 10; i++) { const x = -260 + i * 170; cbShape(cbP.rr(x, 880 + (i % 3) * 30, 150, 160, 4), '#f0d8b8', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[x - 6, 880 + (i % 3) * 30], [x + 75, 840 + (i % 3) * 30], [x + 156, 880 + (i % 3) * 30]]), '#d06a4a', { flat: true, shade: 0, lw: 3 }); } });
  pl(0.7, () => { cbShape(cbP.rr(-200, 500, 1500, 60, 4), '#f6f0e0', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 8; i++) n1Column(-140 + i * 200, 1140, 580, 80, '#f6f0e0'); });
  pl(1, () => {
    for (let k = 0; k < 5; k++) cbShape(cbP.rr(-200, 1140 + k * 50, 1500, 54, 2), cbTone('#f2ead8', -k * 0.04), { bb: [1140 + k * 50, 1194 + k * 50], shade: 4, lw: 4 });
    s5Ground(1390, '#e8dcc0', '#c8bca0', { tiles: '#a89c80' });
    const step = Math.max(0, Math.sin(lt * 5)), wobble = lt > tV - 0.2;
    const em = hum(540, 1240 + step * 20, 0.9, P_(C1.emperor, { focus: 'emp', eyes: wobble ? 'wide' : 'happy', mouth: wobble ? 'o' : 'smile', lean: wobble ? 0.18 * Math.sin(lt * 7) : 0.05 * step, jump: -step * 12, arms: wobble ? ['up', 'shrug'] : ['wave', 'down'] }));
    n1Laurel(em);
    [[230, 0], [850, 2]].forEach(([x, i], k) => hum(x, G + 40, 0.8, P_(C1.roman(i), { focus: null, eyes: wobble ? 'wide' : 'open', mouth: wobble ? 'o' : 'smile', arms: wobble ? ['up', 'up'] : ['cheer', 'down'], flip: k === 1 })));
  });
  pl(1.8, () => { cbShape(cbP.rr(-260, 1700, 1600, 80, 10), '#f2ead8', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 9; i++) cbShape(cbP.rr(-220 + i * 170, 1780, 50, 300, 20), '#f2ead8', { flat: true, shade: 0, lw: 4 }); });
  if (lt > tV - 0.1) fx(() => bigText('DE VERDADE!', 540, 740, 74, inK(lt, tV - 0.1, 0.2), { color: '#ffe14a', rot: 0.04 }));
  else if (lt > tI - 0.1) fx(() => s4Tag(lt > tR ? 'IMPERADOR DE ROMA' : 'IMPERADOR', 540, 730, inK(lt, tI - 0.1, 0.3), '#b89cff'));
  sign('CLÁUDIO', '= MANCO', lt, -1);
});
// ================================================================ 34 «Agora, o que passa a perna: Tiago.»
// a night alley with one lamp: the hooded stranger from the fair steps into the light, pulls the hood back and winks
scene('tiago1', { mv: 'dollyIn', z1: 0.95, ty: 900, amt: 1.4, tin: 'zoomThru' }, (p, lt) => {
  const tP = cue(p, 'passa'), tT = cue(p, 'Tiago');
  pl(0.3, () => { s5Grad(['#1a1a34', '#2a2a48', '#3a3a5a']); s5Stars(40, 0.8); for (let i = 0; i < 6; i++) cbShape(cbP.rr(-300 + i * 300, 500 + (i % 2) * 120, 260, 800, 4), '#2e2e48', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 9; i++) { const R = RNG('w' + i); cbShape(cbP.rr(R.r(-250, 1300), R.r(600, 1000), 50, 70, 4), '#ffd27a', { flat: true, shade: 0, lw: 3 }); } });
  pl(1, () => {
    s5Ground(1240, '#4a4a5a', '#2a2a3a', { stones: '#5a5a6a' });
    cbLine([[860, 1240], [860, 420]], { w: 16, c: '#2b2b30' }); cbLine([[860, 430], [760, 430]], { w: 10, c: '#2b2b30' }); cbShape(cbP.rr(720, 430, 80, 90, 10), '#ffe8a0', { flat: true, shade: 0, lw: 5 });
    ctx.save(); ctx.globalAlpha = 0.35; ctx.globalCompositeOperation = 'screen'; cbShape(cbP.poly([[730, 520], [790, 520], [880, 1260], [380, 1260]]), '#ffe8a0', { flat: true, shade: 0, line: false }); ctx.restore();
    const un = lt > tT - 0.15, x = lerp(400, 560, EZ.o3(clamp(lt / 1.0)));
    const g = hum(x, G, 0.95, P_(un ? C1.tiago : C1.tiagoHood, { focus: 'tgo', eyes: un ? (mod(lt, 1) < 0.4 ? 'happy' : 'open') : 'open', mouth: un ? 'grin' : 'smile', brows: -0.4, arms: un ? ['hip', [2.6, -2.3]] : ['down', 'cross'], walk: lt < 1 ? 0.8 : 0 }));
    if (un) { const [hx, hy] = g.head; cbShape(cbP.smooth([[hx - g.r * 1.2, hy + g.r * 0.6], [hx - g.r * 1.1, hy + g.r * 1.3], [hx + g.r * 1.1, hy + g.r * 1.3], [hx + g.r * 1.2, hy + g.r * 0.6], [hx, hy + g.r * 1.0]]), '#2a2238', { flat: true, shade: 0, lw: 5 }); n1Spark(hx + 60, hy - 40, lt, 3, 50); }
  });
  pl(1.8, () => { cbShape(cbP.rr(-260, 200, 300, 2000, 6), '#22223a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(1080, 200, 300, 2000, 6), '#22223a', { flat: true, shade: 0, lw: 6 }); });
  if (lt > tT - 0.1) fx(() => { const k = inK(lt, tT - 0.1, 0.25); bigText('TIAGO!', 540, 740, 100, k, { color: '#b89cff', rot: -0.05 }); });
  else if (lt > tP - 0.1) fx(() => s4Tag('O QUE PASSA A PERNA…', 540, 730, inK(lt, tP - 0.1, 0.3), '#b89cff'));
  sign('TIAGO', null, lt, tT - 0.1);
});
// ================================================================ 35 «Santo Iago virou Santiago… e Iago vem de Jacó.»
// the pilgrims' road to the cathedral of Santiago: the camera travels with the walkers; a wooden signpost changes
// SANTO IAGO → SANTIAGO, then an arrow IAGO → JACÓ
scene('tiago2', { mv: 'trackR', z1: 0.84, ty: 900, amt: 1.3 }, (p, lt) => {
  const tV = cue(p, 'virou'), tJ = cue(p, 'Jacó');
  pl(0.12, () => { n1Sky('#8ac8f0', '#c8e8ff', '#fff6e0'); s5Clouds(lt, 340, 4); });
  pl(0.35, () => { cbShape(cbP.smooth([[-500, 1000], [0, 860], [600, 920], [1100, 840], [1700, 960], [1700, 1200], [-500, 1200]]), '#7ab05a', { flat: true, shade: 0, lw: 5 });
    ctx.save(); ctx.translate(920, 960); for (const sd of [-1, 1]) { cbShape(cbP.rr(sd * 90 - 40, -360, 80, 360, 4), '#d8c098', { bb: [-360, 0], shade: 6, lw: 4 }); cbShape(cbP.poly([[sd * 90 - 50, -360], [sd * 90, -450], [sd * 90 + 50, -360]]), '#8a7a6a', { flat: true, shade: 0, lw: 4 }); } cbShape(cbP.rr(-60, -260, 120, 260, 4), '#e8d0a8', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-30, -120, 60, 120, [30, 30, 0, 0]), '#5a3a26', { flat: true, shade: 0, lw: 3 }); ctx.restore(); });
  pl(0.7, () => { for (let i = 0; i < 6; i++) svTree(-260 + i * 330, 1150, 0.4, 'sg' + i, '#4f8f3a'); });
  pl(1, () => {
    s5Ground(1220, '#d8c098', '#b8a078', { pebbles: '#a88a5a', grass: '#7a9a4a' });
    [[300, 0], [520, 1]].forEach(([x, i], k) => hum(x + (lt * 30) % 40, G + k * 14, 0.82, P_(C1.pilgrim(i), { focus: 'pg' + k, eyes: 'happy', mouth: 'smile', walk: 0.8, arms: ['swing', 'hold'], flip: false, hold: (hx, hy) => { cbLine([[hx, hy - 160], [hx + 10, G + k * 14]], { w: 10, c: '#7a5a3a' }); cbShape(cbP.ell(hx, hy - 160, 26, 20), '#fff2d8', { flat: true, shade: 0, lw: 3 }); } })));
    // the signpost
    cbLine([[800, 1240], [800, 640]], { w: 18, c: '#6a4a2a' });
    const st = lt < tV - 0.1 ? 'SANTO IAGO' : 'SANTIAGO', fl = clamp((lt - tV + 0.1) / 0.3), sc = Math.abs(Math.cos(fl * Math.PI));
    ctx.save(); ctx.translate(800, 720); ctx.scale(Math.max(0.05, fl > 0 && fl < 1 ? sc : 1), 1); cbShape(cbP.poly([[-190, -50], [170, -50], [220, 0], [170, 50], [-190, 50]]), '#c8945a', { bb: [-50, 50], shade: 6, lw: 5 }); cbText(fl > 0.5 || fl >= 1 ? 'SANTIAGO' : 'SANTO IAGO', 0, 16, 40, { color: '#3a2414', stroke: 0 }); ctx.restore();
    if (lt > tJ - 0.5) { const k = inK(lt, tJ - 0.5, 0.3); ctx.save(); ctx.translate(800, 860); ctx.scale(k, k); cbShape(cbP.poly([[190, -44], [-160, -44], [-210, 0], [-160, 44], [190, 44]]), '#e8c070', { bb: [-44, 44], shade: 6, lw: 5 }); cbText(lt > tJ - 0.1 ? 'IAGO = JACÓ' : 'IAGO', 0, 14, 38, { color: '#3a2414', stroke: 0 }); ctx.restore(); }
    focusAt(800, 760, 90, 'post');
  });
  pl(1.8, () => { for (const x of [-140, 1220]) s5FrontLeaves(x < 540 ? -1 : 1, 1550, 1.2, '#4f8a2c'); });
  sign('TIAGO', lt > tJ ? '= JACÓ' : (lt > tV ? '= SANTIAGO' : null), lt, -1);
});
// ================================================================ 36 «E Jacó, na Bíblia, significa exatamente isso: o que passa a perna.»
// the desert camp of the patriarchs: Esaú comes home with a bowl, Jacó sticks out a sandal, Esaú goes flying
scene('tiago3', { mv: 'orbitL', z1: 0.84, ty: 900, amt: 1.0, tin: 'glow' }, (p, lt) => {
  const tB = cue(p, 'Bíblia'), tE = cue(p, 'exatamente'), tP = cue(p, 'perna', 2);
  pl(0.12, () => { n1Sky('#f8a860', '#ffd090', '#fff0c8'); s5Sun(800, 560, 110, lt, '#fff2b0'); });
  pl(0.35, () => { cbShape(cbP.smooth([[-500, 1020], [-100, 900], [300, 960], [700, 880], [1700, 1000], [1700, 1200], [-500, 1200]]), '#e8b870', { flat: true, shade: 0, lw: 5 }); s4Camel(950, 1040, 0.5, lt); s5Palm(-80, 1060, 0.5, lt); });
  pl(0.7, () => { n1Tent(80, 1160, 0.9); n1Tent(1060, 1180, 0.8, '#f0dcb0', '#3a6a8a'); });
  pl(1, () => {
    s5Ground(1220, '#e8c890', '#c8a068', { pebbles: '#b88a50' });
    const foot = lt > tP - 0.5, fall = clamp((lt - tP + 0.1) / 0.4), x = lerp(960, 640, clamp(lt / (tP - 0.05)));
    hum(380, G, 0.9, P_(C1.jaco, { focus: 'jac', eyes: 'happy', mouth: foot ? 'grin' : 'smile', brows: -0.5, arms: ['cross', 'cross'], lean: foot ? -0.1 : 0 }));
    if (foot) cbShape(cbP.smooth([[430, G - 40], [520, G - 30], [570, G - 12], [520, G + 4], [430, G - 6]]), '#8a5a2a', { flat: true, shade: 0, lw: 4.5 });
    hum(x + fall * 60, G, 0.92, P_(C1.esau, { focus: 'esa', eyes: fall > 0 ? 'wide' : 'happy', mouth: fall > 0 ? 'shout' : 'smile', walk: fall > 0 ? 0 : 1.0, flip: true, lean: -fall * 1.35, jump: -fall * 60 * Math.sin(fall * Math.PI), arms: fall > 0 ? ['up', 'up'] : ['hold', 'hold'],
      hold: fall > 0 ? null : (hx, hy) => { cbShape(cbP.ell(hx - 20, hy - 10, 70, 26), '#b8542a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(hx - 20, hy - 18, 56, 14), '#c8743a', { flat: true, shade: 0, lw: 2 }); } }));
    if (fall > 0) { const u = clamp((lt - tP) / 0.6); cbShape(cbP.ell(x - 80 - u * 120, G - 300 - 260 * u + 560 * u * u, 70, 26), '#b8542a', { flat: true, shade: 0, lw: 4 }); }
  });
  pl(1.8, () => { cbShape(cbP.ell(-60, 1800, 300, 140), '#d8a868', { bb: [1660, 1940], shade: 8, lw: 6 }); cbShape(cbP.ell(1180, 1760, 260, 120), '#d8a868', { bb: [1640, 1880], shade: 8, lw: 6 }); });
  if (lt > tP - 0.1) fx(() => { const k = inK(lt, tP - 0.1, 0.25); ctx.save(); ctx.translate(540, 760); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-330, -64, 660, 128, 24), '#2b2b30', { flat: true, shade: 0, lw: 7 }); cbText('PASSA A PERNA', 0, 24, 66, { color: '#b89cff', stroke: 0 }); ctx.restore(); });
  else if (lt > tE - 0.1) fx(() => bigText('EXATAMENTE!', 540, 740, 74, inK(lt, tE - 0.1, 0.2), { color: '#ffffff' }));
  else if (lt > tB - 0.1) fx(() => s4Tag('NA BÍBLIA', 540, 730, inK(lt, tB - 0.1, 0.3), '#ffd23f'));
  sign('JACÓ', lt > tP ? '= PASSA A PERNA' : null, lt, 0.05);
});
// ================================================================ 37 «Cuidado com o seu amigo Tiago.»
// today, an office: Tiago grins at his desk and slides his sneaker into the aisle as a colleague walks by with coffee;
// a yellow CUIDADO sign swings in
scene('tiago4', { mv: 'trackL', z1: 0.86, ty: 900, amt: 1.1 }, (p, lt) => {
  const tC = cue(p, 'Cuidado'), tT = cue(p, 'Tiago');
  pl(0.45, () => { s5Grad(['#e8f0f8', '#d8e4f0', '#c8d8e8']); for (let i = 0; i < 4; i++) { cbShape(cbP.rr(-300 + i * 450, 360, 380, 420, 6), '#a8d8ff', { flat: true, shade: 0, lw: 6 }); for (let k = 0; k < 4; k++) cbShape(cbP.rr(-280 + i * 450 + k * 90, 560 - (k % 2) * 80, 70, 220 + (k % 2) * 80, 2), '#7aa0c8', { flat: true, shade: 0, lw: 2 }); } });
  pl(1, () => {
    s5Ground(1220, '#c8c8d0', '#a8a8b8', { tiles: '#9898a8' });
    cbShape(cbP.rr(60, 1000, 440, 30, 6), '#f2f2f2', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(90, 1030, 30, 220, 4), '#8a8a9a', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(440, 1030, 30, 220, 4), '#8a8a9a', { flat: true, shade: 0, lw: 3 });
    cbShape(cbP.rr(140, 830, 220, 160, 10), '#2b2b30', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(156, 846, 188, 128, 4), '#5bc0ff', { flat: true, shade: 0, lw: 2 });
    hum(330, G, 0.88, P_(C1.tiago, { focus: 'tgo', eyes: 'happy', mouth: 'grin', brows: -0.5, look: 1, arms: ['cross', 'cross'], lean: -0.08 }));
    cbShape(cbP.smooth([[380, G - 40], [480, G - 30], [530, G - 12], [480, G + 4], [380, G - 6]]), '#ffffff', { flat: true, shade: 0, lw: 4.5 });
    const x = lerp(1000, 660, clamp(lt / 1.8));
    hum(x, G, 0.86, P_(C1.office(1), { focus: 'off', eyes: 'happy', mouth: 'smile', walk: 0.9, flip: true, arms: ['hold', 'swing'], hold: (hx, hy) => { cbShape(cbP.rr(hx - 26, hy - 50, 52, 64, 8), '#ffffff', { flat: true, shade: 0, lw: 4 }); s5Smoke(hx, hy - 60, lt, 3, 0.25, '#ffffff', 0.6); } }));
  });
  pl(1.8, () => { cbShape(cbP.rr(-260, 1620, 700, 400, 20), '#5a6a7a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(1260, 1500, 160, 240), '#4f9a3a', { flat: true, shade: 0, lw: 6 }); });
  if (lt > tC - 0.1) fx(() => { const k = inK(lt, tC - 0.1, 0.3), sw = Math.sin(lt * 4) * 0.06; ctx.save(); ctx.translate(540, 760); ctx.rotate(sw); ctx.scale(k, k); cbShape(cbP.poly([[0, -130], [140, 100], [-140, 100]]), '#ffd23f', { flat: true, shade: 0, lw: 8 }); cbText('!', 0, 70, 120, { color: '#2b2b30', stroke: 0 }); ctx.restore(); bigText('CUIDADO!', 540, 940, 66, k, { color: '#ffd23f' }); });
  sign('TIAGO', '= PASSA A PERNA', lt, -1);
});
// ================================================================ 38 «E Maria, calma: outra teoria diz "amada".»
// a garden of flowers at golden hour: Maria from the start smiles for the first time; neighbours hand her flowers,
// hearts float up as the camera rises
scene('maria2', { mv: 'craneUp', z1: 0.9, ty: 900, amt: 1.0, tin: 'iris' }, (p, lt) => {
  const tC = cue(p, 'calma'), tA = cue(p, 'amada');
  pl(0.12, () => { n1Sky('#ff9a8a', '#ffc8a8', '#fff0d8'); s5Sun(540, 760, 120, lt, '#fff0c0'); });
  pl(0.4, () => { cbShape(cbP.smooth([[-400, 1040], [100, 900], [540, 960], [1000, 880], [1500, 1000], [1500, 1200], [-400, 1200]]), '#8ac86a', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 5; i++) svTree(-200 + i * 340, 1080, 0.35, 'mg' + i, '#5aa04a'); });
  pl(1, () => {
    s5Ground(1220, '#7ab85a', '#5a983a', { grass: '#4a8a2a' });
    for (let i = 0; i < 30; i++) { const R = RNG('fl' + i), x = R.r(-200, 1280), y = R.r(1240, 1500); cbLine([[x, y], [x, y - 40]], { w: 4, c: '#3a7a2a' }); cbShape(cbP.ell(x, y - 46, 16, 16), ['#ff5f7f', '#ffd23f', '#ffffff', '#b89cff'][i % 4], { flat: true, shade: 0, lw: 3 }); }
    const happy = lt > tC - 0.1, love = lt > tA - 0.1;
    hum(540, G, 0.95, P_(C1.maria, { focus: 'maria', eyes: happy ? 'happy' : 'open', mouth: love ? 'grin' : (happy ? 'smile' : 'flat'), blush: love ? 0.6 : 0.2, arms: love ? ['cheer', 'cheer'] : ['hold', 'hold'], jump: love ? hop1(lt, 12, 6) : 0, hold: !love ? (hx, hy) => { for (let i = 0; i < 3; i++) { cbLine([[hx, hy], [hx - 20 + i * 20, hy - 80]], { w: 4, c: '#3a7a2a' }); cbShape(cbP.ell(hx - 20 + i * 20, hy - 90, 18, 18), ['#ff5f7f', '#ffd23f', '#ff9fb5'][i], { flat: true, shade: 0, lw: 3 }); } } : null }));
    [[220, 2], [860, 3]].forEach(([x, i], k) => hum(x, G + 30, 0.8, P_(C1.villager(i), { focus: null, eyes: 'happy', mouth: 'smile', arms: love ? ['cheer', 'down'] : ['down', 'hold'], flip: k === 1 })));
    if (love) for (let i = 0; i < 7; i++) { const u = mod(lt * 0.5 + i / 7, 1); ctx.save(); ctx.globalAlpha = 1 - u; n1Heart(300 + i * 80 + Math.sin(lt * 3 + i) * 30, 1100 - u * 700, 0.8 + (i % 3) * 0.2); ctx.restore(); }
  });
  pl(1.8, () => { for (let i = 0; i < 7; i++) { const x = -100 + i * 210; cbLine([[x, 2100], [x + 10, 1780]], { w: 8, c: '#3a7a2a' }); cbShape(cbP.ell(x + 10, 1760, 60, 60), ['#ff5f7f', '#ffd23f', '#ffffff', '#b89cff'][i % 4], { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(x + 10, 1760, 20, 20), '#ffb02e', { flat: true, shade: 0, lw: 3 }); } });
  if (lt > tA - 0.1) fx(() => { const k = inK(lt, tA - 0.1, 0.3); bigText('AMADA ♥', 540, 760, 100, k, { color: '#ff7fa8', rot: -0.04 }); });
  else if (lt > tC - 0.1) fx(() => s4Tag('CALMA, MARIA…', 540, 730, inK(lt, tC - 0.1, 0.3), '#ffffff'));
  sign('MARIA', lt > tA ? '= AMADA' : null, lt, 0.05);
});
// ================================================================ 39 «Agora escreve o seu nome aqui embaixo… que eu te conto o que ele queria dizer.»
// the scribe's desk: we push into a big parchment «O SEU NOME:» with an empty line and a waiting quill; Maria, José
// and Tiago peek in from the sides; a bouncing arrow points down to the comments
scene('pergunta', { mv: 'pushThru', z1: 0.9, ty: 900, amt: 0.6 }, (p, lt) => {
  const tE = cue(p, 'escreve'), tB = cue(p, 'embaixo'), tC = cue(p, 'conto');
  pl(0.4, () => { s5Grad(['#5a3a2a', '#7a5038', '#9a6a48']); for (let i = 0; i < 5; i++) s4Shelf(-200 + i * 360, 1100, 300, 3, (x, y) => { for (let k = 0; k < 6; k++) s4Book(-140 + k * 44, y, 110 + (k % 3) * 20, ACCENTS[(k + i) % 6]); }); });
  pl(1, () => {
    s5Ground(1260, '#7a5038', '#5a3a26', { planks: true }); cbGlow(540, 900, 700, '#ffd27a', 0.35);
    cbShape(cbP.rr(40, 1150, 1000, 50, 10), '#6a3a1e', { flat: true, shade: 0, lw: 6 });
    // the peeking cast
    hum(140, 1300, 0.7, P_(C1.maria, { focus: null, eyes: 'happy', mouth: 'smile', arms: ['wave', 'down'], noShadow: true }));
    hum(940, 1300, 0.7, P_(C1.tiago, { focus: null, eyes: 'happy', mouth: 'grin', brows: -0.4, arms: ['down', 'wave'], flip: true, noShadow: true }));
    // the parchment
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.02); cbShape(cbP.rr(-330, -330, 660, 520, 16), '#f6ecd0', { bb: [-330, 190], shade: 8, lw: 6 });
    cbShape(cbP.rr(-360, -360, 720, 60, 30), '#e8d8b0', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-360, 170, 720, 60, 30), '#e8d8b0', { flat: true, shade: 0, lw: 5 });
    cbText('O SEU NOME:', 0, -200, 62, { color: '#3a2414', stroke: 0 });
    ctx.setLineDash([22, 14]); cbLine([[-250, -40], [250, -40]], { w: 6, c: '#8a6a4a' }); ctx.setLineDash([]);
    if (lt > tE) { const blink = mod(lt * 2, 1) < 0.5; if (blink) cbLine([[-240, -110], [-240, -50]], { w: 6, c: '#3a2414' }); }
    cbText('= ?', 0, 90, 70, { color: '#c4302a', stroke: 0 }); ctx.restore(); focusAt(540, 760, 120, 'parch');
    // the quill, tapping
    ctx.save(); ctx.translate(800, 880 + Math.sin(lt * 6) * 14); ctx.rotate(0.6); cbShape(cbP.smooth([[0, 0], [30, -60], [40, -200], [10, -260], [-20, -200], [-10, -60]]), '#ffffff', { bb: [-260, 0], shade: 6, lw: 4 }); cbLine([[6, 0], [14, -250]], { w: 3, c: '#8a8a9a' }); ctx.restore();
  });
  pl(1.8, () => { s3Candle(60, 2000, 2.2, lt, 5); s3Candle(1030, 2000, 2.0, lt, 6); });
  if (lt > tB - 0.3) fx(() => { const k = inK(lt, tB - 0.3, 0.3), b = Math.sin(lt * 8) * 18; ctx.save(); ctx.translate(540, 1580 + b); ctx.scale(k * 0.8, k * 0.8); cbShape(cbP.poly([[-60, -90], [60, -90], [60, 0], [110, 0], [0, 100], [-110, 0], [-60, 0]]), '#ffd23f', { flat: true, shade: 0, lw: 8 }); ctx.restore(); });
  if (lt > tC - 0.1) fx(() => s4Tag('EU TE CONTO!', 540, 420, inK(lt, tC - 0.1, 0.3), '#9be37a'));
  if (lt > tE - 0.1 && lt < tC - 0.1) fx(() => s4Tag('ESCREVE AQUI EMBAIXO', 540, 420, inK(lt, tE - 0.1, 0.3), '#ffffff'));
});
