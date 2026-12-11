// =====================================================================
//  SCENES «Nomes 5» — part B: Marcos → Gabriel/Rafael → Bruno/Bruna → Eduardo → Larissa → Felipe → «-ana» → fecho.
// =====================================================================
Object.assign(BADGE, { marcos1: 6, marcos2: 6, marcos3: 6, anjos: 7, saude: 7, brunos: 8, loira: 8, eduardo1: 9, eduardo2: 9, eduardo3: 9, larissa1: 10, larissa2: 10, felipe1: 11, felipe2: 11, felipe3: 11, anas: 12, anas2: 12, mariana: 12 });
const egypt5 = (lt, night) => { s5Grad(night ? ['#1a2050', '#3a3a7a', '#7a5a8a'] : ['#ffcf8a', '#ffe8b8', '#fff6e0']); if (night) { for (let k = 0; k < 18; k++) cbSparkle(60 + (k * 137) % 980, 120 + (k * 71) % 500, 10 + (k % 3) * 4, '#fff6c0'); cbShape(cbP.ell(860, 300, 70, 70), '#fff2c0', { flat: true, shade: 0, lw: 4 }); } else s5Sun(860, 300, 80, lt);
  n5Pyr(260, 1130, 1.0); n5Pyr(640, 1140, 0.65); cbPalm(980, 1150, 0.9, lt); };

// ================================================================ 13 «Marcos: o de Marte.»
// Marcos with a spear and shield; on «Marte» the red planet zooms in behind him and he strikes a hero pose
scene('marcos1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tM = cue(p, 'Marte'), on = lt > tM - 0.05;
  pl(0.2, () => { s5Grad(['#2a1a3a', '#5a2a4a', '#b8443a']); for (let k = 0; k < 14; k++) cbSparkle(60 + (k * 173) % 980, 120 + (k * 97) % 600, 12, '#fff6c0'); n4Mars(540, 560, on ? lerp(60, 230, EZ.back(clamp((lt - tM) / 0.4))) : 60, lt); });
  pl(1, () => {
    s5Ground(1300, '#b8643a', '#8a4a2a', {});
    hum(540, G + 30, 1.0, P_(N5.marcos, { focus: 'mco', eyes: on ? 'squint' : 'happy', mouth: on ? 'shout' : 'grin', arms: [on ? [2.7, 0.3] : 'hold', 'hold'], jump: hopAt4(lt, tM, 50, 0.3), hold: (hx, hy) => (hx < 540 ? s4Spear(hx, hy, -0.05, 1.0) : s3Shield(hx, hy, 0.9, 0)) }));
  });
  if (on) fx(() => cbStamp('MARTE', 540, 700, 120, clamp((lt - tM + 0.05) / 0.25), '#c4302a', -0.1));
  sign('MARCOS', '= O DE MARTE', lt, 0);
});
// ================================================================ 14 «E o corpo do São Marcos foi roubado do Egito…»
// Alexandria at night: two Venetian merchants tiptoe out of a church carrying a big basket; on «roubado» a lamp flicks on
scene('marcos2', { z1: 0.84, ty: 930 }, (p, lt) => {
  const tC = cue(p, 'corpo'), tR = cue(p, 'roubado'), tE = cue(p, 'Egito'), on = lt > tR - 0.05;
  pl(0.2, () => egypt5(lt, true));
  pl(1, () => {
    s5Ground(1300, '#c8a46a', '#a8843a', {});
    const x0 = lerp(380, 640, EZ.io(clamp(lt / 2.6)));
    for (let i = 0; i < 2; i++) hum(x0 + (i ? 240 : -240), G + 30, 0.82, P_(N5.venez(i), { focus: i ? 'vz' : null, eyes: on ? 'wide' : 'squint', mouth: on ? 'o' : 'smirk', arms: [[1.5, 0.3], [1.5, 0.3]], flip: i === 0, walk: on ? 0 : 1.1, jump: on ? hopAt4(lt, tR + i * 0.05, 50, 0.3) : 0 }));
    n5Basket(x0, G - 140, 0.85); if (lt > tC - 0.05) { ctx.save(); ctx.translate(x0, G - 400); cbShape(cbP.ell(0, 0, 150, 40), '#e8dcc0', { flat: true, shade: 0, lw: 4 }); ctx.restore(); ctx.lineWidth = 8; ctx.strokeStyle = '#ffd23f'; ctx.beginPath(); ctx.ellipse(x0 + 120, G - 450, 50, 16, 0, 0, TAU); ctx.stroke(); }
    if (on) { cbGlow(x0, G - 400, 420, '#fff2a0', 0.4); }
  });
  if (on) fx(() => cbStamp('ROUBADO!', 540, 640, 120, clamp((lt - tR + 0.05) / 0.22), '#e0403a', -0.1));
  if (lt > tE - 0.05) fx(() => bigText('DO EGITO', 540, 800, 90, inK(lt, tE - 0.05, 0.22), { color: '#ffd23f', rot: 0.05 }));
  sign('SÃO MARCOS', '= ROUBADO', lt, 0);
});
// ================================================================ 15 «…escondido debaixo de carne de porco.»
// the harbour check: the guard lifts the cloth — the basket is FULL of hams; he holds his nose and waves them through;
// a pig pokes its head out; the saint's halo glints underneath
scene('marcos3', { z1: 0.84, ty: 930, closeKey: 'fis' }, (p, lt) => {
  const tD = cue(p, 'debaixo'), tC = cue(p, 'carne'), tP = cue(p, 'porco'), open = lt > tC - 0.1;
  pl(0.2, () => { egypt5(lt, false); n3Ship(880, 1150, 0.7, lt); });
  pl(1, () => {
    s5Ground(1300, '#c8a46a', '#a8843a', {});
    n5Basket(540, G - 120, 0.95);
    if (open) { for (let k = 0; k < 4; k++) { const q = EZ.back(clamp((lt - tC + 0.1 - k * 0.06) / 0.3)); n5Ham(400 + k * 90, G - 380 - q * 120 - (k % 2) * 30, 0.8 * q, -0.4 + k * 0.25); } }
    if (lt > tP - 0.05) s4Pig(540, G - 330 - 60 * EZ.back(clamp((lt - tP) / 0.3)), 0.45, lt, {});
    if (lt > tD - 0.05 && !open) { ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#ffd23f'; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(lt * 10); ctx.beginPath(); ctx.ellipse(560, G - 400, 60, 18, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    hum(180, G + 30, 0.92, P_(N5.fiscal, { focus: 'fis', eyes: open ? 'squint' : 'open', mouth: open ? 'wavy' : 'flat', arms: open ? [[2.6, 1.5], 'wave'] : ['point', 'hip'], lean: open ? -0.15 : 0, jump: hopAt4(lt, tP, 40, 0.3) }));
    if (open) { ctx.save(); ctx.globalAlpha = 0.7; for (let k = 0; k < 3; k++) { const q = mod(lt * 1.2 + k / 3, 1); cbLine([[460 + k * 60, G - 450 - q * 200], [480 + k * 60 + Math.sin(q * 9) * 20, G - 520 - q * 200]], { w: 8, c: '#9be37a', curve: true }); } ctx.restore(); }
    hum(900, G + 30, 0.8, P_(N5.venez(0), { focus: null, eyes: 'happy', mouth: 'smirk', arms: ['hip', 'wave'], flip: true }));
  });
  if (lt > tP - 0.05) fx(() => cbStamp('PORCO!', 540, 660, 130, clamp((lt - tP + 0.05) / 0.22), '#ff7f9f', -0.1));
  sign('SÃO MARCOS', 'DEBAIXO DO PORCO', lt, 0);
});
// ================================================================ 16 «Gabriel: Deus é forte. Rafael: Deus cura.»
// the clouds: angel Gabriel lifts a dumbbell (FORTE), then angel Rafael heals a man's bandaged arm with a sparkle (CURA)
scene('anjos', { z1: 0.84, ty: 930 }, (p, lt) => {
  const tG = cue(p, 'Gabriel'), tF = cue(p, 'forte'), tR = cue(p, 'Rafael'), tC = cue(p, 'cura'), raf = lt > tR - 0.1;
  pl(0.2, () => { s5Grad(['#9fd8ff', '#cfeaff', '#fff6e8']); cbRays(540, 300, 1600, 1600, lt * 0.15, 0.12); for (let k = 0; k < 5; k++) n1Cloud(100 + k * 230, 1180 + (k % 2) * 40, 1.4, '#ffffff'); });
  pl(1, () => {
    const gx = raf ? 260 : 540;
    n5Wings(gx, G - 420, 0.9, lt); hum(gx, G + 10, raf ? 0.82 : 1.0, P_(N5.gabriel, { focus: raf ? null : 'gab', noShadow: true, eyes: 'happy', mouth: lt > tF - 0.05 ? 'grin' : 'smile', arms: lt > tF - 0.05 ? [[2.7, 2.2], [2.7, 2.2]] : ['hip', 'wave'], jump: hopAt4(lt, tF, 40, 0.3), hold: lt > tF - 0.05 ? (hx, hy) => (hx < gx ? n2Dumbbell(gx, hy - 40, 0.9, 0) : 0) : undefined }));
    if (raf) { const k = EZ.back(clamp((lt - tR + 0.1) / 0.3)); n5Wings(800, G - 420 - (1 - k) * 600, 0.9, lt); hum(800, G + 10 - (1 - k) * 600, 0.9, P_(N5.rafael, { focus: 'raf', noShadow: true, eyes: 'happy', mouth: 'smile', arms: ['point', 'hip'], flip: true }));
      const cured = lt > tC - 0.05; hum(560, G + 30, 0.7, P_(C2.viewer(2), { focus: null, eyes: cured ? 'happy' : 'teary', mouth: cured ? 'grin' : 'wavy', arms: cured ? ['cheer', 'cheer'] : ['hold', 'down'], jump: cured ? hop4(lt, 14, 9) : 0, noShadow: true }));
      if (cured) n1Spark(560, G - 300, lt, 10, 200); }
  });
  if (lt > tF - 0.05 && !raf) fx(() => cbStamp('FORTE', 540, 700, 120, clamp((lt - tF + 0.05) / 0.25), '#e0a000', -0.1));
  if (lt > tC - 0.05) fx(() => cbStamp('CURA', 540, 700, 120, clamp((lt - tC + 0.05) / 0.25), '#2fb3a8', 0.08));
  sign(raf ? 'RAFAEL' : 'GABRIEL', raf ? '= DEUS CURA' : '= DEUS É FORTE', lt, 0);
});
// ================================================================ 17 «Juntando os dois… plano de saúde.»
// the two angels high-five; FLASH — the health-insurance card appears between them, a crowd of patients cheers
scene('saude', { z1: 0.86, ty: 930 }, (p, lt) => {
  const tJ = cue(p, 'Juntando'), tD = cue(p, 'dois'), tP = cue(p, 'plano'), card = lt > tP - 0.05;
  pl(0.2, () => { s5Grad(['#9fd8ff', '#cfeaff', '#fff6e8']); cbRays(540, 700, 1800, 1800, lt * 0.2, card ? 0.18 : 0.08); for (let k = 0; k < 5; k++) n1Cloud(100 + k * 230, 1180 + (k % 2) * 40, 1.4, '#ffffff'); });
  pl(1, () => {
    const m = EZ.io(clamp((lt - tJ) / Math.max(0.3, tD - tJ + 0.2)));
    for (let i = 0; i < 2; i++) { const x = lerp([160, 920][i], [400, 680][i], m); n5Wings(x, G - 420, 0.8, lt); hum(x, G + 10, 0.85, P_(i ? N5.rafael : N5.gabriel, { focus: card ? null : (i ? 'raf' : 'gab'), noShadow: true, eyes: 'happy', mouth: 'grin', arms: i ? ['up', 'hip'] : ['hip', 'up'], flip: i === 1, jump: card ? hop4(lt, 12, 8 + i) : 0 })); }
    if (lt > tD - 0.05 && lt < tP) pow4(540, G - 560, lt, tD, 0.8);
    if (card) { n5HealthCard(540, 700, 0.95, EZ.back(clamp((lt - tP + 0.05) / 0.3)), lt); focusAt(540, 700, 330, 'card'); }
  });
  if (card) flashOver(lt, tP - 0.05, 0.18, 0.5);
  sign('GABRIEL + RAFAEL', '= PLANO DE SAÚDE', lt, 0);
});
// ================================================================ 18 «Bruno: o moreno. Bruna: a morena.»
// a beach boardwalk: Bruno and Bruna, both dark-haired, pop in one after the other with their tags
scene('brunos', { z1: 0.86, ty: 930 }, (p, lt) => {
  const tB = cue(p, 'Bruno'), tM = cue(p, 'moreno'), tA = cue(p, 'Bruna'), tN = cue(p, 'morena'), two = lt > tA - 0.1;
  pl(0.2, () => { s5Grad(['#ffb46a', '#ffd89a', '#fff2d0']); s5Sun(540, 760, 120, lt); cbSea(1050, 300); cbPalm(100, 1150, 1.0, lt); cbPalm(980, 1150, 1.0, lt + 1, true); });
  pl(1, () => {
    s5Ground(1300, '#f2d89a', '#d8b878', {});
    const gb = hum(two ? 330 : 540, G + 30, 1.0, P_(N5.bruno, { focus: 'bru', eyes: 'happy', mouth: lt > tM - 0.05 ? 'grin' : 'smile', arms: lt > tM - 0.05 ? ['point', 'hip'] : ['wave', 'hip'], jump: hopAt4(lt, tM, 40, 0.3) }));
    let ga = null; if (two) ga = hum(slide4(lt, tA - 0.1, 1350, 770, 0.35), G + 30, 0.98, P_(N5.bruna, { focus: 'brn', eyes: 'happy', mouth: lt > tN - 0.05 ? 'grin' : 'smile', arms: ['hip', 'wave'], flip: true, jump: hopAt4(lt, tN, 40, 0.3) }));
    if (lt > tM - 0.05) n5Badge(gb.head[0] + 10, gb.head[1] + 260, 'BRUNO', 'MORENO', inK(lt, tM - 0.05, 0.25), '#ff9f43');
    if (ga && lt > tN - 0.05) n5Badge(ga.head[0] + 10, ga.head[1] + 260, 'BRUNA', 'MORENA', inK(lt, tN - 0.05, 0.25), '#8a5ab8', -0.06);
  });
  sign(two ? 'BRUNO + BRUNA' : 'BRUNO', two ? '= MORENO E MORENA' : '= O MORENO', lt, 0);
});
// ================================================================ 19 «E metade das Brunas… é loira.»
// a beauty salon: a row of Brunas under the dryers; on «loira» the towels come off — BLONDE, every one; Bruno gasps
scene('loira', { z1: 0.84, ty: 930, closeKey: 'brn' }, (p, lt) => {
  const tM = cue(p, 'metade'), tL = cue(p, 'loira'), on = lt > tL - 0.05;
  pl(0.2, () => { s4Wall('#ffd0e0', '#ffb0c8'); for (let k = 0; k < 3; k++) { cbShape(cbP.rr(80 + k * 330, 360, 260, 320, 130), '#ffffff', { flat: true, shade: 0, lw: 6 }); s4Mirror(210 + k * 330, 520, 200, 260, 1); } });
  pl(1, () => {
    s3Floor(1300, '#f2e6f0', '#d8c8d8', { tiles: true });
    n5Dye(980, 1260, 0.9, 0.1); n5Dye(900, 1280, 0.75, -0.1);
    for (let i = 0; i < 2; i++) { const x = [300, 680][i], bl = on && i === 1; const g = hum(x, G + 30, 0.95, P_(bl ? N5.brunaLoira : N5.bruna, { key: 'bn' + i, focus: i === 1 ? 'brn' : null, eyes: on ? 'happy' : 'closed', mouth: on ? 'grin' : 'smile', arms: on ? (bl ? [[2.6, 1.2], 'hip'] : ['hip', 'wave']) : ['hip', 'hip'], hat: !on ? 'kerchief' : null, hatC: '#ffffff', jump: bl ? hopAt4(lt, tL, 50, 0.3) : 0, flip: i === 1 }));
      if (bl) { n1Spark(g.head[0], g.head[1] - 60, lt, 8, 180); } }
    if (lt > tM - 0.05) { const k = inK(lt, tM - 0.05, 0.25); ctx.save(); ctx.translate(540, 1460); ctx.scale(k, k); cbShape(cbP.rr(-140, -50, 280, 100, 20), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('1/2', 0, 30, 70, { color: '#e0403a', stroke: 0 }); ctx.restore(); }
  });
  if (on) fx(() => cbStamp('LOIRA!', 540, 660, 130, clamp((lt - tL + 0.05) / 0.22), '#e0a000', -0.1));
  if (on) flashOver(lt, tL - 0.05, 0.16, 0.5);
  sign('BRUNA', '= A MORENA... LOIRA', lt, 0);
});
// ================================================================ 20 «Eduardo: o guardião da riqueza.»
// the treasury: Eduardo the guard stands in front of a gold chest, crossing his spear; coins glitter
scene('eduardo1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tG = cue(p, 'guardião'), tR = cue(p, 'riqueza'), on = lt > tR - 0.05;
  pl(0.2, () => { s4Wall('#5a4a3a', '#3a2e24'); for (const x of [180, 900]) s3Torch(x, 700, lt, x); cbMoneyStack(160, 1180, 1.0, 5, 1); cbMoneyStack(920, 1180, 1.0, 4, 1); });
  pl(1, () => {
    s3Floor(1300, '#8a7a6a', '#6a5a4a', { tiles: true });
    n2Chest(760, 1290, 1.0, on ? 1 : 0.3, lt); if (on) { cbGlow(760, 1100, 300, '#ffd23f', 0.5); n1Spark(760, 1050, lt, 8, 200); }
    hum(380, G + 30, 1.0, P_(N5.guardiao, { focus: 'edu', eyes: lt > tG - 0.05 ? 'squint' : 'open', mouth: 'smirk', brows: -0.5, arms: ['hold', 'hip'], jump: hopAt4(lt, tG, 30, 0.3), hold: (hx, hy) => s4Spear(hx, hy, lt > tG - 0.05 ? 0.35 : 0, 1.1) }));
    if (on) n1CoinRain(lt, tR, 12, 600, 1000, 'e1');
  });
  if (lt > tG - 0.05) fx(() => cbStamp('GUARDIÃO', 540, 640, 100, clamp((lt - tG + 0.05) / 0.25), '#7a1f4a', -0.08));
  if (on) fx(() => cbStamp('DA RIQUEZA', 540, 780, 100, clamp((lt - tR + 0.05) / 0.25), '#e0a000', 0.06));
  sign('EDUARDO', '= GUARDIÃO DA RIQUEZA', lt, 0);
});
// ================================================================ 21 «E o rei Eduardo Oito largou a coroa inteira…»
// Buckingham hall: King Edward VIII lifts the crown off his head and DROPS it on the cushion — CLANG; the butler faints
scene('eduardo2', { z1: 0.86, ty: 930, closeKey: 'ed8' }, (p, lt) => {
  const tO = cue(p, 'Oito'), tL = cue(p, 'largou'), tC = cue(p, 'coroa'), drop = clamp((lt - tL + 0.1) / 0.4);
  pl(0.2, () => { s4Wall('#c4302a', '#8a1f1a'); for (let k = 0; k < 3; k++) cbShape(cbP.rr(140 + k * 300, 320, 200, 520, [100, 100, 0, 0]), '#ffd8a0', { flat: true, shade: 0, lw: 6 }); });
  pl(1, () => {
    s3Floor(1300, '#e8c14a', '#c8a03a', { tiles: true });
    cbShape(cbP.rr(700, 1150, 260, 150, 10), '#5a3a26', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(830, 1140, 140, 40), '#c4302a', { flat: true, shade: 0, lw: 5 });
    const g = hum(420, G + 30, 1.0, P_(N5.eduardo8, { focus: 'ed8', eyes: drop > 0 ? 'happy' : 'open', mouth: drop > 0 ? 'grin' : 'smile', arms: drop > 0 ? ['wave', 'hip'] : [[2.6, 0.4], 'hip'], jump: hopAt4(lt, tO, 30, 0.3) }));
    const cx = lerp(g.head[0], 830, EZ.i2(drop)), cy = drop > 0 ? lerp(g.head[1] - 110, 1100, EZ.i2(drop)) - Math.sin(drop * Math.PI) * 200 : g.head[1] - 110;
    n2Crown(cx, cy, 1.0, drop * 3);
    const faint = clamp((lt - tC) / 0.4);
    hum(960, G + 30, 0.78, P_(N5.mordomo, { focus: null, eyes: faint > 0 ? 'closed' : 'wide', mouth: faint > 0 ? 'o' : 'flat', arms: faint > 0 ? ['up', 'up'] : ['hold', 'hold'], flip: true, lean: -faint * 0.9 }));
    if (drop >= 1 && lt - tL < 1.0) s3RingWaves(830, 1100, lt, tL + 0.3, 3, '#ffd23f');
  });
  if (drop > 0) fx(() => cbStamp('LARGOU!', 540, 640, 120, clamp((lt - tL + 0.05) / 0.22), '#e0403a', -0.1));
  sign('EDUARDO VIII', 'LARGOU A COROA', lt, 0);
});
// ================================================================ 22 «…pra casar com uma divorciada.»
// a wedding: Edward and the American Wallis under a flower arch; her tag «DIVORCIADA ×2»; rice and hearts fly
scene('eduardo3', { z1: 0.86, ty: 930, closeKey: 'wal' }, (p, lt) => {
  const tC = cue(p, 'casar'), tD = cue(p, 'divorciada'), on = lt > tD - 0.05;
  pl(0.2, () => { s5Grad(['#ffd0e0', '#ffe8f0', '#fff8fa']); cbFlowerArch(540, 1250, 1.2, lt); });
  pl(1, () => {
    s5Ground(1300, '#bfe8a0', '#9fd080', {});
    hum(380, G + 30, 0.95, P_(N5.eduardo8, { focus: 'ed8', eyes: 'happy', mouth: 'grin', arms: ['hip', [1.8, 0.5]], jump: hopAt4(lt, tC, 30, 0.3) }));
    const g = hum(700, G + 30, 0.95, P_(N5.wallis, { focus: 'wal', eyes: on ? 'happy' : 'open', mouth: on ? 'smirk' : 'smile', arms: [[1.8, 0.5], on ? 'wave' : 'hip'], flip: true }));
    cbFlagUS(900, 1050, 0.55);
    if (lt > tC - 0.05) { s5Hearts(540, 700, lt - tC, 6); cbPetals(lt, 30, 'w5', {}); }
    if (on) n4SoldTag(g.head[0] + 120, g.head[1] + 200, 1.0, EZ.back(clamp((lt - tD + 0.05) / 0.25)), 'DIVORCIADA', 0.12);
  });
  if (on) fx(() => cbStamp('DIVORCIADA', 540, 640, 100, clamp((lt - tD + 0.05) / 0.25), '#8a5ab8', -0.1));
  sign('EDUARDO VIII', '+ WALLIS', lt, 0);
});
// ================================================================ 23 «Larissa: uma cidade grega.»
// a Greek hill with a temple: Larissa stands on a giant map of Greece; on «cidade» a pin with her name drops on it
scene('larissa1', { z1: 0.88, ty: 930 }, (p, lt) => {
  const tC = cue(p, 'cidade'), tG = cue(p, 'grega'), on = lt > tC - 0.05;
  pl(0.2, () => { s5Grad(['#3f8fd8', '#8fc8f8', '#f2f8ff']); s5Sun(880, 300, 80, lt); cbSea(1100, 300); n5Temple(300, 1120, 0.8); });
  pl(1, () => {
    s5Ground(1300, '#f2e6c8', '#d8c8a0', {});
    if (on) { n5Map(780, 1000, 0.7, inK(lt, tC - 0.05, 0.3), lt, 'gr'); const py = lerp(500, 960, EZ.back(clamp((lt - tC) / 0.3))); cbPin(760, py, 1.4, '#e0403a'); n4TagHi(760, py - 150, 'LARISSA', '', 1, 0, 34); }
    hum(on ? 330 : 540, G + 30, 1.0, P_(N5.larissa, { focus: 'lar', eyes: on ? 'wide' : 'happy', mouth: on ? 'o' : 'grin', arms: on ? ['point', 'hip'] : ['wave', 'hip'], jump: hopAt4(lt, tC, 40, 0.3) }));
  });
  if (lt > tG - 0.05) fx(() => cbStamp('CIDADE GREGA', 540, 640, 96, clamp((lt - tG + 0.05) / 0.25), '#1f5aa8', -0.08));
  sign('LARISSA', '= CIDADE GREGA', lt, 0);
});
// ================================================================ 24 «Desculpa… você tem nome de endereço.»
// a mailbox street: the postman reads an envelope «LARISSA, GRÉCIA», looks at Larissa, then at the map — and drops the
// letter on her head; a GPS pin bobs over her
scene('larissa2', { z1: 0.86, ty: 930, closeKey: 'lar' }, (p, lt) => {
  const tD = cue(p, 'Desculpa'), tE = cue(p, 'endereço'), on = lt > tE - 0.05;
  pl(0.2, () => { s5Grad(['#7fc8f8', '#b8e2ff', '#fff2d0']); for (let k = 0; k < 5; k++) s5Blocks(-160 + k * 280, 520 + (k % 2) * 80, 240, 900, ['#ffffff', '#bfe3ff', '#ffffff', '#ffe2a0', '#ffffff'][k], { bh: 80, bw: 70 }); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', { stones: '#d8d8e0' });
    const g = hum(720, G + 30, 1.0, P_(N5.larissa, { focus: 'lar', eyes: on ? 'wide' : 'open', mouth: on ? 'shout' : 'smile', arms: on ? ['up', 'up'] : ['hip', 'hip'], flip: true, jump: hopAt4(lt, tE, 40, 0.3) }));
    hum(300, G + 30, 0.92, P_(N5.carteiro, { focus: on ? null : 'cat', eyes: lt > tD - 0.05 ? 'squint' : 'open', mouth: tk4(lt, 0.4, 6), arms: [lt > tD - 0.05 ? 'point' : 'hold', 'hold'], hold: (hx, hy) => (hx > 300 && !on ? n5Letter(hx + 60, hy - 60, 0.6, 0.05, 'LARISSA', 'GRÉCIA') : 0) }));
    if (on) { const q = EZ.back(clamp((lt - tE) / 0.35)); n5Letter(g.head[0], lerp(g.head[1] - 500, g.head[1] - 150, q), 0.7, -0.1, 'LARISSA', 'GRÉCIA'); cbPin(g.head[0] + 150, g.head[1] - 260 + Math.sin(lt * 6) * 14, 1.2, '#e0403a'); }
  });
  if (on) fx(() => cbStamp('ENDEREÇO', 540, 660, 110, clamp((lt - tE + 0.05) / 0.25), '#e0403a', -0.1));
  if (lt > tD - 0.05 && !on) fx(() => bigText('DESCULPA...', 540, 640, 100, inK(lt, tD - 0.05, 0.22), { color: '#ffffff', rot: -0.04 }));
  sign('LARISSA', '= ENDEREÇO', lt, 0);
});
// ================================================================ 25 «Felipe: amigo dos cavalos.»
// a farm: Felipe hugs a horse, hearts; a second horse nuzzles him from behind
scene('felipe1', { z1: 0.88, ty: 930 }, (p, lt) => {
  const tA = cue(p, 'amigo'), tC = cue(p, 'cavalos'), on = lt > tA - 0.05;
  pl(0.2, () => { s5Grad(['#9fd0f0', '#cfe8ff', '#f2f6e0']); n3Hills(1120, lt); cbFence(1180); });
  pl(1, () => {
    s5Ground(1300, '#8fc04a', '#6fa03a', {});
    n3Horse(800, 1300, 0.9, lt, {}); if (lt > tC - 0.05) n3Horse(slide4(lt, tC - 0.05, -500, 150, 0.4), 1330, 0.6, lt, { flip: true });
    hum(420, G + 30, 1.0, P_(N5.felipe, { focus: 'fel', eyes: 'happy', mouth: on ? 'grin' : 'smile', arms: on ? [[1.9, 0.6], [1.9, 0.6]] : ['wave', 'hip'], lean: on ? -0.1 : 0, jump: hopAt4(lt, tA, 30, 0.3) }));
    if (on) s5Hearts(640, 700, lt - tA, 6);
  });
  if (lt > tC - 0.05) fx(() => cbStamp('AMIGO DOS CAVALOS', 540, 660, 80, clamp((lt - tC + 0.05) / 0.25), '#a8643a', -0.08));
  sign('FELIPE', '= AMIGO DOS CAVALOS', lt, 0);
});
// ================================================================ 26 «E tem um país inteiro com o nome dele…»
// the map room: King Felipe II in black points at the globe; ships sail across to a group of islands
scene('felipe2', { z1: 0.86, ty: 930, closeKey: 'fe2' }, (p, lt) => {
  const tP = cue(p, 'país'), tN = cue(p, 'nome'), on = lt > tP - 0.05;
  pl(0.2, () => { s4Wall('#e8d8b8', '#c8b898'); cbShape(cbP.rr(140, 300, 800, 560, 20), '#8a5a3a', { flat: true, shade: 0, lw: 6 }); n5Map(540, 580, 0.95, 1, lt, 'ph', on ? 0.5 + 0.5 * Math.sin(lt * 6) : 0); n3Ship(lerp(250, 560, clamp(lt / 2)), 620, 0.25, lt); });
  pl(1, () => {
    s3Floor(1300, '#a8843a', '#8a6a2a', { tiles: true });
    cbGlobe(820, 1150, 130, lt * 0.5, 0.2, {});
    hum(380, G + 30, 1.0, P_(N5.felipe2, { focus: 'fe2', eyes: on ? 'happy' : 'open', mouth: lt > tN - 0.05 ? 'grin' : 'smile', arms: ['point', 'hip'], jump: hopAt4(lt, tN, 40, 0.3) }));
  });
  if (on) fx(() => cbStamp('UM PAÍS INTEIRO', 540, 700, 84, clamp((lt - tP + 0.05) / 0.25), '#c4302a', -0.06));
  sign('FELIPE II', 'DA ESPANHA', lt, 0);
});
// ================================================================ 27 «…as Filipinas.»
// the islands light up gold with the name FILIPINAS and a crowd of islanders waving at Felipe
scene('felipe3', { z1: 0.86, ty: 930 }, (p, lt) => {
  const tF = cue(p, 'Filipinas'), on = lt > tF - 0.05;
  pl(0.2, () => { s5Grad(['#3fb8e8', '#8fd8f8', '#e8f8ff']); s5Sun(860, 300, 90, lt); cbSea(1050, 400); n5Island(280, 1080, 0.5, lt); n5Island(800, 1060, 0.45, lt + 1); });
  pl(1, () => {
    s5Ground(1300, '#f2d89a', '#d8b878', {});
    for (let i = 0; i < 4; i++) { const x = 130 + i * 270; hum(x, G + 30, 0.72, P_(N5.moca(i + 1), { key: 'ph' + i, focus: i === 1 ? 'ph' : null, eyes: 'happy', mouth: on ? 'grin' : 'smile', arms: on ? ['cheer', 'cheer'] : ['wave', 'hip'], flip: i > 1, jump: on ? hopAt4(lt, tF + i * 0.05, 50, 0.3) : 0 })); }
    if (on) cbConfetti('ph', 30, -300);
  });
  if (on) fx(() => bigText('FILIPINAS', 540, 640, 140, inK(lt, tF - 0.05, 0.25) * (1 + 0.03 * Math.sin(lt * 10)), { color: '#ffd23f', rot: -0.04 }));
  sign('FILIPINAS', '= TERRA DO FELIPE', lt, 0);
});
// ================================================================ 28 «E as «anas»?»
// a party: three women stand up one after another; their name tags highlight the ANA at the end
scene('anas', { z1: 0.86, ty: 930, fixed: true }, (p, lt) => {
  const tA = cue(p, 'anas');
  pl(0.2, () => { s4Wall('#ff9fb5', '#ff7f9f'); cbRays(540, 900, 1600, 1600, lt * 0.2, 0.12); cbBunting(540, 360, 1100, 'party'); });
  pl(1, () => {
    s3Floor(1300, '#c86a8a', '#a84a6a', {});
    ctx.save(); ctx.translate(540, 900); ctx.scale(1.15, 1.15); ctx.translate(-540, -900);
    const who = [N5.juliana, N5.luciana, N5.mariana], nm = ['JULI', 'LUCI', 'MARI'];
    for (let i = 0; i < 3; i++) { const x = [240, 540, 840][i], k = EZ.back(clamp((lt - i * 0.12) / 0.3)); hum(x, G + 40 - (1 - k) * 300, 0.8, P_(who[i], { focus: i === 1 ? 'lcn' : null, eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], jump: hopAt4(lt, tA + i * 0.06, 40, 0.3) }));
      n4TagHi(x, 1450, nm[i], 'ANA', k, lt > tA - 0.05 ? 0.6 + 0.4 * Math.sin(lt * 8 + i) : 0, 40); }
    ctx.restore();
  });
  fx(() => bigText('E AS «ANAS»?', 540, 560, 110, inK(lt, 0, 0.2), { color: '#ffffff', rot: -0.03 }));
});
// ================================================================ 29 «Juliana: a do Júlio. Luciana: a do Lúcio.»
// Juliana links arms with Júlio in a toga (badge DO JÚLIO); then Luciana with Lúcio (badge DO LÚCIO)
scene('anas2', { z1: 0.86, ty: 930 }, (p, lt) => {
  const tJ = cue(p, 'Júlio'), tL = cue(p, 'Luciana'), tU = cue(p, 'Lúcio'), sec = lt > tL - 0.1;
  pl(0.2, () => { rome5(lt); });
  pl(1, () => {
    s5Ground(1300, '#d8c08a', '#b8a06a', {});
    const woman = sec ? N5.luciana : N5.juliana, man = sec ? N5.lucio : N5.julio, tM = sec ? tU : tJ, st = sec ? tL - 0.1 : 0;
    const g = hum(380, G + 30, 1.0, P_(woman, { focus: sec ? 'lcn' : 'jul', eyes: 'happy', mouth: 'grin', arms: ['wave', lt > tM - 0.05 ? [1.7, 0.5] : 'hip'], jump: sec && lt - st < 0.4 ? hop4(lt, 30, 8) : 0 }));
    hum(slide4(lt, tM - 0.25, 1350, 720, 0.3), G + 30, 1.0, P_(man, { focus: sec ? 'lco' : 'jlo', eyes: 'happy', mouth: 'smirk', arms: [[1.7, 0.5], 'hip'], flip: true, hold: undefined }));
    if (lt > tM - 0.05) { n3Laurel(720, G - 690, 0.6, 0); n5Badge(g.head[0] + 20, g.head[1] + 260, 'OLÁ, EU SOU', sec ? 'DO LÚCIO' : 'DO JÚLIO', EZ.back(clamp((lt - tM + 0.05) / 0.25)), sec ? '#3f6fb8' : '#7a1f4a'); }
  });
  sign(sec ? 'LUCIANA' : 'JULIANA', sec ? '= A DO LÚCIO' : '= A DO JÚLIO', lt, 0);
});
// ================================================================ 30 «E Mariana nem é Maria mais Ana… é a do Mário.»
// the tags MARIA + ANA fly together — a big red X smashes them; on «Mário» a moustached Mário pops up next to Mariana and
// she gets the badge DO MÁRIO
scene('mariana', { z1: 0.86, ty: 930 }, (p, lt) => {
  const tN = cue(p, 'nem'), tM = cueX(p, 'Maria'), tA = cueX(p, 'Ana'), tR = cue(p, 'Mário'), mario = lt > tR - 0.1;
  pl(0.2, () => { s4Wall('#c8f0b0', '#a8d890'); cbRays(540, 700, 1600, 1600, lt * 0.15, 0.1); });
  pl(1, () => {
    s3Floor(1300, '#7ab04a', '#5a903a', {});
    const g = hum(mario ? 360 : 540, G + 30, 1.0, P_(N5.mariana, { focus: 'mri', eyes: mario ? 'wide' : 'happy', mouth: mario ? 'o' : 'grin', arms: mario ? ['up', 'up'] : ['wave', 'hip'], jump: hopAt4(lt, tR, 50, 0.3) }));
    if (mario) { hum(slide4(lt, tR - 0.1, -350, 760, 0.3), G + 30, 1.0, P_(N5.mario, { focus: 'mro', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], flip: true, jump: hop4(lt, 10, 7) }));
      n5Badge(g.head[0] + 20, g.head[1] + 260, 'OLÁ, EU SOU', 'DO MÁRIO', EZ.back(clamp((lt - tR) / 0.25)), '#3f6fb8'); }
  });
  if (lt > tN - 0.05 && !mario) fx(() => bigText('NEM É...', 540, 500, 100, inK(lt, tN - 0.05, 0.22), { color: '#ffffff', rot: -0.04 }));
  if (!mario) fx(() => { const km = inK(lt, tM - 0.05, 0.25), ka = inK(lt, tA - 0.05, 0.25); if (lt > tM - 0.05) n4TagHi(290, 680, 'MARIA', '', km, 0, 54); if (lt > tA - 0.05) { cbText('+', 540, 704, 90 * ka, { color: '#ffffff', stroke: 10 }); n4TagHi(790, 680, 'ANA', '', ka, 0, 54); }
    if (lt > tA + 0.2) n5Cross(540, 680, 320, EZ.back(clamp((lt - tA - 0.2) / 0.2))); });
  if (mario) fx(() => cbStamp('A DO MÁRIO', 540, 640, 110, clamp((lt - tR + 0.05) / 0.25), '#3f6fb8', -0.1));
  sign('MARIANA', mario ? '= A DO MÁRIO' : '= MARIA + ANA?', lt, 0);
});
// ================================================================ 31 «Então milhões de brasileiras são… «a do fulano».»
// a huge crowd of women with name badges; on «fulano» every badge flips to «DO FULANO»
scene('milhoes5', { z1: 0.75, ty: 930 }, (p, lt) => {
  const tF = cue(p, 'fulano'), on = lt > tF - 0.1;
  pl(0.2, () => { s5Grad(['#ffd27a', '#ffe8b0', '#fff6dc']); cbRays(540, 600, 1800, 1800, lt * 0.12, 0.12); s5Flag(900, 760, 1.0, lt, { c: '#3f9a4a' }); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', {});
    let k = 0; for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 70 + i * 190 + (r % 2) * 95, y = G - 220 + r * 140, front = r === 2 && i === 2;
      const g = hum(x, y, 0.5 + r * 0.06, P_(N5.moca(k), { key: 'm' + k, focus: front ? 'mc' : null, eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: on ? ['cheer', 'hip'] : ['wave', 'down'], flip: i % 2 === 0, jump: on ? hopAt4(lt, tF + k * 0.02, 30, 0.3) : 0 }));
      if (r === 2) n5Badge(g.head[0], g.head[1] + 200, 'OLÁ', on ? 'DO FULANO' : '...', 0.6, '#e0403a', 0.05); k++; }
  });
  fx(() => bigText('MILHÕES', 540, 520, 120, inK(lt, 0, 0.25), { color: '#ffd23f', rot: -0.03 }));
  if (on) fx(() => cbStamp('A DO FULANO', 540, 700, 100, clamp((lt - tF + 0.1) / 0.25), '#e0403a', -0.1));
});
// ================================================================ 32 «E mais de três milhões… têm nome de vó.»
// the callback: a crowd of grannies in rocking chairs knitting, all with ANA badges; the hook's Ana winks
scene('avos', { z1: 0.8, ty: 930 }, (p, lt) => {
  const tT = cue(p, 'três'), tV = cue(p, 'vó'), on = lt > tV - 0.1;
  pl(0.2, () => { living5(lt); });
  pl(1, () => {
    s3Floor(1300, '#e8c8a0', '#c8a47a', { tiles: true });
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const x = 150 + i * 260 + r * 80 - 40, y = G - 140 + r * 170, front = r === 1 && i === 1;
      n5Rocker(x + 20, y, 0.6 + r * 0.1, Math.sin(lt * 3 + i) * 0.06);
      const g = hum(x, y, front ? 0.86 : 0.62 + r * 0.06, P_(front ? N5.anaVo : N5.vo(i + r * 4), { key: 'v' + r + i, focus: front ? 'ana' : null, eyes: on && front ? 'happy' : 'closed', mouth: 'smile', arms: ['hold', 'hold'], jump: on ? hopAt4(lt, tV + i * 0.04, 30, 0.3) : 0, hold: (hx, hy) => (hx < x ? n5Yarn(hx + 30, hy + 20, 30, ['#ff7fa8', '#7fd6ff', '#9be37a', '#ffd23f'][i]) : 0) }));
      ctx.save(); ctx.translate(g.head[0], g.head[1] + (front ? 300 : 220)); const s = front ? 1 : 0.7; ctx.scale(s, s); cbShape(cbP.rr(-60, -22, 120, 44, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('ANA', 0, 10, 28, { color: '#8a5ab8', stroke: 0 }); ctx.restore(); }
  });
  if (lt > tT - 0.05) fx(() => bigText('+3 MILHÕES', 540, 520, 110, inK(lt, tT - 0.05, 0.25), { color: '#ffffff', rot: -0.03 }));
  if (on) fx(() => cbStamp('NOME DE VÓ', 540, 720, 110, clamp((lt - tV + 0.1) / 0.25), '#8a5ab8', -0.1));
});
// ================================================================ 33 «E qual é o teu nome?»
scene('pergunta5', { z1: 1.0, ty: 940 }, (p, lt) => {
  const tQ = cue(p, 'qual'), tN = cue(p, 'nome');
  pl(0.3, () => { s5Grad(['#ff9fd0', '#ff7fb0', '#ff5f8f']); cbRays(540, 900, 1600, 1600, 0.3 + lt * 0.05, 0.12); });
  pl(1, () => {
    s5Ground(1300, '#e04a7a', '#c03a6a', {});
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04 + Math.sin(lt * 2) * 0.01); const k = inK(lt, 0, 0.35); ctx.scale(k, k);
    cbShape(cbP.rr(-360, -230, 720, 460, 34), '#ffffff', { bb: [-230, 230], shade: 8, lw: 8 }); cbShape(cbP.rr(-360, -230, 720, 160, [34, 34, 0, 0]), '#8a5ab8', { flat: true, shade: 0, lw: 8 });
    cbText('OLÁ, MEU NOME É', 0, -130, 50, { color: '#ffffff', stroke: 0 }); cbLine([[-280, 140], [280, 140]], { w: 6, c: '#c8c8d0' });
    const n = Math.floor(clamp((lt - tQ) / 0.6) * 4); if (n > 0) cbText('?'.repeat(Math.min(3, n)), 0, 110, 110, { color: '#2b2b30', stroke: 0 }); focusAt(0, 0, 220, 'tag'); ctx.restore();
    hum(140, G + 40, 0.72, P_(N5.anaVo, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], jump: hop4(lt, 10, 6) }));
    hum(950, G + 40, 0.72, P_(N5.lucas, { focus: null, eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'], flip: true }));
  });
  if (lt > tN - 0.1) fx(() => bigText('E QUAL É O TEU NOME?', 540, 520, 76, inK(lt, tN - 0.1, 0.22), { color: '#ffffff', rot: -0.03 }));
});
