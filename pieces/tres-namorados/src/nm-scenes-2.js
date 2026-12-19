// =====================================================================
//  «Três namorados» SCENES part 2 — o celular → tudo funciona → Dia dos Namorados → três jantares → o story → 00:15
//  → «quem é Diego?» → a regra mais importante → domingos.
// =====================================================================
// «Mas agora vem a parte difícil: | o celular. | Ele te entrega mais rápido que uma amiga fofoqueira. | Localização…: desligada. Mapa…: desligado. | Foto junto: nenhuma. | E o celular, sempre virado pra baixo na mesa.»
scene('nmCelular', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // close-up, dramatic light: Bia's smile fades, a drop of sweat
    nmDrama(lt, '#1a1420');
    nmBust(540, 900, 230, N_BIA, { eyes: ls > 0.7 ? 'wide' : 'open', mouth: ls > 0.7 ? 'frown' : 'smile', brows: 0.8, look: Math.sin(lt * 3) * 0.5, sweat: ls > 0.7 });
    nmL('A PARTE DIFÍCIL', nmPop(ls, nmT(p, 'difícil') - 0.3), { bg: '#e0403a', fg: '#ffffff' });
  } else if (P === 1) {   // top-down: the phone drops onto the table with a thud and lights up
    nmWood(lt); const u = clamp(ls / 0.35), land = ls > 0.35;
    nmPhone(540, lerp(-300, 960, EZ.i2(u)), lerp(1.5, 1.25, u), { rot: lerp(-0.6, -0.08, u), glow: land ? 1 : 0, screen: () => nmLock('23:47', 'sexta-feira', [], 1) });
    if (land) nmImpact(540, 960, ls, 0.35, '#ffd23f', 420);
    focusAt(540, 960, 1, 'FIX');
  } else if (P === 2) {   // the gossip friend with a megaphone vs the phone, which is even louder
    nmLiving(lt, { sofa: false });
    hum(330, G + 80, 1.0, NM(N_AMIGA, { arms: [[1.0, -1.6], 'wave'], lean: sw(lt, 6, 0.05), mouth: Math.sin(lt * 15) > 0 ? 'shout' : 'o', eyes: 'happy', look: 0.6, hold: (hx, hy) => nmMega(hx + 20, hy - 20, 0.7, lt) }));
    nmPhone(800, 900 + Math.sin(lt * 3) * 16, 0.75, { rot: 0.08, buzz: 0.5, screen: () => nmLock('23:47', 'sexta-feira', [{ who: 'Rafa', txt: 'cadê você?', c: NM_C.rafa }, { who: 'Léo', txt: 'saudade', c: NM_C.leo }], clamp(ls)) });
    fx(() => { cbText('MAIS RÁPIDO', 800, 470, 56, { color: '#ffd23f', stroke: 10 }); });
    nmL('AMIGA FOFOQUEIRA', nmPop(ls, nmT(p, 'fofoqueira') - 0.4), { bg: '#ff8a3a', fg: '#ffffff', y: 380 });
  } else if (P === 3) {   // the phone up close: the switches go off on the words
    nmWood(lt, { light: 'rgba(170,200,255,1)' });
    nmPhone(540, 960, 1.45, { glow: 0.6, screen: () => nmScrSettings((ls - nmT(p, 'desligada') + 0.2) / 0.3, (ls - nmT(p, 'desligado') + 0.2) / 0.3, lt) });
    focusAt(540, 960, 1, 'FIX');
  } else if (P === 4) {   // the albums: zero photos with each one
    nmWood(lt, { light: 'rgba(170,200,255,1)' });
    nmPhone(540, 960, 1.45, { glow: 0.6, screen: () => nmScrAlbum(clamp(ls / 0.9)) });
    fx(() => cbStamp('0 FOTOS', 540, 1260, 100, nmPop(ls, nmT(p, 'nenhuma') - 0.1, 0.25))); focusAt(540, 960, 1, 'FIX');
  } else {   // her hand flips the phone face down — thud
    nmWood(lt); const f = clamp((ls - 0.5) / 0.35), sx = Math.cos(f * Math.PI);
    ctx.save(); ctx.translate(540, 960); ctx.scale(Math.abs(sx) * 0.999 + 0.001, 1); ctx.translate(-540, -960);
    nmPhone(540, 960, 1.25, { rot: -0.05, back: sx < 0, case: '#2c3038', screen: () => nmLock('23:47', 'sexta-feira', [{ who: 'Diego', txt: 'boa noite ❤', c: NM_C.diego }], 1) });
    ctx.restore();
    nmHand(lerp(720, 600, clamp(ls / 0.5)), lerp(1500, 1250, clamp(ls / 0.5)), 0.9, { ang: -0.5, sleeve: N_BIA.cloth.color });
    if (f >= 1) nmImpact(540, 960, ls, 0.85, '#ffffff', 380);
    nmL('SEMPRE VIRADO PRA BAIXO', nmPop(ls, 0.1), { bg: '#ffffff', size: 50, y: 360 }); focusAt(540, 960, 1, 'FIX');
  }
});
// «E tudo funciona… | até o Dia dos Namorados.»
scene('nmFunciona', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // Bia stretches out, relaxed, three green ticks pop over the tags
    nmLiving(lt);
    hum(540, G + 80, 1.05, NM(N_BIA, { arms: [armHead, armHead], lean: sw(lt, 1.6, 0.05), mouth: 'grin', eyes: 'happy', look: Math.sin(lt) * 0.3 }));
    NM_BOYS.forEach(([B, n, c], i) => { const x = 220 + i * 320, k = nmPop(ls, 0.2 + i * 0.25); nmTag(n, x, 470, k, c); if (k > 0) fx(() => { ctx.save(); ctx.translate(x, 380); ctx.scale(k, k); cbShape(cbP.ell(0, 0, 34, 34), '#34c759', { flat: true, shade: 0, lw: 5 }); cbLine([[-14, 0], [-3, 12], [16, -12]], { w: 8, c: '#ffffff' }); ctx.restore(); }); });
    nmShine(540, 760, lt, 6, 240);
  } else {   // the calendar tears page after page and stops on 12 de junho; red light floods in
    nmDrama(lt, '#2a0c14', 'rgba(255,120,140,1)'); const tear = clamp(ls / 1.0), day = Math.min(12, 1 + Math.floor(tear * 12));
    for (let i = 0; i < 4; i++) { const u = mod(ls * 3 + i / 4, 1); if (tear >= 1) break; ctx.save(); ctx.translate(540 + u * 500, 900 - u * 400); ctx.rotate(u * 3); ctx.globalAlpha = 1 - u; cbCalendar(0, 0, 1.2, day - 1, { month: 'JUNHO' }); ctx.restore(); }
    cbCalendar(540, 960, 1.5, day, { month: 'JUNHO', circle: clamp((ls - 1.1) / 0.5) });
    if (tear >= 1) { fx(() => { const k = nmPop(ls, 1.0); ctx.save(); ctx.translate(540, 1260); ctx.scale(k, k); n1Heart(0, 0, 1.6, '#ff2a4a'); ctx.restore(); }); nmImpact(540, 960, ls, 1.0, '#ff4f7a', 460); }
    nmL('DIA DOS NAMORADOS', nmPop(ls, nmT(p, 'Dia') - 0.2), { bg: '#ff2a4a', fg: '#ffffff', y: 380 }); focusAt(540, 960, 1, 'FIX');
  }
});
// «Três namorados, uma noite. | Três jantares: às oito, às dez e à meia-noite. | Três vezes dizendo: «tô sem muita fome».»
scene('nmJantares', { z1: 0.95, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // night street: Bia in a red dress walks out, the moon, three tags glow in the windows
    nmRestaurant(lt, { seed: 1 });
    bmSide(lerp(200, 640, EZ.io(clamp(ls / 2))), G + 80, 1.05, N_BIA_DRESS, { walk: 0.95, f: 1, mouth: 'smirk', focus: 'biad', hairWind: 5 });
    NM_BOYS.forEach(([B, n, c], i) => nmTag(n, 220 + i * 320, 420, nmPop(ls, 0.3 + i * 0.2), c));
    nmL('UMA NOITE', nmPop(ls, nmT(p, 'noite') - 0.2), { bg: '#ffffff', y: 300 });
  } else if (P === 1) {   // three clocks pop on the times; she runs from table to table (profile, running)
    nmRestaurant(lt, { seed: 2, lamps: [300, 780] });
    const times = [['20:00', nmT(p, 'oito')], ['22:00', nmT(p, 'dez')], ['00:00', nmT(p, 'meia') ]];
    times.forEach(([s, t], i) => nmClockCard(220 + i * 320, 420, 0.55, s, nmPop(ls, t - 0.2), ['#7fe3d6', '#9ec2ff', '#d6b2ff'][i]));
    const x = 540 + Math.sin(ls * 2.6) * 300, f = Math.cos(ls * 2.6) > 0 ? 1 : -1;
    nmDinner(540, G + 120, 900, lt, { plates: [-1, 1] });
    bmSide(x, G + 40, 1.0, N_BIA_DRESS, { walk: 1.6, run: true, f, mouth: 'o', focus: 'biad', hairWind: 8 });
    speedLines(lt, 0.1, '#ffffff');
  } else {   // at the table: full plate, «tô sem muita fome» three times, each with a different boy's tag
    nmRestaurant(lt, { seed: 3 });
    const sayT = nmT(p, 'tô') - 0.2;
    const g = hum(540, G - 20, 1.0, NM(N_BIA_DRESS, { arms: [[0.4, -0.6], [0.4, -0.6]], lean: sw(lt, 2, 0.02), mouth: nmTalk(ls, sayT, sayT + 0.8) || 'smile', eyes: 'happy', brows: 0.3, look: 0.2 }));
    nmDinner(540, G - 80, 860, lt, { eaten: 0, rose: true });
    [0, 1, 2].forEach((i) => { const t0 = 0.1 + i * 0.45, k = nmPop(ls, t0, 0.3); fx(() => { if (k > 0) { n3Bubble(540, 470 + i * 0, 'tô sem muita fome', k * (i === Math.min(2, Math.floor((ls - 0.1) / 0.45)) ? 1 : 0), { size: 44 }); } }); nmTag(NM_BOYS[i][1], 220 + i * 320, 300, k, NM_BOYS[i][2]); });
    if (g && g.head && ls > 1.0) cbSweat(g.head, g.r, lt);
  }
});
// «No segundo jantar, o Diego posta um story. | Não aparece o rosto dela. | Só uma mão… com o anel que o Rafa deu.»
scene('nmStory', { z1: 1.0, z2: 1.35, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // over Bia's shoulder (from behind): Diego across the table raises his phone, flash!
    nmRestaurant(lt, { seed: 4, lamps: [540] });
    const up = clamp((ls - 0.3) / 0.4), fl = nmT(p, 'story') - 0.1;
    hum(540, G - 160, 0.82, NM(N_DIEGO, { arms: [[1.2 + up, -1.6 - up * 0.6], [1.2 + up, -1.6 - up * 0.6]], mouth: 'grin', eyes: ls > fl ? 'closed' : 'happy', look: 0, hold: (hx, hy) => nmPhone(540, hy - 60, 0.32, { back: true }) }));
    nmDinner(540, G - 120, 760, lt, {});
    nmBack(230, G + 560, 1.45, N_BIA_DRESS, { arms: [0.2, 0.2], turn: 0.4 });
    nmFlash(ls, fl, 0.3); nmTag('DIEGO', 540, 420, nmPop(ls, 0.1), NM_C.diego);
  } else if (P === 1) {   // the story on the phone: no face, only a hand on the table by the candle
    nmWood(lt, { light: 'rgba(255,170,110,1)' });
    nmPhone(540, 960, 1.45, { glow: 0.6, screen: () => nmScrStory(lt, 0) });
    nmL('SEM O ROSTO DELA', nmPop(ls, nmT(p, 'rosto') - 0.3), { bg: '#ffffff', y: 360 }); focusAt(540, 960, 1, 'FIX');
  } else {   // extreme close-up of the hand: the ring flashes; a memory card: Rafa giving the box
    nmWood(lt, { light: 'rgba(255,170,110,1)' }); const gl = clamp((ls - nmT(p, 'anel') + 0.2) / 0.3);
    nmHand(540, 1150, 1.55, { ang: -0.15, ring: 2, ringGlow: gl, sleeve: N_BIA_DRESS.cloth.color });
    fx(() => { const k = nmPop(ls, nmT(p, 'Rafa') - 0.2); if (k > 0) cbPolaroid(830, 520, 0.75 * k, 0.12, () => { ctx.fillStyle = '#e9cfae'; ctx.fillRect(-150, -150, 300, 300); hum(0, 280, 0.42, NM(N_RAFA, { arms: [[1.0, -1.3], 'down'], mouth: 'grin', eyes: 'happy', focus: null, hold: (hx, hy) => { cbShape(cbP.rr(hx - 40, hy - 40, 80, 60, 10), '#d8344f', { flat: true, shade: 0, lw: 4 }); } })); }); });
    nmL('PRESENTE DO RAFA', nmPop(ls, nmT(p, 'Rafa') - 0.1), { bg: NM_C.rafa, fg: '#ffffff', y: 300 }); focusAt(540, 960, 1, 'FIX');
  }
});
// «Meia-noite e quinze. | O celular vibra. | É o Rafa: | «Ei… quem é Diego?»»
scene('nmVibra', { z1: 1.0, z2: 1.35, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a digital clock ticks to 00:15, a heartbeat glow
    nmDrama(lt, '#0e0c16', 'rgba(140,160,255,1)'); const m = Math.min(15, 13 + Math.floor(ls * 3));
    nmClockCard(540, 900, 1.6, '00:' + String(m).padStart(2, '0'), 1, '#ffffff');
    nmGlow(540, 900, 600, 'rgba(255,60,80,1)', 0.2 + 0.2 * Math.max(0, Math.sin(lt * 7)));
    focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // the face-down phone buzzes and crawls on the wood
    nmWood(lt); nmPhone(540 + Math.sin(ls * 9) * 20, 960, 1.25, { back: true, buzz: 1, rot: -0.05 });
    for (let i = 0; i < 3; i++) { const u = mod(lt * 2.5 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(540, 960, 460 + u * 160, sd > 0 ? -0.4 : Math.PI - 0.4, sd > 0 ? 0.4 : Math.PI + 0.4); ctx.stroke(); } ctx.restore(); }
    nmL('VRRR', nmPop(ls, 0.05), { bg: '#ffffff', y: 360 }); focusAt(540, 960, 1, 'FIX');
  } else if (P === 2) {   // face up: the lock screen with Rafa's message, a red glow
    nmWood(lt, { light: 'rgba(255,90,100,1)' });
    nmPhone(540, 960, 1.45, { glow: 1, screen: () => nmLock('00:15', '13 de junho', [{ who: 'Rafa', txt: 'Ei… quem é Diego?', c: NM_C.rafa }], clamp(ls / 0.4)) });
    focusAt(540, 960, 1, 'FIX');
  } else {   // close-up: Bia freezes, colour drains, the camera pushes in; Rafa's message hangs over her
    nmDrama(lt, '#1a0a10', 'rgba(255,90,100,1)');
    nmBust(540, 900, 240 + ls * 12, N_BIA_DRESS, { eyes: 'wide', mouth: 'o', brows: 1, look: 0, sweat: true, tilt: nmKick(ls, 0, 0.05, 0.6) });
    fx(() => { const k = nmPop(ls, 0.05); if (k > 0) { n3Bubble(540, 420, 'quem é Diego?', k, { size: 60, c: NM_C.rafa, color: '#ffffff' }); } });
    fx(() => { ctx.fillStyle = `rgba(20,0,10,${0.25 * clamp(ls)})`; ctx.fillRect(0, 0, W, H); });
  }
});
// «Porque a Bia esqueceu a regra mais importante: | que eles nunca vissem este vídeo. | Então, se o seu namorado ou a sua namorada te mandou isso… | pergunta o que faz aos domingos.»
scene('nmFecho', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the notebook: the locked page breaks open — REGRA 5 writes itself
    nmWood(lt); const k = clamp((ls - 0.6) / 1.0);
    nmNotebook(540, 1000, 1.15, [['1. NUNCA O NOME', 1], ['2. UMA AGENDA', 1], ['3. MUNDOS SEPARADOS', 1], ['4. NADA QUE ENTREGUE', 1], ['5. ELES NUNCA', k, '#d8344f', 1], ['PODEM VER', clamp(k * 2 - 1), '#d8344f', 1], ['ESTE VÍDEO', clamp(k * 3 - 2), '#d8344f', 1]], { leftN: 4, lock: ls < 0.5 });
    s4Poof(725, 960, ls, 0.5, 160, '#ffd23f');
    nmL('A REGRA MAIS IMPORTANTE', nmPop(ls, 0.1), { bg: '#ffd23f', size: 50, y: 360 }); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // the three boys, from behind, watching THIS video on one phone
    nmLiving(lt, { sofa: false });
    nmPhone(540, 720, 0.85, { glow: 1, screen: () => nmScrVideo(lt) });
    [[300, N_RAFA], [540, N_DIEGO], [780, N_LEO]].forEach(([x, B], i) => nmBack(x, G + 380, 1.15, B, { turn: (i - 1) * -0.5, arms: [0.1, 0.1] }));
    fx(() => { for (let i = 0; i < 3; i++) cbExcl(300 + i * 240, 560, 1.0, ls, 0.6 + i * 0.12); });
    nmL('ESTE VÍDEO', nmPop(ls, nmT(p, 'vídeo') - 0.3), { bg: '#e0403a', fg: '#ffffff', y: 300 }); focusAt(540, 960, 1, 'FIX');
  } else if (P === 2) {   // to you: a boyfriend on the couch gets this video, raises an eyebrow
    nmLiving(lt); const look = clamp((ls - 0.8) / 0.4);
    hum(540, G + 80, 1.05, NM(N_DIEGO, { outfit: null, cloth: { type: 'tunic', color: '#3aa0d8', belt: false }, arms: [[0.9, -1.7], 'down'], mouth: look > 0.5 ? 'flat' : 'smile', eyes: look > 0.5 ? 'narrow' : 'open', brows: look * 0.8, look: lerp(0, 0.6, look),
      hold: (hx, hy) => nmPhone(hx, hy - 60, 0.3, { glow: 1, screen: () => nmScrVideo(lt) }) }));
    fx(() => { const k = nmPop(ls, 0.9); if (k > 0) { ctx.save(); ctx.translate(780, 560 + Math.sin(lt * 4) * 10); ctx.scale(k, k); cbText('?', 0, 50, 180, { color: '#ffd23f', stroke: 12 }); ctx.restore(); } });
    nmL('TE MANDOU ISSO?', nmPop(ls, nmT(p, 'mandou') - 0.3), { bg: '#ffffff' });
  } else {   // the planner again: Sunday «Mãe»… with a blinking question mark; Bia's nervous grin (close-up)
    nmWood(lt, { light: 'rgba(255,220,170,1)' });
    nmAgenda(540, 820, 0.85, [[0, 'Rafa', NM_C.rafa, 1], [3, 'Rafa', NM_C.rafa, 1], [1, 'Diego', NM_C.diego, 1], [4, 'Diego', NM_C.diego, 1], [2, 'Léo', NM_C.leo, 1], [5, 'Léo', NM_C.leo, 1], [6, 'Mãe?', NM_C.mae, 1]], { hiDom: 0.5 + 0.5 * Math.sin(lt * 6) });
    fx(() => cbStamp('E AOS DOMINGOS?', 540, 1320, 84, nmPop(ls, nmT(p, 'domingos') - 0.3, 0.25)));
    focusAt(540, 960, 1, 'FIX');
  }
});
