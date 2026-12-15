// =====================================================================
//  SCENES «Se você fosse… Jeffrey Epstein» — part 1: hook → Brooklyn → schools → Wall Street → Wexner → the mansion.
//  Every action is cut into PANELS (p.panel, one every ~1.5–2.2 s on the words): each panel illustrates a NEW thing
//  from the sentence, and the character always DOES something (walks, signs, points, carries, reacts) — never just
//  stands in the middle. lt = seconds since the action began (cue() works on the whole sentence); pt = since the panel.
// =====================================================================
const epLabel = (str, x, y, size, lt, t0, rot = -0.04) => label(str, x, y, size, inK(lt, t0, 0.3), '#ffd23f', CB.line, rot);
const epRed = (str, x, y, size, lt, t0, rot = -0.04) => label(str, x, y, size, inK(lt, t0, 0.3), '#e0303a', '#ffffff', rot);
const PT = (p) => TT - p.pst;   // seconds since the panel began
const pin = (p, d = 0.45) => EZ.o3(clamp(PT(p) / d));
function epCard(str, x, y, size, k, bg = '#ffffff', fg = CB.line, rot = -0.03) { if (k <= 0) return; fx(() => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); const w = cbTextW(str, size) + size * 1.2; cbShape(cbP.rr(-w / 2, -size * 0.95, w, size * 1.9, size * 0.4), bg, { bb: [-size, size], shade: 6, lw: 7 }); cbText(str, 0, size * 0.35, size, { color: fg, stroke: 0 }); ctx.restore(); }); }
function epBig(str, x, y, size, k, c = '#e0403a', sub) { if (k <= 0) return; fx(() => { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const w = Math.max(cbTextW(str, size), sub ? cbTextW(sub, size * 0.3) : 0) + size * 0.8; cbShape(cbP.rr(-w / 2, -size * 0.85, w, size * (sub ? 1.95 : 1.6), size * 0.25), '#ffffff', { bb: [-size, size], shade: 6, lw: 7 }); cbText(str, 0, size * 0.33, size, { color: c }); if (sub) cbText(sub, 0, size * 0.85, size * 0.3, { color: CB.line, stroke: 0 }); ctx.restore(); }); }
// a manila case file with a red CONFIDENCIAL stamp and his polaroid clipped on
function epFile(x, y, s, rot, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-230, -300, 460, 600, 14), '#d9b57a', { bb: [-300, 300], shade: 8, lw: 6 }); cbShape(cbP.rr(-230, -340, 190, 60, [14, 14, 0, 0]), '#d9b57a', { bb: [-340, -280], shade: 3, lw: 6 });
  cbText(o.title || 'EPSTEIN', 0, -200, 52, { color: '#3a2a1a', stroke: 0 }); cbLine([[-180, -170], [180, -170]], { w: 4, c: '#8a6a40' });
  for (let k = 0; k < 4; k++) cbLine([[-180, -110 + k * 40], [k % 2 ? 120 : 180, -110 + k * 40]], { w: 4, c: '#a8885a' });
  if (o.photo !== false) { ctx.save(); ctx.translate(90, 120); ctx.rotate(0.08); cbShape(cbP.rr(-110, -120, 220, 250, 6), '#ffffff', { bb: [-120, 130], shade: 5, lw: 5 }); ctx.save(); ctx.beginPath(); ctx.rect(-92, -102, 184, 184); ctx.clip(); s5Grad(['#b8c8d8', '#8a9aaa'], -102, 82); hum(0, 250, 0.42, P2(EP, { arms: ['hip', 'hip'], focus: null, eyes: 'open' })); ctx.restore(); ctx.restore(); }
  cbStamp(o.stamp || 'CONFIDENCIAL', -40, 220, 46, 1, '#d8202a', -0.18); ctx.restore(); }
function cbCoin(x, y, s) { cbShape(cbP.ell(x, y, 34 * s, 34 * s), '#e8b830', { flat: true, shade: 0, lw: 4 }); cbText('¢', x, y + 14 * s, 40 * s, { color: '#8a6210', stroke: 0 }); }
const holdPaper = (str, c = '#f4eede') => (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 50); ctx.rotate(-0.08); cbShape(cbP.rr(-70, -90, 140, 180, 6), c, { bb: [-90, 90], shade: 4, lw: 4 }); if (str) cbText(str, 0, -50, 20, { color: '#3a2a1a', stroke: 0 }); for (let k = 0; k < 4; k++) cbLine([[-50, -20 + k * 26], [50, -20 + k * 26]], { w: 3, c: '#b8a88a' }); ctx.restore(); };
const holdPen = (lt) => (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(0.6 + Math.sin(lt * 14) * 0.15); cbShape(cbP.rr(-6, -70, 12, 90, 4), '#1b1b20', { flat: true, shade: 0, lw: 2 }); cbShape(cbP.rr(-6, -80, 12, 14, 3), '#d8b040', { flat: true, shade: 0, lw: 2 }); ctx.restore(); };
function epNYMap(lt, pinTo) {   // a map of New York: the boroughs, water, a pin
  s5Grad(['#bfe2f4', '#9ad0ec']); ctx.save(); ctx.globalAlpha = 0.3; for (let k = 0; k < 12; k++) cbLine([[-560, k * 200 - 600], [1700, k * 200 - 400]], { w: 3, c: '#ffffff' }); ctx.restore();
  cbShape(cbP.smooth([[200, -200], [420, -260], [470, 400], [380, 900], [300, 880], [260, 300]]), '#e8e0c8', { bb: [-260, 900], shade: 6 }); cbText('MANHATTAN', 370, 300, 30, { color: '#7a6a4a', stroke: 0 });
  cbShape(cbP.smooth([[420, 940], [900, 760], [1300, 900], [1360, 1300], [900, 1500], [520, 1400]]), '#efe6cc', { bb: [760, 1500], shade: 6 }); cbText('BROOKLYN', 900, 1150, 46, { color: '#7a6a4a', stroke: 0 });
  cbShape(cbP.smooth([[500, 1550], [1100, 1500], [1250, 1640], [600, 1700]]), '#f4e2b4', { bb: [1500, 1700], shade: 4 }); cbText('CONEY ISLAND', 860, 1640, 28, { color: '#a07a3a', stroke: 0 });
  if (pinTo) { cbPin(pinTo[0], pinTo[1], 1.4); for (let i = 0; i < 3; i++) { const v = mod(lt * 0.9 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - v; ctx.lineWidth = 8; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.arc(pinTo[0], pinTo[1] + 20, 20 + v * 160, 0, TAU); ctx.stroke(); ctx.restore(); } }
}

// ---------------------------------------------------------------- HOOK: the files → him on the island → his name
scene('hook', { fixed: true }, (p, lt) => {
  const tJ = cue(p, 'Jeffrey'), P = p.panel, ls = PT(p);
  if (P === 0) {   // «A sua vida…»: FBI files drop on a desk, his photo on top
    lRoom('#2a2e38', '#3a2a22', { pattern: 'panel' }); cbTable(1250, -300, 1400, '#5a3a26'); cbLamp(900, 250);
    for (let k = 0; k < 3; k++) epFile(300 + k * 60, 1130 - k * 26, 0.75, -0.2 + k * 0.08, lt, { photo: false, title: 'ARQUIVO ' + (k + 1) });
    const k = EZ.o3(clamp(ls / 0.45)); epFile(540, lerp(300, 900, k), 1.25, lerp(-0.5, -0.05, k), lt); epGrade('#4060a0', 0.2, 0.6);
  } else if (P === 1) {   // «se você fosse»: him on the island beach, the striped temple behind, his jet passing
    setIsland(lt, {}); epJet(lerp(1500, -300, clamp(ls / 1.0)), 240, 0.5, -0.05);
    hum(540, G + 40, 1.12, E2({ cloth: { ...EP_ISLAND.cloth }, outfit: 'sweater', arms: ['hip', 'wave'], mouth: 'smirk', look: -0.2, walk: 0.8 }));
  } else {   // «Jeffrey Epstein»: the name card, flashes, a cell door slams behind
    s5Grad(['#0e0a14', '#1e1428', '#2a1a34']); cbRays(540, 300, 1200, 1800, 0, 0.12);
    for (let b = 0; b < 9; b++) { const x = -40 + b * 140, k = clamp((ls - 0.6) / 0.3); if (k > 0) cbLine([[x, lerp(-600, -100, EZ.back(k))], [x, lerp(-600, -100, EZ.back(k)) + 2600]], { w: 14, c: 'rgba(120,128,136,0.55)' }); }
    for (let i = 0; i < 4; i++) hum([110, 300, 790, 980][i], G + 60, 0.78, P2(PEOPLE(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'o', flip: i > 1, focus: null, hold: (hx, hy) => cbCamera(hx, hy - 30, 0.55, { flash: mod(lt * 2 + i * 0.3, 1) < 0.15 ? 1 : 0 }) }));
    hum(540, G + 20, 1.08, E2({ arms: ['cross', 'cross'], mouth: 'smirk', eyes: 'open', look: 0 }));
    flashPop(ls, 0); speedLines(lt, 0.2); fx(() => nameCard('JEFFREY EPSTEIN', 540, 330, 1.05, inK(lt, tJ - 0.05, 0.3), { rot: -0.03 }));
  }
});
// ---------------------------------------------------------------- «Você vai ter uma ilha particular | um Boeing | e amigos príncipes e presidentes»
scene('promessa', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setIsland(lt, { yacht: 1 }); hum(540, G + 60, 1.05, E2({ outfit: 'sweater', cloth: { ...EP_ISLAND.cloth }, arms: ['cheer', 'hip'], mouth: 'grin', eyes: 'happy', jump: hopM(PT(p), 0.1, 40) })); epCard('ILHA PARTICULAR', 540, 380, 58, k); }
  else if (P === 1) {   // inside the jet, him at the window, clouds passing
    setCabin(lt); epSeat(540, G + 30, 1.3); hum(540, G - 60, 1.0, E2({ cloth: EP_RICH.cloth, outfit: 'suit', tie: '#6a8ac8', pants: '#1c2233', boots: '#141418', arms: ['hold', 'wave'], eyes: 'happy', mouth: 'smirk', look: -0.6, hold: (hx, hy) => { cbShape(cbP.poly([[hx - 18, hy - 80], [hx + 18, hy - 80], [hx, hy - 36]]), 'rgba(255,240,200,0.85)', { flat: true, shade: 0, lw: 3 }); cbLine([[hx, hy - 36], [hx, hy]], { w: 3 }); } }));
    epCard('BOEING', 540, 380, 70, k, '#2f4a7a', '#ffffff'); }
  else {   // a red carpet: a prince with a crown and a president at a podium arrive, he greets both
    s5Grad(['#2a0f1a', '#4a1426']); cbSpot(250, -200, 0.6); cbSpot(830, -200, 0.6); cbShape(cbP.poly([[440, 900], [640, 900], [1100, 2400], [-20, 2400]]), '#c8203a', { bb: [900, 2400], shade: 8, lw: 6 });
    hum(540, G, 1.0, E2({ cloth: EP_RICH.cloth, outfit: 'suit', tie: '#6a8ac8', pants: '#1c2233', boots: '#141418', arms: ['wave', 'wave'], eyes: 'happy', mouth: 'grin' }));
    hum(lerp(-200, 200, k), G + 40, 0.92, P2(RICHGUEST(0), { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.5, focus: null, hat: 'crown', walk: k < 1 ? 1 : 0 }));
    const k2 = EZ.o3(clamp((PT(p) - 0.6) / 0.5)); if (k2 > 0) { hum(lerp(1300, 880, k2), G + 40, 0.92, P2(RICHGUEST(2), { arms: ['wave', 'hip'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true, focus: null, walk: k2 < 1 ? 1 : 0 })); fx(() => cbFlagUS(880, 560, 0.6)); }
    epCard('PRÍNCIPES', 220, 420, 46, k, '#ffd23f'); epCard('PRESIDENTES', 860, 560, 46, k2, '#ffd23f');
  }
});
// ---------------------------------------------------------------- «E vai terminar numa cela… | onde, justo naquela noite, | as câmeras não gravam»
scene('cela', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, k = pin(p), tG = cue(p, 'gravam');
  if (P === 0) { setPrisonBlock(lt, {}); const w = clamp(PT(p) / 1.2); hum(lerp(900, 420, EZ.io(w)), G, 1.0, P2(EP_JAIL, { arms: ['down', 'down'], eyes: 'open', mouth: 'flat', look: -0.3, walk: w < 1 ? 1 : 0 })); hum(lerp(1150, 680, EZ.io(w)), G, 0.98, P2(GUARD_E(0), { arms: ['point', 'hip'], eyes: 'open', mouth: 'flat', look: -0.5, flip: true, walk: w < 1 ? 1 : 0 })); epCard('UMA CELA', 540, 420, 64, k, '#ffd23f'); }
  else if (P === 1) {   // the corridor at night: a clock at 3 a.m., the moon through a high window
    setPrisonBlock(lt, { dark: true }); epWindow(620, 160, 220, 160, skyNight, { ang: 0.1, light: 'rgba(180,200,255,0.25)' }); cbClock(300, 520, 1.3, 3, mod(lt * 30, 60));
    epCard('NAQUELA NOITE', 540, 1120, 56, k, '#1b1b20', '#ffd23f');
  } else {   // the CCTV camera: its red light goes out
    lRoom('#3a4440', '#2a302c', { pattern: 'brick' }); ctx.save(); ctx.translate(540, 760); ctx.scale(2.2, 2.2); ctx.rotate(0.15 + Math.sin(lt) * 0.04);
    cbShape(cbP.rr(-110, -50, 220, 100, 16), '#d8dce0', { bb: [-50, 50], shade: 6 }); cbShape(cbP.rr(100, -32, 50, 64, 8), '#2a2e34', { flat: true, shade: 0, lw: 4 }); cbLine([[-60, -50], [-60, -160]], { w: 10, c: '#8a9094' });
    const rec = lt < tG; cbShape(cbP.ell(-70, -10, 14, 14), rec ? '#ff2a2a' : '#3a2020', { flat: true, shade: 0, lw: 3 }); if (rec && mod(lt * 2, 1) < 0.6) cbGlow(-70, -10, 50, '#ff2a2a', 0.8); ctx.restore();
    if (lt > tG) { stamp('NÃO GRAVA', 540, 1120, 66, lt, tG); flashOver(lt, tG, 0.12, 0.4, '255,40,40'); } else epCard('● REC', 760, 480, 48, k, '#1b1b20', '#ff4040');
  }
  epGrade('#40806a', 0.15, 0.6);
});
// ---------------------------------------------------------------- «Mas tudo começa no Brooklyn, | colado na praia de Coney Island, | com um pai jardineiro da prefeitura»
scene('brooklyn', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { epNYMap(lt, [900, 1060]); epCard('BROOKLYN', 900, 860, 72, k, '#ffd23f'); epCard('1953', 300, 520, 70, pin(p, 0.6), '#ffffff', '#e0403a'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { setConey(lt); hum(lerp(200, 520, pin(p, 1.2)), G, 1.0, P2(EP_KID, { arms: ['hold', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.5, walk: PT(p) < 1.2 ? 1.3 : 0, hold: (hx, hy) => { cbShape(cbP.poly([[hx - 30, hy - 10], [hx + 30, hy - 10], [hx + 20, hy + 40], [hx - 20, hy + 40]]), '#e0403a', { flat: true, shade: 0, lw: 3 }); } })); epCard('CONEY ISLAND', 540, 420, 56, k); }
  else {   // a city park: the father raking leaves into a pile, the boy jumps in
    s5Grad(['#ffd9a0', '#d8ecf8'], -900, 800); for (const [x, s] of [[-300, 1.1], [1350, 1.2]]) { cbShape(cbP.rr(x - 30, 600, 60, 640, 10), '#6a4a2a', { bb: [600, 1240], shade: 5 }); cbShape(cbP.ell(x, 520, 260 * s, 220 * s), '#d88a3a', { bb: [300, 740], shade: 10 }); }
    s5Ground(1240, '#7ab05a', '#5a9040', {}); cbLeaves(lt, 14, 0.9, 'park'); cbShape(cbP.ell(760, 1340, 220, 70), '#d0702a', { bb: [1270, 1410], shade: 6 });
    hum(380, G, 1.02, P2(DAD_E, { arms: ['hold', 'hip'], eyes: 'happy', mouth: 'smile', look: 0.5, hold: (hx, hy) => { cbLine([[hx, hy - 120], [hx + 40, hy + 140]], { w: 9, c: '#8a6a48' }); cbLine([[hx + 10, hy + 140], [hx + 80, hy + 140]], { w: 9, c: '#5a5a60' }); } }));
    hum(760, G - 20, 0.8, P2(EP_KID, { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', look: -0.5, flip: true, jump: -Math.abs(Math.sin(PT(p) * 4)) * 80 }));
    epCard('PAI JARDINEIRO', 540, 420, 54, k, '#ffd23f');
  }
});
// ---------------------------------------------------------------- «Dinheiro? Quase nenhum.»
scene('pobre', { z1: 1.05, z2: 1.35, ty: 940 }, (p, lt) => {
  const tQ = cue(p, 'Quase'); setKitchenE(lt);
  hum(540, G, 1.0, P2(EP_KID, { arms: ['hold', 'hip'], eyes: lt > tQ ? 'open' : 'wide', mouth: lt > tQ ? 'frown' : 'o', look: 0.2, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 20); ctx.scale(1, lt > tQ ? -1 : 1); cbWallet(0, 0, 0.7, lt); ctx.restore(); } }));
  if (lt > tQ) { for (let i = 0; i < 2; i++) { const u = clamp((lt - tQ - i * 0.2) / 0.6); cbCoin(600 + i * 40, lerp(900, 1360, EZ.i2(u)), 0.6); } fx(() => { ctx.save(); ctx.globalAlpha = 0.85; cbText('🦗', 760, 1100 + Math.sin(lt * 9) * 6, 60, { color: '#fff', stroke: 0 }); ctx.restore(); }); }
  epLabel('QUASE NADA', 540, 520, 66, lt, tQ, -0.05);
});
// ---------------------------------------------------------------- «Aos cinco anos, | você já toca piano»
scene('piano', { z1: 1.0, z2: 1.35, ty: 940 }, (p, lt) => {
  const P = p.panel;
  if (P === 0) {   // a birthday: a cake with 5 candles, he blows them out
    lRoom('#ffe0b8', '#b88a5a', { pattern: 'dots' }); cbBunting(540, 220, 'party'); cbTable(1250, -100, 1180, '#e8d0a8'); cbCake(540, 1160, 1.3, { candles: 5, lit: PT(p) < 1.1 });
    hum(540, G + 40, 0.9, P2(EP_KID, { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: PT(p) > 0.8 && PT(p) < 1.2 ? 'o' : 'grin', look: 0, hat: 'paper' }));
    epBig('5', 860, 520, 150, pin(p), '#e0403a', 'ANOS');
  } else { setPianoRoom(lt); epPiano(700, G - 60, 0.95, lt, 1);
    hum(560, G - 20, 0.86, P2(EP_KID, { arms: ['hold', 'hold'], eyes: 'closed', mouth: 'grin', look: 0.5, lean: Math.sin(lt * 5) * 0.06 }));
    cbShape(cbP.rr(430, G - 160, 240, 60, 10), '#5a3420', { bb: [G - 160, G - 100], shade: 4 }); cbNotes(760, 640, lt, 6, '#ffd23f'); epCard('PIANO', 300, 520, 60, pin(p), '#ffd23f'); }
  epGrade('#ffd0a0', 0.15, 0.4);
});
// ---------------------------------------------------------------- «Pula duas séries na escola…»
scene('pula', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tD = cue(p, 'duas');
  setSchool60(lt, () => cbChalk(540, 470, 800, 300, ['7ª → 9ª'], {}));
  ['6ª', '7ª', '8ª', '9ª'].forEach((s, i) => { const x = 160 + i * 230, h = 90 + i * 90; cbShape(cbP.rr(x - 105, G - h, 210, h, 8), ['#ffd23f', '#3f8fd8', '#e0403a', '#3fae6a'][i], { bb: [G - h, G], shade: 6 }); cbText(s, x, G - h + 60, 50, { color: '#ffffff' }); });
  const u = clamp((lt - tD + 0.1) / 0.6), x = lerp(390, 850, EZ.io(u)), y = G - lerp(180, 360, u) - Math.sin(u * Math.PI) * 240;
  hum(x, y, 0.82, P2(EP_KID, { arms: u > 0 && u < 1 ? ['cheer', 'cheer'] : ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.4, noShadow: true }));
  if (lt > tD) epLabel('+2 SÉRIES', 540, 360, 66, lt, tD, -0.05);
});
// ---------------------------------------------------------------- «mas abandona duas faculdades»
scene('faculdades', { z1: 0.95, z2: 1.3, ty: 920 }, (p, lt) => {
  const tA = cue(p, 'abandona'), tF = cue(p, 'faculdades'); setCampus(lt);
  const k = clamp((lt - tA + 0.1) / 1.0);
  hum(lerp(540, 980, k), G, 1.0, P2(EP_YOUNG, { cloth: { type: 'tunic', color: '#3a5a8a', belt: false }, outfit: 'sweater', arms: ['down', 'wave'], eyes: 'open', mouth: 'smirk', look: 0.6, walk: k > 0 && k < 1 ? 1.2 : 0 }));
  if (lt > tA) for (let i = 0; i < 3; i++) { const u = clamp((lt - tA - i * 0.1) / 0.6); ctx.save(); ctx.translate(lerp(560, 300 - i * 60, u), lerp(980, 1360, EZ.i2(u))); ctx.rotate(u * 3 + i); cbShape(cbP.rr(-50, -36, 100, 72, 6), ['#8a2a2a', '#2a4a6a', '#3a5a3a'][i], { bb: [-36, 36], shade: 4 }); ctx.restore(); }
  if (lt > tF) { stamp('ABANDONOU', 0, 640, 48, lt, tF); stamp('ABANDONOU', 760, 640, 48, lt, tF + 0.2); }
});
// ---------------------------------------------------------------- «Mesmo sem diploma, | vira professor de matemática | numa das escolas mais caras | de Nova York»
scene('professor', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // a diploma frame on the wall stays EMPTY; he shrugs and smirks
    lRoom('#e8dcc8', '#8a6a4a', { pattern: 'stripes' }); lPic(330, 280, 420, 300, (x, y, w, h) => { s5Grad(['#f4f0e6', '#e8e0d0'], y, y + h); cbText('?', x + w / 2, y + h / 2 + 50, 160, { color: '#c8b8a0', stroke: 0 }); }, '#c8a040');
    hum(540, G, 1.02, P2(EP_YOUNG, { arms: ['up', 'up'], eyes: 'open', mouth: 'smirk', look: 0.3 })); epRed('SEM DIPLOMA', 540, 1120, 60, lt, 0.1);
  } else if (P === 1) {   // he writes on the board, chalk dust flying
    setSchool60(lt, () => cbChalk(540, 470, 800, 300, ['a² + b² = c²', 'π ≈ 3,14'], {}));
    hum(700, G, 1.02, P2(EP_YOUNG, { arms: ['hip', 'up'], eyes: 'open', mouth: 'smirk', look: -0.8, flip: true, hold: null })); s5Dust(lt, 300, 800, 400, 800, 18, 'rgba(255,255,255,0.8)');
    for (let i = 0; i < 2; i++) hum([140, 300][i], G + 140, 0.74, P2(PEOPLE(i + 3), { child: true, arms: ['hip', 'up'], eyes: 'open', mouth: 'smile', look: 0.6, focus: null }));
    epCard('PROFESSOR', 540, 1120, 58, k, '#ffd23f');
  } else if (P === 2) {   // the elite school entrance: limousines, uniformed kids, a price tag
    setEliteSchool(lt); cbCar(260, G + 80, 1.1, lt, { color: '#141418' }); cbCar(900, G + 80, 1.1, lt, { color: '#2a2a34' });
    for (let i = 0; i < 3; i++) hum(380 + i * 170, G + 20, 0.72, P2(PEOPLE(i + 6), { child: true, cloth: { type: 'tunic', color: '#1e2a4a', belt: false, trim: '#c8203a' }, arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smile', focus: null }));
    epBig('US$ $$$', 540, 480, 90, k, '#2a8a3a', 'UMA DAS MAIS CARAS');
  } else {   // New York skyline at dusk, a yellow cab, him with a briefcase
    s5Grad(['#ff9a6a', '#ffc89a', '#6a7aa8'], -900, 900); lSkyline(1100, '#3a3f5a', '#ffe28a', 'ny', 900); s5Ground(1240, '#5a5a64', '#4a4a54', {});
    cbCar(lerp(1400, -300, clamp(PT(p) / 1.6)), G + 90, 1.0, lt, { color: '#ffcf2a' });
    hum(540, G, 1.0, P2(EP_YOUNG, { arms: ['hold', 'wave'], eyes: 'happy', mouth: 'smirk', look: 0.2, walk: 0.8, hold: (hx, hy) => cbShape(cbP.rr(hx - 50, hy - 10, 100, 70, 8), '#5a3a26', { bb: [hy - 10, hy + 60], shade: 4 }) }));
    epCard('NOVA YORK', 540, 420, 66, k, '#ffd23f');
  }
});
// ---------------------------------------------------------------- «Uma escola que, meses antes, | era dirigida por | um tal de Donald Barr»
scene('barr', { z1: 1.0, z2: 1.35, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // a desk calendar flips BACK through months
    lRoom('#d8c8a8', '#7a5a3a', { pattern: 'panel' }); cbTable(1250, -100, 1180, '#6a4430');
    const m = ['SET 1974', 'AGO', 'JUL', 'JUN 1974']; const i = Math.min(3, Math.floor(PT(p) / 0.4));
    epBig(m[i], 540, 860, 110, 1, '#2a4a7a', 'MESES ANTES'); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // the headmaster at his big desk, a bell, a nameplate DIRETOR
    setEliteSchool(lt); cbShape(cbP.rr(200, 1060, 680, 80, 8), '#5a3a24', { bb: [1060, 1140], shade: 5 }); cbShape(cbP.rr(380, 1000, 320, 60, 6), '#d8b040', { bb: [1000, 1060], shade: 4 }); cbText('DIRETOR', 540, 1042, 34, { color: '#4a2a0a', stroke: 0 });
    hum(540, G - 120, 1.0, P2(BARR_D, { arms: ['point', 'hip'], eyes: 'open', mouth: 'flat', look: 0 }));
  } else {   // his portrait goes up on the wall, the name card
    setEliteSchool(lt); lPic(330, 240, 420, 480, (x, y, w, h) => { s5Grad(['#4a3a2a', '#2a1e16'], y, y + h); hum(x + w / 2, y + h + 330, 0.7, P2(BARR_D, { arms: ['hip', 'hip'], eyes: 'open', mouth: 'flat', focus: null })); }, '#c8a040');
    fx(() => nameCard('DONALD BARR', 540, 900, 0.85, k, { rot: 0.03 })); focusAt(540, 960, 1, 'FIX');
  }
});
// ---------------------------------------------------------------- «Guarda esse nome.»
scene('guarda', { fixed: true }, (p, lt) => {
  s5Grad(['#1a1218', '#2a1a24']); cbRays(540, 900, 1400, 2000, lt * 0.1, 0.1);
  const k = EZ.back(clamp(lt / 0.35)); ctx.save(); ctx.translate(540, 880); ctx.scale(k * 1.6, k * 1.6); ctx.rotate(-0.04);
  cbShape(cbP.rr(-300, -80, 600, 160, 14), '#d8b040', { bb: [-80, 80], shade: 8, lw: 7 }); cbText('DONALD BARR', 0, 26, 70, { color: '#4a2a0a', stroke: 0 }); ctx.restore();
  const a = clamp((lt - 0.3) / 0.6); ctx.save(); ctx.globalAlpha = 0.9; ctx.lineWidth = 12; ctx.strokeStyle = '#e0303a'; ctx.beginPath(); ctx.ellipse(540, 880, 560, 190, -0.05, 0, TAU * a); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(lerp(900, 760, a), lerp(1300, 1080, a)); cbShape(cbP.ell(0, 0, 120, 120), 'rgba(200,230,255,0.25)', { flat: true, shade: 0, lw: 12 }); cbLine([[80, 80], [220, 220]], { w: 30, c: '#3a2418' }); ctx.restore();
  epCard('GUARDA ESSE NOME', 540, 560, 54, inK(lt, 0.3, 0.3), '#fff27a'); epGrade('#ffb060', 0.15, 0.6);
});
// ---------------------------------------------------------------- «E é ali que a sua vida muda: | o pai de um aluno | manda no Bear Stearns, | um gigante de Wall Street… | e te oferece um emprego»
scene('bearstearns', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // a road sign at a crossroads: SCHOOL ← → WALL STREET, he turns toward Wall Street
    s5Grad(['#ffd8a0', '#f4ecdf']); s5Ground(1240, '#a8a098', '#8a8278', {}); lSkyline(1100, '#9aa4b4', '#ffe28a', 'ws', 700);
    cbLine([[540, 1240], [540, 500]], { w: 16, c: '#5a5a60' }); cbShape(cbP.poly([[540, 560], [900, 560], [960, 620], [900, 680], [540, 680]]), '#2a8a4a', { bb: [560, 680], shade: 5, lw: 6 }); cbText('WALL ST', 740, 640, 48, { color: '#fff', stroke: 0 });
    cbShape(cbP.poly([[540, 720], [200, 720], [140, 780], [200, 840], [540, 840]]), '#8a6a4a', { bb: [720, 840], shade: 5, lw: 6 }); cbText('ESCOLA', 350, 800, 44, { color: '#fff', stroke: 0 });
    hum(lerp(400, 760, pin(p, 1.4)), G, 0.98, P2(EP_YOUNG, { arms: ['point', 'hip'], eyes: 'happy', mouth: 'grin', look: 0.6, walk: PT(p) < 1.4 ? 1 : 0 })); epCard('A VIDA MUDA', 540, 380, 56, k, '#ffd23f');
  } else if (P === 1) {   // a parents' evening: a rich father shakes the teacher's hand
    setSchool60(lt, () => cbChalk(540, 470, 800, 300, ['REUNIÃO DE PAIS'], {}));
    hum(330, G, 0.98, P2(EP_YOUNG, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smirk', look: 0.6 })); hum(760, G, 1.0, P2(BANKER, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true }));
    epCard('O PAI DE UM ALUNO', 540, 1120, 50, k, '#ffd23f');
  } else if (P === 2) {   // the Bear Stearns tower: the banker in his top-floor office
    s5Grad(['#9cc8ea', '#d8ecf8']); cbShape(cbP.rr(160, -400, 760, 1640, 4), '#3a4458', { bb: [-400, 1240], shade: 10 }); ctx.fillStyle = '#9ab8d8'; for (let y = -360; y < 1200; y += 60) for (let x = 190; x < 900; x += 60) ctx.fillRect(x, y, 40, 40);
    cbShape(cbP.rr(260, 700, 560, 120, 10), '#1b2232', { flat: true, shade: 0, lw: 6 }); cbText('BEAR STEARNS', 540, 780, 60, { color: '#f2d070', stroke: 0 }); s5Ground(1240, '#a8a098', '#8a8278', {});
    hum(240, G, 0.98, P2(BANKER, { arms: ['point', 'hip'], eyes: 'happy', mouth: 'smile', look: 0.5 })); epCard('UM DOS MAIORES BANCOS', 540, 420, 44, k);
  } else if (P === 3) { setWallSt(lt); ctx.save(); ctx.translate(540, 1200); ctx.scale(2.0, 2.0); epBull(0, 0, lt); ctx.restore(); epCard('WALL STREET', 540, 380, 62, k, '#ffd23f'); }
  else { setTrading(lt); hum(360, G, 1.0, P2(EP_BANK, { arms: ['cheer', 'point'], eyes: 'happy', mouth: 'grin', look: 0.6, jump: hopM(PT(p), 0.3, 40) })); hum(740, G, 1.02, P2(BANKER, { arms: ['hip', 'point'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true })); cbConfetti('job', 30); epCard('EMPREGO!', 540, 1120, 64, k, '#3fae6a', '#ffffff'); }
});
function epBull(x, y, lt) { ctx.save(); ctx.translate(x, y); const c = '#8a5a2a'; cbShape(cbP.smooth([[-160, -60], [-120, -140], [80, -150], [170, -100], [180, -20], [120, 0], [-140, 0]]), c, { bb: [-150, 0], shade: 10 });
  for (const lx of [-120, -60, 60, 130]) cbShape(cbP.rr(lx - 14, -20, 28, 80, 8), cbTone(c, -0.1), { bb: [-20, 60], shade: 4 }); cbShape(cbP.ell(190, -110, 50, 40), c, { bb: [-150, -70], shade: 6 });
  cbLine([[210, -140], [260, -190], [290, -170]], { w: 10, c: '#e8dcc0', curve: true }); cbLine([[170, -140], [140, -200], [110, -190]], { w: 10, c: '#e8dcc0', curve: true }); cbShape(cbP.ell(205, -112, 6, 6), '#1b1b20', { flat: true, shade: 0, lw: 0 }); cbLine([[-160, -60], [-220, -100]], { w: 7, c }); ctx.restore(); }
// ---------------------------------------------------------------- «Quatro anos depois, | você já é sócio»
scene('socio', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel;
  if (P === 0) { setTrading(lt); hum(540, G, 1.02, P2(EP_BANK, { arms: ['hold', 'point'], eyes: 'open', mouth: 'shout', look: 0.4, hold: (hx, hy) => cbPhone(hx, hy - 40, 0.6, {}) })); const y = Math.min(4, Math.floor(PT(p) / 0.3)); epBig('+' + y, 860, 520, 120, 1, '#e0403a', 'ANOS'); }
  else {   // a door with his name + SÓCIO painted on, he pops champagne
    lRoom('#2a3040', '#3a2a22', { pattern: 'panel' }); cbShape(cbP.rr(320, 380, 440, 860, 8), '#5a3a26', { bb: [380, 1240], shade: 8, lw: 6 }); cbShape(cbP.rr(370, 460, 340, 160, 8), '#e8e0c8', { flat: true, shade: 0, lw: 4 }); cbText('J. EPSTEIN', 540, 530, 40, { color: '#2a2a30', stroke: 0 }); cbText('SÓCIO', 540, 590, 48, { color: '#b8902a', stroke: 0 });
    hum(820, G, 1.0, P2(EP_BANK, { arms: ['cheer', 'hold'], eyes: 'happy', mouth: 'grin', look: -0.4, flip: true, jump: hopM(PT(p), 0.2, 40), hold: (hx, hy) => { cbShape(cbP.rr(hx - 16, hy - 100, 32, 100, 10), '#2a5a2a', { flat: true, shade: 0, lw: 3 }); s5Embers(lt, hx, hy - 110, 60, 10, '#fff6c0'); } }));
    cbMoneyStack(180, G + 20, 0.9, 5, pin(p)); cbConfetti('socio', 30);
  }
});
// ---------------------------------------------------------------- «Só que o banco te manda embora… | e você nunca explica o porquê»
scene('demitido', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel;
  if (P === 0) { setCornerOffice(lt); const out = clamp((PT(p) - 0.3) / 1.0);
    hum(780, G, 1.0, P2(BANKER, { arms: ['point', 'hip'], eyes: 'open', mouth: 'shout', brows: 0.8, look: -0.6, flip: true }));
    hum(lerp(480, 60, EZ.io(out)), G, 1.0, P2(EP_BANK, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', look: 0.6, walk: out > 0 && out < 1 ? 1 : 0, hold: (hx, hy) => cbBox(hx - 60, hy - 30, 0.55, 1) }));
    stamp('DEMITIDO', 640, 520, 64, PT(p), 0.2);
  } else {   // on the street with the box: reporters ask, he zips his lips
    s5Grad(['#c8d0dc', '#e4e8ee']); lSkyline(1100, '#8a94a4', '#f4e8c0', 'dm', 800); s5Ground(1240, '#a8a098', '#8a8278', {});
    hum(540, G, 1.02, P2(EP_BANK, { arms: ['hold', 'wave'], eyes: 'closed', mouth: 'flat', look: 0, hold: (hx, hy) => cbBox(hx - 60, hy - 30, 0.55, 1) }));
    fx(() => { cbLine([[505, G - 760], [575, G - 760]], { w: 6, c: '#1b1b20' }); for (let i = 0; i < 4; i++) cbLine([[512 + i * 18, G - 770], [512 + i * 18, G - 750]], { w: 3, c: '#1b1b20' }); });
    for (let i = 0; i < 2; i++) hum([160, 920][i], G + 40, 0.88, P2(PEOPLE(i + 2), { arms: ['hold', 'hip'], eyes: 'wide', mouth: 'o', look: i ? -0.6 : 0.6, flip: i > 0, focus: null, hold: (hx, hy) => cbShape(cbP.rr(hx - 10, hy - 60, 20, 60, 6), '#1b1b20', { flat: true, shade: 0, lw: 2 }) }));
    fx(() => { for (let i = 0; i < 3; i++) { const k = inK(PT(p), i * 0.15, 0.25); ctx.save(); ctx.translate(300 + i * 240, 560 - (i % 2) * 60); ctx.scale(k, k); cbText('?', 0, 0, 110, { color: '#ffd23f', stroke: 10 }); ctx.restore(); } });
    epCard('SEM EXPLICAÇÃO', 540, 1120, 52, pin(p), '#1b1b20', '#ffd23f');
  }
});
// ---------------------------------------------------------------- «Então você começa a se vender | como caçador de | fortunas perdidas…»
scene('cacador', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // a printing press spits out his business cards
    lRoom('#3a3440', '#2a2228', { pattern: 'brick' }); cbShape(cbP.rr(200, 820, 680, 420, 14), '#4a4e58', { bb: [820, 1240], shade: 8 }); cbShape(cbP.ell(540, 900, 120, 40), '#2a2e34', { flat: true, shade: 0, lw: 4 });
    for (let i = 0; i < 6; i++) { const u = mod(PT(p) * 1.2 + i / 6, 1); ctx.save(); ctx.translate(lerp(540, 200 + i * 140, u), lerp(840, 400 + (i % 3) * 120, EZ.o3(u))); ctx.rotate(u * (i - 3) * 0.4); cbShape(cbP.rr(-110, -60, 220, 120, 8), '#ffffff', { bb: [-60, 60], shade: 4, lw: 4 }); cbText('J. EPSTEIN', 0, -10, 26, { color: '#1b1b20', stroke: 0 }); cbText('CAÇADOR DE FORTUNAS', 0, 30, 16, { color: '#8a6a2a', stroke: 0 }); ctx.restore(); }
    epGrade('#ffb070', 0.15, 0.5);
  } else if (P === 1) { setFixerDen(lt);
    hum(420, G, 1.0, P2(EP_BANK, { tie: null, outfit: 'blazer', cloth: { type: 'tunic', color: '#3a3040', belt: false }, arms: ['hip', 'hold'], eyes: 'open', mouth: 'smirk', look: 0.5, lean: 0.12,
      hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 40); cbShape(cbP.ell(0, -40, 60, 60), 'rgba(200,230,255,0.3)', { flat: true, shade: 0, lw: 9 }); cbLine([[30, 0], [60, 60]], { w: 16, c: '#3a2418' }); ctx.restore(); } }));
    epCard('CAÇADOR', 540, 1120, 62, k, '#ffd23f');
  } else {   // he pulls bags of money out of a hidden wall safe
    lRoom('#2a2430', '#1e1a22', { pattern: 'panel' }); cbShape(cbP.rr(560, 560, 420, 420, 16), '#1a1a20', { flat: true, shade: 0, lw: 6 }); cbGlow(770, 770, 260, '#ffe08a', 0.5);
    for (let i = 0; i < 4; i++) { const u = clamp((PT(p) - i * 0.2) / 0.5); ctx.save(); ctx.translate(lerp(770, 160 + i * 130, u), lerp(800, 1180 - (i % 2) * 40, EZ.o3(u)) - Math.sin(u * Math.PI) * 160); cbShape(cbP.smooth([[-60, 40], [-50, -20], [-20, -50], [20, -50], [50, -20], [60, 40]]), '#c8a060', { bb: [-50, 40], shade: 6 }); cbText('$', 0, 26, 56, { color: '#3a6a2a', stroke: 0 }); ctx.restore(); }
    hum(620, G, 1.0, P2(EP_BANK, { tie: null, outfit: 'blazer', cloth: { type: 'tunic', color: '#3a3040', belt: false }, arms: ['reach', 'hip'], eyes: 'happy', mouth: 'grin', look: 0.5 }));
    epCard('FORTUNAS PERDIDAS', 540, 380, 50, k);
  }
});
// ---------------------------------------------------------------- «e conta pra alguns | que é agente secreto»
scene('agente', { z1: 1.0, z2: 1.35, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { lRoom('#3a2430', '#2a1820', { pattern: 'panel' }); for (let kk = 0; kk < 2; kk++) cbGlow(200 + kk * 700, 200, 300, '#ffe0a0', 0.4);
    hum(420, G, 1.0, P2(EP_BANK, { arms: ['hip', 'point'], eyes: 'open', mouth: 'smirk', look: 0.6, lean: 0.12 })); hum(720, G, 0.96, P2(RICHGUEST(1), { arms: ['hold', 'hip'], eyes: PT(p) > 0.6 ? 'wide' : 'open', mouth: PT(p) > 0.6 ? 'o' : 'smile', look: -0.6, flip: true, focus: null, hold: (hx, hy) => { cbShape(cbP.poly([[hx - 18, hy - 80], [hx + 18, hy - 80], [hx, hy - 36]]), 'rgba(255,240,200,0.85)', { flat: true, shade: 0, lw: 3 }); } }));
    epCard('psiu…', 560, 620, 44, k);
  } else {   // a spy silhouette poster: trench coat, dark glasses, TOP SECRET
    lRoom('#141826', '#0e1018', { pattern: 'stripes' }); epShaft(540, -300, 260, 1900, 0, 'rgba(160,190,255,0.2)');
    hum(540, G, 1.05, P2(EP_BANK, { tie: '#1b1b20', cloth: { type: 'tunic', color: '#3a3428', belt: '#1b1b20' }, outfit: 'blazer', pants: '#141418', arms: ['cross', 'cross'], eyes: 'closed', mouth: 'smirk', look: 0 }));
    fx(() => { ctx.save(); ctx.fillStyle = '#0a0a10'; ctx.fillRect(460, G - 1010, 160, 36); ctx.restore(); });
    stamp('TOP SECRET', 540, 440, 66, PT(p), 0.1); epGrade('#3050a0', 0.2, 0.6);
  }
});
// ---------------------------------------------------------------- «É assim que você chega no Les Wexner, | o bilionário | dono da Victoria's Secret»
scene('wexner', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) {   // Palm Beach: a mansion pool party, he walks up and shakes Wexner's hand
    setPalmClub(lt); const w = pin(p, 1.0); hum(lerp(-100, 330, w), G, 1.0, P2(EP_RICH, { hair: { ...EP_BANK.hair }, old: false, arms: w < 1 ? ['down', 'wave'] : ['hip', 'point'], eyes: 'happy', mouth: 'grin', look: 0.6, walk: w < 1 ? 1 : 0 }));
    hum(760, G, 1.0, P2(WEXNER, { arms: ['hip', 'point'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true })); fx(() => nameCard('LES WEXNER', 760, 480, 0.75, k, { rot: 0.04 }));
  } else if (P === 1) {   // Wexner on a mountain of money with a yacht and a jet
    s5Grad(['#ffe8a0', '#fff6d8']); cbRays(540, 700, 1400, 2000, PT(p) * 0.3, 0.15); for (let i = 0; i < 7; i++) cbMoneyStack(160 + i * 130, G + 40 - (i % 2) * 60, 1.0, 6, 1);
    hum(540, G - 260, 1.0, P2(WEXNER, { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'grin', look: 0, jump: hopM(PT(p), 0.1, 30) })); epBig('BILIONÁRIO', 540, 420, 80, k, '#b8902a');
  } else { setVSStore(lt); hum(330, G, 1.0, P2(EP_RICH, { hair: { ...EP_BANK.hair }, old: false, arms: ['hip', 'point'], eyes: 'happy', mouth: 'smirk', look: 0.6 })); hum(760, G, 1.0, P2(WEXNER, { arms: ['hip', 'wave'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true })); cbHearts(540, 560, lt, 5); epCard('O DONO', 760, 1120, 56, k, '#ff5fa0', '#ffffff'); }
});
// ---------------------------------------------------------------- «Ele te deixa assinar cheques, | comprar e vender… | tudo no nome dele»
scene('cheques', { z1: 1.0, z2: 1.35, ty: 940 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { setStudy(lt); hum(540, G - 30, 1.0, P2(EP_RICH, { hair: { ...EP_BANK.hair }, old: false, arms: ['hip', 'hold'], eyes: 'open', mouth: 'smirk', look: 0.3, hold: holdPen(lt) }));
    for (let i = 0; i < 3; i++) { const u = clamp((PT(p) - i * 0.35) / 0.7); if (u > 0) { ctx.save(); ctx.translate(lerp(560, [150, 900, 300][i], u), lerp(1080, 420 + i * 80, EZ.o3(u))); ctx.rotate(u * (i - 1) * 0.6); cbShape(cbP.rr(-150, -60, 300, 120, 8), '#e8f4e0', { bb: [-60, 60], shade: 5, lw: 5 }); cbText('US$ ' + ['1.000.000', '5.000.000', '20.000.000'][i], 0, 6, 28, { color: '#2a5a2a', stroke: 0 }); ctx.restore(); } } }
  else if (P === 1) {   // a real-estate board: SOLD / BOUGHT tags slap on houses, a plane, a car
    lRoom('#e8eef4', '#8a949c', { pattern: 'tiles' }); for (let i = 0; i < 4; i++) { const x = 160 + i * 250, kk = inK(PT(p), i * 0.2, 0.25); cbHouse(x, 900, 0.7, {}); if (kk > 0) stamp(i % 2 ? 'VENDIDO' : 'COMPRADO', x, 760, 34, PT(p), i * 0.2, i % 2 ? '#e0303a' : '#2a8a3a', -0.2); }
    hum(540, G + 40, 0.95, P2(EP_RICH, { hair: { ...EP_BANK.hair }, old: false, arms: ['point', 'point'], eyes: 'happy', mouth: 'grin', look: 0 }));
  } else {   // the power of attorney: a document with WEXNER's name, he stamps his own signature on it
    lRoom('#3a2a24', '#2a1c16', { pattern: 'panel' }); cbLamp(540, 200); ctx.save(); ctx.translate(540, 820); ctx.rotate(-0.03); cbShape(cbP.rr(-300, -380, 600, 760, 8), '#fbf6ea', { bb: [-380, 380], shade: 5, lw: 6 });
    cbText('PROCURAÇÃO', 0, -300, 54, { color: '#1b1b20', stroke: 0 }); cbText('EM NOME DE: L. WEXNER', 0, -220, 30, { color: '#5a5a60', stroke: 0 }); for (let i = 0; i < 5; i++) cbLine([[-230, -140 + i * 50], [230, -140 + i * 50]], { w: 4, c: '#c8c0b0' });
    if (PT(p) > 0.5) cbText('J. Epstein', 80, 260, 50, { color: '#2a3a7a', stroke: 0 }); ctx.restore(); epCard('TUDO NO NOME DELE', 540, 1240, 50, k, '#ffd23f');
  }
});
// ---------------------------------------------------------------- «Até a mansão dele em Manhattan, | de sete andares, | acaba ficando com você»
scene('mansao', { z1: 0.95, z2: 1.25, ty: 920 }, (p, lt) => {
  const P = p.panel, k = pin(p);
  if (P === 0) { epNYMap(lt, [370, 120]); epCard('MANHATTAN', 370, -80, 66, k, '#ffd23f'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { const fl = Math.min(7, 1 + Math.floor(PT(p) / 0.14)); setTownhouse(lt, fl); epBig(String(fl), 180, 520, 130, 1, '#e0403a', 'ANDARES'); focusAt(540, 960, 1, 'FIX'); }
  else {   // Wexner hands him the keys at the door, he walks in
    setTownhouse(lt, 7); hum(760, G, 1.0, P2(WEXNER, { arms: ['point', 'hip'], eyes: 'happy', mouth: 'smile', look: -0.6, flip: true }));
    const w = clamp((PT(p) - 0.4) / 0.8); hum(lerp(300, 540, w), G, 1.02, P2(EP_RICH, { arms: ['hold', 'cheer'], eyes: 'happy', mouth: 'grin', look: 0.4, walk: w > 0 && w < 1 ? 1 : 0, hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 30); cbShape(cbP.rr(-30, -14, 60, 28, 8), '#d8b040', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(-40, 0, 20, 20), '#d8b040', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }));
    cbConfetti('keys', 26); epCard('AGORA É SUA', 540, 460, 56, k, '#ffd23f');
  }
});
// ---------------------------------------------------------------- «E ninguém pergunta | de onde vem tanto dinheiro»
scene('ninguem', { z1: 1.0, z2: 1.3, ty: 930 }, (p, lt) => {
  const P = p.panel;
  if (P === 0) { lRoom('#3a2430', '#2a1820', { pattern: 'panel' }); for (let kk = 0; kk < 3; kk++) { cbShape(cbP.ell(-100 + kk * 640, 140, 120, 50), '#f2d070', { bb: [90, 190], shade: 4 }); cbGlow(-100 + kk * 640, 200, 380, '#ffe0a0', 0.4); }
    for (let i = 0; i < 4; i++) { hum([120, 330, 760, 960][i], G + 40, 0.86, P2(RICHGUEST(i), { arms: ['hold', 'hip'], eyes: 'closed', mouth: 'flat', look: i < 2 ? 0.5 : -0.5, flip: i > 1, focus: null, hold: (hx, hy) => { cbShape(cbP.poly([[hx - 14, hy - 70], [hx + 14, hy - 70], [hx, hy - 30]]), 'rgba(255,240,200,0.8)', { flat: true, shade: 0, lw: 3 }); } })); }
    hum(540, G, 1.02, P2(EP_RICH, { arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin', look: 0 })); epCard('NINGUÉM PERGUNTA', 540, 420, 56, pin(p), '#ffd23f');
    fx(() => { for (const x of [120, 330, 760, 960]) { cbLine([[x - 30, G - 640 * 0.86 - 30], [x + 30, G - 640 * 0.86 - 30]], { w: 6, c: '#1b1b20' }); } });
  } else {   // a mountain of money with a big «?» where the source should be
    s5Grad(['#1a2a1a', '#2a3a2a']); for (let i = 0; i < 16; i++) { const R = RNG('mr' + i), u = mod(PT(p) * 0.7 + R.r(0, 1), 1); cbBill(R.r(-100, 1180), lerp(-200, 1500, u), 0.6, R.r(-1, 1) + u * 3); }
    for (let i = 0; i < 6; i++) cbMoneyStack(200 + i * 140, G + 40 - (i % 2) * 50, 1.0, 7, 1);
    epBig('DE ONDE?', 540, 560, 100, pin(p), '#e0403a'); focusAt(540, 960, 1, 'FIX');
  }
});
