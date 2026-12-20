// =====================================================================
//  «Se você fosse… Neymar» — THE FIRST 15 SECONDS, redrawn (loaded after parts 1–2, so these win): every panel is a
//  full illustration with layers (foreground / him / background), its own action and a camera hit (shake, flash,
//  speed lines) so the opening never sits still.
// =====================================================================
// fans in silhouette in the foreground, waving flags / phones (screen-bottom band)
function nyFrontFans(lt, cols = ['#ffd23f', '#1f8a4a'], dark = 0.85) {
  for (let i = 0; i < 9; i++) { const x = -80 + i * 150, y = 1720 + (i % 2) * 40, j = Math.abs(Math.sin(lt * 7 + i)) * 26;
    ctx.save(); ctx.globalAlpha = dark; cbShape(cbP.ell(x, y - 220 - j, 52, 60), '#0c0c12', { flat: true, shade: 0, lw: 0 }); cbShape(cbP.rr(x - 90, y - 170 - j, 180, 400, 60), '#0c0c12', { flat: true, shade: 0, lw: 0 });
    const ax = x + (i % 2 ? 70 : -70), ay = y - 300 - j; cbLine([[x + (i % 2 ? 50 : -50), y - 150 - j], [ax, ay]], { w: 30, c: '#0c0c12' }); ctx.restore();
    if (i % 3 === 0) { const sw2 = Math.sin(lt * 6 + i) * 0.4; ctx.save(); ctx.translate(ax, ay); ctx.rotate(sw2); cbLine([[0, 0], [0, -200]], { w: 6, c: '#2a2a2a' }); cbShape(cbP.smooth([[0, -200], [150, -190 + Math.sin(lt * 9 + i) * 14], [140, -110], [0, -110]]), cols[i % cols.length], { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
    else if (i % 3 === 1) { cbShape(cbP.rr(ax - 26, ay - 50, 52, 90, 10), '#14141a', { flat: true, shade: 0, lw: 3 }); if (mod(lt * 2 + i * 0.3, 1) < 0.12) cbGlow(ax, ay - 10, 90, '#ffffff', 0.9); } }
}
// a flare / smoke column (pyro) at the side of the pitch
function nyFlare(x, y, lt, c = '#ff4a2a') { s5Smoke(x, y - 60, lt, 7, 1.6, '#c8c0d0', 0.45); cbFlame(x, y, 1.4, 1, Math.sin(lt * 5) * 0.2, 3); cbGlow(x, y - 40, 260, c, 0.45); s5Embers(lt, x, y - 40, 160, 12, '#ffb43a'); }
// the reaper (a cartoon, not gory): a black cloak, a skull face in the hood, a scythe
function nyReaper(x, y, s, lt, swing = 0, fall = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(fall * 1.3); ctx.scale(s, s);
  cbShape(cbP.smooth([[-150, 0], [-120, -300], [-90, -560], [0, -640], [90, -560], [120, -300], [150, 0], [60, -20], [0, 10], [-60, -20]]), '#16141c', { bb: [-640, 0], shade: 10, lw: 6 });
  cbShape(cbP.ell(0, -520, 70, 80), '#08080c', { flat: true, shade: 0, lw: 4 }); cbSkull(0, -520, 0.9);
  ctx.save(); ctx.translate(90, -380); ctx.rotate(-0.4 + swing * 1.4); cbLine([[0, 0], [0, -420]], { w: 14, c: '#6a4a2a' }); cbShape(cbP.smooth([[0, -420], [-260, -400], [-330, -300], [-190, -360], [0, -380]]), '#c8ccd4', { bb: [-420, -300], shade: 6, lw: 5 }); ctx.restore();
  ctx.restore(); }
// a family car seen from the front at night: headlights with beams, wipers sweeping, three faces through the windscreen
function nyCarFront(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  for (const sx of [-1, 1]) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(sx * 145, -150, 10, sx * 145, -150, 900); g.addColorStop(0, 'rgba(255,246,200,0.55)'); g.addColorStop(1, 'rgba(255,246,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx * 145, -150); ctx.lineTo(sx * 145 + sx * 700, 600); ctx.lineTo(sx * 145 - sx * 300, 700); ctx.closePath(); ctx.fill(); ctx.restore(); }
  cbCar(0, 0, 1, { color: o.color || '#c8402a', lit: true });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-122, -320, 244, 96, [46, 46, 6, 6]); ctx.clip();
  for (const [fx2, c, r] of [[-60, '#c48558', 26], [10, '#d79a6e', 24], [70, '#f2f2ec', 16]]) cbShape(cbP.ell(fx2, -250, r, r), c, { flat: true, shade: 0, lw: 3 });
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#bfe4ff'; ctx.fillRect(-130, -330, 260, 110); ctx.restore();
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 40, -228); ctx.rotate(sd * (-0.2 - Math.abs(Math.sin(lt * 4)) * 1.2)); cbLine([[0, 0], [0, -100]], { w: 7, c: '#1b1b20' }); ctx.restore(); }
  ctx.restore();
  for (const sx of [-1, 1]) cbGlow(sx * 145, -150, 90, '#fff6c8', 0.9);
  ctx.restore(); }

// ---------------------------------------------------------------- HOOK «A sua vida… | se você fosse Neymar»
scene('hook', { fixed: true }, (p, lt) => {
  const P = p.panel, ls = PT(p), tN = cue(p, 'Neymar');
  if (P === 0) {   // night final: smoke, two flares, he sprints out of the light straight at us with the ball, the crowd's phones flashing
    ctx.save(); ctx.translate(shake(ls, 0.05, 10, 5), 0);
    setStadium(lt, { seed: 'h', flash: true, crowd: ['#ffd23f', '#1f8a4a', '#ffffff'] }); nyFlare(80, 1180, lt); nyFlare(1000, 1180, lt, '#ffd23f');
    for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45 + Math.sin(lt * 1.5 + i) * 0.15; cbRays(540, -300, 240, 2600, a, 0.07); }
    const k = EZ.i2(clamp(ls / 1.5)); nyDribble(540 + Math.sin(ls * 4) * 40, G + lerp(-60, 160, k), lerp(0.6, 1.45, k), NEY, lt, { mouth: 'grin' });
    speedLines(lt, 0.12 + k * 0.2, '#ffffff'); nyFrontFans(lt); epGrade('#2a50c0', 0.16, 0.5); ctx.restore();
    flashPop(ls, 0);
  } else {   // the name: he stops, kisses the badge and points to the sky; photographers' flashes, gold spotlights sweeping, his name slams in
    ctx.save(); ctx.translate(shake(lt, tN + 0.05, 16, 6), 0);
    setStadium(lt, { seed: 'h2', flash: true, crowd: ['#ffd23f', '#1f8a4a', '#ffffff', '#1f4fb0'], confetti: true });
    for (let i = 0; i < 2; i++) { const a = Math.sin(lt * 1.6 + i * 2) * 0.5; cbRays(i ? 1100 : -20, -200, 360, 2600, a + (i ? 0.35 : -0.35), 0.12); }
    const pt = ls, kiss = pt < 0.9;
    hum(540, G + 40, 1.12, N2(NEY, { arms: kiss ? [[1.0, -2.6], [2.0, -2.4]] : [[2.9 + sw(lt, 6, 0.08), 0.1], [0.7, -2.2]], lean: kiss ? 0.1 : -0.12 + sw(lt, 4, 0.04), mouth: kiss ? 'o' : 'smile', eyes: kiss ? 'closed' : 'happy', look: 0.1, jump: hopM(pt, 0.9, 40, 0.35) }));
    for (let i = 0; i < 4; i++) hum([40, 210, 870, 1040][i], G + 330, 0.9, P2(PEOPLE(i), { arms: ['hold', 'hold'], lean: sw(lt, 5, 0.06, i), eyes: 'open', mouth: 'o', flip: i > 1, focus: null, noShadow: true, hold: (hx, hy) => cbCamera(hx, hy - 30, 0.6, { flash: mod(lt * 2.6 + i * 0.27, 1) < 0.14 ? 1 : 0 }) }));
    ctx.restore(); speedLines(lt, 0.15, '#ffd23f'); flashPop(lt, tN); fx(() => nameCard('NEYMAR JR', 540, 520, 1.1, inK(lt, tN - 0.05, 0.3), { rot: -0.03 }));
  }
});
// ---------------------------------------------------------------- «Você vai ser o jogador mais caro da história… | e mesmo assim, vai terminar chorando | num gramado dos Estados Unidos»
scene('promessa', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the transfer-record chart: the bars climb, then his bar shoots through the top of the frame; he rides the money up, bills raining
    s5Grad(['#06102a', '#12204a', '#1f8a4a'], -300, 2200); cbRays(540, 1500, 1500, 2200, 0, 0.12);
    const bars = [['RONALDO', 94], ['POGBA', 105], ['NEYMAR', 222]];
    bars.forEach(([n, v], i) => { const x = 200 + i * 340, k = EZ.o3(clamp((ls - i * 0.15) / 0.6)), h = (i === 2 ? lerp(0, 560, EZ.i2(clamp((ls - 0.35) / 0.8))) : v * 2.4 * k);
      cbShape(cbP.rr(x - 140, 1200 - h, 280, h + 10, 20), i === 2 ? '#ffd23f' : '#5a6a8a', { bb: [1380 - h, 1380], shade: 8, lw: 6 });
      cbText(n, x, 1260, 52, { color: '#ffffff' }); if (i < 2) cbText('€' + v + ' mi', x, 1200 - h - 30, 52, { color: '#cfe0ff' }); });
    const hb = lerp(0, 560, EZ.i2(clamp((ls - 0.35) / 0.8)));
    hum(880, 1200 - hb + 10, 0.6, N2(NEY_PSG, { arms: [armWave(lt, 12), armWave(lt, 12, 2)], lean: sw(lt, 6, 0.1), mouth: 'grin', eyes: 'happy', noShadow: true }));
    fx(() => { for (let i = 0; i < 18; i++) { const R = RNG('eu' + i), u = mod(lt * 0.6 + R.r(0, 1), 1); cbBill(R.r(40, 1040), lerp(-100, 1900, u), 1.1, lt * R.r(-2, 2)); } });
    epBig('€ 222 MILHÕES', 540, 380, 80, inK(ls, 0.7, 0.3), '#1f8a4a', 'O MAIS CARO DA HISTÓRIA'); focusAt(540, 960, 1, 'FIX');
  } else if (P === 1) {   // flash-forward: the floodlights switch off one by one, rain starts, he walks with the head down
    const off = Math.floor(ls / 0.3); setStadium(lt, { seed: 'us', crowd: ['#3a4256', '#ffffff', '#d4202e', '#1f3a8a'], calm: true, stand: '#2a2f3e', board: 'BRA 1 × 2 NOR', boardC: '#ffffff', lights: off < 3, rain: true });
    fx(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(4,8,20,${Math.min(0.55, off * 0.12)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); });
    cbSpot(540, -200, 0.6);
    hum(lerp(380, 620, clamp(ls / 1.8)), G + 40, 1.08, N2(NEY, { walk: 0.6, arms: [[0.3, -0.4], armFace], lean: 0.16 + sw(lt, 2, 0.03), mouth: 'frown', eyes: 'teary', look: -0.3 }));
    epCard('MESMO ASSIM…', 540, 500, 62, pin(p), '#1b1b20', '#ffd23f'); epGrade('#3050a0', 0.3, 0.65);
  } else {   // on his knees under one cone of light, rain on the pitch, US flags waving, the camera creeps in
    setStadium(lt, { seed: 'us2', crowd: ['#3a4256', '#ffffff', '#d4202e', '#1f3a8a'], calm: true, stand: '#2a2f3e', rain: true, lights: false, flags: (top) => { cbFlagUS(300, top + 140, 0.9); cbFlagUS(820, top + 220, 0.7); } });
    fx(() => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(4,8,20,0.45)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); cbSpot(540, -200, 1.0); epPool(540, 1440, 360, 90, 'rgba(255,250,220,0.35)');
    nyKneel(540, G + 40, 1.1, N2(NEY, { arms: [armFace, [1.6 + sw(lt, 6, 0.2), -2.4]], lean: 0.12 + sw(lt, 5, 0.05), mouth: 'frown', eyes: 'teary' }));
    cbDrops(300, 800, 1440, lt, 10); epCard('CHORANDO', 540, 500, 66, pin(p), '#1b1b20', '#ffffff'); epGrade('#2040a0', 0.3, 0.7);
  }
});
// ---------------------------------------------------------------- «Mas antes de driblar qualquer zagueiro, | você dribla a morte»
scene('dribla', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the rainbow flick on the beach: the ball arcs over the defender's head, he spins round and falls in the sand
    setSaoVicente(lt); const u = clamp(ls / 0.9), fall = EZ.io(clamp((ls - 0.6) / 0.5));
    for (let i = 0; i < 4; i++) hum(90 + i * 300, G - 330, 0.38, P2(KIDS_M(i), { arms: [armPump(lt, 9, i), armPump(lt, 9, i + 1)], mouth: 'shout', eyes: 'happy', focus: null, noShadow: true, jump: -Math.abs(Math.sin(lt * 6 + i)) * 24 }));
    hum(620, G + 40, 1.0, N2(RIVAL(1, '#d4202e', '#ffffff'), { arms: [[2.4, 0.4], [2.2, 0.6]], lean: lerp(0, -0.9, fall) + Math.sin(ls * 9) * 0.15 * (1 - fall), mouth: 'o', eyes: 'wide', flip: mod(ls * 3, 1) < 0.5 && fall < 1, look: -0.4, focus: null }));
    hum(lerp(260, 820, u), G + 50, 1.0, N2(NEY_BR14, { walk: 1.4, run: true, arms: [armRun(lt, 0), [2.4, 0.3]], lean: 0.1, mouth: 'grin', eyes: 'open', look: 0.3 }));
    const bu = clamp((ls - 0.1) / 0.8); cbBall(lerp(300, 900, bu), G - 60 - Math.sin(bu * Math.PI) * 520, 30, lt * 12);
    ctx.save(); ctx.setLineDash([14, 14]); ctx.globalAlpha = 0.5; cbLine([[300, G - 60], [600, G - 580], [900, G - 60]], { w: 6, c: '#ffffff', curve: true }); ctx.restore();
    if (fall > 0.9) s5Smoke(620, G + 30, lt, 4, 0.8, '#f2d4a0', 0.6);
    epCard('LAMBRETA', 540, 500, 66, inK(ls, 0.3, 0.3), '#ffd23f');
  } else {   // death comes for the baby in the crib: the reaper swings — the crib rolls aside, the scythe misses, the baby laughs
    s5Grad(['#06080e', '#141826', '#262a3c']); lRoom('#1a1c28', '#2a2228', { pattern: 'panel', fy: 1260 }); epWindow(680, 260, 260, 320, skyNight, { shaft: false });
    const tF = 0.55, light = ls > tF && ls < tF + 0.1; if (light) flashOver(lt, lt - 0.01, 0.1, 0.7, '200,220,255');
    const sw3 = EZ.io(clamp((ls - 0.25) / 0.35)), cx = lerp(600, 230, EZ.o3(clamp((ls - 0.4) / 0.35)));
    ctx.save(); ctx.translate(shake(ls, tF, 18, 7), 0);
    nyReaper(780, G + 40, 0.95, lt, sw3, EZ.io(clamp((ls - 0.9) / 0.5)) * 0.6);
    ctx.save(); ctx.translate(cx, G - 40); ctx.rotate(Math.sin(ls * 20) * 0.04 * (ls < 0.8 ? 1 : 0)); cbCrib(0, 0, 1.3, true); ctx.restore();
    if (ls > tF) { cbStamp('ERROU!', 660, 860, 54, inK(ls, tF, 0.2), '#ffd23f', 0.15); cbSparks(560, 1000, lt, tF, 12); }
    ctx.restore();
    if (ls > 0.8) cbHearts(cx, 1000, lt, 4); focusAt(560, 960, 1, 'FIX');
    stamp('DRIBLA A MORTE', 540, 500, 74, ls, 0.6, '#e0403a');
  }
});
// ---------------------------------------------------------------- «com quatro meses, o carro da sua família | derrapa na serra»
scene('serra', { z1: 0.9, z2: 1.2, ty: 920 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // headlights coming at us out of the fog, wipers sweeping, the three of them through the windscreen; a lightning bolt
    setSerra(lt); const k = EZ.i2(clamp(ls / 1.7)); if (mod(ls, 1.2) > 0.9 && mod(ls, 1.2) < 0.96) flashOver(lt, lt - 0.01, 0.12, 0.6, '210,225,255');
    nyCarFront(540 + Math.sin(ls * 2) * 30, lerp(1180, 1400, k), lerp(0.75, 1.5, k), lt);
    epCard('4 MESES', 540, 500, 66, pin(p), '#ffd23f'); focusAt(540, 1150, 1, 'FIX');
  } else if (P === 2) {   // morning after: mum lifts the baby up, both laughing; the crumpled car behind, birds
    s5Grad(['#9ac8ec', '#cfe4f4', '#f4ead8']); s5Sun(900, 260, 90, lt); s5Clouds(lt, 260, 3, 0.8); s5Ground(1240, '#7a8a6a', '#5a6a4a', {}); nyCarSide(900, 1240, 0.8, 0.5, lt); s5Smoke(900, 1100, lt, 4, 0.7, '#d8d8d8', 0.35);
    hum(580, G + 40, 1.05, P2(NMAE, { arms: [[2.6 + sw(lt, 4, 0.12), 0.3], [2.6 + sw(lt, 4, 0.12), 0.3]], lean: -0.08 + sw(lt, 3, 0.05), mouth: 'smile', eyes: 'happy', jump: hopM(ls, 0.2, 30, 0.4), hold: (hx, hy) => { hum(hx - 20, hy + 120 + Math.sin(lt * 6) * 8, 0.42, N2(NEY_BABY, { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'smile', noShadow: true })); } }));
    hum(170, G + 60, 0.95, P2(NPAI, { arms: [armHead, [2.2 + sw(lt, 6, 0.2), 0.4]], lean: sw(lt, 4, 0.06), mouth: 'smile', eyes: 'happy', look: 0.4 }));
    cbHearts(540, 700, lt, 5); epCard('SEM UM ARRANHÃO', 540, 500, 62, pin(p), '#ffd23f');
  } else if (P === 1) {   // the skid: the car spins on the wet curve, tyre smoke, sparks on the rail, a hard white flash and a shake
    const u = clamp(ls / 1.3), hit = 1.0; ctx.save(); ctx.translate(shake(ls, hit, 26, 6), shake(ls, hit, 12, 6));
    setSerra(lt, { flash: [ls, hit] }); s5Smoke(lerp(-100, 640, u) - 120, 1280, lt, 6, 1.4, '#c8ccd4', 0.55);
    nyCarSide(lerp(-100, 640, EZ.o3(u)), lerp(1240, 1330, u), 1.15, Math.sin(u * 9) * 0.35 + u * 0.6, lt);
    if (ls > hit - 0.1) cbSparks(820, 1180, lt, hit - 0.1, 14);
    ctx.restore(); speedLines(lt, 0.18); epCard('DERRAPA NA SERRA', 540, 500, 60, pin(p), '#e0403a', '#ffffff');
    if (ls > hit) flashOver(ls, hit, 0.18, 0.85);
  }
});
