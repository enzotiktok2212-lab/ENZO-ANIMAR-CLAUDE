// =====================================================================
//  SCENES «Nomes 2» — part C: Marcos → André / Anderson → «dinheiro» → Rodrigo → Ricardo → «E o seu nome?»
// =====================================================================
Object.assign(BADGE, { marcos1: 8, marcos2: 8, andre1: 9, anderson1: 10, anderson2: 10, rod1: 11, rod2: 11, rod3: 11, ric1: 12, ric2: 12, ric3: 12, ric4: 12 });

// ================================================================ 21 «Marcos vem de Marte, o deus da guerra.»
// a red battlefield under a burning sky: Mars in armour raises his sword on «guerra», banners and sparks fly
scene('marcos1', { mv: 'craneUp', z1: 0.85, ty: 920, amt: 1.1 }, (p, lt) => {
  const tM = cue(p, 'Marte'), tG = cue(p, 'guerra');
  pl(0.1, () => { n1Sky('#3a0a14', '#8a1f1f', '#ff7a3a'); s5Sun(540, 760, 160, lt, '#ffb070'); });
  pl(0.35, () => { cbShape(cbP.smooth([[-400, 1000], [-80, 760], [200, 860], [520, 700], [880, 820], [1500, 700], [1500, 1000]]), '#4a1414', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 5; i++) s3Banner(-100 + i * 300, 980, 0.6, lt + i, ['#c4302a', '#2b2b30'][i % 2]); });
  pl(0.7, () => { for (let i = 0; i < 8; i++) svCrowdDot(-120 + i * 180, 1120, 0.5, i); s5Embers(lt, 540, 1200, 900, 20); });
  pl(1, () => {
    s5Ground(1250, '#6a3a2a', '#4a2418', { pebbles: '#8a5a3a' });
    const up = lt > tG - 0.15;
    hum(540, G, 1.0, P_(C2.mars, { focus: 'mrs', eyes: up ? 'wide' : 'open', mouth: up ? 'shout' : 'flat', brows: -0.7, arms: [up ? 'up' : 'hold', 'hip'], holdL: (hx, hy) => s3Sword(hx, hy, up ? -1.6 : -0.6, 1.2), }));
    s3Shield(790, G - 120, 0.7, 0.25);
    if (up) sparkBurst(540, 520, lt, tG - 0.15, '#ffd23f');
  });
  pl(1.8, () => { for (const [x, r] of [[-40, 0.3], [1120, -0.3]]) s3Sword(x, 1900, r - 1.57, 3.2); });
  flashOver(lt, tG, 0.2, 0.5, '255,180,120');
  if (lt > tG) fx(() => bigText('DEUS DA GUERRA', 540, 760, 72, inK(lt, tG, 0.25), { color: '#ffd23f', rot: -0.03 }));
  sign('MARCOS', lt > tM ? '= MARTE' : null, lt, 0);
});
// ================================================================ 22 «Então aquele Marcos que pede desculpa até pra porta… carrega a guerra no nome.»
// an office corridor: Marcos bumps into a glass door, bows «desculpa!» to it; on «guerra» a giant Mars appears behind
// him (shadow on the wall) and his tie flies; coworkers jump
scene('marcos2', { mv: 'trackL', z1: 0.85, ty: 930, amt: 1.0 }, (p, lt) => {
  const tD = cue(p, 'desculpa'), tP = cue(p, 'porta'), tC = cue(p, 'carrega');
  pl(0.35, () => { s5Grad(['#eef2f6', '#dde4ec', '#ccd6e0']); for (let i = 0; i < 5; i++) { cbShape(cbP.rr(-200 + i * 320, 300, 260, 400, 8), '#bfe0f0', { flat: true, shade: 0, lw: 5 }); cbLine([[-70 + i * 320, 300], [-70 + i * 320, 700]], { w: 4, c: '#9ab0c0' }); }
    for (let i = 0; i < 3; i++) cbShape(cbP.rr(-100 + i * 450, 820, 260, 160, 6), '#ffffff', { flat: true, shade: 0, lw: 4 }); });
  pl(1, () => {
    s5Ground(1250, '#c8ccd4', '#a8acb4', { tiles: '#9a9ea8' });
    const big = lt > tC - 0.1;
    if (big) { const k = EZ.back(clamp((lt - tC + 0.1) / 0.5)); ctx.save(); ctx.globalAlpha = 0.85; hum(560, 1260, 1.55 * k, P_(C2.mars, { focus: null, eyes: 'wide', mouth: 'shout', brows: -0.7, arms: ['up', 'hip'], noShadow: true, holdL: (hx, hy) => s3Sword(hx, hy, -1.6, 1.2) })); ctx.restore(); }
    // the glass door
    cbShape(cbP.rr(700, 600, 300, 650, 6), '#9ab0c0', { flat: true, shade: 0, lw: 6 }); ctx.save(); ctx.globalAlpha = 0.45; cbShape(cbP.rr(720, 620, 260, 610, 4), '#e8fbff', { flat: true, shade: 0, line: false }); ctx.restore(); cbLine([[740, 940], [800, 940]], { w: 10, c: '#5a6a7a' });
    const bump = lt > 0.3 && lt < tD, bow = lt > tD - 0.1 && !big;
    hum(520, G, 0.9, P_(C2.marcos, { focus: 'mrc', eyes: big ? 'wide' : (bump ? 'closed' : 'happy'), mouth: big ? 'shout' : (bow ? tk(lt) : 'o'), arms: big ? ['up', 'up'] : (bow ? ['hold', 'hold'] : ['hip', 'down']), lean: bow ? 0.35 : (bump ? -0.1 : 0), jump: big ? -20 : 0 }));
    if (bump) s3RingWaves(700, 860, lt, 0.3, 1, '#ffffff');
    hum(150, G + 40, 0.75, P_(C2.office(0), { focus: null, eyes: big ? 'wide' : 'open', mouth: big ? 'o' : 'smile', arms: big ? ['up', 'up'] : ['hold', 'down'], jump: big ? -30 : 0 }));
  });
  pl(1.7, () => { cbShape(cbP.rr(-200, 1580, 1480, 360, 20), '#e8e8ec', { bb: [1580, 1940], shade: 8, lw: 6 }); cbShape(cbP.ell(960, 1560, 90, 120), '#3a8a3a', { flat: true, shade: 0, lw: 5 }); });
  if (lt > tD && lt < tC) fx(() => cbBubble('DESCULPA, PORTA!', 540, 560, 520, 700, { size: 48, t: TT - lt + tD }));
  if (lt > tC) fx(() => bigText('GUERRA NO NOME!', 540, 640, 72, inK(lt, tC, 0.22), { color: '#ff5f3f', rot: 0.04 }));
  sign('MARCOS', '= MARTE', lt, 0);
});
// ================================================================ 23 «André quer dizer "macho". Só isso.»
// a beach gym: André flexes in front of the mirror, the dumbbells clank; on «Só isso» he freezes, eyebrow raised
scene('andre1', { mv: 'orbitR', z1: 0.9, ty: 920, amt: 1.0, tin: 'glow' }, (p, lt) => {
  const tM = cue(p, 'macho'), tS = cue(p, 'Só');
  pl(0.12, () => { n1Sky('#3aa0f0', '#8ed0ff', '#e0f6ff'); s5Sun(880, 260, 70, lt, '#fff6c0'); });
  pl(0.35, () => { cbShape(cbP.rr(-400, 840, 1900, 200, 0), '#3a8ad8', { flat: true, shade: 0, lw: 4 }); s5Palm(80, 1060, 0.8, lt); s5Palm(980, 1060, 0.9, lt); s5Ground(1040, '#f2e2b0', '#e8d098', {}); });
  pl(1, () => {
    s5Ground(1250, '#f2dca8', '#e0c48a', {});
    // the bars
    cbLine([[150, 1250], [150, 700]], { w: 16, c: '#5a5a68' }); cbLine([[930, 1250], [930, 700]], { w: 16, c: '#5a5a68' }); cbLine([[140, 700], [940, 700]], { w: 14, c: '#7a7a88' });
    n2Dumbbell(260, 1230, 0.8); n2Dumbbell(820, 1230, 0.8, 0.2);
    const fl = lt > tM - 0.2, fr = lt > tS;
    hum(540, G, 0.95, P_(C2.andre, { focus: 'and', eyes: fr ? 'open' : 'happy', mouth: fr ? 'flat' : 'grin', brows: fr ? 0.5 : -0.3, arms: fl ? ['up', 'up'] : ['hold', 'hold'], fist: true, jump: fl && !fr ? hop1(lt, 6, 4) : 0,
      hold: !fl ? (hx, hy) => n2Dumbbell(hx, hy, 0.7, Math.PI / 2) : null }));
    if (fl && !fr) for (const sd of [-1, 1]) cbSparkle(540 + sd * 220, 620, 26 + 6 * Math.sin(lt * 9));
  });
  pl(1.8, () => { for (const x of [-80, 1160]) { cbLine([[x, 2100], [x + 30, 1200]], { w: 26, c: '#8a6a3a' }); } });
  if (lt > tM && lt < tS) fx(() => cbStamp('MACHO', 540, 720, 100, clamp((lt - tM) / 0.25), '#e0403a', -0.1));
  if (lt > tS) fx(() => bigText('SÓ ISSO.', 540, 720, 90, inK(lt, tS, 0.2), { color: '#ffffff' }));
  sign('ANDRÉ', lt > tM ? '= MACHO' : null, lt, 0);
});
// ================================================================ 24 «E Anderson é "filho do André"…»
// a family photo studio: André poses, little Anderson runs in and climbs on his shoulders, copying the flex; flash
scene('anderson1', { mv: 'dollyIn', z1: 0.9, ty: 920, amt: 1.1 }, (p, lt) => {
  const tA = cue(p, 'Anderson'), tF = cue(p, 'filho');
  pl(0.35, () => { s5Grad(['#3a4a6a', '#5a6a8a', '#7a8aaa']); cbShape(cbP.smooth([[-100, 1250], [100, 300], [980, 300], [1180, 1250]]), '#c8d4e8', { bb: [300, 1250], shade: 4, lw: 0, line: false });
    for (const x of [80, 1000]) { cbLine([[x, 1250], [x, 500]], { w: 10, c: '#2b2b30' }); cbShape(cbP.rr(x - 70, 420, 140, 100, 10), '#2b2b30', { flat: true, shade: 0, lw: 4 }); if (lt > tF) cbGlow(x, 470, 200, '#ffffff', 0.5 * Math.max(0, 1 - (lt - tF) * 3)); } });
  pl(1, () => {
    s5Ground(1250, '#d8dce8', '#b8bcc8', {});
    const on = clamp((lt - tA) / 0.5);
    hum(560, G, 0.92, P_(C2.andreT, { focus: 'and', eyes: 'happy', mouth: 'grin', arms: on > 0.6 ? ['up', 'up'] : ['hip', 'hip'], fist: true }));
    if (on > 0) { const x = lerp(1000, 560, EZ.o3(on)), y = lerp(G, G - 560, EZ.io(clamp((on - 0.4) / 0.6)));
      hum(x, y, 0.55, P_(C2.anderson, { focus: 'ads', eyes: 'happy', mouth: 'grin', arms: on > 0.8 ? ['up', 'up'] : ['wave', 'wave'], walk: on < 0.6 ? 1.4 : 0, fist: on > 0.8, noShadow: on > 0.5 })); }
  });
  pl(1.6, () => { s3Camera(880, 1960, 0.9, lt > tF ? Math.max(0, 1 - (lt - tF) * 3) : 0); });
  flashOver(lt, tF, 0.2, 0.7);
  sign('ANDERSON', lt > tF ? '= FILHO DO ANDRÉ' : null, lt, tA - 0.1);
});
// ================================================================ 25 «…ou seja, Anderson é, literalmente… o filho do macho.»
// a playground: grown-up Anderson tries the macho flex on the monkey bars… falls into the sand; the kids clap
scene('anderson2', { mv: 'trackR', z1: 0.85, ty: 930, amt: 1.0 }, (p, lt) => {
  const tL = cue(p, 'literalmente'), tM = cue(p, 'macho');
  pl(0.12, () => { n1Sky('#7ec8f2', '#c8ecff', '#f0fbff'); s5Clouds(lt, 320, 3); });
  pl(0.4, () => { for (let i = 0; i < 6; i++) { const x = -200 + i * 280; cbShape(cbP.ell(x, 980, 150, 160), '#4f9a3a', { flat: true, shade: 0, lw: 5 }); cbLine([[x, 1100], [x, 980]], { w: 18, c: '#7a5a3a' }); } });
  pl(1, () => {
    s5Ground(1250, '#f2dca8', '#e0c48a', {});
    // the monkey bars
    for (const x of [200, 880]) cbLine([[x, 1250], [x, 560]], { w: 18, c: '#e0403a' }); cbLine([[190, 560], [890, 560]], { w: 16, c: '#ffd23f' }); for (let i = 0; i < 6; i++) cbLine([[260 + i * 110, 548], [260 + i * 110, 572]], { w: 10, c: '#5bc0ff' });
    const flex = lt > tL - 0.1, fall = clamp((lt - tM - 0.1) / 0.4);
    if (fall <= 0) hum(540, 1180, 0.88, P_(C2.andersonBig, { focus: 'adb', eyes: flex ? 'happy' : 'closed', mouth: flex ? 'grin' : 'wavy', arms: ['up', 'up'], jump: flex ? hop1(lt, 6, 4) : 0, noShadow: true }));
    else hum(540, lerp(1180, G + 20, EZ.i2(fall)), 0.88, P_(C2.andersonBig, { focus: 'adb', eyes: 'wide', mouth: 'shout', arms: ['up', 'up'], lean: fall * 0.4 }));
    if (fall >= 1) dustPuff(540, G, lt, tM + 0.5);
    [[160, 0], [900, 2]].forEach(([x, i], k) => hum(x, G, 0.62, P_(C2.teen(i), { focus: null, eyes: 'happy', mouth: 'grin', arms: fall > 0 ? ['cheer', 'cheer'] : ['down', 'point'], flip: k === 1 })));
  });
  pl(1.8, () => { cbShape(cbP.rr(-200, 1640, 1480, 360, 30), '#f2dca8', { bb: [1640, 2000], shade: 6, lw: 6 }); cbShape(cbP.rr(820, 1560, 200, 120, 10), '#5bc0ff', { flat: true, shade: 0, lw: 5 }); });
  if (lt > tM) fx(() => bigText('FILHO DO MACHO', 540, 700, 74, inK(lt, tM, 0.22), { color: '#ffd23f', rot: -0.04 }));
  sign('ANDERSON', '= FILHO DO MACHO', lt, 0);
});
// ================================================================ 26 «Mas os próximos dois têm a ver com dinheiro… e nenhum termina bem.»
// a bank vault: the camera drifts in as the round door swings slowly; gold glints inside; on «nenhum termina bem» the
// door slams shut, the lights flicker, a coin rolls out and falls over
scene('dinheiro', { mv: 'dollyIn', z1: 1.0, ty: 940, amt: 1.0, tin: 'dissolve' }, (p, lt) => {
  const tD = cue(p, 'dinheiro'), tN = cue(p, 'nenhum');
  pl(0.3, () => { s5Grad(['#1a1e24', '#2a3038', '#3a424c']); for (let i = 0; i < 8; i++) cbShape(cbP.rr(-300 + i * 230, 200, 210, 1100, 4), '#2e343c', { flat: true, shade: 0, lw: 3 }); });
  pl(1, () => {
    s5Ground(1260, '#3a4048', '#2a3038', { tiles: '#4a5058' });
    // the gold behind the door
    cbGlow(540, 900, 420, '#ffcf3a', 0.35 * (lt > tN ? Math.max(0, 1 - (lt - tN) * 2) : 1));
    for (let r = 0; r < 4; r++) for (let i = 0; i < 5 - r; i++) cbShape(cbP.rr(380 + i * 66 + r * 33, 1150 - r * 50, 60, 46, 6), '#ffcf3a', { bb: [1100 - r * 50, 1196 - r * 50], shade: 6, lw: 4 });
    const shut = lt > tN ? EZ.back(clamp((lt - tN) / 0.35)) : 0, open = lt > tD ? 0.75 : 0.55 + 0.1 * Math.sin(lt);
    const ang = lerp(open, 0, shut);
    ctx.save(); ctx.translate(540, 900); ctx.scale(Math.cos(ang * 1.4), 1); ctx.translate(-260 * (1 - Math.cos(ang * 1.4)) * 0, 0);
    cbShape(cbP.ell(0, 0, 340, 340), '#8a929e', { bb: [-340, 340], shade: 14, lw: 8 }); cbShape(cbP.ell(0, 0, 260, 260), '#a8b0bc', { flat: true, shade: 0, lw: 5 });
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + lt * 0.3; cbLine([[0, 0], [Math.cos(a) * 140, Math.sin(a) * 140]], { w: 14, c: '#5a626e' }); } cbShape(cbP.ell(0, 0, 50, 50), '#c8a24a', { flat: true, shade: 0, lw: 5 });
    focusAt(0, 0, 200, 'vault'); ctx.restore();
    if (lt > tN + 0.3) { const u = clamp((lt - tN - 0.3) / 0.8); ctx.save(); ctx.translate(lerp(600, 900, u), G - 30); ctx.rotate(u * 8); n1Coin(0, 0, 1.0, 0); ctx.restore(); }
  });
  if (lt > tN) { const fl = Math.sin(lt * 40) > 0.3 ? 0.35 : 0; fx(() => { ctx.save(); ctx.fillStyle = `rgba(0,0,0,${fl})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); }
  if (lt > tD - 0.1 && lt < tN) fx(() => bigText('DINHEIRO', 540, 640, 92, inK(lt, tD - 0.1, 0.25), { color: '#ffd23f' }));
  if (lt > tN) fx(() => bigText('…E NENHUM TERMINA BEM', 540, 640, 56, inK(lt, tN, 0.25), { color: '#ffffff' }));
});
// ================================================================ 27 «Rodrigo significa "famoso e poderoso".»
// a Visigoth hall: Rodrigo enters, the crowd cheers, his name in lights «FAMOSO» + «PODEROSO» on two banners
scene('rod1', { mv: 'trackL', z1: 0.85, ty: 920, amt: 1.1 }, (p, lt) => {
  const tF = cue(p, 'famoso'), tP = cue(p, 'poderoso');
  pl(0.3, () => { s5Grad(['#2a1e2a', '#4a2e3a', '#6a3e4a']); for (let i = 0; i < 5; i++) { const x = -200 + i * 300; cbShape(cbP.rr(x, 200, 90, 1100, 6), '#7a6a5a', { bb: [200, 1300], shade: 8, lw: 5 }); s5Torch(x + 45, 800, lt, 0.8, i); } });
  pl(0.6, () => { for (let i = 0; i < 7; i++) svCrowdDot(-60 + i * 200, 1150 + hop1(lt + i, 10, 6), 0.55, i + 2); });
  pl(1, () => {
    s5Ground(1250, '#6a4a3a', '#4a3428', { stones: '#7a5a4a' });
    cbShape(cbP.rr(380, 600, 320, 650, 0), '#7a1f2a', { flat: true, shade: 0, lw: 4 });   // the red carpet running back
    hum(540, G, 0.95, P_(C2.rodrigo, { focus: 'rod', eyes: 'happy', mouth: 'grin', brows: -0.2, arms: lt > tP ? ['up', 'hip'] : ['wave', 'hip'], walk: lt < tF ? 0.6 : 0 }));
    [[160, 0], [920, 1]].forEach(([x, i], k) => hum(x, G, 0.82, P_(C2.goth(i), { focus: null, eyes: 'happy', mouth: 'shout', arms: ['cheer', 'cheer'], flip: k === 1, jump: hop1(lt + k, 12, 7) })));
  });
  pl(1.8, () => { s3Banner(-20, 1900, 1.8, lt, '#6a2aa8'); s3Banner(1100, 1900, 1.8, lt + 1, '#e8c14a'); });
  if (lt > tF) fx(() => s4Tag('FAMOSO', 330, 680, inK(lt, tF, 0.3), '#ffd23f'));
  if (lt > tP) fx(() => s4Tag('PODEROSO', 760, 770, inK(lt, tP, 0.3), '#ff9f43'));
  sign('RODRIGO', lt > tF ? '= FAMOSO E PODEROSO' : null, lt, 0);
});
// ================================================================ 28 «O último rei dos visigodos se chamava Rodrigo…»
// the throne room in Toledo: the crown is placed on Rodrigo's head, a herald blows a horn, a big «ÚLTIMO REI» plaque
scene('rod2', { mv: 'craneDown', z1: 0.88, ty: 920, amt: 1.0 }, (p, lt) => {
  const tU = cue(p, 'último'), tR = cue(p, 'Rodrigo');
  pl(0.3, () => { s5Grad(['#3a2a4a', '#5a3a5a', '#7a4a6a']); s4StainedGlass(540, 760, 320, 520, lt); cbRays(540, 400, 1200, 1500, 0.22, 0.1); for (const x of [120, 960]) cbShape(cbP.rr(x - 50, 200, 100, 1100, 6), '#8a7a9a', { bb: [200, 1300], shade: 10, lw: 5 }); });
  pl(1, () => {
    s5Ground(1250, '#7a6a7a', '#5a4a5a', { tiles: '#4a3a4a' });
    s3Throne(540, 1250, 0.85);
    hum(540, G - 40, 0.86, P_(C2.rodrigo, { focus: 'rod', eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], noShadow: true, hat: lt > tR ? 'crown' : null }));
    if (lt < tR) { const d = EZ.o3(clamp(lt / Math.max(0.3, tR))); n2Crown(540, lerp(300, 620, d), 0.9); }
    hum(200, G, 0.8, P_(C2.goth(0), { focus: null, eyes: 'closed', mouth: 'o', arms: ['up', 'hold'], hat: null, hold: (hx, hy) => { cbShape(cbP.smooth([[hx, hy], [hx + 40, hy - 80], [hx + 120, hy - 120], [hx + 110, hy - 70]]), '#e8c14a', { flat: true, shade: 0, lw: 4 }); } }));
    if (lt > tR) s3RingWaves(330, 600, lt, tR, 2, '#ffd23f');
  });
  pl(1.7, () => { cbShape(cbP.rr(-200, 1620, 1480, 360, 20), '#5a3a5a', { bb: [1620, 1980], shade: 8, lw: 6 }); });
  if (lt > tU) fx(() => s4Tag('O ÚLTIMO REI', 540, 760, inK(lt, tU, 0.3), '#b89cff'));
  sign('RODRIGO', '= FAMOSO E PODEROSO', lt, 0);
});
// ================================================================ 29 «…e perdeu a Espanha inteira numa batalha só.»
// the battle by the river: a map of Hispania hangs on a war tent; on «perdeu» it rips and falls; Rodrigo runs off,
// his crown rolls away
scene('rod3', { mv: 'trackR', z1: 0.85, ty: 930, amt: 1.2, tin: 'zoomThru' }, (p, lt) => {
  const tP = cue(p, 'perdeu'), tE = cue(p, 'Espanha'), tB = cue(p, 'batalha');
  pl(0.12, () => { n1Sky('#5a5a6a', '#8a7a7a', '#c8a08a'); s5Smoke(300, 900, lt, 5, 2, '#5a5a5a', 0.4); s5Smoke(800, 900, lt + 1, 5, 2, '#5a5a5a', 0.4); });
  pl(0.4, () => { n2Water(1000, lt, '#6a8aa8', '#4a6a88'); for (let i = 0; i < 9; i++) svCrowdDot(-100 + i * 160, 1000, 0.45, i + 5); });
  pl(1, () => {
    s5Ground(1250, '#8a7a5a', '#6a5a3a', { pebbles: '#9a8a6a' });
    // the war tent and the map
    cbShape(cbP.poly([[600, 1250], [800, 560], [1000, 1250]]), '#e8dcc0', { bb: [560, 1250], shade: 8, lw: 6 });
    const rip = clamp((lt - tP) / 0.5);
    ctx.save(); ctx.translate(800, 820); ctx.rotate(rip * 0.4); ctx.translate(0, rip * rip * 400);
    cbShape(cbP.rr(-150, -110, 300, 220, 8), '#f2e2b8', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.smooth([[-110, -60], [-30, -80], [60, -70], [110, -30], [90, 50], [20, 80], [-80, 70], [-120, 10]]), rip > 0 ? '#c4302a' : '#e0a46a', { flat: true, shade: 0, lw: 4 });
    cbText('HISPÂNIA', 0, 10, 30, { color: '#2b2b30', stroke: 0 }); if (rip > 0) cbLine([[-20, -110], [10, -20], [-10, 40], [20, 110]], { w: 5, c: '#2b2b30' }); ctx.restore();
    const run = clamp((lt - tE) / 1.6);
    hum(lerp(420, -100, EZ.i2(run)), G, 0.9, P_(C2.rodrigo, { focus: run < 0.7 ? 'rod' : null, hat: null, eyes: rip > 0 ? 'wide' : 'open', mouth: rip > 0 ? 'shout' : 'frown', arms: rip > 0 ? ['up', 'up'] : ['hip', 'point'], walk: run > 0 ? 2 : 0, run: run > 0, flip: run > 0 }));
    if (lt > tE) { const u = clamp((lt - tE) / 1.2); n2Crown(lerp(420, 820, u), G - 30 - Math.abs(Math.sin(u * 9)) * 40 * (1 - u), 0.7, u * 10); }
    if (lt > tB) hum(lerp(1200, 1000, EZ.o3(clamp((lt - tB) / 0.6))), G, 0.84, P_(C2.moor(0), { focus: null, eyes: 'happy', mouth: 'grin', arms: ['cheer', 'hip'], flip: true }));
  });
  pl(1.8, () => { for (const x of [-60, 1100]) s3Sword(x, 1950, -1.2, 3); s3Shield(1000, 1800, 1.6); });
  if (lt > tE) fx(() => bigText('PERDEU TUDO', 540, 680, 84, inK(lt, tE, 0.22), { color: '#ff5f3f', rot: -0.04 }));
  sign('RODRIGO', '= FAMOSO E PODEROSO', lt, 0);
});
// ================================================================ 30 «Ricardo vem da mesma palavra que deu "rico".»
// a counting room full of gold: Ricardo Coração de Leão bathes in coins, tossing them up; RICO stamp
scene('ric1', { mv: 'orbitL', z1: 0.88, ty: 920, amt: 1.0 }, (p, lt) => {
  const tM = cue(p, 'mesma'), tR = cue(p, 'rico');
  pl(0.3, () => { s5Grad(['#3a2414', '#5a3a20', '#7a5430']); for (let i = 0; i < 4; i++) s3Banner(-150 + i * 380, 700, 0.8, lt + i, i % 2 ? '#1f3a8a' : '#c4302a'); cbGlow(540, 1000, 600, '#ffcf3a', 0.3); });
  pl(1, () => {
    s5Ground(1250, '#7a5430', '#5a3a20', { planks: true });
    for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) n1Coin(120 + i * 75 + (r % 2) * 36, 1250 - r * 26, 0.85, i + r);
    hum(540, 1200, 0.92, P_(C2.ricardo, { focus: 'ric', eyes: 'happy', mouth: 'grin', arms: lt > tR - 0.2 ? ['cheer', 'cheer'] : ['hold', 'hold'], noShadow: true }));
    for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) n1Coin(100 + i * 80 + (r % 2) * 40, 1300 + r * 30, 0.9, i * 2 + r);
    if (lt > tR - 0.2) for (let i = 0; i < 10; i++) { const u = mod(lt * 0.9 + i / 10, 1), x = 540 + (i - 4.5) * 60 * u * 2, y = 700 - 500 * u + 700 * u * u; n1Coin(x, y, 0.7, u * 9 + i); }
  });
  pl(1.8, () => { n2Chest(-40, 2000, 1.6, 1, lt); n2Chest(1120, 2000, 1.6, 1, lt); });
  if (lt > tM && lt < tR) fx(() => s4Tag('MESMA PALAVRA…', 540, 700, inK(lt, tM, 0.3), '#ffd23f'));
  if (lt > tR) fx(() => cbStamp('RICO', 540, 720, 120, clamp((lt - tR) / 0.25), '#e8a020', -0.1));
  sign('RICARDO', lt > tR ? '= RICO' : null, lt, 0);
});
// ================================================================ 31 «Só que o rei Ricardo Coração de Leão foi sequestrado…»
// a snowy Austrian castle: Ricardo behind the bars of a tower window, grabbing them; the jailer jingles the keys
scene('ric2', { mv: 'craneUp', z1: 0.88, ty: 920, amt: 1.1, tin: 'dissolve' }, (p, lt) => {
  const tC = cue(p, 'Coração'), tS = cue(p, 'sequestrado');
  pl(0.12, () => { n1Sky('#5a6a8a', '#8a9ab8', '#c8d4e8'); for (let i = 0; i < 30; i++) { const R = RNG('sn' + i); cbShape(cbP.ell(R.r(-100, 1180), mod(R.r(0, 1500) + lt * 90, 1500), 6, 6), '#ffffff', { flat: true, shade: 0, line: false }); } });
  pl(0.4, () => { cbShape(cbP.smooth([[-400, 1100], [-100, 700], [200, 820], [520, 620], [880, 780], [1500, 700], [1500, 1100]]), '#e8eef8', { flat: true, shade: 0, lw: 5 }); });
  pl(1, () => {
    s5Blocks(240, 300, 600, 1000, '#8a8a98'); s5Merlons(240, 840, 300, '#8a8a98');
    cbShape(cbP.rr(380, 600, 320, 340, [160, 160, 4, 4]), '#1a1a24', { flat: true, shade: 0, lw: 6 });
    const sh = lt > tS - 0.1;
    ctx.save(); ctx.beginPath(); ctx.rect(380, 560, 320, 380); ctx.clip();
    hum(540, 1180, 0.8, P_(C2.ricardo, { focus: 'ric', eyes: sh ? 'wide' : 'open', mouth: sh ? 'shout' : 'frown', arms: ['up', 'up'], noShadow: true, jump: sh ? Math.sin(lt * 30) * 4 : 0 }));
    ctx.restore();
    for (let i = 0; i < 5; i++) cbLine([[410 + i * 65, 610], [410 + i * 65, 940]], { w: 12, c: '#3a3a44' }); cbLine([[380, 760], [700, 760]], { w: 10, c: '#3a3a44' });
    cbShape(cbP.rr(200, 1240, 680, 80, 4), '#6a6a78', { flat: true, shade: 0, lw: 5 });
    hum(930, 1500, 0.82, P_(C2.guard(1), { focus: null, eyes: 'happy', mouth: 'grin', arms: ['hip', 'up'], flip: true, hold: (hx, hy) => { for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(hx, hy + 30); ctx.rotate(Math.sin(lt * 10 + k) * 0.4 + k * 0.3); cbLine([[0, 0], [0, 60]], { w: 6, c: '#c8a24a' }); cbShape(cbP.ell(0, 66, 12, 12), '#c8a24a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } } }));
  });
  pl(1.8, () => { for (let i = 0; i < 5; i++) cbShape(cbP.ell(-60 + i * 300, 1950, 200, 90), '#f2f6fc', { bb: [1860, 2040], shade: 6, lw: 6 }); });
  if (lt > tC && lt < tS) fx(() => s4Tag('CORAÇÃO DE LEÃO', 540, 700, inK(lt, tC, 0.3), '#e0403a'));
  if (lt > tS) fx(() => cbStamp('SEQUESTRADO', 540, 720, 76, clamp((lt - tS) / 0.25), '#e0403a', -0.1));
  sign('RICARDO', '= RICO', lt, 0);
});
// ================================================================ 32 «…e a Inglaterra teve que pagar cento e cinquenta mil marcos de prata pra soltar ele.»
// an English village square: a queue of peasants empties their purses into a ransom cart; the counter climbs to 150.000
scene('ric3', { mv: 'trackL', z1: 0.82, ty: 930, amt: 1.2 }, (p, lt) => {
  const tI = cue(p, 'Inglaterra'), tP = cue(p, 'pagar'), tC = cue(p, 'cento'), tS = cue(p, 'soltar');
  pl(0.12, () => { n1Sky('#8ab0d8', '#b8d0e8', '#e8f0f8'); s5Clouds(lt, 320, 3); });
  pl(0.4, () => { for (let i = 0; i < 7; i++) { const x = -250 + i * 250; cbShape(cbP.rr(x, 760, 220, 340, 4), '#f2ead8', { bb: [760, 1100], shade: 6, lw: 4 }); for (let k = 0; k < 3; k++) cbLine([[x, 800 + k * 100], [x + 220, 800 + k * 100]], { w: 10, c: '#5a3a26' }); cbShape(cbP.poly([[x - 20, 760], [x + 110, 620], [x + 240, 760]]), '#8a6a3a', { flat: true, shade: 0, lw: 4 }); }
    s5Flag(540, 700, 0.6, lt, { c1: '#ffffff', c2: '#e0403a' }); });
  pl(1, () => {
    s5Ground(1250, '#a8a088', '#888068', { stones: '#b8b098' });
    const fill = clamp((lt - tP) / Math.max(0.5, tS - tP));
    n2Cart(760, 1250, 0.95, fill, lt);
    hum(1000, G, 0.84, P_(C2.guard(0), { focus: null, eyes: 'open', mouth: 'flat', arms: ['hip', 'point'], flip: true }));
    [[120, 0], [300, 1], [480, 2]].forEach(([x, i], k) => { const giv = lt > tP + k * 0.4;
      hum(x, G, 0.78, P_(C2.peasant(i), { focus: k === 2 ? 'pz' : null, eyes: giv ? 'closed' : 'open', mouth: giv ? 'wavy' : 'frown', arms: giv ? ['down', [1.5, -0.4]] : ['down', 'hold'], hold: giv ? null : (hx, hy) => s5Bag(hx, hy + 30, 0.4, '#c8a46a') }));
      if (giv) { const u = mod(lt * 1.6 + k / 3, 1); ctx.save(); ctx.translate(lerp(x + 80, 700, u), 1000 - Math.sin(u * Math.PI) * 140); cbShape(cbP.ell(0, 0, 20, 20), '#d8dce4', { bb: [-20, 20], shade: 4, lw: 3.5 }); ctx.restore(); } });
  });
  pl(1.8, () => { cbShape(cbP.rr(-260, 1560, 400, 500, 10), '#7a6a4a', { bb: [1560, 2060], shade: 8, lw: 6 }); s3Barrel(1100, 2000, 1.5); });
  if (lt > tC - 0.1) { const v = Math.round(150000 * EZ.o3(clamp((lt - tC + 0.1) / 1.2))); fx(() => { const k = inK(lt, tC - 0.1, 0.3); ctx.save(); ctx.translate(540, 640); ctx.scale(k, k); cbShape(cbP.rr(-330, -80, 660, 150, 30), '#2b2b30', { flat: true, shade: 0, lw: 7 }); cbText(v.toLocaleString('pt-BR'), 0, 28, 84, { color: '#e8ecf4', stroke: 0 }); ctx.restore(); cbText('MARCOS DE PRATA', 540, 790, 50, { color: '#ffffff', stroke: 12 }); }); }
  else if (lt > tI - 0.1) fx(() => s4Tag('INGLATERRA PAGA', 540, 720, inK(lt, tI - 0.1, 0.3), '#5bc0ff'));
  sign('RICARDO', '= RICO', lt, 0);
});
// ================================================================ 33 «O rico era ele. Quem pagou foi o povo.»
// the road out of the village: Ricardo rides off laughing with his crown and a sack of gold; the peasants stand in a row
// turning their empty pockets out
scene('ric4', { mv: 'orbitR', z1: 0.85, ty: 930, amt: 1.0 }, (p, lt) => {
  const tR = cue(p, 'rico'), tQ = cue(p, 'Quem'), tPo = cue(p, 'povo');
  pl(0.12, () => { n1Sky('#ffb070', '#ffd6a0', '#fff0d0'); s5Sun(860, 520, 100, lt, '#fff0b0'); });
  pl(0.4, () => { cbShape(cbP.smooth([[-400, 1000], [-100, 780], [300, 860], [700, 760], [1500, 900], [1500, 1000]]), '#8ab06a', { flat: true, shade: 0, lw: 5 }); s5Fence(1050, -300, 1400); });
  pl(1, () => {
    s5Ground(1250, '#c8a878', '#a88858', { pebbles: '#b89868' });
    const q = lt > tQ - 0.1;
    if (!q) { hum(540, G, 0.92, P_(C2.ricardo, { focus: 'ric', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'hold'], hold: (hx, hy) => s5Bag(hx, hy + 40, 0.8, '#c8a46a', 'R') })); }
    else {
      const away = clamp((lt - tQ) / 1.2); hum(lerp(800, 1250, away), G - 40, 0.6, P_(C2.ricardo, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['cheer', 'hold'], walk: 1.4, hold: (hx, hy) => s5Bag(hx, hy + 40, 0.8, '#c8a46a') }));
      [[150, 0], [360, 1], [580, 2]].forEach(([x, i], k) => { hum(x, G, 0.82, P_(C2.peasant(i), { focus: k === 1 ? 'pz' : null, eyes: lt > tPo ? 'teary' : 'open', mouth: 'frown', brows: 0.5, arms: ['shrug', 'shrug'] }));
        for (const sd of [-1, 1]) cbShape(cbP.smooth([[x + sd * 50, G - 300], [x + sd * 90, G - 290], [x + sd * 80, G - 240], [x + sd * 50, G - 250]]), '#f2ead8', { flat: true, shade: 0, lw: 4 }); });
    }
  });
  pl(1.8, () => { for (const x of [-80, 1160]) { cbShape(cbP.ell(x, 1800, 220, 260), '#4f8f3a', { flat: true, shade: 0, lw: 6 }); } });
  if (lt > tR - 0.1 && lt < tQ) fx(() => bigText('O RICO ERA ELE', 540, 700, 78, inK(lt, tR - 0.1, 0.22), { color: '#ffd23f', rot: -0.03 }));
  if (lt > tQ) fx(() => cbStamp('QUEM PAGOU: O POVO', 540, 700, 56, clamp((lt - tQ) / 0.25), '#e0403a', -0.08));
  sign('RICARDO', '= RICO', lt, 0);
});
// ================================================================ 34 «E o seu nome? Comenta aqui embaixo.»
// a bright, cosy finish: a big blank name tag «OLÁ, MEU NOME É ___» with a pen writing dots; a comment balloon pops up
// and an arrow points down to the comments; the cast of the video peeks in from the sides
scene('pergunta', { mv: 'dollyIn', z1: 1.0, ty: 940, amt: 0.8, tin: 'iris' }, (p, lt) => {
  const tE = cue(p, 'seu'), tC = cue(p, 'Comenta');
  pl(0.3, () => { s5Grad(['#ffd23f', '#ffb02e', '#ff8a3a']); cbRays(540, 900, 1600, 1600, 0.3 + lt * 0.05, 0.12); });
  pl(1, () => {
    s5Ground(1300, '#ff9a3a', '#e07a2a', {});
    // the name tag
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04 + Math.sin(lt * 2) * 0.01); const k = inK(lt, 0, 0.35); ctx.scale(k, k);
    cbShape(cbP.rr(-360, -230, 720, 460, 34), '#ffffff', { bb: [-230, 230], shade: 8, lw: 8 }); cbShape(cbP.rr(-360, -230, 720, 160, [34, 34, 0, 0]), '#e0403a', { flat: true, shade: 0, lw: 8 });
    cbText('OLÁ, MEU NOME É', 0, -130, 50, { color: '#ffffff', stroke: 0 }); cbLine([[-280, 140], [280, 140]], { w: 6, c: '#c8c8d0' });
    const n = Math.floor(clamp((lt - tE) / 0.9) * 4); if (n > 0) cbText('?'.repeat(Math.min(3, n)), 0, 110, 110, { color: '#2b2b30', stroke: 0 }); focusAt(0, 0, 220, 'tag'); ctx.restore();
    // the cast peeks in: Jéssica with the monkey, Maria with her coffee, José baby, Ricardo with gold
    hum(130, G + 40, 0.72, P_(C2.jess, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'] })); n2Monkey(80, 720 + hop1(lt, 10, 6), 0.55, lt, { grin: true });
    hum(950, G + 40, 0.72, P_(C2.maria, { focus: null, eyes: 'happy', mouth: 'smile', arms: ['hip', 'hold'], flip: true, hold: (hx, hy) => n2Cup(hx, hy, 0.9, lt) }));
    if (lt > tC) { const u = EZ.back(clamp((lt - tC) / 0.35)); n2Comment(780, 520, 0.9 * u, lt); }
  });
  if (lt > tC) fx(() => { bigText('COMENTA AQUI ↓', 540, 1330, 70, inK(lt, tC, 0.22), { color: '#ffffff', rot: -0.02 }); });
  else if (lt > tE - 0.1) fx(() => bigText('E O SEU NOME?', 540, 520, 84, inK(lt, tE - 0.1, 0.22), { color: '#ffffff', rot: -0.03 }));
});
