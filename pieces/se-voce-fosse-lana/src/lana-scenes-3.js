// =====================================================================
//  SCENES «Se você fosse… Lana Rhoades» — part 3: 23 (the YouTuber, the podcast) → the breakup video ($14k) → Milo →
//  the NFT scandal → «should be banned» → celibacy → 400 videos → creative director → the AI twin → the end.
// =====================================================================
scene('logan', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tL = cue(p, 'Logan'), tA = cue(p, 'amigo');
  setVlog(lt); ringLight(980, 760, 1.0, lt);
  hum(220, G, 1.0, P2(LOGAN, { arms: lt > tA ? ['point', 'wave'] : ['wave', 'hip'], eyes: 'happy', mouth: 'grin', look: 0.6, focus: null }));
  hum(560, G, 1.0, L2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: 'smile', look: 0.5 }));
  hum(lerp(1200, 840, EZ.o3(clamp((lt - tA + 0.3) / 0.5))), G, 1.0, P2(MIKE, { arms: ['wave', 'down'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, walk: lt < tA + 0.2 ? 1 : 0, focus: null }));
  ylabel('LOGAN PAUL', 220, 520, 56, lt, tL, -0.05); if (lt > tA) ylabel('O MELHOR AMIGO', 820, 520, 50, lt, tA, 0.05);
});
scene('apaixonam', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tA = cue(p, 'apaixonam'), tM = cue(p, 'milhões');
  setLA(lt);
  hum(420, G, 1.0, L2({ arms: ['hold', 'wave'], eyes: 'happy', mouth: 'grin', look: 0.6 }));
  hum(680, G, 1.0, P2(MIKE, { arms: ['wave', 'hold'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, focus: null }));
  if (lt > tA) { cbHearts(550, 800, lt, 10); fx(() => { const k = inK(lt, tA, 0.3); ctx.save(); ctx.translate(550, 560); ctx.scale(k * 2.2, k * 2.2); cbHeart(0, 0, 1, '#ff4f9a'); ctx.restore(); }); }
  if (lt > tM) { for (let i = 0; i < 4; i++) fx(() => cbPhone([120, 960, 180, 900][i], [700, 760, 1150, 1100][i] + Math.sin(lt * 3 + i) * 10, 0.7, { screen: () => { cbText('♥', 0, 20, 70, { color: '#ff4f9a', stroke: 0 }); } })); ylabel('MILHÕES ASSISTINDO', 540, 520, 56, lt, tM, -0.04); }
});
scene('podcast', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tP = cue(p, 'podcast');
  setPodcast(lt); lMic(380, 1170, 1, 0.35); lMic(720, 1170, 1, -0.35);
  hum(300, G, 0.98, P2(PEOPLE(1), { key: 'f1', arms: ['wave', 'hold'], eyes: 'happy', mouth: 'grin', look: 0.6, focus: null }));
  hum(540, G - 10, 1.02, L2({ arms: ['hip', 'wave'], eyes: 'happy', mouth: mod(lt * 6, 1) < 0.5 ? 'o' : 'grin', look: 0 }));
  hum(800, G, 0.98, P2(PEOPLE(3), { key: 'f2', arms: ['hold', 'cheer'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, focus: null }));
  if (lt > tP) { ylabel('O SEU PODCAST', 540, 1230, 62, lt, tP, 0.03); fx(() => { const k = inK(lt, tP, 0.3); ctx.save(); ctx.translate(880, 620); ctx.scale(k, k); cbShape(cbP.rr(-90, -60, 180, 120, 20), '#e0303a', { flat: true, shade: 0, lw: 5 }); cbText('▶', 0, 24, 70, { color: '#fff', stroke: 0 }); ctx.restore(); }); }
});
// ---------------------------------------------------------------- 24: he dumps her… and turns it into a video
scene('termino', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tT = cue(p, 'termina'), tV = cue(p, 'vídeo');
  setVlog(lt); ringLight(780, 760, 0.9, lt);
  hum(320, G, 1.0, L2({ arms: lt > tT ? ['hold', 'hold'] : ['hip', 'wave'], eyes: lt > tT ? 'teary' : 'happy', mouth: lt > tT ? 'wavy' : 'smile', brows: lt > tT ? 0.8 : 0, look: 0.5 }));
  hum(780, G, 1.0, P2(MIKE, { arms: lt > tV ? ['hold', 'point'] : ['wave', 'down'], eyes: 'open', mouth: 'flat', look: -0.3, flip: true, focus: null, hold: lt > tV ? (hx, hy) => cbPhone(hx, hy - 40, 0.7, { screen: () => { ctx.fillStyle = '#e0303a'; ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.fill(); } }) : null }));
  if (lt > tT) { fx(() => cbBrokenHeart(540, 520, 1.6, clamp((lt - tT) / 0.5))); }
  if (lt > tV) fx(() => { const k = inK(lt, tV, 0.3); ctx.save(); ctx.translate(800, 470); ctx.scale(k, k); cbShape(cbP.rr(-200, -110, 400, 220, 20), '#1b1b20', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-70, -40, 140, 80, 18), '#e0303a', { flat: true, shade: 0, lw: 4 }); cbText('▶', 0, 22, 50, { color: '#fff', stroke: 0 }); cbText('O TÉRMINO', 0, 150, 40, { color: '#fff', stroke: 7 }); ctx.restore(); });
});
// ---------------------------------------------------------------- he makes $14,000 with it
scene('catorze', { fixed: true }, (p, lt) => {
  const tC = cue(p, 'catorze');
  s5Grad(['#1b1b20', '#26262e', '#30303a']);
  ctx.save(); ctx.translate(540, 760); cbShape(cbP.rr(-420, -260, 840, 520, 30), '#0f0f14', { bb: [-260, 260], shade: 6, lw: 8 }); cbShape(cbP.rr(-130, -70, 260, 140, 30), '#e0303a', { flat: true, shade: 0, lw: 5 }); cbText('▶', 0, 34, 90, { color: '#fff', stroke: 0 });
  cbText('O TÉRMINO', -200, 220, 44, { color: '#ffffff', stroke: 0 }); cbText((Math.round(clamp(lt / 2) * 3.2 * 10) / 10).toLocaleString('pt-BR') + ' mi views', 210, 220, 32, { color: '#9aa2b4', stroke: 0 }); ctx.restore();
  hum(880, G + 160, 0.82, P2(MIKE, { arms: ['cheer', 'hold'], eyes: 'happy', mouth: 'grin', look: -0.6, flip: true, focus: null }));
  if (lt > tC) { fx(() => moneyTag(540, 380, 1.3, 14000, inK(lt, tC, 0.3), { pre: 'US$ ', count: clamp((lt - tC) / 0.8) })); cbCoinRain(lt - tC, 18, 'c14'); }
  focusAt(540, 800, 480, 'vid');
});
// ---------------------------------------------------------------- more than her whole career: a balance scale
scene('balanca', { fixed: true }, (p, lt) => {
  const tM = cue(p, 'Mais'), tI = cue(p, 'inteira'), tilt = 0.28 * EZ.back(clamp((lt - tM) / 0.6));
  s5Grad(['#f4ead8', '#eadcc4', '#e0ceb0']);
  ctx.save(); ctx.translate(540, 560); cbShape(cbP.rr(-20, 0, 40, 760, 8), '#8a6a48', { bb: [0, 760], shade: 6 }); cbShape(cbP.rr(-160, 740, 320, 50, 14), '#6a4a34', { bb: [740, 790], shade: 6 });
  ctx.rotate(tilt); cbShape(cbP.rr(-400, -16, 800, 32, 12), '#c9a03a', { bb: [-16, 16], shade: 6 });
  for (const [sx, lab, val] of [[-1, 'VÍDEO DELE', '$14.000'], [1, 'CARREIRA DELA', '$12.000']]) { ctx.save(); ctx.translate(sx * 380, 0); ctx.rotate(-tilt); cbLine([[0, 0], [-120, 260]], { w: 4 }); cbLine([[0, 0], [120, 260]], { w: 4 }); cbShape(cbP.ell(0, 270, 150, 30), '#e8c14a', { bb: [240, 300], shade: 6 });
    cbShape(cbP.rr(-110, 120, 220, 140, 16), sx < 0 ? '#43b05c' : '#ff9fc8', { bb: [120, 260], shade: 6, lw: 5 }); cbText(val, 0, 210, 48, { color: '#ffffff', stroke: 7 }); cbText(lab, 0, 340, 36, { color: CB.line, stroke: 0 }); ctx.restore(); }
  ctx.restore();
  if (lt > tM) ylabel('MAIS DO QUE VOCÊ GANHOU', 540, 520, 54, lt, tM, -0.04);
  focusAt(540, 900, 520, 'scale');
});
// ---------------------------------------------------------------- 25: a son, Milo
scene('milo', { z1: 0.95, z2: 1.35, ty: 880 }, (p, lt) => {
  const tF = cue(p, 'filho'), tM = cue(p, 'Milo');
  setMaternity(lt);
  hum(540, G, 1.0, P2(LANA_MOM, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smile', look: 0.2, hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 1.0, { blanket: '#9fd0ff', bow: null }) }));
  if (lt > tF) cbHearts(540, 800, lt, 8);
  if (lt > tM) fx(() => pinkName('MILO', 540, 560, 0.9, inK(lt, tM, 0.3)));
});
// ---------------------------------------------------------------- the father: a famous basketball player who walks away
scene('pai', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tB = cue(p, 'basquete'), tA = cue(p, 'aparecer'), away = clamp((lt - tA + 0.2) / 1.0);
  setCourt(lt);
  ctx.save(); ctx.globalAlpha = 1 - away * 0.8; ctx.filter = 'brightness(0.12) saturate(0)'; hum(lerp(620, 1150, away), G, 1.15, P2(HOOPER, { arms: lt > tA ? ['down', 'wave'] : ['hold', 'down'], eyes: 'closed', mouth: 'flat', look: 0.6, walk: away > 0 && away < 1 ? 1 : 0, flip: away > 0, hold: (hx, hy) => cbBall(hx, hy - 40, 50, lt * 4) })); ctx.restore();
  hum(300, G, 0.98, P2(LANA_MOM, { arms: ['hold', 'hold'], eyes: 'open', mouth: 'frown', brows: 0.5, look: 0.6, focus: null, hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 0.9, { blanket: '#9fd0ff' }) }));
  if (lt > tB) { fx(() => { ctx.save(); ctx.translate(lerp(620, 1150, away), 640); const k = inK(lt, tB, 0.3); ctx.scale(k, k); cbText('?', 0, 0, 200, { color: '#ffffff', stroke: 12 }); ctx.restore(); }); ylabel('JOGADOR FAMOSO', 540, 520, 58, lt, tB, -0.04); }
});
// ---------------------------------------------------------------- she raises him alone
scene('sozinha', { z1: 1.0, z2: 1.4, ty: 880 }, (p, lt) => {
  const tS = cue(p, 'sozinha');
  setNightBedroom(lt, false);
  cbCrib(800, 1240, 1.0, true, {});
  hum(460, G, 1.0, P2(LANA_MOM, { arms: ['hold', 'hold'], eyes: 'closed', mouth: 'smile', look: 0.2, _tilt: Math.sin(lt * 2) * 0.06, hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 1.0, { blanket: '#9fd0ff' }) }));
  ctx.save(); ctx.translate(460, 0); ctx.rotate(Math.sin(lt * 2) * 0.02); ctx.restore();
  if (lt > tS) ylabel('SOZINHA', 540, 520, 76, lt, tS, -0.05);
});
// ---------------------------------------------------------------- just like her mother: the two pictures side by side
scene('igual', { fixed: true }, (p, lt) => {
  const tM = cue(p, 'mãe');
  lRoom('#f4e2ea', '#b98a5e', { pattern: 'dots' });
  const frame = (x, y, rot, who, k) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); cbShape(cbP.rr(-230, -300, 460, 560, 8), '#ffffff', { bb: [-300, 260], shade: 6, lw: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(-200, -270, 400, 420); ctx.clip(); s5Grad(who ? ['#ffd9a0', '#ffb07a'] : ['#c9e0f4', '#e8f4ff'], -270, 150);
    hum(0, 300, 0.5, P2(who ? MOM_L : LANA_MOM, { arms: ['hold', 'hold'], eyes: 'happy', mouth: 'smile', focus: null, hold: (hx, hy) => cbBaby(hx - 30, hy - 20, 0.9, { blanket: who ? '#ffb6d3' : '#9fd0ff' }) })); ctx.restore();
    cbText(who ? '1996' : '2022', 0, 220, 48, { color: '#5a4a3a', stroke: 0 }); ctx.restore(); };
  frame(300, 820, -0.06, 1, inK(lt, 0, 0.3)); frame(790, 860, 0.06, 0, inK(lt, 0.4, 0.3));
  if (lt > tM) { ylabel('IGUALZINHO À SUA MÃE', 540, 520, 58, lt, tM, -0.04); fx(() => { ctx.save(); ctx.globalAlpha = clamp((lt - tM) / 0.3); cbText('=', 545, 860, 140, { color: '#ff4f9a', stroke: 10 }); ctx.restore(); }); }
  focusAt(540, 840, 500, 'pics');
});
// ---------------------------------------------------------------- a month later: the scandal (newspaper spin)
scene('escandalo', { fixed: true }, (p, lt) => {
  const tE = cue(p, 'escândalo'), u = clamp((lt - 0.1) / 0.6);
  s5Grad(['#e0303a', '#c8203a', '#a0182e']); cbRays(540, 900, 2400, 2400, 0, 0.12);
  ctx.save(); ctx.translate(540, 900); ctx.rotate((1 - u) * 6); ctx.scale(0.2 + u * 0.95, 0.2 + u * 0.95); cbShape(cbP.rr(-400, -520, 800, 1040, 10), '#f4f0e6', { bb: [-520, 520], shade: 6, lw: 7 });
  cbText('THE DAILY', 0, -420, 60, { color: CB.line, stroke: 0 }); cbLine([[-360, -380], [360, -380]], { w: 6 }); cbText('ESCÂNDALO!', 0, -260, 104, { color: '#e0303a', stroke: 0 });
  ctx.save(); ctx.beginPath(); ctx.rect(-360, -200, 400, 400); ctx.clip(); s5Grad(['#ff9fc8', '#ffd1e6'], -200, 200); hum(-160, 500, 0.62, L2({ arms: ['hold', 'down'], eyes: 'wide', mouth: 'o', focus: null })); ctx.restore(); ctx.strokeStyle = CB.line; ctx.lineWidth = 5; ctx.strokeRect(-360, -200, 400, 400);
  for (let i = 0; i < 10; i++) cbLine([[80, -180 + i * 40], [360, -180 + i * 40]], { w: 8, c: '#c9c4b8' }); for (let i = 0; i < 6; i++) cbLine([[-360, 260 + i * 40], [360, 260 + i * 40]], { w: 8, c: '#c9c4b8' }); ctx.restore();
  if (lt > tE) flashOver(lt, tE, 0.2, 0.6); focusAt(540, 900, 520, 'paper');
});
// ---------------------------------------------------------------- the NFT collection raises $1.5 million
scene('nft', { fixed: true }, (p, lt) => {
  const tN = cue(p, 'NFTs'), tM = cue(p, 'milhão');
  setCrypto(lt);
  for (let i = 0; i < 6; i++) { const k = inK(lt, tN + i * 0.1, 0.3); if (k > 0) { ctx.save(); ctx.translate([160, 920, 300, 780, 120, 960][i], [600, 640, 380, 360, 1050, 1080][i]); ctx.scale(k, k); nftCoin(0, 0, 1, lt, i); ctx.restore(); } }
  hum(540, G, 1.0, L2({ arms: lt > tM ? ['cheer', 'cheer'] : ['hold', 'wave'], eyes: 'happy', mouth: 'grin', jump: hopM(lt, tM, 40) }));
  if (lt > tM) fx(() => moneyTag(540, 420, 1.25, 1500000, inK(lt, tM, 0.3), { pre: 'US$ ', count: clamp((lt - tM) / 0.9) }));
  ylabel('NFTs', 540, 1230, 70, lt, tN, 0.03); focusAt(540, 900, 520, 'nft');
});
// ---------------------------------------------------------------- the project is abandoned: the chart crashes, coins crack
scene('abandonado', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tA = cue(p, 'abandonado');
  setCrypto(lt, clamp((lt - tA + 0.6) / 0.8));
  for (let i = 0; i < 4; i++) { const f = clamp((lt - tA - i * 0.1) / 1); ctx.save(); ctx.globalAlpha = 1 - f * 0.7; nftCoin([160, 920, 300, 780][i], [600, 640, 380, 360][i] + f * f * 900, 1, lt * (1 - f), i); ctx.restore(); }
  hum(540, G, 1.0, L2({ arms: ['hold', 'down'], eyes: 'open', mouth: 'flat', look: -0.4 }));
  if (lt > tA) { stamp('ABANDONADO', 540, 460, 80, lt, tA); }
});
// ---------------------------------------------------------------- the buyers accuse her of vanishing with the money
scene('compradores', { z1: 0.92, z2: 1.3, ty: 880 }, (p, lt) => {
  const tA = cue(p, 'acusam'), tD = cue(p, 'dinheiro');
  setAngryStreet(lt);
  for (let i = 0; i < 5; i++) hum([80, 300, 780, 1000, 540][i], G - (i === 4 ? 160 : 0), [0.9, 0.95, 0.95, 0.9, 0.78][i], P2(PEOPLE(i), { key: 'bb' + i, arms: ['hold', 'point'], eyes: 'open', mouth: 'shout', brows: -0.8, look: i < 2 ? 0.6 : -0.6, flip: i >= 2 && i < 4, focus: i === 4 ? 'crowd' : null, jump: -Math.abs(Math.sin(lt * 6 + i)) * 18 }));
  ['GOLPE?', 'CADÊ O $?', 'DEVOLVE!', 'SCAM?'].forEach((s, i) => { if (lt > tA + i * 0.15) placard([140, 380, 720, 960][i], 760, 0.9, s, lt, '#ffffff', i); });
  if (lt > tD) { ylabel('ACUSAÇÕES', 540, 520, 70, lt, tD, -0.04); }
});
// ---------------------------------------------------------------- she denies… and deletes her Twitter
scene('twitter', { z1: 1.0, z2: 1.4, ty: 880 }, (p, lt) => {
  const tN = cue(p, 'nega'), tT = cue(p, 'Twitter'), del = clamp((lt - tT) / 0.6);
  setNightBedroom(lt);
  hum(540, G, 1.0, L2({ arms: lt > tN && lt < tT ? ['wave', 'point'] : ['down', 'point'], eyes: 'open', mouth: lt > tN && lt < tT ? 'o' : 'flat', brows: 0.4, look: 0.4, hold: (hx, hy) => cbPhone(hx + 30, hy - 30, 0.85, {}) }));
  if (lt > tN && lt < tT) ylabel('NÃO É VERDADE!', 540, 520, 62, lt, tN, -0.05);
  fx(() => { const k = inK(lt, tT - 0.2, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 560); ctx.scale(k * (1 - del), k * (1 - del)); ctx.rotate(del * 3); cbShape(cbP.rr(-150, -150, 300, 300, 60), '#3aa0f0', { bb: [-150, 150], shade: 6, lw: 7 });
    cbShape(cbP.smooth([[-80, 20], [-20, -50], [60, -60], [90, -90], [80, -30], [30, 60], [-60, 70]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); ctx.restore(); if (del > 0.3) { ctx.save(); ctx.globalAlpha = 1 - del; cbText('X', 540, 600, 160, { color: '#e0303a', stroke: 10 }); ctx.restore(); } });
  if (lt > tT) ylabel('APAGOU', 540, 520, 70, lt, tT + 0.3, -0.05);
});
// ---------------------------------------------------------------- 26: «the adult industry should be banned»
scene('proibida', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tE = cue(p, 'espera'), tP = cue(p, 'proibida');
  setPress(lt);
  hum(540, G - 30, 1.0, L2({ cloth: { type: 'tunic', color: '#1f1f26', belt: false, trim: '#ff4f9a' }, pants: '#1f1f26', arms: lt > tP ? ['point', 'hold'] : ['hold', 'hold'], eyes: 'open', mouth: mod(lt * 5, 1) < 0.5 ? 'o' : 'flat', brows: -0.3 }));
  lectern(540, 1, lt > tP ? 'PROIBIR' : '');
  if (lt > tP) { stamp('PROIBIDA', 540, 420, 90, lt, tP); }
  for (let i = 0; i < 4; i++) hum([60, 230, 850, 1020][i], G + 260, 0.86, P2(PEOPLE(i), { key: 'rp' + i, arms: ['hold', 'hold'], eyes: 'wide', mouth: 'o', look: i < 2 ? 0.6 : -0.6, flip: i >= 2, focus: null, hold: (hx, hy) => cbCamera(hx, hy - 30, 0.5, { flash: mod(lt * 2 + i * 0.3, 1) < 0.15 ? 1 : 0 }) }));
});
// ---------------------------------------------------------------- «you, of all people»: a zoom on her, record scratch
scene('logovoce', { z1: 1.4, z2: 1.7, ty: 860 }, (p, lt) => {
  const tV = cue(p, 'você');
  setPress(lt); speedLines(lt, 0.35);
  hum(540, G - 30, 1.0, L2({ cloth: { type: 'tunic', color: '#1f1f26', belt: false, trim: '#ff4f9a' }, pants: '#1f1f26', arms: ['shrug', 'shrug'], eyes: 'open', mouth: 'flat', brows: 0.4, look: 0 }));
  if (lt > tV) fx(() => bigText('LOGO VOCÊ?!', 540, 420, 110, inK(lt, tV, 0.25), { rot: -0.06 }));
});
// ---------------------------------------------------------------- 28: celibacy (a heart with a padlock)
scene('celibato', { z1: 1.0, z2: 1.35, ty: 880 }, (p, lt) => {
  const tB = cue(p, 'buscada'), tC = cue(p, 'celibato');
  setNightBedroom(lt);
  hum(540, G, 1.0, L2({ arms: lt > tC ? ['cross', 'cross'] : ['hip', 'wave'], eyes: lt > tC ? 'closed' : 'happy', mouth: 'smile', look: 0.2 }));
  if (lt > tB) ylabel('A MAIS BUSCADA DO MUNDO…', 540, 1230, 52, lt, tB, 0.03);
  if (lt > tC) fx(() => { const k = inK(lt, tC, 0.3); ctx.save(); ctx.translate(540, 520); ctx.scale(k * 2.4, k * 2.4); cbHeart(0, 0, 1, '#ff4f9a'); ctx.restore(); ctx.save(); ctx.translate(540, 600); ctx.scale(k, k); cbShape(cbP.rr(-60, -20, 120, 100, 14), '#ffd23f', { bb: [-20, 80], shade: 6, lw: 6 }); ctx.lineWidth = 16; ctx.strokeStyle = '#c9a03a'; ctx.beginPath(); ctx.arc(0, -20, 42, Math.PI, 0); ctx.stroke(); ctx.restore(); ylabel('CELIBATO', 540, 520, 76, lt, tC + 0.1, -0.05); });
});
// ---------------------------------------------------------------- 29: a tearful video begging to take down 400+ videos
scene('implora', { z1: 1.0, z2: 1.4, ty: 880 }, (p, lt) => {
  const tI = cue(p, 'implorando'), tQ = cue(p, 'quatrocentos');
  setVlog(lt); ringLight(900, 760, 0.9, lt);
  hum(480, G, 1.0, L2({ arms: ['down', 'point'], eyes: 'teary', mouth: 'wavy', brows: 0.9, look: 0.3, hold: (hx, hy) => cbPhone(hx + 30, hy - 30, 0.85, { screen: () => { ctx.fillStyle = '#e0303a'; ctx.beginPath(); ctx.arc(0, -70, 12, 0, TAU); ctx.fill(); cbText('REC', 0, 10, 30, { color: '#e0303a', stroke: 0 }); } }) }));
  if (lt > tI) ylabel('POR FAVOR…', 540, 1230, 64, lt, tI, 0.03);
  if (lt > tQ) fx(() => { const v = Math.round(400 * EZ.o3(clamp((lt - tQ) / 0.8))); const k = inK(lt, tQ, 0.3); ctx.save(); ctx.translate(540, 460); ctx.scale(k, k); cbShape(cbP.rr(-280, -100, 560, 200, 30), '#ffffff', { bb: [-100, 100], shade: 6, lw: 7 }); cbText('+' + v + ' VÍDEOS', 0, 34, 84, { color: '#e0303a' }); ctx.restore(); });
});
// ---------------------------------------------------------------- …months later: creative director of an OnlyFans rival
scene('diretora', { z1: 0.95, z2: 1.3, ty: 880 }, (p, lt) => {
  const tD = cue(p, 'diretora'), tO = cue(p, 'OnlyFans');
  setModernOffice(lt);
  hum(540, G, 1.02, P2(LANA_BOSS, { arms: lt > tD ? ['hip', 'point'] : ['hip', 'hip'], eyes: 'happy', mouth: 'grin', look: 0.3 }));
  if (lt > tD) fx(() => { const k = inK(lt, tD, 0.3); ctx.save(); ctx.translate(540, 450); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-260, -90, 520, 180, 20), '#ffffff', { bb: [-90, 90], shade: 6, lw: 7 }); cbShape(cbP.rr(-260, -90, 520, 50, 20), '#1b1b20', { flat: true, shade: 0, lw: 7 }); cbText('DIRETORA CRIATIVA', 0, 42, 46, { color: CB.line, stroke: 0 }); ctx.restore(); });
  if (lt > tO) ylabel('RIVAL DO ONLYFANS', 540, 1230, 60, lt, tO, 0.03);
  for (let i = 0; i < 2; i++) hum([150, 930][i], G + 40, 0.9, P2(PEOPLE(i + 2), { key: 'of' + i, arms: ['cheer', 'hold'], eyes: 'happy', mouth: 'grin', look: i ? -0.6 : 0.6, flip: !!i, focus: null }));
});
// ---------------------------------------------------------------- 30: «the strangest thing of all» (glitch)
scene('estranha', { z1: 1.05, z2: 1.45, ty: 880 }, (p, lt) => {
  const tE = cue(p, 'estranha');
  setNightBedroom(lt, false); cbLaptop(800, 1150, 1.0, { screen: () => { ctx.fillStyle = '#3ae8ff'; ctx.fillRect(-140, -85, 280, 170); cbText('IA', 0, 22, 70, { color: '#04121c', stroke: 0 }); } }); cbGlow(800, 1080, 300, '#3ae8ff', 0.35);
  hum(440, G, 1.0, P2(LANA_BOSS, { arms: ['hold', 'point'], eyes: lt > tE ? 'wide' : 'open', mouth: lt > tE ? 'o' : 'smile', look: 0.6 }));
  if (lt > tE) { fx(() => { const R = RNG('gl' + Math.floor(lt * 15)); for (let i = 0; i < 8; i++) { const y = R.r(0, H), h = R.r(10, 60); ctx.drawImage(ctx.canvas, 0, y, W, h, R.r(-40, 40), y, W, h); } }); ylabel('A COISA MAIS ESTRANHA', 540, 520, 56, lt, tE, -0.04); }
});
// ---------------------------------------------------------------- a copy of her, made by artificial intelligence
scene('ia', { z1: 0.95, z2: 1.3, ty: 880, wide: true }, (p, lt) => {
  const tC = cue(p, 'cópia'), tA = cue(p, 'artificial'), build = clamp((lt - tC) / 1.6);
  setAILab(lt); holoBeam(760, lt, build);
  hum(300, G, 0.98, P2(LANA_BOSS, { arms: ['point', 'hold'], eyes: 'wide', mouth: 'o', look: 0.6, focus: 'boss' }));
  ctx.save(); ctx.beginPath(); ctx.rect(LW0, 1420 - build * 1200, LW1 - LW0, 3000); ctx.clip(); ctx.globalAlpha = 0.85; hum(760, G, 1.0, P2(LANA_AI, { arms: ['wave', 'hip'], eyes: 'happy', mouth: 'smile', look: -0.4 })); ctx.restore();
  if (build > 0 && build < 1) { ctx.save(); ctx.strokeStyle = '#bff8ff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(500, 1420 - build * 1200); ctx.lineTo(1020, 1420 - build * 1200); ctx.stroke(); ctx.restore(); }
  if (lt > tA) ylabel('INTELIGÊNCIA ARTIFICIAL', 540, 520, 54, lt, tA, -0.04);
});
// ---------------------------------------------------------------- a virtual Lana with her face and voice… at 19
scene('virtual', { z1: 0.95, z2: 1.35, ty: 880 }, (p, lt) => {
  const tV = cue(p, 'virtual'), tD = cue(p, 'dezenove');
  setAILab(lt); holoBeam(540, lt, 1);
  ctx.save(); ctx.globalAlpha = 0.88; hum(540, G, 1.02, P2(LANA_AI, { arms: ['hip', 'wave'], eyes: 'happy', mouth: mod(lt * 6, 1) < 0.5 ? 'o' : 'smile', look: 0 })); ctx.restore();
  if (lt > tV) fx(() => pinkName('LANA VIRTUAL', 540, 560, 0.85, inK(lt, tV, 0.3)));
  if (lt > tD) fx(() => { const k = inK(lt, tD, 0.3); ctx.save(); ctx.translate(840, 700); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 120, 120), '#3ae8ff', { bb: [-120, 120], shade: 6, lw: 7 }); cbText('19', 0, 40, 110, { color: '#04121c', stroke: 0 }); ctx.restore(); });
  for (let i = 0; i < 5; i++) { const u = mod(lt * 1.2 + i / 5, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.8; ctx.lineWidth = 6; ctx.strokeStyle = '#3ae8ff'; ctx.beginPath(); ctx.arc(700, 700, 40 + u * 120, -0.6, 0.6); ctx.stroke(); ctx.restore(); }   // her voice: sound waves
});
// ---------------------------------------------------------------- she chats with fans 24 hours a day
// ---------------------------------------------------------------- she chats with fans 24 hours a day: a giant chat screen
scene('conversa', { fixed: true }, (p, lt) => {
  const tF = cue(p, 'fãs'), tD = cue(p, 'dia');
  s5Grad(['#ff7ab0', '#c86ad8', '#7a5ae0']); for (let i = 0; i < 20; i++) cbSparkle(mod(i * 173, 1080), mod(i * 311, 1920), 10 + 4 * Math.sin(lt * 4 + i));
  ctx.save(); ctx.translate(540, 980); cbShape(cbP.rr(-380, -720, 760, 1440, 80), '#14141c', { bb: [-720, 720], shade: 6, lw: 8 }); cbShape(cbP.rr(-340, -660, 680, 1320, 50), '#f4f4f8', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(-340, -660, 680, 170, [50, 50, 0, 0]), '#ffffff', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.beginPath(); ctx.arc(-240, -575, 56, 0, TAU); ctx.clip(); s5Grad(['#bff8ff', '#3ae8ff'], -630, -520); hum(-240, -300, 0.36, P2(LANA_AI, { eyes: 'happy', mouth: 'smile', focus: null })); ctx.restore();
  cbText('Lana (IA)', -40, -585, 46, { color: CB.line, stroke: 0 }); cbText(mod(lt, 1) < 0.5 ? 'online' : 'digitando…', -60, -540, 30, { color: '#3fae5a', stroke: 0 }); ctx.restore();
  const msgs = [['oi lana!', 0], ['oi amor ♥', 1], ['tá aí?', 0], ['sempre :)', 1], ['boa noite', 0], ['3h da manhã e ela responde', 0]];
  msgs.forEach(([m, me], i) => { const t = tF - 0.6 + i * 0.32; if (lt < t) return; const k = inK(lt, t, 0.25), y = 560 + i * 150 - Math.max(0, (lt - tF - 1.2)) * 60; if (y < 540) return; ctx.save(); ctx.translate(me ? 760 : 330, y); ctx.scale(k, k); const w = cbTextW(m, 38) + 60; cbShape(cbP.rr(-w / 2, -44, w, 88, 36), me ? '#3ae8ff' : '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText(m, 0, 14, 38, { color: CB.line, stroke: 0 }); ctx.restore(); });
  if (lt > tD) fx(() => { const k = inK(lt, tD, 0.3); ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); cbClock(0, 0, 0.8, (lt * 6) % 12, (lt * 72) % 60, {}); ctx.restore(); ylabel('24 HORAS POR DIA', 540, 1230, 60, lt, tD, 0.03); });
  focusAt(540, 980, 600, 'chat');
});
// ---------------------------------------------------------------- almost a million people rush to talk to her
// ---------------------------------------------------------------- almost a million people rush to talk to her: a giant screen downtown
scene('milhao', { z1: 0.92, z2: 1.25, ty: 880 }, (p, lt) => {
  const tM = cue(p, 'milhão');
  setAngryStreet(lt);
  cbShape(cbP.rr(140, 260, 800, 760, 20), '#14141c', { flat: true, shade: 0, lw: 8 }); ctx.save(); ctx.beginPath(); ctx.rect(170, 290, 740, 700); ctx.clip(); setAILab(lt); hum(540, 1500, 1.15, P2(LANA_AI, { arms: ['cheer', 'wave'], eyes: 'happy', mouth: 'grin', focus: null })); ctx.restore();
  cbGlow(540, 640, 500, '#3ae8ff', 0.25); focusAt(540, 900, 520, 'screen');
  for (let i = 0; i < 12; i++) { const R = RNG('fan' + i), x = R.r(-200, 1280), run = clamp((lt - i * 0.1) / 1.6); hum(lerp(x < 540 ? -320 : 1400, x, run), G + 40 + (i % 3) * 70, 0.72, P2(PEOPLE(i), { key: 'fn' + i, arms: ['hold', 'up'], eyes: 'happy', mouth: 'grin', walk: run < 1 ? 1.4 : 0, flip: x > 540, focus: null, hold: (hx, hy) => cbPhone(hx, hy - 30, 0.4, {}) })); }
  fx(() => { const v = Math.round(1000000 * 0.97 * EZ.o3(clamp((lt - tM + 0.6) / 1.2))); const k = inK(lt, 0.1, 0.3); ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); cbShape(cbP.rr(-380, -90, 760, 180, 30), '#04121c', { flat: true, shade: 0, lw: 7 }); cbText(v.toLocaleString('pt-BR') + ' FÃS', 0, 30, 76, { color: '#3affd0', stroke: 0 }); ctx.restore(); });
});
// ---------------------------------------------------------------- the girl who grew up invisible (back to the family photo)
scene('menina', { z1: 0.95, z2: 1.35, ty: 880 }, (p, lt) => {
  const tI = cue(p, 'invisível'), tO = cue(p, 'oito'), tV = cue(p, 'inteira');
  if (lt < tO - 0.1) {   // the photo again: she fades in this time, brighter and brighter
    lRoom('#e8e0f4', '#a8907a', { pattern: 'stripes' });
    hum(540, G, 1.0, P2(LANA_KID, { arms: ['hold', 'down'], eyes: 'open', mouth: 'flat', look: 0.2 })); ctx.save(); ctx.globalAlpha = 0.35; cbSpot(540, -200, 0.8); ctx.restore();
    if (lt > tI) ylabel('INVISÍVEL', 540, 520, 70, lt, tI, -0.05);
  } else {   // 8 months that chase her: the shadows of cameras and flashes follow her down a street
    setNightBedroom(lt);
    hum(560, G, 1.0, L2({ arms: ['hold', 'hold'], eyes: 'open', mouth: 'flat', brows: 0.6, look: -0.6, walk: 0.9 }));
    for (let i = 0; i < 4; i++) { const x = 140 - i * 120 + Math.sin(lt * 2 + i) * 20; ctx.save(); ctx.globalAlpha = 0.85; cbCamera(x, 700 + i * 120, 0.8, { flash: mod(lt * 2 + i * 0.3, 1) < 0.15 ? 1 : 0 }); ctx.restore(); }
    ylabel('8 MESES', 540, 520, 76, lt, tO, -0.05); if (lt > tV) ylabel('A VIDA INTEIRA', 540, 1230, 60, lt, tV, 0.03);
  }
});
// ---------------------------------------------------------------- the end: Lana at 30 watches the AI Lana of 19 keep working
scene('fim', { fixed: true }, (p, lt) => {
  const tT = cue(p, 'trinta'), tL = cue(p, 'Lana'), tD = cue(p, 'dezenove');
  setAILab(lt); holoBeam(760, lt, 1);
  hum(300, G + 60, 1.12, P2(LANA_MOM, { arms: ['hold', 'down'], eyes: 'open', mouth: 'flat', brows: 0.4, look: 0.6 }));
  ctx.save(); ctx.globalAlpha = 0.88; hum(780, G + 60, 1.12, P2(LANA_AI, { arms: ['wave', 'hip'], eyes: 'happy', mouth: mod(lt * 5, 1) < 0.5 ? 'o' : 'grin', look: 0.3, focus: null })); ctx.restore();
  if (lt > tT) { fx(() => { ctx.save(); ctx.translate(300, 500); const k = inK(lt, tT, 0.3); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 90, 90), '#ffffff', { bb: [-90, 90], shade: 6, lw: 6 }); cbText('30', 0, 32, 84, { color: '#ff4f9a', stroke: 0 }); ctx.restore(); }); }
  if (lt > tD) { fx(() => { ctx.save(); ctx.translate(780, 500); const k = inK(lt, tD, 0.3); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 90, 90), '#3ae8ff', { bb: [-90, 90], shade: 6, lw: 6 }); cbText('19', 0, 32, 84, { color: '#04121c', stroke: 0 }); ctx.restore(); }); }
  if (lt > tL) fx(() => pinkName('LANA RHOADES', 540, 300, 0.85, inK(lt, tL, 0.3)));
});
