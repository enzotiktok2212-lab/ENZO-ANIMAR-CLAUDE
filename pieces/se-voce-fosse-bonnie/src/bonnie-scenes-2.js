// =====================================================================
//  SCENES «Se você fosse… Bonnie Blue» — part 2: the warm-up → London and the 1.057 → the glass box → banned →
//  the documentary → the van → Bali → the 12-dollar fine → the last challenge → the baby → the girl from the village.
// =====================================================================
function bBigBen(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-80, -900, 160, 900, 4), '#c8a56a', { bb: [-900, 0], shade: 8, lw: 6 }); cbShape(cbP.poly([[-90, -900], [90, -900], [0, -1120]]), '#3a4a5a', { bb: [-1120, -900], shade: 6, lw: 6 });
  for (let k = 0; k < 6; k++) cbLine([[-60, -140 - k * 110], [60, -140 - k * 110]], { w: 4, c: '#8a6a3a' });
  cbClock(0, -760, 0.55, mod(lt, 12), mod(lt * 60, 60)); ctx.restore(); }
function bLondon(lt) { s5Grad(['#9fb4cc', '#c4d2e0', '#e4e8ec']); lSkyline(1180, '#7a8696', '#e8eef4', 'ldn', 520); bBigBen(820, 1240, 1.0, lt); s5Ground(1240, '#7a7f88', '#5a5f68', {});
  for (let i = 0; i < 2; i++) { const x = mod(lt * 120 + i * 700, 1800) - 400; cbShape(cbP.rr(x - 150, 1100, 300, 170, 20), '#d8202a', { bb: [1100, 1270], shade: 8, lw: 6 }); for (let w = 0; w < 4; w++) cbShape(cbP.rr(x - 130 + w * 70, 1120, 50, 50, 6), '#bfe0f0', { flat: true, shade: 0, lw: 3 }); } }
function bVan(x, y, s, lt, o = {}) {   // the tour van: pastel blue, flowers, her name on the side
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); cbFloorShadow(0, 0, 330, 34, 0.35);
  cbShape(cbP.rr(-320, -330, 640, 290, 50), '#8fc4ff', { bb: [-330, -40], shade: 10, lw: 7 }); cbShape(cbP.rr(160, -300, 130, 120, 16), '#d8eefa', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-260, -300, 380, 110, 16), '#d8eefa', { flat: true, shade: 0, lw: 5 });
  ctx.save(); if (o.flip) ctx.scale(-1, 1); cbText('BONNIE', o.flip ? 40 : -40, -120, 60, { color: '#2f63d8', stroke: 6 }); ctx.restore();
  for (const wx of [-200, 200]) { ctx.save(); ctx.translate(wx, -40); ctx.rotate(lt * 8); cbShape(cbP.ell(0, 0, 62, 62), '#2a2a30', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(0, 0, 26, 26), '#c8ccd4', { flat: true, shade: 0, lw: 4 }); cbLine([[0, -26], [0, 26]], { w: 4, c: '#8a8e96' }); ctx.restore(); }
  for (let i = 0; i < 5; i++) cbFlower(-250 + i * 110, -210, 0.5, ['#ff8ab0', '#ffd23f', '#ffffff'][i % 3]); ctx.restore(); }
function bTally(x, y, s, n) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let g = 0; g < Math.ceil(n / 5); g++) { const m = Math.min(5, n - g * 5); for (let k = 0; k < Math.min(4, m); k++) cbLine([[g * 120 + k * 22, -60], [g * 120 + k * 22, 60]], { w: 8, c: CB.line }); if (m === 5) cbLine([[g * 120 - 14, 40], [g * 120 + 80, -40]], { w: 8, c: '#e0303a' }); } ctx.restore(); }
function bGlassBox(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-320, -40, 640, 60, 10), '#3a3f48', { bb: [-40, 20], shade: 6, lw: 6 });
  ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = '#bfe8ff'; ctx.fillRect(-280, -620, 560, 580); ctx.restore(); ctx.lineWidth = 8; ctx.strokeStyle = '#8fb8d0'; ctx.strokeRect(-280, -620, 560, 580);
  ctx.save(); ctx.globalAlpha = 0.6; for (let k = 0; k < 3; k++) cbLine([[-200 + k * 70, -560], [-260 + k * 70, -420]], { w: 10, c: '#ffffff' }); ctx.restore(); ctx.restore(); }
function bSiteLogo(x, y, s, name, c) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-260, -120, 520, 240, 60), c, { bb: [-120, 120], shade: 8, lw: 7 }); cbText(name, 0, 26, name.length > 7 ? 70 : 84, { color: '#ffffff', stroke: 0 }); ctx.restore(); }
function bGavel(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.6 + a); cbLine([[0, 0], [0, 220]], { w: 18, c: '#8a5a32' }); cbShape(cbP.rr(-90, -40, 180, 80, 14), '#6a3a1e', { bb: [-40, 40], shade: 6, lw: 6 }); ctx.restore(); }

// ---------------------------------------------------------------- 25: the warm-up, London, the queue
scene('aquecimento', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «E isso foi só o aquecimento.»
  s5Grad(['#ff8a3a', '#ffb04a', '#ffd06a']); cbRays(540, 900, 1500, 1500, lt * 0.5, 0.2);
  hum(540, G + 40, 1.15, B2({ cloth: { type: 'top', color: '#2f63d8' }, sequins: false, arms: [mod(lt * 2, 1) < 0.5 ? 'up' : 'cheer', mod(lt * 2, 1) < 0.5 ? 'cheer' : 'up'], eyes: 'happy', mouth: 'grin', jump: -Math.abs(Math.sin(lt * 6)) * 30 }));
  for (let i = 0; i < 6; i++) { const u = mod(lt * 1.2 + i / 6, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbFlame(300 + i * 100, 1300 - u * 300, 0.6); ctx.restore(); }
  epCard('SÓ O AQUECIMENTO', 540, 520, 72, pk(p, 0.3), '#e0303a', '#ffffff');
});
scene('londres', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Janeiro de 2025. | Londres.»
  const P = p.panel;
  if (P === 0) { s5Grad(['#dfe8f4', '#c4d2e4']); cbSnow(lt, 40); cbCalendar(540, 900, 1.8, 2025, { month: 'JANEIRO', head: '#2f63d8', flip: 1 - pk(p, 0.4) }); focusAt(540, 960, 1, 'FIX'); }
  else { bLondon(lt); hum(320, G, 1.0, B2({ arms: ['hold', 'wave'], eyes: 'happy', mouth: 'smirk', look: 0.4, walk: 0.9, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.8, '#2f63d8') })); bLabel('LONDRES', 540, 520, 100, lt, cue(p, 'Londres')); }
});
scene('vagas', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Você abre vagas na internet.»
  const tI = cue(p, 'internet');
  lRoom('#e8eef8', '#c8b8a0', { pattern: 'stripes' }); cbTable(1200, 120, 960, '#e8e4dc');
  cbLaptop(620, 1150, 1.35, { screen: bLaptopScreen('INSCRIÇÕES ABERTAS', ['Nome: ______', 'Idade: 18+', 'Documento ✓'], '#2f63d8') });
  hum(260, G + 60, 1.0, B2({ arms: ['point', 'down'], eyes: 'happy', mouth: 'grin', look: 0.8 }));
  if (lt > tI) moneyTag(620, 560, 1.2, 999, 1, { pre: '✉ ', count: (lt - tI) / 1.0 }); epCard('VAGAS', 300, 520, 90, pk(p, 0.3));
});
scene('fila', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Uma fila de homens na porta. | Doze horas. | Você conta um por um.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { bLondon(lt); bDoor(1000, G + 10, 1.0, '', { c: '#2a2e3a' }); bQueue(lt, 8, G + 60, 0.9, { x0: 870, gap: 120, walk: true }); epCard('A FILA', 300, 520, 90, k); }
  else if (P === 1) { lRoom('#f6f4f0', '#d8d2c6', { pattern: 'stripes' }); bClockSpin(540, 820, 2.2, lt, 10); epBig('12 HORAS', 540, 1180, 90, k, '#e0303a'); focusAt(540, 960, 1, 'FIX'); }
  else { lRoom('#f6f4f0', '#d8d2c6', { pattern: 'stripes' }); bDoor(840, G + 10, 1.0, '', {}); bTally(140, 520, 0.9, Math.min(40, Math.floor(PT(p) * 14)));
    hum(420, G + 40, 1.1, B2({ arms: ['hold', 'point'], eyes: 'open', mouth: 'o', look: 0.6, hold: (hx, hy) => { cbShape(cbP.rr(hx - 40, hy - 90, 80, 100, 18), '#c8ccd4', { bb: [hy - 90, hy + 10], shade: 4, lw: 4 }); cbText(String(Math.floor(PT(p) * 14) % 1000), hx, hy - 30, 28, { color: '#e0303a', stroke: 0 }); } })); epCard('UM POR UM', 540, 520, 80, k); }
});
scene('lembra', { fixed: true }, (p, lt) => {   // «Lembra do número do começo? | Foi aqui. | Mil e cinquenta e sete.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { lRoom('#f6f4f0', '#d8d2c6', { pattern: 'stripes' }); bQueue(lt, 7, G + 40, 0.95, { x0: 820, gap: 140 }); ctx.save(); ctx.fillStyle = 'rgba(120,90,40,0.35)'; ctx.fillRect(-600, -900, 2400, 3400); ctx.restore(); epCard('LEMBRA?', 540, 520, 100, k); }
  else if (P === 1) { s5Grad(['#1f2a4a', '#2f3f6a']); bDoor(540, G + 60, 1.4, 'AQUI', {}); bLabel('FOI AQUI', 540, 520, 90, lt, cue(p, 'Foi')); }
  else { s5Grad(['#e0303a', '#a01a2a']); cbRays(540, 900, 1600, 1600, lt * 0.6, 0.25); bCounter(countUp(1057, PT(p) / 0.7), 540, 900, 220, pk(p, 0.25), '#e0303a', 'HOMENS · 12 HORAS'); speedLines(lt, 0.3); }
  focusAt(540, 960, 1, 'FIX');
});
scene('prova', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Ninguém prova. | Ninguém desmente. | E o dinheiro explode.»
  const P = p.panel, k = pk(p, 0.3);
  if (P < 2) { s5Grad(['#2a2e3a', '#3a3f4a']); cbSpot(540, -300, 0.6); bCounter('1.057', 540, 560, 140, 1, '#e0303a'); cbStamp(P ? 'DESMENTE? ✗' : 'PROVA? ✗', 540, 760, 76, k, '#ffd23f', -0.15);
    hum(540, G + 260, 0.95, B2({ arms: ['shrug', 'shrug'], eyes: 'happy', mouth: 'smirk' })); }
  else { s5Grad(['#ffe28a', '#ffc94a']); cbRays(540, 800, 1500, 1500, lt * 0.5, 0.2); cbMoneyStack(540, G + 40, 1.6, 8, k); bBillRain(lt, 30, 'ex'); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = 200 + 600 * k; cbBill(540 + Math.cos(a) * r, 800 + Math.sin(a) * r, 0.9, a); } epBig('$$$', 540, 520, 120, k, '#2a8a4a'); focusAt(540, 960, 1, 'FIX'); }
});
scene('parar', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Então… por que parar?»
  s5Grad(['#2f63d8', '#1f4fb8']); cbRays(540, 900, 1500, 1500, lt * 0.3, 0.12);
  hum(540, G + 40, 1.15, B2({ arms: ['shrug', 'shrug'], eyes: 'happy', mouth: 'grin', look: 0 })); epCard('POR QUE PARAR?', 540, 520, 80, pk(p, 0.3));
});
// ---------------------------------------------------------------- the glass box → banned → another site
scene('zoo', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «O próximo se chama «zoológico humano». | Você numa caixa de vidro. | Vinte e quatro horas. | Até dois mil homens.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { s5Grad(['#1a1024', '#2a1838']); cbSpot(540, -300, 0.7); bGlassBox(540, G + 40, 1.2, lt); hum(900, G + 60, 1.0, B2({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'smirk', look: -0.7, flip: true })); epCard('ZOOLÓGICO HUMANO', 540, 520, 70, k, '#ff8a2a', '#ffffff'); }
  else if (P === 1) { s5Grad(['#1a1024', '#2a1838']); cbSpot(540, -300, 0.8); bGlassBox(540, G + 40, 1.3, lt); hum(540, G - 20, 1.0, B2({ arms: ['up', 'up'], eyes: 'open', mouth: 'o' })); epCard('CAIXA DE VIDRO', 540, 520, 70, k); }
  else if (P === 2) { s5Grad(['#0e1430', '#1f2a5a']); epBig(String(Math.max(0, 24 - Math.floor(PT(p) * 6))).padStart(2, '0') + ':00:00', 540, 900, 150, k, '#ff3a3a'); epCard('24 HORAS', 540, 1180, 90, k); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#1a1024', '#2a1838']); bQueue(lt, 9, G + 80, 0.8, { x0: 1300, gap: 130, walk: true }); bCounter(countUp(2000, PT(p) / 0.8), 540, 520, 140, k, '#e0303a', 'HOMENS'); focusAt(540, 960, 1, 'FIX'); }
});
scene('banida', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Só que dessa vez, o OnlyFans diz chega. | E te bane. | Pra sempre.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { s5Grad(['#e8f6ff', '#bfe6fa']); bSiteLogo(540, 760, 1.3, 'ONLYFANS', '#00aff0'); epCard('CHEGA!', 540, 1200, 110, after(p, 'chega'), '#e0303a', '#ffffff'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { s5Grad(['#e8f6ff', '#bfe6fa']); bSiteLogo(540, 760, 1.3, 'ONLYFANS', '#00aff0'); cbStamp('BANIDA', 540, 780, 130, k, '#e0303a', -0.2); hum(540, G + 200, 0.9, B2({ arms: ['up', 'up'], eyes: 'wide', mouth: 'o' })); }
  else { s5Grad(['#2a2e3a', '#1b1d24']); for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(540, 900); ctx.rotate(i * 0.5); cbLine([[-700, 0], [700, 0]], { w: 26, c: '#8a8e96' }); ctx.restore(); } cbShape(cbP.rr(420, 860, 240, 200, 30), '#d8b040', { bb: [860, 1060], shade: 8, lw: 7 }); ctx.lineWidth = 26; ctx.strokeStyle = '#b8902a'; ctx.beginPath(); ctx.arc(540, 860, 80, Math.PI, 0); ctx.stroke(); epBig('PRA SEMPRE', 540, 520, 100, k, '#e0303a'); focusAt(540, 960, 1, 'FIX'); }
});
scene('site', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Você só muda de site.»
  lRoom('#e8eef8', '#c8b8a0', {}); bDoor(220, G + 10, 1.0, 'ONLYFANS', { tc: '#00aff0', ts: 30 }); bDoor(880, G + 10, 1.0, 'FANSLY', { tc: '#2f63d8', ts: 36 });
  const w = pk(p, 1.3); hum(lerp(330, 760, w), G + 20, 1.0, B2({ arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smirk', look: 0.5, walk: w < 1 ? 1 : 0, hold: (hx, hy) => cbBox(hx - 20, hy + 20, 0.6) }));
  epCard('OUTRO SITE', 540, 520, 80, pk(p, 0.3));
});
// ---------------------------------------------------------------- 26: the documentary, the end of the marriage
scene('filme', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «O Channel 4 faz um filme sobre a sua vida. | E enquanto o mundo assiste… o seu casamento acaba.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { tvStudio(lt, '#1f3a7a'); clapper(780, 640, 1.0, Math.abs(Math.sin(lt * 3)), 'MIL HOMENS E EU'); hum(420, G + 40, 1.05, B2({ arms: ['wave', 'hip'], eyes: 'happy', mouth: 'grin' })); epCard('CHANNEL 4', 540, 520, 80, k, '#1b1b20', '#ffffff'); epCard('«MIL HOMENS E EU»', 540, 1180, 60, pk(p, 0.3, 0.6)); }
  else { setHome({}); lPic(380, 300, 320, 240, (X, Y, WW, HH) => { s5Grad(['#ffd9e8', '#fff0f4'], Y, Y + HH); hum(X + 110, Y + HH + 120, 0.32, P2(BB_BRIDE, { focus: null, eyes: 'happy', mouth: 'grin' })); hum(X + 210, Y + HH + 120, 0.33, P2(HUSB_B, { focus: null, eyes: 'happy', mouth: 'grin' })); });
    if (PT(p) > 0.6) { cbLine([[420, 320], [520, 420], [480, 480], [600, 560]], { w: 7, c: CB.line }); }
    const w = pk(p, 1.4); hum(lerp(700, 1150, w), G, 1.0, P2(HUSB_B, { arms: ['hold', 'down'], eyes: 'open', mouth: 'frown', look: 0.6, walk: w < 1 ? 1 : 0, hold: (hx, hy) => s5Bag(hx + 20, hy + 120, 0.8, '#6a4a2a') }));
    hum(300, G, 1.0, B2({ arms: ['down', 'down'], eyes: 'open', mouth: 'flat', look: 0.5 })); stamp('FIM DO CASAMENTO', 540, 1180, 64, lt, cue(p, 'acaba')); }
});
scene('van', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Então vem a ideia da van. | Você roda as faculdades… | Faculdades proíbem. | Cidades cancelam. | Você filma tudo… e lucra.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { setOutside({}); const u = pk(p, 1.2); bVan(lerp(-300, 640, u), G + 80, 1.15, lt * (1 - u)); hum(200, G + 40, 1.0, B2({ arms: ['point', 'hip'], eyes: 'happy', mouth: 'grin', look: 0.7 })); epCard('A VAN', 540, 520, 100, k, '#8fc4ff', '#1b1b20'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { const m = bMap(BOX.uk, lt); const C = ['glasgow', 'newcastle', 'leeds', 'sheffield', 'notts', 'lincoln', 'cambridge', 'oxford', 'london'].map((c) => m(LL[c])); const u = pk(p, 1.6) * (C.length - 1);
    ctx.save(); ctx.setLineDash([20, 14]); ctx.lineWidth = 8; ctx.strokeStyle = '#2f63d8'; ctx.beginPath(); C.forEach((c, i) => { if (i <= u) i ? ctx.lineTo(c[0], c[1]) : ctx.moveTo(c[0], c[1]); }); ctx.stroke(); ctx.restore();
    C.forEach((c, i) => { if (i <= u + 0.01) cbShape(cbP.ell(c[0], c[1], 16, 16), '#e0303a', { flat: true, shade: 0, lw: 4 }); }); epCard('SEMANA DOS CALOUROS', 540, 520, 56, k); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 2 || P === 3) { setCampus(lt); const g = pk(p, 0.5); for (const sd of [-1, 1]) { ctx.save(); ctx.translate(540 + sd * lerp(500, 150, g), 900); for (let b = 0; b < 4; b++) cbLine([[sd * b * 70, -300], [sd * b * 70, 360]], { w: 14, c: '#2a2e34' }); cbLine([[0, -300], [sd * 210, -300]], { w: 14, c: '#2a2e34' }); ctx.restore(); }
    cbStamp(P === 2 ? 'PROIBIDA' : 'CANCELADO', 540, 760, 100, pk(p, 0.2, 0.3), '#e0303a', -0.18); epCard(P === 2 ? 'FACULDADES' : 'CIDADES', 540, 330, 80, k); }
  else { setOutside({}); bVan(700, G + 80, 1.0, 0); hum(320, G, 1.05, B2({ arms: ['hold', 'cheer'], eyes: 'happy', mouth: 'grin', hold: (hx, hy) => cbCamera(hx, hy - 30, 0.6, { flash: mod(lt * 2, 1) < 0.15 ? 1 : 0 }) })); bBillRain(lt, 18, 'van'); epCard('E LUCRA', 540, 520, 90, after(p, 'lucra'), '#2a8a4a', '#ffffff'); }
});
// ---------------------------------------------------------------- Bali: arrested, the 12-dollar fine
scene('bali', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Aí você leva a van pra Bali. | Grande erro.»
  const P = p.panel;
  if (P === 0) { const m = bMap(BOX.bali, lt); bRoute(m(LL.london), m(LL.bali), pk(p, 1.4), { arc: 300, ps: 0.6 }); bPinAt(m(LL.bali), PT(p), 1.2, 1.2); bLabel('BALI', 760, 1200, 100, lt, cue(p, 'Bali')); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#e0303a', '#8a1020']); bVan(540, G + 80, 1.0, 0); fx(() => { for (const sd of [-1, 1]) cbLine([[540 - 380, 900 - sd * 380], [540 + 380, 900 + sd * 380]], { w: 60, c: '#ffffff' }); }); epBig('GRANDE ERRO', 540, 520, 100, pk(p, 0.25), '#e0303a'); }
});
scene('cadeia', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Lá, pornô dá cadeia. | A polícia invade o estúdio. | Você pode pegar quinze anos.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { setCourtE(lt); cbShape(cbP.rr(330, 600, 420, 520, 16), '#6a2a1e', { bb: [600, 1120], shade: 8, lw: 7 }); cbText('LEI', 540, 760, 90, { color: '#f2c440', stroke: 0 }); cbText('INDONÉSIA', 540, 860, 44, { color: '#f2c440', stroke: 0 }); bGavel(820, 1000, 1.2, Math.sin(lt * 8) * 0.3); epCard('PORNÔ = CADEIA', 540, 520, 74, k, '#e0303a', '#ffffff'); }
  else if (P === 1) { lRoom('#f4eef4', '#c8b8a8', {}); ringLight(860, 860, 0.9, lt); const d = pk(p, 0.25); bDoor(220, G + 10, 1.0, '', {}); for (let i = 0; i < 3; i++) hum(lerp(200, 380 + i * 170, d), G + 20, 0.95, P2(COP_B(i), { arms: ['point', 'hip'], eyes: 'open', mouth: 'roar', look: 0.6, walk: d < 1 ? 1 : 0, focus: i === 0 ? 'cop' : null }));
    hum(880, G + 40, 1.0, B2({ arms: ['up', 'up'], eyes: 'wide', mouth: 'o', look: -0.6, flip: true })); for (let i = 0; i < 2; i++) if (mod(lt * 3 + i * 0.5, 1) < 0.5) cbGlow(i ? 900 : 180, 300, 260, i ? '#3a6aff' : '#ff3a3a', 0.6); epCard('POLÍCIA!', 540, 520, 90, k, '#1b1b20', '#ffffff'); }
  else { setPrisonBlock(lt, {}); hum(540, G + 80, 1.15, P2(BB_JAIL, { arms: ['hold', 'hold'], eyes: 'teary', mouth: 'frown' })); for (let b = 0; b < 8; b++) cbLine([[40 + b * 145, -600], [40 + b * 145, 2400]], { w: 18, c: 'rgba(80,88,96,0.9)' }); epBig('15 ANOS', 540, 520, 120, k, '#e0303a'); }
});
scene('multa', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «A pena final? | Multa de doze dólares. | Você ganha isso em trinta segundos.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { setCourtE(lt); hum(540, G - 120, 1.0, P2({ ...PEOPLE(3), cloth: { type: 'robe', color: '#15151a', belt: false }, key: 'judge' }, { arms: ['hold', 'down'], eyes: 'open', mouth: 'flat', hold: () => {} })); bGavel(760, 1040, 1.1, Math.sin(lt * 10) * 0.4); epCard('A PENA FINAL?', 540, 520, 80, k); }
  else if (P === 1) { s5Grad(['#3a2a22', '#5a3a26']); cbTable(1100, -300, 1400, '#6a3a1e'); cbShape(cbP.ell(540, 980, 170, 170), '#e8b830', { bb: [810, 1150], shade: 10, lw: 8 }); cbShape(cbP.ell(540, 980, 130, 130), '#f2c440', { flat: true, shade: 0, lw: 4 }); cbText('$', 540, 1030, 150, { color: '#8a6210', stroke: 0 }); epBig('US$ 12', 540, 520, 130, k, '#2a8a4a'); cbStamp('MULTA', 540, 1180, 80, pk(p, 0.2, 0.3), '#e0303a', -0.12); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#ffe28a', '#ffc94a']); cbStopwatch(380, 820, 1.4, PT(p) * 4); moneyTag(780, 820, 1.3, 12, 1, { pre: 'US$ ', count: PT(p) / 0.8 }); hum(540, G + 200, 0.85, B2({ arms: ['cheer', 'hip'], eyes: 'happy', mouth: 'grin' })); epBig('30 SEGUNDOS', 540, 520, 100, k, '#e0303a'); }
});
// ---------------------------------------------------------------- the last challenge
scene('ultimo', { fixed: true }, (p, lt) => {   // «E aí… chega o último desafio.»
  s5Grad(['#0e1430', '#1f2a5a', '#2a3a7a']); cbSpot(540, -300, 0.9); bBox(540, G + 60, 1.3, lt, 0, 0.3 + pk(p, 1.2) * 0.7);
  epCard('O ÚLTIMO DESAFIO', 540, 520, 76, pk(p, 0.3, 0.4), '#e0303a', '#ffffff'); focusAt(540, 960, 1, 'FIX');
});
scene('quatrocentos', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Quatrocentos homens. | Sem proteção. | O objetivo? | Engravidar.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { lRoom('#f6f4f0', '#d8d2c6', { pattern: 'stripes' }); bDoor(1000, G + 10, 1.0, '', {}); bQueue(lt, 7, G + 60, 0.9, { x0: 860, gap: 130, walk: true, seed: 3 }); bCounter(countUp(400, PT(p) / 0.8), 540, 480, 160, k, '#e0303a', 'HOMENS'); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { s5Grad(['#2a2e3a', '#3a3f4a']); epBig('SEM PROTEÇÃO', 540, 900, 96, k, '#e0303a'); cbNoSign(540, 900, 300, k); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#ffd9e8', '#ffc0d8']); for (let r = 4; r > 0; r--) cbShape(cbP.ell(540, 860, r * 110, r * 110), r % 2 ? '#e0303a' : '#ffffff', { flat: true, shade: 0, lw: 6 }); if (P === 3) { cbLine([[1100, 400], [560, 850]], { w: 16, c: '#6a4a2a' }); cbShape(cbP.poly([[540, 860], [600, 820], [580, 880]]), '#c8ccd4', { flat: true, shade: 0, lw: 4 }); }
    epCard(P === 2 ? 'O OBJETIVO?' : 'ENGRAVIDAR', 540, 380, 90, k, P === 2 ? '#ffffff' : '#ff4f9a', P === 2 ? CB.line : '#ffffff'); focusAt(540, 960, 1, 'FIX'); }
});
scene('barriga', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Semanas depois, aparece de barriga. | Era de silicone. | Só pra chamar atenção.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { s5Grad(['#1a1024', '#2a1838']); for (let i = 0; i < 4; i++) hum([110, 300, 790, 980][i], G + 60, 0.78, P2(PEOPLE(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'o', flip: i > 1, focus: null, hold: (hx, hy) => cbCamera(hx, hy - 30, 0.55, { flash: mod(lt * 2 + i * 0.3, 1) < 0.15 ? 1 : 0 }) }));
    hum(540, G + 20, 1.1, P2(BB_BELLY, { arms: ['hold', 'wave'], eyes: 'happy', mouth: 'grin' })); epCard('GRÁVIDA?!', 540, 520, 90, k, '#ff8ab0', '#ffffff'); }
  else if (P === 1) { s5Grad(['#e8eef8', '#c8d4e8']); cbTable(1150, 100, 980, '#e8e4dc'); cbShape(cbP.ell(540, 1050, 220, 150), '#f4d2bc', { bb: [900, 1200], shade: 10, lw: 7 }); cbShape(cbP.rr(700, 900, 200, 90, 12), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('SILICONE', 800, 960, 30, { color: '#e0303a', stroke: 0 }); cbStamp('FALSA', 540, 640, 120, pk(p, 0.2, 0.2), '#e0303a', -0.15); focusAt(540, 960, 1, 'FIX'); }
  else { s5Grad(['#ffd23f', '#ffb020']); cbRays(540, 900, 1500, 1500, lt * 0.5, 0.2); hum(540, G + 40, 1.1, B2({ arms: ['hold', 'point'], eyes: 'happy', mouth: 'smirk', hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy - 40); ctx.rotate(-0.5); cbShape(cbP.poly([[-30, -20], [30, -60], [30, 60], [-30, 20]]), '#e0303a', { bb: [-60, 60], shade: 6, lw: 5 }); ctx.restore(); } }));
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + lt; cbText('👀', 540 + Math.cos(a) * 420, 900 + Math.sin(a) * 520, 70, { stroke: 0 }); } epCard('SÓ PRA CHAMAR ATENÇÃO', 540, 520, 58, k, '#e0303a', '#ffffff'); }
});
// ---------------------------------------------------------------- 27: the royal maternity → the baby → who's the father?
scene('hospital', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Mas em agosto de 2026… | você sai do mesmo hospital dos filhos do príncipe William. | Com um bebê de verdade no colo. | Esse foi o desafio que mudou a sua vida pra sempre.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { s5Grad(['#fff0c8', '#ffe0a0']); cbCalendar(540, 900, 1.8, 2026, { month: 'AGOSTO', head: '#2f63d8' }); focusAt(540, 960, 1, 'FIX'); }
  else if (P === 1) { s5Grad(['#cfe0f0', '#e8f0f8']); s5Ground(1240, '#b8b4ac', '#9a968e', {}); cbShape(cbP.rr(140, 280, 800, 960, 10), '#f2ead8', { bb: [280, 1240], shade: 8, lw: 7 }); bDoor(540, 1240, 1.2, '', { c: '#3a4a6a' });
    ctx.save(); ctx.translate(540, 420); cbShape(cbP.poly([[-80, 40], [-80, -30], [-40, 10], [0, -50], [40, 10], [80, -30], [80, 40]]), '#f2c440', { bb: [-50, 40], shade: 6, lw: 5 }); ctx.restore(); cbText('LINDO WING', 540, 560, 46, { color: '#3a4a6a', stroke: 0 });
    for (let i = 0; i < 3; i++) hum([140, 940, 1040][i], G + 60, 0.8, P2(PEOPLE(i + 1), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'o', flip: i > 0, focus: null, hold: (hx, hy) => cbCamera(hx, hy - 30, 0.5, { flash: mod(lt * 2 + i * 0.3, 1) < 0.15 ? 1 : 0 }) }));
    epCard('O HOSPITAL DOS PRÍNCIPES', 540, 520, 52, k, '#2f63d8', '#ffffff'); }
  else if (P === 2) { s5Grad(['#cfe0f0', '#e8f0f8']); cbHearts(540, 760, lt, 6); hum(540, G + 40, 1.15, P2(BB_MOM, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smile', hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 1.0, { blanket: '#9fd0ff', bow: '#2f63d8' }) })); epCard('UM BEBÊ', 540, 520, 90, k, '#ffffff', '#2f63d8'); }
  else { s5Grad(['#0e1430', '#1f2a5a', '#2a3a7a']); bBox(540, G + 60, 1.3, lt, pk(p, 0.8), 1); const u = pk(p, 0.8, 0.3); if (u > 0) { ctx.save(); ctx.translate(540, G - 340 - u * 120); ctx.scale(u, u); cbBaby(0, 0, 1.2, { blanket: '#9fd0ff', bow: '#2f63d8' }); ctx.restore(); }
    epCard('O DESAFIO QUE MUDOU TUDO', 540, 520, 54, pk(p, 0.3, 0.5), '#e0303a', '#ffffff'); focusAt(540, 960, 1, 'FIX'); }
});
scene('pai', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «E o pai? | Nem você sabe.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { s5Grad(['#1f2a4a', '#2f3f6a']); bQueue(lt, 9, G + 80, 0.8, { x0: 1180, gap: 130 }); fx(() => { ctx.save(); ctx.translate(540, 700); ctx.scale(k, k); cbText('?', 0, 120, 420, { color: '#ffd23f', stroke: 14 }); ctx.restore(); }); epCard('E O PAI?', 540, 520, 90, k); }
  else { s5Grad(['#cfe0f0', '#e8f0f8']); hum(540, G + 40, 1.15, P2(BB_MOM, { arms: ['hold', 'shrug'], eyes: 'happy', mouth: 'smirk', hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 1.0, { blanket: '#9fd0ff', bow: '#2f63d8' }) })); for (let i = 0; i < 3; i++) cbText('?', [200, 260, 330][i], [620, 900, 760][i] + Math.sin(lt * 3 + i) * 20, 120, { color: '#2f63d8', stroke: 8 }); epCard('NEM VOCÊ SABE', 540, 520, 76, k, '#e0303a', '#ffffff'); }
});
// ---------------------------------------------------------------- the end: the girl from the village → today
scene('menina', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «A menina da vila. | A do escritório.»
  const P = p.panel;
  if (P === 0) { setVillage(lt, {}); hum(380, G + 40, 0.75, P2(BB_KID, { arms: ['wave', 'down'], eyes: 'happy', mouth: 'grin', look: 0.5 })); hum(720, G, 1.05, P2(BB_MOM, { arms: ['wave', 'hold'], eyes: 'happy', mouth: 'smile', look: -0.5, flip: true, hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 0.9, { blanket: '#9fd0ff', bow: '#2f63d8' }) })); epCard('A MENINA DA VILA', 540, 520, 66, pk(p, 0.3)); }
  else { setModernOffice(lt); hum(380, G + 20, 1.0, P2(BB_NHS, { arms: ['hold', 'down'], eyes: 'open', mouth: 'smile', look: 0.5, hold: holdPaper('CV') })); hum(720, G, 1.05, B2({ arms: ['wave', 'hip'], eyes: 'happy', mouth: 'smirk', look: -0.5, flip: true })); epCard('A DO ESCRITÓRIO', 540, 520, 66, pk(p, 0.3)); }
});
scene('fim', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {   // «Hoje é mãe… milionária… | e o mundo todo ainda espera o próximo desafio.»
  const P = p.panel, k = pk(p, 0.3);
  if (P === 0) { s5Grad(['#ffe28a', '#ffc94a']); cbRays(540, 900, 1500, 1500, lt * 0.3, 0.15); cbMoneyStack(220, G + 60, 1.2, 5, 1); cbMoneyStack(880, G + 60, 1.2, 6, 1);
    hum(540, G + 40, 1.15, P2(BB, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'grin', hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 1.0, { blanket: '#9fd0ff', bow: '#2f63d8' }) }));
    epCard('MÃE', 300, 520, 90, after(p, 'mãe'), '#ff8ab0', '#ffffff'); epCard('MILIONÁRIA', 760, 480, 80, after(p, 'milionária'), '#2a8a4a', '#ffffff'); }
  else { s5Grad(['#1a1024', '#2a1838']); cbRays(540, 300, 1200, 1800, lt * 0.2, 0.15); bBox(540, G - 40, 0.9, lt, 0, 0.6);
    for (let i = 0; i < 6; i++) hum(60 + i * 192, G + 140, 0.72, P2(PEOPLE(i), { arms: ['hold', 'hold'], eyes: 'open', mouth: 'o', flip: i > 2, look: i > 2 ? -0.4 : 0.4, focus: null, hold: bPhoneHold(lt + i) }));
    fx(() => blueName('BONNIE BLUE', 540, 330, 0.9, k)); epCard('PRÓXIMO DESAFIO?', 540, 560, 64, pk(p, 0.3, 0.5), '#e0303a', '#ffffff'); }
});
