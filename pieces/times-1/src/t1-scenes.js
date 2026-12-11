// =====================================================================
//  SCENES «Times 1» — what the team's name means + the joke the rival fans repeat. One chapter (TIME #n) per team;
//  every action is cut into 1.2–2 s shots (src/timeline.js); everyone moves ON the word the voice says.
//  Helpers tk4/hop4/hopAt4/slide4/sunburst4/pow4 come from n4-scenes-a.js; cast and props from t1-props.js.
// =====================================================================
Object.assign(BADGE, { palm1: 1, palm2: 1, spfc1: 2, spfc2: 2, cor1: 3, cor2: 3, san1: 4, san2: 4, fla1: 5, fla2: 5, vas1: 6, vas2: 6, bot1: 7, bot2: 7, gre1: 8, gre2: 8, int1: 9, int2: 9, min1: 10, min2: 10, cfc1: 11, cfc2: 11, cea1: 12, cea2: 12, flu1: 13, flu2: 13 });
const cueX = (p, w, from = 0) => { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w) === nrm(w)); return x ? x.t0 - p.base : 0; };
const fanH = (t, i, x, s, o = {}) => hum(x, G + 30, s, P_(fan(t, i, o), o));
const stamp = (str, lt, t0, c, y = 1080, rot = -0.1) => { if (lt > t0 - 0.05) fx(() => cbStamp(str, 540, y, str.length > 10 ? 84 : 110, clamp((lt - t0 + 0.05) / 0.25), c, rot)); };
const medal = (x, y, s, c = '#c8ccd4', txt = '2º') => { cbLine([[x - 40 * s, y - 120 * s], [x, y], [x + 40 * s, y - 120 * s]], { w: 14 * s, c: '#1a1a1a' }); cbShape(cbP.ell(x, y + 30 * s, 50 * s, 50 * s), c, { bb: [y - 20 * s, y + 80 * s], shade: 8, lw: 5 }); cbText(txt, x, y + 48 * s, 50 * s, { color: '#4a4a52', stroke: 0 }); };

// ================================================================ 1 «Se o seu time é o Palmeiras… você torce pra uma árvore.»
// cuts on Palmeiras / você / árvore: the green fan celebrates in the stands; PALMEIRAS slams; he freezes; a giant palm
// tree SHOOTS up behind him and he ends up hugging it
scene('palm1', { z1: 0.95, ty: 930 }, (p, lt) => {
  const tP = cue(p, 'Palmeiras'), tV = cue(p, 'você'), tA = cue(p, 'árvore'), tree = lt > tA - 0.08, sh = p.setup;
  pl(0.2, () => (sh <= 2 ? sunburst4(540, 760, lt, ['#7fe0a0', '#3cc46a']) : t1Stadium(lt, TEAMC.pal)));
  pl(1, () => {
    if (sh > 2) s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    if (tree) { const k = EZ.back(clamp((lt - tA + 0.08) / 0.4)); ctx.save(); ctx.translate(540, 1330); ctx.scale(1, k); cbPalm(0, 0, 1.5, lt); ctx.restore(); if (lt - tA < 0.4) n3Puff(540, 1300, 1.6, clamp((lt - tA) / 0.4)); }
    const freeze = lt > tV - 0.05 && sh >= 3;
    fanH('pal', 0, tree ? 430 : 540, 1.0, { focus: 'pal0', eyes: tree ? 'happy' : (freeze ? 'wide' : 'happy'), mouth: tree ? 'grin' : (freeze ? 'o' : 'shout'), arms: tree ? [[2.1, 0.5], [2.1, 0.5]] : (freeze ? ['up', 'up'] : ['cheer', 'wave']), jump: sh <= 2 ? hop4(lt, 18, 9) : hopAt4(lt, tA, 50, 0.3), lean: tree ? 0.12 : 0 });
    if (sh === 1 && lt < 0.4) n3Puff(540, 1200, 1.2, clamp(lt / 0.4));
    pow4(540, 900, lt, tP, 1.1, '#e8ffe8');
  });
  if (sh === 2) teamSlam('PALMEIRAS', lt, tP, '#3cc46a');
  if (sh === 2 && lt > tP) fx(() => cbConfetti('p1', 40, -400));
  if (sh === 3 && lt > tV - 0.05) fx(() => bigText('VOCÊ...', 540, 1150, 150, EZ.back(clamp((lt - tV + 0.05) / 0.22)), { rot: 0.06, color: '#7fd6ff' }));
  stamp('ÁRVORE', lt, tA, '#7a4a2a');
  if (sh === 4) flashOver(lt, tA, 0.18, 0.6);
  sign('PALMEIRAS', '= PALMEIRAS (ÁRVORE)', lt, -1);
});
// ================================================================ 2 «E árvore… não sai do lugar. Igual o Mundial.»
// he tries to drag the palm tree away: it does not move an inch (sweat, rope); on «Mundial» the golden cup appears
// with a big NO sign over it
scene('palm2', { z1: 0.86, ty: 930, closeKey: 'pal0' }, (p, lt) => {
  const tN = cue(p, 'não'), tL = cue(p, 'lugar'), tM = cue(p, 'Mundial'), cup = lt > tM - 0.05;
  pl(0.2, () => t1Stadium(lt, TEAMC.pal, { jump: 0.4 }));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    cbPalm(780, 1330, 1.4, lt);
    const pull = Math.sin(lt * 14) * (lt > tN - 0.05 ? 1 : 0);
    cbLine([[760, 900], [420 + pull * 6, 1080]], { w: 10, c: '#c8a46a' });
    const g = fanH('pal', 0, 330 + pull * 6, 1.0, { focus: 'pal0', eyes: lt > tN - 0.05 ? 'squint' : 'open', mouth: lt > tL - 0.05 ? 'wavy' : 'shout', brows: -0.5, arms: [[1.3, 0.3], [1.3, 0.3]], lean: -0.25 });
    if (lt > tN - 0.05) s5Sweat(g, lt);
  });
  if (lt > tL - 0.05 && !cup) fx(() => bigText('NÃO SAI DO LUGAR', 540, 1080, 84, inK(lt, tL - 0.05, 0.25), { color: '#ffd23f', rot: -0.04 }));
  if (cup) fx(() => { const k = EZ.back(clamp((lt - tM + 0.05) / 0.3)); ctx.save(); ctx.translate(760, 1080); ctx.scale(k * 0.8, k * 0.8); cbNoSign(0, 0, 190, 1, () => t1Mundial(0, 110, 0.9, lt)); ctx.restore(); });
  stamp('MUNDIAL?', lt, tM, '#e0403a', 1050);
  sign('PALMEIRAS', '= ÁRVORE', lt, -1);
});
// ================================================================ 3 «São Paulo: Paulo quer dizer “pequeno”.»
// the São Paulo fan, proud on the pitch; on «pequeno» he SHRINKS to a tiny little man, POOF
scene('spfc1', { z1: 0.9, ty: 930, wide: true }, (p, lt) => {
  const tP = cueX(p, 'Paulo', 0.3), tQ = cue(p, 'pequeno'), small = lt > tQ - 0.05;
  pl(0.2, () => t1Stadium(lt, TEAMC.spf));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    const s = small ? lerp(1.0, 0.38, EZ.back(clamp((lt - tQ + 0.05) / 0.35))) : 1.0;
    fanH('spf', 0, 540, s, { focus: 'spf0', eyes: small ? 'wide' : 'happy', mouth: small ? 'o' : 'grin', arms: small ? ['up', 'up'] : ['hip', 'wave'], jump: small ? hop4(lt, 10, 12) : hopAt4(lt, tP, 30, 0.3) });
    if (small && lt - tQ < 0.4) n3Puff(540, 1250, 1.2, clamp((lt - tQ) / 0.4));
    if (small) n3Bubble(640, 1020, 'EI!', inK(lt, tQ + 0.2, 0.2), {});
  });
  if (lt > tP - 0.05 && !small) fx(() => bigText('PAULO = ?', 540, 1150, 130, inK(lt, tP - 0.05, 0.25), { color: '#ffffff', rot: -0.05 }));
  stamp('PEQUENO', lt, tQ, '#e0302a');
  sign('SÃO PAULO', '= PAULO (PEQUENO)', lt, -1);
});
// ================================================================ 4 «O São Pequeno… que se chama de Soberano.»
// the tiny fan on a huge throne with a crown and a cape, a speech bubble SOBERANO; the rival fans burst out laughing
scene('spfc2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tS = cue(p, 'Soberano'), tC = cue(p, 'chama'), laugh = lt > tS + 0.1;
  pl(0.2, () => { s4Wall('#7a1f2a', '#5a1420'); cbRays(540, 700, 1600, 1600, lt * 0.15, 0.08); s3Banner(160, 400, 0.8, lt, '#e0302a'); s3Banner(920, 400, 0.8, lt, '#1a1a1a'); });
  pl(1, () => {
    s3Floor(1300, '#c8a46a', '#a8844a', { tiles: true });
    s3Throne(540, 1320, 1.1);
    const g = fanH('spf', 0, 540, 0.42, { focus: 'spf0', eyes: 'happy', mouth: lt > tC - 0.05 ? tk4(lt, 0.5, 8) : 'grin', arms: ['hip', 'wave'], jump: -180, p: { hat: 'crown' } });
    if (lt > tC - 0.05) n3Bubble(g.head[0] + 170, g.head[1] - 120, 'SOBERANO!', inK(lt, tC - 0.05, 0.25), {});
    for (let i = 0; i < 2; i++) { const t = ['pal', 'cor'][i]; fanH(t, 1, [170, 910][i], 0.85, { eyes: laugh ? 'closed' : 'open', mouth: laugh ? 'grin' : 'flat', arms: laugh ? [[2.4, 0.8], 'hip'] : ['hip', 'hip'], flip: i === 1, jump: laugh ? hop4(lt, 14, 11 + i) : 0, lean: laugh ? Math.sin(lt * 10 + i) * 0.1 : 0 }); }
  });
  if (laugh) fx(() => { for (let i = 0; i < 2; i++) cbText('HAHA', [190, 890][i], 780 + Math.sin(lt * 9 + i) * 10, 70, { color: '#ffd23f', stroke: 8 }); });
  stamp('SOBERANO?', lt, tS, '#e0302a', 1000);
  sign('SÃO PAULO', '= SÃO PEQUENO', lt, -1);
});
// ================================================================ 5 «Corinthians: em inglês, era o riquinho que jogava de graça.»
// an English park, 1910: a rich gentleman with a cap and a moustache kicks a ball lazily, money stacks beside him; on
// «graça» a tag R$ 0 lands
scene('cor1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tI = cue(p, 'inglês'), tR = cue(p, 'riquinho'), tG = cue(p, 'graça'), rich = lt > tR - 0.05;
  pl(0.2, () => { s5Grad(['#9cc8e8', '#c8e2f2', '#f2f8ff']); s5Clouds(lt, 300, 4); for (const x of [120, 960]) svTree(x, 1150, 1.2, 't' + x, '#4f8a3a'); });
  pl(1, () => {
    s5Ground(1300, '#6ab84c', '#58a03c', {});
    if (lt > tI - 0.05) { const k = inK(lt, tI - 0.05, 0.3); ctx.save(); ctx.translate(860, 760); ctx.scale(k, k); cbShape(cbP.rr(-120, -80, 240, 160, 8), '#1f3a8a', { flat: true, shade: 0, lw: 6 }); cbLine([[-120, -80], [120, 80]], { w: 22, c: '#ffffff' }); cbLine([[120, -80], [-120, 80]], { w: 22, c: '#ffffff' }); cbLine([[-120, 0], [120, 0]], { w: 34, c: '#ffffff' }); cbLine([[0, -80], [0, 80]], { w: 34, c: '#ffffff' }); cbLine([[-120, 0], [120, 0]], { w: 18, c: '#c4302a' }); cbLine([[0, -80], [0, 80]], { w: 18, c: '#c4302a' }); ctx.restore(); }
    if (rich) cbMoneyStack(260, 1330, 0.9, 5, inK(lt, tR - 0.05, 0.3));
    const kick = mod(lt, 1.2) < 0.3;
    hum(560, G + 30, 1.0, P_(T1.rico, { focus: 'ric', eyes: 'closed', mouth: rich ? 'smirk' : 'smile', arms: ['hip', rich ? 'wave' : 'hip'], lean: -0.05, walk: kick ? 1 : 0 }));
    cbBall(700 + (kick ? 40 : 0), 1390 - (kick ? 60 : 0), 40, lt * 3);
    if (lt > tG - 0.05) n4SoldTag(760, 1000, 1.2, inK(lt, tG - 0.05, 0.25), 'R$ 0', 0.12);
  });
  stamp('DE GRAÇA', lt, tG, '#1a1a1a');
  sign('CORINTHIANS', '= RICO AMADOR', lt, -1);
});
// ================================================================ 6 «Hoje é o contrário: joga caro… e deve pra todo mundo.»
// today: the black-and-white fan; on «caro» the bills fly OUT of his pockets; on «deve» a queue of creditors with
// invoices points at him, the stamp DÍVIDA
scene('cor2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tC = cue(p, 'caro'), tD = cue(p, 'deve'), tT = cue(p, 'todo'), owe = lt > tD - 0.05;
  pl(0.2, () => t1Stadium(lt, TEAMC.cor));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    if (lt > tC - 0.05) for (let k = 0; k < 8; k++) { const q = mod((lt - tC) * 0.9 + k / 8, 1); cbBill(lerp(420, 120 + k * 110, q), lerp(1050, 420, q) + Math.sin(q * 6 + k) * 40, 0.7, q * 6 + k); }
    const g = fanH('cor', 0, owe ? 330 : 540, 1.0, { focus: 'cor0', eyes: owe ? 'wide' : 'happy', mouth: owe ? 'wavy' : 'grin', arms: owe ? ['up', 'up'] : ['cheer', 'hip'], jump: hopAt4(lt, tC, 40, 0.3) });
    if (owe) { s5Sweat(g, lt); for (let i = 0; i < 3; i++) { const x = slide4(lt, tD + i * 0.12, 1300, 640 + i * 150, 0.4); hum(x, G + 30, 0.78, P_({ ...T1.juiz, key: 'cr' + i, skin: SKINS[i], cloth: { type: 'tunic', color: ['#5b8fd8', '#8a5ab8', '#3f8f6a'][i], trim: '#ffffff', belt: false } }, { eyes: 'squint', mouth: 'shout', brows: -0.6, arms: ['point', 'hold'], flip: true, hold: (hx, hy) => cbShape(cbP.rr(hx - 30, hy - 70, 60, 80, 6), '#ffffff', { flat: true, shade: 0, lw: 4 }) })); } }
  });
  if (lt > tC - 0.05 && !owe) fx(() => bigText('CARO', 540, 1080, 130, inK(lt, tC - 0.05, 0.22), { color: '#ffd23f', rot: 0.05 }));
  stamp('DÍVIDA', lt, tT, '#e0403a', 1080);
  sign('CORINTHIANS', '= HOJE: O CONTRÁRIO', lt, -1);
});
// ================================================================ 7 «Santos: todos os santos.»
// a row of Santos fans in white; on «santos» a halo pops on every head, a choir «aaah»
scene('san1', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tT = cue(p, 'todos'), tS = cue(p, 'santos', 0.5), holy = lt > tS - 0.05;
  pl(0.2, () => { s5Grad(['#3a6ab8', '#8ab8f0', '#e8f2ff']); cbRays(540, 300, 1600, 1600, lt * 0.12, holy ? 0.16 : 0.06); svSea(1150); });
  pl(1, () => {
    s5Ground(1300, '#f2dca8', '#e0c890', {});
    for (let i = 0; i < 5; i++) { const x = 140 + i * 200, on = holy && lt > tS - 0.05 + i * 0.06; fanH('san', i, x, 0.72, { focus: i === 2 ? 'san2' : null, eyes: on ? 'closed' : 'happy', mouth: on ? 'o' : 'smile', arms: on ? [[2.0, 0.6], [2.0, 0.6]] : ['hip', 'wave'], jump: on ? hopAt4(lt, tS + i * 0.06, 30, 0.3) : hop4(lt, 6, 7 + i), p: on ? { hat: 'halo' } : {} }); }
    if (holy) n1Spark(540, 900, lt, 10, 380);
  });
  if (lt > tT - 0.05 && !holy) fx(() => bigText('TODOS...', 540, 1080, 130, inK(lt, tT - 0.05, 0.22), { color: '#ffffff', rot: -0.05 }));
  stamp('TODOS OS SANTOS', lt, tS, '#3a6ab8', 1080);
  sign('SANTOS', '= TODOS OS SANTOS', lt, -1);
});
// ================================================================ 8 «E mesmo com todos eles… só lembram de um: o Pelé.»
// the saints dim into the dark, one spotlight: a golden Pelé with the crown and the 10, flashes and fireworks
scene('san2', { z1: 0.86, ty: 930, closeKey: 'pel' }, (p, lt) => {
  const tU = cue(p, 'um'), tP = cue(p, 'Pelé'), king = lt > tP - 0.05, dim = lt > tU - 0.05;
  pl(0.2, () => { s5Grad(dim ? ['#101830', '#1e2a50', '#2e3a68'] : ['#3a6ab8', '#8ab8f0', '#e8f2ff']); if (dim) s5Stars(40, 0.6); });
  pl(1, () => {
    s5Ground(1300, dim ? '#3a3a50' : '#f2dca8', dim ? '#2a2a40' : '#e0c890', {});
    for (let i = 0; i < 4; i++) { const x = [130, 300, 780, 950][i]; ctx.save(); ctx.globalAlpha = dim ? 0.35 : 1; fanH('san', i, x, 0.66, { eyes: 'happy', mouth: 'smile', arms: ['hip', 'hip'], p: { hat: 'halo' } }); ctx.restore(); }
    if (dim) { ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.moveTo(470, -200); ctx.lineTo(610, -200); ctx.lineTo(760, 1400); ctx.lineTo(320, 1400); ctx.fill(); ctx.restore(); }
    if (dim) hum(540, G + 30, 1.0, P_(T1.pele, { focus: 'pel', eyes: king ? 'happy' : 'open', mouth: king ? 'grin' : 'smile', arms: king ? ['cheer', 'cheer'] : ['hip', 'wave'], jump: hopAt4(lt, tP, 60, 0.35) }));
    if (king) { for (let k = 0; k < 3; k++) cbFirework([220, 860, 540][k], [420, 380, 260][k], 160, clamp((lt - tP - k * 0.2) / 0.8), ['#ffd23f', '#ffffff', '#7fd6ff'][k], k); n1Spark(540, 900, lt, 10, 260); }
  });
  if (king) fx(() => bigText('O REI', 540, 1080, 150, inK(lt, tP - 0.05, 0.25), { color: '#ffd23f', rot: -0.05 }));
  if (dim && !king) fx(() => bigText('SÓ UM...', 540, 1080, 120, inK(lt, tU - 0.05, 0.22), { color: '#ffffff', rot: 0.04 }));
  sign('SANTOS', '= O PELÉ', lt, -1);
});
// ================================================================ 9 «Flamengo não é o pássaro: quer dizer holandês.»
// a pink flamingo poses; on «não» a big red X; on «holandês» a windmill and tulips spin in and the blond Dutchman in
// the red-and-black shirt jumps in with yellow clogs
scene('fla1', { z1: 0.88, ty: 930, wide: true }, (p, lt) => {
  const tN = cue(p, 'não'), tH = cue(p, 'holandês'), dutch = lt > tH - 0.05;
  pl(0.2, () => (dutch ? (s5Grad(['#7fc8f8', '#b8e2ff', '#e8f6ff']), s5Clouds(lt, 300, 3)) : sunburst4(540, 760, lt, ['#7fd6ff', '#4ab0e8'])));
  pl(1, () => {
    s5Ground(1300, dutch ? '#6ab84c' : '#7fc8e8', dutch ? '#58a03c' : '#5ab0d8', {});
    if (!dutch) { t1Flamingo(560, 1320, 1.6, lt); if (lt > tN - 0.05) fx(() => { const k = inK(lt, tN - 0.05, 0.2); ctx.save(); ctx.translate(560, 900); ctx.scale(k, k); cbLine([[-220, -220], [220, 220]], { w: 46, c: '#e0403a' }); cbLine([[220, -220], [-220, 220]], { w: 46, c: '#e0403a' }); ctx.restore(); }); }
    else {
      t1Windmill(430, 1260, 1.1 * inK(lt, tH - 0.05, 0.3), lt); t1Tulips(60, 1330, 5);
      hum(660, G + 30, 1.0, P_(T1.holandes, { focus: 'hol', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], jump: hop4(lt, 16, 9) }));
    }
  });
  if (!dutch && lt > tN - 0.05) fx(() => bigText('NÃO É O PÁSSARO', 540, 1120, 84, inK(lt, tN - 0.05, 0.22), { color: '#ffffff', rot: -0.04 }));
  stamp('HOLANDÊS', lt, tH, '#d0202a');
  sign('FLAMENGO', dutch ? '= HOLANDÊS' : '= FLAMINGO?', lt, -1);
});
// ================================================================ 10 «A maior torcida do Brasil… torce pra um gringo.»
// a sea of red and black, a Brazilian flag; on «gringo» the crowd lifts the Dutchman like a trophy
scene('fla2', { z1: 0.86, ty: 930, closeKey: 'hol' }, (p, lt) => {
  const tB = cue(p, 'Brasil'), tG = cue(p, 'gringo'), up = lt > tG - 0.05;
  pl(0.2, () => t1Stadium(lt, TEAMC.fla, { jump: 1.5 }));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    if (lt > tB - 0.05) { const k = inK(lt, tB - 0.05, 0.3); ctx.save(); ctx.translate(880, 1000); ctx.scale(k, k); cbFlagBR(0, 0, 1.2); ctx.restore(); }
    const lift = up ? EZ.back(clamp((lt - tG + 0.05) / 0.35)) * 200 : 0;
    hum(540, G + 30 - lift, 0.9, P_(T1.holandes, { focus: 'hol', eyes: up ? 'happy' : 'open', mouth: up ? 'grin' : 'smile', arms: up ? ['cheer', 'cheer'] : ['hip', 'wave'] }));
    for (let i = 0; i < 4; i++) fanH('fla', i, [180, 380, 700, 900][i], 0.82, { eyes: 'happy', mouth: 'shout', arms: up && (i === 1 || i === 2) ? ['up', 'up'] : ['cheer', 'wave'], jump: hop4(lt, 14, 9 + i), flip: i > 1 });
  });
  stamp('GRINGO', lt, tG, '#d0202a', 1080);
  sign('FLAMENGO', '= HOLANDÊS', lt, -1);
});
// ================================================================ 11 «Vasco quer dizer “o basco”.»
// the Vasco fan; on «basco» a red beret drops on his head, a Basque village behind, a bagpipe-ish «olé»
scene('vas1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tB = cue(p, 'basco'), on = lt > tB - 0.05;
  pl(0.2, () => (on ? t1Street(lt, ['#ffb87a', '#ffd8b0', '#fff2e0']) : t1Stadium(lt, TEAMC.vas)));
  pl(1, () => {
    s5Ground(1300, on ? '#d8c08a' : '#4cae4c', on ? '#b8a06a' : '#3c9a3c', {});
    const g = fanH('vas', 0, 540, 1.0, { focus: 'vas0', eyes: on ? 'wide' : 'happy', mouth: on ? 'o' : 'grin', arms: on ? ['up', 'hip'] : ['cheer', 'wave'], jump: hopAt4(lt, tB, 50, 0.3), p: { beard: HR.black } });
    if (on) { const q = EZ.o3(clamp((lt - tB + 0.05) / 0.3)); s5Beret({ head: [g.head[0], lerp(g.head[1] - 500, g.head[1], q)], r: g.r }, '#c4302a'); }
  });
  stamp('O BASCO', lt, tB, '#c4302a');
  sign('VASCO', on ? '= O BASCO' : '= ?', lt, -1);
});
// ================================================================ 12 «Mas o Brasil inteiro jura que quer dizer “vice”.»
// the rival fans point and laugh; on «vice» a silver medal 2º drops round his neck
scene('vas2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tJ = cue(p, 'jura'), tV = cue(p, 'vice'), on = lt > tV - 0.05;
  pl(0.2, () => t1Stadium(lt, ['#d0202a', '#1a1a1a', '#ffffff']));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    const g = fanH('vas', 0, 540, 0.95, { focus: 'vas0', eyes: on ? 'squint' : 'open', mouth: on ? 'flat' : 'smile', brows: on ? -0.6 : 0, arms: ['hip', 'hip'] });
    if (on) { const q = EZ.back(clamp((lt - tV + 0.05) / 0.3)); medal(g.head[0], lerp(-200, g.head[1] + 130, q), 1.1); }
    for (let i = 0; i < 2; i++) { const t = ['fla', 'bot'][i], laugh = lt > tJ - 0.05; fanH(t, 2, [180, 900][i], 0.85, { eyes: laugh ? 'closed' : 'open', mouth: laugh ? 'grin' : 'smile', arms: laugh ? ['point', [2.4, 0.8]] : ['hip', 'hip'], flip: i === 1, jump: laugh ? hop4(lt, 12, 10 + i) : 0 }); }
  });
  if (on) fx(() => bigText('VICE', 540, 1080, 170, inK(lt, tV - 0.05, 0.22), { color: '#c8ccd4', rot: -0.06 }));
  sign('VASCO', '= VICE?', lt, -1);
});
// ================================================================ 13 «Botafogo: bota fogo.»
// at sea: a galleon full of cannons fires a broadside on «fogo», flames and smoke
scene('bot1', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tF = cue(p, 'fogo'), fire = lt > tF - 0.05;
  pl(0.2, () => { s5Grad(['#ff9a5a', '#ffc88a', '#ffe8c8']); s5Sun(220, 420, 90, lt); svSea(1100); });
  pl(1, () => {
    t1Galleon(700, 1220, 1.4, lt, fire ? 1 : 0);
    if (fire) { flashOver(lt, tF, 0.15, 0.5, '255,220,150'); pow4(300, 1080, lt, tF, 1.2, '#ffd23f'); }
    fanH('bot', 0, 220, 0.8, { focus: null, eyes: fire ? 'wide' : 'happy', mouth: fire ? 'shout' : 'grin', arms: fire ? ['up', 'up'] : ['point', 'hip'], jump: hopAt4(lt, tF, 50, 0.3) });
  });
  stamp('BOTA FOGO', lt, tF, '#1a1a1a', 1080);
  sign('BOTAFOGO', '= BOTA FOGO', lt, -1);
});
// ================================================================ 14 «E em 2023… botou fogo na própria liderança.»
// the 2023 table: BOTAFOGO 1º glows; on «fogo» the top row catches fire; on «liderança» it slides DOWN the table and the
// fan cries a river
scene('bot2', { z1: 0.86, ty: 900, wide: true }, (p, lt) => {
  const t23 = cue(p, '2023'), tF = cue(p, 'fogo'), tL = cue(p, 'liderança'), burn = lt > tF - 0.05, fall = lt > tL - 0.05;
  pl(0.2, () => { s4Wall('#1f2a4a', '#14203a'); cbRays(540, 700, 1600, 1600, lt * 0.1, 0.05); });
  pl(1, () => {
    s3Floor(1300, '#3a4466', '#2a3456', {});
    const d = fall ? EZ.io(clamp((lt - tL + 0.05) / 0.9)) * 360 : 0;
    t1Table(560, 600, 0.8, [{ name: 'BOTAFOGO', c: '#ffd23f', fire: burn ? 1 : 0, dy: d, pos: fall && d > 300 ? 5 : 1 }, { name: 'PALMEIRAS', dy: -d / 4 }, { name: 'GRÊMIO', dy: -d / 4 }, { name: 'ATLÉTICO', dy: -d / 4 }, { name: 'FLAMENGO', dy: -d / 4 }], lt);
    const g = fanH('bot', 0, 200, 0.8, { focus: null, eyes: fall ? 'closed' : 'happy', mouth: fall ? 'wavy' : 'grin', arms: fall ? [[2.6, 1.2], [2.6, 1.2]] : ['cheer', 'wave'], jump: fall ? 0 : hop4(lt, 12, 9) });
    if (fall) for (let k = 0; k < 6; k++) { const q = mod(lt * 2 + k / 6, 1); cbShape(cbP.ell(g.head[0] + (k % 2 ? 40 : -40) + (k % 2 ? 1 : -1) * q * 90, g.head[1] + q * 140, 10, 14), '#7fd6ff', { flat: true, shade: 0, lw: 3 }); }
  });
  if (lt > t23 - 0.05 && !burn) fx(() => bigText('2023', 540, 1150, 160, inK(lt, t23 - 0.05, 0.22), { color: '#ffd23f', rot: -0.05 }));
  stamp('LIDERANÇA', lt, tL, '#e0403a', 1150);
  sign('BOTAFOGO', '= BOTOU FOGO', lt, -1);
});
// ================================================================ 15 «Grêmio: em latim, colo.»
// an old Latin book flies open GREMIUM = COLO; the blue fan reads it with a frown
scene('gre1', { z1: 0.88, ty: 930 }, (p, lt) => {
  const tL = cue(p, 'latim'), tC = cue(p, 'colo'), on = lt > tC - 0.05;
  pl(0.2, () => { s4Wall('#f2e2c0', '#e0caa0'); cbShape(cbP.rr(60, 320, 960, 40, 6), '#8a5a3a', { flat: true, shade: 0, lw: 5 }); for (let k = 0; k < 14; k++) cbShape(cbP.rr(80 + k * 66, 200, 50, 120, 4), ['#7a1f2a', '#1f3a8a', '#3f6f4a', '#a8743f'][k % 4], { flat: true, shade: 0, lw: 4 }); });
  pl(1, () => {
    s3Floor(1300, '#c8a46a', '#a8844a', { tiles: true });
    if (lt > tL - 0.05) fx(() => { const k = inK(lt, tL - 0.05, 0.3) * 0.75; ctx.save(); ctx.translate(540, 720); ctx.scale(k, k); cbShape(cbP.rr(-300, -150, 600, 300, 16), '#f6ecd8', { flat: true, shade: 0, lw: 8 }); cbLine([[0, -150], [0, 150]], { w: 6, c: '#a8844a' }); cbText('GREMIUM', -150, -20, 56, { color: '#7a1f2a', stroke: 0 }); cbText('LATIM', -150, 60, 40, { color: '#a8844a', stroke: 0 }); if (on) cbText('= COLO', 150, 20, 64, { color: '#2a8ad8', stroke: 0 }); ctx.restore(); });
    fanH('gre', 0, 540, 1.0, { focus: 'gre0', eyes: on ? 'wide' : 'squint', mouth: on ? 'o' : 'flat', brows: on ? 0.5 : -0.3, arms: on ? ['up', 'up'] : [[2.6, 1.3], 'hip'], jump: hopAt4(lt, tC, 40, 0.3) });
  });
  stamp('COLO', lt, tC, '#2a8ad8', 1060);
  sign('GRÊMIO', '= COLO (LATIM)', lt, -1);
});
// ================================================================ 16 «Gremista… torce pro colinho.»
// a big grandma in blue carries the gremista in her arms like a baby, a pacifier pops in his mouth, hearts
scene('gre2', { z1: 0.86, ty: 930, closeKey: 'mae' }, (p, lt) => {
  const tC = cue(p, 'colinho'), on = lt > tC - 0.05;
  pl(0.2, () => t1Stadium(lt, TEAMC.gre));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    const rock = Math.sin(lt * 4) * 0.06;
    const g = hum(540, G + 30, 1.15, P_(T1.mae, { focus: 'mae', eyes: 'happy', mouth: 'smile', arms: ['hold', 'hold'], lean: rock }));
    const bx = 540 + Math.sin(lt * 4) * 20, by = g.head[1] + 330;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(-1.2 + rock); const b = hum(0, 0, 0.5, P_(fan('gre', 0), { focus: null, eyes: on ? 'closed' : 'happy', mouth: on ? 'o' : 'grin', arms: ['up', 'wave'] })); ctx.restore();
    if (on) { t1Pacifier(bx - 120, by - 40, 1.2); s5Hearts(540, g.head[1] - 60, lt - tC, 6); }
  });
  stamp('COLINHO', lt, tC, '#2a8ad8', 1080);
  sign('GRÊMIO', '= COLINHO', lt, -1);
});
// ================================================================ 17 «Internacional: o time de todas as nações.»
// a spinning globe; fans of every skin and hair in the red shirt pop up around it, waving
scene('int1', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tT = cue(p, 'time'), tN = cue(p, 'nações'), on = lt > tN - 0.05;
  pl(0.2, () => { s5Grad(['#ff8a7a', '#ffc0a8', '#fff0e0']); cbRays(540, 700, 1600, 1600, lt * 0.15, 0.08); });
  pl(1, () => {
    s5Ground(1300, '#e8c48a', '#c8a46a', {});
    cbGlobe(540, 720, 230, lt * 0.8, 0.3, {});
    for (let i = 0; i < 5; i++) { const t0 = tT + i * 0.18, x = [120, 330, 540, 750, 960][i]; if (lt > t0 - 0.05) fanH('int', i, x, 0.62, { focus: i === 2 ? 'int2' : null, eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], jump: hopAt4(lt, t0, 40, 0.3) + hop4(lt, 6, 7 + i), flip: i > 2 }); }
    if (on) cbConfetti('i1', 30, -300);
  });
  stamp('TODAS AS NAÇÕES', lt, tN, '#d0202a', 1080);
  sign('INTERNACIONAL', '= TODAS AS NAÇÕES', lt, -1);
});
// ================================================================ 18 «Em 2016 conheceu uma nação nova… a Série B.»
// 2016: the red fan walks with a suitcase under a rain cloud; on «Série» the big red road sign SÉRIE B lands
scene('int2', { z1: 0.86, ty: 930 }, (p, lt) => {
  const t16 = cue(p, '2016'), tN = cue(p, 'nova'), tS = cue(p, 'Série'), on = lt > tS - 0.05;
  pl(0.2, () => { s5Grad(['#5a6070', '#8a90a0', '#b8c0c8']); s5Clouds(lt, 260, 4, 0.6); });
  pl(1, () => {
    s5Ground(1300, '#8a9a7a', '#6a7a5a', {});
    t1SerieB(720, 900, 0.9, inK(lt, tS - 0.05, 0.3), lt);
    const x = lerp(160, 380, clamp(lt / 2.6));
    const g = fanH('int', 0, x, 0.95, { focus: 'int0', eyes: on ? 'wide' : 'open', mouth: on ? 'shout' : 'flat', arms: on ? ['up', 'up'] : ['hold', 'down'], walk: on ? 0 : 1.4, hold: on ? undefined : (hx, hy) => cbShape(cbP.rr(hx - 50, hy, 100, 80, 10), '#7a4a2a', { flat: true, shade: 0, lw: 5 }) });
    cbRainCloud(g.head[0], g.head[1] - 220, 0.9, 1, lt);
  });
  if (lt > t16 - 0.05 && lt < tN) fx(() => bigText('2016', 540, 1080, 160, inK(lt, t16 - 0.05, 0.22), { color: '#ffffff', rot: -0.05 }));
  if (lt > tN - 0.05 && !on) fx(() => bigText('UMA NAÇÃO NOVA', 540, 1080, 90, inK(lt, tN - 0.05, 0.22), { color: '#ffd23f', rot: 0.04 }));
  sign('INTERNACIONAL', on ? '= SÉRIE B' : '= TODAS AS NAÇÕES', lt, -1);
});
// ================================================================ 19 «Atlético é o Galo. Cruzeiro é a Raposa.»
// left: the black-and-white fan with a big rooster crowing; on «Raposa» the blue fan and the fox appear on the right
scene('min1', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tG = cue(p, 'Galo'), tC = cue(p, 'Cruzeiro'), tR = cue(p, 'Raposa'), fox = lt > tR - 0.05;
  pl(0.2, () => { s5Grad(['#7fc8f8', '#b8e2ff', '#fff2d0']); n3Hills(1150, lt); });
  pl(1, () => {
    s5Ground(1300, '#8ac86a', '#6aa84a', {});
    if (lt > tG - 0.05) n2Rooster(300, 1320, 1.3 * inK(lt, tG - 0.05, 0.3), lt, tG);
    fanH('cam', 0, 160, 0.78, { focus: 'cam0', eyes: 'happy', mouth: 'grin', arms: ['cheer', 'hip'], jump: hopAt4(lt, tG, 40, 0.3) });
    if (lt > tC - 0.05) fanH('cru', 0, 920, 0.78, { focus: 'cru0', eyes: 'happy', mouth: 'grin', arms: ['hip', 'cheer'], flip: true, jump: hopAt4(lt, tC, 40, 0.3) });
    if (fox) t1Fox(740, 1320, 1.2 * EZ.back(clamp((lt - tR + 0.05) / 0.3)), lt, { flip: true });
  });
  if (lt > tG - 0.05) fx(() => bigText('GALO', 280, 1050, 110, inK(lt, tG - 0.05, 0.22), { color: '#ffffff', rot: -0.06 }));
  if (fox) fx(() => bigText('RAPOSA', 780, 1050, 100, inK(lt, tR - 0.05, 0.22), { color: '#7fb0ff', rot: 0.06 }));
  sign('ATLÉTICO × CRUZEIRO', '= GALO × RAPOSA', lt, -1);
});
// ================================================================ 20 «Em Minas, o clássico é a raposa… contra o almoço.»
// the fox ties a napkin, knife and fork up, at a table with an empty plate; on «almoço» the rooster sweats and runs
scene('min2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tR = cue(p, 'raposa'), tA = cue(p, 'almoço'), run = lt > tA - 0.05;
  pl(0.2, () => { s4Wall('#ffe2c8', '#f6c8a8'); cbShape(cbP.rr(700, 300, 300, 380, 12), '#bfe3ff', { bb: [300, 680], shade: 4, lw: 8 }); });
  pl(1, () => {
    s3Floor(1300, '#e8c8a0', '#c8a47a', { tiles: true });
    t1Fox(330, 1320, 1.2, lt, { bib: lt > tR - 0.05, fork: lt > tR - 0.05, eyes: run ? 'happy' : 'open' });
    cbShape(cbP.rr(140, 1200, 420, 30, 8), '#a8643a', { flat: true, shade: 0, lw: 5 }); cbPlate(350, 1190, 1.0, 'rice');
    const rx = run ? lerp(780, 1350, EZ.i2(clamp((lt - tA) / 0.8))) : 780;
    n2Rooster(rx, 1320, 1.2, lt, run ? tA : 99);
    if (run) { s5Sweat({ head: [rx, 1000], r: 60 }, lt); n3Bubble(rx - 60, 900, 'SOCORRO!', inK(lt, tA + 0.1, 0.2), {}); }
  });
  stamp('ALMOÇO', lt, tA, '#ff8a2a', 1080);
  sign('ATLÉTICO × CRUZEIRO', '= RAPOSA × ALMOÇO', lt, -1);
});
// ================================================================ 21 «Coritiba: em tupi, muito pinheiro.»
// the green-and-white fan; araucárias shoot up one after another on «muito pinheiro»
scene('cfc1', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tT = cue(p, 'tupi'), tM = cue(p, 'muito'), tP = cue(p, 'pinheiro');
  pl(0.2, () => { s5Grad(['#7fb8d8', '#b8d8e8', '#eef6f8']); s5Clouds(lt, 300, 3); });
  pl(1, () => {
    s5Ground(1300, '#7ab85a', '#5a9a3a', {});
    for (let i = 0; i < 6; i++) { const t0 = tM + i * 0.12, k = lt > t0 - 0.05 ? EZ.back(clamp((lt - t0 + 0.05) / 0.3)) : 0; if (k > 0) { ctx.save(); ctx.translate([100, 980, 260, 820, 420, 680][i], 1280 - (i % 2) * 30); ctx.scale(1, k); t1Araucaria(0, 0, 0.9 + (i % 3) * 0.15); ctx.restore(); } }
    fanH('cfc', 0, 540, 1.0, { focus: 'cfc0', eyes: lt > tM ? 'wide' : 'happy', mouth: lt > tM ? 'o' : 'grin', arms: lt > tM ? ['up', 'up'] : ['hip', 'wave'], jump: hopAt4(lt, tP, 40, 0.3) });
  });
  if (lt > tT - 0.05 && lt < tP - 0.05) fx(() => bigText('TUPI', 540, 1080, 140, inK(lt, tT - 0.05, 0.22), { color: '#ffd23f', rot: -0.05 }));
  stamp('MUITO PINHEIRO', lt, tP, '#0a7a3a', 1080);
  sign('CORITIBA', '= MUITO PINHEIRO', lt, -1);
});
// ================================================================ 22 «E coxa-branca era xingamento… a torcida adorou.»
// a rival shouts COXA-BRANCA!; the fan is offended… then on «adorou» the whole stand unrolls a banner COXA-BRANCA ♥
scene('cfc2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tX = cue(p, 'xingamento'), tA = cue(p, 'adorou'), love = lt > tA - 0.05;
  pl(0.2, () => t1Stadium(lt, TEAMC.cfc, { jump: love ? 1.5 : 0.3 }));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    const g = fanH('cfc', 0, love ? 540 : 360, 0.95, { focus: 'cfc0', eyes: love ? 'happy' : 'squint', mouth: love ? 'grin' : 'flat', brows: love ? 0 : -0.6, arms: love ? ['cheer', 'cheer'] : ['hip', 'hip'], jump: love ? hop4(lt, 16, 9) : 0 });
    if (!love) { const r = hum(820, G + 30, 0.9, P_(fan('pal', 3), { eyes: 'squint', mouth: 'shout', arms: ['point', 'hip'], flip: true })); n3Bubble(r.head[0] - 160, r.head[1] - 170, 'COXA-BRANCA!', inK(lt, 0.1, 0.25), {}); }
    if (love) s5Hearts(540, g.head[1] - 80, lt - tA, 6);
  });
  if (lt > tX - 0.05 && !love) stamp('XINGAMENTO', lt, tX, '#e0403a', 1150);
  if (love) fx(() => { const k = EZ.back(clamp((lt - tA + 0.05) / 0.35)); ctx.save(); ctx.translate(540, 700); ctx.scale(1, k); cbShape(cbP.rr(-460, -80, 920, 160, 10), '#0a7a3a', { flat: true, shade: 0, lw: 7 }); cbText('COXA-BRANCA ♥', 0, 30, 84, { color: '#ffffff', stroke: 0 }); ctx.restore(); });
  sign('CORITIBA', '= COXA-BRANCA', lt, -1);
});
// ================================================================ 23 «Ceará: o canto do papagaio.»
// a big green parrot sings on a branch, notes fly; the black-and-white fan sings along
scene('cea1', { z1: 0.86, ty: 930 }, (p, lt) => {
  const tC = cue(p, 'canto'), tP = cue(p, 'papagaio'), sing = lt > tC - 0.05;
  pl(0.2, () => { s5Grad(['#ffcf6a', '#ffe8a8', '#fff6e0']); s5Sun(860, 320, 90, lt); svSea(1150); cbPalm(120, 1200, 1.0, lt); });
  pl(1, () => {
    s5Ground(1300, '#f2dca8', '#e0c890', {});
    cbLine([[520, 880], [1000, 840]], { w: 22, c: '#7a4a2a' });
    t1Parrot(660, 880, 1.5 * (lt > tP - 0.05 ? 1 : 0.0001 + inK(lt, tC - 0.3, 0.3)), lt, sing ? 1 : 0);
    fanH('cea', 0, 300, 1.0, { focus: 'cea0', eyes: sing ? 'closed' : 'happy', mouth: sing ? tk4(lt, 0.6, 8) : 'grin', arms: sing ? [[2.0, 0.6], 'wave'] : ['hip', 'wave'], jump: hop4(lt, 6, 6) });
  });
  stamp('CANTO DO PAPAGAIO', lt, tP, '#3cc43c', 1060);
  sign('CEARÁ', '= CANTO DO PAPAGAIO', lt, -1);
});
// ================================================================ 24 «E o apelido do time… é Vovô.»
// an old man in the Ceará shirt with glasses and a cane does a bicycle kick… and his back cracks
scene('cea2', { z1: 0.88, ty: 930, closeKey: 'vov' }, (p, lt) => {
  const tA = cue(p, 'apelido'), tV = cue(p, 'Vovô'), on = lt > tV - 0.05;
  pl(0.2, () => t1Stadium(lt, TEAMC.cea));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    const g = hum(500, G + 30, 1.0, P_(T1.vovo, { focus: 'vov', eyes: on ? 'happy' : 'squint', mouth: on ? 'grin' : 'flat', arms: on ? ['cheer', 'down'] : ['hip', 'down'], jump: hopAt4(lt, tV, 60, 0.35), lean: on ? 0 : 0.1, hold: (hx, hy) => cbCane(hx - 50, hy + 330, 1.0) }));
    cbBall(720, 1390, 40, lt * 2);
    if (on) { s5Hearts(500, g.head[1] - 100, lt - tV, 4, '#ffd23f'); n1Spark(500, g.head[1], lt, 8, 200); }
  });
  if (lt > tA - 0.05 && !on) fx(() => bigText('APELIDO...', 540, 1080, 120, inK(lt, tA - 0.05, 0.22), { color: '#ffffff', rot: 0.04 }));
  stamp('VOVÔ', lt, tV, '#1a1a1a', 1080);
  sign('CEARÁ', '= VOVÔ', lt, -1);
});
// ================================================================ 25 «E o Fluminense? Fluminense quer dizer “o do Rio”…»
// the tricolor fan under the Rio mountains; on «Rio» he spreads his arms like he owns the city
scene('flu1', { z1: 0.86, ty: 930 }, (p, lt) => {
  const tF = cue(p, 'Fluminense'), tR = cue(p, 'Rio'), on = lt > tR - 0.05;
  pl(0.2, () => { s5Grad(['#ff9a7a', '#ffc8a8', '#fff0e0']); cbRioMountains({}); svSea(1180); });
  pl(1, () => {
    s5Ground(1300, '#f2dca8', '#e0c890', {});
    fanH('flu', 0, 540, 1.0, { focus: 'flu0', eyes: on ? 'closed' : 'happy', mouth: on ? 'smirk' : 'grin', arms: on ? [[1.9, 0.5], [1.9, 0.5]] : ['hip', 'wave'], jump: hopAt4(lt, tR, 40, 0.3) });
    if (lt < 1.0) pow4(540, 900, lt, tF, 1.0, '#e8fff0');
  });
  if (lt < cue(p, 'quer')) teamSlam('FLUMINENSE?', lt, tF, '#3cc46a');
  stamp('O DO RIO', lt, tR, '#0a7a4a', 1080);
  sign('FLUMINENSE', '= O DO RIO', lt, -1);
});
// ================================================================ 26 «…como se fosse o único.»
// he stands proud alone… the Flamengo, Vasco and Botafogo fans slide in beside him with crossed arms
scene('flu2', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tU = cue(p, 'único'), tC = cue(p, 'como');
  pl(0.2, () => { s5Grad(['#ff9a7a', '#ffc8a8', '#fff0e0']); cbRioMountains({}); svSea(1180); });
  pl(1, () => {
    s5Ground(1300, '#f2dca8', '#e0c890', {});
    fanH('flu', 0, 540, 0.9, { focus: 'flu0', eyes: lt > tU ? 'wide' : 'closed', mouth: lt > tU ? 'o' : 'smirk', arms: lt > tU ? ['up', 'up'] : [[1.9, 0.5], [1.9, 0.5]] });
    for (let i = 0; i < 3; i++) { const t = ['fla', 'vas', 'bot'][i], x = slide4(lt, tC + 0.2 + i * 0.12, i === 1 ? -300 : 1400, [800, 260, 980][i], 0.35); fanH(t, 1, x, 0.8, { eyes: 'squint', mouth: 'flat', brows: -0.6, arms: ['hold', 'hold'], flip: x > 540 }); }
  });
  stamp('O ÚNICO?', lt, tU, '#8a1f3a', 1080);
  sign('FLUMINENSE', '= O ÚNICO?', lt, -1);
});
// ================================================================ 27 «Então tem gente torcendo pra árvore, pra holandês, pra papagaio…»
// a mixed stand; on each word the thing pops in: the palm tree, the Dutchman with the windmill, the parrot
scene('fim1', { z1: 0.86, ty: 930, wide: true }, (p, lt) => {
  const tA = cue(p, 'árvore'), tH = cue(p, 'holandês'), tP = cue(p, 'papagaio');
  pl(0.2, () => t1Stadium(lt, ['#1f8a4a', '#d0202a', '#1a1a1a', '#2a8ad8', '#ffffff'], { jump: 1.4 }));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    if (lt > tA - 0.05) { const k = EZ.back(clamp((lt - tA + 0.05) / 0.3)); ctx.save(); ctx.translate(200, 1330); ctx.scale(k, k); cbPalm(0, 0, 1.0, lt); ctx.restore(); fanH('pal', 0, 200, 0.7, { eyes: 'happy', mouth: 'grin', arms: [[2.1, 0.5], [2.1, 0.5]] }); }
    if (lt > tH - 0.05) hum(slide4(lt, tH, 1400, 540, 0.3), G + 30, 0.72, P_(T1.holandes, { eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], jump: hop4(lt, 12, 9) }));
    if (lt > tP - 0.05) { t1Parrot(880, 1330, 1.1 * EZ.back(clamp((lt - tP + 0.05) / 0.3)), lt, 1); }
  });
  for (const [w, t, x, c] of [['ÁRVORE', tA, 220, '#3cc46a'], ['HOLANDÊS', tH, 540, '#ff6a5a'], ['PAPAGAIO', tP, 860, '#ffd23f']]) if (lt > t - 0.05) fx(() => bigText(w, x, 560 + (x === 540 ? 80 : 0), 70, inK(lt, t - 0.05, 0.2), { color: c, rot: x === 540 ? 0.04 : -0.05 }));
});
// ================================================================ 28 «…e pra um pequeno que se acha soberano.»
// the tiny São Paulo fan with the crown again, on a box, a spotlight; everybody laughs
scene('fim2', { z1: 0.86, ty: 930, closeKey: 'spf0' }, (p, lt) => {
  const tQ = cue(p, 'pequeno'), tS = cue(p, 'soberano');
  pl(0.2, () => t1Stadium(lt, TEAMC.spf, { jump: 0.5 }));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    cbShape(cbP.rr(440, 1240, 200, 120, 10), '#a8743f', { bb: [1240, 1360], shade: 6, lw: 6 });
    const s = lt > tQ - 0.05 ? lerp(0.9, 0.4, EZ.back(clamp((lt - tQ + 0.05) / 0.3))) : 0.9;
    fanH('spf', 0, 540, s, { focus: 'spf0', eyes: 'happy', mouth: lt > tS - 0.05 ? 'grin' : 'smirk', arms: ['hip', 'cheer'], jump: -120, p: { hat: 'crown' } });
    if (lt > tS - 0.05) n1Spark(540, 1000, lt, 8, 160);
  });
  stamp('SOBERANO', lt, tS, '#e0302a', 1080);
});
// ================================================================ 29 «Comenta o seu time…»
// fans of every team jump in a line, a big comment bubble pops: COMENTA O SEU TIME!
scene('pergunta', { fixed: true }, (p, lt) => {
  pl(0.2, () => t1Stadium(lt, ['#1f8a4a', '#d0202a', '#1a1a1a', '#2a8ad8', '#ffffff', '#1f4ab8'], { jump: 1.5 }));
  pl(1, () => {
    s5Ground(1300, '#4cae4c', '#3c9a3c', {});
    const T = ['pal', 'spf', 'cor', 'fla', 'vas', 'gre', 'int', 'cru'];
    T.forEach((t, i) => fanH(t, i, 90 + i * 128, 0.55, { eyes: 'happy', mouth: 'grin', arms: ['cheer', 'wave'], jump: hop4(lt, 16, 8 + i * 0.7), flip: i % 2 === 1 }));
    n2Comment(540, 620, 1.3 * EZ.back(clamp(lt / 0.35)), lt);
    const ks = Object.keys(LOGO); ks.forEach((k, j) => fx(() => t1LogoImg(k, 90 + j * (900 / Math.max(1, ks.length - 1)), 880 + Math.sin(lt * 6 + j) * 10, 110 * EZ.back(clamp((lt - 0.2 - j * 0.06) / 0.25)))));
  });
  fx(() => bigText('COMENTA', 540, 1060, 150, EZ.back(clamp((lt - 0.1) / 0.3)), { color: '#ffd23f', rot: -0.05 }));
  fx(() => bigText('O SEU TIME!', 540, 1220, 120, EZ.back(clamp((lt - 0.3) / 0.3)), { color: '#ffffff', rot: 0.04 }));
});

// ================================================================ the REAL crests: when the voice says the team's name, its crest
// pops big in the middle (0.7 s), then shrinks under the chapter sign and stays there for the whole chapter
const CH_TEAMS = { 1: ['pal'], 2: ['spf'], 3: ['cor'], 4: ['san'], 5: ['fla'], 6: ['vas'], 7: ['bot'], 8: ['gre'], 9: ['int'], 10: ['cam', 'cru'], 11: ['cfc'], 12: ['cea'], 13: ['flu'] };
const NAMEW = { pal: 'Palmeiras', spf: 'São', cor: 'Corinthians', san: 'Santos', fla: 'Flamengo', vas: 'Vasco', bot: 'Botafogo', gre: 'Grêmio', int: 'Internacional', cam: 'Atlético', cru: 'Cruzeiro', cfc: 'Coritiba', cea: 'Ceará', flu: 'Fluminense' };
let LOGO_T = null;
function logoTimes() { LOGO_T = {}; for (const [n, ks] of Object.entries(CH_TEAMS)) {
  const ch0 = Math.min(...BEAT_SRC.filter((b) => BADGE[b[1]] === +n).map((b) => b[0]));
  for (const k of ks) { const w = WORDS.find((x) => x.t0 >= ch0 - 0.06 && _n(x.w) === _n(NAMEW[k])); LOGO_T[k] = w ? w.t0 : ch0; }
} }
function t1LogoImg(k, x, y, size, a = 1) {
  const im = LOGO[k]; if (!im || size <= 1) return; const s = size / Math.max(im.width, im.height), w = im.width * s, h = im.height * s;
  ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = size * 0.08; ctx.shadowOffsetY = size * 0.03;
  ctx.drawImage(im, x - w / 2, y - h / 2, w, h); ctx.restore();
}
function drawLogos() {
  if (!LOGO_T) logoTimes();
  const sc = SHOT_LIST[shotIdx(TT)][1], n = BADGE[sc]; if (!n) return;
  const ks = CH_TEAMS[n].filter((k) => LOGO[k]);
  ks.forEach((k, j) => {
    const u = TT - LOGO_T[k]; if (u < -0.05) return;
    const sx = CH_TEAMS[n].length === 2 ? [450, 630][CH_TEAMS[n].indexOf(k)] : 540, sy = 640, ss = 180;
    if (u < 0.7) { const pop = EZ.back(clamp((u + 0.05) / 0.25)); t1LogoImg(k, 540, 880, 430 * pop); if (u < 0.12) { ctx.save(); ctx.globalAlpha = 0.5 * (1 - u / 0.12); cbGlow(540, 880, 420, '#ffffff', 0.9); ctx.restore(); } }
    else { const m = EZ.io(clamp((u - 0.7) / 0.3)); t1LogoImg(k, lerp(540, sx, m), lerp(880, sy, m), lerp(430, ss, m) * (1 + 0.03 * Math.sin(TT * 5))); }
  });
}
