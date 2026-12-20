// =====================================================================
//  SCENES «Se você fosse… Neymar» — part 1: hook → promise → the crash → Real Madrid / Santos → father at 19 →
//  2014 → the 6–1. Every panel is ONE new picture (1.3–2 s on the words) and the characters always DO something
//  with the whole body (lean, twist, arms) — a fast documentary. lt = since the action began; PT(p) = since the panel.
// =====================================================================
const sw = (lt, sp = 3, a = 0.05, ph = 0) => Math.sin(lt * sp + ph) * a;          // a torso sway (P.lean)
const armWave = (lt, sp = 9, ph = 0) => [2.2 + Math.sin(lt * sp + ph) * 0.35, 0.5 + Math.sin(lt * sp * 1.3 + ph) * 0.4];
const armPump = (lt, sp = 10, ph = 0) => [2.6 + Math.sin(lt * sp + ph) * 0.25, 0.2];
const armRun = (lt, side, sp = 9) => [0.5 + Math.sin(lt * sp + (side ? Math.PI : 0)) * 0.7, -1.2];
const armFace = [1.9, -2.6];   // a hand to the face (crying)
const armHead = [2.9, -2.2];   // hands on the head
// kneeling on the grass: the figure is lowered by a shin length and clipped at the ground; the feet show behind the knees
function nyKneel(x, y, s, P) {
  cbFloorShadow(x, y, 150 * s, 26 * s, 0.4);
  for (const sd of [-1, 1]) cbShape(cbP.ell(x + sd * 70 * s, y - 14 * s, 34 * s, 16 * s), P.boots || '#f2f2f0', { flat: true, shade: 0, lw: 3 });
  ctx.save(); ctx.beginPath(); ctx.rect(-3000, -4000, 8000, 4000 + y - 2); ctx.clip(); hum(x, y + 159 * s, s, { ...P, noShadow: true }); ctx.restore();
  for (const sd of [-1, 1]) cbShape(cbP.ell(x + sd * 42 * s, y - 4 * s, 30 * s, 14 * s), P.shorts ? NSK : (P.pants || '#2a2f3a'), { flat: true, shade: 0, lw: 3 });
}
// a running player with the ball at his feet
function nyDribble(x, y, s, P, lt, o = {}) {
  hum(x, y, s, N2(P, { walk: o.walk ?? 1.6, run: true, lean: (o.dir || 1) * 0.12 + sw(lt, 6, 0.03), arms: [armRun(lt, 0), armRun(lt, 1)], eyes: o.eyes || 'open', mouth: o.mouth || 'smirk', flip: o.flip, look: o.look ?? 0.3 }));
  const bx = x + (o.dir || 1) * 95 * s + Math.sin(lt * 10) * 12 * s, by = y - 30 * s - Math.abs(Math.sin(lt * 10)) * 26 * s; cbBall(bx, by, 30 * s, lt * 8);
}
// a goal moment: the ball flies into the net
function nyShotGoal(lt, t0, P, o = {}) {
  setStadium(lt, o.st || {}); nyGoal(540, 1160, 1.2, clamp((lt - t0 - 0.35) / 0.2));
  const u = clamp((lt - t0) / 0.4); cbBall(lerp(o.bx ?? 300, o.tx ?? 700, EZ.o3(u)), lerp(1500, 820, EZ.o3(u)) + Math.sin(u * Math.PI) * -60, 38, lt * 14);
  if (o.keeper !== false) nyKeeper(380, 1240, 0.85, EZ.io(clamp((lt - t0 - 0.1) / 0.4)), o.keeperP);
  if (lt > t0 + 0.4) { flashOver(lt, t0 + 0.4, 0.15, 0.5); epBig(o.label || 'GOL!', 540, 470, 120, inK(lt, t0 + 0.4, 0.3), '#1f8a4a'); }
}
// a skidding car seen from the side
function nyCarSide(x, y, s, rot, lt) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.smooth([[-260, -20], [-250, -110], [-120, -130], [-60, -210], [120, -210], [200, -120], [270, -100], [280, -20]]), '#c8402a', { bb: [-210, -20], shade: 8 });
  for (const wx of [-60, 30, 120]) cbShape(cbP.rr(wx - 40, -196, 80, 66, 10), '#9ac8e8', { flat: true, shade: 0, lw: 4 });
  for (const wx of [-160, 170]) { cbShape(cbP.ell(wx, -10, 56, 56), '#1b1b20', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(wx, -10, 24, 24), '#9aa2ae', { flat: true, shade: 0, lw: 3 }); }
  cbGlow(280, -80, 160, '#fff2b0', 0.7); ctx.restore(); }

// ---------------------------------------------------------------- HOOK «A sua vida… | se você fosse | Neymar»
scene('hook', { fixed: true }, (p, lt) => {
  const P = p.panel, ls = PT(p), tN = cue(p, 'Neymar');
  if (P === 0) {   // night stadium, he runs out of the tunnel towards us, flashes everywhere
    setStadium(lt, { seed: 'h', flash: true, crowd: ['#ffd23f', '#1f8a4a', '#ffffff'] }); const k = EZ.o3(clamp(ls / 0.9));
    nyDribble(lerp(220, 560, k), G + 60, lerp(0.85, 1.12, k), NEY, lt);
    epGrade('#3060c0', 0.15, 0.5);
  } else if (P === 99) {   // (unused) a crowd of photographers, he turns to them with his arms open
    setTunnel(lt); for (let i = 0; i < 4; i++) hum([90, 260, 820, 990][i], G + 80, 0.82, P2(PEOPLE(i), { arms: ['hold', 'hold'], lean: sw(lt, 5, 0.06, i), eyes: 'open', mouth: 'o', flip: i > 1, focus: null, hold: (hx, hy) => cbCamera(hx, hy - 30, 0.55, { flash: mod(lt * 2.4 + i * 0.3, 1) < 0.14 ? 1 : 0 }) }));
    hum(540, G + 40, 1.08, N2(NEY, { arms: [[2.1 + sw(lt, 4, 0.2), 0.3], [2.1 + sw(lt, 4, 0.2, 1), 0.3]], lean: sw(lt, 2.5, 0.05), mouth: 'smile', eyes: 'happy' }));
  } else {   // the name card, gold light, the nº 10 turned
    s5Grad(['#0a0c18', '#16203c', '#1f8a4a'], -400, 2000); cbRays(540, 200, 1300, 1900, 0, 0.14);
    hum(540, G + 20, 1.1, N2(NEY, { arms: [[2.5 + sw(lt, 7, 0.15), 0.4], [0.6, -2.3]], lean: -0.06 + sw(lt, 3, 0.04), mouth: 'smile', eyes: 'happy', look: 0.2 }));
    flashPop(ls, 0); speedLines(lt, 0.18, '#ffd23f'); fx(() => nameCard('NEYMAR JR', 540, 520, 1.05, inK(lt, tN - 0.05, 0.3), { rot: -0.03 }));
  }
});
// ---------------------------------------------------------------- «Você vai ser o jogador mais caro da história… | e mesmo assim, vai terminar chorando | num gramado dos Estados Unidos»
scene('promessa', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, k = pin(p), ls = PT(p);
  if (P === 0) {   // he dives into a pile of euros, bills raining
    setParisBoard(lt); cbMoneyStack(260, G + 20, 1.6, 6, 1); cbMoneyStack(820, G + 20, 1.6, 6, 1);
    hum(540, G + 30 + hopM(ls, 0.2, 60, 0.5), 1.05, N2(NEY_PSG, { arms: [armWave(lt, 10), armWave(lt, 10, 2)], lean: sw(lt, 5, 0.08), mouth: 'smile', eyes: 'happy' }));
    fx(() => { for (let i = 0; i < 14; i++) { const R = RNG('eu' + i), u = mod(lt * 0.5 + R.r(0, 1), 1); cbBill(R.r(40, 1040), lerp(-100, 1900, u), 1.1, lt * R.r(-2, 2)); } });
    epCard('O MAIS CARO DA HISTÓRIA', 540, 500, 54, k, '#ffd23f');
  } else if (P === 1) {   // a flash-forward: he walks on the pitch with the head down
    setStadium(lt, { seed: 'us', crowd: ['#3a4256', '#ffffff', '#d4202e', '#1f3a8a'], calm: true, stand: '#2a2f3e', board: 'BRA 1 × 2 NOR', boardC: '#ffffff' });
    hum(lerp(380, 620, clamp(ls / 1.6)), G + 40, 1.05, N2(NEY, { walk: 0.6, arms: [[0.3, -0.4], armFace], lean: 0.14, mouth: 'frown', eyes: 'teary', look: -0.3 }));
    epCard('MESMO ASSIM…', 540, 500, 60, k, '#1b1b20', '#ffd23f'); epGrade('#3050a0', 0.25, 0.6);
  } else {   // on his knees in the US stadium, a US flag in the stands
    setStadium(lt, { seed: 'us2', crowd: ['#3a4256', '#ffffff', '#d4202e', '#1f3a8a'], calm: true, stand: '#2a2f3e', flags: (top) => { cbFlagUS(300, top + 140, 0.9); cbFlagUS(820, top + 220, 0.7); } });
    nyKneel(540, G + 40, 1.05, N2(NEY, { arms: [armFace, [1.6 + sw(lt, 6, 0.2), -2.4]], lean: 0.12 + sw(lt, 5, 0.05), mouth: 'frown', eyes: 'teary' }));
    epCard('CHORANDO', 540, 500, 64, k, '#1b1b20', '#ffffff'); epGrade('#2040a0', 0.3, 0.65);
  }
});
// ---------------------------------------------------------------- «Mas antes de driblar qualquer zagueiro, | você dribla a morte»
scene('dribla', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a street pitch: he leaves a defender on the floor
    setSaoVicente(lt); const u = clamp(ls / 1.3);
    hum(lerp(760, 640, u), G + 40, 1.0, N2(RIVAL(1, '#d4202e', '#ffffff'), { arms: [[1.6, 0.2], [2.2, 0.6]], lean: lerp(0, -0.9, EZ.io(clamp((ls - 0.5) / 0.5))), mouth: 'o', eyes: 'wide', flip: true, focus: null }));
    nyDribble(lerp(160, 820, u), G + 60, 1.0, NEY_BR14, lt); epCard('QUALQUER ZAGUEIRO', 540, 500, 54, pin(p), '#ffd23f');
  } else {   // a dark sky with lightning: «DRIBLA A MORTE» stamped, the shadow of a scythe passing by a cradle
    s5Grad(['#06080e', '#141826', '#262a3c']); if (mod(lt * 0.9, 1) < 0.06) flashOver(lt, lt - 0.01, 0.1, 0.6, '200,220,255');
    cbCrib(540, G - 60, 1.4, true); ctx.save(); ctx.globalAlpha = 0.45; ctx.translate(lerp(1000, 80, clamp(ls / 1.4)), 760); ctx.rotate(-0.4); cbShape(cbP.smooth([[0, 0], [-160, -60], [-300, 20], [-140, -10]]), '#0a0a10', { flat: true, shade: 0, lw: 0 }); cbLine([[-10, -10], [80, 520]], { w: 14, c: '#0a0a10' }); ctx.restore();
    stamp('DRIBLA A MORTE', 540, 460, 74, PT(p), 0.3, '#e0403a');
  }
});
// ---------------------------------------------------------------- «com quatro meses, | o carro da sua família derrapa na serra | Você sai sem um arranhão»
scene('serra', { z1: 0.9, z2: 1.2, ty: 920 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // night, rain: the family car climbs the mountain road, wipers going, the baby asleep in the back window
    setSerra(lt); nyCarSide(lerp(200, 600, clamp(ls / 1.8)), 1290, 1.15, -0.03 + Math.sin(lt * 9) * 0.01, lt);
    ctx.save(); ctx.translate(lerp(200, 600, clamp(ls / 1.8)), 1290); ctx.scale(1.15, 1.15); cbShape(cbP.ell(-60, -170, 22, 22), '#c48558', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(30, -170, 22, 22), '#d79a6e', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(120, -160, 14, 14), '#c9875a', { flat: true, shade: 0, lw: 2 }); ctx.restore();
    epCard('4 MESES', 540, 500, 64, pin(p), '#ffd23f'); focusAt(540, 1150, 260, 'car');
  } else if (P === 1) {   // the car skids on the wet curve
    const u = clamp(ls / 1.5); setSerra(lt, { flash: [ls, 0.5] }); nyCarSide(lerp(-100, 700, u), lerp(1240, 1330, u), 1.1, Math.sin(u * 7) * 0.25 + u * 0.4, lt);
    epCard('DERRAPA NA SERRA', 540, 500, 60, pin(p), '#e0403a', '#ffffff'); speedLines(lt, 0.15);
  } else {   // morning: mum lifts the baby up, smiling; the crumpled car behind
    s5Grad(['#9ac8ec', '#cfe4f4', '#f4ead8']); s5Sun(900, 260, 90, lt); s5Ground(1240, '#7a8a6a', '#5a6a4a', {}); nyCarSide(900, 1240, 0.8, 0.5, lt);
    hum(500, G + 40, 1.05, P2(NMAE, { arms: [[2.6 + sw(lt, 4, 0.12), 0.3], [2.6 + sw(lt, 4, 0.12), 0.3]], lean: -0.08 + sw(lt, 3, 0.04), mouth: 'smile', eyes: 'happy', hold: (hx, hy) => { hum(hx - 20, hy + 120, 0.42, N2(NEY_BABY, { arms: ['cheer', 'cheer'], eyes: 'happy', mouth: 'smile', noShadow: true })); } }));
    epCard('SEM UM ARRANHÃO', 540, 500, 60, pin(p), '#ffd23f');
  }
});
// ---------------------------------------------------------------- «Aos catorze, o Real Madrid te quer. | Mas o Santos faz pro seu pai uma oferta… | e você fica»
scene('madrid', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // a training pitch in Madrid: the kid juggles, a scout in white applauds
    setStadium(lt, { night: false, seed: 'rm', small: true, crowd: ['#ffffff', '#f4f4f2', '#7a3aa8'], calm: true, lights: false, ads: ['#f4f4f2', '#7a3aa8'] });
    const j = Math.abs(Math.sin(lt * 6)); hum(420, G + 40, 0.95, N2(NEY_KID, { arms: [[1.2 + j * 0.4, -0.4], [1.2 + j * 0.4, -0.4]], lean: sw(lt, 6, 0.08), mouth: 'smile', eyes: 'open', look: 0.2 })); cbBall(460, G - 80 - j * 260, 32, lt * 9);
    hum(820, G + 40, 1.0, P2(RMADRID, { arms: [[1.4 + Math.abs(Math.sin(lt * 12)) * 0.4, -1.8], [1.4 + Math.abs(Math.sin(lt * 12)) * 0.4, -1.8]], lean: sw(lt, 6, 0.05), mouth: 'smile', eyes: 'happy', flip: true, look: -0.3 }));
    epCard('REAL MADRID', 540, 500, 64, pin(p), '#ffffff', '#7a3aa8');
  } else if (P === 1 || P === 2) {   // an office in Santos: the director slides a fat envelope, the dad leans in, eyes wide
    lRoom('#e8e0d0', '#6a4a32', { pattern: 'panel', fy: 1240 }); cbFlagBR(860, 380, 0.5); cbTable(1180, 80, 1000, '#5a3a26');
    hum(230, G + 40, 1.0, P2(SANTOS_DIR, { arms: [[1.0, -0.2], 'hip'], lean: 0.12 + sw(lt, 4, 0.03), mouth: 'smirk', eyes: 'open', look: 0.4 }));
    hum(820, G + 40, 1.0, P2(NPAI, P === 2 ? { arms: [[1.3, -0.6], armHead], lean: -0.14 + sw(lt, 5, 0.04), mouth: 'o', eyes: 'wide', flip: true, look: -0.4 } : { arms: [[0.6, -2.2], [1.1 + sw(lt, 6, 0.2), -1.6]], lean: 0.06 + sw(lt, 3, 0.04), mouth: 'flat', eyes: 'open', flip: true, look: -0.4 }));
    const u = P === 2 ? EZ.o3(clamp(ls / 0.6)) : 0; if (P === 2) { ctx.save(); ctx.translate(lerp(300, 560, u), 1150); ctx.rotate(-0.1); cbShape(cbP.rr(-110, -60, 220, 120, 10), '#e8d2a0', { bb: [-60, 60], shade: 5, lw: 5 }); for (let i = 0; i < 3; i++) cbBill(-40 + i * 30, -70, 0.7, -0.2 + i * 0.1); ctx.restore(); cbRealRain(lt, 12, 'st'); }
    epCard(P === 2 ? 'A OFERTA' : 'SANTOS', 540, 500, 64, pin(p), P === 2 ? '#ffd23f' : '#1b1b20', P === 2 ? CB.line : '#ffffff');
  } else {   // at the Vila gate the kid jumps into his dad's arms
    s5Grad(['#9ac8ec', '#d4eaf6']); s5Clouds(lt, 200, 3, 0.8); cbShape(cbP.rr(-200, 500, 1480, 760, 0), '#f4f4f2', { bb: [500, 1260], shade: 8 }); for (let k = 0; k < 8; k++) cbShape(cbP.rr(-160 + k * 190, 560, 150, 60, 4), '#1b1b20', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(340, 760, 400, 500, 20), '#1b1b20', { flat: true, shade: 0, lw: 5 }); for (let x = 360; x < 740; x += 40) cbLine([[x, 770], [x, 1250]], { w: 6, c: '#5a5f68' });
    s5Ground(1240, '#9a9890', '#7a7870', {});
    hum(560, G + 40, 1.02, P2(NPAI, { arms: [[2.3 + sw(lt, 4, 0.1), 0.5], [2.3 + sw(lt, 4, 0.1, 1), 0.5]], lean: -0.06 + sw(lt, 3, 0.05), mouth: 'smile', eyes: 'happy' }));
    hum(500, G - 120 + hopM(ls, 0.05, 80, 0.5), 0.8, N2(NEY_KID, { arms: ['cheer', 'cheer'], mouth: 'smile', eyes: 'happy', lean: sw(lt, 5, 0.06) }));
    epCard('VOCÊ FICA', 540, 500, 70, pin(p), '#1b1b20', '#ffffff');
  }
});
// ---------------------------------------------------------------- «Aos dezenove, você vira pai. | Do Davi Lucca. | Guarda esse nome.»
scene('pai', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p);
  if (P === 0) {   // the maternity: he holds the baby for the first time, rocking, the mohawk still there
    setMaternity(lt); hum(540, G + 40, 1.05, N2(NEY_SANTOS09, { cloth: { type: 'tunic', color: '#e8eef4', trim: '#9ac8e8' }, outfit: undefined, shorts: undefined, pants: '#2a2f3a', boots: '#f4f4f2',
      arms: ['hold', 'hold'], lean: sw(lt, 2.2, 0.1), mouth: 'smile', eyes: 'happy', look: -0.2, hold: (hx, hy) => { ctx.save(); ctx.translate(hx - 30, hy - 30); ctx.rotate(sw(lt, 2.2, 0.15)); cbShape(cbP.ell(0, 0, 70, 46), '#9ac8e8', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-30, -20, 30, 30), '#d9a275', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }));
    cbHearts(700, 600, lt, 5); epCard('PAI AOS 19', 540, 500, 64, pin(p), '#ffd23f');
  } else if (P === 1) {   // the name on a blue baby band, sparkles
    s5Grad(['#cfe4f4', '#9ac8e8']); for (let i = 0; i < 9; i++) cbStar(RNG('ds' + i).r(60, 1020), RNG('dt' + i).r(200, 1700), 16, '#ffffff');
    fx(() => { const k = inK(ls, 0, 0.35); if (k <= 0) return; ctx.save(); ctx.translate(540, 640); ctx.scale(k, k); ctx.rotate(-0.05 + Math.sin(lt * 2) * 0.03); cbShape(cbP.rr(-400, -120, 800, 240, 120), '#ffffff', { flat: true, shade: 0, lw: 8 }); cbText('DAVI LUCCA', 0, 34, 104, { color: '#2a6ab0' }); ctx.restore(); });
    focusAt(540, 960, 1, 'FIX');
    fx(() => { const k = inK(lt, cue(p, 'Guarda') - 0.05, 0.25); if (k <= 0) return; ctx.save(); ctx.translate(600, 1010); ctx.rotate(-0.08); ctx.scale(k * 0.9, k * 0.9); cbShape(cbP.rr(-300, -170, 600, 340, 10), '#ffe66a', { flat: true, shade: 0, lw: 6 }); cbText('GUARDA', 0, -30, 92, { color: CB.line, stroke: 0 }); cbText('ESSE NOME', 0, 80, 92, { color: '#e0403a', stroke: 0 }); ctx.restore(); });
  }
});
// ---------------------------------------------------------------- 2014 «Na Copa do Brasil, uma joelhada | quebra uma vértebra sua… | e você assiste de longe o sete a um. | Guarda esse número também.»
scene('copa14', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p), tJ = cue(p, 'joelhada');
  if (P === 0) {   // a sunny Brazil stadium, he jumps for the ball, the Colombian's knee hits his back
    setStadium(lt, { night: false, seed: 'br14', crowd: ['#ffd23f', '#1f8a4a', '#ffd23f', '#1f4fb0'] });
    const hit = clamp((lt - tJ) / 0.25); hum(400, G + 40 - Math.sin(clamp(ls / 0.8) * Math.PI) * 120, 1.05, N2(NEY_BR14, { arms: [[2.0 - hit, 0.4], [2.2 - hit, 0.3]], lean: lerp(-0.1, 0.5, hit), mouth: hit > 0 ? 'shout' : 'flat', eyes: hit > 0 ? 'closed' : 'open', look: 0.3 }));
    hum(lerp(960, 770, clamp(ls / 0.8)), G + 40 - Math.sin(clamp(ls / 0.8) * Math.PI) * 140, 1.02, N2(COLOMB, { arms: [[2.4, 0.3], [1.4, 0.2]], lean: -0.35, mouth: 'o', eyes: 'open', flip: true, focus: null }));
    if (lt > tJ) { flashOver(lt, tJ, 0.12, 0.6, '255,60,60'); cbStamp('CRACK', 760, 760, 60, inK(lt, tJ, 0.2)); }
    epCard('COPA 2014', 540, 500, 60, pin(p), '#1f8a4a', '#ffd23f');
  } else if (P === 1) {   // the X-ray: the third lumbar vertebra glows red; he is carried off on a stretcher
    s5Grad(['#0a1420', '#14243a']); nyXray(300, 900, 1.0, 'spine', inK(ls, 0.2, 0.3));
    ctx.save(); ctx.translate(780, 1260); cbShape(cbP.rr(-260, -40, 520, 60, 14), '#e8e8e8', { flat: true, shade: 0, lw: 4 }); ctx.restore();
    hum(780, G - 120, 0.7, N2(NEY_BR14, { arms: [armFace, [0.3, -0.3]], lean: -1.45, mouth: 'frown', eyes: 'teary', noShadow: true }));
    epCard('VÉRTEBRA QUEBRADA', 540, 500, 54, pin(p), '#e0403a', '#ffffff');
  } else if (P === 2) {   // at home in a back brace, he watches the TV: the score climbs to 7–1, he grabs his head
    setTVRoom(lt); const n = Math.min(7, Math.floor(ls / 0.22)); cbTV(540, 650, 0.95, lt, {}); fx(() => { ctx.save(); ctx.translate(540, 640); cbShape(cbP.rr(-250, -70, 500, 140, 16), '#14141a', { flat: true, shade: 0, lw: 5 }); cbText('BRA 1 × ' + n + ' ALE', 0, 24, 64, { color: '#ffffff', stroke: 0 }); ctx.restore(); });
    hum(540, G + 60, 1.0, N2(NEY_BR14, { cloth: { type: 'tunic', color: '#f4f4f0', trim: '#c8c8c8' }, outfit: undefined, shorts: undefined, pants: '#3a3f52', arms: [armHead, armHead], lean: sw(lt, 5, 0.1), mouth: 'o', eyes: 'wide', look: 0.1 }));
  } else {   // GUARDA ESSE NÚMERO: a giant 7×1 rolled on like a scoreboard
    s5Grad(['#1b1b22', '#2a2a34']); fx(() => { const k = inK(ls, 0, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 820); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-360, -200, 720, 400, 30), '#ffffff', { flat: true, shade: 0, lw: 8 }); cbText('7 × 1', 0, 70, 220, { color: '#e0403a' }); ctx.restore(); ctx.save(); ctx.translate(540, 1180); ctx.rotate(0.04); cbText('GUARDA ESSE NÚMERO', 0, 0, 62, { color: '#ffd23f' }); ctx.restore(); }); focusAt(540, 960, 1, 'FIX');
  }
});
// ---------------------------------------------------------------- «No Barcelona, | vocês precisam de três gols | em sete minutos contra o PSG. Você faz | dois… e dá o passe do último. | Seis a um, a maior | virada da história da Champions.»
scene('virada', { z1: 0.95, z2: 1.25, ty: 900 }, (p, lt) => {
  const P = p.panel, ls = PT(p), st = { seed: 'cn', crowd: ['#a01e3a', '#1f3f8a', '#e8c040', '#ffffff'], stand: '#2a2440', roof: '#9aa0b0' };
  if (P === 0) {   // the trio walks out of the tunnel side by side
    setTunnel(lt); hum(220, G + 50, 0.92, N2(MESSI, { walk: 0.9, arms: ['swing', 'swing'], lean: sw(lt, 3, 0.03), mouth: 'flat', focus: null }));
    hum(860, G + 50, 0.92, N2(SUAREZ, { walk: 0.9, arms: ['swing', 'swing'], lean: sw(lt, 3, 0.03, 1), mouth: 'flat', focus: null }));
    hum(540, G + 40, 1.05, N2(NEY_BARCA, { walk: 0.9, arms: [[0.4 + sw(lt, 5, 0.4), -0.6], [1.6, -2.1]], lean: sw(lt, 3, 0.04, 2), mouth: 'smirk', eyes: 'open' }));
    epCard('BARCELONA', 540, 500, 70, pin(p), '#1f3f8a', '#e8c040');
  } else if (P === 1) {   // 88', 3–1: they need three; he claps the team on
    setStadium(lt, { ...st, board: 'BAR 3 × 1 PSG', clock: "88'" });
    hum(540, G + 40, 1.05, N2(NEY_BARCA, { arms: [[2.0 + Math.abs(Math.sin(lt * 9)) * 0.6, -1.2], [2.0 + Math.abs(Math.sin(lt * 9)) * 0.6, -1.2]], lean: sw(lt, 4, 0.08), mouth: 'shout', eyes: 'open' }));
    epCard('3 GOLS EM 7 MINUTOS', 540, 500, 54, pin(p), '#ffd23f');
  } else if (P === 2) {   // the free kick curls in
    nyShotGoal(lt, 0.25, NEY_BARCA, { st: { ...st, board: 'BAR 4 × 1 PSG', clock: "88'" }, label: 'FALTA!', bx: 200, tx: 760, keeperP: RIVAL(0, '#2a2a30', '#d0283a') });
    hum(160, G + 120, 0.95, N2(NEY_BARCA, { arms: [[1.0, 0.2], [1.6, 0.3]], lean: lerp(0.1, -0.25, clamp(ls / 0.4)), mouth: 'shout', eyes: 'open' }));
  } else if (P === 3) {   // the penalty, then the chipped pass, a teammate's volley
    setStadium(lt, { ...st, board: 'BAR 5 × 1 PSG', clock: "95'" }); const u = clamp((ls - 0.2) / 0.8);
    hum(260, G + 40, 1.0, N2(NEY_BARCA, { arms: [[1.2, 0.2], [2.2, 0.4]], lean: lerp(0.1, -0.25, u), mouth: 'smirk', eyes: 'open', look: 0.4 }));
    cbBall(lerp(320, 820, u), lerp(1300, 1000, u) - Math.sin(u * Math.PI) * 420, 32, lt * 10); ctx.save(); ctx.setLineDash([16, 16]); ctx.globalAlpha = 0.6; cbLine([[320, 1300], [570, 700], [820, 1000]], { w: 6, c: '#ffffff', curve: true }); ctx.restore();
    hum(830, G + 40 - Math.sin(clamp((ls - 0.7) / 0.6) * Math.PI) * 120, 1.0, N2(RIVAL(2, '#1f3f8a', '#a01e3a'), { stripes: '#a01e3a', num: 20, arms: [[2.4, 0.3], [2.0, 0.3]], lean: -0.3, mouth: 'o', flip: true, focus: null }));
    epCard('O PASSE DO ÚLTIMO', 540, 500, 58, pin(p), '#ffd23f');
  } else if (P === 4) {   // 6–1 on the board, the stadium explodes
    setStadium(lt, { ...st, board: 'BAR 6 × 1 PSG', clock: "95'", confetti: true, flash: true });
    for (let i = 0; i < 3; i++) hum(200 + i * 340, G + 40, 0.95, N2(i === 1 ? NEY_BARCA : RIVAL(i, '#1f3f8a', '#a01e3a'), { stripes: '#a01e3a', arms: [armPump(lt, 11, i), armPump(lt, 11, i + 2)], lean: sw(lt, 8, 0.08, i), mouth: 'shout', eyes: 'happy', jump: -Math.abs(Math.sin(lt * 7 + i)) * 50, focus: i === 1 ? 'ney' : null }));
    epBig('6 × 1', 540, 560, 160, inK(ls, 0, 0.3), '#a01e3a');
  } else {   // he slides on his knees, arms up — the biggest comeback
    setStadium(lt, { ...st, board: 'BAR 6 × 1 PSG', confetti: true, flash: true });
    const u = EZ.o3(clamp(ls / 0.7)); nyKneel(lerp(200, 560, u), G + 40, 1.05, N2(NEY_BARCA, { arms: [[2.7 + sw(lt, 10, 0.2), 0.2], [2.7 + sw(lt, 10, 0.2, 1), 0.2]], lean: lerp(-0.3, -0.12, u) + sw(lt, 8, 0.04), mouth: 'shout', eyes: 'happy' }));
    epCard('A MAIOR VIRADA DA CHAMPIONS', 540, 500, 48, pin(p), '#ffd23f'); speedLines(lt, 0.2, '#ffd23f');
  }
});
