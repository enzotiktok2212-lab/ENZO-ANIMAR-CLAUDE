// =====================================================================
//  SCENES «Se você fosse… Jeffrey Epstein» — part 2 (panels): the island → the temple → the Boeing → famous friends
//  → the complaint → the FBI → the secret deal → 13 months → Gates. From the complaint on, the light turns cold.
// =====================================================================
const EPS = (o) => E2({ cloth: EP_RICH.cloth, outfit: 'suit', tie: '#6a8ac8', pants: '#1c2233', boots: '#141418', ...o });   // him, rich, in a suit
const EPI = (o) => E2({ outfit: 'sweater', cloth: { ...EP_ISLAND.cloth }, ...o });   // him on the island
function epCensor(x, y, w, h) { ctx.fillStyle = '#9a8a7a'; ctx.fillRect(x, y, w, h); for (let yy = y; yy < y + h; yy += 36) for (let xx = x; xx < x + w; xx += 36) { ctx.fillStyle = `rgba(${150 + (Math.abs(xx + yy) % 3) * 20},${130 + (Math.abs(xx * yy) % 5) * 8},120,1)`; ctx.fillRect(xx, yy, Math.min(36, x + w - xx), Math.min(36, y + h - yy)); } }

// ---------------------------------------------------------------- «Mas o que todo mundo quer saber… | é da ilha»
scene('ilha', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel;
  if (P === 0) {   // a crowd leans in, whispering, a big «?» over their heads
    lRoom('#2a2a3a', '#1e1e2a', { pattern: 'stripes' }); cbGlow(540, 400, 600, '#ffe0a0', 0.25);
    for (let i = 0; i < 5; i++) hum(100 + i * 220, G + (i % 2) * 40, 0.86, P2(PEOPLE(i + 1), { arms: ['hold', 'hip'], eyes: 'wide', mouth: 'o', look: i < 2 ? 0.5 : -0.5, flip: i > 2, focus: i === 2 ? 'crowd' : null, lean: (i < 2 ? 0.1 : -0.1), hold: (hx, hy) => cbShape(cbP.ell(hx, hy - 20, 26, 26), '#f0c9a8', { flat: true, shade: 0, lw: 2 }) }));
    epBig('?', 540, 480, 150, pin(p), '#ffd23f');
  } else { const u = EZ.io(clamp(PT(p) / 1.2)); ctx.save(); ctx.translate(540, 960); ctx.scale(lerp(0.55, 1, u), lerp(0.55, 1, u)); ctx.translate(-540, -960); setIsland(lt, { yacht: 1 }); ctx.restore();
    for (let i = 0; i < 5; i++) { const R = RNG('cl' + i), k = clamp(1 - u * 1.4 + i * 0.1); if (k > 0) { ctx.save(); ctx.globalAlpha = k; cbShape(cbP.ell(R.r(-200, 1300), R.r(200, 1500), R.r(300, 500), R.r(90, 150)), '#ffffff', { flat: true, shade: 0, lw: 0, line: false }); ctx.restore(); } }
    epCard('A ILHA', 540, 400, 90, pin(p, 0.6), '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- «Em 1998, | você compra Little Saint James, | no Caribe… | por quase oito milhões de dólares»
scene('compra', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { s5Grad(['#bfe8f6', '#8fd0ec']); cbRays(540, 900, 1400, 2000, PT(p) * 0.2, 0.15);
    fx(() => { for (let i = 0; i < 4; i++) { const kk = inK(PT(p), i * 0.15, 0.25); if (kk > 0) { ctx.save(); ctx.translate(250 + i * 190, 900); ctx.scale(kk * 1.3, kk * 1.3); cbShape(cbP.rr(-80, -95, 160, 190, 22), '#ffffff', { bb: [-95, 95], shade: 6, lw: 7 }); cbText('1998'[i], 0, 50, 140, { color: '#1fa0c0' }); ctx.restore(); } } }); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { setIsland(lt, { temple: 0 }); hum(540, G + 40, 1.04, EPI({ outfit: 'shirt', cloth: EP.cloth, arms: ['hold', 'hold'], mouth: 'smirk', eyes: 'open', hold: holdPaper('ESCRITURA') }));
    fx(() => nameCard('LITTLE SAINT JAMES', 540, 420, 0.8, k, { rot: -0.03 })); }
  else if (P === 2) { s5Grad(['#bfe8f6', '#8fd0ec']); for (let i = 0; i < 9; i++) { const R = RNG('car' + i); cbShape(cbP.ell(R.r(-100, 1200), R.r(300, 1500), R.r(40, 160), R.r(20, 60), R.r(-0.5, 0.5)), '#7ac06a', { bb: [0, 2000], shade: 4 }); }
    cbPin(640, 820, 1.4); for (let i = 0; i < 3; i++) { const v = mod(lt * 0.9 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - v; ctx.lineWidth = 8; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.arc(640, 840, 20 + v * 160, 0, TAU); ctx.stroke(); ctx.restore(); }
    epCard('CARIBE', 640, 620, 66, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
  else { const v = Math.floor(7950000 * EZ.o3(clamp(PT(p) / 0.9))); lRoom('#e8f4f0', '#c8b8a0', { pattern: 'tiles' });
    hum(860, G, 0.98, EPI({ outfit: 'shirt', cloth: EP.cloth, arms: ['hold', 'cheer'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, hold: (hx, hy) => cbMoneyStack(hx, hy + 20, 0.5, 3, 1) }));
    fx(() => { ctx.save(); ctx.translate(420, 760); cbShape(cbP.rr(-340, -90, 680, 180, 24), '#1b2430', { bb: [-90, 90], shade: 6, lw: 7 }); cbText('US$ ' + v.toLocaleString('pt-BR'), 0, 30, 72, { color: '#3fe06a', stroke: 0 }); ctx.restore(); }); }
});
// ---------------------------------------------------------------- «No ponto mais alto, | você constrói um prédio estranho: | listrado de azul e branco, | com uma cúpula dourada»
function epHill(lt) { s5Grad(['#5cb8f0', '#a8dcf8', '#e4f6fc'], -900, 900); s5Clouds(lt, 160, 3, 0.9); s5Sun(1200, 200, 100, lt);
  cbShape(cbP.smooth([[-560, 1400], [-200, 1080], [300, 940], [780, 960], [1300, 1120], [1700, 1400], [1700, 2400], [-560, 2400]]), '#3f9a5a', { bb: [940, 1400], shade: 12 }); for (const [x, s] of [[-250, 0.7], [1250, 0.75]]) lPalm(x, 1250, s, lt); }
function epCube(b, st, dm, lt) { ctx.save(); ctx.translate(600, 1060); ctx.scale(2.9, 2.9);
  if (b > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-130, -150 * b, 260, 150 * b); ctx.clip(); cbShape(cbP.rr(-120, -150, 240, 150, 4), '#ffffff', { bb: [-150, 0], shade: 6 });
    if (st > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-120, -150, 240 * st, 150); ctx.clip(); for (let k = -4; k < 5; k++) { ctx.fillStyle = '#2f6ab8'; ctx.fillRect(-120, -150 + k * 34 + 17, 240, 17); } ctx.restore(); }
    cbShape(cbP.rr(-26, -80, 52, 80, [26, 26, 0, 0]), '#3a2418', { flat: true, shade: 0, lw: 4 }); ctx.restore(); ctx.beginPath(); ctx.rect(-120, -150 * b, 240, 150 * b); ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke(); }
  if (dm > 0) { ctx.save(); ctx.translate(0, -150 - (1 - EZ.o3(dm)) * 300); cbLine([[0, -130], [0, -700]], { w: 3, c: '#5a5a60' }); cbShape(() => { ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-90, -120, 0, -130); ctx.quadraticCurveTo(90, -120, 90, 0); ctx.closePath(); }, '#f2c440', { bb: [-130, 0], shade: 10 }); ctx.restore(); }
  ctx.restore(); }
scene('templo', { fixed: true }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // he climbs to the top of the hill and plants a flag
    epHill(lt); const w = pin(p, 1.0); hum(lerp(100, 560, w), lerp(G + 300, G - 290, w), 0.95, EPI({ arms: w < 1 ? ['down', 'wave'] : ['cheer', 'hold'], mouth: 'grin', eyes: 'happy', look: 0.5, walk: w < 1 ? 1.2 : 0, hold: w >= 1 ? (hx, hy) => { cbLine([[hx, hy + 60], [hx, hy - 220]], { w: 7, c: '#5a3a26' }); cbShape(cbP.poly([[hx, hy - 220], [hx + 110, hy - 190], [hx, hy - 160]]), '#e0403a', { flat: true, shade: 0, lw: 3 }); } : null }));
    epCard('O PONTO MAIS ALTO', 540, 420, 50, k, '#ffd23f');
  } else if (P === 1) {   // workers raise the white cube
    epHill(lt); epCube(EZ.o3(clamp(PT(p) / 1.4)), 0, 0, lt); for (let i = 0; i < 2; i++) hum([160, 1000][i], G + 140, 0.8, P2(PEOPLE(i + 4), { hat: 'helmet', cloth: { type: 'tunic', color: '#f2a03a', belt: false }, arms: ['hold', 'up'], eyes: 'open', mouth: 'flat', flip: i > 0, focus: null, hold: (hx, hy) => cbShape(cbP.rr(hx - 30, hy - 20, 60, 40, 4), '#c8b8a0', { flat: true, shade: 0, lw: 3 }) }));
    hum(330, G + 160, 0.85, EPI({ arms: ['hip', 'point'], mouth: 'smirk', look: 0.6, focus: null })); epCard('UM PRÉDIO ESTRANHO', 540, 400, 52, k, '#ffd23f');
  } else if (P === 2) {   // a painter on a ladder paints the blue stripes
    epHill(lt); epCube(1, EZ.io(clamp(PT(p) / 1.2)), 0, lt); const sx = 600 - 330 + 660 * EZ.io(clamp(PT(p) / 1.2));
    hum(sx, G - 420, 0.7, P2(PEOPLE(5), { cloth: { type: 'tunic', color: '#e8e4dc', belt: false }, arms: ['up', 'hip'], eyes: 'open', mouth: 'smile', focus: null, noShadow: true }));
    epCard('AZUL E BRANCO', 540, 400, 56, k, '#2f6ab8', '#ffffff');
  } else {   // a crane lowers the gold dome onto it
    epHill(lt); cbLine([[1180, 1200], [1180, -300], [400, -300]], { w: 16, c: '#f2b03a' }); epCube(1, 1, clamp(PT(p) / 1.2), lt); if (PT(p) > 1.2) { cbSparkle(700, 420, 30); cbGlow(600, 500, 300, '#ffe080', 0.45); }
    epCard('CÚPULA DOURADA', 540, 1240, 56, k, '#f2c440');
  }
});
// ---------------------------------------------------------------- «Ninguém sabe pra que servia»
scene('misterio', { z1: 1.05, z2: 1.4, ty: 940 }, (p, lt) => {
  setIsland(lt, { night: 1 }); ctx.save(); ctx.globalAlpha = 0.5; lFill('#06081a'); ctx.restore();
  ctx.save(); ctx.translate(600, 720); cbShape(cbP.rr(-160, -320, 320, 320, 6), '#ffffff', { bb: [-320, 0], shade: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(-160, -320, 320, 320); ctx.clip(); for (let k = -5; k < 6; k++) { ctx.fillStyle = '#2f6ab8'; ctx.fillRect(-160, -320 + k * 46 + 23, 320, 23); } ctx.restore();
  cbShape(cbP.rr(-50, -170, 100, 170, [50, 50, 0, 0]), '#2a1810', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-22, -90, 44, 40, 6), '#d8b040', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + lt * 0.8; fx(() => cbText('?', 600 + Math.cos(a) * 300, 560 + Math.sin(a) * 160, 90, { color: '#ffd23f', stroke: 10 })); }
  epShaft(600, -200, 200, 1200, 0, 'rgba(180,200,255,0.2)'); epCard('NINGUÉM SABE', 540, 1120, 60, pin(p), '#1b1b20', '#ffd23f'); focusAt(540, 960, 1, 'FIX');
});
// ---------------------------------------------------------------- «Anos depois, um furacão | arranca a cúpula… | e ela some no mar»
scene('furacao', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { s5Grad(['#0e2a4a', '#1a4a6a']); for (let i = 0; i < 6; i++) { const R = RNG('sat' + i); cbShape(cbP.ell(R.r(100, 1000), R.r(900, 1400), R.r(30, 90), R.r(14, 30)), '#5a8a4a', { flat: true, shade: 0, lw: 3 }); }
    ctx.save(); ctx.translate(lerp(-100, 400, pin(p, 1.6)), 700); ctx.rotate(-lt * 2); for (let kk = 0; kk < 4; kk++) { ctx.strokeStyle = 'rgba(240,248,255,0.8)'; ctx.lineWidth = 40 - kk * 6; ctx.beginPath(); for (let a = 0; a < 10; a += 0.2) ctx.lineTo(Math.cos(a + kk * 1.6) * a * 34, Math.sin(a + kk * 1.6) * a * 34); ctx.stroke(); } ctx.restore();
    epCard('FURACÃO', 540, 380, 80, k, '#e0403a', '#ffffff'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { const off = clamp((PT(p) - 0.2) / 0.9); setIsland(lt, { storm: 1, dome: off > 0 ? 0 : 1 });
    if (off > 0) { ctx.save(); ctx.translate(lerp(600, 1300, off), 720 - Math.sin(off * Math.PI) * 400 + off * 500); ctx.rotate(off * 9); cbShape(() => { ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-90, -120, 0, -130); ctx.quadraticCurveTo(90, -120, 90, 0); ctx.closePath(); }, '#f2c440', { bb: [-130, 0], shade: 10 }); ctx.restore(); }
    epCard('ARRANCADA!', 540, 420, 64, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#1a7a9a', '#0a3a5a', '#05182a'], -900, 1800); for (let i = 0; i < 8; i++) epShaft(-200 + i * 280, -700, 60, 1800, 0.15, 'rgba(180,240,255,0.1)');
    const u = EZ.o3(clamp(PT(p) / 1.3)); ctx.save(); ctx.translate(540, lerp(300, 1060, u)); ctx.rotate(0.4 + u * 0.3); ctx.scale(2.2, 2.2); cbShape(() => { ctx.moveTo(-90, 0); ctx.quadraticCurveTo(-90, -120, 0, -130); ctx.quadraticCurveTo(90, -120, 90, 0); ctx.closePath(); }, '#d8b040', { bb: [-130, 0], shade: 10 }); ctx.restore();
    for (let i = 0; i < 8; i++) { const R = RNG('bub' + i), y = mod(-lt * 160 + R.r(0, 1400), 1400); cbShape(cbP.ell(540 + R.r(-200, 200), y, 10, 10), 'rgba(220,250,255,0.6)', { flat: true, shade: 0, lw: 2 }); }
    s5Ground(1300, '#c8b48a', '#a8946a', {}); epCard('SUMIU NO MAR', 540, 420, 60, k, '#ffffff'); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- «Os convidados chegam | no seu Boeing 727»
scene('boeing', { fixed: true }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setTarmac(lt, { day: 1 }); for (let i = 0; i < 2; i++) cbCar(lerp(-400, 250 + i * 520, pin(p, 0.9)), G + 120, 1.2, lt, { color: '#141418' });
    for (let i = 0; i < 3; i++) { const kk = clamp((PT(p) - 0.6 - i * 0.15) / 0.5); if (kk > 0) hum(260 + i * 260, G + 40, 0.95, P2(RICHGUEST(i + 1), { arms: ['hold', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.4, focus: null, jump: (1 - EZ.back(kk)) * 40, hold: (hx, hy) => cbShape(cbP.rr(hx - 30, hy - 10, 60, 70, 8), '#6a4a2a', { flat: true, shade: 0, lw: 3 }) })); }
    epCard('CONVIDADOS', 540, 420, 64, k, '#ffd23f'); }
  else { setTarmac(lt, { day: 1 }); const land = EZ.o3(clamp(PT(p) / 1.1)); epJet(lerp(1500, 600, land), lerp(600, 960, land), 1.3, lerp(-0.12, 0, land), { name: 'N908JE' }); epCard('BOEING 727', 540, 420, 74, k, '#2f4a7a', '#ffffff'); }
});
// ---------------------------------------------------------------- «E os moradores da região dão um apelido pro avião: | Lolita Express»
scene('apelido', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { s5Grad(['#ff9a6a', '#ffc89a', '#8ab4d8'], -900, 900); s5Sun(200, 700, 130, lt, '#ffe0a0');
    for (let kk = 0; kk < 6; kk++) { const x = -480 + kk * 380, c = ['#ffb84a', '#6ac8a8', '#ff7a7a', '#8a9aff', '#ffd23f', '#7ad07a'][kk]; cbShape(cbP.rr(x, 760, 340, 480, 8), c, { bb: [760, 1240], shade: 8 }); cbShape(cbP.poly([[x - 20, 770], [x + 360, 770], [x + 170, 620]]), '#b8553a', { bb: [620, 770], shade: 5 }); cbShape(cbP.rr(x + 120, 1040, 100, 200, 6), '#5a3a26', { flat: true, shade: 0, lw: 4 }); }
    s5Ground(1240, '#d8c4a0', '#b8a480', {}); const fly = mod(lt * 0.4, 1); epJet(lerp(1600, -500, fly), 300 + Math.sin(fly * 3) * 20, 0.6, -0.05);
    for (let i = 0; i < 3; i++) hum([200, 540, 880][i], G + 40, 0.86, P2(PEOPLE(i + 6), { arms: ['point', 'hip'], eyes: 'open', mouth: 'flat', look: -0.3, focus: null, lean: -0.05 }));
    epCard('OS MORADORES', 540, 420, 56, k, '#ffd23f'); epGrade('#ff9060', 0.15, 0.45); }
  else if (P === 1) {   // two locals on a porch whisper the nickname, hand over mouth
    s5Grad(['#ffb88a', '#ffe0b0']); cbShape(cbP.rr(-200, 300, 1480, 940, 6), '#6ac8a8', { bb: [300, 1240], shade: 8 }); cbShape(cbP.rr(-200, 1180, 1480, 60, 0), '#8a5a3a', { flat: true, shade: 0, lw: 4 }); for (let x = -160; x < 1300; x += 120) cbLine([[x, 1180], [x, 1020]], { w: 10, c: '#f4efe6' }); cbLine([[-200, 1030], [1300, 1030]], { w: 10, c: '#f4efe6' });
    hum(360, G, 1.0, P2(PEOPLE(7), { arms: ['hold', 'hip'], eyes: 'open', mouth: 'flat', look: 0.6, lean: 0.12, hold: (hx, hy) => cbShape(cbP.ell(hx, hy - 30, 24, 24), '#c98a5e', { flat: true, shade: 0, lw: 2 }) })); hum(740, G, 1.0, P2(PEOPLE(8), { arms: ['hip', 'hip'], eyes: 'wide', mouth: 'o', look: -0.6, flip: true }));
    epCard('UM APELIDO…', 540, 420, 60, k, '#ffd23f'); }
  else { lRoom('#e8e0d0', '#a89070', { pattern: 'stripes' }); ctx.save(); ctx.translate(540, 880); ctx.rotate(-0.05 + (1 - k) * 0.6); ctx.scale(0.4 + 0.75 * k, 0.4 + 0.75 * k);
    cbShape(cbP.rr(-360, -460, 720, 920, 6), '#f8f4ea', { bb: [-460, 460], shade: 6, lw: 6 }); cbText('ILHAS VIRGENS NEWS', 0, -380, 40, { color: '#1b1b20', stroke: 0 }); cbLine([[-320, -350], [320, -350]], { w: 5 });
    cbText('“LOLITA', 0, -230, 96, { color: '#c8203a', stroke: 0 }); cbText('EXPRESS”', 0, -120, 96, { color: '#c8203a', stroke: 0 }); ctx.save(); ctx.translate(0, 120); ctx.scale(0.5, 0.5); epJet(0, 0, 1, 0); ctx.restore();
    for (let i = 0; i < 4; i++) cbLine([[-300, 260 + i * 40], [300, 260 + i * 40]], { w: 4, c: '#b8b0a0' }); ctx.restore(); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- «Porque, com esse dinheiro, | você coleciona amigos famosos»
scene('amigos', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { lRoom('#2a1e2e', '#1e141e', { pattern: 'panel' }); cbLamp(540, 200); ctx.save(); ctx.translate(540, 900); ctx.scale(1.3, 1.3);
    cbShape(cbP.rr(-300, -260, 600, 520, 14), '#1b1b20', { bb: [-260, 260], shade: 6, lw: 6 }); cbShape(cbP.rr(-280, -240, 270, 480, 6), '#f8f4ea', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(10, -240, 270, 480, 6), '#f8f4ea', { flat: true, shade: 0, lw: 3 });
    for (let i = 0; i < 8; i++) { cbLine([[-250 + (i > 3 ? 290 : 0), -190 + (i % 4) * 110], [-60 + (i > 3 ? 290 : 0), -190 + (i % 4) * 110]], { w: 5, c: '#5a5a70' }); cbStar(-30 + (i > 3 ? 290 : 0), -190 + (i % 4) * 110, 18, '#ffd23f'); }
    ctx.restore(); epCard('A AGENDA DOS FAMOSOS', 540, 420, 50, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
  else { lRoom('#2a1e2e', '#1e141e', { pattern: 'panel' }); for (let kk = 0; kk < 3; kk++) { cbShape(cbP.ell(-100 + kk * 640, 140, 140, 60), '#f2d070', { bb: [80, 200], shade: 4 }); cbGlow(-100 + kk * 640, 220, 420, '#ffe0a0', 0.45); }
    for (let i = 0; i < 8; i++) { const kk = inK(PT(p), i * 0.1, 0.25); if (kk > 0) { const x = 30 + (i % 4) * 280, y = 300 + Math.floor(i / 4) * 300; ctx.save(); ctx.translate(x + 110, y + 110); ctx.scale(kk, kk); ctx.translate(-x - 110, -y - 110); lPic(x, y, 220, 220, (xx, yy, w, h) => { s5Grad(['#d8c8b8', '#a89888'], yy, yy + h); hum(xx + 70, yy + h + 160, 0.4, P2(EP, { arms: ['hip', 'hip'], focus: null })); hum(xx + 160, yy + h + 160, 0.4, P2(RICHGUEST(i), { arms: ['hip', 'hip'], focus: null, hat: i % 3 === 0 ? 'crown' : null })); }, '#d8b040'); ctx.restore(); } }
    hum(540, G + 30, 1.02, EPS({ arms: ['hold', 'point'], eyes: 'happy', mouth: 'smirk', look: -0.2, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 40); ctx.rotate(-0.1); cbShape(cbP.rr(-60, -50, 120, 100, 4), '#ffffff', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } }));
    epCard('AMIGOS FAMOSOS', 540, 1120, 58, k, '#ffd23f'); }
});
// ---------------------------------------------------------------- «O ex-presidente Bill Clinton voa no seu avião… | mas diz que nunca pisou na ilha»
scene('clinton', { z1: 1.0, z2: 1.35, ty: 930, closeKey: 'clinton' }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setTarmac(lt, { day: 1 }); epJet(900, 980, 1.1, 0, { flip: true }); cbShape(cbP.poly([[420, 1240], [500, 1240], [600, 1030], [550, 1030]]), '#d8dce4', { bb: [1030, 1240], shade: 4 });
    hum(470, G - 60, 1.0, P2(CLINTON, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0 })); fx(() => nameCard('BILL CLINTON', 470, 420, 0.85, k, { rot: -0.03 })); }
  else if (P === 1) { setCabin(lt); epSeat(220, G + 20, 1.1); epSeat(860, G + 20, 1.1);
    hum(300, G - 40, 0.96, EPS({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smirk', look: 0.6 }));
    const w = pin(p, 0.9); hum(lerp(1300, 780, w), G - 40, 1.0, P2(CLINTON, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, walk: w < 1 ? 1 : 0 }));
    epCard('VOA NO SEU AVIÃO', 540, 1140, 48, k, '#ffd23f'); }
  else { setPress(lt); lectern(540, 1); hum(540, G - 60, 1.0, P2(CLINTON, { arms: ['point', 'hip'], eyes: 'open', mouth: 'shout', look: 0 }));
    for (let i = 0; i < 4; i++) if (mod(lt * 2.6 + i * 0.31, 1) < 0.1) fx(() => cbGlow([80, 1000, 150, 940][i], [400, 460, 1200, 1150][i], 160, '#ffffff', 0.9));
    epCard('“NUNCA PISEI NA ILHA”', 540, 1140, 46, k); }
});
// ---------------------------------------------------------------- «O Donald Trump aparece com você em festas na Flórida… | e diz que depois te expulsou do clube dele»
scene('trump', { z1: 1.0, z2: 1.3, ty: 930, closeKey: 'trump' }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setPalmClub(lt); hum(540, G, 1.04, P2(TRUMP, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0 })); fx(() => nameCard('DONALD TRUMP', 540, 420, 0.85, k, { rot: -0.03 })); }
  else if (P === 1) { setPalmClub(lt); hum(340, G, 0.98, EPS({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.6, jump: Math.abs(Math.sin(lt * 5)) * -12 }));
    hum(760, G, 1.02, P2(TRUMP, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, jump: Math.abs(Math.sin(lt * 5 + 1)) * -12 })); cbConfetti('club', 20);
    epCard('FESTAS NA FLÓRIDA', 540, 1140, 46, k, '#ffd23f'); }
  else { s5Grad(['#ff8a6a', '#ffc89a']); cbShape(cbP.rr(-200, 300, 1480, 940, 6), '#f4e4cc', { bb: [300, 1240], shade: 8 }); cbShape(cbP.rr(560, 560, 400, 680, [200, 200, 0, 0]), '#5a3a26', { bb: [560, 1240], shade: 6, lw: 6 });
    cbShape(cbP.rr(600, 460, 320, 80, 10), '#d8b040', { flat: true, shade: 0, lw: 5 }); cbText('CLUBE', 760, 514, 40, { color: '#4a2a0a', stroke: 0 }); s5Ground(1240, '#efe4d0', '#d8ccb4', {});
    const kick = clamp(PT(p) / 0.6); hum(lerp(620, 200, EZ.o3(kick)), G, 0.98, EPS({ arms: ['up', 'up'], eyes: 'wide', mouth: 'o', look: 0.6, lean: -0.4 * (1 - kick) - 0.1 }));
    hum(780, G, 1.0, P2(TRUMP, { arms: ['point', 'hip'], eyes: 'open', mouth: 'shout', look: -0.6, flip: true })); epRed('“EXPULSEI DO CLUBE”', 540, 420, 50, PT(p), 0.1); }
});
// ---------------------------------------------------------------- «E o príncipe Andrew, | filho da rainha da Inglaterra, | sai numa foto abraçado com uma jovem | de dezessete anos» — the girl is NEVER drawn
scene('andrew', { z1: 1.0, z2: 1.3, ty: 920, closeKey: 'andrew' }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setPalace(lt); hum(540, G, 1.04, P2(ANDREW, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smile', look: 0, hat: 'crown', walk: 0.6 })); fx(() => nameCard('PRÍNCIPE ANDREW', 540, 360, 0.8, k, { rot: -0.03 })); }
  else if (P === 1) { lRoom('#5a1a2a', '#3a1018', { pattern: 'panel' }); lPic(240, 260, 600, 560, (x, y, w, h) => { s5Grad(['#c8b090', '#8a7050'], y, y + h); hum(x + 200, y + h + 380, 0.75, P2({ ...MAXWELL, hair: { style: 'bun', color: '#e8e4dc' }, cloth: { type: 'dress', color: '#4a6ab0', belt: false }, key: 'queen' }, { arms: ['hip', 'hip'], focus: null, hat: 'crown' })); hum(x + 420, y + h + 380, 0.75, P2(ANDREW, { arms: ['hip', 'hip'], focus: null })); }, '#d8b040');
    epCard('FILHO DA RAINHA', 540, 1000, 56, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 2) { lRoom('#3a0e0e', '#2a0808', { pattern: 'stripes' }); cbGlow(540, 400, 700, '#ff3030', 0.3);
    const u = EZ.o3(clamp(PT(p) / 0.6)); ctx.save(); ctx.translate(540, lerp(1300, 880, u)); ctx.rotate(-0.04); cbShape(cbP.rr(-380, -440, 760, 860, 10), '#ffffff', { bb: [-440, 420], shade: 6, lw: 7 });
    ctx.save(); ctx.beginPath(); ctx.rect(-350, -410, 700, 700); ctx.clip(); s5Grad(['#e8dcc8', '#c8b8a0'], -410, 290); hum(-140, 640, 0.62, P2(ANDREW, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', focus: null, look: 0.3 })); epCensor(40, -410, 310, 700); ctx.restore();
    cbText('CENSURADO', 195, -40, 40, { color: '#ffffff', stroke: 6 }); ctx.restore(); epCard('UMA FOTO', 540, 360, 60, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
  else { lRoom('#1a1424', '#120e1a', { pattern: 'stripes' }); epBig('17', 540, 760, 220, EZ.back(clamp(PT(p) / 0.35)), '#e0303a', 'ANOS'); epCard('UMA JOVEM', 540, 1180, 56, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- «O nome dela é Virginia. | Guarda esse nome também.»
scene('virginia', { fixed: true }, (p, lt) => {
  const P = p.panel; s5Grad(['#1a1424', '#2a1e34']); cbRays(540, 900, 1400, 2000, lt * 0.1, 0.08);
  ctx.save(); ctx.translate(540, 820); ctx.rotate(0.03); cbShape(cbP.rr(-260, -300, 520, 600, 8), '#ffffff', { bb: [-300, 300], shade: 6, lw: 6 }); epCensor(-230, -270, 460, 470); ctx.restore(); cbPin(540, 520, 1);
  fx(() => { const k = EZ.back(clamp(lt / 0.35)); ctx.save(); ctx.translate(540, 1240); ctx.rotate(-0.05); ctx.scale(k, k); cbShape(cbP.rr(-260, -80, 520, 160, 20), '#fff27a', { bb: [-80, 80], shade: 6, lw: 7 }); cbText('VIRGINIA', 0, 30, 84, { color: '#c8203a', stroke: 0 }); ctx.restore(); });
  if (P === 1) { epCard('GUARDA ESSE NOME', 540, 360, 52, pin(p)); const a = clamp(PT(p) / 0.5); ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = '#e0303a'; ctx.beginPath(); ctx.ellipse(540, 1240, 330, 120, -0.05, 0, TAU * a); ctx.stroke(); ctx.restore(); }
  epGrade('#6040a0', 0.15, 0.6);
});
// ---------------------------------------------------------------- «Até que uma mãe | vai à polícia da Flórida»
scene('denuncia', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { lRoom('#3a3e5a', '#2a2a3a', { pattern: 'stripes' }); epWindow(620, 240, 340, 380, skyNight, { ang: -0.2, light: 'rgba(180,200,255,0.2)' }); cbLamp(240, 260);
    hum(420, G, 1.0, P2(MOM_E, { arms: ['hold', 'hip'], eyes: 'teary', mouth: 'frown', brows: 0.8, look: 0.3, hold: (hx, hy) => cbPhone(hx, hy - 50, 0.6, {}) })); epCard('UMA MÃE', 540, 1120, 60, k, '#ffd23f'); }
  else { s5Grad(['#4a5a7a', '#8a9ab8', '#c8d0dc'], -900, 900); cbRain(0.5); cbShape(cbP.rr(-120, 300, 1320, 940, 6), '#d8dce4', { bb: [300, 1240], shade: 8 }); cbShape(cbP.rr(200, 360, 680, 110, 10), '#1e3a6a', { bb: [360, 470], shade: 5 }); cbText('POLÍCIA', 540, 440, 70, { color: '#ffffff', stroke: 0 });
    cbShape(cbP.rr(420, 760, 240, 480, 6), '#3a4a5a', { flat: true, shade: 0, lw: 5 }); cbGlow(540, 1000, 220, '#ffe8b0', 0.3); s5Ground(1240, '#7a8088', '#5a6068', {}); if (mod(lt * 1.5, 1) < 0.5) cbGlow(1300, 600, 300, '#3a6aff', 0.25);
    const w = clamp(PT(p) / 1.2); hum(lerp(-60, 480, EZ.io(w)), G, 1.0, P2(MOM_E, { arms: ['hold', 'down'], eyes: 'open', mouth: 'flat', brows: 0.6, look: 0.6, walk: w < 1 ? 1 : 0, hold: (hx, hy) => { cbLine([[hx, hy], [hx, hy - 120]], { w: 5, c: '#3a3a40' }); cbShape(() => { ctx.moveTo(hx - 120, hy - 120); ctx.quadraticCurveTo(hx, hy - 220, hx + 120, hy - 120); ctx.closePath(); }, '#3a4a6a', { flat: true, shade: 0, lw: 4 }); } }));
    epCard('FLÓRIDA', 760, 1120, 52, k, '#ffd23f'); }
  epGrade('#4060a0', 0.2, 0.55);
});
// ---------------------------------------------------------------- «Ela não tem os seus advogados, | nem o seu dinheiro. | Só a verdade: | a filha dela, de catorze anos, | tinha sido levada até a sua mansão»
scene('verdade', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { lRoom('#2a2a34', '#1e1e26', { pattern: 'panel' }); epShaft(540, -200, 260, 1800, 0, 'rgba(255,220,150,0.2)');
    for (let i = 0; i < 3; i++) { const w = clamp((PT(p) - i * 0.12) / 0.9); hum(lerp(-300, 240 + i * 300, EZ.o3(w)), G, 1.0, P2(LAWYER(i), { arms: ['hold', 'down'], eyes: 'open', mouth: 'smirk', look: 0.5, walk: w < 1 ? 1 : 0, focus: i === 1 ? 'law' : null, hold: (hx, hy) => cbShape(cbP.rr(hx - 44, hy - 10, 88, 66, 8), '#3a2418', { bb: [hy - 10, hy + 56], shade: 4 }) })); }
    epCard('OS SEUS ADVOGADOS', 540, 420, 54, k, '#ffd23f'); }
  else if (P === 1) { lRoom('#2a2a34', '#1e1e26', { pattern: 'panel' }); cbLine([[540, -900], [540, 2400]], { w: 8, c: '#ffd23f' });
    for (let i = 0; i < 4; i++) cbMoneyStack(90 + i * 110, G + 40, 1.0, 8 - i, inK(PT(p), i * 0.1, 0.3));
    hum(820, G, 1.0, P2(MOM_E, { arms: ['hold', 'down'], eyes: 'open', mouth: 'flat', look: -0.4, flip: true, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 20); ctx.scale(1, -1); cbWallet(0, 0, 0.6, lt); ctx.restore(); } }));
    epCard('O DINHEIRO', 270, 420, 52, k, '#3fae6a', '#ffffff'); epCard('ELA', 820, 420, 56, k, '#ffffff'); }
  else if (P === 2) { lRoom('#1a1a24', '#141418', { pattern: 'stripes' }); epShaft(540, -300, 260, 2000, 0, 'rgba(255,240,200,0.3)'); epPool(540, 1360, 420, 90, 'rgba(255,240,200,0.4)');
    hum(540, G, 1.04, P2(MOM_E, { arms: ['up', 'up'], eyes: 'open', mouth: 'flat', brows: 0.5, look: 0 })); epBig('A VERDADE', 540, 460, 80, k, '#1e3a6a'); }
  else if (P === 3) { setPolice(lt);
    hum(330, G, 1.0, P2(MOM_E, { arms: ['point', 'hip'], eyes: 'teary', mouth: 'frown', brows: 0.8, look: 0.6 }));
    hum(780, G - 40, 0.98, P2(GUARD_E(0), { cloth: { type: 'tunic', color: '#2a3a5a', belt: '#1b1b20' }, arms: ['hold', 'hip'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true, hold: (hx, hy) => cbClipboard(hx, hy - 40, 0.6, '', 1) }));
    epRed('14 ANOS', 540, 1120, 70, PT(p), 0.5); }
  else { s5Grad(['#e8f0e0', '#d8e8d0']); ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 10; i++) { cbLine([[-560, 100 + i * 160], [1700, 60 + i * 160]], { w: 14, c: '#ffffff' }); cbLine([[-300 + i * 230, -900], [-200 + i * 230, 2400]], { w: 14, c: '#ffffff' }); } ctx.restore();
    cbShape(cbP.rr(-560, 1300, 2300, 1200, 0), '#7acbe0', { flat: true, shade: 0, lw: 0, line: false }); cbHouse(780, 860, 1.3, {}); cbPin(780, 620, 1.3);
    const u = clamp(PT(p) / 1.2); ctx.save(); ctx.setLineDash([22, 18]); ctx.lineWidth = 12; ctx.strokeStyle = '#e0303a'; ctx.beginPath(); ctx.moveTo(140, 1200); ctx.quadraticCurveTo(300, 700, lerp(140, 760, u), lerp(1200, 820, u)); ctx.stroke(); ctx.restore();
    epCard('A SUA MANSÃO', 540, 420, 58, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
  epGrade('#4060a0', 0.18, 0.55);
});
// ---------------------------------------------------------------- «O FBI encontra | trinta e seis meninas» — 36 numbered case cards, no faces
scene('fbi36', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { lRoom('#3a3e48', '#2a2e34', { pattern: 'panel' }); for (let i = 0; i < 3; i++) { const w = clamp((PT(p) - i * 0.15) / 0.7); hum(lerp(1300, 300 + i * 260, EZ.o3(w)), G, 0.98, P2(AGENT_F(i), { arms: ['point', 'hold'], eyes: 'open', mouth: 'flat', brows: 0.6, look: -0.6, flip: true, walk: w < 1 ? 1.4 : 0, focus: i === 1 ? 'fbi' : null, hold: (hx, hy) => cbShape(cbP.rr(hx - 30, hy - 40, 60, 44, 8), '#d8b040', { flat: true, shade: 0, lw: 3 }) })); }
    epCard('FBI', 540, 420, 90, k, '#1d2733', '#f2d24a'); }
  else { setEvidence(lt); const n = Math.min(36, Math.floor(PT(p) * 34));
    for (let i = 0; i < 36; i++) { const x = -120 + (i % 9) * 150, y = 220 + Math.floor(i / 9) * 190; if (i < n) { cbShape(cbP.rr(x, y, 120, 160, 6), '#f4eede', { bb: [y, y + 160], shade: 4, lw: 4 }); cbText('#' + (i + 1), x + 60, y + 50, 30, { color: '#3a2a1a', stroke: 0 }); cbShape(cbP.ell(x + 60, y, 10, 10), '#e0303a', { flat: true, shade: 0, lw: 2 }); } }
    epBig(String(n), 540, 1120, 130, 1, '#e0303a', 'MENINAS'); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- «Você pode pegar prisão perpétua»
scene('perpetua', { z1: 1.0, z2: 1.35, ty: 930 }, (p, lt) => {
  const tP = cue(p, 'prisão'), tE = cue(p, 'perpétua'); setCourtE(lt);
  hum(540, G, 1.02, P2(EP_RICH, { arms: ['up', 'up'], eyes: lt > tE ? 'wide' : 'open', mouth: lt > tE ? 'o' : 'flat', look: 0, brows: 0.5 }));
  if (lt > tP) { const k = clamp((lt - tP) / 0.4); for (let b = 0; b < 9; b++) { const x = -40 + b * 140; cbLine([[x, lerp(-600, 200, EZ.back(k))], [x, lerp(-600, 200, EZ.back(k)) + 1300]], { w: 18, c: '#6a7078' }); } }
  if (lt > tE) { stamp('PRISÃO PERPÉTUA', 540, 520, 58, lt, tE); flashOver(lt, tE, 0.15, 0.5, '255,60,60'); }
  epGrade('#304060', 0.2, 0.6);
});
// ---------------------------------------------------------------- «Só que os seus advogados fecham | um acordo secreto: | você assume só dois crimes…»
scene('acordo', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { lFill('#14161c'); for (let i = 0; i < 5; i++) { cbShape(cbP.rr(-500 + i * 480, -900, 120, 2200, 0), '#22262e', { flat: true, shade: 0, lw: 0, line: false }); cbGlow(-440 + i * 480, 120, 220, '#ffe0a0', 0.25); } lRoomFloor('#2a2c32', 1240);
    cbCar(820, G + 60, 1.2, lt, { color: '#141418' }); hum(260, G, 0.98, P2(LAWYER(0), { arms: ['hold', 'point'], eyes: 'open', mouth: 'smirk', look: 0.6, hold: (hx, hy) => cbShape(cbP.rr(hx - 44, hy - 10, 88, 66, 8), '#3a2418', { flat: true, shade: 0, lw: 3 }) }));
    hum(560, G, 0.98, P2(LAWYER(2), { tie: '#2a2a30', arms: ['hip', 'hip'], eyes: 'open', mouth: 'flat', look: -0.6, flip: true })); epCard('O PROMOTOR', 560, 380, 50, k, '#ffffff'); }
  else if (P === 1) { lRoom('#1e1a1a', '#141010', { pattern: 'panel' }); cbLamp(540, 200); cbShape(cbP.rr(140, 1060, 800, 60, 8), '#4a2e1e', { bb: [1060, 1120], shade: 5 });
    hum(300, G, 0.98, P2(LAWYER(0), { arms: ['hip', 'point'], eyes: 'happy', mouth: 'smirk', look: 0.6 })); hum(780, G, 0.98, P2(LAWYER(2), { tie: '#2a2a30', arms: ['hip', 'point'], eyes: 'open', mouth: 'smile', look: -0.6, flip: true }));
    stamp('ACORDO SECRETO', 540, 600, 60, PT(p), 0.2); epShaft(540, 260, 200, 1100, 0, 'rgba(255,220,160,0.22)'); }
  else { lRoom('#2a2420', '#1e1814', { pattern: 'panel' }); ctx.save(); ctx.translate(540, 860); ctx.rotate(-0.03); ctx.scale(1.2, 1.2); cbShape(cbP.rr(-300, -380, 600, 760, 8), '#fbf6ea', { bb: [-380, 380], shade: 5, lw: 6 });
    cbText('ACUSAÇÕES', 0, -300, 50, { color: '#1b1b20', stroke: 0 }); for (let i = 0; i < 8; i++) { cbLine([[-230, -220 + i * 70], [230, -220 + i * 70]], { w: 5, c: '#8a8a90' }); if (i > 1 && PT(p) > 0.3 + i * 0.08) cbLine([[-250, -220 + i * 70], [250, -224 + i * 70]], { w: 9, c: '#e0303a' }); }
    if (PT(p) > 0.4) { ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#2a8a3a'; ctx.beginPath(); ctx.ellipse(0, -185, 280, 80, 0, 0, TAU); ctx.stroke(); ctx.restore(); } ctx.restore();
    epBig('SÓ 2 CRIMES', 540, 1320, 70, k, '#2a8a3a'); focusAt(540, 960, 1, 'FIX'); }
  epGrade('#a06030', 0.15, 0.7);
});
// ---------------------------------------------------------------- «e mesmo preso, | sai da cadeia doze horas por dia»
scene('dozehoras', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setPrisonBlock(lt, {}); hum(540, G, 1.0, P2(EP_JAIL, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'smirk', look: 0, hold: (hx, hy) => cbLine([[hx, hy - 200], [hx, hy + 100]], { w: 14, c: '#9aa4a8' }) })); epCard('PRESO…', 540, 420, 64, k, '#ffd23f'); }
  else { s5Grad(['#ffd8a0', '#f4ecdf', '#c8d8e8'], -900, 900); cbShape(cbP.rr(-560, 300, 1100, 940, 4), '#b8b4a8', { bb: [300, 1240], shade: 8 }); cbShape(cbP.rr(-60, 360, 520, 90, 8), '#4a4a50', { bb: [360, 450], shade: 4 }); cbText('CADEIA', 200, 424, 56, { color: '#ffffff', stroke: 0 });
    const open = clamp(PT(p) / 0.4); cbShape(cbP.rr(80, 760, 240, 480, 6), '#5a6068', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.translate(80, 760); ctx.scale(1 - open * 0.8, 1); cbShape(cbP.rr(0, 0, 240, 480, 6), '#8a9098', { bb: [0, 480], shade: 4 }); ctx.restore();
    s5Ground(1240, '#a8a098', '#8a8278', {}); cbCar(900, G + 40, 1.0, lt, { color: '#141418' });
    const w = clamp((PT(p) - 0.3) / 1.2); hum(lerp(200, 720, w), G, 1.0, P2(EP_RICH, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.6, walk: w > 0 && w < 1 ? 1 : 0 }));
    fx(() => { ctx.save(); ctx.translate(780, 560); ctx.scale(k, k); cbClock(0, 0, 1.4, mod(lt * 4, 12), mod(lt * 48, 60)); cbText('12h POR DIA', 0, 160, 54, { color: '#e0303a', stroke: 8 }); ctx.restore(); }); }
});
// ---------------------------------------------------------------- «Em treze meses, está livre»
scene('livre', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const tT = cue(p, 'treze'), tL = cue(p, 'livre'); setSunrise(lt);
  if (lt > tT) { const m = Math.min(13, Math.floor((lt - tT) / 0.07)); epBig(String(m), 250, 520, 120, 1, CB.line, 'MESES'); }
  hum(620, G, 1.04, P2(EP_RICH, { arms: lt > tL ? ['cheer', 'cheer'] : ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0, jump: hopM(lt, tL, 50), walk: lt < tL ? 1 : 0 }));
  if (lt > tL) { cbConfetti('free', 30); epLabel('LIVRE', 620, 560, 90, lt, tL, -0.05); }
});
// ---------------------------------------------------------------- «Treze meses… | por trinta e seis meninas. | Uns onze dias por cada uma.»
scene('onzedias', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { lRoom('#2a2a30', '#1e1e24', { pattern: 'panel' }); for (let i = 0; i < 13; i++) { const kk = inK(PT(p), i * 0.08, 0.2); if (kk > 0) { ctx.save(); ctx.translate(140 + (i % 5) * 200, 360 + Math.floor(i / 5) * 260); ctx.scale(kk * 0.9, kk * 0.9); cbShape(cbP.rr(-80, -100, 160, 200, 14), '#ffffff', { bb: [-100, 100], shade: 5, lw: 6 }); cbShape(cbP.rr(-80, -100, 160, 50, [14, 14, 0, 0]), '#5a6a8a', { flat: true, shade: 0, lw: 6 }); cbText(String(i + 1), 0, 60, 70, { color: CB.line }); ctx.restore(); } }
    epCard('13 MESES', 540, 1180, 60, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { s5Grad(['#0e0a14', '#1a1220', '#241828']); const n = Math.min(36, Math.floor(PT(p) * 30));
    for (let i = 0; i < 36; i++) { const x = 80 + (i % 12) * 84, y = 860 + Math.floor(i / 12) * 150; cbShape(cbP.rr(x - 16, y - 70, 32, 80, 6), '#f4eede', { bb: [y - 70, y + 10], shade: 4, lw: 3 }); if (i < n) { cbFlame(x, y - 74, 0.5, 1, Math.sin(lt * 3 + i) * 0.2, i); cbGlow(x, y - 90, 60, '#ffb040', 0.5); } }
    epBig('36', 540, 460, 120, k, '#ffb040', 'MENINAS'); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#0e0a14', '#1a1220']); cbFlame(540, 1000, 1.8, 1, Math.sin(lt * 3) * 0.15, 3); cbShape(cbP.rr(486, 1000, 108, 240, 10), '#f4eede', { bb: [1000, 1240], shade: 5 }); cbGlow(540, 950, 460, '#ffb040', 0.45);
    epBig('11 DIAS', 540, 520, 110, k, CB.line, 'POR CADA UMA'); focusAt(540, 960, 1, 'FIX'); }
});
// ---------------------------------------------------------------- «E mesmo assim, os poderosos continuam vindo. | O Bill Gates, da Microsoft, | se encontra com você várias vezes… | e depois diz que foi um erro»
scene('gates', { z1: 1.0, z2: 1.3, ty: 930, closeKey: 'gates' }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setTownhouse(lt, 7); ctx.save(); ctx.globalAlpha = 0.45; lFill('#0a0e20'); ctx.restore(); for (let i = 0; i < 4; i++) cbCar(lerp(1500, -200 + i * 380, EZ.o3(clamp((PT(p) - i * 0.2) / 1.0))), G + 100, 1.0, lt, { color: '#141418' });
    epCard('OS PODEROSOS', 540, 420, 60, k, '#ffd23f'); }
  else if (P === 1) {   // the doorman opens; suited guests file in under the canopy
    setTownhouse(lt, 7); for (let i = 0; i < 4; i++) { const w = clamp((PT(p) - i * 0.18) / 0.8); hum(lerp(-200, 260 + i * 120, EZ.o3(w)), G, 0.9, P2(RICHGUEST(i), { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.5, walk: w < 1 ? 1 : 0, focus: i === 1 ? 'g' : null })); }
    epCard('CONTINUAM VINDO', 540, 420, 56, k, '#ffd23f'); }
  else if (P === 2) { setStudy(lt); const w = pin(p, 0.9); hum(320, G, 1.0, P2(EP, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smirk', look: 0.6 }));
    hum(lerp(1300, 780, w), G, 1.0, P2(GATES, { arms: ['hip', 'wave'], eyes: 'open', mouth: 'smile', look: -0.6, flip: true, walk: w < 1 ? 1 : 0 })); fx(() => nameCard('BILL GATES', 780, 460, 0.75, inK(PT(p), 0.3, 0.3), { rot: 0.04 }));
    fx(() => { const kk = inK(PT(p), 0.6, 0.3); ctx.save(); ctx.translate(980, 640); ctx.scale(kk * 0.8, kk * 0.8); const c = ['#f25022', '#7fba00', '#00a4ef', '#ffb900']; for (let i = 0; i < 4; i++) { ctx.fillStyle = c[i]; ctx.fillRect(-52 + (i % 2) * 54, -52 + Math.floor(i / 2) * 54, 50, 50); } ctx.restore(); }); }
  else if (P === 3) { lRoom('#3a2a24', '#2a1c16', { pattern: 'panel' }); s5Table(1150, 900, '#f4f0e6'); hum(260, G, 0.98, P2(EP, { arms: ['hold', 'hip'], eyes: 'happy', mouth: 'smirk', look: 0.6, hold: (hx, hy) => cbShape(cbP.poly([[hx - 16, hy - 70], [hx + 16, hy - 70], [hx, hy - 30]]), '#8a2030', { flat: true, shade: 0, lw: 3 }) }));
    hum(820, G, 0.98, P2(GATES, { arms: ['hip', 'point'], eyes: 'open', mouth: 'smile', look: -0.6, flip: true }));
    for (let i = 0; i < 4; i++) { const kk = inK(PT(p), i * 0.2, 0.25); if (kk > 0) { ctx.save(); ctx.translate(300 + i * 160, 420); ctx.scale(kk, kk); cbShape(cbP.rr(-60, -60, 120, 120, 10), '#ffffff', { bb: [-60, 60], shade: 4, lw: 5 }); cbText(String(2011 + i), 0, 16, 32, { color: CB.line, stroke: 0 }); ctx.lineWidth = 5; ctx.strokeStyle = '#e0303a'; ctx.beginPath(); ctx.arc(0, 4, 54, 0, TAU); ctx.stroke(); ctx.restore(); } }
    epCard('VÁRIAS VEZES', 540, 620, 52, k, '#ffd23f'); }
  else { setPress(lt); lectern(540, 1); hum(540, G - 60, 1.0, P2(GATES, { arms: ['hold', 'hip'], eyes: 'open', mouth: 'frown', look: 0, brows: 0.6, hold: (hx, hy) => cbShape(cbP.ell(hx, hy - 30, 26, 26), '#f3d2b8', { flat: true, shade: 0, lw: 3 }) }));
    epRed('“FOI UM ERRO”', 540, 1140, 56, PT(p), 0.1); }
  epGrade('#ff9050', 0.12, 0.5);
});
