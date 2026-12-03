// =====================================================================
//  SCENES — "1 bilhão em 15 dias". One function per action; p.setup (1..n) is the shot inside the action and
//  every set-up shows something different (another place, angle, prop or action). lt = TT - p.base (action time,
//  cues on the words), st = TT - p.st (shot time). Heads with focus:'leo' (or focusAt) are the shot's subject:
//  the camera centres them. Cards go through cbDefer (screen space, sharp).
// =====================================================================
const SCENES = {}, SCENE_CAM = {};
function scene(name, cam, fn) { SCENE_CAM[name] = cam || {}; SCENES[name] = (p) => fn(p, TT - p.base, TT - p.st); }
const nrm = (s) => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
function cue(p, w, from = 0) { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w).startsWith(nrm(w))); return x ? x.t0 - p.base : 0; }
const bigText = (str, x, y, size, k, o = {}) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowOffsetY = 10; ctx.shadowBlur = 12; cbText(str, 0, size * 0.36, size, { color: o.color || '#fff', stroke: o.stroke ?? Math.max(12, size * 0.16), strokeColor: o.sc || INK }); ctx.restore(); };
const flashOver = (lt, t0, d = 0.25, a = 0.9, c = '255,255,255') => { const u = (lt - t0) / d; if (u >= 0 && u < 1) cbDefer(() => { ctx.save(); ctx.fillStyle = `rgba(${c},${a * (1 - u)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
const shake = (lt, t0, a = 14, d = 6) => (lt > t0 ? Math.sin(lt * 80) * a * Math.exp(-(lt - t0) * d) : 0);
const cardIn = (lt, t0) => inK(lt, t0, 0.28);
const scr = (fn) => cbDefer(fn);   // screen-space layer
const runX = (lt, a, b, d = 1.2, t0 = 0) => lerp(a, b, EZ.io(clamp((lt - t0) / d)));
const vib = (lt, t0, t1, a = 8) => (lt > t0 && lt < t1 ? Math.sin(lt * 90) * a : 0);
const poof = (x, y, lt, t0, n = 7, c = '#e8e4f0') => { if (lt < t0 || lt > t0 + 0.6) return; const u = (lt - t0) / 0.6; for (let i = 0; i < n; i++) { const a = i / n * TAU; ctx.save(); ctx.globalAlpha = 1 - u; xs(cbP.ell(x + Math.cos(a) * 160 * u, y + Math.sin(a) * 90 * u, 34 + 30 * u, 26 + 22 * u), c, { flat: true, shade: 0, lw: 3 }); ctx.restore(); } };
const sparkle = (x, y, r, n = 8, s = 22) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + TT * 1.4; cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, s + 8 * Math.sin(TT * 7 + i), '#fff3b0'); } };
const STAND = FEET + 80;   // the feet line of the subject in most sets

// ---------------------------------------------------------------- 1 HOOK: "Caiu um bilhão de reais na sua conta..."
scene('hook', { z1: 1.0, z2: 1.35, ty: 860 }, (p, lt, st) => {
  setPlaza(lt);
  const tb = cue(p, 'bilhão');
  moneyPile(540, STAND - 140, 1.25, 12, 'hk', clamp((lt - 0.1) / 1.2));
  const j = p.setup === 1 ? (lt < tb ? 0 : -Math.abs(Math.sin((lt - tb) * 7)) * 60 * Math.exp(-(lt - tb) * 2)) : 0;
  if (p.setup === 1) exec(540, STAND + j, 0.95, LEOP({ arms: lt > tb ? ['up', 'up'] : ['front', 'front'], face: lt > tb ? 'grin' : 'shock', legs: j < -5 ? 'jump' : 'stand' }));
  else exec(540, STAND, 0.95, LEOP({ arms: ['reach', 'fist'], face: 'grin', look: Math.sin(lt * 3) }));
  cbRealRain(lt + 3, 22, 'hookrain', { s: 0.75, vals: [100, 200, 50] });
  moneyBurst(540, 700, lt, 0.05, 16, 'hb1');
  scr(() => { bigText('R$ 1 BILHÃO', 540 + shake(lt, tb, 8), 470, 104, cardIn(lt, tb - 0.05), { color: '#4cf0a0', rot: -0.03 }); });
  flashOver(lt, 0, 0.18, 0.8);
});
// 2 "mas você tem só quinze dias pra torrar até o último centavo"
scene('clock15', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt, st) => {
  if (p.setup === 1) {   // the countdown over the night city, Leo looks up
    setNightCity(lt, { seed: 'c15' });
    perspFloor(1200, '#241f45', { line: 'rgba(255,255,255,0.07)' });
    exec(540, STAND + 40, 0.85, LEOP({ arms: ['head', 'head'], face: 'worried', look: 0 }));
    scr(() => { const k = cardIn(lt, 0.05); if (k <= 0) return; pill('15 DIAS', 540, 450, 70, k, '#16132a', '#fff', { ring: '#ffc94a' });
      const s = Math.max(0, 86399 - Math.floor(st * 9000)), hh = String(Math.floor(s / 3600)).padStart(2, '0'), mm = String(Math.floor(s / 60) % 60).padStart(2, '0'), ss = String(s % 60).padStart(2, '0');
      ctx.save(); ctx.translate(540, 590); ctx.scale(k, k); [hh, mm, ss].forEach((d, i) => { const x = -230 + i * 230; ctx.fillStyle = '#0e0c1e'; ctx.beginPath(); ctx.roundRect(x - 90, -70, 180, 140, 22); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.stroke(); cbText(d, x, 34, 100, { color: '#fff', stroke: 0 }); if (i < 2) cbText(':', x + 115, 26, 80, { color: '#ffc94a', stroke: 0 }); }); ctx.restore(); });
  } else if (p.setup === 2) {   // calendar pages tearing off 15 → 1
    setGraphic('#1a1538', '#0c0a1e', lt);
    const n = Math.max(1, 15 - Math.floor(st * 9));
    focusAt(540, 960, 260, 'cal');
    ctx.save(); ctx.translate(540, 960); xs(cbP.rr(-260, -300, 520, 600, 30), '#f6f4fb', { bb: [-300, 300], shade: 10 }); xs(cbP.rr(-260, -300, 520, 140, [30, 30, 0, 0]), '#e0404e', { flat: true, shade: 0 }); cbText('DIA', 0, -205, 64, { color: '#fff', stroke: 0 }); cbText(String(n), 0, 150, 300, { color: INK, stroke: 0 });
    for (const sx of [-1, 1]) xs(cbP.rr(sx * 140 - 14, -330, 28, 70, 10), '#9aa0b0', { flat: true, shade: 0 }); ctx.restore();
    const u = mod(st * 9, 1); ctx.save(); ctx.translate(540 + u * 500, 960 - 100 + u * u * 900); ctx.rotate(u * 1.4); ctx.globalAlpha = 1 - u; xs(cbP.rr(-260, -160, 520, 460, 20), '#f6f4fb', { flat: true, shade: 0 }); cbText(String(n + 1), 0, 160, 260, { color: INK, stroke: 0 }); ctx.restore();
  } else {   // "torrar até o último centavo": Leo throws money into the air, the balance drains to zero on a meter
    setPlaza(lt, { seed: 'c15b' });
    exec(540, STAND, 0.95, LEOP({ arms: st < 0.4 ? ['front', 'front'] : ['up', 'high'], face: 'grin' }));
    moneyBurst(540, 640, lt, cue(p, 'torrar') - 0.1, 18, 'tor');
    cbRealRain(lt, 14, 'c15r', { s: 0.6, vals: [100, 200] });
    scr(() => { const k = cardIn(lt, cue(p, 'último') - 0.1); if (k > 0) { const v = Math.max(0, 1 - clamp((lt - cue(p, 'último')) / 0.8)); pill('R$ ' + (v * 1e9 > 1 ? Math.round(v * 1e9).toLocaleString('pt-BR') : '0') + ',00', 540, 480, 64, k, '#2a0f18', v < 0.01 ? '#ff5a68' : '#fff', { ring: '#ff5a68' }); } });
  }
});
// 3 "Conseguiu? Ganha mais um bilhão, pra fazer o que quiser."
scene('win', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt, st) => {
  if (p.setup === 1) {
    setRadial('#2a1f05', '#4a3a0a', { cy: 820 });
    const tg = cue(p, 'Ganha'), jy = lt > tg ? -Math.abs(Math.sin((lt - tg) * 6)) * 70 : 0;
    exec(540, STAND + jy, 0.95, LEOP({ arms: lt > tg ? ['fist', 'fist'] : ['chin', 'down'], face: lt > tg ? 'grin' : 'worried', legs: jy < -8 ? 'jump' : 'stand' }));
    cbCoinRain(lt, 26, 'wc');
    scr(() => { pill('CONSEGUIU?', 540, 430, 60, cardIn(lt, 0.02), '#16132a', '#fff', { ring: '#ffc94a' }); moneyCard('+ R$ 1 BI', 540, 570, cardIn(lt, tg - 0.05), false, 96); });
  } else {   // "pra fazer o que quiser": dream items orbit around Leo
    setNightCity(lt, { seed: 'wn' }); perspFloor(1220, '#2a2350', { line: 'rgba(255,255,255,0.07)' });
    exec(540, STAND, 0.95, LEOP({ arms: ['shrug', 'shrug'], face: 'smug', shades: true }));
    const items = [GL.car, GL.house, GL.gift, GL.phone, GL.chart, GL.cash];
    items.forEach((g, i) => { const a = i / items.length * TAU + lt * 1.4, k = inK(st, 0.05 + i * 0.08, 0.25); badge(540 + Math.cos(a) * 330, 700 + Math.sin(a) * 150, 64, k, g, { ring: '#ffc94a' }); });
  }
});
// 4 "Falhou? Perde tudo: o bilhão, sua casa, seu carro... e até o celular que já era seu antes do desafio."
scene('lose', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt, st) => {
  const tP = cue(p, 'Perde');
  if (p.setup === 1) {   // the money pile vanishes in a puff, the light goes red
    setSerious(lt);
    moneyPile(540, STAND - 140, 1.25, 12, 'hk', 1 - clamp((lt - tP) / 0.5));
    poof(540, STAND - 120, lt, tP, 9, '#ffd1d6');
    exec(540, STAND + shake(lt, tP, 10), 0.95, LEOP({ arms: lt > tP ? ['head', 'head'] : ['down', 'down'], face: lt > tP ? 'shock' : 'worried', pale: lt > tP ? 0.6 : 0 }));
    scr(() => { pill('FALHOU?', 540, 430, 60, cardIn(lt, 0.02), '#2a0f18', '#fff', { ring: '#ff5a68' }); bigText('PERDE TUDO', 540 + shake(lt, tP, 10), 560, 96, cardIn(lt, tP), { color: '#ff5a68' }); });
  } else if (p.setup === 2) {   // the old house: a red X slams on it, it shakes
    bgGrad('#41506e', '#7d8aa6'); perspFloor(1250, '#5a6070');
    const tc = cue(p, 'casa'), sk = shake(lt, tc, 12);
    ctx.save(); ctx.translate(540 + sk, 1250); xs(cbP.rr(-300, -420, 600, 420, 8), '#e9e1d2', { bb: [-420, 0], shade: 12 }); xs(cbP.poly([[-360, -400], [0, -640], [360, -400]]), '#a84a3a', { bb: [-640, -400], shade: 10 });
    xs(cbP.rr(-60, -230, 120, 230, 6), '#6a4a3a', { flat: true, shade: 0 }); for (const sx of [-1, 1]) { xs(cbP.rr(sx * 190 - 70, -330, 140, 120, 6), '#9fd0ff', { flat: true, shade: 0 }); } ctx.restore();
    focusAt(540, 960, 300, 'house');
    scr(() => { badge(540, 470, 80, cardIn(lt, 0.0), GL.cash, { no: lt > tc - 0.3 }); slamX(540, 1000, 1.0, inK(lt, tc - 0.05, 0.22)); });
  } else if (p.setup === 3) {   // the car drives away
    setAvenue(lt, { seed: 'lose' });
    const tc = cue(p, 'carro'), u = clamp((lt - tc - 0.2) / 0.7);
    sportsCar(540 + EZ.i2(u) * 1100, 1500, 1.15, lt, { kind: 'sedan', color: '#8a96a8', spin: u > 0 ? 18 : 0 });
    focusAt(540, 1350, 260, 'car');
    if (u > 0) for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); cbLine([[300 + EZ.i2(u) * 1100 - i * 60, 1320 + i * 30], [120 + EZ.i2(u) * 1100 - i * 60, 1320 + i * 30]], { w: 8, c: '#fff' }); ctx.restore(); }
    scr(() => { badge(540, 470, 80, cardIn(lt, tc - 0.4), GL.car, { no: lt > tc }); slamX(540, 1250, 0.8, inK(lt, tc + 0.1, 0.22)); });
  } else {   // even the phone: it flies out of his hand
    setOfficeB(lt);
    const tc = cue(p, 'celular'), u = clamp((lt - tc) / 0.8);
    exec(540, STAND, 0.95, LEOP({ arms: ['down', u > 0 ? 'reach' : 'front'], face: u > 0 ? 'shock' : 'worried', hold: [null, u > 0 ? null : (hx, hy) => bigPhone(hx, hy - 40, 0.28)] }));
    if (u > 0) bigPhone(lerp(700, 1150, EZ.i2(u)), lerp(760, 260, EZ.o3(u)), 0.32, { rot: u * 6 });
    scr(() => { badge(540, 470, 80, cardIn(lt, tc - 0.2), GL.phone, { no: lt > tc + 0.2 }); pill('ATÉ O QUE JÁ ERA SEU', 540, 610, 44, cardIn(lt, cue(p, 'antes') - 0.1), '#2a0f18', '#fff', { ring: '#ff5a68' }); });
  }
});
// 5 "Moleza, né? Calma. Tem regras."
scene('easy', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt, st) => {
  setRoomLux(lt, '#5c4a9a', '#3a2f6a', { line: 'rgba(255,255,255,0.06)' });
  if (p.setup === 1) {   // lying back on a throne of money stacks
    moneyPile(540, STAND - 160, 1.3, 14, 'easy');
    exec(540, STAND - 120, 0.9, LEOP({ legs: 'sit', arms: ['head', 'head'], face: 'smug', shades: true, lean: Math.sin(lt * 2) * 0.03 }));
    scr(() => bigText('MOLEZA?', 540, 470, 100, cardIn(lt, 0.05), { color: '#ffc94a', rot: -0.04 }));
  } else {   // "Calma. Tem regras.": the REGRAS board slams down, Leo jumps back
    const tr = cue(p, 'regras');
    exec(540, STAND, 0.95, LEOP({ arms: lt > tr ? ['shrug', 'shrug'] : ['down', 'down'], face: lt > tr ? 'shock' : 'neutral' }));
    const k = clamp((lt - tr + 0.25) / 0.25), y = lerp(-600, 560, EZ.back(k));
    scr(() => { if (k <= 0) return; ctx.save(); ctx.translate(540 + shake(lt, tr, 10), y); ctx.rotate(-0.04); xs(cbP.rr(-300, -110, 600, 220, 30), '#ffc94a', { bb: [-110, 110], shade: 8, lw: 8 }); cbText('REGRAS', 0, 40, 120, { color: INK, stroke: 0 }); ctx.restore(); });
    flashOver(lt, tr, 0.2, 0.5);
  }
});
// 6 "Nada de investir, doar ou mandar PIX pra alguém sem receber um produto ou um serviço de verdade."
scene('rulesNo', { z1: 1.0, z2: 1.25, ty: 1000 }, (p, lt, st) => {
  setGraphic('#231c4a', '#0f0c22', lt);
  if (p.setup === 1) {   // invest: a chart arrow rises and is blocked
    exec(540, STAND + 60, 0.85, LEOP({ arms: ['point', 'down'], face: 'neutral' }));
    const ti = cue(p, 'investir');
    scr(() => { badge(540, 560, 140, cardIn(lt, ti - 0.25), GL.chart, { no: lt > ti + 0.25, ring: '#3fe08f' }); pill('INVESTIR', 540, 760, 48, cardIn(lt, ti - 0.1), '#16132a', '#fff', { ring: '#ff5a68' }); });
  } else if (p.setup === 2) {   // donate and PIX, two badges side by side, each crossed
    exec(540, STAND + 60, 0.85, LEOP({ arms: ['shrug', 'shrug'], face: 'worried' }));
    const td = cue(p, 'doar'), tx = cue(p, 'PIX');
    scr(() => { badge(330, 580, 120, cardIn(lt, td - 0.2), GL.gift, { no: lt > td + 0.2 }); badge(750, 580, 120, cardIn(lt, tx - 0.25), GL.pix, { no: lt > tx + 0.15, ring: '#32bcad' }); pill('DOAR', 330, 750, 42, cardIn(lt, td), '#16132a'); pill('PIX', 750, 750, 42, cardIn(lt, tx), '#16132a'); });
  } else if (p.setup === 3) {   // a trade: cash goes right, a box comes left (arrows), check
    const k = clamp(st / 0.9);
    focusAt(540, 900, 260, 'swap');
    badge(lerp(250, 830, EZ.io(k)), 760, 120, 1, GL.cash, { ring: '#3fe08f' });
    badge(lerp(830, 250, EZ.io(k)), 1140, 120, 1, GL.box, { ring: '#ffc94a' });
    cbLine([[300, 920], [780, 920]], { w: 14, c: '#3fe08f' }); cbLine([[730, 880], [780, 920], [730, 960]], { w: 14, c: '#3fe08f' });
    cbLine([[780, 990], [300, 990]], { w: 14, c: '#ffc94a' }); cbLine([[350, 950], [300, 990], [350, 1030]], { w: 14, c: '#ffc94a' });
    scr(() => { pill('PRODUTO DE VERDADE', 540, 470, 50, cardIn(lt, cue(p, 'produto') - 0.1), '#0f2a1c', '#4cf0a0', { ring: '#4cf0a0' }); });
  } else {   // a service: a handshake with a worker, a check pops
    const ts = cue(p, 'serviço');
    exec(390, STAND + 40, 0.82, LEOP({ arms: ['down', 'give'], face: 'smile', look: 0.6 }));
    exec(690, STAND + 40, 0.82, NPC(0, { arms: ['give', 'down'], face: 'smile', look: -0.6, hair: { style: 'cap', cap: '#e0602a', badge: '' } }));
    focusAt(540, 760, 120, 'pair');
    scr(() => { badge(540, 520, 90, cardIn(lt, ts - 0.1), GL.box, { ok: true, ring: '#4cf0a0' }); pill('SERVIÇO REAL', 540, 670, 46, cardIn(lt, ts), '#0f2a1c', '#4cf0a0', { ring: '#4cf0a0' }); });
  }
});
// 7 "Queimar dinheiro? Proibido. Compra de fachada? Também."
scene('rulesFire', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt, st) => {
  if (p.setup === 1) {
    bgGrad('#1a0e0a', '#3a1a10');
    focusAt(540, 1000, 260, 'fire');
    cbMoneyStack(540, 1250, 1.4, 5);
    for (let i = 0; i < 9; i++) { const f = Math.sin(lt * 14 + i * 2) * 0.15 + 1; xs(cbP.smooth([[460 + i * 20, 1030], [480 + i * 20, 900 - 120 * f + i % 3 * 30], [500 + i * 20, 1030]]), i % 2 ? '#ff8a2b' : '#ffd23f', { flat: true, shade: 0, lw: 3 }); }
    cbGlow(540, 950, 420, '#ff8a2b', 0.5);
    for (let i = 0; i < 8; i++) { const u = mod(lt * 0.9 + i / 8, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbSparkle(500 + Math.sin(i * 3) * 120, 900 - u * 500, 10, '#ffb04a'); ctx.restore(); }
    scr(() => { pill('QUEIMAR DINHEIRO?', 540, 450, 50, cardIn(lt, 0.02), '#2a0f18', '#fff', { ring: '#ff8a2b' }); cbStamp('PROIBIDO', 540, 640, 100, clamp((lt - cue(p, 'Proibido') + 0.05) / 0.22), '#ff3b4a', -0.12); });
  } else {   // a cardboard shopfront falls flat: nothing behind it
    bgGrad('#8fb6e8', '#dfe9f5'); perspFloor(1300, '#9a9eaa');
    const tf = cue(p, 'Também'), u = clamp((lt - tf + 0.5) / 0.45);
    exec(820, STAND + 40, 0.75, LEOP({ arms: ['point', 'hip'], face: 'serious', look: -0.8 }));
    ctx.save(); ctx.translate(420, 1300); ctx.transform(1, 0, 0, Math.cos(EZ.i2(u) * 1.45), 0, 0);
    xs(cbP.rr(-300, -700, 600, 700, 6), '#f2e6d0', { bb: [-700, 0], shade: 10 }); xs(cbP.rr(-300, -700, 600, 140, 6), '#e05a4a', { flat: true, shade: 0 }); cbText('LOJA', 0, -605, 90, { color: '#fff', stroke: 0 });
    xs(cbP.rr(-220, -500, 200, 300, 6), '#9fd0ff', { flat: true, shade: 0 }); xs(cbP.rr(40, -500, 180, 500, 6), '#7a5a42', { flat: true, shade: 0 }); ctx.restore();
    // the prop stick behind it
    if (u > 0.5) cbLine([[420, 1300], [520, 900]], { w: 14, c: '#a07a50' });
    focusAt(540, 950, 300, 'shop');
    scr(() => { pill('COMPRA DE FACHADA?', 540, 450, 50, cardIn(lt, 0.02), '#2a0f18', '#fff', { ring: '#ff5a68' }); cbStamp('FAKE', 540, 640, 110, clamp((lt - tf + 0.05) / 0.22), '#ff3b4a', 0.1); });
  }
});
// 8 "Tudo tem que ser pago e entregue dentro do prazo... e se sobrar um único centavo, acabou."
scene('rulesDeadline', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt, st) => {
  if (p.setup === 1) {   // a courier hands a box to Leo; paid ✓ delivered ✓
    setMansionExt(lt);
    const tp = cue(p, 'pago'), te = cue(p, 'entregue'), u = clamp((lt - te + 0.3) / 0.4);
    exec(400, STAND, 0.85, LEOP({ arms: u > 0.5 ? ['front', 'front'] : ['down', 'reach'], face: 'smile', look: 0.5, hold: [null, u > 0.5 ? (hx, hy) => { ctx.translate(hx - 60, hy); GL.box(90); } : null] }));
    exec(700, STAND, 0.85, NPC(0, { arms: u > 0.5 ? ['down', 'down'] : ['front', 'front'], face: 'smile', look: -0.5, hair: { style: 'cap', cap: '#e0602a' }, shirt: '#e0602a', hold: [null, u <= 0.5 ? (hx, hy) => { ctx.translate(hx - 40, hy); GL.box(90); } : null] }));
    focusAt(550, 720, 120, 'pair');
    scr(() => { badge(380, 470, 70, cardIn(lt, tp - 0.2), GL.cash, { ok: lt > tp }); badge(700, 470, 70, cardIn(lt, te - 0.2), GL.box, { ok: lt > te }); });
  } else if (p.setup === 2) {   // the deadline: a big clock face with racing hands, 15 days ring
    setGraphic('#2a1f05', '#120c02', lt);
    focusAt(540, 960, 280, 'clock');
    ctx.save(); ctx.translate(540, 960); xs(cbP.ell(0, 0, 300, 300), '#f6f4fb', { bb: [-300, 300], shade: 12, lw: 8 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; cbLine([[Math.cos(a) * 250, Math.sin(a) * 250], [Math.cos(a) * 280, Math.sin(a) * 280]], { w: 8, c: INK }); }
    ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(st * 2 - 1.6) * 150, Math.sin(st * 2 - 1.6) * 150); ctx.stroke();
    ctx.strokeStyle = '#ff3b4a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(st * 14 - 1.6) * 230, Math.sin(st * 14 - 1.6) * 230); ctx.stroke(); ctx.restore();
    scr(() => pill('DENTRO DO PRAZO', 540, 460, 54, cardIn(lt, cue(p, 'prazo') - 0.2), '#16132a', '#fff', { ring: '#ffc94a' }));
  } else {   // one centavo left on the table, Leo leans in
    setRoomLux(lt, '#3a3046', '#5a4a3a');
    const tc = cue(p, 'centavo'), ta = cue(p, 'acabou');
    exec(540, STAND + 220, 0.95, LEOP({ arms: ['front', 'front'], face: lt > ta ? 'sad' : 'worried', look: 0 }));
    xs(cbP.rr(100, 1190, 880, 60, 10), '#6a4a32', { bb: [1190, 1250], shade: 6 }); xs(cbP.rr(100, 1250, 880, 400, 0), '#4a3222', { flat: true, shade: 0 });
    ctx.save(); ctx.translate(540, 1130); const sp = lt * 9; ctx.scale(Math.max(0.15, Math.abs(Math.cos(sp))), 1); xs(cbP.ell(0, 0, 60, 60), GOLD_C, { bb: [-60, 60], shade: 6 }); cbText('1¢', 0, 20, 52, { color: '#8a5a12', stroke: 0 }); ctx.restore();
    scr(() => { pill('UM ÚNICO CENTAVO', 540, 450, 50, cardIn(lt, tc - 0.3), '#16132a', '#fff', { ring: '#ffc94a' }); if (lt > ta - 0.1) { slamX(540, 1080, 0.6, inK(lt, ta - 0.05, 0.2)); bigText('ACABOU', 540 + shake(lt, ta, 8), 600, 110, inK(lt, ta, 0.2), { color: '#ff5a68' }); } });
    if (lt > ta) flashOver(lt, ta, 0.3, 0.5, '255,40,60');
  }
});
// 9 "Você aperta aceitar e o celular vibra na hora:"
scene('accept', { z1: 1.0, z2: 1.2, ty: 960 }, (p, lt, st) => {
  const ta = cue(p, 'aceitar'), tv = cue(p, 'vibra');
  if (p.setup === 1) {   // the phone, the challenge card, a finger presses ACEITAR (ripple)
    setGraphic('#1c1638', '#0c0a1e', lt);
    focusAt(540, 960, 300, 'phone');
    bigPhone(540 + vib(lt, tv, tv + 0.8), 960, 1.4, { screen: () => {
      cbText('MEU BANCO', 150, 80, 22, { color: 'rgba(255,255,255,0.6)', stroke: 0 });
      ctx.fillStyle = '#26214a'; ctx.beginPath(); ctx.roundRect(24, 160, 252, 300, 26); ctx.fill();
      cbText('DESAFIO', 150, 230, 40, { color: '#fff', stroke: 0 }); cbText('R$ 1 BILHÃO', 150, 290, 30, { color: '#4cf0a0', stroke: 0 }); cbText('15 dias', 150, 330, 24, { color: 'rgba(255,255,255,0.7)', stroke: 0 });
      const pr = lt > ta && lt < ta + 0.2 ? 0.92 : 1; ctx.save(); ctx.translate(150, 400); ctx.scale(pr, pr); ctx.fillStyle = lt > ta ? '#2fd07a' : '#3fe08f'; ctx.beginPath(); ctx.roundRect(-90, -30, 180, 60, 30); ctx.fill(); cbText('ACEITAR', 0, 11, 28, { color: '#0c2a18', stroke: 0 }); ctx.restore();
      if (lt > ta) { const u = clamp((lt - ta) / 0.5); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(150, 400, 40 + u * 120, 0, TAU); ctx.stroke(); ctx.restore(); }
    } });
    // the finger
    const fu = clamp((lt - ta + 0.35) / 0.35), fy = lerp(1600, 1320, EZ.o3(fu)) + (lt > ta ? 10 : 0);
    xs(cbP.cap(560, fy, 640, fy + 500, 46), LEO_SKIN, { bb: [fy, fy + 500], shade: 6 });
    if (lt > tv) for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) cbLine([[540 + sx * (260 + k * 26), 860 + k * 40], [540 + sx * (290 + k * 26), 900 + k * 40]], { w: 6, c: '#fff' });
  } else {   // Leo with the phone buzzing in his hand
    setOfficeB(lt);
    exec(540 + vib(lt, tv, tv + 1, 3), STAND, 0.95, LEOP({ arms: ['down', 'front'], face: lt > tv ? 'shock' : 'neutral', hold: [null, (hx, hy) => bigPhone(hx - 30 + vib(lt, tv, tv + 1, 6), hy - 30, 0.26)] }));
    scr(() => { if (lt > tv) bigText('BZZZ', 800 + shake(lt, tv, 6), 620, 70, inK(lt, tv, 0.2), { color: '#ffc94a', rot: 0.12 }); });
  }
});
// 10 "PIX recebido. Um bilhão de reais."
scene('pix', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt, st) => {
  const tb = cue(p, 'bilhão');
  if (p.setup === 1) {   // the notification lands on the phone, the screen glows green
    setGraphic('#0c2a1c', '#06140e', lt);
    focusAt(540, 960, 300, 'phone');
    bigPhone(540, 980, 1.25, { bg1: '#0f3a26', bg2: '#06140e', screen: () => {
      cbText('09:00', 150, 160, 70, { color: '#fff', stroke: 0 });
      notifCard(lerp(-80, 280, EZ.back(clamp(lt / 0.35))), 1, 'PIX RECEBIDO', 'Desafio 15 dias', 'R$ 1.000.000.000,00', { c: '#32bcad', ic: '◆' });
    } });
    moneyBurst(540, 900, lt, tb - 0.1, 20, 'pixb');
  } else {   // Leo's jaw drops, the room fills with notes
    setRoomLux(lt, '#2d4a3e', '#24382f');
    exec(540, STAND, 0.95, LEOP({ arms: st > 0.35 ? ['up', 'up'] : ['head', 'head'], face: st > 0.35 ? 'grin' : 'shock' }));
    cbRealRain(lt, 26, 'pixrain', { s: 0.7, vals: [100, 200] });
    scr(() => bigText('R$ 1.000.000.000', 540, 470, 84, cardIn(lt, 0.05), { color: '#4cf0a0', rot: -0.03 }));
  }
});
// 11 "Você manda um áudio pro chefe pedindo demissão, veste a melhor roupa e chama um Uber Black."
scene('quit', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt, st) => {
  if (p.setup === 1) {   // the voice message: Leo talks into the phone, a waveform bubble
    setOfficeB(lt);
    exec(540, STAND, 0.95, LEOP({ arms: ['down', 'phone'], face: 'talk', hold: [null, (hx, hy) => bigPhone(hx, hy - 20, 0.2, { rot: 0.3 })] }));
    scr(() => { const k = cardIn(lt, cue(p, 'áudio') - 0.1); if (k <= 0) return; ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.fillStyle = '#dcf8c6'; ctx.beginPath(); ctx.roundRect(-300, -70, 600, 140, 40); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
      ctx.fillStyle = '#2fa86a'; ctx.beginPath(); ctx.arc(-230, 0, 38, 0, TAU); ctx.fill(); cbText('▶', -226, 12, 34, { color: '#fff', stroke: 0 });
      for (let i = 0; i < 26; i++) { const h = 12 + Math.abs(Math.sin(i * 1.7 + lt * 9)) * 44; ctx.fillStyle = '#3a6a4a'; ctx.fillRect(-170 + i * 16, -h / 2, 9, h); } cbText('0:07', 250, 50, 22, { color: '#3a6a4a', stroke: 0 }); ctx.restore(); });
  } else if (p.setup === 2) {   // the boss reads "DEMISSÃO" and spits his coffee
    setOfficeB(lt);
    const td = cue(p, 'demissão');
    exec(540, STAND, 0.95, BOSS({ focus: 'boss', arms: ['front', lt > td ? 'up' : 'phone'], face: lt > td ? 'shock' : 'neutral', red: lt > td ? 0.5 : 0, hold: [(hx, hy) => { xs(cbP.rr(hx - 30, hy - 60, 60, 70, 10), '#f6f4ee', { flat: true, shade: 0 }); }, null] }));
    if (lt > td) for (let i = 0; i < 9; i++) { const u = clamp((lt - td) / 0.6); ctx.save(); ctx.globalAlpha = 1 - u; xs(cbP.ell(540 + (i - 4) * 30 * u * 3, 560 + u * u * 300 + i % 3 * 20, 12, 12), '#7a4a2a', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
    scr(() => cbStamp('DEMISSÃO', 540, 500, 90, clamp((lt - td + 0.05) / 0.22), '#ff3b4a', -0.1));
  } else if (p.setup === 3) {   // the best clothes: a spin and the red shirt turns into a dark suit
    setRoomLux(lt, '#2b2a3a', '#4a3a30');
    const tr = cue(p, 'roupa') - 0.35, u = clamp((lt - tr) / 0.5), sx = Math.cos(u * Math.PI * 2);
    ctx.save(); ctx.translate(540, STAND); ctx.scale(Math.max(0.08, Math.abs(sx)), 1); ctx.translate(-540, -STAND);
    exec(540, STAND, 0.95, u > 0.5 ? LEOR({ arms: ['hip', 'down'], face: 'smug' }) : LEOP({ arms: ['down', 'down'], face: 'neutral' }));
    ctx.restore();
    if (u > 0.3 && u < 1) sparkle(540, 760, 260, 10, 26);
    scr(() => pill('A MELHOR ROUPA', 540, 460, 54, cardIn(lt, cue(p, 'melhor') - 0.15), '#16132a', '#fff', { ring: GOLD_C }));
  } else {   // the Uber Black arrives on the avenue; Leo in the suit waves it down
    setAvenue(lt, { seed: 'uber' });
    const tu = cue(p, 'Uber') - 0.4, u = clamp((lt - tu) / 0.7);
    exec(540, 1320, 0.8, LEOR({ arms: ['down', 'wave'], face: 'smug', shades: true }));
    sportsCar(lerp(-500, 540, EZ.o3(u)), 1660, 1.05, lt, { kind: 'sedan', color: '#121318', spin: u < 1 ? 18 : 0, badge: 'UBER BLACK' });
    scr(() => pill('UBER BLACK', 540, 470, 56, cardIn(lt, cue(p, 'Uber') - 0.1), '#0e0e12', '#fff', { ring: '#fff' }));
  }
});
// 12 "Gastar dinheiro... qual seria a dificuldade?"
scene('easyMoney', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt, st) => {
  if (p.setup === 1) {   // the walk down the avenue (the city slides, the legs swing)
    ctx.save(); ctx.translate(-mod(lt * 120, 300), 0); setAvenue(lt, { seed: 'walk' }); ctx.restore();
    exec(540, 1330, 0.85, LEOR({ walk: lt * 9, arms: [[0.15 + Math.sin(lt * 9) * 0.25, 0.1], [0.15 - Math.sin(lt * 9) * 0.25, 0.1]], face: 'smug', shades: true }));
    cbRealRain(lt, 8, 'walkr', { s: 0.5, vals: [100] });
  } else {   // "qual seria a dificuldade?" — a shrug, a fan of notes, a "?" that pops
    setPlaza(lt, { seed: 'dif' });
    exec(540, STAND, 0.95, LEOR({ arms: ['shrug', 'shrug'], face: 'smug', shades: true, hold: [null, (hx, hy) => cbRealFan(hx, hy - 20, 0.8, 5, 200, clamp(st / 0.4))] }));
    scr(() => bigText('?', 760 + shake(lt, cue(p, 'dificuldade'), 6), 560, 200, inK(lt, cue(p, 'dificuldade') - 0.1, 0.25), { color: '#ffc94a', rot: 0.15 }));
  }
});
// 13 "Primeira parada: uma concessionária de luxo em São Paulo."
scene('dealer', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt, st) => {
  setShowroom(lt);
  if (p.setup === 1) {   // the glass doors slide open, Leo walks in, the seller opens his arms
    const u = clamp(st / 0.6);
    exec(540, STAND, 0.92, LEOR({ walk: st < 0.9 ? st * 9 : null, legs: st < 0.9 ? 'walk' : 'stand', arms: ['down', 'down'], face: 'smug', shades: true }));
    for (const sx of [-1, 1]) { ctx.save(); ctx.globalAlpha = 0.45; xs(cbP.rr(540 + sx * (40 + 380 * EZ.io(u)) - (sx < 0 ? 380 : 0), 500, 380, 1040, 6), '#bcd6ff', { flat: true, shade: 0, lw: 6 }); ctx.restore(); }
    scr(() => pill('1ª PARADA', 540, 460, 56, cardIn(lt, 0.02), '#16132a', '#fff', { ring: GOLD_C }));
  } else {   // three cars under silk covers, the covers fly off in turn
    const R = [[230, 1420, '#d8222e', 'ferrari'], [540, 1500, '#f2c230', 'lambo'], [850, 1420, '#2a5ad8', 'bugatti']];
    R.forEach(([x, y, c, k], i) => { const t0 = 0.2 + i * 0.25, u = clamp((st - t0) / 0.4); sportsCar(x, y, 0.5, lt, { kind: k, color: c });
      if (u < 1) { ctx.save(); ctx.translate(x + u * 200, y - 60 - u * 400); ctx.rotate(u * 1.2); ctx.globalAlpha = 1 - u * 0.6; xs(cbP.smooth([[-180, 50], [-150, -60], [0, -100], [160, -60], [190, 50]]), '#e8e2f2', { bb: [-100, 50], shade: 6 }); ctx.restore(); } });
    focusAt(540, 1300, 300, 'cars');
    scr(() => pill('LUXO · SÃO PAULO', 540, 470, 54, cardIn(lt, cue(p, 'luxo') - 0.1), '#16132a', GOLD_C, { ring: GOLD_C }));
  }
});
// 14-16 the three cars: each on a turntable, "EMBRULHA!"
const carScene = (name, kind, color, word, stamp, o = {}) => scene(name, { z1: 1.0, z2: 1.2, ty: 900 }, (p, lt, st) => {
  setShowroom(lt);
  const tw = cue(p, word), ang = Math.sin(lt * 1.5) * 0.04;
  ctx.save(); ctx.translate(540, 1500); xs(cbP.ell(0, 0, 470, 80), '#2a2f44', { bb: [-80, 80], shade: 6 }); ctx.lineWidth = 6; ctx.strokeStyle = GOLD_C; ctx.beginPath(); ctx.ellipse(0, 0, 450, 70, 0, 0, TAU); ctx.stroke(); ctx.restore();
  if (o.leo === 'back') exec(540, 1330, 0.78, LEOR({ arms: o.arms || ['point', 'hip'], face: 'smug', shades: true }));
  const u = clamp(lt / 0.5);
  ctx.save(); ctx.translate(540, 1480); ctx.rotate(ang); ctx.translate(-540, -1480); sportsCar(lerp(o.from ?? -600, 540, EZ.o3(u)), 1480, 1.32, lt, { kind, color, spin: u < 1 ? 20 : 0, caliper: '#ffd23f' }); ctx.restore();
  if (o.leo !== 'back') focusAt(540, 1290, 280, 'car');
  sparkle(540, 1300, 520, 8, 18);
  scr(() => { pill(name.toUpperCase() + '?', 540, 450, 60, cardIn(lt, 0.02), '#16132a', '#fff', { ring: color }); cbStamp(stamp, 540, 620, stamp.length > 10 ? 70 : 96, clamp((lt - tw + 0.05) / 0.2), '#2fd07a', -0.1); });
  flashOver(lt, tw, 0.15, 0.35);
});
carScene('ferrari', 'ferrari', '#d8222e', 'Embrulha', 'EMBRULHA!', { leo: 'back', arms: ['point', 'hip'] });
carScene('lamborghini', 'lambo', '#f2c230', 'Embrulha', 'EMBRULHA!', { from: 1700, leo: 'back', arms: ['hip', 'keys'] });
// Bugatti: Leo hands the black card, the card machine says APROVADO
scene('bugatti', { z1: 1.0, z2: 1.25, ty: 900 }, (p, lt, st) => {
  setShowroom(lt);
  const tp = cue(p, 'Põe');
  sportsCar(540, 1600, 1.0, lt, { kind: 'bugatti', color: '#2a5ad8', caliper: '#ffd23f' });
  exec(380, 1250, 0.78, LEOR({ arms: ['down', 'give'], face: 'smug', shades: true, look: 0.6, hold: [null, (hx, hy) => { xs(cbP.rr(hx - 10, hy - 40, 90, 56, 8), '#111', { flat: true, shade: 0, lw: 3 }); ctx.fillStyle = GOLD_C; ctx.fillRect(hx + 4, hy - 26, 18, 14); }] }));
  exec(700, 1250, 0.78, NPC(4, { arms: ['front', 'down'], face: lt > tp ? 'grin' : 'smile', look: -0.6, hold: [(hx, hy) => { xs(cbP.rr(hx - 30, hy - 70, 70, 110, 10), '#2b2b38', { flat: true, shade: 0, lw: 3 }); ctx.fillStyle = lt > tp + 0.2 ? '#2fd07a' : '#7fd4ff'; ctx.fillRect(hx - 20, hy - 60, 50, 36); }, null] }));
  focusAt(540, 690, 120, 'pair');
  scr(() => { pill('BUGATTI?', 540, 450, 60, cardIn(lt, 0.02), '#16132a', '#fff', { ring: '#2a5ad8' }); cbStamp('PÕE NA CONTA', 540, 610, 70, clamp((lt - tp + 0.05) / 0.2), '#2fd07a', -0.08); });
});
// 17 "Doze carros de uma vez: sessenta milhões de reais."
scene('twelve', { z1: 1.0, z2: 1.25, ty: 960 }, (p, lt, st) => {
  if (p.setup === 1) {   // a grid of twelve cars popping in one by one, the counter climbs
    setGraphic('#14182a', '#0a0c16', lt);
    const C = ['#d8222e', '#f2c230', '#2a5ad8', '#111318', '#f4f5f8', '#2fa86a'];
    let n = 0; for (let i = 0; i < 12; i++) { const k = inK(st, 0.05 + i * 0.07, 0.2); if (k <= 0) continue; n++; ctx.save(); ctx.translate(215 + (i % 3) * 325, 700 + Math.floor(i / 3) * 200); ctx.scale(k, k); sportsCar(0, 0, 0.46, lt, { kind: ['ferrari', 'lambo', 'bugatti', 'sedan'][i % 4], color: C[i % 6] }); ctx.restore(); }
    focusAt(540, 1000, 320, 'grid');
    scr(() => bigText(n + ' CARROS', 540, 470, 96, cardIn(lt, 0.02), { color: '#fff' }));
  } else {   // "sessenta milhões": Leo throws a ring of twelve keys, notes burst, the price card
    setShowroom(lt);
    const ts = cue(p, 'sessenta');
    exec(540, STAND, 0.95, LEOR({ arms: ['down', st > 0.3 ? 'high' : 'keys'], face: 'grin', shades: true }));
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + lt * 4; xs(cbP.rr(540 + 60 + Math.cos(a) * 50 - 8, 500 + Math.sin(a) * 50 - 20, 16, 40, 4), i % 2 ? GOLD_C : '#c8ccd6', { flat: true, shade: 0, lw: 2.5 }); }
    moneyBurst(540, 760, lt, ts - 0.05, 20, 'tw');
    scr(() => moneyCard('− R$ 60 MI', 540, 470, cardIn(lt, ts - 0.05), true, 96));
  }
});
// 18 "Depois, uma mansão em Alphaville por setenta e cinco milhões,"
scene('mansion', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt, st) => {
  setMansionExt(lt);
  const tm = cue(p, 'mansão'), ts = cue(p, 'setenta');
  if (p.setup === 1) {   // the sign VENDIDO swings onto the board
    exec(540, STAND + 120, 0.82, LEOR({ arms: ['keys', 'hip'], face: 'smug', shades: true }));
    const k = clamp((lt - tm) / 0.4); ctx.save(); ctx.translate(860, 1300); cbLine([[0, 0], [0, -330]], { w: 14, c: '#6a4a32' }); ctx.rotate(Math.sin((lt - tm) * 6) * 0.2 * Math.exp(-(lt - tm) * 2)); xs(cbP.rr(-110, -330, 220, 120, 10), '#f6f4ee', { bb: [-330, -210], shade: 5 }); cbText(k > 0.5 ? 'VENDIDO' : 'À VENDA', 0, -255, 38, { color: k > 0.5 ? '#2fa86a' : '#c0392b', stroke: 0 }); ctx.restore();
    scr(() => pill('ALPHAVILLE', 540, 450, 60, cardIn(lt, cue(p, 'Alphaville') - 0.1), '#16132a', '#fff', { ring: '#4cf0a0' }));
  } else {   // the price: a giant key turns in the air, notes burst
    focusAt(540, 900, 260, 'key');
    ctx.save(); ctx.translate(540, 900); ctx.rotate(Math.sin(lt * 2) * 0.2); ctx.scale(Math.cos(lt * 3), 1); xs(cbP.ell(0, -120, 110, 110), GOLD_C, { bb: [-230, -10], shade: 8, lw: 6 }); xs(cbP.ell(0, -120, 50, 50), '#fff7d6', { flat: true, shade: 0, lw: 5 }); xs(cbP.rr(-26, -20, 52, 330, 10), GOLD_C, { bb: [-20, 310], shade: 6, lw: 6 }); xs(cbP.rr(26, 200, 70, 34, 6), GOLD_C, { flat: true, shade: 0, lw: 5 }); xs(cbP.rr(26, 260, 50, 34, 6), GOLD_C, { flat: true, shade: 0, lw: 5 }); ctx.restore();
    moneyBurst(540, 800, lt, ts - 0.05, 18, 'ms');
    scr(() => moneyCard('− R$ 75 MI', 540, 470, cardIn(lt, ts - 0.05), true, 96));
  }
});
// 19 "com cinema, piscina de borda infinita, quadra de tênis e uma garagem maior que o seu antigo prédio."
scene('tour', { z1: 1.0, z2: 1.25, ty: 920 }, (p, lt, st) => {
  const v = p.setup;
  if (v === 1) {   // the home cinema: the screen flickers, Leo in a red seat with popcorn
    bgGrad('#0a0812', '#1a1020');
    const fl = 0.75 + 0.25 * Math.sin(lt * 23) * Math.sin(lt * 7);
    xs(cbP.rr(120, 330, 840, 460, 10), '#e8f0ff', { flat: true, shade: 0, lw: 6 }); ctx.save(); ctx.globalAlpha = fl; bgGradRect(130, 340, 820, 440, '#5bc0ff', '#ff7ac6'); ctx.restore(); cbGlow(540, 560, 700, '#9fc8ff', 0.35 * fl);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) xs(cbP.rr(70 + i * 200, 1260 + r * 230, 160, 180, 24), '#a8222e', { bb: [1260, 1440], shade: 6 });
    exec(540, 1420, 0.85, LEOR({ legs: 'sit', arms: ['front', 'up'], face: 'grin', hold: [(hx, hy) => { xs(cbP.poly([[hx - 40, hy - 70], [hx + 40, hy - 70], [hx + 28, hy + 30], [hx - 28, hy + 30]]), '#e8e2d6', { flat: true, shade: 0, lw: 3 }); for (let i = 0; i < 6; i++) xs(cbP.ell(hx - 30 + i * 12, hy - 76 + (i % 2) * 8, 12, 10), '#fff6d8', { flat: true, shade: 0, lw: 2 }); }, null] }));
    xs(cbP.rr(70 + 2 * 200, 1490, 160, 180, 24), '#a8222e', { bb: [1490, 1670], shade: 6 });
    scr(() => pill('CINEMA', 540, 450, 56, cardIn(lt, 0.02), '#16132a', '#fff', { ring: '#ff7ac6' }));
  } else if (v === 2) {   // the infinity pool over the sea: Leo jumps in, splash
    bgGrad('#4aa8ff', '#bfe6ff'); const sea = ctx.createLinearGradient(0, 900, 0, 1100); sea.addColorStop(0, '#2a8ad8'); sea.addColorStop(1, '#5ac0f0'); ctx.fillStyle = sea; ctx.fillRect(-400, 900, W + 800, 300);
    xs(cbP.rr(-400, 1100, W + 800, 900, 0), '#3ec5e8', { flat: true, shade: 0, lw: 6 });
    ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 12; i++) cbLine([[mod(i * 160 + lt * 50, W + 200) - 100, 1200 + (i % 4) * 140], [mod(i * 160 + lt * 50, W + 200) - 30, 1200 + (i % 4) * 140]], { w: 6, c: '#d8f7ff' }); ctx.restore();
    const u = clamp(st / 0.7), jy = lerp(1060, 1500, u) - Math.sin(u * Math.PI) * 300;
    if (u < 1) exec(540, jy, 0.82, LEOP({ shirt: '#2a5ad8', arms: ['high', 'high'], face: 'grin', legs: 'jump', noShadow: true, lean: u * 0.5 }));
    else { for (let i = 0; i < 12; i++) { const a = -Math.PI * (0.1 + i / 12 * 0.8), w = clamp((st - 0.7) / 0.6); ctx.save(); ctx.globalAlpha = 1 - w; xs(cbP.ell(540 + Math.cos(a) * 240 * w, 1300 + Math.sin(a) * 360 * w + 300 * w * w, 18, 24), '#d8f7ff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } focusAt(540, 1150, 200, 'splash'); }
    scr(() => pill('PISCINA DE BORDA INFINITA', 540, 450, 44, cardIn(lt, cue(p, 'piscina') - 0.1), '#16132a', '#fff', { ring: '#5bc0ff' }));
  } else if (v === 3) {   // the tennis court: a swing, the ball flies
    bgGrad('#6fb4ff', '#d8ecff'); xs(cbP.rr(-400, 1050, W + 800, 1000, 0), '#3a7ad8', { flat: true, shade: 0, line: false });
    ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(140, 1100); ctx.lineTo(940, 1100); ctx.lineTo(1100, 1900); ctx.lineTo(-20, 1900); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(540, 1100); ctx.lineTo(540, 1900); ctx.stroke(); ctx.restore();
    xs(cbP.rr(100, 1020, 880, 90, 4), 'rgba(255,255,255,0.3)', { flat: true, shade: 0, lw: 4 });
    const sw = Math.sin(clamp(st / 0.5) * Math.PI);
    exec(540, 1600, 0.88, LEOP({ shirt: '#f4f5f8', pants: '#f4f5f8', arms: ['up', [1.2 + sw * 1.4, 1.5 + sw * 1.2]], face: 'serious', legs: 'wide', hold: [null, (hx, hy) => { cbLine([[hx, hy], [hx + 60, hy - 120]], { w: 10, c: '#333' }); xs(cbP.ell(hx + 90, hy - 190, 50, 70, 0.5), 'rgba(255,255,255,0.2)', { flat: true, shade: 0, lw: 6 }); }] }));
    const bu = clamp((st - 0.3) / 0.8); if (bu > 0) xs(cbP.ell(lerp(700, 300, bu), lerp(700, 400, bu) - Math.sin(bu * Math.PI) * 200, 22, 22), '#d8f23a', { flat: true, shade: 0, lw: 4 });
    scr(() => pill('QUADRA DE TÊNIS', 540, 450, 50, cardIn(lt, cue(p, 'quadra') - 0.1), '#16132a', '#fff', { ring: '#d8f23a' }));
  } else {   // the garage: rows of cars; Leo spreads his arms; the old building fits inside
    setRoomLux(lt, '#3a3d4a', '#8a8e9a', { line: 'rgba(0,0,0,0.12)' });
    for (let i = 0; i < 4; i++) sportsCar(140 + i * 270, 1150, 0.4, lt, { kind: ['ferrari', 'lambo', 'bugatti', 'sedan'][i], color: ['#d8222e', '#f2c230', '#2a5ad8', '#111318'][i] });
    const tp = cue(p, 'prédio'), k = clamp((lt - tp + 0.4) / 0.4);
    if (k > 0) { ctx.save(); ctx.translate(880, 1400); ctx.scale(EZ.back(k) * 0.7, EZ.back(k) * 0.7); xs(cbP.rr(-120, -520, 240, 520, 6), '#c9b8a6', { bb: [-520, 0], shade: 8 }); for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) xs(cbP.rr(-80 + c * 100, -480 + r * 80, 60, 50, 4), '#7aa0c8', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
    exec(480, STAND, 0.9, LEOR({ arms: ['point', 'point'], face: 'grin', shades: true }));
    scr(() => { pill('GARAGEM GIGANTE', 540, 450, 52, cardIn(lt, cue(p, 'garagem') - 0.1), '#16132a', '#fff', { ring: GOLD_C }); if (k > 0) pill('SEU ANTIGO PRÉDIO', 760, 700, 34, inK(lt, tp - 0.2, 0.25), '#fff', INK, { ring: INK, rot: 0.05 }); });
  }
});
// 20 "Rolex, roupa de grife, iPhone de todas as cores... tudo o que você sempre quis."
scene('shopping', { z1: 1.0, z2: 1.25, ty: 920 }, (p, lt, st) => {
  const v = p.setup;
  if (v === 1) {   // the watch box opens, a gold watch turns
    setGraphic('#1a1405', '#0a0802', lt);
    focusAt(540, 980, 260, 'watch');
    const o = clamp(st / 0.4);
    xs(cbP.rr(290, 980, 500, 260, 20), '#1d1a24', { bb: [980, 1240], shade: 8 }); ctx.save(); ctx.translate(540, 990); ctx.transform(1, 0, 0, -Math.cos(o * 2.4), 0, 0); xs(cbP.rr(-250, -240, 500, 240, 20), '#2a2533', { bb: [-240, 0], shade: 6 }); ctx.restore();
    ctx.save(); ctx.translate(540, 900 - o * 60); ctx.scale(Math.max(0.2, Math.abs(Math.cos(lt * 1.6))), 1); xs(cbP.rr(-50, -230, 100, 460, 30), GOLD_C, { bb: [-230, 230], shade: 6, lw: 5 }); xs(cbP.ell(0, 0, 130, 130), GOLD_C, { bb: [-130, 130], shade: 8, lw: 6 }); xs(cbP.ell(0, 0, 100, 100), '#14301f', { flat: true, shade: 0, lw: 4 }); cbLine([[0, 0], [0, -70]], { w: 7, c: '#fff' }); cbLine([[0, 0], [Math.cos(lt * 6) * 60, Math.sin(lt * 6) * 60]], { w: 5, c: GOLD_C }); ctx.restore();
    sparkle(540, 900, 300, 10, 24);
    scr(() => { pill('ROLEX', 540, 450, 70, cardIn(lt, 0.02), '#14301f', GOLD_C, { ring: GOLD_C }); });
  } else if (v === 2) {   // the designer store: the rail slides by, Leo tries jackets (colour swaps on the beat)
    setRoomLux(lt, '#efe6dc', '#c8b8a6');
    ctx.save(); ctx.translate(-mod(lt * 200, 220), 0); cbLine([[-200, 620], [W + 400, 620]], { w: 10, c: '#7a6a5a' }); for (let i = 0; i < 9; i++) { const x = i * 220; cbLine([[x, 620], [x, 660]], { w: 5, c: '#7a6a5a' }); xs(cbP.poly([[x - 80, 680], [x + 80, 680], [x + 100, 960], [x - 100, 960]]), ['#1f2233', '#7a1f2a', '#e8e2d6', '#2f6a4a', '#c89a4a'][i % 5], { bb: [680, 960], shade: 6 }); } ctx.restore();
    const J = ['#1f2233', '#7a1f2a', '#2f6a4a', '#c89a4a'], j = J[Math.floor(st * 3.5) % 4];
    exec(540, STAND + 30, 0.95, LEOR({ jacket: j, pants: '#1f2233', arms: ['hip', 'hip'], face: 'smug', shades: true }));
    scr(() => pill('ROUPA DE GRIFE', 540, 450, 56, cardIn(lt, 0.02), '#16132a', '#fff', { ring: GOLD_C }));
  } else if (v === 3) {   // phones of every colour drop into a row
    setGraphic('#f2f2f6', '#d8d8e2', lt);
    const C = ['#e0404e', '#ffd23f', '#3fe08f', '#5bc0ff', '#7b5cff', '#ff9fb5', '#1d1a24'];
    C.forEach((c, i) => { const k = clamp((st - i * 0.08) / 0.3), y = lerp(-400, 1000 + (i % 2) * 160, EZ.back(k)); bigPhone(130 + i * 137, y, 0.46, { case: c, bg1: cbTone(c, 0.4), bg2: c }); });
    focusAt(540, 1060, 300, 'phones');
    scr(() => pill('iPHONE DE TODAS AS CORES', 540, 450, 46, cardIn(lt, 0.02), '#16132a', '#fff', { ring: '#7b5cff' }));
  } else {   // all he ever wanted: bags pile up in his arms
    setRoomLux(lt, '#5c4a9a', '#3a2f6a');
    const n = Math.min(8, Math.floor(st * 7) + 1);
    exec(540, STAND, 0.95, LEOR({ arms: ['front', 'front'], face: 'grin', shades: true }));
    for (let i = 0; i < n; i++) { const x = 540 + (i % 4 - 1.5) * 120, y = 1060 - Math.floor(i / 4) * 150, c = ['#ff7ac6', '#ffd23f', '#1d1a24', '#3fe08f'][i % 4]; ctx.save(); ctx.translate(x, y + (i === n - 1 ? -60 * (1 - clamp(mod(st * 7, 1) / 0.5)) : 0)); xs(cbP.rr(-55, -70, 110, 140, 8), c, { bb: [-70, 70], shade: 6 }); cbLine([[-26, -70], [-20, -110], [20, -110], [26, -70]], { w: 6, c: INK }); ctx.restore(); }
    scr(() => pill('TUDO O QUE QUIS', 540, 450, 56, cardIn(lt, cue(p, 'tudo') - 0.1), '#16132a', '#fff', { ring: '#ff7ac6' }));
  }
});
// 21 "No fim do segundo dia: cento e cinquenta milhões gastos."
scene('day2', { z1: 1.0, z2: 1.2, ty: 960 }, (p, lt, st) => {
  if (p.setup === 1) {   // the sun sets and the moon rises over the mansion; the calendar flips to 2
    const u = clamp(st / 1.0);
    bgGrad(cbMix('#ffb37a', '#141a3a', u), cbMix('#ffd9a8', '#2a2a5a', u));
    xs(cbP.ell(lerp(800, 1100, u), lerp(400, 900, u), 90, 90), '#ffd27a', { flat: true, shade: 0, lw: 4 });
    xs(cbP.ell(lerp(-100, 260, u), lerp(900, 420, u), 70, 70), '#eef0ff', { flat: true, shade: 0, lw: 4 });
    mansion(540, 1300, 0.8); ctx.fillStyle = cbMix('#7cc46e', '#1e3a2a', u); ctx.fillRect(-800, 1300, W + 1600, 900);
    focusAt(540, 900, 240, 'cal');
    scr(() => { const k = cardIn(lt, 0.02); if (k <= 0) return; ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); xs(cbP.rr(-150, -170, 300, 340, 24), '#f6f4fb', { bb: [-170, 170], shade: 6, lw: 6 }); xs(cbP.rr(-150, -170, 300, 90, [24, 24, 0, 0]), '#e0404e', { flat: true, shade: 0, lw: 6 }); cbText('DIA', 0, -110, 46, { color: '#fff', stroke: 0 }); cbText(lt > cue(p, 'segundo') ? '2' : '1', 0, 110, 190, { color: INK, stroke: 0 }); ctx.restore(); });
  } else {   // the gauge of what is spent
    setGraphic('#1a1538', '#0c0a1e', lt);
    focusAt(540, 960, 300, 'g');
    const k = clamp((lt - cue(p, 'cinquenta')) / 0.8);
    gauge(540, 960, 330, 0.15 * EZ.o3(k), 'R$ ' + Math.round(150 * EZ.o3(k)) + ' MI', 'gastos em 2 dias', inK(st, 0, 0.3));
    exec(540, 1700, 0.55, LEOR({ arms: ['fist', 'down'], face: 'grin', shades: true }));
  }
});
// 22 "Você se joga na cama king da mansão, todo satisfeito... e abre o aplicativo do banco."
scene('bed', { z1: 1.0, z2: 1.25, ty: 900 }, (p, lt, st) => {
  setBedLux(lt);
  // the king bed
  const bedTop = 1270;
  const drawBed = (bnc) => { xs(cbP.rr(160, 1060, 760, 220, 30), '#3a2f6a', { bb: [1060, 1280], shade: 8 }); xs(cbP.rr(120, bedTop + bnc, 840, 170, 26), '#f2eefc', { bb: [bedTop, bedTop + 170], shade: 10 }); xs(cbP.rr(120, bedTop + 80 + bnc, 840, 90, 20), '#8f7bff', { bb: [bedTop + 80, bedTop + 170], shade: 6 }); for (const sx of [-1, 1]) xs(cbP.rr(540 + sx * 200 - 120, bedTop - 50 + bnc, 240, 80, 30), '#ffffff', { bb: [bedTop - 50, bedTop + 30], shade: 5 }); xs(cbP.rr(140, 1440, 800, 60, 10), '#2a2244', { flat: true, shade: 0 }); };
  if (p.setup === 1) {   // the jump backwards onto the bed and the bounce
    const u = clamp(st / 0.55), b = st > 0.55 ? Math.sin((st - 0.55) * 14) * 30 * Math.exp(-(st - 0.55) * 4) : 0;
    drawBed(Math.max(0, b));
    exec(540, lerp(STAND + 60, bedTop + 40, u) - Math.sin(u * Math.PI) * 260 + b, 0.9, LEOR({ jacket: null, shirt: '#f3f4f8', arms: ['high', 'high'], face: 'grin', legs: 'jump', lean: -u * 0.3, noShadow: true }));
  } else if (p.setup === 2) {   // lying back, hands behind head, a happy sigh (Zz-like sparkles)
    drawBed(0);
    ctx.save(); ctx.translate(540, bedTop + 10); ctx.rotate(-Math.PI / 2 + 0.05); exec(0, 0, 0.85, LEOR({ jacket: null, shirt: '#f3f4f8', arms: ['head', 'head'], face: 'smile', noShadow: true, focus: 'leo' })); ctx.restore();
    sparkle(540, 1000, 280, 8, 18);
    scr(() => pill('SATISFEITO', 540, 470, 56, cardIn(lt, cue(p, 'satisfeito') - 0.1), '#16132a', '#fff', { ring: '#4cf0a0' }));
  } else {   // the phone above his face: the bank app opens (the glow on his face)
    drawBed(0);
    exec(540, STAND + 160, 0.95, LEOR({ jacket: null, shirt: '#f3f4f8', legs: 'sit', arms: ['front', 'front'], face: 'neutral', hold: [null, (hx, hy) => bigPhone(hx - 46, hy - 120, 0.34, { screen: () => { ctx.fillStyle = '#7b5cff'; ctx.beginPath(); ctx.arc(150, 300, 70 * clamp(st / 0.4), 0, TAU); ctx.fill(); cbText('R$', 150, 318, 54, { color: '#fff', stroke: 0 }); } })] }));
    cbGlow(540, 800, 240, '#9f8bff', 0.4);
  }
});
// 23 "Ainda sobram oitocentos e cinquenta milhões."
scene('still850', { z1: 1.0, z2: 1.4, ty: 900 }, (p, lt, st) => {
  if (p.setup === 1) {   // the app: the balance, a punch zoom
    setGraphic('#1a1538', '#0c0a1e', lt);
    focusAt(540, 960, 300, 'phone');
    const z = 1.25 + 0.15 * EZ.o3(clamp((lt - cue(p, 'oitocentos')) / 0.3));
    bigPhone(540, 980, z, { screen: () => { cbText('SALDO DISPONÍVEL', 150, 180, 22, { color: 'rgba(255,255,255,0.6)', stroke: 0 }); cbText('R$ 850.000.000', 150, 250, 34, { color: '#fff', stroke: 0 }); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.roundRect(30, 300, 240, 16, 8); ctx.fill(); ctx.fillStyle = '#3fe08f'; ctx.beginPath(); ctx.roundRect(30, 300, 240 * 0.85, 16, 8); ctx.fill(); cbText('85% ainda na conta', 150, 350, 18, { color: '#3fe08f', stroke: 0 }); } });
    scr(() => bigText('AINDA SOBRAM', 540, 450, 80, cardIn(lt, 0.02), { color: '#fff' }));
  } else {   // his face: pale, sweat, a red flash
    setSerious(lt);
    exec(540, STAND, 1.0, LEOR({ jacket: null, shirt: '#f3f4f8', arms: ['head', 'head'], face: 'shock', pale: 0.7 }));
    flashOver(lt, p.st - p.base, 0.3, 0.5, '255,40,60');
    scr(() => moneyCard('R$ 850 MI', 540, 480, cardIn(lt, p.st - p.base), false, 90));
  }
});
// 24 "Você comprou a vida que sonhou desde criança... e não gastou nem vinte por cento."
scene('not20', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt, st) => {
  if (p.setup === 1) {   // the dream things he bought float around him, one by one
    setPlaza(lt, { seed: 'n20' });
    exec(540, STAND, 0.92, LEOR({ arms: ['shrug', 'shrug'], face: 'smile', shades: true }));
    [GL.car, GL.house, GL.gift, GL.phone].forEach((g, i) => badge(540 + Math.cos(i * 1.6 + lt) * 340, 680 + Math.sin(i * 1.6 + lt) * 120, 70, inK(st, i * 0.15, 0.25), g, { ok: true, ring: GOLD_C }));
  } else if (p.setup === 2) {   // the bar: only 15 % filled, the 20 % mark far away
    setGraphic('#1a1538', '#0c0a1e', lt);
    focusAt(540, 960, 300, 'bar');
    const k = EZ.o3(clamp(st / 0.8)) * 0.15;
    ctx.save(); ctx.translate(540, 960); xs(cbP.rr(-420, -60, 840, 120, 60), '#2a2550', { flat: true, shade: 0, lw: 6 }); xs(cbP.rr(-410, -50, 820 * k + 40, 100, 50), '#ffc94a', { bb: [-50, 50], shade: 4, lw: 4 });
    cbLine([[-420 + 840 * 0.2, -110], [-420 + 840 * 0.2, 110]], { w: 8, c: '#ff5a68' }); cbText('20%', -420 + 840 * 0.2, -130, 46, { color: '#ff5a68', stroke: 0 }); cbText(Math.round(k * 100) + '%', 0, 200, 120, { color: '#fff', stroke: 0 }); ctx.restore();
    scr(() => bigText('NEM 20%', 540, 470, 100, cardIn(lt, cue(p, 'nem') - 0.1), { color: '#ff5a68' }));
  } else {   // panic: hands on head, sweat drops
    setRoomLux(lt, '#4a2a3a', '#2a1a22');
    exec(540, STAND, 1.0, LEOR({ arms: ['head', 'head'], face: 'worried', look: Math.sin(lt * 8) }));
    for (let i = 0; i < 3; i++) { const u = mod(st * 1.6 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; xs(cbP.ell(540 + (i - 1) * 90, 560 + u * 120, 12, 18), '#9fd8ff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  }
});
// 25 "O desafio acabou de ficar sério."
scene('serious', { z1: 1.0, z2: 1.5, ty: 900 }, (p, lt, st) => {
  setSerious(lt);
  exec(540, STAND, 1.0 + st * 0.05, LEOR({ arms: ['cross', 'cross'], face: 'serious', shades: false }));
  scr(() => { bigText('FICOU', 540, 440, 90, cardIn(lt, cue(p, 'ficar') - 0.1), { color: '#fff' }); bigText('SÉRIO', 540 + shake(lt, cue(p, 'sério'), 8), 560, 120, cardIn(lt, cue(p, 'sério') - 0.05), { color: '#ff3b4a' }); });
});
// 26 "Chega de pensar como gente comum. Carro e relógio é troco."
scene('thinkBig', { z1: 1.0, z2: 1.3, ty: 940 }, (p, lt, st) => {
  if (p.setup === 1) {   // a thought bubble of "common" things gets crumpled away
    setOfficeB(lt);
    exec(540, STAND, 0.95, LEOR({ arms: ['chin', 'down'], face: 'serious' }));
    const tc = cue(p, 'comum'), u = clamp((lt - tc) / 0.4);
    scr(() => { const k = inK(st, 0, 0.3) * (1 - u); if (k <= 0) return; ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(u * 2); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, 0, 260, 150, 0, 0, TAU); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); cbText('GENTE COMUM', 0, 16, 48, { color: INK, stroke: 0 }); ctx.restore(); });
  } else {   // "é troco": he drops the car keys and a watch into a glass jar of coins, a cheap clink
    setRoomLux(lt, '#2b2a3a', '#4a3a30');
    const tt = cue(p, 'troco');
    exec(540, STAND + 40, 0.95, LEOR({ arms: ['down', 'front'], face: 'smug', shades: true }));
    xs(cbP.rr(160, 1210, 760, 50, 10), '#3a2a22', { bb: [1210, 1260], shade: 6 }); xs(cbP.rr(160, 1260, 760, 400, 0), '#2a1d18', { flat: true, shade: 0 });
    ctx.save(); ctx.globalAlpha = 0.55; xs(cbP.rr(400, 900, 280, 320, 46), '#cfe8ff', { flat: true, shade: 0, lw: 7 }); ctx.restore(); xs(cbP.rr(420, 880, 240, 40, 12), '#9aa0b0', { flat: true, shade: 0, lw: 5 });
    for (let i = 0; i < 18; i++) cbCoin(440 + (i % 6) * 40, 1180 - Math.floor(i / 6) * 34, 24, i);
    const items = [[cue(p, 'Carro') - 0.1, (x, y) => { xs(cbP.rr(x - 20, y - 50, 40, 70, 12), '#16131a', { flat: true, shade: 0, lw: 3 }); xs(cbP.ell(x, y - 70, 24, 24), '#c8ccd6', { flat: true, shade: 0, lw: 3 }); }], [cue(p, 'relógio') - 0.1, (x, y) => { xs(cbP.ell(x, y, 40, 40), GOLD_C, { flat: true, shade: 0, lw: 4 }); xs(cbP.ell(x, y, 28, 28), '#14301f', { flat: true, shade: 0, lw: 3 }); }]];
    items.forEach(([t0, draw]) => { const u = clamp((lt - t0) / 0.45); if (u <= 0) return; ctx.save(); const y = lerp(700, 1080, u * u); ctx.translate(540, y); ctx.rotate(u * 5); draw(0, 0); ctx.restore(); });
    scr(() => cbStamp('TROCO', 540, 520, 110, clamp((lt - tt + 0.05) / 0.2), GOLD_C, -0.1));
  }
});
// 27 "Você precisa de coisas absurdamente caras."
scene('absurd', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt, st) => {
  setGraphic('#2a1f05', '#120c02', lt);
  exec(540, STAND, 0.95, LEOR({ arms: ['up', 'up'], face: 'grin', shades: true }));
  const R = RNG('tags');
  for (let i = 0; i < 9; i++) { const y = mod(R.r(0, 2000) + lt * R.r(300, 500), 2200) - 200, x = R.r(80, 1000); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt * 2 + i) * 0.4); xs(cbP.poly([[-110, -50], [80, -50], [120, 0], [80, 50], [-110, 50]]), '#fff6d8', { bb: [-50, 50], shade: 5 }); cbText(['R$ 300 MI', 'R$ 250 MI', 'R$ 90 MI', 'R$ 1 BI'][i % 4], -10, 14, 34, { color: '#a01a24', stroke: 0 }); ctx.restore(); }
  scr(() => bigText('ABSURDAMENTE CARAS', 540, 470, 78, cardIn(lt, cue(p, 'absurdamente') - 0.1), { color: GOLD_C }));
});
// 28 "Um jatinho particular: trezentos milhões de reais."
scene('jet', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt, st) => {
  setHangar(lt);
  const tt = cue(p, 'trezentos');
  if (p.setup === 1) {   // the jet rolls out of the light towards us
    const u = clamp(st / 1.0);
    jet(lerp(1000, 560, EZ.o3(u)), 1140, lerp(0.7, 0.92, u), { ground: true });
    focusAt(540, 1100, 280, 'jet');
    scr(() => pill('JATINHO PARTICULAR', 540, 450, 54, cardIn(lt, 0.02), '#16132a', '#fff', { ring: '#5bc0ff' }));
  } else {   // a red carpet rolls out to the stairs; Leo at the foot of it; the price
    jet(700, 1050, 0.9, { ground: true, door: true });
    xs(cbP.poly([[430, 1200], [520, 1050], [560, 1050], [470, 1200]]), '#e8eaf0', { flat: true, shade: 0, lw: 4 });
    const cu = clamp(st / 0.5); xs(cbP.poly([[440, 1200], [500, 1200], [lerp(500, 640, cu), lerp(1200, 1900, cu)], [lerp(440, 380, cu), lerp(1200, 1900, cu)]]), '#c0283a', { flat: true, shade: 0, lw: 4 });
    exec(470, STAND + 140, 0.8, LEOR({ arms: ['wave', 'down'], face: 'grin', shades: true }));
    moneyBurst(540, 800, lt, tt - 0.05, 16, 'jt');
    scr(() => moneyCard('− R$ 300 MI', 540, 470, cardIn(lt, tt - 0.05), true, 96));
  }
});
// 29 "Um superiate de oitenta metros: duzentos e cinquenta milhões."
scene('yacht', { z1: 1.0, z2: 1.25, ty: 1000 }, (p, lt, st) => {
  const v = p.setup;
  setMarina(lt, { dock: v === 3 });
  if (v === 1) { const u = clamp(st / 1.0); yacht(lerp(1500, 560, EZ.o3(u)), 1220, 0.85, lt, { name: 'LEO I' }); focusAt(540, 1100, 280, 'yacht'); for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); cbLine([[lerp(1500, 560, EZ.o3(u)) + 500 + i * 50, 1250 + i * 10], [lerp(1500, 560, EZ.o3(u)) + 600 + i * 50, 1250 + i * 10]], { w: 8, c: '#fff' }); ctx.restore(); }
    scr(() => pill('SUPERIATE', 540, 450, 64, cardIn(lt, 0.02), '#16132a', '#fff', { ring: '#5bc0ff' })); }
  else if (v === 2) {   // a measuring arrow runs along the hull: 80 m
    yacht(540, 1220, 0.88, lt, { name: 'LEO I' }); focusAt(540, 1100, 300, 'yacht');
    const u = EZ.io(clamp((lt - cue(p, 'oitenta') + 0.2) / 0.6)); cbLine([[50, 1330], [50 + 1000 * u, 1330]], { w: 10, c: '#ffd23f' }); cbLine([[50, 1295], [50, 1365]], { w: 10, c: '#ffd23f' }); if (u > 0.98) cbLine([[1050, 1295], [1050, 1365]], { w: 10, c: '#ffd23f' });
    scr(() => bigText('80 METROS', 540, 470, 100, cardIn(lt, cue(p, 'metros') - 0.1), { color: '#ffd23f' }));
  } else {   // on the dock with a captain's cap; the price
    yacht(700, 1300, 0.6, lt, { name: 'LEO I' });
    const tt = cue(p, 'duzentos');
    exec(420, 1560, 0.85, LEOR({ hair: { style: 'cap', cap: '#f4f5f8', badge: '' }, arms: ['wave', 'hip'], face: 'grin', shades: true }));
    moneyBurst(540, 800, lt, tt - 0.05, 16, 'yt');
    scr(() => moneyCard('− R$ 250 MI', 540, 470, cardIn(lt, tt - 0.05), true, 96));
  }
});
// 30 "Pilotos, tripulação, marinheiros, combustível, hangar e marina: mais vinte milhões somem da conta."
scene('crew', { z1: 1.0, z2: 1.25, ty: 940 }, (p, lt, st) => {
  const v = p.setup;
  if (v === 1) {   // two pilots salute
    setHangar(lt);
    for (const [x, i] of [[370, 0], [710, 3]]) exec(x, STAND + 20, 0.82, NPC(i, { jacket: '#1c2440', shirt: '#f4f5f8', tie: '#1c2440', pants: '#1c2440', hair: { style: 'cap', cap: '#1c2440', badge: '' }, arms: [st > 0.25 ? [2.2, -2.4] : 'down', 'down'], face: 'serious', key: 'pil' + i }));
    focusAt(540, 680, 120, 'pilots');
    scr(() => pill('PILOTOS', 540, 450, 64, cardIn(lt, 0.02), '#16132a', '#fff', { ring: '#5bc0ff' }));
  } else if (v === 2) {   // the crew in white pops in, a row of four
    setMarina(lt, { dock: true });
    for (let i = 0; i < 4; i++) { const k = inK(st, i * 0.15, 0.25); if (k <= 0) continue; exec(180 + i * 240, 1560 - (1 - k) * 80, 0.62 * k, NPC(i, { jacket: null, shirt: '#f4f5f8', pants: '#f4f5f8', hair: { style: 'cap', cap: '#f4f5f8', badge: '' }, arms: [i % 2 ? 'wave' : 'down', 'down'], face: 'smile', key: 'cr' + i })); }
    focusAt(540, 1180, 200, 'crew');
    scr(() => pill('TRIPULAÇÃO · MARINHEIROS', 540, 450, 46, cardIn(lt, 0.02), '#16132a', '#fff', { ring: '#5bc0ff' }));
  } else if (v === 3) {   // the fuel gauge fills
    setHangar(lt);
    jet(540, 1100, 0.85, { ground: true });
    const k = clamp(st / 1.0); focusAt(540, 980, 240, 'fuel');
    scr(() => { gauge(540, 640, 170, k, Math.round(k * 100) + '%', 'combustível', cardIn(lt, p.st - p.base), '#3fe08f'); });
  } else {   // "mais vinte milhões somem da conta": notes are sucked into a vortex
    setGraphic('#231c4a', '#0f0c22', lt);
    focusAt(540, 960, 260, 'vortex');
    ctx.save(); ctx.translate(540, 960); for (let i = 0; i < 5; i++) { ctx.rotate(lt * 2 + i); ctx.lineWidth = 10; ctx.strokeStyle = `rgba(143,123,255,${0.5 - i * 0.08})`; ctx.beginPath(); ctx.arc(0, 0, 80 + i * 60, 0, Math.PI * 1.2); ctx.stroke(); } ctx.restore();
    for (let i = 0; i < 12; i++) { const u = mod(lt * 0.8 + i / 12, 1), a = i / 12 * TAU + u * 6, r = 520 * (1 - u); ctx.save(); ctx.globalAlpha = u < 0.1 ? u * 10 : 1; cbReal(540 + Math.cos(a) * r, 960 + Math.sin(a) * r * 0.8, 0.5 * (1 - u * 0.7), 100, a); ctx.restore(); }
    scr(() => moneyCard('− R$ 20 MI', 540, 470, cardIn(lt, cue(p, 'vinte') - 0.05), true, 96));
  }
});
// 31 "Agora sim! Em cinco dias, setecentos e vinte milhões já foram."
scene('agoraSim', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt, st) => {
  if (p.setup === 1) {   // on the deck: fists, confetti, sun
    setMarina(lt, { dock: false });
    yacht(540, 1500, 1.1, lt);
    exec(540, 1300 - Math.abs(Math.sin(lt * 6)) * 40, 0.85, LEOR({ arms: ['fist', 'fist'], face: 'grin', shades: true, legs: 'jump' }));
    cbConfetti('as', 50);
    scr(() => bigText('AGORA SIM!', 540, 470, 110, cardIn(lt, 0.02), { color: '#4cf0a0', rot: -0.04 }));
  } else {   // the ring: 720 MI spent in 5 days
    setGraphic('#0c2a1c', '#06140e', lt);
    focusAt(540, 960, 300, 'g');
    const k = EZ.o3(clamp(st / 0.9));
    gauge(540, 960, 340, 0.72 * k, 'R$ ' + Math.round(720 * k) + ' MI', 'já gastos em 5 dias', inK(st, 0, 0.3), '#3fe08f');
    sparkle(540, 960, 420, 10, 20);
  }
});
// 32 "Você já se vê voando de jatinho pelo mundo e passando as férias no seu próprio iate..."
scene('dream', { z1: 1.0, z2: 1.25, ty: 940 }, (p, lt, st) => {
  if (p.setup === 2) {   // the jet over the clouds and a tiny world below
    bgGrad('#3a8cff', '#cfe6ff');
    for (let i = 0; i < 7; i++) { const x = mod(i * 260 - lt * 260, W + 600) - 300; cbClouds(x, 1200 + (i % 3) * 160, 340, 120, 'dc' + i); }
    jet(540, 900 + Math.sin(lt * 2) * 20, 0.88, { rot: -0.05, gear: false });
    focusAt(540, 900, 280, 'jet');
    scr(() => pill('PELO MUNDO', 540, 450, 60, cardIn(lt, 0.02), '#16132a', '#fff', { ring: '#5bc0ff' }));
  } else if (p.setup === 1) {   // an island seen in a dream bubble above Leo at the jet door
    setMarina(lt, { dock: false });
    exec(540, STAND + 60, 0.9, LEOR({ arms: ['chin', 'down'], face: 'smile', shades: true }));
    scr(() => { const k = inK(st, 0.05, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, 0, 300, 190, 0, 0, TAU); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 280, 172, 0, 0, TAU); ctx.clip(); ctx.fillStyle = '#5ac8f0'; ctx.fillRect(-300, -200, 600, 400); xs(cbP.ell(0, 80, 200, 60), '#f2dc9a', { flat: true, shade: 0, lw: 3 }); cbLine([[-40, 70], [-20, -60]], { w: 10, c: '#7a5a3a' }); xs(cbP.ell(-20, -70, 80, 26, 0.2), '#3f8f4f', { flat: true, shade: 0, lw: 3 }); ctx.restore(); ctx.restore(); });
  } else {   // a sunset on his own yacht: Leo on a lounge chair with a drink
    bgGrad('#ff8a5a', '#ffd0a0'); xs(cbP.ell(540, 950, 160, 160), '#ffe0a0', { flat: true, shade: 0, line: false }); const sea = ctx.createLinearGradient(0, 1000, 0, H + 400); sea.addColorStop(0, '#c0587a'); sea.addColorStop(1, '#3a2a6a'); ctx.fillStyle = sea; ctx.fillRect(-400, 1000, W + 800, 1400);
    xs(cbP.rr(-400, 1400, W + 800, 600, 0), '#c8a07a', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 12; i++) cbLine([[-300 + i * 120, 1400], [-300 + i * 120, 2000]], { w: 3, c: '#9a7652' });
    exec(540, 1520, 0.9, LEOR({ jacket: null, shirt: '#f4f5f8', legs: 'sit', arms: ['head', 'front'], face: 'smile', shades: true, hold: [null, (hx, hy) => { xs(cbP.poly([[hx - 30, hy - 60], [hx + 30, hy - 60], [hx, hy - 10]]), 'rgba(255,200,120,0.8)', { flat: true, shade: 0, lw: 3 }); cbLine([[hx, hy - 10], [hx, hy + 20]], { w: 4, c: INK }); }] }));
    scr(() => pill('SEU PRÓPRIO IATE', 540, 450, 54, cardIn(lt, cue(p, 'próprio') - 0.2), '#16132a', '#fff', { ring: '#ff8a5a' }));
  }
});
// 33 "Mas, no meio da comemoração, o celular toca. É o seu advogado."
scene('call', { z1: 1.0, z2: 1.35, ty: 920 }, (p, lt, st) => {
  if (p.setup === 1) {   // the party on deck, lights, then the phone rings (everything freezes)
    setNightCity(lt, { seed: 'party' }); perspFloor(1250, '#3a2f5a');
    const tc = cue(p, 'toca'), frozen = lt > tc;
    for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = frozen ? 0.1 : 0.3; ctx.translate(540, 200); ctx.rotate(Math.sin(lt * 2 + i) * 0.6); ctx.fillStyle = ['#ff5f8f', '#5bc0ff', '#ffd23f'][i % 3]; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(260, 1600); ctx.lineTo(-260, 1600); ctx.fill(); ctx.restore(); }
    exec(540, STAND - (frozen ? 0 : Math.abs(Math.sin(lt * 7)) * 30), 0.95, LEOR({ arms: frozen ? ['down', 'front'] : ['fist', 'up'], face: frozen ? 'shock' : 'grin', shades: !frozen, hold: [null, frozen ? (hx, hy) => bigPhone(hx - 20 + vib(lt, tc, 99, 5), hy - 30, 0.26) : null] }));
    if (!frozen) cbConfetti('party', 40);
    scr(() => { if (frozen) bigText('TRIIIM', 800 + shake(lt, tc, 6), 560, 70, inK(lt, tc, 0.2), { color: '#fff', rot: 0.1 }); });
  } else if (p.setup === 2) {   // the incoming call screen: ADVOGADO, rings
    setGraphic('#1a1538', '#0c0a1e', lt);
    focusAt(540, 960, 300, 'phone');
    bigPhone(540 + vib(lt, 0, 99, 5), 980, 1.25, { screen: () => {
      for (let i = 0; i < 3; i++) { const u = mod(st * 1.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(150, 220, 70 + u * 110, 0, TAU); ctx.stroke(); ctx.restore(); }
      ctx.fillStyle = '#3a3460'; ctx.beginPath(); ctx.arc(150, 220, 70, 0, TAU); ctx.fill(); cbText('DR.', 150, 242, 56, { color: '#fff', stroke: 0 });
      cbText('ADVOGADO', 150, 360, 38, { color: '#fff', stroke: 0 }); cbText('chamando...', 150, 400, 22, { color: 'rgba(255,255,255,0.6)', stroke: 0 });
      for (const [x, c] of [[80, '#ff3b4a'], [220, '#2fd07a']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, 540, 40, 0, TAU); ctx.fill(); }
    } });
  } else {   // Leo answers: the phone at his ear, the face drops
    setSerious(lt);
    exec(540, STAND, 1.0, LEOR({ arms: ['down', 'phone'], face: 'worried', hold: [null, (hx, hy) => bigPhone(hx, hy - 20, 0.2, { rot: 0.3 })] }));
    scr(() => pill('SEU ADVOGADO', 540, 470, 56, cardIn(lt, cue(p, 'advogado') - 0.1), '#16132a', '#fff', { ring: '#ff5a68' }));
  }
});
// 34 "E o que ele fala... muda tudo. Parte dois, só se você comentar quero."
scene('cliff', { z1: 1.0, z2: 1.35, ty: 920 }, (p, lt, st) => {
  if (p.setup === 1) {   // the lawyer in a dark office, a contract on the desk, he talks
    setRoomLux(lt, '#2a2430', '#3a2a22');
    exec(540, STAND, 0.95, LAWYER({ focus: 'adv', arms: ['phone', 'front'], face: 'talk', hold: [null, (hx, hy) => { xs(cbP.rr(hx - 70, hy - 20, 140, 180, 6), '#f6f4ee', { flat: true, shade: 0, lw: 3 }); for (let i = 0; i < 5; i++) cbLine([[hx - 50, hy + 10 + i * 26], [hx + 50, hy + 10 + i * 26]], { w: 4, c: '#9a9aa6' }); }] }));
    scr(() => pill('CONTRATO', 540, 470, 54, cardIn(lt, 0.05), '#16132a', '#fff', { ring: '#ff5a68' }));
  } else if (p.setup === 2) {   // "muda tudo": Leo's shocked close-up, the glass cracks
    setSerious(lt);
    const tm = cue(p, 'muda');
    exec(540, STAND, 1.05, LEOR({ arms: ['head', 'head'], face: 'shock', pale: 0.6 }));
    scr(() => { bigText('MUDA TUDO', 540 + shake(lt, tm, 10), 480, 110, cardIn(lt, tm - 0.05), { color: '#ff3b4a' }); if (lt > tm) { ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; const R = RNG('crack'), cx0 = 820, cy0 = 700; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + R.r(-0.1, 0.1), L = R.r(300, 900); ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0 + Math.cos(a) * L * 0.4 + R.r(-20, 20), cy0 + Math.sin(a) * L * 0.4); ctx.lineTo(cx0 + Math.cos(a) * L, cy0 + Math.sin(a) * L); ctx.stroke(); } for (let r = 60; r < 400; r += 110) { ctx.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU, rr = r * (0.8 + 0.4 * ((i * 7) % 3) / 3); i ? ctx.lineTo(cx0 + Math.cos(a) * rr, cy0 + Math.sin(a) * rr) : ctx.moveTo(cx0 + Math.cos(a) * rr, cy0 + Math.sin(a) * rr); } ctx.stroke(); } ctx.restore(); } });
    flashOver(lt, tm, 0.2, 0.6);
  } else {   // the end card: PARTE 2, comment QUERO
    setGraphic('#231c4a', '#0f0c22', lt);
    focusAt(540, 1000, 260, 'end');
    exec(540, 1760, 0.85, LEOR({ arms: ['point', 'down'], face: 'serious' }));
    scr(() => { bigText('PARTE 2', 540, 520, 150, cardIn(lt, cue(p, 'Parte') - 0.1), { color: '#ffc94a', rot: -0.03 });
      const k = cardIn(lt, cue(p, 'comentar') - 0.2); if (k > 0) { ctx.save(); ctx.translate(540, 800); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-330, -80, 660, 160, 40); ctx.fill(); ctx.beginPath(); ctx.moveTo(-200, 70); ctx.lineTo(-240, 140); ctx.lineTo(-140, 76); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.beginPath(); ctx.roundRect(-330, -80, 660, 160, 40); ctx.stroke();
        cbText('comenta', -150, 18, 44, { color: '#555', stroke: 0 }); cbText('"QUERO"', 150, 22, 64, { color: '#e0404e', stroke: 0 }); ctx.restore(); } });
  }
});
