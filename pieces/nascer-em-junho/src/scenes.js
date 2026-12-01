// =====================================================================
//  SCENES — "Nascer em março não é tão ruim". One function per action. p = shot params: p.base = the action's
//  start (a word), p.end, p.setup (1..n). lt = TT - p.base. Everything is drawn in world coords (1080x1920);
//  cards and bubbles go through cbDefer and stay sharp in screen space. Every scene moves on its own.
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
const sigh = (x, y, lt, t0) => { const u = clamp((lt - t0) / 0.9); if (u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.multi(cbP.ell(x + u * 160, y + u * 40, 40 + 30 * u, 26 + 20 * u), cbP.ell(x + u * 160 + 40, y + u * 40 - 16, 26 + 20 * u, 20 + 14 * u)), '#ffffff', { flat: true, shade: 0, lw: 3, outer: true }); ctx.restore(); };
const labelW = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, size) + 70; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.6), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, size * 0.36, size, { color: fg }); ctx.restore(); };
const label = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => cbDefer(() => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, size) + 70; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.6), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, size * 0.36, size, { color: fg }); ctx.restore(); });
// a bubble above the subject: the tail points down to the head the camera centred (screen x 540)
const say = (str, lt, t0, o = {}) => { if (lt > t0 - 0.05) cbBubble(str, o.x ?? 540, o.y ?? 520, o.tx ?? 540, o.ty ?? 700, { size: o.size || 60, t: TT - lt + t0 - 0.05 }); };
// a two-line speech card (for long lines)
const say2 = (l1, l2, lt, t0, o = {}) => cbDefer(() => { const k = inK(lt, t0 - 0.05, 0.28); if (k <= 0) return; const size = o.size || 54, w = Math.max(cbTextW(l1, size), cbTextW(l2, size)) + 80, h = size * 2.6;
  ctx.save(); ctx.translate(540, o.y ?? 520); ctx.scale(k, k); ctx.rotate(o.rot ?? -0.02);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.moveTo(-24, h / 2 - 2); ctx.lineTo(0, h / 2 + 70); ctx.lineTo(24, h / 2 - 2); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-24, h / 2); ctx.lineTo(0, h / 2 + 70); ctx.lineTo(24, h / 2); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(-21, h / 2 - 9, 42, 12);
  cbText(l1, 0, -size * 0.25, size, { color: o.c1 || CB.line }); cbText(l2, 0, size * 1.0, size, { color: o.c2 || CB.coral }); ctx.restore(); });



// ---------------------------------------------------------------- cast
const AMIGO = (i, o = {}) => ({ age: 'teen', pants: '#3b5f9e', ...[
  { skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.black }, top: { type: 'hoodie', color: '#9be37a' } },
  { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn }, top: { type: 'hoodie', color: '#ff9fb5' } },
  { skin: CB.skin.tan, hair: { style: 'curly', color: CB.hair.black }, top: { type: 'hoodie', color: '#5bc0ff' } },
  { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, top: { type: 'hoodie', color: '#ff9f43' } },
][i % 4], key: 'am' + i, ...o });
const warmTint = (a = 0.12) => { ctx.save(); ctx.fillStyle = `rgba(255,170,60,${a})`; ctx.fillRect(-400, -400, W + 800, H + 800); ctx.restore(); };
const heat = (lt, y0 = 300, y1 = 1300) => { ctx.save(); ctx.globalAlpha = 0.25; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { const x = 120 + i * 170; ctx.beginPath(); for (let y = y1; y > y0; y -= 20) { const xx = x + Math.sin(y * 0.03 + lt * 6 + i) * 12; y === y1 ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y); } ctx.stroke(); } ctx.restore(); };
function setHospitalM(o = {}) {
  cbRoom('#e6dcf7', '#e7dccd', FLOOR, { pattern: 'tiles', tileFrom: 640, floorPattern: 'boards' });
  cbWindow(640, 250, 340, 320, (x, y, w, h) => { ctx.fillStyle = '#9fdcff'; ctx.fillRect(x, y, w, h); cbClouds(x, y, w, h, 'hc'); cbJacaranda(x + w * 0.5, y + h + 150, 0.6, { key: 'hw' }); });
  cbRays(600, 260, 400, 1100, -0.5, 0.14);
  if (o.monitor !== false) cbMonitor(80, 330);
  cbLightWash(820, 400);
}
function setGarden(o = {}) {
  setOutside();
  cbBunting(-20, 250, W + 40, 'party');
  for (const [x, s, k] of [[-30, 1.0, 'g1'], [1110, 0.95, 'g2']]) cbJacaranda(x, FLOOR + 10, s, { key: k });
  cbFlowerBed(FLOOR + 60, o.bloom ?? 1, 'gb', 10, 0.75);
}
// the series tag stays on top (src/render.js); this hook title shows in the first line only
function hookTitle() {
  cbDefer(() => {
    bigText('NASCER EM MARÇO', 540, 430, 92, inK(TT, 0.0, 0.25), { color: '#fff', rot: -0.03 });
    bigText('NÃO É TÃO RUIM', 540 + shake(TT, 1.36, 8), 555, 100, inK(TT, 1.3, 0.25), { color: CB.yellow, rot: 0.02 });
  });
}

// ---------------------------------------------------------------- 1 the hook: a newborn crying, centred (synced to the cry sample)
scene('hookBaby', { z1: 1.15, ty: 1080 }, (p, lt) => {
  setHospitalM({ monitor: true });
  const ck = cryKM(TT), cry = ck > 0.35;
  cbCrib(540, FEET + 200, 1.7, false);
  ctx.save(); ctx.translate(540 + shake(lt, 0, 7 * ck, 0.2) + Math.sin(lt * 50) * 5 * ck, 1120 - 10 * ck); ctx.scale(2.3 + 0.06 * ck, 2.3 - 0.04 * ck);
  cbBaby(0, 0, 1, { blanket: '#c4a5f5', skin: CB.skin.brown, eyes: 'closed', mouth: cry ? 'shout' : (ck > 0.1 ? 'o' : 'frown'), focus: 'baby' });
  ctx.restore();
  focusAt(540, 1030, 150, 'baby');
  // tears squirting from both eyes while it cries, and the BUÁÁ letters popping on the peaks
  if (cry) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const u = mod(lt * 2.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(540 + sx * (70 + u * 170), 1010 - Math.sin(u * Math.PI) * 120 + u * 60, 11, 16, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (ck > 0.6) { ctx.save(); ctx.globalAlpha = 0.8; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.35; cbLine([[540 + Math.cos(a) * 260, 900 + Math.sin(a) * 200], [540 + Math.cos(a) * (300 + 40 * ck), 900 + Math.sin(a) * (240 + 40 * ck)]], { w: 9, c: '#ffffff' }); } ctx.restore(); }
  cbDefer(() => { const k = inK(lt, 0.15, 0.2) * (0.9 + 0.25 * ck); if (k > 0 && lt < 2.4) bigText('BUÁÁÁ!', 820 + shake(lt, 0.2, 6, 0.5), 760, 76, k, { color: '#8fd3ff', rot: 0.12 }); });
  cbPetals(lt, 16, 'hk', { a: 0.6, s: 0.8 });
  hookTitle(lt);
});

// 2 born on 21 March
scene('born', { z1: 1.0, z2: 1.3, closeKey: 'mom' }, (p, lt) => {
  setHospitalM();
  cbCalendar(840, 560, 0.62, 21, { month: 'MARÇO', head: JAC3, circle: clamp((lt - cue(p, '21') + 0.05) / 0.5), rot: 0.05 });
  cbBed(150, FEET + 60, 780, { sheet: '#ffffff' });
  const m = personAt(470, FEET + 20, 1.0, MOM({ eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], top: { type: 'gown', color: '#d9c8f5' }, lean: wig(lt, 2, 0.03), focus: 'mom',
    hold: (x, shY) => cbBaby(0, shY + 90 + Math.sin(lt * 3) * 4, 0.9, { blanket: '#c4a5f5', skin: CB.skin.brown, eyes: lt > 0.8 ? 'happy' : 'closed', mouth: 'smile' }) }));
  cbHearts(470, m.top, lt, 4);
  label('21 DE MARÇO', 540, 380, 52, inK(lt, cue(p, '21') - 0.05, 0.25), JAC3, '#fff', -0.04);
});
// 3 everybody says March is dull: three adults yawning, a grey sky, a slow clock
scene('boring', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOutside({ grey: true });
  const sg = cue(p, 'sem');
  [[230, 1], [540, 2], [850, 4]].forEach(([x, i], k) => { const yawn = Math.sin(lt * 2.5 + k) > 0.2;
    const g = personAt(x, FEET + 120 + Math.sin(lt * 1.2 + k) * 4, 0.92, GUEST(i, { eyes: 'closed', mouth: yawn ? 'o' : 'flat', arms: yawn ? ['cheek', 'down'] : ['down', 'down'], lean: Math.sin(lt * 1.2 + k) * 0.05, key: 'bo' + i, focus: k === 1 ? 'g' : undefined }));
    if (yawn) for (let z = 0; z < 2; z++) { const u = mod(lt * 0.7 + z * 0.5 + k * 0.3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('z', g.head[0] + 80 + u * 40, g.top - 20 - u * 90, 40 + z * 10, { color: '#fff', stroke: 8 }); ctx.restore(); } });
  bigTextS('SEM GRAÇA', 540 + shake(lt, sg, 8, 5), 470, 110, inK(lt, sg - 0.1, 0.25), { color: '#c9d0d6', rot: -0.03 });
});
// 4 no holidays, no parties: icons get stamped with a red "no"
scene('noHolidays', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setCard('#b9b4c9');
  const f1 = cue(p, 'férias') - 0.1, f2 = cue(p, 'festa') - 0.1;
  cbCalendar(540, 900, 0.95, 21, { month: 'MARÇO', head: '#9a95a8', rot: wig(lt, 2, 0.03) });
  focusAt(540, 900, 220, 'cal');
  cbNoSign(250, 620 + Math.sin(lt * 3) * 6, 120, inK(lt, f1, 0.25), (x, y) => iconSuitcase(x, y + 6, 0.85));
  cbNoSign(830, 620 + Math.sin(lt * 3 + 1) * 6, 120, inK(lt, f2, 0.25), (x, y) => iconBalloon(x, y, 0.75));
  labelW('FÉRIAS', 250, 770, 40, inK(lt, f1, 0.25), '#ffffff', CB.red, -0.05);
  labelW('FESTA', 830, 770, 40, inK(lt, f2, 0.25), '#ffffff', CB.red, 0.05);
});
// 5 only heat and pollen: a blazing sun, pollen clouds, a big sneeze
scene('heatPollen', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOutside(); warmTint(0.18);
  cbSun(820, 400, 110, lt);
  heat(lt);
  cbFlowerBed(FLOOR + 80, 1, 'hp', 9, 0.8);
  cbPollen(lt, 80, 'hp');
  const po = cue(p, 'pólen'), sn = lt > po + 0.15;
  const b = heroM(540, FEET + 120 + (sn ? -Math.abs(Math.sin((lt - po) * 18)) * 18 * Math.exp(-(lt - po) * 3) : 0), 1.0, LU(6, { eyes: sn ? 'closed' : 'teary', mouth: sn ? 'shout' : 'wavy', arms: sn ? ['cheek', 'down'] : ['down', 'down'], lean: sn ? -0.12 : 0 }));
  cbSweat(b.head, b.r, lt);
  if (sn) { bigTextS('ATCHIM!', 540 + shake(lt, po + 0.15, 12, 4), 520, 110, inK(lt, po + 0.15, 0.2), { color: '#ffd23f', rot: 0.06 }); ctx.save(); ctx.globalAlpha = 0.7; cbPollen(lt * 3, 30, 'snz', 1); ctx.restore(); }
  label('CALOR', 220, 380, 50, inK(lt, cue(p, 'calor') - 0.1, 0.25), '#ff5a4f', '#fff', -0.06);
});
// 6 but outside the hospital…: the building front, jacarandas starting to drop petals
scene('hospitalFront', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#d6f2ff'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  cbClouds(-100, 140, W + 200, 300, 'hf');
  cbShape(cbP.rr(220, 380, 640, FLOOR - 380, 18), '#f3ede4', { bb: [380, FLOOR], shade: 10 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cbWindow(270 + c * 190, 470 + r * 170, 130, 120, (x, y, w, h) => { ctx.fillStyle = r === 1 && c === 1 ? '#ffe7a8' : '#cfe0f0'; ctx.fillRect(x, y, w, h); }, { cross: true });
  cbShape(cbP.rr(470, 340, 140, 90, 12), '#e0403a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(522, 355, 36, 60, 4), '#fff', { flat: true, shade: 0, line: false }); cbShape(cbP.rr(510, 367, 60, 36, 4), '#fff', { flat: true, shade: 0, line: false });
  cbShape(cbP.rr(470, 990, 140, FLOOR - 990, 8), '#9fc7e6', { bb: [990, FLOOR], shade: 6 });
  const sg = ctx.createLinearGradient(0, FLOOR, 0, H); sg.addColorStop(0, '#cfc6b8'); sg.addColorStop(1, '#e8e1d4'); ctx.fillStyle = sg; ctx.fillRect(-300, FLOOR, W + 600, H);
  cbPurpleCarpet(FLOOR + 10, H + 200, clamp(lt / 1.2) * 0.5, 'hfc');
  for (const [x, s, k] of [[60, 1.15, 'f1'], [1020, 1.1, 'f2']]) cbJacaranda(x, FLOOR + 60, s, { key: k });
  focusAt(540, 760, 200, 'hosp');
  cbPetals(lt, 30, 'hf', { wind: 60 });
  label('HOSPITAL', 540, 380 + 0, 50, inK(lt, cue(p, 'hospital') - 0.1, 0.25), '#ffffff', CB.red, -0.03);
});
// 7 the jacarandas paint the street purple: a petal storm, the street turns lilac, a car leaves tyre tracks
scene('jacarandas', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const ro = cue(p, 'roxo'), k = clamp(lt / Math.max(0.5, ro + 0.2));
  setJacStreet({ carpet: k });
  cbJacaranda(540, FLOOR - 20, 1.25, { key: 'mid' });
  focusAt(540, FLOOR - 450, 250, 'tree');
  const cx = lerp(-300, 1400, clamp(lt / 2.6));
  ctx.save(); ctx.translate(cx, FEET + 210); cbShape(cbP.rr(-150, -90, 300, 90, 30), '#e0403a', { bb: [-90, 0], shade: 8 }); cbShape(cbP.rr(-80, -150, 170, 70, 24), '#ff7a6e', { bb: [-150, -80], shade: 6 }); cbShape(cbP.rr(-60, -138, 60, 44, 8), '#cfe9ff', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(10, -138, 60, 44, 8), '#cfe9ff', { flat: true, shade: 0, lw: 3 }); for (const wx of [-90, 90]) cbShape(cbP.ell(wx, 0, 36, 36), '#2b2233', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  cbPetals(lt, 90, 'jc', { wind: 120 });
  bigTextS('RUA ROXA!', 540 + shake(lt, ro, 8, 5), 470, 104, inK(lt, ro - 0.1, 0.25), { color: JAC2, rot: -0.04 });
});
// 8 just for you: mom shows the baby the purple window, petals become hearts
scene('justForYou', { z1: 1.05, z2: 1.35, ty: 960, closeKey: 'mom' }, (p, lt) => {
  setHospitalM({ monitor: false });
  cbWindow(80, 300, 340, 360, (x, y, w, h) => { ctx.fillStyle = '#9fdcff'; ctx.fillRect(x, y, w, h); cbJacaranda(x + w * 0.5, y + h + 180, 0.7, { key: 'jfy' }); }, {});
  const m = personAt(540, FEET + 40, 1.05, MOM({ eyes: 'happy', mouth: 'smile', arms: ['front', 'front'], top: { type: 'gown', color: '#d9c8f5' }, focus: 'mom', look: -0.5,
    hold: (x, shY) => cbBaby(0, shY + 90, 0.95, { blanket: '#c4a5f5', skin: CB.skin.brown, eyes: 'happy', mouth: 'grin' }) }));
  for (let i = 0; i < 9; i++) { const u = mod(lt * 0.6 + i / 9, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbHeart(160 + i * 95, 1350 - u * 1000, 24 + 8 * Math.sin(i), i % 2 ? JAC : '#ff7aa8'); ctx.restore(); }
  cbPetals(lt, 30, 'jfy', { wind: 40 });
  label('SÓ PRA VOCÊ', 540, 380, 54, inK(lt, 0.05, 0.25), JAC3, '#fff', 0.03);
});

// ---------------------------------------------------------------- age cards
scene('ageCard', { z1: 1.0, ty: 1040 }, (p, lt) => {
  ({ 6: () => { setOutside(); cbBunting(-20, 300, W + 40); }, 11: () => setHome(), 15: () => setGarden(), 18: () => { setCard('#f2c98a'); }, 25: () => { setOutside(); warmTint(0.2); cbSun(860, 380, 90, lt); } }[p.age] || setHome)();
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
  heroM(540, y + bounceY(lt, 0.4, 40), 1.05, LU(p.age, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], lean: wig(lt, 7, 0.06) }));
  cbPetals(lt, 24, 'age' + p.age, { a: 0.8 });
  if (p.age === 15 || p.age === 6) cbConfetti('age' + p.age, 24);
});

// ---------------------------------------------------------------- 6: the spring parade, the flower costume, birthday
scene('springParade', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOutside(); cbBunting(-20, 280, W + 40);
  cbFlowerArch(540, FLOOR + 40, 1.1, lt);
  const march = (lt * 120) % 360;
  [[0, 'bee'], [1, 'sun'], [2, 'leaf'], [3, 'bee'], [4, 'sun']].forEach(([i, kind], k) => { const x = 160 + k * 190 + Math.sin(lt * 2 + k) * 10;
    const b = personAt(x, FEET + 150 + walkY(lt + k * 0.3, 2.2, 14), 0.72, KID(i, { eyes: 'happy', mouth: 'grin', arms: k % 2 ? ['wave', 'down'] : ['down', 'wave'], key: 'sp' + k, focus: k === 2 ? 'kids' : undefined }));
    if (kind === 'bee') { for (const sx of [-1, 1]) { cbLine([[b.head[0] + sx * 20, b.top + 6], [b.head[0] + sx * 36, b.top - 40]], { w: 4 }); cbShape(cbP.ell(b.head[0] + sx * 36, b.top - 44, 9, 9), CB.line, { flat: true, shade: 0, line: false }); } }
    else if (kind === 'sun') { for (let r = 0; r < 8; r++) { const a = r / 8 * TAU; cbShape(cbP.ell(b.head[0] + Math.cos(a) * b.r * 1.2, b.head[1] + Math.sin(a) * b.r * 1.15, b.r * 0.2, b.r * 0.2), '#ffb627', { flat: true, shade: 0, lw: 3 }); } }
    else cbShape(cbP.ell(b.head[0], b.top - 10, b.r * 0.5, b.r * 0.22), '#58b96c', { flat: true, shade: 0, lw: 3 }); });
  for (let i = 0; i < 3; i++) cbBee(300 + i * 250, 700 + i * 30, 0.8, lt, i * 2);
  cbPetals(lt, 30, 'spp', { a: 0.7 });
  label('DESFILE DA PRIMAVERA', 540, 380, 48, inK(lt, cue(p, 'desfile') - 0.1, 0.25), '#9be37a', CB.line, -0.03);
  void march;
});
scene('flowerCostume', { z1: 1.05, z2: 1.4, ty: 960 }, (p, lt) => {
  setRadial('#ffe58a', '#fff2b8');
  cbFlowerBed(FLOOR + 120, 1, 'fc', 9, 0.9);
  const spin = EZ.io(clamp((lt - 0.1) / 0.5));
  const b = heroM(540, FEET + 110 + bounceY(lt, 0.55, 36), 1.08, LU(6, { top: { type: 'dress', color: '#58b96c' }, eyes: 'happy', mouth: 'grin', arms: ['high', 'high'], lean: Math.sin(spin * TAU) * 0.12 }));
  cbFlowerCostume(b.head, b.r, lt);
  sparkRing(b.head[0], b.head[1], b.r * 1.9, 8, 18);
  for (let i = 0; i < 2; i++) cbBee(380 + i * 330, 640, 0.75, lt, i * 3);
  label('FLOR!', 540, 380, 70, inK(lt, cue(p, 'flor') - 0.1, 0.25), '#ff9fb5', '#fff', -0.05);
});
scene('paradeBirthday', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOutside(); cbBunting(-20, 280, W + 40);
  const an = cue(p, 'aniversário');
  [[170, 1], [910, 3]].forEach(([x, i], k) => personAt(x, FEET + 150 + bounceY(lt, an + k * 0.1, 30), 0.72, KID(i, { eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], key: 'pb' + i })));
  cbTable(FEET - 20, 260, 820, '#d79b5f', '#ffd8f0');
  cbCake(540, FEET - 20, 0.75, { lines: [['6', 120, JAC3]], candles: 6, lit: clamp((lt - 0.2) / 0.3), c1: '#d9c8f5', c2: '#ffffff' });
  const b = heroM(540, FEET - 360, 0.62, LU(6, { top: { type: 'dress', color: '#58b96c' }, eyes: 'happy', mouth: 'grin', arms: ['wave', 'wave'], noShadow: true }));
  cbFlowerCostume(b.head, b.r, lt);
  if (lt > an - 0.1) { cbConfetti('pbd', 40); bigTextS('PARABÉNS!', 540 + shake(lt, an, 8, 5), 470, 100, inK(lt, an - 0.1, 0.25), { color: CB.yellow, rot: -0.03 }); }
});

// ---------------------------------------------------------------- 11: the long weekend, everybody comes
scene('longWeekend', { z1: 1.35, z2: 1.6, ty: 1000 }, (p, lt) => {
  setOutside(); warmTint(0.06);
  const fe = cue(p, 'feriadão');
  ctx.save(); ctx.translate(700, 1060); ctx.rotate(0.06 + wig(lt, 2, 0.03)); cbCalendar(0, 0, 0.42, 21, { month: 'MARÇO', head: JAC3, circle: clamp((lt - 0.4) / 0.5) }); ctx.restore();
  cbHammock(540, FEET + 60, 1.0, lt, (x, y) => { cbHead(x - 140, y - 60, 80, { skin: CB.skin.brown, hair: { style: 'puffs', color: CB.hair.black }, eyes: 'closed', mouth: 'smile', key: 'luh' }); focusAt(x - 60, y - 60, 120, 'lu');
    for (let i = 0; i < 3; i++) { const u = mod(lt * 0.6 + i / 3, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbText('z', x + 40 + u * 60, y - 200 - u * 120, 44 + i * 8, { color: '#fff', stroke: 8 }); ctx.restore(); } });
  if (lt > fe - 0.1) { label('FERIADÃO!', 540, 380, 64, inK(lt, fe - 0.1, 0.25), '#3fbf6a', '#fff', 0.04); cbConfetti('lw', 24); }
});
scene('everyoneComes', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setHome(); cbBunting(-20, 300, W + 40);
  [[1, 0], [3, 1], [0, 2], [2, 3]].forEach(([i, k]) => { const run = EZ.o3(clamp((lt - 0.1 - k * 0.2) / 0.6)), side = k % 2 ? 1 : -1;
    const tx = [190, 890, 330, 750][k];
    const a = personAt(lerp(side > 0 ? 1300 : -220, tx, run), FEET + 150 + walkY(lt + k, 3, 12) * (1 - run), 0.72, AMIGO(i, { age: 'kid', eyes: 'happy', mouth: 'grin', arms: k % 2 ? ['high', 'front'] : ['front', 'high'], key: 'ec' + k,
      hold: (x, shY) => { cbShape(cbP.rr(-40, shY + 60, 80, 70, 8), ['#ff9fb5', '#5bc0ff', '#ffd23f', '#9be37a'][k], { bb: [shY + 60, shY + 130], shade: 5 }); cbLine([[0, shY + 60], [0, shY + 130]], { w: 6, c: '#fff' }); } }));
    void a; });
  heroM(540, FEET + 120 + bounceY(lt, 0.8, 30), 0.95, LU(11, { eyes: 'happy', mouth: 'grin', arms: ['up', 'up'] }));
  cbBalloon(150, 560 + Math.sin(lt * 2) * 8, JAC, 0.8); cbBalloon(930, 580 + Math.sin(lt * 2 + 1) * 8, '#ffd23f', 0.8);
  label('TODO MUNDO VEM!', 540, 380, 52, inK(lt, cue(p, 'vem') - 0.1, 0.25), CB.yellow, CB.line, -0.03);
});

// ---------------------------------------------------------------- 15: the garden party, perfect weather
scene('gardenParty', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setGarden({ bloom: clamp(lt / 1.0) });
  [[200, 0], [880, 1]].forEach(([x, i], k) => personAt(x, FEET + 150 + bounceY(lt, 0.3 + k * 0.2, 24), 0.78, AMIGO(i, { eyes: 'happy', mouth: 'grin', arms: k ? ['high', 'front'] : ['front', 'high'], key: 'gp' + i })));
  const b = heroM(540, FEET + 120, 1.0, LU(15, { top: { type: 'dress', color: LU_C }, eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], lean: wig(lt, 4, 0.05) }));
  cbCrown(b.head, b.r);
  cbPetals(lt, 30, 'gp', { a: 0.85 });
  for (let i = 0; i < 2; i++) cbBee(300 + i * 480, 660, 0.7, lt, i);
  label('FESTA NO JARDIM', 540, 380, 54, inK(lt, cue(p, 'jardim') - 0.15, 0.25), '#9be37a', CB.line, -0.03);
});
scene('perfectWeather', { z1: 0.95, z2: 1.1, ty: 1020 }, (p, lt) => {
  setGarden({ bloom: 0.3 + 0.7 * clamp((lt - cue(p, 'florido') + 0.3) / 0.6) });
  const fr = cue(p, 'frio') - 0.1, ch = cue(p, 'chove') - 0.1;
  cbWarmThermo(250, 900, 0.6, 0.55, '24°C');
  cbNoSign(800, 700, 95, inK(lt, ch, 0.25), (x, y) => cbRainCloud(x, y + 10, 0.42, 0.6, lt));
  cbNoSign(800, 930, 95, inK(lt, fr, 0.25), (x, y) => { cbFlake(x, y, 50); });
  const b = heroM(540, FEET + 120 + bounceY(lt, cue(p, 'florido'), 30), 1.0, LU(15, { top: { type: 'dress', color: LU_C }, eyes: 'happy', mouth: 'grin', arms: ['high', 'high'] }));
  sparkRing(b.head[0], b.head[1], b.r * 1.7, 6, 16);
  cbPetals(lt, 24, 'pw', { a: 0.8 });
  label('TUDO FLORIDO', 540, 380, 54, inK(lt, cue(p, 'florido') - 0.15, 0.25), '#ff9fb5', '#fff', 0.03);
});

// ---------------------------------------------------------------- 18: Chichén Itzá, the serpent of shadow at the equinox, the crowd
const setDesert = (o = {}) => { const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, o.dusk ? '#ff9f6a' : '#7fd0ff'); g.addColorStop(1, o.dusk ? '#ffe0a8' : '#e9f7ff'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  cbShape(cbP.ell(o.dusk ? 900 : 860, o.dusk ? 560 : 320, 80, 80), '#ffe25e', { bb: [240, 640], shade: 6, rim: false }); cbClouds(-100, 160, W + 200, 300, 'ds');
  for (let i = 0; i < 7; i++) cbShape(cbP.ell(-80 + i * 200, FLOOR - 40, 150, 120), '#4f9a5a', { bb: [FLOOR - 160, FLOOR], shade: 10 });
  const gg = ctx.createLinearGradient(0, FLOOR, 0, H); gg.addColorStop(0, '#9cc77a'); gg.addColorStop(1, '#bcd99a'); ctx.fillStyle = gg; ctx.fillRect(-300, FLOOR, W + 600, H); };
scene('chichen', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setDesert();
  cbPyramid(540, FLOOR + 20, 0.9, 0);
  const walk = EZ.o3(clamp(lt / 0.9));
  const b = heroM(lerp(-100, 540, walk), FEET + 200 + walkY(lt, 3, 14) * (1 - walk), 0.95, LU(18, { eyes: walk > 0.9 ? 'wide' : 'happy', mouth: walk > 0.9 ? 'o' : 'grin', arms: walk > 0.9 ? ['cheek', 'cheek'] : ['front', 'down'] }));
  label('CHICHÉN ITZÁ', 540, 380, 58, inK(lt, cue(p, 'Chichén') - 0.1, 0.25), '#ffffff', '#c2832f', -0.03);
});
scene('serpent', { z1: 1.0, z2: 1.35, ty: 980 }, (p, lt) => {
  setDesert({ dusk: true });
  const sp = cue(p, 'serpente') - 0.1, ds = cue(p, 'desce');
  const k = clamp((lt - sp) / Math.max(0.6, ds - sp + 1.2));
  cbPyramid(540, FLOOR + 60, 1.05, k, { shadow: 0.35 });
  focusAt(400, FLOOR - 250, 230, 'pyr');
  label('EQUINÓCIO', 540, 380, 58, inK(lt, 0.05, 0.25), '#ff9f43', '#fff', 0.03);
  if (k > 0.2) labelW('SERPENTE DE SOMBRA', 330, FLOOR + 160, 38, inK(lt, sp + 0.3, 0.25), '#ffffff', '#7a4f2a', -0.04);
});
scene('crowdWatch', { z1: 1.0, z2: 1.3, ty: 1020 }, (p, lt) => {
  setDesert({ dusk: true });
  cbPyramid(540, FLOOR - 120, 0.62, 1, { shadow: 0.35 });
  const R = RNG('crowd');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const x = 40 + c * 170 + (r % 2) * 85 + R.r(-20, 20); if (r === 2 && Math.abs(x - 540) < 130) continue; personAt(x, FEET + 40 + r * 120 + bounceY(lt, 0.3 + c * 0.05, 14), 0.48 + r * 0.06, GUEST((r * 7 + c) % 6, { eyes: 'wide', mouth: (c + r) % 2 ? 'o' : 'grin', arms: (c + r) % 3 ? ['high', 'down'] : ['cheek', 'cheek'], key: 'cw' + r + c, noShadow: true })); }
  const b = heroM(540, FEET + 330, 0.9, LU(18, { eyes: 'wide', mouth: 'shout', arms: ['high', 'point'] }));
  for (let i = 0; i < 5; i++) { const u = mod(lt * 1.4 + i / 5, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText(['UAU!', 'OOH!', 'NOSSA!', 'UAU!', 'OH!'][i], 120 + i * 210, 900 - u * 180, 44, { color: '#fff', stroke: 9 }); ctx.restore(); }
  label('MILHARES DE PESSOAS', 540, 380, 50, inK(lt, cue(p, 'milhares') - 0.1, 0.25), CB.yellow, CB.line, -0.03);
});

// ---------------------------------------------------------------- the curious fact: day and night last the same
scene('curiousFact', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setCard('#7fb6e6');
  const b = heroM(540, FEET + 120, 1.0, LU(18, { eyes: 'wide', mouth: 'o', arms: ['chin', 'down'], lean: wig(lt, 3, 0.04) }));
  cbExcl(b.head[0] + b.r * 1.6, b.top - 40, 0.8, lt, 0.2);
  cbDefer(() => { const k = inK(lt, 0.0, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 540); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-330, -90, 660, 180, 40), '#ffffff', { flat: true, shade: 0, lw: 8 }); cbText('DADO CURIOSO', 0, 26, 76, { color: '#e0403a' }); ctx.restore(); });
});
scene('dayNight', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  ctx.fillStyle = '#7fd0ff'; ctx.fillRect(-300, -300, 840, H + 600); ctx.fillStyle = '#1c2457'; ctx.fillRect(540, -300, 840, H + 600);
  cbSun(230, 470, 80, lt);
  cbShape(cbP.ell(860, 470, 80, 80), '#fff3c4', { bb: [390, 550], shade: 8 }); cbShape(cbP.ell(895, 450, 72, 72), '#1c2457', { flat: true, shade: 0, line: false });
  for (let i = 0; i < 14; i++) { ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * Math.sin(lt * 4 + i); cbSparkle(600 + (i * 137) % 440, 300 + (i * 211) % 900, 10); ctx.restore(); }
  cbDayNightClock(540, 940, 1.0, lt, inK(lt, 0.0, 0.35));
  focusAt(540, 940, 250, 'clock');
  label('DIA = NOITE', 540, 380, 64, inK(lt, cue(p, 'mesma') - 0.15, 0.25), CB.yellow, CB.line, -0.03);
});
scene('twelveTwelve', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setCard('#b89cff');
  const tilt = 0.25 * Math.exp(-lt * 2.5) * Math.cos(lt * 9);
  cbBalance(540, 1000, 1.0, tilt, lt);
  focusAt(540, 860, 250, 'bal');
  bigTextS('12 + 12', 540, 470, 120, inK(lt, cue(p, 'doze', 0.3) - 0.1, 0.25), { color: '#fff', rot: -0.03 });
});

// ---------------------------------------------------------------- 25: everybody complains about the heat, not you; the sun rises for you; everything blooms
scene('heatComplain', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOutside(); warmTint(0.22); heat(lt);
  cbSun(540, 420, 100, lt);
  [[160, 1], [400, 3], [680, 0], [920, 5]].forEach(([x, i], k) => { const g = personAt(x, FEET + 160, 0.72, GUEST(i, { eyes: 'closed', mouth: k % 2 ? 'wavy' : 'frown', arms: ['front', 'down'], key: 'hc' + i, focus: k === 1 || k === 2 ? 'g' : undefined }));
    cbSweat(g.head, g.r, lt + k * 0.3); cbHandFan(g.head[0] + g.r * 1.2, g.head[1] + g.r * 0.6, 0.55, 0.8 + 0.2 * Math.sin(lt * 14 + k), ['#ff9fb5', '#5bc0ff', '#ffd23f', '#9be37a'][k], Math.sin(lt * 14 + k) * 0.3); });
  bigTextS('QUE CALOR!', 540 + shake(lt, cue(p, 'calor'), 10, 5), 640, 96, inK(lt, cue(p, 'reclama') - 0.1, 0.25), { color: '#ff5a4f', rot: -0.04 });
});
scene('youNo', { z1: 1.05, z2: 1.35, ty: 960 }, (p, lt) => {
  setRadial('#ffd23f', '#ffe58a');
  const b = heroM(540, FEET + 120 + bounceY(lt, 0.05, 50), 1.05, LU(25, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], lean: wig(lt, 5, 0.05) }));
  for (const sx of [-1, 1]) cbShape(cbP.rr(b.head[0] + sx * b.r * 0.4 - b.r * 0.3, b.head[1] - b.r * 0.18, b.r * 0.6, b.r * 0.36, b.r * 0.14), '#2b2233', { flat: true, shade: 0, lw: 4 });
  cbLine([[b.head[0] - b.r * 0.12, b.head[1] - b.r * 0.06], [b.head[0] + b.r * 0.12, b.head[1] - b.r * 0.06]], { w: 5 });
  sparkRing(b.head[0], b.head[1], b.r * 1.7, 8, 20);
  bigTextS('VOCÊ NÃO!', 540, 460, 120, inK(lt, 0.05, 0.25), { color: '#fff', rot: -0.04 });
});
scene('sunForYou', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const ns = cue(p, 'nasce'), rise = EZ.o3(clamp((lt - ns + 0.4) / 1.0));
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, cbMix('#ff9f6a', '#7fd0ff', rise)); g.addColorStop(1, '#ffe0a8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  cbSun(540, lerp(1150, 620, rise), 130, lt, { shades: true });
  const gg = ctx.createLinearGradient(0, FLOOR, 0, H); gg.addColorStop(0, '#6cc46a'); gg.addColorStop(1, '#8fdc7c'); ctx.fillStyle = gg; ctx.fillRect(-300, FLOOR, W + 600, H);
  cbFlowerBed(FLOOR + 60, rise, 'sfy', 10, 0.8);
  const b = heroM(540, FEET + 170, 0.95, LU(25, { eyes: 'happy', mouth: 'grin', arms: ['up', 'up'], lean: wig(lt, 3, 0.04) }));
  sparkRing(b.head[0], b.head[1], b.r * 1.6, 6, 16);
  label('O SEU MÊS', 540, 380, 64, inK(lt, cue(p, 'mês') - 0.1, 0.25), JAC3, '#fff', -0.03);
});
scene('bloom', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const fl = cue(p, 'florir'), an = cue(p, 'aniversário');
  setGarden({ bloom: clamp((lt - fl + 0.4) / 0.8) });
  [[170, 0], [910, 2]].forEach(([x, i], k) => personAt(x, FEET + 140 + bounceY(lt, an + k * 0.1, 26), 0.78, AMIGO(i, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: ['high', 'front'], key: 'bl' + i })));
  cbTable(FEET + 20, 300, 780, '#d79b5f', '#ffd8f0');
  cbCake(540, FEET + 20, 0.62, { lines: [['25', 110, JAC3]], candles: 5, lit: clamp((lt - an + 0.2) / 0.3), c1: '#d9c8f5', c2: '#ffffff' });
  const b = heroM(540, FEET - 260, 0.8, LU(25, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], noShadow: true }));
  cbCrown(b.head, b.r);
  cbPetals(lt, 50, 'blm', { wind: 70 });
  if (lt > an - 0.1) cbConfetti('blm', 36);
});
scene('question', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setDark('#c4a5f5', JAC3);
  ctx.save(); ctx.globalAlpha = 0.2; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + lt * 0.6; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(540, 1000); ctx.arc(540, 1000, 1600, a, a + TAU / 32); ctx.fill(); } ctx.restore();
  cbPetals(lt, 30, 'q', { a: 0.7 });
  const hi = lt < 1.6 ? Math.floor(lt * 9) % 12 : 2;
  cbMonthGrid(540, 980, 0.8, hi, clamp(lt / 0.5));
  focusAt(540, 980, 220, 'grid');
  cbDefer(() => { bigText('E VOCÊ, NASCEU', 540, 420, 90, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('EM QUAL MÊS?', 540, 540, 104, inK(lt, 0.25, 0.25), { color: CB.yellow, rot: 0.02 });
    const k = inK(lt, 1.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 1300 + Math.sin(lt * 6) * 8); ctx.scale(k, k); cbShape(cbP.rr(-250, -50, 500, 100, 50), '#fe2c55', { flat: true, shade: 0, lw: 6 }); cbText('COMENTA', -30, 20, 54, { color: '#fff' }); cbShape(cbP.poly([[150, -6], [200, -6], [175, 30]]), '#fff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } });
});
