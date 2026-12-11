// =====================================================================
//  SCENES «Nomes 4» — part B: Pedro → Daniel → Marcelo → Raimundo → Guilherme → «E os fortes?» (-ardo) → fecho.
// =====================================================================
Object.assign(BADGE, { pedro1: 6, pedro2: 6, pedro3: 6, daniel1: 7, daniel2: 7, daniel3: 7, marcelo1: 8, marcelo2: 8, marcelo3: 8, raimundo1: 9, raimundo2: 9, raimundo3: 9, guilherme1: 10, guilherme2: 10 });
const ipiranga4 = (lt) => { s5Grad(['#7fc8f8', '#b8e2ff', '#f2ffe0']); s5Clouds(lt, 360, 3, 0.8); n3Hills(1120, lt); };

// ================================================================ 13 «Pedro: pedra.»
// a quarry: Pedro lifts a huge rock over his head on «pedra», his knees wobble, a chip falls on his foot
scene('pedro1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const tP = cue(p, 'pedra'), up = EZ.back(clamp((lt - tP + 0.25) / 0.35));
  pl(0.2, () => { s5Grad(['#9fd0f0', '#cfe8ff', '#fff2e0']); s5Blocks(-100, 700, 500, 700, '#a8a094', { bh: 120, bw: 160 }); s5Blocks(700, 760, 500, 700, '#b8b0a4', { bh: 120, bw: 160 }); });
  pl(1, () => {
    s5Ground(1300, '#c8c0b0', '#a8a094', {});
    const g = hum(540, G + 30, 1.0, P_(N4.pedro, { focus: 'ped', eyes: up > 0.5 ? 'closed' : 'open', mouth: up > 0.5 ? 'flat' : tk4(lt), brows: up > 0.5 ? -0.6 : 0, arms: up > 0.3 ? ['up', 'up'] : ['hold', 'hold'], jump: Math.sin(lt * 30) * 3 * up }));
    s3Boulder(g.head[0], lerp(G - 100, g.head[1] - 170, up), 150, Math.sin(lt * 3) * 0.05);
    s3Chips(540, G - 40, lt, tP, 8);
  });
  if (lt > tP - 0.05) fx(() => cbStamp('PEDRA', 540, 860, 120, clamp((lt - tP + 0.05) / 0.2), '#7a7a84', -0.1));
  sign('PEDRO', '= PEDRA', lt, 0);
});
// ================================================================ 14 «Sim, aquele que proclamou a independência…»
// the banks of the Ipiranga: Dom Pedro on his horse raises his sword, the guards cheer, the flag waves
scene('pedro2', { z1: 0.86, ty: 930, closeKey: 'dpe' }, (p, lt) => {
  const tP = cue(p, 'proclamou'), tI = cue(p, 'independência'), up = lt > tP - 0.1;
  pl(0.2, () => ipiranga4(lt));
  pl(1, () => {
    s5Ground(1300, '#8fc04a', '#6fa03a', {});
    for (let i = 0; i < 2; i++) hum([130, 960][i], G + 20, 0.74, P_(N4.guard(i), { focus: null, eyes: lt > tI ? 'happy' : 'open', mouth: lt > tI ? 'shout' : 'flat', arms: lt > tI ? ['cheer', 'cheer'] : ['down', 'hold'], flip: i === 1, jump: lt > tI ? hop4(lt, 16, 8 + i) : 0 }));
    const rear = up ? Math.sin(clamp((lt - tP) / 0.6) * Math.PI) : 0;
    ctx.save(); ctx.translate(560, 1300); ctx.rotate(-0.18 * rear); ctx.translate(-560, -1300);
    rpHorse(560, 1300, 1.0, lt, { flip: false });
    hum(540, 1060, 0.78, P_(N4.dpedro, { focus: 'dpe', eyes: up ? 'open' : 'happy', mouth: up ? 'shout' : 'smile', brows: up ? -0.6 : 0, arms: up ? ['hold', [2.9, 0.3]] : ['hold', 'hip'], noShadow: true,
      hold: up ? (hx, hy) => s3Sword(hx, hy, -0.2, 1.1) : null })); ctx.restore();
    s5Flag(980, 1100, 0.8, lt, { c: '#2f8a3a' });
  });
  if (lt > tI - 0.05) fx(() => bigText('INDEPENDÊNCIA!', 540, 620, 92, inK(lt, tI - 0.05, 0.25), { color: '#ffd23f', rot: -0.04 }));
  sign('DOM PEDRO', null, lt, 0);
});
// ================================================================ 15 «…com dor de barriga.»
// same spot, same pose — but his belly gurgles: he turns green, clutches his belly and gallops behind a bush
scene('pedro3', { z1: 0.9, ty: 930, closeKey: 'dpe' }, (p, lt) => {
  const tD = cue(p, 'dor'), tB = cue(p, 'barriga'), sick = lt > tD - 0.1, run = EZ.i2(clamp((lt - tB - 0.15) / 0.7));
  pl(0.2, () => ipiranga4(lt));
  pl(1, () => {
    s5Ground(1300, '#8fc04a', '#6fa03a', {});
    s5Bush(950, 1310, 1.4, lt, { shake: run > 0.6 ? 1 : 0 });
    const x = lerp(470, 980, run);
    const g = hum(x, G + 20, 0.98, P_(N4.dpedro, { focus: run < 0.7 ? 'dpe' : null, eyes: sick ? 'wide' : 'happy', mouth: sick ? 'wavy' : 'smile', brows: sick ? 0.6 : 0, red: 0, arms: sick ? ['hold', 'hold'] : ['hip', 'cheer'], walk: run > 0 && run < 1 ? 2.6 : 0, run: run > 0, lean: sick ? 0.12 : 0, jump: Math.sin(lt * 36) * (sick ? 3 : 0) }));
    if (sick && run < 0.9) { ctx.save(); ctx.globalAlpha = 0.45; cbShape(cbP.ell(g.head[0], g.head[1], g.r * 1.02, g.r * 1.02), '#8fd04a', { flat: true, shade: 0, line: false }); ctx.restore(); s5Sweat && cbSparkle(g.head[0] + 70, g.head[1] - 40, 16); }
    if (sick) for (let k = 0; k < 3; k++) { const u = mod(lt * 1.4 + k / 3, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); cbText('~', x + 80 + k * 30, G - 380 - u * 120, 70, { color: '#6a8a2a' }); ctx.restore(); }
    if (run > 0.85) s5Bush(950, 1310, 1.4, lt + 3, {});
  });
  if (lt > tB - 0.05) fx(() => cbStamp('DOR DE BARRIGA', 540, 640, 84, clamp((lt - tB + 0.05) / 0.25), '#6a8a2a', -0.1));
  sign('DOM PEDRO', '= DOR DE BARRIGA', lt, -1);
});
// ================================================================ 16 «Daniel: Deus é meu juiz.»
// a courtroom: Daniel in the dock; the judge's bench — on «juiz» the gavel slams, BANG
scene('daniel1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tJ = cue(p, 'juiz'), bang = lt - tJ;
  pl(0.2, () => { s4Wall('#c8a46a', '#a8843a'); cbRays(540, 300, 1600, 1600, 0, 0.12); });
  pl(1, () => {
    s3Floor(1300, '#8a5a3a', '#6a3a1e', {});
    cbShape(cbP.rr(560, 900, 480, 400, 8), '#6a3a1e', { bb: [900, 1300], shade: 8, lw: 6 });
    hum(800, 1000, 0.8, P_(C2.judge, { focus: 'jdg', eyes: bang > 0 ? 'closed' : 'open', mouth: bang > 0 ? 'shout' : 'flat', arms: ['hold', 'down'], flip: true, noShadow: true, hold: (hx, hy) => n4Gavel(hx, hy + 40, 0.8, bang > -0.25 && bang < 0.1 ? -0.9 : (bang >= 0.1 ? 0.2 : -0.3)) }));
    cbShape(cbP.rr(560, 900, 480, 60, 8), '#8a4a26', { flat: true, shade: 0, lw: 6 });
    hum(300, G + 30, 0.98, P_(N4.daniel, { focus: 'dan', eyes: lt > tJ ? 'happy' : 'open', mouth: lt > tJ ? 'grin' : tk4(lt), arms: ['up', 'hip'], look: -0.3, jump: hopAt4(lt, tJ, 40, 0.3) }));
    if (bang > 0 && bang < 0.4) cbBurst(780, 900, 40, 160 * (0.5 + bang), 10);
  });
  if (bang > -0.05) fx(() => cbStamp('JUIZ', 540, 660, 120, clamp((bang + 0.05) / 0.2), '#c4302a', -0.1));
  sign('DANIEL', '= DEUS É MEU JUIZ', lt, 0);
});
// ================================================================ 17 «Jogaram ele na cova dos leões…»
// the guards shove Daniel over the edge — he falls into the pit; three lions look up, licking their lips
scene('daniel2', { z1: 0.86, ty: 930, wide: 1 }, (p, lt) => {
  const tJ = cue(p, 'Jogaram'), tL = cue(p, 'leões'), fall = EZ.i2(clamp((lt - tJ - 0.2) / 0.7));
  pl(0.2, () => { s5Grad(['#5a4a3a', '#7a6a5a', '#9a8a7a']); });
  pl(1, () => {
    cbShape(cbP.rr(-200, 600, 1480, 800, 4), '#6a5a48', { flat: true, shade: 0, line: false });
    for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) cbShape(cbP.rr(-100 + c * 170 + (r % 2) * 85, 620 + r * 120, 160, 110, 14), '#7a6a58', { flat: true, shade: 0, lw: 4 });
    s5Ground(1300, '#8a7a5a', '#6a5a3a', {});
    for (let i = 0; i < 3; i++) n4Lion([200, 540, 880][i], 1310, 0.8, lt + i, { flip: i === 2, mouth: lt > tL ? 'o' : 'flat' });
    hum(lerp(540, 540, fall), lerp(560, G - 150, fall), 0.75, P_(N4.daniel, { focus: 'dan', eyes: 'wide', mouth: 'shout', arms: ['up', 'up'], noShadow: fall < 1, lean: Math.sin(lt * 10) * 0.2 * (1 - fall) }));
    cbShape(cbP.rr(-200, 480, 1480, 120, 4), '#a89c8a', { bb: [480, 600], shade: 8, lw: 6 });
    for (let i = 0; i < 2; i++) hum([180, 900][i], 520, 0.6, P_(N4.guard(i), { focus: null, eyes: 'happy', mouth: 'grin', arms: ['point', 'point'], flip: i === 1, noShadow: true }));
  });
  if (lt > tL - 0.05) fx(() => cbStamp('LEÕES', 540, 380, 100, clamp((lt - tL + 0.05) / 0.25), '#e0a04a', -0.1));
  sign('DANIEL', null, lt, 0);
});
// ================================================================ 18 «…e os leões fizeram jejum.»
// the lions tie on napkins… and push the plate away, arms crossed; Daniel sits among them, safe, grinning
scene('daniel3', { z1: 0.88, ty: 930 }, (p, lt) => {
  const tF = cue(p, 'fizeram'), tJ = cue(p, 'jejum'), on = lt > tJ - 0.08;
  pl(0.2, () => { s5Grad(['#5a4a3a', '#7a6a5a', '#9a8a7a']); for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) cbShape(cbP.rr(-100 + c * 170 + (r % 2) * 85, 420 + r * 120, 160, 110, 14), '#7a6a58', { flat: true, shade: 0, lw: 4 }); });
  pl(1, () => {
    s5Ground(1300, '#8a7a5a', '#6a5a3a', {});
    for (let i = 0; i < 2; i++) n4Lion([200, 880][i], 1310, 0.9, lt + i, { flip: i === 1, napkin: lt > tF - 0.2, sad: on, mouth: on ? 'flat' : 'o' });
    hum(540, G + 30, 0.92, P_(N4.daniel, { focus: 'dan', eyes: on ? 'happy' : 'wide', mouth: on ? 'grin' : 'o', arms: on ? ['hip', 'wave'] : ['up', 'up'], jump: hopAt4(lt, tJ, 50, 0.35) }));
    if (on) { const k = EZ.back(clamp((lt - tJ) / 0.3)); for (const x of [200, 880]) { ctx.save(); ctx.translate(x, 860); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 70, 70), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbLine([[-50, -50], [50, 50]], { w: 10, c: '#e0403a' }); cbShape(cbP.ell(0, 0, 70, 70), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 10 }); ctx.restore(); } }
  });
  if (on) fx(() => cbStamp('JEJUM', 540, 640, 120, clamp((lt - tJ + 0.08) / 0.25), '#e0403a', -0.1));
  sign('DANIEL', '= DEUS É MEU JUIZ', lt, -1);
});
// ================================================================ 19 «Marcelo: Marquinhos.»
// a schoolyard: Marcelo (small, cheeky) jumps in; a sticker MARQUINHOS slaps onto his chest; kids laugh
scene('marcelo1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const tM = cue(p, 'Marquinhos'), on = lt > tM - 0.08;
  pl(0.2, () => { s5Grad(['#7fc8f8', '#b8e2ff', '#fff2d0']); s5Blocks(-100, 600, 1300, 700, '#ffd8a8', { bh: 90, bw: 140 }); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', {});
    for (let i = 0; i < 2; i++) hum([150, 930][i], G, 0.78, P_(C2.viewer(i + 1), { focus: null, eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: on ? ['point', 'hip'] : ['down', 'down'], flip: i === 1, jump: on ? hop4(lt, 12, 9 + i) : 0 }));
    const g = hum(540, G + 30, 0.78, P_(N4.marcelo, { focus: 'mce', eyes: on ? 'wide' : 'happy', mouth: on ? 'o' : 'grin', arms: on ? ['up', 'up'] : ['wave', 'hip'], jump: hopAt4(lt, tM, 60, 0.35) }));
    if (on) { const k = EZ.back(clamp((lt - tM + 0.08) / 0.25)); ctx.save(); ctx.translate(g.head[0], g.head[1] + 260); ctx.rotate(-0.08); ctx.scale(k, k); cbShape(cbP.rr(-150, -36, 300, 72, 14), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('MARQUINHOS', 0, 14, 36, { color: '#e0403a', stroke: 0 }); ctx.restore(); }
  });
  if (on) fx(() => cbStamp('DIMINUTIVO', 540, 640, 96, clamp((lt - tM + 0.08) / 0.25), '#e0403a', -0.1));
  sign('MARCELO', '= MARQUINHOS', lt, 0);
});
// ================================================================ 20 «E Marcos vem de Marte…»
// space: the red planet, and Mars, the god of war, huge in armour with spear and shield, roars
scene('marcelo2', { z1: 0.86, ty: 930, closeKey: 'mrs' }, (p, lt) => {
  const tM = cue(p, 'Marte'), on = lt > tM - 0.1;
  pl(0.2, () => { s5Grad(['#1a1030', '#2a1848', '#4a2848']); s5Stars(70, 1); n4Mars(540, 520, 260 + (on ? 20 * Math.sin(clamp((lt - tM) / 0.3) * Math.PI) : 0), lt); });
  pl(1, () => {
    s5Ground(1300, '#b8442a', '#8a2a1a', {});
    hum(540, G + 30, 1.08, P_(C2.mars, { focus: 'mrs', eyes: on ? 'open' : 'closed', mouth: on ? 'shout' : 'flat', brows: -0.8, arms: on ? ['hold', [2.8, 0.2]] : ['hold', 'hold'], jump: hopAt4(lt, tM, 40, 0.3),
      hold: (hx, hy) => s5Spear(hx, hy, -0.15, 1.2), holdL: (hx, hy) => s3Shield(hx, hy, 0.9, 0) }));
    if (on) s5Embers(lt, 540, 1200, 600, 16);
  });
  if (on) fx(() => cbStamp('MARTE', 540, 760, 110, clamp((lt - tM + 0.1) / 0.25), '#e0403a', -0.1));
  sign('MARCOS', '= MARTE', lt, 0);
});
// ================================================================ 21 «…ou seja: deus da guerra de bolso.»
// Mars shrinks with a «plim» smaller and smaller until Marcelo picks him up and drops him in his shirt pocket
scene('marcelo3', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tG = cue(p, 'guerra'), tB = cue(p, 'bolso'), sh = EZ.io(clamp((lt - 0.1) / Math.max(0.3, tG - 0.1))), pk = clamp((lt - tB + 0.15) / 0.4);
  pl(0.2, () => { s5Grad(['#7fc8f8', '#b8e2ff', '#fff2d0']); s5Blocks(-100, 600, 1300, 700, '#ffd8a8', { bh: 90, bw: 140 }); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', {});
    const g = hum(360, G + 30, 0.95, P_(N4.marcelo, { focus: 'mce', eyes: 'happy', mouth: lt > tB ? 'smirk' : 'grin', arms: pk > 0 ? ['hold', 'hip'] : ['hip', 'point'] }));
    const s = lerp(1.0, 0.16, sh), mx = lerp(700, lerp(700, g.head[0] + 40, pk), 1), my = lerp(G + 30, g.head[1] + 330, EZ.io(pk));
    if (pk < 0.95) hum(mx, my, s, P_(C2.mars, { focus: pk < 0.2 ? 'mrs' : null, eyes: sh > 0.5 ? 'wide' : 'open', mouth: sh > 0.5 ? 'o' : 'shout', arms: sh > 0.5 ? ['up', 'up'] : ['hold', [2.8, 0.2]], noShadow: true, hold: sh < 0.5 ? (hx, hy) => s5Spear(hx, hy, -0.15, 1.2) : null }));
    if (sh > 0.1 && sh < 0.95) for (let k = 0; k < 3; k++) cbSparkle(700 + Math.cos(lt * 6 + k * 2) * 120, 900 + Math.sin(lt * 6 + k * 2) * 120, 20);
    cbShape(cbP.rr(g.head[0] - 10, g.head[1] + 300, 90, 70, 8), '#e07a2a', { flat: true, shade: 0, lw: 5 });
    if (pk >= 0.95) { hum(g.head[0] + 35, g.head[1] + 320, 0.13, P_(C2.mars, { focus: null, eyes: 'wide', mouth: 'o', arms: ['up', 'up'], noShadow: true })); cbShape(cbP.rr(g.head[0] - 10, g.head[1] + 320, 90, 50, 8), '#e07a2a', { flat: true, shade: 0, lw: 5 }); }
  });
  if (lt > tG - 0.05) fx(() => bigText('DEUS DA GUERRA', 540, 700, 84, inK(lt, tG - 0.05, 0.22), { color: '#ffd23f', rot: -0.03 }));
  if (lt > tB - 0.05) fx(() => cbStamp('DE BOLSO', 540, 840, 100, clamp((lt - tB + 0.05) / 0.25), '#e0403a', -0.1));
  sign('MARCELO', '= MARQUINHOS', lt, -1);
});
// ================================================================ 22 «Raimundo: o protetor sábio.»
// a library-temple: old Raimundo with an open book in one hand and a shield in the other; on «sábio» an owl lands on
// his shoulder and a lightbulb glows
scene('raimundo1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const tP = cue(p, 'protetor'), tS = cue(p, 'sábio');
  pl(0.2, () => { s5Grad(['#b89cff', '#d8c8ff', '#f2ecff']); for (const x of [120, 960]) n3Column(x, 1150, 760, 1, '#f6f0e0'); cbRays(540, 600, 1600, 1600, lt * 0.1, 0.1); });
  pl(1, () => {
    s3Floor(1300, '#e8dcc8', '#cfc0a8', { tiles: true });
    const g = hum(540, G + 30, 1.0, P_(N4.raimundo, { focus: 'rai', eyes: lt > tS ? 'happy' : 'open', mouth: lt > tS ? 'smile' : tk4(lt, 0.3, 4), arms: lt > tP ? ['hold', 'hold'] : ['hold', 'down'],
      hold: (hx, hy) => n3Book(hx + 30, hy + 30, 0.6, 0.6, -0.1), holdL: lt > tP - 0.1 ? (hx, hy) => s3Shield(hx - 20, hy, 1.0, 0) : null, jump: hopAt4(lt, tS, 30, 0.3) }));
    if (lt > tS - 0.05) { const k = EZ.back(clamp((lt - tS + 0.05) / 0.3)); ctx.save(); ctx.translate(g.head[0], g.head[1] - 230); ctx.scale(k, k); cbGlow(0, 0, 120, '#ffd23f', 0.7); cbShape(cbP.ell(0, 0, 50, 56), '#fff27a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-24, 50, 48, 36, 6), '#9a9aa4', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  });
  if (lt > tS - 0.05) fx(() => cbStamp('SÁBIO', 540, 660, 110, clamp((lt - tS + 0.05) / 0.25), '#5a3a8a', -0.1));
  sign('RAIMUNDO', '= PROTETOR SÁBIO', lt, 0);
});
// ================================================================ 23 «E o Drummond avisou: se ele se chamasse Raimundo, seria uma rima…»
// the poet at his desk with round glasses types MUNDO MUNDO VASTO MUNDO / SE EU ME CHAMASSE RAIMUNDO; «RAI-MUNDO» glows
scene('raimundo2', { z1: 0.9, ty: 930, closeKey: 'paper' }, (p, lt) => {
  const tA = cue(p, 'avisou'), tR = cue(p, 'Raimundo'), tRi = cue(p, 'rima');
  pl(0.2, () => { s4Wall('#e8dcc0', '#d8c8a8'); s4Shelf(200, 900, 300, 3, (x, y) => { for (let i = 0; i < 5; i++) s4Book(-120 + i * 55, y, 120 + (i % 3) * 20, ['#7a1f2a', '#2f4f8f', '#3f7f5a', '#e8c14a', '#5a2a8a'][i]); }); });
  pl(1, () => {
    s3Floor(1300, '#a8743f', '#8a5a2a', {});
    hum(330, G - 40, 0.9, P_(N4.drummond, { focus: 'dru', eyes: lt > tRi ? 'happy' : 'open', mouth: lt > tA ? tk4(lt, 0.4, 5) : 'flat', arms: [[1.0 + Math.sin(lt * 16) * 0.1, -0.6], [1.0 + Math.sin(lt * 16 + 2) * 0.1, -0.6]], lean: 0.1 }));
    s3Desk(600, 1290, 700, 1);
    ctx.save(); ctx.translate(700, 1000); ctx.rotate(-0.04); cbShape(cbP.rr(-230, -190, 460, 300, 8), '#fffaf0', { flat: true, shade: 0, lw: 5 });
    const L1 = 'MUNDO MUNDO', L2 = 'VASTO MUNDO', n = clamp((lt - 0.1) / 0.9);
    cbText(L1.slice(0, Math.ceil(n * L1.length)), 0, -120, 38, { color: '#2b2b30', stroke: 0 }); cbText(L2.slice(0, Math.ceil(clamp(n * 2 - 1) * L2.length)), 0, -70, 38, { color: '#2b2b30', stroke: 0 });
    if (lt > tR - 0.1) { cbText('SE EU ME CHAMASSE', 0, -10, 32, { color: '#2b2b30', stroke: 0 }); cbText('RAI', -60, 50, 50, { color: '#2b2b30', stroke: 0 }); if (lt > tRi - 0.1) cbGlow(50, 36, 90, '#ffd23f', 0.6); cbText('MUNDO', 50, 50, 50, { color: lt > tRi - 0.1 ? '#e0a000' : '#2b2b30', stroke: 0 }); }
    focusAt(0, -40, 220, 'paper'); ctx.restore();
  });
  if (lt > tRi - 0.05) fx(() => cbStamp('RIMA', 540, 640, 110, clamp((lt - tRi + 0.05) / 0.25), '#e0a000', -0.1));
  sign('DRUMMOND', null, lt, 0);
});
// ================================================================ 24 «…não uma solução.»
// the poet tears the page, a big X — RIMA ≠ SOLUÇÃO; Raimundo shrugs next to him
scene('raimundo3', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tN = cue(p, 'não'), tS = cue(p, 'solução'), on = lt > tS - 0.1;
  pl(0.2, () => { s4Wall('#e8dcc0', '#d8c8a8'); });
  pl(1, () => {
    s3Floor(1300, '#a8743f', '#8a5a2a', {});
    hum(300, G + 30, 0.92, P_(N4.drummond, { focus: 'dru', eyes: on ? 'closed' : 'open', mouth: on ? 'frown' : tk4(lt), arms: on ? ['shrug', 'shrug'] : ['point', 'hip'], jump: hopAt4(lt, tS, 30, 0.3) }));
    hum(800, G + 30, 0.92, P_(N4.raimundo, { focus: 'rai', eyes: on ? 'teary' : 'open', mouth: on ? 'wavy' : 'smile', arms: on ? ['hold', 'hold'] : ['wave', 'down'], flip: true }));
  });
  fx(() => { const k = inK(lt, 0, 0.3); bigText('RIMA', 540, 560, 110, k, { color: '#ffd23f', rot: -0.03 }); });
  if (lt > tN - 0.05) fx(() => bigText('≠', 540, 680, 120, inK(lt, tN - 0.05, 0.2), { color: '#e0403a' }));
  if (on) fx(() => bigText('SOLUÇÃO', 540, 800, 100, inK(lt, tS - 0.1, 0.25), { color: '#ffffff', rot: 0.03 }));
  sign('RAIMUNDO', '= PROTETOR SÁBIO', lt, -1);
});
// ================================================================ 25 «Guilherme: o do capacete.»
// a Norman camp: Guilherme in armour; on «capacete» a GIANT helmet drops on his head — CLANG — he wobbles
scene('guilherme1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const tC = cue(p, 'capacete'), d = EZ.i2(clamp((lt - tC + 0.25) / 0.25)), on = lt > tC - 0.05;
  pl(0.2, () => { s5Grad(['#9fd0f0', '#cfe8ff', '#f2f6e0']); n3Hills(1120, lt); s3Banner(160, 1100, 0.9, lt, '#c4302a'); s3Banner(920, 1100, 0.9, lt, '#e8c14a'); });
  pl(1, () => {
    s5Ground(1300, '#8fc04a', '#6fa03a', {});
    const g = hum(540, G + 30, 1.0, P_({ ...N4.guilherme, hat: on ? null : 'helmet' }, { focus: 'gui', eyes: 'happy', mouth: 'grin', arms: on ? [[2.4 + Math.sin(lt * 20) * 0.2, 0.4], [2.4 - Math.sin(lt * 20) * 0.2, 0.4]] : ['hip', 'wave'], lean: on ? Math.sin(lt * 9) * 0.12 : 0, jump: hopAt4(lt, tC, -30, 0.2) }));
    if (d > 0) n4Helm(g.head[0], lerp(g.head[1] - 900, g.head[1] - 10, d), g.r * 1.15, lt);
    if (on && lt - tC < 0.5) for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; cbLine([[g.head[0] + Math.cos(a) * 200, g.head[1] + Math.sin(a) * 200], [g.head[0] + Math.cos(a) * 280, g.head[1] + Math.sin(a) * 280]], { w: 10, c: '#ffd23f' }); }
  });
  if (on) fx(() => cbStamp('CAPACETE', 540, 700, 100, clamp((lt - tC + 0.05) / 0.25), '#7a7a84', -0.1));
  sign('GUILHERME', '= O DO CAPACETE', lt, 0);
});
// ================================================================ 26 «E o Guilherme, o Conquistador… no enterro, não coube no caixão.»
// a church: four monks try to shut a coffin that's too small — the lid keeps springing open; they sit on it; it pops
scene('guilherme2', { z1: 0.86, ty: 940, wide: 1 }, (p, lt) => {
  const tE = cue(p, 'enterro'), tN = cue(p, 'coube'), tX = cue(p, 'caixão'), on = lt > tN - 0.1;
  pl(0.2, () => { s4Wall('#c8b8a0', '#a89880'); s4StainedGlass(540, 520, 300, 360, lt); for (const x of [180, 900]) s3Candle(x, 1000, 1.0, lt, x); });
  pl(1, () => {
    s3Floor(1300, '#a89c8a', '#8a7e6c', { tiles: true });
    if (lt < tE - 0.1) { hum(540, G + 30, 0.95, P_(N4.guilherme, { focus: 'gui', eyes: 'happy', mouth: 'smirk', arms: ['hold', 'cheer'], hold: (hx, hy) => s3Sword(hx, hy, -0.2, 1.1) })); n2Crown(540, 300, 1.0, 0); }
    else {
      const pop = on ? Math.abs(Math.sin((lt - tN) * 9)) : 0.2 + 0.2 * Math.abs(Math.sin(lt * 6));
      n4Coffin(540, 1300, 1.25, pop, 0);
      for (let i = 0; i < 4; i++) { const x = [170, 330, 750, 910][i]; hum(x, G + 30, 0.72, P_(N4.monk(i), { focus: i === 1 ? 'mk' : null, eyes: on ? 'wide' : 'closed', mouth: on ? 'shout' : 'flat', arms: [[1.4, 0.2], [1.4, 0.2]], lean: (x < 540 ? 1 : -1) * 0.25, flip: x > 540, jump: on ? hop4(lt, 10, 9 + i) : 0 })); }
      if (on) { s5Dust(lt - tN, 360, 720, 1050, 1250, 10, '#e8dcc0'); }
    }
  });
  if (lt > tX - 0.05) fx(() => cbStamp('NÃO COUBE!', 540, 640, 100, clamp((lt - tX + 0.05) / 0.25), '#e0403a', -0.1));
  sign('GUILHERME', 'O CONQUISTADOR', lt, 0);
});
// ================================================================ 27 «E os fortes?»
// a gym crowd: everybody flexes at once on «fortes»
scene('fortes', { z1: 0.8, ty: 930 }, (p, lt) => {
  const tF = cue(p, 'fortes'), on = lt > tF - 0.1;
  pl(0.2, () => { s4Wall('#ffd23f', '#ffb02e'); cbRays(540, 900, 1600, 1600, lt * 0.2, 0.14); });
  pl(1, () => {
    s3Floor(1300, '#5a5a64', '#3a3a48', {});
    for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) { const x = 110 + k * 215 + r * 100; hum(x, G - 120 + r * 160, 0.62 + r * 0.08, P_(C2.viewer(k + r * 3), { focus: r === 1 && k === 2 ? 'v' : null, eyes: on ? 'happy' : 'wide', mouth: on ? 'grin' : 'o', arms: on ? [[2.6, 2.4], [2.6, 2.4]] : ['down', 'up'], jump: hopAt4(lt, tF + k * 0.04, 40, 0.3), flip: k % 2 === 0 })); }
  });
  fx(() => bigText('E OS FORTES?', 540, 560, 110, inK(lt, 0, 0.2), { color: '#ffffff', rot: -0.03 }));
});
// ================================================================ 28 «Bernardo: urso forte. Leonardo: leão forte. Ricardo: poderoso e forte.»
// one by one: a bear lifts a barbell (BERN|ARDO), a lion flexes (LEON|ARDO), a king lifts a throne (RIC|ARDO); the ARDO
// of every tag glows
scene('ardo1', { z1: 0.86, ty: 940, fixed: true }, (p, lt) => {
  const T = ['Bernardo', 'Leonardo', 'Ricardo'].map((w) => cue(p, w)), F = ['urso', 'leão', 'poderoso'].map((w) => cue(p, w));
  pl(0.2, () => { s4Wall('#ffd23f', '#ffb02e'); cbRays(540, 900, 1600, 1600, lt * 0.2, 0.12); });
  pl(1, () => {
    s3Floor(1300, '#5a5a64', '#3a3a48', {});
    ctx.save(); ctx.translate(540, 900); ctx.scale(1.2, 1.2); ctx.translate(-540, -900);
    const xs = [260, 540, 820];
    for (let i = 0; i < 3; i++) { if (lt < T[i] - 0.1) continue; const k = EZ.back(clamp((lt - T[i] + 0.1) / 0.3)); const x = xs[i], y = G + 40 - (1 - k) * 300, lift = lt > F[i] ? EZ.back(clamp((lt - F[i]) / 0.4)) : 0;
      if (i === 0) n4Bear(x, y, 0.55, lt, { lift, strain: lift > 0 && lift < 1 });
      else if (i === 1) { n4Lion(x, y, 0.85, lt, {}); if (lift > 0) { n2Dumbbell(x + 160, y - 200 - lift * 120, 0.8, 0.3); } }
      else { const g = hum(x, y, 0.72, P_(N4.ricardo, { focus: 'ric', eyes: 'happy', mouth: lift > 0 ? 'grin' : 'smile', arms: lift > 0 ? ['up', 'up'] : ['hip', 'hip'] })); if (lift > 0) s3Throne(g.head[0], g.head[1] - 140 - lift * 60, 0.35); }
      n4TagHi(x, 1460, ['BERN', 'LEON', 'RIC'][i], 'ARDO', k, 0.5 + 0.5 * Math.sin(lt * 6 + i), 40);
      if (lift > 0) fx(() => cbText(['URSO FORTE', 'LEÃO FORTE', 'PODEROSO'][i], 540 + (xs[i] - 540) * 1.2, 520, 46, { color: '#ffffff', stroke: 10 })); }
    ctx.restore();
  });
});
// ================================================================ 29 «Esse «ardo» no final queria dizer «forte».»
// the three ARDO's fly off the tags and slam together into ARDO = FORTE
scene('ardo2', { z1: 0.86, ty: 940, fixed: true }, (p, lt) => {
  const tF = cue(p, 'forte', 0.3), up = clamp(lt / 1.0);
  pl(0.2, () => { s4Wall('#ffd23f', '#ffb02e'); cbRays(540, 600, 1800, 1800, lt * 0.25, 0.1 + 0.1 * up); });
  pl(1, () => {
    s3Floor(1300, '#5a5a64', '#3a3a48', {});
    ctx.save(); ctx.translate(540, 900); ctx.scale(1.2, 1.2); ctx.translate(-540, -900);
    n4Bear(260, G + 40, 0.55, lt, { lift: 1 }); n4Lion(540, G + 40, 0.85, lt, {}); hum(820, G + 40, 0.72, P_(N4.ricardo, { focus: 'ric', eyes: 'happy', mouth: 'grin', arms: [[2.6, 2.4], [2.6, 2.4]] }));
    for (let i = 0; i < 3; i++) { const x = [260, 540, 820][i]; n4TagHi(x, 1460, ['BERN', 'LEON', 'RIC'][i], '', 1, 0, 34);
      const ex = lerp(x, 540, EZ.io(up)), ey = lerp(1460, 640, EZ.io(up)); cbGlow(ex, ey, 90, '#ffd23f', 0.6); cbText('ARDO', ex, ey + 20, 50 + 30 * up, { color: '#e0a000' }); }
    ctx.restore();
  });
  if (lt > tF - 0.05) fx(() => bigText('ARDO = FORTE', 540, 420, 120, inK(lt, tF - 0.05, 0.25), { color: '#ffffff', rot: -0.03 }));
});
// ================================================================ 30 «Então milhões de brasileiros são… fortes.»
// a huge crowd flexing, with a Brazilian flag; MILHÕES
scene('milhoes4', { z1: 0.75, ty: 930 }, (p, lt) => {
  const tF = cue(p, 'fortes'), on = lt > tF - 0.1;
  pl(0.2, () => { s5Grad(['#ffd27a', '#ffe8b0', '#fff6dc']); cbRays(540, 600, 1800, 1800, lt * 0.12, 0.12); s5Flag(900, 760, 1.0, lt, { c: '#3f9a4a' }); });
  pl(1, () => {
    s5Ground(1300, '#c8c8d0', '#a8a8b0', {});
    let k = 0; for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 70 + i * 190 + (r % 2) * 95, y = G - 220 + r * 140;
      hum(x, y, 0.5 + r * 0.06, P_(C2.viewer(k), { focus: r === 2 && i === 2 ? 'v' : null, eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: on ? [[2.6, 2.4], [2.6, 2.4]] : ['wave', 'down'], flip: i % 2 === 0, jump: on ? hopAt4(lt, tF + k * 0.02, 30, 0.3) : 0 })); k++; }
  });
  fx(() => bigText('MILHÕES', 540, 520, 120, inK(lt, 0, 0.25), { color: '#ffd23f', rot: -0.03 }));
  if (on) fx(() => cbStamp('FORTES', 540, 700, 110, clamp((lt - tF + 0.1) / 0.25), '#e0403a', -0.1));
});
// ================================================================ 31 «E outros cinco milhões… foram vendidos.»
// the callback to the hook: a crowd of Josés, all with JOSÉ tags; on «vendidos» VENDIDO tags slap onto every one
scene('vendidos', { z1: 0.8, ty: 930 }, (p, lt) => {
  const tV = cue(p, 'vendidos'), on = lt > tV - 0.1;
  pl(0.2, () => desert4(lt, ['#ff9a5a', '#ffc27a', '#ffe2b0']));
  pl(1, () => {
    s5Ground(1300, '#e8b06a', '#d89448', {});
    const looks = [N4.jose, C2.viewer(1), C2.viewer(2), C2.dadJose, C2.uncle, C2.joao];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const x = 110 + i * 215 + r * 100, y = G - 150 + r * 170, idx = (i + r * 2) % looks.length, front = r === 1 && i === 2;
      const g = hum(x, y, front ? 0.86 : 0.64, P_(front ? N4.jose : looks[idx], { key: 'j' + r + i, focus: front ? 'jos' : null, eyes: on ? 'wide' : 'happy', mouth: on ? 'o' : 'smile', arms: on ? ['up', 'up'] : ['wave', 'down'], jump: hopAt4(lt, tV - 0.1 + i * 0.03, 40, 0.3), flip: i > 2 }));
      ctx.save(); ctx.translate(g.head[0], g.head[1] + (front ? 300 : 230)); const s = front ? 1 : 0.75; ctx.scale(s, s); cbShape(cbP.rr(-70, -22, 140, 44, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('JOSÉ', 0, 10, 28, { color: '#c4553a', stroke: 0 }); ctx.restore();
      n4SoldTag(g.head[0] + 70 * (front ? 1 : 0.75), g.head[1] + 120, front ? 1 : 0.7, EZ.back(clamp((lt - tV + 0.1 - i * 0.04) / 0.25))); }
  });
  fx(() => bigText('5 MILHÕES', 540, 520, 110, inK(lt, 0, 0.25), { color: '#ffffff', rot: -0.03 }));
  if (on) fx(() => cbStamp('VENDIDOS', 540, 720, 110, clamp((lt - tV + 0.1) / 0.25), '#e0403a', -0.1));
});
// ================================================================ 32 «E qual é o teu nome?»
scene('pergunta4', { z1: 1.0, ty: 940 }, (p, lt) => {
  const tQ = cue(p, 'qual'), tN = cue(p, 'nome');
  pl(0.3, () => { s5Grad(['#ffd23f', '#ffb02e', '#ff8a3a']); cbRays(540, 900, 1600, 1600, 0.3 + lt * 0.05, 0.12); });
  pl(1, () => {
    s5Ground(1300, '#ff9a3a', '#e07a2a', {});
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.04 + Math.sin(lt * 2) * 0.01); const k = inK(lt, 0, 0.35); ctx.scale(k, k);
    cbShape(cbP.rr(-360, -230, 720, 460, 34), '#ffffff', { bb: [-230, 230], shade: 8, lw: 8 }); cbShape(cbP.rr(-360, -230, 720, 160, [34, 34, 0, 0]), '#e0403a', { flat: true, shade: 0, lw: 8 });
    cbText('OLÁ, MEU NOME É', 0, -130, 50, { color: '#ffffff', stroke: 0 }); cbLine([[-280, 140], [280, 140]], { w: 6, c: '#c8c8d0' });
    const n = Math.floor(clamp((lt - tQ) / 0.6) * 4); if (n > 0) cbText('?'.repeat(Math.min(3, n)), 0, 110, 110, { color: '#2b2b30', stroke: 0 }); focusAt(0, 0, 220, 'tag'); ctx.restore();
    const gj = hum(140, G + 40, 0.72, P_(N4.jose, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], jump: hop4(lt, 10, 6) })); n4SoldTag(gj.head[0] + 60, gj.head[1] + 150, 0.6, 1);
    hum(950, G + 40, 0.72, P_(N4.marcelo, { focus: null, eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'], flip: true }));
  });
  if (lt > tN - 0.1) fx(() => bigText('E QUAL É O TEU NOME?', 540, 520, 76, inK(lt, tN - 0.1, 0.22), { color: '#ffffff', rot: -0.03 }));
});
