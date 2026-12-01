// =====================================================================
//  SCENES — "Nascer em junho não é tão ruim". One function per action. p = shot params: p.base = the action's
//  start (a word), p.end, p.setup (1..n). lt = TT - p.base. Everything is drawn in world coords (1080x1920);
//  cards and bubbles go through cbDefer and stay sharp in screen space. Every scene moves on its own, and every
//  face acts: the expression and the gesture change on the words that cause them.
//  Heads drawn with focus:'…' (or focusAt) are the shot's subject: the camera (src/timeline.js) centres them.
// =====================================================================
const SCENES = {}, SCENE_CAM = {};
function scene(name, cam, fn) { SCENE_CAM[name] = cam || {}; SCENES[name] = (p) => fn(p, TT - p.base, p.end - p.base); }
const nrm = (s) => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
function cue(p, w, from = 0) { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w).startsWith(nrm(w))); return x ? x.t0 - p.base : 0; }
const sparkRing = (x, y, r, n = 8, s = 20) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + TT * 1.5; cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, s + 8 * Math.sin(TT * 7 + i)); } };
const bigText = (str, x, y, size, k, o = {}) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText(str, 0, size * 0.36, size, { color: o.color || CB.yellow, stroke: o.stroke ?? Math.max(12, size * 0.14) }); ctx.restore(); };
const bigTextS = (str, x, y, size, k, o = {}) => cbDefer(() => bigText(str, x, y, size, k, o));   // in screen space (top band)
const flashOver = (lt, t0, d = 0.25, a = 0.9, c = '255,255,255') => { const u = (lt - t0) / d; if (u >= 0 && u < 1) cbDefer(() => { ctx.save(); ctx.fillStyle = `rgba(${c},${a * (1 - u)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
const shake = (lt, t0, a = 14, d = 6) => (lt > t0 ? Math.sin(lt * 80) * a * Math.exp(-(lt - t0) * d) : 0);
const labelW = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, size) + 70; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.6), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, size * 0.36, size, { color: fg }); ctx.restore(); };
const label = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => cbDefer(() => labelW(str, x, y, size, k, bg, fg, rot));
const say = (str, lt, t0, o = {}) => { if (lt > t0 - 0.05) cbBubble(str, o.x ?? 540, o.y ?? 520, o.tx ?? 540, o.ty ?? 700, { size: o.size || 60, t: TT - lt + t0 - 0.05 }); };
const AMIGO = (i, o = {}) => ({ age: 'teen', pants: '#3b5f9e', ...[
  { skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.black }, top: { type: 'hoodie', color: '#9be37a' } },
  { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn }, top: { type: 'hoodie', color: '#ff9fb5' } },
  { skin: CB.skin.brown, hair: { style: 'puffs', color: CB.hair.black, tie: '#5bc0ff' }, top: { type: 'hoodie', color: '#b89cff' } },
  { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, top: { type: 'hoodie', color: '#ff9f43' } },
][i % 4], key: 'am' + i, ...o });
const drip = (x, y, lt, seed = 0) => { const u = mod(lt * 1.3 + seed, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(x, y + u * 90, 8, 12), '#9fd4ff', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); };
const JUN = '#3d8fe0';

// the series tag stays on top (src/render.js); the hook title shows in the first line only
function hookTitle() {
  cbDefer(() => {
    bigText('NASCER EM JUNHO', 540, 430, 92, inK(TT, 0.0, 0.25), { color: '#fff', rot: -0.03 });
    bigText('NÃO É TÃO RUIM', 540 + shake(TT, 1.3, 8), 555, 100, inK(TT, 1.22, 0.25), { color: CB.yellow, rot: 0.02 });
  });
}

// ---------------------------------------------------------------- 1 the hook: a newborn crying on a stormy night, centred (synced to the cry)
scene('hookBaby', { z1: 1.15, ty: 930 }, (p, lt) => {
  const ck = cryKJ(TT), cry = ck > 0.35, fl = lt > 0.55 && lt < 0.75 ? 0.9 * (1 - (lt - 0.55) / 0.2) : lt > 1.5 && lt < 1.62 ? 0.6 : 0;
  setHospitalNight({ flash: fl });
  cbCrib(540, FEET + 200, 1.7, false);
  ctx.save(); ctx.translate(540 + shake(lt, 0, 7 * ck, 0.2) + Math.sin(lt * 50) * 5 * ck, 1120 - 10 * ck); ctx.scale(2.3 + 0.06 * ck, 2.3 - 0.04 * ck);
  cbBaby(0, 0, 1, { blanket: '#7fb6e6', skin: CB.skin.tan, eyes: 'closed', mouth: cry ? 'shout' : (ck > 0.1 ? 'o' : 'frown'), focus: 'baby' });
  ctx.restore();
  focusAt(540, 1030, 150, 'baby');
  if (cry) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const u = mod(lt * 2.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(540 + sx * (70 + u * 170), 1010 - Math.sin(u * Math.PI) * 120 + u * 60, 11, 16, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (ck > 0.6) { ctx.save(); ctx.globalAlpha = 0.8; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.35; cbLine([[540 + Math.cos(a) * 260, 900 + Math.sin(a) * 200], [540 + Math.cos(a) * (300 + 40 * ck), 900 + Math.sin(a) * (240 + 40 * ck)]], { w: 9, c: '#ffffff' }); } ctx.restore(); }
  cbDefer(() => { for (const [t0, x, y, r] of [[0.12, 810, 760, 0.12], [0.62, 250, 820, -0.14], [1.55, 830, 1180, 0.1], [1.98, 260, 1200, -0.1]]) { const u = (lt - t0) / 0.42; if (u < 0 || u > 1) continue; const k = u < 0.3 ? EZ.back(u / 0.3) : u > 0.75 ? 1 - (u - 0.75) / 0.25 : 1; bigText('BUÁÁÁ!', x + shake(lt, t0, 6, 6), y, 80, k, { color: '#8fd3ff', rot: r }); } });
  hookTitle();
});

// 2 born on 21 June: dad lifts the baby, a calendar circles the 21
scene('born', { z1: 1.0, z2: 1.3, closeKey: 'dad' }, (p, lt) => {
  setHospitalNight({ monitor: false });
  cbCalendar(860, 560, 0.62, 21, { month: 'JUNHO', head: JUN, circle: clamp((lt - cue(p, '21') + 0.05) / 0.5), rot: 0.05 });
  const lift = EZ.back(clamp((lt - 0.2) / 0.5));
  personAt(480, FEET + 40, 1.0, DAD({ eyes: 'happy', mouth: 'grin', arms: ['high', 'high'], lean: wig(lt, 2, 0.03),
    hold: (x, shY) => cbBaby(0, shY - 160 - 60 * lift + Math.sin(lt * 4) * 5, 0.9, { blanket: '#7fb6e6', skin: CB.skin.tan, eyes: lt > 0.7 ? 'happy' : 'closed', mouth: lt > 0.7 ? 'grin' : 'smile' }) }));
  cbHearts(480, 700, lt, 5);
  label('21 DE JUNHO', 540, 380, 54, inK(lt, cue(p, '21') - 0.05, 0.25), JUN, '#fff', -0.04);
});
// 3 "ah, everybody says June is just downpour": neighbours under umbrellas, grumpy, water pouring
scene('downpour', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRainy();
  const ag = cue(p, 'aguaceiro');
  [[230, 1, '#e0403a'], [540, 3, '#3d8fe0'], [850, 5, '#9b6fe0']].forEach(([x, i, c], k) => {
    const g = personAt(x, FEET + 140 + Math.sin(lt * 2 + k) * 4, 0.82, GUEST(i, { eyes: k === 1 ? 'open' : 'closed', mouth: k === 1 ? 'wavy' : 'frown', brows: 1.5, arms: ['up', 'down'], key: 'dp' + i, focus: k === 1 ? 'g' : undefined, lean: Math.sin(lt * 3 + k) * 0.04 }));
    cbUmbrella(g.head[0] - 100, g.head[1] + 260, 0.9, c, 1, -0.12 + Math.sin(lt * 3 + k) * 0.05);
    drip(g.head[0] - 300, g.head[1] - 60, lt, k * 0.3); drip(g.head[0] + 120, g.head[1] - 40, lt, k * 0.3 + 0.5); });
  cbRainH(lt, 110, lt > ag - 0.2 ? 1 : 0.6);
  cbPuddle(540, FEET + 250, 300, lt, 'dp');
  bigTextS('AGUACEIRO!', 540 + shake(lt, ag, 10, 5), 470, 108, inK(lt, ag - 0.1, 0.25), { color: '#9fd4ff', rot: -0.03 });
  if (lt > 0.1 && lt < 1.3) say('AFF…', lt, 0.25, { y: 560, ty: 760, size: 54 });
});
// 4 your party always ends up wet: the cake under the rain, drooping balloons, the toddler sad and drenched
scene('wetParty', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRainy();
  const mo = cue(p, 'molhada'), wet = clamp((lt - mo + 0.3) / 0.5);
  cbTable(FEET - 10, 230, 850, '#d79b5f', '#ffd8f0');
  cbCake(540, FEET - 10, 0.6, { lines: [['1', 110, JUN]], candles: 1, lit: 1 - wet, c1: '#bfe0ff', c2: '#ffffff' });
  for (const [x, c, k] of [[200, '#ff9fb5', 0], [880, '#ffd23f', 1]]) cbBalloon(x, 560 + wet * 220 + Math.sin(lt * 2 + k) * 6, c, 0.85 - wet * 0.15);
  const b = heroJ(540, FEET - 300, 0.6, TH(0, { eyes: wet > 0.5 ? 'teary' : 'open', mouth: wet > 0.5 ? 'frown' : 'o', brows: -1.5, arms: ['down', 'down'], noShadow: true }));
  cbRainH(lt, 100, 1); drip(b.head[0] - 60, b.top, lt); drip(b.head[0] + 50, b.top + 10, lt, 0.5);
  cbRainCloud(540, 300, 0.9, 1, lt);
  bigTextS('MOLHADA!', 540 + shake(lt, mo, 8, 5), 470, 100, inK(lt, mo - 0.1, 0.25), { color: '#9fd4ff', rot: 0.03 });
});
// 5 but you are born on the longest day of the year: the clouds split, a giant sun, a long ribbon of daylight
scene('longestDay', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const lo = cue(p, 'longo'), open = EZ.o3(clamp((lt - 0.1) / 0.6));
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, cbMix('#7d8aa0', '#5cc2ff', open)); g.addColorStop(1, cbMix('#b8c3d2', '#fff1b8', open)); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = open; cbRays(540, 520, 900, 1500, 0, 0.3); ctx.restore();
  cbSun(540, 560, 130 + 20 * open, lt, { shades: lt > lo });
  cbShape(cbP.multi(cbP.ell(160 - open * 380, 420, 260, 120), cbP.ell(920 + open * 380, 440, 260, 120)), '#8e98aa', { bb: [300, 560], shade: 10, outer: true });
  focusAt(540, 560, 220, 'sun');
  const gg = ctx.createLinearGradient(0, FLOOR, 0, H); gg.addColorStop(0, '#6cc46a'); gg.addColorStop(1, '#8fdc7c'); ctx.fillStyle = gg; ctx.fillRect(-300, FLOOR, W + 600, H);
  cbDefer(() => { const k = inK(lt, lo - 0.15, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 1180); ctx.scale(k, k);
    cbShape(cbP.rr(-420, -60, 840, 120, 60), '#ffffff', { flat: true, shade: 0, lw: 7 }); cbShape(cbP.rr(-410, -50, 820 * clamp((lt - lo) / 0.8) + 1, 100, 50), '#ffd23f', { flat: true, shade: 0, line: false }); cbText('☀ 13h40 DE SOL', 0, 22, 56, { color: CB.line, stroke: 0 }); ctx.restore(); });
  label('O DIA MAIS LONGO', 540, 380, 56, inK(lt, lo - 0.2, 0.25), '#ff9f43', '#fff', -0.03);
});
// 6 nobody in the hospital had so many hours of light to meet you: the whole family crowding in, sunlight, a clock spinning
scene('hospitalLight', { z1: 1.0, z2: 1.3, ty: 1000, closeKey: 'mama' }, (p, lt) => {
  cbRoom('#fff1cf', '#e7dccd', FLOOR, { pattern: 'tiles', tileFrom: 640, floorPattern: 'boards' });
  cbWindow(640, 240, 340, 320, (x, y, w, h) => { ctx.fillStyle = '#9fdcff'; ctx.fillRect(x, y, w, h); cbSun(x + w * 0.6, y + h * 0.45, 60, lt); });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbRays(780, 300, 600, 1500, -0.4, 0.28); ctx.restore();
  ctx.save(); ctx.translate(200, 420); cbShape(cbP.ell(0, 0, 90, 90), '#fff', { flat: true, shade: 0, lw: 6 }); const a = lt * 6; cbLine([[0, 0], [Math.cos(a) * 70, Math.sin(a) * 70]], { w: 7, c: '#e0403a' }); cbLine([[0, 0], [Math.cos(a / 12) * 45, Math.sin(a / 12) * 45]], { w: 9 }); ctx.restore();
  [[160, 0], [920, 4], [300, 3], [780, 1]].forEach(([x, i], k) => personAt(x, FEET + 150 + bounceY(lt, 0.2 + k * 0.15, 26), 0.72, GUEST(i, { eyes: 'happy', mouth: k % 2 ? 'grin' : 'o', arms: k % 2 ? ['cheek', 'cheek'] : ['wave', 'down'], key: 'hl' + i, look: x < 540 ? 0.6 : -0.6 })));
  personAt(540, FEET + 60, 1.0, MAMA({ eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], hold: (x, shY) => cbBaby(0, shY + 90 + Math.sin(lt * 3) * 4, 0.9, { blanket: '#7fb6e6', skin: CB.skin.tan, eyes: 'happy', mouth: 'grin' }) }));
  label('TANTAS HORAS DE LUZ', 540, 380, 52, inK(lt, cue(p, 'horas') - 0.15, 0.25), CB.yellow, CB.line, 0.03);
});
// 7 and they say whoever is born in June is born lucky with money: coins rain on the crib, the baby giggles, a golden glow
scene('luckyMoney', { z1: 1.0, z2: 1.35, ty: 980 }, (p, lt) => {
  const di = cue(p, 'dinheiro'), so = cue(p, 'sorte');
  setRadial(lt > so ? '#ffe58a' : '#fff2c8', lt > so ? '#ffd23f' : '#ffe9a8');
  cbCrib(540, FEET + 200, 1.5, false);
  ctx.save(); ctx.translate(540, 1090 + Math.sin(lt * 5) * 6); ctx.scale(2.0, 2.0);
  cbBaby(0, 0, 1, { blanket: '#7fb6e6', skin: CB.skin.tan, eyes: lt > so ? 'happy' : 'open', mouth: lt > di ? 'grin' : 'o', focus: 'baby' }); ctx.restore();
  focusAt(540, 1010, 150, 'baby');
  if (lt > so - 0.2) cbCoinRain(lt - so, 26, 'lm', { y1: FEET + 150 });
  sparkRing(540, 1010, 260, 8, 22);
  bigTextS('SORTE PRO DINHEIRO', 540, 470, 82, inK(lt, so - 0.1, 0.25), { color: GOLD, rot: -0.03 });
  label('DIZEM QUE…', 540, 640, 44, inK(lt, 0.05, 0.25), '#ffffff', CB.line, 0.04);
});

// ---------------------------------------------------------------- age cards
scene('ageCard', { z1: 1.0, ty: 1040 }, (p, lt) => {
  ({ 6: () => setRainy(), 8: () => setHome(), 11: () => { setHome(); cbBunting(-20, 260, W + 40, 'br'); }, 15: () => { setOutside(); cbFairyLights(300, lt); }, 18: () => setRainy({ night: true }), 25: () => setCard('#7fb6e6') }[p.age] || setHome)();
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.3);
    ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-0.04 + wig(lt, 5, 0.02));
    ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12;
    const w = Math.max(560, cbTextW(p.title, 150) + 120);
    ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-w / 2, -130, w, 260, 36); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
    cbText(p.title, 0, 56, 150, { color: p.c1 || CB.coral });
    ctx.restore();
  });
  const y = FEET + 140 + 420 * (1 - EZ.back(clamp((lt - 0.05) / 0.35)));
  heroJ(540, y + bounceY(lt, 0.4, 40), 1.05, TH(p.age, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], lean: wig(lt, 7, 0.06) }));
  if (p.age === 6 || p.age === 18) cbRainH(lt, 60, 0.6);
  if (p.age === 11 || p.age === 15) cbConfetti('age' + p.age, 24);
  if (p.age === 25) cbCoinRain(lt, 10, 'a25');
});

// ---------------------------------------------------------------- 6: the rains start, the boots, every puddle in the neighbourhood
scene('rainStarts', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const st = EZ.o3(clamp(lt / 0.8));
  setRainy({ flash: lt > 0.3 && lt < 0.45 ? 0.5 : 0 });
  cbRainH(lt, Math.round(30 + 90 * st), 1);
  const b = heroJ(540, FEET + 120, 1.0, TH(6, { eyes: 'wide', mouth: 'o', arms: ['high', 'high'], look: 0, lean: wig(lt, 3, 0.03) }));
  cbExcl(b.head[0] + b.r * 1.5, b.top - 40, 0.7, lt, 0.2);
  for (let i = 0; i < 6; i++) { const u = mod(lt * 2 + i / 6, 1); cbShape(cbP.ell(b.head[0] - 120 + i * 48, b.top - 120 + u * 180, 9, 14), '#9fd4ff', { flat: true, shade: 0, lw: 2.5 }); }
  cbPuddle(300, FEET + 230, 180, lt, 'rs1'); cbPuddle(820, FEET + 250, 160, lt, 'rs2');
  label('COMEÇAM AS CHUVAS', 540, 380, 52, inK(lt, cue(p, 'chuvas') - 0.15, 0.25), '#9fd4ff', CB.line, -0.03);
});
scene('boots', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setRadial('#ffe58a', '#fff2b8');
  const ga = cue(p, 'galochas'), pop = EZ.back(clamp((lt - ga + 0.15) / 0.35));
  const b = heroJ(540, FEET + 130 + bounceY(lt, ga, 50), 0.95, TH(6, { eyes: lt > ga - 0.1 ? 'happy' : 'wide', mouth: lt > ga - 0.1 ? 'grin' : 'o', arms: lt > ga - 0.2 ? ['high', 'high'] : ['front', 'front'], blush: 1, lean: wig(lt, 6, 0.05),
    hold: (x, shY) => { if (pop > 0) { ctx.save(); ctx.globalAlpha = clamp(pop * 2); cbBoots(0, shY - 160 - 40 * pop, 0.42 + 0.08 * pop, TH_C, lt); ctx.restore(); } } }));
  sparkRing(b.head[0], b.head[1] - 120, 300, 6, 20);
  label('GALOCHAS!', 540, 380, 70, inK(lt, ga - 0.1, 0.25), TH_C, CB.line, -0.05);
  void b;
});
scene('puddles', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRainy(); cbRainH(lt, 50, 0.6);
  const jumpT = 0.75, ph = mod(lt / jumpT, 1), n = Math.floor(lt / jumpT), x = 540, scroll = mod(lt * 260, 440);
  const air = Math.sin(ph * Math.PI);
  for (let i = -1; i < 4; i++) cbPuddle(i * 440 + 320 - scroll, FEET + 260, 120, lt, 'pp' + i);
  cbPuddle(x, FEET + 230, 190, lt, 'ppx');
  cbSplash(x, FEET + 230, 1.1, ph < 0.35 && n > 0 ? ph / 0.35 : 0);
  heroJ(x, FEET + 150 - air * 180, 0.95, TH(6, { eyes: 'happy', mouth: air > 0.3 ? 'shout' : 'grin', arms: air > 0.3 ? ['high', 'high'] : ['up', 'up'], sq: air < 0.15 ? 0.06 : -0.04, lean: Math.sin(ph * TAU) * 0.08 }));
  bigTextS('SPLASH!', 540 + shake(lt, n * jumpT, 8, 6), 470, 104, inK(lt, cue(p, 'poças') - 0.1, 0.25), { color: '#9fd4ff', rot: 0.04 });
  label('TODAS AS POÇAS DO BAIRRO', 540, 640, 40, inK(lt, cue(p, 'bairro') - 0.15, 0.25), '#ffffff', CB.line, -0.02);
});

// ---------------------------------------------------------------- 8: Father's Day on your birthday, one cake for two, the first slice
scene('fathersDay', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  setHome();
  const pa = cue(p, 'Dia'), cl = clamp((lt - pa + 0.1) / 0.5);
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.03); cbCalendar(0, 0, 0.62, 21, { month: 'JUNHO', head: JUN, circle: clamp((lt - cue(p, 'aniversário') + 0.1) / 0.5) }); ctx.restore();
  personAt(330, FEET + 120, 1.0, DAD({ eyes: lt > pa ? 'wide' : 'happy', mouth: lt > pa ? 'o' : 'smile', arms: lt > pa ? ['cheek', 'down'] : ['down', 'down'], look: 0.6 }));
  heroJ(760, FEET + 150, 0.95, TH(8, { eyes: lt > pa ? 'wide' : 'open', mouth: lt > pa ? 'o' : 'smile', arms: lt > pa ? ['down', 'cheek'] : ['down', 'down'], look: -0.6, top: { type: 'hoodie', color: TH_C } }));
  cbDefer(() => { const k = inK(lt, pa - 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 820 + shake(lt, pa, 6, 6)); ctx.scale(k, k); ctx.rotate(0.04); cbShape(cbP.rr(-250, -50, 500, 100, 30), '#5f7dd8', { flat: true, shade: 0, lw: 6 }); cbText('DIA DOS PAIS', 0, 22, 56, { color: '#fff' }); ctx.restore(); });
  void cl;
});
scene('shareCake', { z1: 1.0, z2: 1.1, ty: 1000 }, (p, lt) => {
  setHome(); cbBunting(-20, 260, W + 40);
  cbTable(FEET + 20, 180, 900, '#d79b5f', '#ffd8f0');
  personAt(300, FEET - 40, 0.85, DAD({ eyes: 'happy', mouth: 'grin', arms: ['up', 'wave'], noShadow: true, look: 0.5 }));
  heroJ(780, FEET - 20, 0.8, TH(8, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], noShadow: true, look: -0.5, top: { type: 'hoodie', color: TH_C } }));
  cbCake(540, FEET + 20, 0.62, { lines: [['PAPAI', 64, '#5f7dd8'], ['& THEO', 60, '#ff9f43']], candles: 2, lit: 1, c1: '#bfe0ff', c2: '#ffffff' });
  cbConfetti('sc', 26);
  label('UM BOLO PRA DOIS', 540, 380, 54, inK(lt, cue(p, 'bolo') - 0.15, 0.25), CB.yellow, CB.line, -0.03);
});
scene('firstSlice', { z1: 1.0, z2: 1.15, ty: 980 }, (p, lt) => {
  setHome();
  const pr = 0.3, give = EZ.o3(clamp((lt - 0.2) / 0.6));
  personAt(330, FEET + 120, 1.0, DAD({ eyes: 'happy', mouth: 'smile', arms: ['down', 'point'], look: 0.6 }));
  heroJ(760, FEET + 150 + bounceY(lt, pr + 0.4, 30), 0.95, TH(8, { eyes: give > 0.8 ? 'happy' : 'wide', mouth: give > 0.8 ? 'grin' : 'o', arms: ['down', give > 0.6 ? 'front' : 'down'], look: -0.6, blush: give, top: { type: 'hoodie', color: TH_C } }));
  ctx.save(); ctx.translate(lerp(420, 640, give), 1290); cbShape(cbP.ell(0, 30, 80, 22), '#ffffff', { bb: [10, 50], shade: 4 }); cbShape(cbP.poly([[-60, 20], [60, 20], [40, -70], [-60, -40]]), '#bfe0ff', { bb: [-70, 20], shade: 8 }); cbShape(cbP.poly([[-60, -40], [40, -70], [30, -84], [-64, -56]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-10, -70, 14, 12), '#ff5f8f', { flat: true, shade: 0, lw: 3 }); ctx.restore();
  if (give > 0.8) cbHearts(700, 720, lt, 4);
  label('O PRIMEIRO PEDAÇO', 540, 380, 52, inK(lt, pr - 0.1, 0.25), '#ff9fb5', '#fff', 0.03);
});

// ---------------------------------------------------------------- 11: every four years the World Cup; the party comes with a match
scene('worldCup', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setHome(); cbBunting(-20, 240, W + 40, 'br');
  const co = cue(p, 'Copa');
  cbTV(540, 740, 0.85, lt, {});
  focusAt(540, 1000, 220, 'tv');
  heroJ(540, FEET + 200 + bounceY(lt, co, 40), 0.85, TH(11, { top: JERSEY, eyes: lt > co ? 'wide' : 'happy', mouth: lt > co ? 'shout' : 'grin', arms: lt > co ? ['high', 'high'] : ['front', 'front'] }));
  cbDefer(() => { const k = inK(lt, cue(p, '4') - 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(840, 560); ctx.scale(k, k); ctx.rotate(0.08); cbShape(cbP.ell(0, 0, 100, 100), '#3fbf6a', { flat: true, shade: 0, lw: 6 }); cbText('4', 0, 10, 90, { color: '#fff' }); cbText('ANOS', 0, 60, 34, { color: '#fff', stroke: 6 }); ctx.restore(); });
  label('COPA DO MUNDO', 540, 380, 60, inK(lt, co - 0.1, 0.25), '#3fbf6a', CB.yellow, -0.03);
});
scene('partyGame', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setHome(); cbBunting(-20, 240, W + 40, 'br');
  const jo = cue(p, 'jogo'), goal = clamp((lt - jo - 0.1) / 0.6);
  cbTV(540, 650, 0.62, lt, { goal, score: 'BRA 2 x 0' });
  [[170, 0], [910, 2], [330, 3], [750, 1]].forEach(([x, i], k) => personAt(x, FEET + 170 + bounceY(lt, jo + 0.1 + k * 0.06, 50), 0.66, AMIGO(i, { age: 'kid', top: JERSEY, eyes: goal > 0 ? 'happy' : 'open', mouth: goal > 0 ? 'shout' : 'o', arms: goal > 0 ? ['high', 'high'] : ['front', 'chin'], key: 'pg' + i })));
  heroJ(540, FEET + 150 + bounceY(lt, jo + 0.05, 60), 0.9, TH(11, { top: JERSEY, eyes: goal > 0 ? 'happy' : 'open', mouth: goal > 0 ? 'shout' : 'grin', arms: goal > 0 ? ['high', 'high'] : ['wave', 'down'] }));
  if (goal > 0) { cbConfetti('pg', 40); flashOver(lt, jo + 0.1, 0.25, 0.5, '255,230,120'); }
  cbBalloon(130, 520, '#3fbf6a', 0.8); cbBalloon(950, 540, CB.yellow, 0.8);
  label('FESTA COM JOGO!', 540, 380, 56, inK(lt, cue(p, 'festa') - 0.1, 0.25), CB.yellow, '#2f8a4a', -0.03);
});

// ---------------------------------------------------------------- 15: the party starts with sun, the light lasts till late
scene('sunParty', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOutside(); cbFairyLights(300, lt);
  cbSun(820, 520, 90, lt, { shades: true });
  [[190, 0], [890, 1]].forEach(([x, i], k) => personAt(x, FEET + 150 + bounceY(lt, 0.3 + k * 0.2, 24), 0.78, AMIGO(i, { eyes: 'happy', mouth: 'grin', arms: k ? ['high', 'front'] : ['front', 'high'], key: 'sp' + i })));
  heroJ(540, FEET + 120, 1.0, TH(15, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], lean: wig(lt, 4, 0.05) }));
  cbConfetti('sp', 20);
  label('FESTA COM SOL', 540, 380, 58, inK(lt, cue(p, 'sol') - 0.15, 0.25), '#ff9f43', '#fff', -0.03);
});
scene('lateLight', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const ta = cue(p, 'tarde'), k = clamp(lt / Math.max(0.8, ta + 0.4));
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, cbMix('#7fd0ff', '#ff8a5c', k)); g.addColorStop(1, cbMix('#d6f2ff', '#ffd27a', k)); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  cbSun(540, lerp(520, 820, k), 100, lt);
  const gg = ctx.createLinearGradient(0, FLOOR, 0, H); gg.addColorStop(0, '#6cc46a'); gg.addColorStop(1, '#8fdc7c'); ctx.fillStyle = gg; ctx.fillRect(-300, FLOOR, W + 600, H);
  cbFairyLights(300, lt);
  ctx.save(); ctx.translate(880, 520); cbShape(cbP.ell(0, 0, 80, 80), '#fff', { flat: true, shade: 0, lw: 6 }); cbLine([[0, 0], [0, -55]], { w: 7 }); const a = -Math.PI / 2 + lt * 3; cbLine([[0, 0], [Math.cos(a) * 60, Math.sin(a) * 60]], { w: 6, c: '#e0403a' }); ctx.restore();
  [[170, 2], [910, 3]].forEach(([x, i], k2) => personAt(x, FEET + 150 + Math.sin(lt * 6 + k2) * 10, 0.78, AMIGO(i, { eyes: 'happy', mouth: 'grin', arms: ['high', 'high'], key: 'll' + i, lean: Math.sin(lt * 6 + k2) * 0.08 })));
  heroJ(540, FEET + 120 + Math.sin(lt * 6) * 10, 1.0, TH(15, { eyes: 'happy', mouth: 'shout', arms: ['high', 'up'], lean: Math.sin(lt * 6) * 0.08 }));
  cbNotes(540, 700, lt, 5, '#fff');
  label('ATÉ TARDE!', 540, 380, 64, inK(lt, ta - 0.15, 0.25), '#ff7a59', '#fff', 0.03);
});

// ---------------------------------------------------------------- 18: it rains on the party; nobody leaves; everybody dances in the rain
scene('rainOnParty', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const ch = cue(p, 'chove'), th = lt > ch && lt < ch + 0.15 ? 0.8 : 0;
  setRainy({ night: true, flash: th }); cbFairyLights(300, lt);
  cbRainH(lt, 110, 1);
  [[200, 0], [880, 1]].forEach(([x, i], k) => personAt(x, FEET + 150, 0.78, AMIGO(i, { age: 'adult', eyes: 'wide', mouth: 'o', arms: ['cheek', 'cheek'], key: 'rp' + i })));
  const b = heroJ(540, FEET + 120 + shake(lt, ch, 8, 4), 1.0, TH(18, { eyes: 'wide', mouth: 'shout', brows: -1.5, arms: ['high', 'high'] }));
  drip(b.head[0] - 70, b.top, lt); drip(b.head[0] + 60, b.top + 10, lt, 0.4);
  bigTextS('CHOVEU!', 540 + shake(lt, ch, 12, 5), 470, 110, inK(lt, ch - 0.1, 0.25), { color: '#9fd4ff', rot: -0.04 });
});
scene('nobodyLeaves', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRainy({ night: true }); cbFairyLights(300, lt); cbRainH(lt, 80, 0.8);
  const em = cue(p, 'embora');
  [[140, 0], [340, 2], [740, 1], [940, 3]].forEach(([x, i], k) => { const g = personAt(x, FEET + 160, 0.7, AMIGO(i, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: k % 2 ? ['up', 'hip'] : ['hip', 'up'], key: 'nl' + i, lean: wig(lt + k, 3, 0.05) }));
    if (k === 1 || k === 2) cbUmbrella(g.head[0] + (k === 1 ? 110 : -110), g.head[1] + 240, 0.8, ['#e0403a', '#ffd23f'][k - 1], 1, (k === 1 ? 0.1 : -0.1)); });
  heroJ(540, FEET + 120, 1.0, TH(18, { eyes: 'happy', mouth: 'grin', arms: ['hip', 'hip'], lean: wig(lt, 3, 0.04) }));
  cbDefer(() => { const k = inK(lt, em - 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-360, -70, 720, 140, 40), '#ffffff', { flat: true, shade: 0, lw: 7 }); cbText('NINGUÉM VAI EMBORA', 0, 22, 56, { color: CB.red }); ctx.restore(); });
});
scene('danceRain', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRainy({ night: true }); cbFairyLights(300, lt); cbRainH(lt, 90, 0.9);
  const da = cue(p, 'dançando'), beat = Math.sin(lt * 8);
  for (let i = 0; i < 3; i++) cbPuddle(200 + i * 340, FEET + 240, 150, lt, 'dr' + i);
  [[160, 0], [920, 1], [330, 2], [750, 3]].forEach(([x, i], k) => personAt(x, FEET + 170 - Math.abs(Math.sin(lt * 8 + k)) * 30, 0.7, AMIGO(i, { age: 'adult', eyes: 'happy', mouth: k % 2 ? 'shout' : 'grin', arms: (Math.floor(lt * 4) + k) % 2 ? ['high', 'up'] : ['up', 'high'], key: 'dr' + i, lean: Math.sin(lt * 8 + k) * 0.12 })));
  heroJ(540, FEET + 130 - Math.abs(beat) * 40, 1.0, TH(18, { eyes: 'happy', mouth: 'shout', arms: (Math.floor(lt * 4)) % 2 ? ['high', 'wave'] : ['wave', 'high'], lean: beat * 0.12 }));
  cbSplash(540, FEET + 240, 1, mod(lt * 1.3, 1));
  cbNotes(540, 650, lt, 6, '#fff');
  bigTextS('DANÇANDO NA CHUVA!', 540, 470, 86, inK(lt, da - 0.1, 0.25), { color: CB.yellow, rot: 0.03 });
});

// ---------------------------------------------------------------- the curious fact: Juno, goddess of weddings… and of money; the first mint
scene('curiousFact', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setCard('#7fb6e6');
  const b = heroJ(540, FEET + 120, 1.0, TH(18, { eyes: 'wide', mouth: 'o', arms: ['chin', 'down'], lean: wig(lt, 3, 0.04) }));
  cbExcl(b.head[0] + b.r * 1.6, b.top - 40, 0.8, lt, 0.2);
  cbDefer(() => { const k = inK(lt, 0.0, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 540); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-330, -90, 660, 180, 40), '#ffffff', { flat: true, shade: 0, lw: 8 }); cbText('DADO CURIOSO', 0, 26, 76, { color: '#e0403a' }); ctx.restore(); });
});
const setRome = () => { const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#8fd3ff'); g.addColorStop(1, '#ffeec8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); cbClouds(-100, 140, W + 200, 300, 'rm');
  for (let i = 0; i < 4; i++) cbShape(cbP.rr(-60 + i * 330, FLOOR - 70 - (i % 2) * 40, 18, 110 + (i % 2) * 40, 8), '#3f7a4a', { flat: true, shade: 0, lw: 3 });
  const gg = ctx.createLinearGradient(0, FLOOR, 0, H); gg.addColorStop(0, '#e8d9b8'); gg.addColorStop(1, '#f4ead2'); ctx.fillStyle = gg; ctx.fillRect(-300, FLOOR, W + 600, H); };
scene('juno', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRome(); cbTemple(540, FLOOR + 30, 0.95, {});
  const ju = cue(p, 'Juno'), appear = EZ.back(clamp((lt - ju + 0.25) / 0.45));
  if (appear > 0) { ctx.save(); ctx.globalAlpha = clamp(appear); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 950, 420, '#fff4c0', 0.6); ctx.restore();
    ctx.save(); ctx.globalAlpha = clamp(appear); const j = personAt(540, FEET + 120 + (1 - clamp(appear)) * 80, 0.95, JUNO({ eyes: 'happy', mouth: 'smile', arms: ['wave', 'down'] })); cbDiadem(j.head, j.r); ctx.restore(); sparkRing(j.head[0], j.head[1], j.r * 1.8, 6, 18); }
  else focusAt(540, 900, 220, 'temple');
  bigTextS('JUNHO ← JUNO', 540, 470, 92, inK(lt, ju - 0.1, 0.25), { color: '#fff', rot: -0.03 });
});
scene('junoWedding', { z1: 1.0, z2: 1.3, ty: 1000, closeKey: 'juno' }, (p, lt) => {
  setRome();
  const ca = cue(p, 'casamentos');
  cbArch && cbArch(540, FLOOR + 60, 1.0, lt);
  personAt(300, FEET + 140, 0.85, NOIVA({ eyes: 'happy', mouth: 'grin', arms: ['front', 'down'], look: 0.5 }));
  personAt(780, FEET + 140, 0.85, NOIVO({ eyes: 'happy', mouth: 'grin', arms: ['down', 'front'], look: -0.5 }));
  const j = personAt(540, FEET - 60 + Math.sin(lt * 2) * 10, 0.7, JUNO({ eyes: 'happy', mouth: 'grin', arms: ['high', 'high'], noShadow: true })); cbDiadem(j.head, j.r);
  cbHearts(540, 900, lt, 7);
  label('DEUSA DOS CASAMENTOS', 540, 380, 50, inK(lt, ca - 0.2, 0.25), '#ff9fb5', '#fff', -0.03);
});
scene('junoMoney', { z1: 1.05, z2: 1.35, ty: 980 }, (p, lt) => {
  const di = cue(p, 'dinheiro');
  setRadial(lt > di - 0.1 ? '#ffe58a' : '#ffd8f0', lt > di - 0.1 ? GOLD : '#ffb4c8');
  const j = personAt(540, FEET + 120 + bounceY(lt, di, 40), 1.0, JUNO({ eyes: lt > di ? 'wide' : 'happy', mouth: lt > di ? 'grin' : 'smile', arms: lt > di ? ['high', 'high'] : ['front', 'down'], look: 0 }));
  cbDiadem(j.head, j.r);
  if (lt > di - 0.1) cbCoinRain(lt - di, 24, 'jm');
  bigTextS('…E DO DINHEIRO!', 540 + shake(lt, di, 10, 5), 470, 96, inK(lt, di - 0.1, 0.25), { color: GOLD, rot: 0.03 });
});
scene('mint', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRome();
  const mo = cue(p, 'moeda'), te = cue(p, 'templo');
  cbTemple(540, FLOOR + 30, 0.95, { label: 'IVNO MONETA', door: true, glow: clamp((lt - mo + 0.2) / 0.5) });
  focusAt(540, 860, 230, 'temple');
  for (let i = 0; i < 6; i++) { const u = mod(lt * 0.9 + i / 6, 1); if (lt < mo - 0.2) break; cbCoin(540 + (i - 2.5) * 60 + Math.sin(u * 6 + i) * 30, 900 - u * 520, 30, lt * 6 + i); }
  personAt(190, FEET + 170, 0.66, GUEST(3, { eyes: 'wide', mouth: 'o', arms: ['cheek', 'down'], key: 'r1', look: 0.6, top: { type: 'dress', color: '#fbf6ec' } }));
  personAt(890, FEET + 170, 0.66, GUEST(1, { eyes: 'wide', mouth: 'grin', arms: ['down', 'point'], key: 'r2', look: -0.6, top: { type: 'dress', color: '#e7d6ff' } }));
  label('A 1ª CASA DA MOEDA', 540, 380, 52, inK(lt, mo - 0.2, 0.25), GOLD, CB.line, -0.03);
  label('NO TEMPLO DELA', 540, 470, 40, inK(lt, te - 0.15, 0.25), '#ffffff', CB.line, 0.03);
});
scene('moedaWord', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setCard('#ffd27a');
  const mo = cue(p, 'moeda');
  const sp = EZ.o3(clamp((lt - 0.1) / 0.8));
  cbCoin(540, 1060, 200, lt * 3 * (1 - sp) + sp * 0.01);
  focusAt(540, 1060, 200, 'coin');
  cbDefer(() => { const k = inK(lt, 0.1, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); cbShape(cbP.rr(-330, -70, 660, 140, 36), '#fff', { flat: true, shade: 0, lw: 7 }); cbText('MONETA', -165, 22, 58, { color: '#8a6a3a' }); cbShape(cbP.poly([[-20, -12], [30, -12], [30, -32], [70, 0], [30, 32], [30, 12], [-20, 12]]), CB.line, { flat: true, shade: 0, line: false }); cbText('MOEDA', 200, 22, 58, { color: '#e0a419', stroke: 8 }); ctx.restore(); } });
  bigTextS('"MOEDA"!', 540 + shake(lt, mo, 8, 5), 720, 110, inK(lt, mo - 0.1, 0.25), { color: GOLD, rot: -0.03 });
});
// ---------------------------------------------------------------- the millionaires, the richest man (born on 28 June)
scene('millionaires', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRadial('#2f8a4a', '#3fae5a');
  const mi = cue(p, 'milionários'), ju = cue(p, 'junho');
  [[180, 1], [360, 3], [720, 0], [900, 5]].forEach(([x, i], k) => { const g = personAt(x, FEET + 160 + bounceY(lt, mi + k * 0.08, 30), 0.72, GUEST(i, { eyes: 'happy', mouth: 'grin', arms: k % 2 ? ['high', 'hip'] : ['hip', 'high'], key: 'ml' + i, top: { type: 'shirt', color: '#2f3e55' }, glasses: k === 2 }));
    if (k % 2) cbMoneyStack(g.head[0] + 60, FEET + 160, 0.4, 4, clamp((lt - mi) / 0.6)); });
  heroJ(540, FEET + 130, 0.95, TH(18, { eyes: 'wide', mouth: 'o', arms: ['cheek', 'cheek'] }));
  cbCoinRain(lt, 16, 'mil', { s: 0.8 });
  cbDefer(() => { const k = inK(lt, ju - 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); ctx.rotate(0.03); cbShape(cbP.rr(-300, -70, 600, 140, 36), '#fff', { flat: true, shade: 0, lw: 7 }); cbText('NASCERAM EM JUNHO', 0, 20, 52, { color: '#2f8a4a' }); ctx.restore(); });
  bigTextS('MILIONÁRIOS', 540, 420, 96, inK(lt, mi - 0.1, 0.25), { color: GOLD, rot: -0.03 });
});
scene('richest', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141a3a'); g.addColorStop(1, '#3a2f6a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 30; i++) { ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * Math.sin(lt * 4 + i); cbSparkle((i * 137) % W, (i * 263) % 1200, 8); ctx.restore(); }
  const up = EZ.io(clamp(lt / 1.6));
  cbRocket(540, 1050 - up * 260, 1.4, lt);
  focusAt(540, 930 - up * 260, 220, 'rocket');
  cbMoneyStack(220, 1450, 0.6, 6, clamp(lt / 0.8)); cbMoneyStack(860, 1450, 0.6, 7, clamp(lt / 0.9));
  cbDefer(() => { const k = inK(lt, cue(p, 'rico') - 0.15, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); ctx.rotate(-0.03); cbShape(cbP.rr(-380, -110, 760, 220, 40), '#fff', { flat: true, shade: 0, lw: 7 }); cbText('O HOMEM MAIS', 0, -18, 56, { color: CB.line }); cbText('RICO DO MUNDO', 0, 62, 64, { color: GOLD2, stroke: 8 }); ctx.restore(); });
  label('ELON MUSK', 540, 680, 56, inK(lt, cue(p, 'Elon') - 0.1, 0.25), '#e0403a', '#fff', 0.03);
});
scene('musk28', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setRadial('#ffe58a', GOLD);
  ctx.save(); ctx.translate(540, 940 + shake(lt, 0.05, 10, 5)); ctx.rotate(-0.04 + wig(lt, 3, 0.02)); cbCalendar(0, 0, 1.0, 28, { month: 'JUNHO', head: JUN, circle: clamp((lt - 0.2) / 0.5) }); ctx.restore();
  focusAt(540, 940, 240, 'cal');
  cbCoinRain(lt, 14, 'm28', { s: 0.8 });
  bigTextS('28 DE JUNHO!', 540, 470, 104, inK(lt, 0.0, 0.25), { color: '#fff', rot: 0.03 });
});

// ---------------------------------------------------------------- 25: you already earn more than your friends; cocoa by the window; the rainbow
scene('earnMore', { z1: 0.9, z2: 1.1, ty: 1000 }, (p, lt) => {
  setCard('#9fe3cf');
  const ga = cue(p, 'ganha'), am = cue(p, 'amigos');
  // a bar per person: the friends' bars low, Theo's grows tall
  [[200, 0, 0.35], [380, 1, 0.45], [700, 2, 0.4], [880, 3, 0.3]].forEach(([x, i, v], k) => { const hh = 420 * v * EZ.o3(clamp((lt - 0.1) / 0.6)); cbShape(cbP.rr(x - 60, 1180 - hh, 120, hh + 1, 12), '#b9c4d6', { flat: true, shade: 0, lw: 5 });
    personAt(x, 1500, 0.5, AMIGO(i, { age: 'adult', eyes: lt > am ? 'wide' : 'open', mouth: lt > am ? 'o' : 'flat', arms: lt > am ? ['cheek', 'down'] : ['down', 'down'], key: 'em' + i, noShadow: true })); });
  const hh = 300 + 460 * EZ.back(clamp((lt - ga + 0.1) / 0.8)); cbShape(cbP.rr(470, 1180 - hh, 140, hh + 1, 14), GOLD, { flat: true, shade: 0, lw: 6 });
  const b = heroJ(540, 1160 - hh, 0.75, TH(25, { eyes: 'happy', mouth: 'grin', arms: ['high', 'hip'], noShadow: true }));
  sparkRing(b.head[0], b.head[1], b.r * 1.6, 6, 16);
  if (lt > ga) cbCoinRain(lt - ga, 10, 'em', { x0: 400, x1: 680 });
  label('VOCÊ GANHA MAIS', 540, 380, 56, inK(lt, ga - 0.15, 0.25), '#2f8a4a', '#fff', -0.03);
});
scene('hideRain', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRainy(); cbRainH(lt, 120, 1);
  const es = cue(p, 'esconde');
  [[200, 0], [540, 3], [880, 5]].forEach(([x, i], k) => { const run = clamp((lt - 0.1 - k * 0.1) / 1.2);
    const g = personAt(x + (k - 1) * 260 * run, FEET + 140 + walkY(lt + k, 3.5, 20), 0.8, GUEST(i, { eyes: 'closed', mouth: 'shout', brows: -1.5, arms: ['high', 'high'], key: 'hr' + i, lean: (k - 1) * 0.15, focus: k === 1 ? 'g' : undefined }));
    cbShape(cbP.rr(g.head[0] - 110, g.top - 30, 220, 50, 12), ['#e7d6ff', '#ffd8f0', '#d6f2ff'][k], { flat: true, shade: 0, lw: 4 }); });
  label('TODO MUNDO SE ESCONDE', 540, 380, 50, inK(lt, es - 0.15, 0.25), '#ffffff', CB.line, -0.03);
});
scene('cocoa', { z1: 1.05, z2: 1.4, ty: 980 }, (p, lt) => {
  cbRoom('#f6dcc0', '#b98a62', FLOOR, { pattern: 'dots', floorPattern: 'boards' });
  cbLightWash(540, 600, 1100, 'ffe7b0', 0.35);
  const ch = cue(p, 'chocolate');
  const b = heroJ(540, FEET + 100, 1.0, TH(25, { top: { type: 'sweater', color: '#d8322c' }, eyes: lt > ch ? 'happy' : 'closed', mouth: lt > ch ? 'grin' : 'smile', arms: ['front', 'front'], blush: 1,
    hold: (x, shY) => cbMug(0, shY + 150, 0.55, lt) }));
  sparkRing(b.head[0], b.head[1], b.r * 1.7, 5, 14);
  label('CHOCOLATE QUENTE', 540, 380, 56, inK(lt, ch - 0.1, 0.25), '#8a5a3c', '#fff', 0.03);
});
scene('windowRain', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  cbRoom('#3b3f6a', '#4a3f5c', FLOOR, { pattern: 'dots', floorPattern: 'boards' });
  cbWindow(170, 260, 740, 640, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#5a6a8e'); g.addColorStop(1, '#8a9ab8'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(0, 0); const R = RNG('wv'); ctx.strokeStyle = 'rgba(220,235,255,0.7)'; ctx.lineWidth = 4;
    for (let i = 0; i < 60; i++) { const xx = x + R.r(0, w), yy = y + mod(R.r(0, h) + TT * 900, h); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 8, yy + 34); ctx.stroke(); }
    for (let i = 0; i < 12; i++) { const xx = x + R.r(20, w - 20), yy = y + mod(R.r(0, h) + TT * 60 * R.r(0.5, 1.5), h); ctx.fillStyle = 'rgba(220,240,255,0.8)'; ctx.beginPath(); ctx.ellipse(xx, yy, 7, 10, 0, 0, TAU); ctx.fill(); } ctx.restore(); }, { cross: true });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1100, 600, '#ffcf8a', 0.35); ctx.restore();
  const b = heroJ(540, FEET + 120, 1.0, TH(25, { top: { type: 'sweater', color: '#d8322c' }, eyes: 'happy', mouth: 'smile', arms: ['front', 'front'], look: 0, blush: 0.8,
    hold: (x, shY) => cbMug(0, shY + 150, 0.55, lt) }));
  void b;
  cbShape(cbP.ell(170, FEET + 200, 90, 50), '#555b70', { bb: [FEET + 150, FEET + 250], shade: 6 });   // a sleeping cat
  cbShape(cbP.ell(230, FEET + 160, 44, 38), '#555b70', { bb: [FEET + 122, FEET + 198], shade: 4 });
  for (let i = 0; i < 2; i++) { const u = mod(lt * 0.6 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('z', 260 + u * 40, FEET + 90 - u * 80, 34 + i * 8, { color: '#fff', stroke: 7 }); ctx.restore(); }
  label('VENDO A CHUVA', 540, 380, 56, inK(lt, cue(p, 'janela') - 0.3, 0.25), '#9fd4ff', CB.line, -0.03);
});
scene('rainbow', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const ar = cue(p, 'arco'), k = clamp((lt - ar + 0.4) / 0.9), clear = EZ.o3(clamp((lt - 0.3) / 1.0));
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, cbMix('#7d8aa0', '#7fd0ff', clear)); g.addColorStop(1, cbMix('#b8c3d2', '#e9f7ff', clear)); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  cbSun(860, 330, 80, lt);
  cbRainbow(540, FLOOR + 40, 620, k);
  cbShape(cbP.multi(cbP.ell(120 - clear * 300, 300, 240, 100), cbP.ell(900 + clear * 400, 260, 240, 100)), '#8e98aa', { bb: [200, 400], shade: 10, outer: true });
  const gg = ctx.createLinearGradient(0, FLOOR, 0, H); gg.addColorStop(0, '#6cc46a'); gg.addColorStop(1, '#8fdc7c'); ctx.fillStyle = gg; ctx.fillRect(-300, FLOOR, W + 600, H);
  cbPuddle(300, FEET + 240, 150, lt, 'rb1'); cbPuddle(820, FEET + 250, 130, lt, 'rb2');
  if (clear < 0.5) cbRainH(lt, Math.round(60 * (1 - clear * 2)), 0.7);
  heroJ(540, FEET + 130, 0.95, TH(25, { eyes: k > 0.3 ? 'wide' : 'open', mouth: k > 0.3 ? 'grin' : 'o', arms: k > 0.3 ? ['point', 'hip'] : ['down', 'down'], look: 0 }));
  label('ARCO-ÍRIS', 540, 380, 64, inK(lt, ar - 0.1, 0.25), '#ffffff', '#6a5cff', -0.03);
});
scene('likeYou', { z1: 1.05, z2: 1.35, ty: 960 }, (p, lt) => {
  setRadial('#bfe0ff', '#e3f1ff');
  cbRainbow(540, 1200, 700, 1, 0.9);
  const b = heroJ(540, FEET + 120 + bounceY(lt, 0.05, 40), 1.05, TH(25, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], blush: 1, lean: wig(lt, 5, 0.05) }));
  sparkRing(b.head[0], b.head[1], b.r * 1.7, 8, 20);
  bigTextS('IGUAL A VOCÊ', 540, 470, 108, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 });
});
scene('question', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setDark('#7fb6e6', JUN);
  ctx.save(); ctx.globalAlpha = 0.2; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + lt * 0.6; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(540, 1000); ctx.arc(540, 1000, 1600, a, a + TAU / 32); ctx.fill(); } ctx.restore();
  const hi = lt < 1.6 ? Math.floor(lt * 9) % 12 : 5;
  cbMonthGrid(540, 980, 0.8, hi, clamp(lt / 0.5));
  focusAt(540, 980, 220, 'grid');
  cbDefer(() => { bigText('E VOCÊ, QUANDO', 540, 420, 90, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('FAZ ANIVERSÁRIO?', 540, 540, 96, inK(lt, 0.5, 0.25), { color: CB.yellow, rot: 0.02 });
    const k = inK(lt, 1.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 1300 + Math.sin(lt * 6) * 8); ctx.scale(k, k); cbShape(cbP.rr(-250, -50, 500, 100, 50), '#fe2c55', { flat: true, shade: 0, lw: 6 }); cbText('COMENTA', -30, 20, 54, { color: '#fff' }); cbShape(cbP.poly([[150, -6], [200, -6], [175, 30]]), '#fff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } });
});

// =====================================================================
//  SPLIT SCENES — every long sentence now cuts to a second, different scene (not only a new framing)
// =====================================================================
scene('downpourCU', { z1: 1.1, z2: 1.35, ty: 980 }, (p, lt) => {
  setRainy(); cbRainH(lt, 120, 1);
  const ag = cue(p, 'aguaceiro');
  const g = personAt(540, FEET + 130, 1.05, GUEST(3, { eyes: lt > ag ? 'closed' : 'open', mouth: lt > ag ? 'shout' : 'frown', brows: 1.5, arms: ['up', 'hip'], key: 'dpc', focus: 'g', lean: shake(lt, ag, 0.04, 4) }));
  cbUmbrella(g.head[0] - 130, g.head[1] + 330, 1.15, '#3d8fe0', 1, -0.15 + Math.sin(lt * 3) * 0.05);
  for (let i = 0; i < 6; i++) drip(g.head[0] - 420 + i * 40, g.head[1] - 120, lt, i * 0.17);
  bigTextS('AGUACEIRO!', 540 + shake(lt, ag, 10, 5), 470, 108, inK(lt, ag - 0.1, 0.25), { color: '#9fd4ff', rot: -0.03 });
});
scene('sunClock', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setRadial('#ffe58a', '#fff2b8');
  cbSun(540, 940, 200, lt, { shades: true });
  focusAt(540, 940, 230, 'sun');
  cbDefer(() => { const k = inK(lt, 0.1, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 1300); ctx.scale(k, k);
    cbShape(cbP.rr(-420, -60, 840, 120, 60), '#ffffff', { flat: true, shade: 0, lw: 7 }); cbShape(cbP.rr(-410, -50, 820 * clamp((lt - 0.2) / 1.0) + 1, 100, 50), '#ffd23f', { flat: true, shade: 0, line: false }); cbText('13h40 DE SOL', 0, 22, 56, { color: CB.line, stroke: 0 }); ctx.restore(); });
  label('O DIA MAIS LONGO', 540, 380, 56, inK(lt, cue(p, 'longo') - 0.2, 0.25), '#ff9f43', '#fff', -0.03);
});
scene('lightBaby', { z1: 1.1, z2: 1.4, ty: 960 }, (p, lt) => {
  cbRoom('#fff1cf', '#e7dccd', FLOOR, { pattern: 'tiles', tileFrom: 640, floorPattern: 'boards' });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbRays(700, 200, 800, 1600, -0.35, 0.35); cbGlow(540, 900, 500, '#fff4c0', 0.5); ctx.restore();
  personAt(540, FEET + 60, 1.05, MAMA({ eyes: 'happy', mouth: 'smile', arms: ['front', 'front'], blush: 1, hold: (x, shY) => cbBaby(0, shY + 90 + Math.sin(lt * 3) * 4, 0.95, { blanket: '#7fb6e6', skin: CB.skin.tan, eyes: 'happy', mouth: 'grin' }) }));
  sparkRing(540, 900, 300, 8, 18);
  label('TANTAS HORAS DE LUZ', 540, 380, 52, inK(lt, 0.05, 0.25), CB.yellow, CB.line, 0.03);
});
scene('gossip', { z1: 1.0, z2: 1.1, ty: 1000 }, (p, lt) => {
  setHome();
  personAt(330, FEET + 130, 0.95, GUEST(4, { eyes: 'open', mouth: 'o', arms: ['cheek', 'down'], look: 0.7, key: 'gs1', focus: 'g' }));
  personAt(760, FEET + 130, 0.95, GUEST(2, { eyes: 'wide', mouth: 'grin', arms: ['down', 'chin'], look: -0.7, key: 'gs2', focus: 'g' }));
  cbDefer(() => { const k = inK(lt, 0.1, 0.25); if (k > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-230, -60, 460, 120, 40), '#fff', { flat: true, shade: 0, lw: 6 }); cbText('PSST… DIZEM QUE…', 0, 18, 44, { color: CB.line }); ctx.restore(); } });
  for (let i = 0; i < 3; i++) { const u = mod(lt * 1.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbCoin(540 + Math.sin(u * 6 + i) * 60, 900 - u * 200, 22, lt * 6 + i); ctx.restore(); }
});
scene('splashNeighbor', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRainy();
  const hit = 0.35, wet = lt > hit;
  cbPuddle(380, FEET + 240, 200, lt, 'sn');
  cbSplash(380, FEET + 240, 1.5, clamp((lt - hit) / 0.6));
  heroJ(340, FEET + 150 - Math.sin(clamp(lt / hit) * Math.PI) * 120, 0.85, TH(6, { eyes: 'happy', mouth: 'shout', arms: ['high', 'high'] }));
  const g = personAt(760, FEET + 130, 0.9, GUEST(5, { eyes: wet ? 'wide' : 'open', mouth: wet ? 'shout' : 'smile', arms: wet ? ['high', 'high'] : ['down', 'down'], look: -0.6, key: 'sn', tint: wet ? ['#7fb6e6', 0.25] : null }));
  if (wet) for (let i = 0; i < 5; i++) drip(g.head[0] - 80 + i * 40, g.head[1] - 40, lt, i * 0.2);
  label('TODAS AS POÇAS DO BAIRRO', 540, 380, 42, inK(lt, 0.05, 0.25), '#9fd4ff', CB.line, -0.02);
});
scene('calendarClash', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setCard('#ffd8a8');
  ctx.save(); ctx.translate(540, 920); ctx.rotate(-0.03); cbCalendar(0, 0, 0.95, 21, { month: 'JUNHO', head: JUN, circle: clamp((lt - 0.2) / 0.5) }); ctx.restore();
  focusAt(540, 920, 240, 'cal');
  const k = EZ.back(clamp((lt - 0.3) / 0.4)), x = lerp(-300, 330, k), x2 = lerp(1380, 750, k);
  cbDefer(() => { labelW('🎂 ANIVERSÁRIO', x, 1290, 40, 1, '#ff9fb5', '#fff', -0.05); labelW('DIA DOS PAIS', x2, 1290, 40, 1, '#5f7dd8', '#fff', 0.05); });
  if (k > 0.95) flashOver(lt, 0.7, 0.2, 0.6);
  bigTextS('NO MESMO DIA?!', 540 + shake(lt, 0.7, 10, 5), 470, 96, inK(lt, 0.6, 0.25), { color: '#fff', rot: -0.03 });
});
scene('sliceCU', { z1: 1.1, z2: 1.4, ty: 960 }, (p, lt) => {
  setRadial('#ffd8f0', '#ffe9f4');
  const b = heroJ(540, FEET + 130, 1.05, TH(8, { eyes: 'happy', mouth: Math.sin(lt * 10) > 0 ? 'grin' : 'o', arms: ['front', 'front'], blush: 1, lean: wig(lt, 4, 0.04),
    hold: (x, shY) => { ctx.save(); ctx.translate(0, shY + 150); cbShape(cbP.ell(0, 30, 90, 24), '#ffffff', { bb: [10, 50], shade: 4 }); cbShape(cbP.poly([[-70, 20], [70, 20], [50, -70], [-70, -40]]), '#bfe0ff', { bb: [-70, 20], shade: 8 }); cbShape(cbP.poly([[-70, -40], [50, -70], [40, -84], [-74, -56]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-10, -74, 14, 12), '#ff5f8f', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }));
  cbHearts(540, 760, lt, 5);
  label('HUMM!', 540, 380, 70, inK(lt, 0.1, 0.25), '#ff9fb5', '#fff', 0.04);
  void b;
});
scene('every4', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setCard('#9be37a');
  const yrs = ['2014', '2018', '2022', '2026'], i = Math.min(3, Math.floor(lt / 0.32)), fl = mod(lt / 0.32, 1);
  cbDefer(() => { ctx.save(); ctx.translate(540, 920); ctx.rotate(-0.03); cbShape(cbP.rr(-320, -200, 640, 400, 40), '#ffffff', { flat: true, shade: 0, lw: 8 }); cbShape(cbP.rr(-320, -200, 640, 110, [40, 40, 0, 0]), '#3fbf6a', { flat: true, shade: 0, lw: 8 }); cbText('COPA', 0, -125, 60, { color: '#fff' }); ctx.scale(1, i < 3 ? 1 - 0.3 * Math.sin(fl * Math.PI) : 1); cbText(yrs[i], 0, 100, 170, { color: CB.line }); ctx.restore(); });
  focusAt(540, 920, 240, 'cal');
  cbBall(200, 1300 - Math.abs(Math.sin(lt * 6)) * 200, 60, lt * 8);
  bigTextS('A CADA 4 ANOS', 540, 470, 96, inK(lt, 0.05, 0.25), { color: '#fff', rot: -0.03 });
});
scene('sunCake', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOutside(); cbFairyLights(300, lt);
  cbSun(540, 520, 110, lt, { shades: true });
  cbTable(FEET + 20, 220, 860, '#d79b5f', '#fff1b8');
  cbCake(540, FEET + 20, 0.6, { lines: [['15', 110, '#ff9f43']], candles: 5, lit: 1, c1: '#ffe08a', c2: '#ffffff' });
  focusAt(540, FEET - 150, 220, 'cake');
  [[150, 0], [930, 1]].forEach(([x, i], k) => personAt(x, FEET - 20 + bounceY(lt, 0.2 + k * 0.2, 30), 0.7, AMIGO(i, { eyes: 'happy', mouth: 'grin', arms: ['high', 'front'], key: 'sc' + i, noShadow: true })));
  cbConfetti('sck', 24);
  label('FESTA COM SOL', 540, 380, 58, inK(lt, 0.05, 0.25), '#ff9f43', '#fff', -0.03);
});
scene('danceCU', { z1: 1.1, z2: 1.4, ty: 960 }, (p, lt) => {
  setRainy({ night: true }); cbFairyLights(300, lt); cbRainH(lt, 90, 0.9);
  const sp = Math.sin(lt * 7);
  const b = heroJ(540, FEET + 120 - Math.abs(sp) * 40, 1.05, TH(18, { eyes: 'happy', mouth: 'shout', arms: sp > 0 ? ['high', 'wave'] : ['wave', 'high'], lean: sp * 0.14 }));
  cbUmbrella(b.head[0] + 260, b.head[1] + 300, 0.9, '#ff5f8f', 1, 0.4 + sp * 0.3);
  cbNotes(540, 650, lt, 6, '#fff');
  bigTextS('DANÇANDO NA CHUVA!', 540, 470, 86, inK(lt, cue(p, 'dançando') - 0.1, 0.25), { color: CB.yellow, rot: 0.03 });
});
scene('calJunho', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setCard('#bfe0ff');
  ctx.save(); ctx.translate(540, 940); ctx.rotate(-0.03 + wig(lt, 3, 0.02)); cbCalendar(0, 0, 1.0, 1, { month: 'JUNHO', head: JUN, flip: clamp(1 - lt / 0.5) }); ctx.restore();
  focusAt(540, 940, 240, 'cal');
  label('DE ONDE VEM O NOME?', 540, 380, 50, inK(lt, 0.1, 0.25), '#ffffff', JUN, -0.03);
});
scene('mintInside', { z1: 1.05, z2: 1.35, ty: 980 }, (p, lt) => {
  cbRoom('#e9d8b4', '#c9a27a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1000, 500, '#ffe58a', 0.35); ctx.restore();
  const hit = mod(lt, 0.6) < 0.08;
  const w = personAt(540, FEET + 120, 1.0, GUEST(1, { eyes: 'happy', mouth: hit ? 'grin' : 'flat', arms: [hit ? 'front' : 'high', 'down'], key: 'mint', focus: 'g', top: { type: 'dress', color: '#fbf6ec' } }));
  cbShape(cbP.rr(380, FEET - 20, 320, 80, 10), '#6b6f7a', { bb: [FEET - 20, FEET + 60], shade: 8 });
  cbCoin(560, FEET - 40, 46, 0);
  for (let i = 0; i < 9; i++) cbCoin(200 + (i % 3) * 40, FEET + 60 - Math.floor(i / 3) * 30, 34, i);
  if (hit) cbExcl(700, 900, 0.6, 0.3, 0);
  label('CASA DA MOEDA', 540, 380, 58, inK(lt, 0.05, 0.25), GOLD, CB.line, 0.03);
  void w;
});
scene('richParty', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRadial('#ffe58a', GOLD);
  cbMoneyStack(540, FEET + 260, 1.2, 5, 1);
  const g = personAt(540, FEET + 30, 0.9, GUEST(1, { eyes: 'happy', mouth: 'grin', arms: ['high', 'high'], top: { type: 'shirt', color: '#2f3e55' }, glasses: true, key: 'rp', focus: 'g', noShadow: true }));
  cbCoinRain(lt, 20, 'rpy');
  cbDefer(() => { const k = inK(lt, 0.05, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); ctx.rotate(0.03); cbShape(cbP.rr(-300, -70, 600, 140, 36), '#fff', { flat: true, shade: 0, lw: 7 }); cbText('NASCERAM EM JUNHO', 0, 20, 52, { color: '#2f8a4a' }); ctx.restore(); });
  void g;
});
scene('jealous', { z1: 1.05, z2: 1.35, ty: 980 }, (p, lt) => {
  setCard('#9fe3cf');
  [[300, 0], [780, 1]].forEach(([x, i], k) => personAt(x, FEET + 130 + shake(lt, 0.15, 6, 4), 0.95, AMIGO(i, { age: 'adult', eyes: 'wide', mouth: 'o', arms: ['cheek', 'cheek'], key: 'jl' + i, focus: 'g' })));
  for (let i = 0; i < 4; i++) cbBill(240 + i * 200, 700 + Math.sin(lt * 4 + i) * 30, 0.6, lt * 3 + i);
  bigTextS('QUE INVEJA!', 540 + shake(lt, 0.15, 10, 5), 470, 104, inK(lt, 0.1, 0.25), { color: '#2f8a4a', rot: -0.03 });
});
scene('busStop', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setRainy(); cbRainH(lt, 120, 1);
  cbShape(cbP.rr(140, 640, 800, 50, 10), '#3d8fe0', { bb: [640, 690], shade: 6 });
  for (const x of [170, 890]) cbShape(cbP.rr(x, 690, 20, FEET + 160 - 690, 6), '#5a6070', { flat: true, shade: 0, lw: 4 });
  [[300, 0], [430, 3], [560, 5], [690, 1], [800, 4]].forEach(([x, i], k) => personAt(x + Math.sin(lt * 8 + k) * 4, FEET + 160, 0.68, GUEST(i, { eyes: k % 2 ? 'closed' : 'wide', mouth: k % 2 ? 'wavy' : 'o', arms: ['front', 'front'], key: 'bs' + i, focus: k === 2 ? 'g' : undefined })));
  label('TODO MUNDO SE ESCONDE', 540, 380, 50, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});
scene('rainStops', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const clear = EZ.o3(clamp(lt / 1.2));
  setRainy(); if (clear < 0.9) cbRainH(lt, Math.round(80 * (1 - clear)), 0.8);
  ctx.save(); ctx.globalAlpha = clear; ctx.globalCompositeOperation = 'screen'; cbRays(800, 200, 700, 1500, -0.4, 0.35); ctx.restore();
  cbPuddle(540, FEET + 230, 260, lt, 'rsp');
  heroJ(540, FEET + 120, 1.0, TH(25, { eyes: clear > 0.5 ? 'wide' : 'open', mouth: clear > 0.5 ? 'o' : 'smile', arms: clear > 0.5 ? ['high', 'down'] : ['front', 'front'], look: 0.3 }));
  label('PAROU DE CHOVER…', 540, 380, 54, inK(lt, 0.3, 0.25), '#ffffff', JUN, -0.03);
});
