// =====================================================================
//  SCENES «Nomes 3» — part B: Felipe → Patrícia → Camila → Jorge → Bárbara.
// =====================================================================
Object.assign(BADGE, { felipe1: 5, felipe2: 5, patricia1: 6, patricio: 6, camila1: 7, camila2: 7, jorge1: 8, jorge2: 8, barbara1: 9, barbara2: 9 });

// ================================================================ 12 «Felipe: amigo dos cavalos.»
// the paddock: Felipe hugs his horse, another horse trots in and nuzzles him, hearts pop on «cavalos»
scene('felipe1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tA = cue(p, 'amigo'), tC = cue(p, 'cavalos'), love = lt > tC - 0.05;
  pl(0.2, () => { daySky(); s5Clouds(lt, 360, 3); n3Hills(1120, lt); });
  pl(1, () => {
    s5Ground(1300, '#8ab84a', '#6fa83a', { grass: '#4f8a2a' }); s5Fence(1180, -200, 1300, '#a8743f', 150, 120);
    n3Horse(slideIn(lt, 0, 1300, 880, 0.9), G + 40, 0.85, lt, { flip: true, walk: lt < 0.9 ? 1.4 : 0, nuzzle: love ? 0.6 + 0.2 * Math.sin(lt * 6) : 0, c: '#e8dcc0', mane: '#8a6a4a' });
    n3Horse(330, G + 10, 0.9, lt, { nuzzle: lt > tA ? 0.5 + 0.2 * Math.sin(lt * 5) : 0 });
    hum(560, G + 20, 0.92, P_(N3.felipe, { focus: 'fel', eyes: 'happy', mouth: love ? 'grin' : 'smile', arms: lt > tA ? ['up', [2.4, 2.4]] : ['hip', 'wave'], flip: true, lean: lt > tA ? -0.15 : 0, jump: hopAt(lt, tC, 40, 0.35) }));
    if (love) s5Hearts(560, 700, lt - tC, 6);
  });
  sign('FELIPE', '= AMIGO DOS CAVALOS', lt, 0);
});
// ================================================================ 13 «Só dos cavalos.»
// two friends wave «oi, Felipe!» — he turns his back on them and keeps hugging the horse; crickets
scene('felipe2', { z1: 0.85, ty: 930 }, (p, lt) => {
  pl(0.2, () => { daySky(); n3Hills(1120, lt); });
  pl(1, () => {
    s5Ground(1300, '#8ab84a', '#6fa83a', { grass: '#4f8a2a' });
    const sad = lt > 0.55;
    for (let i = 0; i < 2; i++) hum(130 + i * 200, G, 0.86, P_(N3.friend(i), { focus: i === 0 ? 'fr' : null, eyes: sad ? 'teary' : 'happy', mouth: sad ? 'frown' : 'grin', arms: sad ? ['down', 'down'] : ['wave', 'down'], jump: sad ? 0 : hop1(lt, 12, 8) }));
    if (!sad) n3Bubble(250, 560, 'OI, FELIPE!', EZ.back(clamp(lt / 0.2)), { size: 46, tail: -1 });
    n3Horse(860, G + 20, 0.9, lt, { flip: true, nuzzle: 0.6 });
    hum(700, G + 30, 0.9, P_(N3.felipe, { focus: 'fel', eyes: 'closed', mouth: 'smile', arms: ['up', [2.4, 2.4]], lean: -0.18 }));
    s5Hearts(760, 660, lt, 4);
  });
  sign('FELIPE', '= SÓ DOS CAVALOS', lt, -1);
});
// ================================================================ 14 «Patrícia: a elite de Roma.»
// a Roman villa banquet: Patrícia in jewels raises a golden cup, servants fan her and bring grapes; ELITE stamps in
scene('patricia1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tE = cue(p, 'elite'), el = lt > tE - 0.05;
  pl(0.2, () => { s4Wall('#c4553a', '#a8402a'); for (const x of [80, 1000]) n3Column(x, 1200, 820, 1, '#f6f0e0'); cbShape(cbP.rr(260, 380, 560, 420, [280, 280, 4, 4]), '#7fc8f8', { flat: true, shade: 0, lw: 6 }); s5Sun(540, 620, 80, lt); });
  pl(1, () => {
    s3Floor(1300, '#e8dcc8', '#cfc0a8', { tiles: true });
    cbShape(cbP.rr(330, 1120, 420, 160, 14), '#7a1f4a', { bb: [1120, 1280], shade: 8, lw: 6 }); for (let i = 0; i < 6; i++) s5Apple(380 + i * 60, 1110, 0.6, ['#8a3a9a', '#e0403a', '#9be37a'][i % 3]);
    hum(170, G, 0.82, P_(N3.servant(0), { focus: null, eyes: 'closed', mouth: 'flat', arms: ['up', 'up'], hold: (hx, hy) => { ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.sin(lt * 6) * 0.4); cbShape(cbP.ell(0, -90, 70, 110), '#3f8f5a', { flat: true, shade: 0, lw: 5 }); ctx.restore(); } }));
    hum(900, G, 0.82, P_(N3.servant(1), { focus: null, eyes: 'open', mouth: 'smile', arms: ['hold', 'hold'], flip: true, walk: 0.6, holdL: (hx, hy) => { for (let i = 0; i < 5; i++) s5Berry(hx - 20 + (i % 3) * 20, hy - 20 - Math.floor(i / 3) * 18, 1.2, '#8a3a9a'); } }));
    hum(540, G - 10, 0.96, P_(N3.patricia, { focus: 'pat', eyes: el ? 'happy' : 'closed', mouth: el ? 'smirk' : 'smile', brows: -0.3, arms: el ? ['up', 'hip'] : ['hold', 'hip'], jump: hopAt(lt, tE, 30, 0.3),
      hold: (hx, hy) => s5Glass(hx, hy, 1, 1, '#ffcf3a') }));
    if (el) n1Spark(540, 640, lt, 6, 200);
  });
  if (el) fx(() => cbStamp('ELITE', 540, 700, 110, clamp((lt - tE + 0.05) / 0.25), '#c8a030', -0.1));
  sign('PATRÍCIA', '= ELITE', lt, 0);
});
// ================================================================ 15 «Só que o São Patrício… foi vendido como escravo.»
// the sea: a pirate ship; young Patrício in chains between two pirates; on «vendido» a price tag slaps on, a pirate
// counts the coins
scene('patricio', { z1: 0.85, ty: 930, closeKey: 'ptr' }, (p, lt) => {
  const tV = cue(p, 'vendido'), tE = cue(p, 'escravo'), sold = lt > tV - 0.05;
  pl(0.2, () => { s5Grad(['#3a4a7a', '#6a7aa8', '#a8b8d8']); n1Cloud(300, 360, 1.2, '#5a6a8a'); n1Cloud(820, 300, 1.0, '#5a6a8a'); });
  pl(1, () => {
    n2Water(1380, lt, '#2a6a9a', '#174a6a');
    n3Ship(560, 1400, 0.95, lt);
    hum(300, 1170, 0.72, P_(N3.pirate(0), { focus: null, eyes: 'happy', mouth: 'grin', arms: sold ? ['hold', 'up'] : ['point', 'hip'], noShadow: true, hold: sold ? (hx, hy) => { for (let i = 0; i < 3; i++) n1Coin(hx, hy - i * 16 - mod(lt * 2, 1) * 40, 0.6, lt * 4 + i); } : undefined }));
    hum(810, 1170, 0.72, P_(N3.pirate(1), { focus: null, eyes: 'happy', mouth: tk(lt, 0.5, 4), arms: ['hip', 'point'], flip: true, noShadow: true }));
    const g = hum(560, 1180, 0.8, P_(N3.patricio, { focus: 'ptr', eyes: sold ? 'teary' : 'wide', mouth: sold ? 'frown' : 'o', brows: 0.5, arms: ['cross', 'cross'], noShadow: true, jump: Math.sin(lt * 20) * 2 }));
    s5Chain(g, lt);
    if (sold) { const k = EZ.back(clamp((lt - tV + 0.05) / 0.25)); ctx.save(); ctx.translate(680, 820); ctx.rotate(0.15); ctx.scale(k, k); cbLine([[-80, -40], [-120, -100]], { w: 4 }); cbShape(cbP.rr(-80, -50, 220, 100, 12), '#f2e2b8', { flat: true, shade: 0, lw: 5 }); cbText('VENDIDO', 30, 16, 40, { color: '#e0403a', stroke: 0 }); ctx.restore(); }
  });
  if (lt > tE - 0.05) fx(() => cbStamp('ESCRAVO', 540, 680, 96, clamp((lt - tE + 0.05) / 0.25), '#e0403a', -0.1));
  sign('SÃO PATRÍCIO', null, lt, 0);
});
// ================================================================ 16 «Camila: a ajudante do sacerdote.»
// the temple: the priest points left and right, Camila runs back and forth with scrolls and the incense
scene('camila1', { z1: 0.88, ty: 930 }, (p, lt) => {
  const tA = cue(p, 'ajudante');
  pl(0.2, () => { s4Wall('#e8dcc0', '#d8c8a8'); for (const x of [60, 320, 760, 1020]) n3Column(x, 1180, 840, 1, '#f6f0e0'); cbShape(cbP.poly([[-100, 340], [540, 120], [1180, 340]]), '#f6f0e0', { flat: true, shade: 0, lw: 6 }); });
  pl(1, () => {
    s3Floor(1300, '#e8dcc8', '#cfc0a8', { tiles: true });
    cbShape(cbP.rr(820, 1100, 200, 200, 8), '#c8b8a8', { bb: [1100, 1300], shade: 8, lw: 6 }); s5Brazier(920, 1100, lt, 0.8); s5Smoke(920, 980, lt, 4, 0.6, '#ffffff', 0.4);
    const side = Math.floor(lt / 0.6) % 2;
    hum(800, G - 20, 0.86, P_(N3.priest, { focus: 'pri', eyes: 'open', mouth: tk(lt, 0.5, 6), brows: -0.5, arms: side ? ['point', 'hip'] : ['hip', 'point'], flip: true }));
    const cx = 380 + Math.sin(lt * 5.2) * 200, dir = Math.cos(lt * 5.2) > 0;
    hum(cx, G + 30, 0.9, P_(N3.camila, { focus: 'cam', eyes: lt > tA ? 'wide' : 'open', mouth: 'o', brows: 0.4, arms: ['hold', 'hold'], walk: 2.2, run: true, flip: !dir,
      hold: (hx, hy) => { for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(hx - 30, hy - 20 - i * 34); ctx.rotate(Math.sin(lt * 9 + i) * 0.08); cbShape(cbP.rr(-70, -14, 140, 28, 12), '#f2e2b8', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } } }));
    s5Dust(lt, cx - 120, cx + 120, G - 20, G + 40, 8, '#ffffff');
  });
  sign('CAMILA', '= AJUDANTE', lt, 0);
});
// ================================================================ 17 «A estagiária do templo.»
// Camila now wears an INTERN badge, hands the priest a coffee — the tower of scrolls topples behind her
scene('camila2', { z1: 0.95, ty: 920, closeKey: 'cam' }, (p, lt) => {
  const tE = cue(p, 'estagiária'), fall = clamp((lt - 0.7) / 0.5);
  pl(0.2, () => { s4Wall('#e8dcc0', '#d8c8a8'); for (const x of [60, 1020]) n3Column(x, 1180, 840, 1, '#f6f0e0'); });
  pl(1, () => {
    s3Floor(1300, '#e8dcc8', '#cfc0a8', { tiles: true });
    for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(160 + fall * (i * 40), 1290 - i * 34 * (1 - fall) - fall * 0); ctx.rotate(fall * (0.3 + i * 0.2)); cbShape(cbP.rr(-80, -16, 160, 32, 14), '#f2e2b8', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
    hum(820, G - 20, 0.86, P_(N3.priest, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['hold', 'hip'], flip: true, hold: (hx, hy) => n2Cup(hx, hy, 0.8, lt) }));
    const g = hum(500, G + 20, 0.98, P_(N3.camila, { focus: 'cam', eyes: fall > 0.5 ? 'wide' : 'happy', mouth: fall > 0.5 ? 'o' : 'smile', arms: ['point', 'hip'], flip: true, jump: hopAt(lt, 0.75, 30, 0.3) }));
    // the badge on her chest
    ctx.save(); ctx.translate(g.head[0] + 20, g.head[1] + 240); ctx.rotate(-0.08); cbShape(cbP.rr(-80, -26, 160, 52, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbText('ESTAGIÁRIA', 0, 9, 22, { color: '#2f6fb3', stroke: 0 }); ctx.restore();
  });
  if (lt > tE - 0.05) fx(() => cbStamp('ESTAGIÁRIA', 540, 700, 84, clamp((lt - tE + 0.05) / 0.25), '#2f6fb3', -0.1));
  sign('CAMILA', '= ESTAGIÁRIA', lt, -1);
});
// ================================================================ 18 «E Jorge? Lavrador.»
// a potato field: Jorge in a straw hat swings the hoe, potatoes pop out of the earth on «Lavrador»
scene('jorge1', { z1: 0.92, ty: 930 }, (p, lt) => {
  const tL = cue(p, 'Lavrador'), on = lt > tL - 0.05;
  pl(0.2, () => { daySky(); s5Sun(220, 320, 80, lt); n3Hills(1120, lt); });
  pl(1, () => {
    s5Ground(1280, '#8a5a34', '#6a4024', {}); for (let r = 0; r < 4; r++) cbLine([[-200, 1340 + r * 70], [1300, 1340 + r * 70]], { w: 10, c: '#5a3a1e' });
    for (let i = 0; i < 6; i++) { const u = clamp((lt - tL - i * 0.06) / 0.5); if (u > 0) n3Potato(220 + i * 140, 1330 - Math.sin(u * Math.PI) * 220 * (u < 1 ? 1 : 0), 1.2, u * 4 + i); }
    const sw = Math.sin(lt * 7);
    hum(560, G - 40, 0.96, P_(N3.jorge, { focus: 'jor', eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : tk(lt, 0.4, 5), arms: [[1.4 + sw * 0.6, -0.4], [1.2 + sw * 0.6, -0.2]], lean: sw * 0.08, hold: (hx, hy) => s4Hoe(hx, hy, 0.8 + sw * 0.6, 0.9) }));
    if (on) n1Spark(560, 700, lt, 5, 160);
  });
  if (on) fx(() => cbStamp('LAVRADOR', 540, 700, 96, clamp((lt - tL + 0.05) / 0.25), '#3f8f5a', -0.1));
  sign('JORGE', on ? '= LAVRADOR' : null, lt, 0);
});
// ================================================================ 19 «Sim, aquele que mata dragão.»
// the same Jorge, in armour but still with his straw hat, faces the dragon: it breathes fire, he dodges and on
// «dragão» pokes it on the nose with the hoe — the dragon yelps
scene('jorge2', { z1: 0.68, ty: 930 }, (p, lt) => {
  const tD = cue(p, 'dragão'), hit = lt > tD - 0.05;
  pl(0.2, () => { s5Grad(['#5a3a5a', '#a8545a', '#f2a46a']); s5Sun(540, 700, 160, lt, '#ffb46a'); });
  pl(1, () => {
    s5Ground(1300, '#6a5a4a', '#4a3a2a', { stones: '#7a6a5a' });
    n3Dragon(700, G + 20, 0.85, lt, { flip: true, fire: hit ? 0 : clamp((lt - 0.3) / 0.3), hurt: hit });
    const lunge = hit ? EZ.o3(clamp((lt - tD + 0.05) / 0.2)) : 0;
    hum(240 + lunge * 120, G + 30, 0.92, P_(N3.jorgeK, { focus: 'jor', eyes: hit ? 'happy' : 'wide', mouth: hit ? 'grin' : 'o', brows: -0.4, arms: hit ? ['point', 'point'] : ['hold', 'hold'], lean: hit ? 0.25 : -0.1, jump: hit ? 0 : hop1(lt, 20, 6),
      hold: (hx, hy) => s4Hoe(hx, hy, hit ? 1.5 : 0.6, 1.1) }));
    if (hit) { n1Spark(560, 760, lt, 8, 200); s5Embers(lt, 760, 900, 400, 12); }
  });
  flashOver(lt, tD, 0.15, 0.5);
  sign('SÃO JORGE', '= LAVRADOR', lt, -1);
});
// ================================================================ 20 «Bárbara: a estrangeira.»
// the Greek agora: Bárbara arrives with her bundle in colourful foreign clothes; the Greeks stop and stare
scene('barbara1', { z1: 0.9, ty: 930 }, (p, lt) => {
  const tE = cue(p, 'estrangeira');
  pl(0.2, () => { s5Grad(['#5fb8f0', '#a8dcff', '#f2f8ff']); for (const x of [100, 330, 750, 980]) n3Column(x, 1150, 700, 0.9, '#f6f6f0'); cbShape(cbP.poly([[-100, 520], [540, 330], [1180, 520]]), '#f6f6f0', { flat: true, shade: 0, lw: 6 }); });
  pl(1, () => {
    s3Floor(1300, '#f2ead8', '#d8ccb8', { tiles: true });
    for (let i = 0; i < 3; i++) { const x = [130, 860, 1000][i]; hum(x, G + (i === 2 ? -60 : 0), 0.8, P_(N3.greek(i), { focus: i === 0 ? 'gk' : null, eyes: lt > tE ? 'wide' : 'open', mouth: lt > tE ? 'o' : 'flat', arms: lt > tE ? ['point', 'down'] : ['hold', 'down'], flip: x > 540 })); }
    const x = slideIn(lt, 0, 1250, 520, 1.0);
    hum(x, G + 30, 0.95, P_(N3.barbara, { focus: 'bar', eyes: 'happy', mouth: 'grin', arms: ['wave', 'hold'], flip: true, walk: lt < 1.0 ? 1.4 : 0, hold: (hx, hy) => s5Bag(hx, hy + 80, 0.8, '#e0a42a') }));
  });
  sign('BÁRBARA', '= ESTRANGEIRA', lt, 0);
});
// ================================================================ 21 «Pros gregos, estrangeiro só falava «bar, bar, bar».»
// Bárbara talks with her hands; her speech bubbles are scribbles, then BAR! BAR! BAR! on each word; the Greeks
// scratch their heads under question marks
scene('barbara2', { z1: 0.9, ty: 930, closeKey: 'bar' }, (p, lt) => {
  const tb = [cue(p, 'bar'), cue(p, 'bar', cue(p, 'bar') + 0.1), cue(p, 'bar', cue(p, 'bar', cue(p, 'bar') + 0.1) + 0.1)];
  pl(0.2, () => { s5Grad(['#5fb8f0', '#a8dcff', '#f2f8ff']); for (const x of [100, 980]) n3Column(x, 1150, 700, 0.9, '#f6f6f0'); });
  pl(1, () => {
    s3Floor(1300, '#f2ead8', '#d8ccb8', { tiles: true });
    for (let i = 0; i < 2; i++) { const x = [790, 960][i]; hum(x, G, 0.82, P_(N3.greek(i), { focus: i === 0 ? 'gk' : null, eyes: 'open', mouth: 'wavy', brows: 0.5, arms: ['down', [2.6, 1.2 + Math.sin(lt * 12 + i) * 0.2]], flip: true }));
      for (let k = 0; k < 2; k++) { const u = mod(lt * 0.9 + k / 2 + i * 0.3, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); cbText('?', x - 40 + k * 70, 540 - u * 120, 70, { color: '#e0403a' }); ctx.restore(); } }
    hum(360, G + 20, 0.96, P_(N3.barbara, { focus: 'bar', eyes: 'happy', mouth: tk(lt, 0.5, 8), arms: [[2.0 + Math.sin(lt * 8) * 0.5, 0.6], [1.6 + Math.cos(lt * 7) * 0.5, 0.4]], jump: hop1(lt, 8, 8) }));
    if (lt < tb[0] - 0.1) n3Bubble(420, 660, '@#%&!', EZ.back(clamp(lt / 0.25)), { size: 60, tail: -1 });
    tb.forEach((t, k) => { if (lt > t - 0.05) n3Bubble(250 + k * 200, 640 + k * 70, 'BAR!', EZ.back(clamp((lt - t + 0.05) / 0.2)), { size: 70, c: ['#ffd23f', '#ff9f43', '#ff5f7f'][k], rot: -0.1 + k * 0.1, tail: -1 }); });
  });
  sign('BÁRBARA', '= ESTRANGEIRA', lt, -1);
});
