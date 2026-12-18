// =====================================================================
//  SCENES part 2: the ancestors' signal → Singh 1993 → the ratio → the blind men 2010 → the 45° curve → balance →
//  prehistory → shape not size → ancestors decided → culture & Brazil → the old program → the excuse (and the ear pull).
// =====================================================================
function bmCampfire(lt, x = 540, y = G + 30) { s5Fire(x, y - 20, lt, 1.2); cbGlow(x, y - 120, 520, '#ff9a3a', 0.4); for (let i = 0; i < 5; i++) cbLine([[x - 90 + i * 45, y], [x - 60 + i * 30, y - 30]], { w: 14, c: '#5a3a22' }); }
function bmBoard(x, y, w, h, fn) { cbShape(cbP.rr(x - w / 2 - 20, y - h / 2 - 20, w + 40, h + 40, 16), '#8a5a3a', { flat: true, shade: 0, lw: 7 }); cbShape(cbP.rr(x - w / 2, y - h / 2, w, h, 8), '#2f5a44', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, y - h / 2, w, h); ctx.clip(); fn(); ctx.restore(); }
// ---------------------------------------------------------------- «Ou seja, pros nossos ancestrais, um quadril e um bumbum marcados eram um sinal. | Diziam, sem nenhuma palavra: | essa mulher tem saúde… e tem reserva.»
scene('bmSinal', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // night camp: the tribe round the fire, a glowing silhouette rises above the flames
    setSavanna(lt, { night: true }); bmCampfire(lt);
    hum(200, G + 40, 0.92, BM(CAVE(0), { arms: [[1.2 + sw(lt, 5, 0.1), -0.6], [0.8, -1.2]], lean: 0.1, mouth: 'smile', eyes: 'open', look: 0.5, focus: null }));
    hum(880, G + 40, 0.95, BM(CAVE_F, { arms: ['hip', [1.0 + sw(lt, 4, 0.1), -0.8]], lean: sw(lt, 3, 0.04), mouth: 'smile', eyes: 'happy', flip: true, look: -0.4, focus: null }));
    const k = EZ.o3(clamp((ls - bmT(p, 'sinal') + 0.6) / 0.6)); if (k > 0) bmSil(540, 900 - k * 40, 0.9, 0.7, { glow: k, c: '#ffe9a0' });
    bmL('NOSSOS ANCESTRAIS', inK(ls, bmT(p, 'ancestrais'), 0.3), { bg: '#ffffff' }); bmL('UM SINAL', inK(ls, bmT(p, 'sinal'), 0.3), { y: 640, size: 66, bg: '#ffd23f' });
    focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // the caveman sees her and freezes, mouth open, hearts
    setSavanna(lt, { night: true }); bmCampfire(lt, 880);
    hum(330, G + 40, 1.0, BM(CAVE_M, { arms: [[0.4, -0.5], [1.6, -0.3]], lean: -0.1, mouth: 'o', eyes: 'wide', look: 0.6, jump: hopM(ls, 0.2, 40, 0.3) }));
    hum(720, G + 40, 1.0, BM(CAVE_F, { arms: ['hip', [2.2, 0.6 + sw(lt, 8, 0.3)]], lean: sw(lt, 3, 0.05), mouth: 'smile', eyes: 'happy', flip: true, focus: null }));
    cbHearts(330, 700, lt, 4); bmL('SEM PALAVRAS', pin(p, 0.3), { bg: '#ffffff' });
  } else {   // two checks pop: TEM SAÚDE ✓ TEM RESERVA ✓
    setSavanna(lt, { night: true }); bmCampfire(lt, 200);
    hum(620, G + 40, 1.05, BM(CAVE_F, { arms: ['hip', 'hip'], lean: sw(lt, 3, 0.05), mouth: 'smile', eyes: 'happy' })); bmSil(620, 950, 0.75, 0.7, { glow: 0.5, c: 'rgba(255,233,160,0.6)' });
    bmL('TEM SAÚDE', inK(ls, bmT(p, 'saúde') - 0.1, 0.3), { x: 360, y: 520, bg: '#ffffff' }); bmMark(640, 520, 0.6, inK(ls, bmT(p, 'saúde'), 0.3), true);
    bmL('TEM RESERVA', inK(ls, bmT(p, 'reserva') - 0.1, 0.3), { x: 360, y: 660, bg: '#ffffff' }); bmMark(660, 660, 0.6, inK(ls, bmT(p, 'reserva'), 0.3), true);
  }
});
// ---------------------------------------------------------------- «Em 1993, | o psicólogo Devendra Singh, da Universidade do Texas, fez um teste. | Mostrou pra vários homens desenhos de mulheres com formas diferentes | e perguntou qual era a mais atraente.»
scene('bmSingh', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the calendar flips to 1993
    setStudio(lt, '#eef2f8'); bmYear(540, 900, 1.4, ls < 0.5 ? 2026 - Math.floor(ls * 60) : 1993, EZ.back(clamp(ls / 0.35))); if (ls > 0.5) flashPop(ls, 0.5); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // the professor walks to the chalkboard and taps it; name card, university label
    setClass(); const u = EZ.o3(clamp(ls / 0.9));
    bmBoard(540, 760, 760, 420, () => { cbText('ATRAÇÃO = ?', 540, 790, 80, { color: '#f4f4ee', stroke: 0 }); });
    hum(lerp(980, 760, u), G + 40, 1.02, BM(SINGH, { walk: u < 1 ? 0.8 : 0, arms: u < 1 ? ['swing', 'swing'] : [[1.4 + sw(lt, 8, 0.15), 0.2], 'hip'], lean: sw(lt, 3, 0.04), mouth: 'smile', eyes: 'open', flip: true, look: -0.4 }));
    fx(() => nameCard('DEVENDRA SINGH', 540, 1180, 0.75, inK(ls, bmT(p, 'Devendra'), 0.3)));
    bmL('UNIVERSIDADE DO TEXAS', inK(ls, bmT(p, 'Universidade'), 0.3), { bg: '#ffffff', size: 54 });
  } else if (P === 2) {   // four silhouettes on the board; men in the audience raise their hands
    setClass(); const n = Math.min(4, 1 + Math.floor(ls / 0.5));
    bmBoard(540, 720, 860, 500, () => { for (let i = 0; i < n; i++) bmSil(270 + i * 180, 900, 0.55, [1.0, 0.85, 0.7, 0.55][i], { c: '#f4f4ee', lw: 6 }); });
    for (let i = 0; i < 4; i++) hum(180 + i * 240, G + 160, 0.78, BM(HOMEM(i), { arms: [[0.3, -0.2], i % 2 ? [2.6 + sw(lt, 6, 0.15, i), 0.2] : 'down'], lean: sw(lt, 4, 0.05, i), mouth: 'o', eyes: 'open', look: 0, focus: i === 1 ? 'hom' : null }));
    bmL('FORMAS DIFERENTES', inK(ls, bmT(p, 'formas'), 0.3), { bg: '#ffffff', y: 400 });
  } else {   // question marks bounce over the men's heads
    setClass(); bmBoard(540, 720, 860, 500, () => { for (let i = 0; i < 4; i++) bmSil(270 + i * 180, 900, 0.55, [1.0, 0.85, 0.7, 0.55][i], { c: '#f4f4ee', lw: 6 }); });
    for (let i = 0; i < 4; i++) { hum(180 + i * 240, G + 160, 0.78, BM(HOMEM(i), { arms: [[1.6, -2.4], 'down'], lean: sw(lt, 4, 0.06, i), mouth: 'o', eyes: 'narrow', focus: i === 1 ? 'hom' : null }));
      fx(() => { const k = inK(ls, 0.1 + i * 0.12, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(180 + i * 240, 1000 + Math.sin(lt * 6 + i) * 14); ctx.scale(k, k); cbText('?', 0, 0, 110, { color: '#ffd23f', stroke: 12 }); ctx.restore(); }); }
    bmL('QUAL É A MAIS ATRAENTE?', pin(p, 0.3), { bg: '#ffd23f', size: 52, y: 400 });
  }
});
// ---------------------------------------------------------------- «E ganhou a mesma proporção, de novo e de novo: | uma cintura uns 30% mais fina que o quadril. | O teste foi repetido em vários países e culturas… | mas o mais surpreendente veio depois.»
scene('bmProporcao', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the 0.7 silhouette lights up, a stamp hits three times
    setDark('#141830', '#22284a'); cbSpot(540, -200, 0.8);
    for (let i = 0; i < 3; i++) bmSil(220 + i * 320, 1100, 0.8, [0.95, 0.7, 0.55][i], { c: i === 1 ? '#ffffff' : 'rgba(255,255,255,0.35)', glow: i === 1 ? 0.6 + 0.4 * Math.sin(lt * 6) : 0 });
    for (const w of ['ganhou', 'novo', 'novo']) {}
    const hits = [bmT(p, 'ganhou'), bmT(p, 'de') + 0.2, bmT(p, 'de') + 0.9]; hits.forEach((h, i) => { if (ls > h) bmMark(540 + (i - 1) * 140, 520, 0.7, inK(ls, h, 0.25), true); });
    bmL('A MESMA PROPORÇÃO', inK(ls, bmT(p, 'proporção'), 0.3), { y: 400, bg: '#ffd23f' }); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // arrows squeeze the waist: -30 %
    setDark('#141830', '#22284a'); cbSpot(540, -200, 0.8);
    const k = EZ.io(clamp(ls / 1.2)); bmSil(540, 1180, 1.2, lerp(1.0, 0.7, k), { c: '#ffffff', glow: 0.5, arrows: clamp(ls * 3) });
    epBig('-30%', 540, 450, 130, inK(ls, bmT(p, '30'), 0.3), '#e0403a', 'CINTURA MAIS FINA QUE O QUADRIL'); focusAt(540, 960, 1, 'FIX');
  } else if (P === 2) {   // the globe spins, pins pop on many countries
    setSpace(lt); cbGlobe(540, 960, 360, lt * 40, 15);
    for (let i = 0; i < 9; i++) { const R = RNG('pin' + i), k = inK(ls, 0.15 + i * 0.2, 0.25); if (k <= 0) continue; const a = R.r(0, TAU), r = R.r(60, 300); ctx.save(); ctx.translate(540 + Math.cos(a) * r, 960 + Math.sin(a) * r * 0.8); ctx.scale(k, k); cbShape(cbP.ell(0, -30, 26, 26), '#e0403a', { bb: [-56, -4], shade: 5, lw: 5 }); cbLine([[0, -4], [0, 20]], { w: 6 }); ctx.restore(); }
    bmL('VÁRIOS PAÍSES E CULTURAS', inK(ls, bmT(p, 'países'), 0.3), { bg: '#ffffff', size: 52 }); focusAt(540, 960, 1, 'FIX');
  } else {   // drum-roll: a giant "!" drops, the light flickers
    setDark('#2a1030', '#401a4a'); cbSpot(540, -200, 0.6 + 0.4 * (mod(lt * 6, 1) < 0.5 ? 1 : 0));
    hum(540, G + 40, 1.05, BM(RAFA, { arms: [[1.9, -2.6], [1.9, -2.6]], lean: sw(lt, 10, 0.04), mouth: 'o', eyes: 'wide', jump: hopM(ls, 0.6, 40, 0.3) }));
    fx(() => cbExcl(540, 600, 2.0, ls, 0.5)); bmL('O MAIS SURPREENDENTE…', pin(p, 0.3), { bg: '#e0403a', fg: '#ffffff', y: 400 });
  }
});
// ---------------------------------------------------------------- «Em 2010, | cientistas fizeram o mesmo teste com homens cegos de nascença, | que nunca tinham visto um corpo na vida. | Tocando manequins com as mãos… eles escolheram a mesma forma. | Não aprenderam na TV, nem no Instagram. | Já veio de fábrica.»
scene('bmCegos', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {
    setStudio(lt, '#eef2f8'); bmYear(540, 900, 1.4, ls < 0.45 ? 1993 + Math.floor(ls * 38) : 2010, EZ.back(clamp(ls / 0.3))); if (ls > 0.45) flashPop(ls, 0.45); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // the lab: two scientists, the blind man with a white cane walks in
    setClinic(lt); const u = EZ.o3(clamp(ls / 1.6));
    hum(220, G + 40, 0.95, BM(CIENT(0), { arms: ['hold', [1.0, -0.6]], lean: sw(lt, 3, 0.04), mouth: 'smile', eyes: 'open', look: 0.5, hold: (hx, hy) => cbClipboard(hx, hy - 20, 0.6, 1) }));
    const g = hum(lerp(980, 640, u), G + 40, 1.02, BM(CEGO, { walk: u < 1 ? 0.7 : 0, arms: ['down', [0.6, -0.3]], lean: 0.04, mouth: 'smile', eyes: 'closed', flip: true, look: 0, hold: (hx, hy) => { cbLine([[hx, hy], [hx - 90, G + 40]], { w: 10, c: '#f4f4f2' }); cbLine([[hx - 70, G - 10], [hx - 90, G + 40]], { w: 10, c: '#e0403a' }); } })); bmShades(g);
    bmL('CEGOS DE NASCENÇA', inK(ls, bmT(p, 'cegos'), 0.3), { bg: '#ffffff' });
  } else if (P === 2) {   // darkness: only him lit, an eye crossed out
    setDark('#0c0c14', '#16161e'); cbSpot(540, -200, 0.8);
    const g = hum(540, G + 40, 1.08, BM(CEGO, { arms: [[1.2 + sw(lt, 3, 0.2), -0.4], [1.2 + sw(lt, 3, 0.2, 2), -0.4]], lean: sw(lt, 2, 0.05), mouth: 'neutral', eyes: 'closed', look: 0 })); bmShades(g);
    cbNoSign(540, 560, 110, inK(ls, bmT(p, 'visto'), 0.3), () => { cbShape(cbP.ell(0, 0, 80, 46), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(0, 0, 30, 30), '#3a6ab8', { flat: true, shade: 0, lw: 4 }); });
  } else if (P === 3) {   // he touches three mannequins and picks the middle one
    setClinic(lt); const pick = bmT(p, 'escolheram');
    for (let i = 0; i < 3; i++) { const sel = i === 1 && ls > pick; if (sel) cbGlow(250 + i * 290, G - 400, 260, '#ffd23f', 0.5); bmMannequin(250 + i * 290, G + 40, 0.95, [0.98, 0.7, 0.55][i]); }
    const hx = lerp(250, 540, EZ.io(clamp(ls / pick))), g = hum(hx + 120, G + 40, 0.95, BM(CEGO, { arms: [[1.5, -0.2], 'down'], lean: 0.08, mouth: ls > pick ? 'smile' : 'neutral', eyes: 'closed', flip: true, focus: 'cego' })); bmShades(g);
    if (ls > pick) bmMark(540, 520, 0.8, inK(ls, pick, 0.3), true); bmL('A MESMA FORMA', inK(ls, pick + 0.2, 0.3), { y: 400, bg: '#ffd23f' });
  } else if (P === 4) {   // a TV and a phone get crossed out
    setStudio(lt, '#f4eef4'); const bob = Math.sin(lt * 4) * 10;
    bmTV(320, 900 + bob, 1.0); cbPhone(780, 900 - bob, 1.6, { screen: () => { cbShape(cbP.rr(-60, -110, 120, 220, 16), '#e0407a', { flat: true, shade: 0, lw: 0 }); cbText('INSTA', 0, 10, 30, { color: '#ffffff', stroke: 0 }); } });
    bmStrike(320, 900, 420, clamp((ls - bmT(p, 'TV')) / 0.3)); bmStrike(780, 900, 320, clamp((ls - bmT(p, 'Instagram')) / 0.3)); focusAt(540, 960, 1, 'FIX');
  } else {   // a factory stamp: DE FÁBRICA on a box with a ribbon, he stands next to it proud
    setStudio(lt, '#fff3e0'); cbBox(740, G + 40, 1.4, 0);
    const g = hum(360, G + 40, 1.0, BM(CEGO, { arms: [[2.4 + sw(lt, 6, 0.1), 0.4], 'hip'], lean: sw(lt, 3, 0.04), mouth: 'grin', eyes: 'closed' })); bmShades(g);
    stamp('DE FÁBRICA', 700, 800, 70, ls, 0.15, '#e0403a');
  }
});
// ---------------------------------------------------------------- «Em 2015, | outro estudo da mesma universidade achou algo ainda mais preciso: | uma curva exata, onde as costas encontram o bumbum, de uns 45 graus. | E por que justo esse ângulo?»
scene('bmCurva', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {
    setStudio(lt, '#eef2f8'); bmYear(540, 900, 1.4, ls < 0.4 ? 2010 + Math.floor(ls * 12) : 2015, EZ.back(clamp(ls / 0.3))); if (ls > 0.4) flashPop(ls, 0.4); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // researchers with a magnifier and clipboard over a profile outline on a screen
    setClinic(lt);
    cbShape(cbP.rr(330, 520, 420, 560, 20), '#1b2a3a', { flat: true, shade: 0, lw: 8 }); ctx.save(); ctx.beginPath(); ctx.rect(330, 520, 420, 560); ctx.clip(); bmProfile(540, 840, 0.5, 0, { c: '#7ad8ff' }); ctx.restore();
    hum(200, G + 40, 0.95, BM(CIENT(1), { arms: [[1.4 + sw(lt, 5, 0.15), -0.3], 'hip'], lean: 0.08, mouth: 'o', eyes: 'open', look: 0.6, focus: 'cient' }));
    hum(880, G + 40, 0.95, BM(CIENT(2), { arms: ['hold', [0.5, -0.4]], lean: sw(lt, 3, 0.04), mouth: 'smile', eyes: 'open', flip: true, look: -0.5, focus: null, hold: (hx, hy) => cbClipboard(hx, hy - 20, 0.6, 1) }));
    bmL('A MESMA UNIVERSIDADE', inK(ls, bmT(p, 'mesma'), 0.3), { bg: '#ffffff', size: 54 }); bmL('MAIS PRECISO', inK(ls, bmT(p, 'preciso'), 0.3), { y: 640, size: 52 });
  } else if (P === 2) {   // the profile line big, the protractor sweeping to 45°
    setDark('#141830', '#22284a'); cbSpot(540, -200, 0.6);
    bmProfile(600, 1000, 1.25, clamp((ls - bmT(p, '45') + 0.6) / 0.8)); bmL('A CURVA EXATA', inK(ls, bmT(p, 'curva'), 0.3), { y: 400, bg: '#ffd23f' }); focusAt(540, 960, 1, 'FIX');
  } else {   // he scratches his head, a big question mark
    setStudio(lt, '#f4eef4');
    hum(540, G + 40, 1.08, BM(RAFA, { arms: [[2.6, -2.0 + sw(lt, 10, 0.25)], 'hip'], lean: sw(lt, 3, 0.06), mouth: 'o', eyes: 'narrow', look: 0.3 }));
    fx(() => { const k = inK(ls, 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(800, 640 + Math.sin(lt * 5) * 14); ctx.rotate(0.15); ctx.scale(k, k); cbText('?', 0, 0, 240, { color: '#ffd23f', stroke: 16 }); ctx.restore(); });
    bmL('POR QUE 45°?', pin(p, 0.3), { bg: '#ffffff', y: 400 });
  }
});
// ---------------------------------------------------------------- «Porque essa curva na lombar ajuda a mulher a se equilibrar | quando carrega o peso de uma gravidez… | sem machucar a coluna.»
scene('bmEquilibrio', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0 || P === 1) {   // a pregnant woman on a balance line: she wobbles, then the curve lights up and she steadies
    lRoom('#e8f4ec', '#8ac8a0', { pattern: 'panel', boards: false });
    cbLine([[100, G + 40], [980, G + 40]], { w: 14, c: '#e0a040' });
    const steady = P === 1 ? 1 : clamp((ls - 1.6) / 0.6), wob = Math.sin(lt * 6) * 0.22 * (1 - steady);
    hum(540, G + 40, 1.05, BM(MULHER, { arms: [[1.5 - wob * 2, 0.2], [1.5 + wob * 2, 0.2]], lean: wob, mouth: steady > 0.5 ? 'smile' : 'o', eyes: steady > 0.5 ? 'happy' : 'wide' })); bmBelly(540, G + 40, 1.05, MULHER.cloth.color);
    if (steady > 0) { ctx.save(); ctx.globalAlpha = steady; cbLine([[490, G - 700], [470, G - 560], [500, G - 430], [460, G - 330]], { w: 12, c: '#3fd25a', curve: true }); ctx.restore(); }
    bmL(P === 0 ? 'SE EQUILIBRAR' : 'O PESO DA GRAVIDEZ', pin(p, 0.3), { bg: '#ffffff' });
  } else {   // the spine icon turns green: COLUNA PROTEGIDA
    setStudio(lt, '#e8f4ec');
    for (let i = 0; i < 8; i++) { const k = clamp((ls - i * 0.08) / 0.3); cbShape(cbP.rr(480 + Math.sin(i * 0.7) * 30, 600 + i * 80, 120, 60, 20), k > 0.5 ? '#3fd25a' : '#e8e0d8', { bb: [600 + i * 80, 660 + i * 80], shade: 6, lw: 6 }); }
    bmMark(780, 700, 1.0, inK(ls, 0.7, 0.3), true); bmL('COLUNA PROTEGIDA', pin(p, 0.3), { bg: '#3fd25a', fg: '#ffffff', y: 420 }); focusAt(540, 960, 1, 'FIX');
  }
});
// ---------------------------------------------------------------- «Na pré-história, uma mulher com essa curva conseguia continuar andando, | buscando comida | e acompanhando o grupo por meses.»
scene('bmPre', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a pregnant cavewoman walks across the savanna
    setSavanna(lt); const u = clamp(ls / 4);
    hum(lerp(200, 760, u), G + 40, 1.02, BM(CAVE_F, { walk: 0.7, arms: ['swing', [0.9, -1.9]], lean: -0.04, mouth: 'smile', eyes: 'open', look: 0.4 })); bmBelly(lerp(200, 760, u), G + 40, 1.02, CAVE_F.cloth.color);
    bmL('PRÉ-HISTÓRIA', pin(p, 0.3), { bg: '#ffd23f' });
  } else if (P === 1) {   // she reaches up and picks a fruit from a tree
    setSavanna(lt); s5AppleTree(700, G + 40, 1.3, lt);
    const reach = EZ.io(clamp(ls / 0.6));
    hum(520, G + 40, 1.02, BM(CAVE_F, { arms: ['down', [lerp(1.0, 2.8, reach), 0.2]], lean: -0.06 * reach, mouth: 'smile', eyes: 'happy', look: 0.4, hold: reach > 0.9 ? (hx, hy) => s5Apple(hx, hy - 20, 1.2) : null })); bmBelly(520, G + 40, 1.02, CAVE_F.cloth.color);
    bmL('BUSCANDO COMIDA', pin(p, 0.3), { bg: '#ffffff' });
  } else {   // the group walks together; the months flip on a stone calendar
    setSavanna(lt); const u = clamp(ls / 1.8);
    for (let i = 0; i < 4; i++) { const x = 120 + i * 230 + u * 100; hum(x, G + 40, 0.85, BM(i === 2 ? CAVE_F : CAVE(i), { walk: 0.8, arms: ['swing', 'swing'], lean: 0.04, mouth: 'smile', eyes: 'open', key: 'g' + i, focus: i === 2 ? 'cavef' : null })); if (i === 2) bmBelly(x, G + 40, 0.85, CAVE_F.cloth.color); }
    const m = 1 + Math.floor(ls * 4); bmL(m + (m > 1 ? ' MESES' : ' MÊS'), pin(p, 0.25), { bg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- «Então a atração não é pelo tamanho, como muita gente pensa. | O cérebro procura a forma, a curva e a proporção.»
scene('bmForma', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a measuring tape with TAMANHO gets crossed; Rafa wags his finger
    setStudio(lt, '#f4f0e8');
    hum(540, G + 40, 1.05, BM(RAFA, { arms: [[2.3, 0.4 + Math.sin(lt * 12) * 0.3], 'hip'], lean: sw(lt, 3, 0.04), mouth: 'smirk', eyes: 'narrow', look: 0.2 }));
    cbShape(cbP.rr(160, 560, 760, 90, 20), '#ffd23f', { bb: [560, 650], shade: 6, lw: 6 }); for (let i = 0; i < 18; i++) cbLine([[190 + i * 40, 560], [190 + i * 40, 560 + (i % 2 ? 30 : 50)]], { w: 4 });
    bmL('TAMANHO', inK(ls, bmT(p, 'tamanho') - 0.1, 0.3), { y: 420, bg: '#ffffff' }); bmStrike(540, 420, 420, clamp((ls - bmT(p, 'tamanho') - 0.2) / 0.3));
  } else {   // the brain with three ticks: FORMA ✓ CURVA ✓ PROPORÇÃO ✓
    setDark('#2a1a3a', '#3a2450'); bmBrain(540, 1050, 1.3, lt, 0.6 + 0.4 * Math.sin(lt * 4));
    [['FORMA', 'forma'], ['CURVA', 'curva'], ['PROPORÇÃO', 'proporção']].forEach(([s2, w], i) => { bmL(s2, inK(ls, bmT(p, w), 0.3), { x: 420, y: 420 + i * 120, size: 56, bg: '#ffffff' }); bmMark(760, 420 + i * 120, 0.45, inK(ls, bmT(p, w) + 0.1, 0.25), true); });
    focusAt(540, 960, 1, 'FIX');
  }
});
// ---------------------------------------------------------------- «E não é cada homem que decide isso. | Quem decidiu foram milhões de anos de ancestrais que escolheram assim.»
scene('bmAncestrais', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a voting booth: his ballot is rejected, a stamp NÃO É VOCÊ
    setStudio(lt, '#eef2f8');
    hum(540, G + 40, 1.05, BM(RAFA, { arms: [[1.3, -0.3], 'down'], lean: 0.06, mouth: 'o', eyes: 'wide', look: 0.2, hold: (hx, hy) => { cbShape(cbP.rr(hx - 40, hy - 70, 80, 100, 6), '#ffffff', { flat: true, shade: 0, lw: 5 }); } }));
    stamp('NÃO É VOCÊ', 540, 500, 70, ls, 0.5, '#e0403a');
  } else {   // a line of ancestors from the cave to today walks past behind him; they all nod
    setSavanna(lt); const u = clamp(ls / 4);
    const L = [CAVE(0), CAVE(2), { ...HOMEM(1), cloth: { type: 'robe', color: '#8a6a4a', belt: true } }, { ...HOMEM(2), cloth: { type: 'tunic', color: '#6a4a8a', belt: true } }, RAFA];
    L.forEach((c, i) => hum(80 + i * 230 + u * 60, G + 40, 0.82 + i * 0.04, BM(c, { walk: 0.6, arms: ['swing', 'swing'], lean: lerp(0.4, 0, i / 4) + Math.sin(lt * 4 + i) * 0.05, mouth: 'smile', eyes: 'happy', key: 'anc' + i, focus: i === 4 ? 'rafa' : null })));
    bmL('MILHÕES DE ANOS', inK(ls, bmT(p, 'milhões'), 0.3), { bg: '#ffd23f' }); bmL('DE ANCESTRAIS', inK(ls, bmT(p, 'ancestrais'), 0.3), { y: 640, size: 52, bg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- «Claro, hoje a cultura, a moda e o gosto de cada um também contam. | No Brasil tem até concurso de bumbum… | e cirurgia que passa de 30 mil reais.»
scene('bmCultura', { z1: 0.9, z2: 1.2, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a runway: two models walk and turn; labels CULTURA, MODA, GOSTO
    setRunway(lt); const u = clamp(ls / 4.5);
    hum(lerp(420, 560, Math.sin(u * Math.PI)), lerp(1300, 1500, u), lerp(0.7, 0.95, u), BM(MOCA, { walk: 0.8, arms: ['hip', 'swing'], lean: sw(lt, 4, 0.05), mouth: 'smile', eyes: 'open' }));
    [['CULTURA', 'cultura'], ['MODA', 'moda'], ['GOSTO', 'gosto']].forEach(([s2, w], i) => bmL(s2, inK(ls, bmT(p, w), 0.3), { x: 300 + i * 240, y: 460 + (i % 2) * 70, size: 52, bg: ['#ffd23f', '#ff8fb0', '#5bc0ff'][i] }));
  } else if (P === 1) {   // a beach contest stage with a sash and the Brazilian flag
    setBeach(lt); cbFlagBR(860, 760, 1.0);
    cbShape(cbP.rr(140, G - 60, 800, 110, 16), '#f4f0e8', { bb: [G - 60, G + 50], shade: 6, lw: 6 });
    hum(500, G - 40, 1.0, BM(MOCA_BEACH, { arms: ['hip', [2.5 + sw(lt, 8, 0.12), 0.4]], lean: sw(lt, 3, 0.05), mouth: 'grin', eyes: 'happy', jump: hopM(ls, 0.3, 30, 0.3) }));
    cbConfetti('cc' + Math.floor(lt), 30, -100); bmL('CONCURSO DE BUMBUM', pin(p, 0.3), { bg: '#3fae5a', fg: '#ffffff', size: 56 });
  } else {   // the clinic: a price tag swings in, R$ 30.000, bills fly
    setClinic(lt);
    hum(380, G + 40, 1.0, BM(CIENT(0), { arms: [[1.3, -0.2], 'hip'], lean: sw(lt, 3, 0.04), mouth: 'smile', eyes: 'open', look: 0.5 }));
    fx(() => { for (let i = 0; i < 6; i++) { const R = RNG('bill' + i), u = mod(lt * 0.5 + R.r(0, 1), 1); cbBill(R.r(60, 1020), lerp(-100, 1900, u), 1.0, lt * R.r(-2, 2)); } });
    fx(() => { const k = inK(ls, bmT(p, 'cirurgia'), 0.35); if (k <= 0) return; ctx.save(); ctx.translate(740, 820); ctx.rotate(Math.sin(lt * 3) * 0.1); ctx.scale(k * 1.3, k * 1.3); cbShape(cbP.rr(-170, -80, 340, 160, 24), '#ffd23f', { bb: [-80, 80], shade: 8, lw: 7 }); cbShape(cbP.ell(-130, 0, 16, 16), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('R$ 30.000', 20, 22, 66, { color: CB.line, stroke: 0 }); ctx.restore(); });
    bmL('CIRURGIA', inK(ls, bmT(p, 'cirurgia'), 0.3), { bg: '#ffffff' });
  }
});
// ---------------------------------------------------------------- «Mas por baixo de tudo isso, continua rodando um programa muito antigo.»
scene('bmPrograma', { z1: 0.95, z2: 1.2, ty: 900 }, (p, lt) => {
  const ls = PT(p);
  setDark('#101a14', '#18281e');
  bmBrain(540, 1250, 0.8, lt, 0.5); bmProgram(540, 760, 1.15, clamp(ls / 3), lt);
  bmL('UM PROGRAMA MUITO ANTIGO', inK(ls, bmT(p, 'programa'), 0.3), { y: 400, bg: '#5aff7a', size: 50 }); focusAt(540, 960, 1, 'FIX');
});
// ---------------------------------------------------------------- «Então, se te pegarem olhando, você já tem desculpa: | não foi você… foi a evolução. | Mas é melhor não usar.»
scene('bmFecho', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the boardwalk again: the girl passes, he looks, the girlfriend catches him
    setBeach(lt); const u = clamp(ls / 1.6);
    hum(lerp(980, 200, u), G + 10, 0.9, BM(MOCA_BEACH, { walk: 0.9, arms: ['swing', 'swing'], flip: true, mouth: 'smile', focus: null }));
    hum(420, G + 40, 1.0, BM(JU, { arms: ls > 1 ? ['cross', 'cross'] : ['down', 'down'], lean: sw(lt, 3, 0.04), mouth: ls > 1 ? 'frown' : 'smile', eyes: ls > 1 ? 'narrow' : 'open', look: 0.5 }));
    hum(660, G + 40, 1.02, BM(RAFA_BEACH, { arms: [[0.3, -0.4], [0.6, -2.2]], lean: lerp(0.05, -0.15, u), mouth: ls > 1.2 ? 'o' : 'smile', eyes: ls > 1.2 ? 'wide' : 'open', look: ls > 1.2 ? -0.6 : turnHead(1 - u), jump: hopM(ls, 1.2, 40, 0.3) }));
    bmL('A DESCULPA', inK(ls, bmT(p, 'desculpa'), 0.3), { bg: '#ffd23f' });
  } else if (P === 1) {   // he points at a caveman who pops up beside him: FOI A EVOLUÇÃO
    setBeach(lt); const pop = EZ.back(clamp((ls - bmT(p, 'foi') - 0.6) / 0.35));
    hum(360, G + 40, 1.0, BM(RAFA_BEACH, { arms: [[1.4, 0.1], 'shrug'], lean: -0.05 + sw(lt, 4, 0.04), mouth: 'grin', eyes: 'happy', look: 0.5 }));
    focusAt(700, G - 600, 120, 'cave'); if (pop > 0) { ctx.save(); ctx.translate(700, G + 40); ctx.scale(pop, pop); ctx.translate(-700, -(G + 40)); hum(700, G + 40, 0.95, BM(CAVE_M, { arms: [[2.4 + sw(lt, 8, 0.1), 0.4], 'down'], lean: sw(lt, 4, 0.05), mouth: 'grin', eyes: 'happy', flip: true, focus: null })); ctx.restore(); if (pop < 1) n3Puff(700, G + 40, 1, pop); }
    epBig('FOI A EVOLUÇÃO', 540, 460, 86, inK(ls, bmT(p, 'evolução'), 0.3), '#3fae5a');
  } else {   // the girlfriend is not convinced: she pulls him away by the ear; stamp MELHOR NÃO
    setBeach(lt); const pull = EZ.io(clamp((ls - 0.9) / 1.3));
    hum(lerp(760, 360, pull), G + 40, 1.0, BM(RAFA_BEACH, { walk: pull > 0 && pull < 1 ? 0.9 : 0, arms: [[2.6, -2.2], [2.2, 0.6]], lean: -0.18, mouth: 'o', eyes: 'closed', flip: true, look: -0.3, tilt: -0.15 }));
    hum(lerp(520, 120, pull), G + 40, 1.0, BM(JU, { walk: pull > 0 && pull < 1 ? 0.9 : 0, arms: ['swing', [2.0, 0.2]], lean: 0.1, mouth: 'frown', eyes: 'narrow', flip: true, look: -0.3 }));
    stamp('MELHOR NÃO USAR', 540, 500, 64, ls, bmT(p, 'usar') - 0.2, '#e0403a');
  }
});
