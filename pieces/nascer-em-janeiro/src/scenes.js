// =====================================================================
//  SCENES — "Nascer em janeiro não é tão ruim". One function per action. p = shot params: p.base = the action's
//  start (a word), p.end, p.setup (1..n). lt = TT - p.base. Everything is drawn in world coords (1080x1920);
//  cards and bubbles go through cbDefer and stay sharp in screen space. Every scene moves on its own.
//  Heads drawn with focus:'…' (or focusAt) are the shot's subject: the camera (src/timeline.js) centres them
//  above the captions.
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
const JOAO_AGE = { 0: 'small', 6: 'small', 11: 'kid', 18: 'teen', 25: 'adult' };
const JOAO = (age, o = {}) => ({ age: JOAO_AGE[age] || 'kid', skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, top: { type: 'hoodie', color: '#4f86d9' },
  pants: '#3d4a7a', shoes: '#ffffff', key: 'joao' + age, focus: 'joao', ...o });
const IRMAO = (o = {}) => ({ age: 'small', skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.brown }, top: { type: 'shirt', color: '#ffd23f' }, pants: '#4a5f8e', key: 'irmao', ...o });
const AMIGO = (i, o = {}) => ({ age: 'teen', pants: '#3b5f9e', ...[
  { skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.black }, top: { type: 'hoodie', color: '#9be37a' } },
  { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn }, top: { type: 'hoodie', color: '#ff9fb5' } },
  { skin: CB.skin.brown, hair: { style: 'curly', color: CB.hair.black }, top: { type: 'hoodie', color: '#b89cff' } },
  { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, top: { type: 'hoodie', color: '#ff9f43' } },
][i % 4], key: 'am' + i, ...o });
const coldTint = (a = 0.18) => { ctx.save(); ctx.fillStyle = `rgba(120,160,220,${a})`; ctx.fillRect(-400, -400, W + 800, H + 800); ctx.restore(); };
const breath = (x, y, lt, t0 = 0, dir = 1) => { for (let i = 0; i < 2; i++) { const u = mod(lt * 0.9 + i * 0.5 - t0, 1); ctx.save(); ctx.globalAlpha = 0.7 * (1 - u); cbShape(cbP.ell(x + dir * u * 110, y - u * 30, 18 + u * 34, 12 + u * 22), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); } };
const shiver = (lt, a = 5) => Math.sin(lt * 70) * a;
// the series tag of this episode stays on top (src/render.js); this hook title shows in the first line only
function hookTitle(lt) {
  cbDefer(() => {
    bigText('NASCER EM JANEIRO', 540, 430, 90, inK(TT, 0.0, 0.25), { color: '#fff', rot: -0.03 });
    bigText('NÃO É TÃO RUIM', 540 + shake(TT, 1.12, 8), 555, 100, inK(TT, 1.05, 0.25), { color: CB.yellow, rot: 0.02 });
  });
}

// ---------------------------------------------------------------- 1 the hook: a newborn crying, centred (synced to the cry sample)
scene('hookBaby', { z1: 1.15, ty: 1040 }, (p, lt) => {
  setHospital({ monitor: true }); coldTint(0.12);
  const ck = cryK(TT), cry = ck > 0.35;
  cbCrib(540, FEET + 200, 1.7, false);
  ctx.save(); ctx.translate(540 + shake(lt, 0, 7 * ck, 0.2) + Math.sin(lt * 50) * 5 * ck, 1120 - 10 * ck); ctx.scale(2.3 + 0.06 * ck, 2.3 - 0.04 * ck);
  cbBaby(0, 0, 1, { blanket: '#7fb6e6', skin: CB.skin.tan, eyes: 'closed', mouth: cry ? 'shout' : (ck > 0.1 ? 'o' : 'frown'), focus: 'baby' });
  ctx.restore();
  focusAt(540, 1030, 150, 'baby');
  // tears squirting from both eyes while it cries, and the BUÁÁ letters popping on the peaks
  if (cry) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const u = mod(lt * 2.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(540 + sx * (70 + u * 170), 1010 - Math.sin(u * Math.PI) * 120 + u * 60, 11, 16, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (ck > 0.6) { ctx.save(); ctx.globalAlpha = 0.8; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.35; cbLine([[540 + Math.cos(a) * 260, 900 + Math.sin(a) * 200], [540 + Math.cos(a) * (300 + 40 * ck), 900 + Math.sin(a) * (240 + 40 * ck)]], { w: 9, c: '#ffffff' }); } ctx.restore(); }
  cbDefer(() => { const k = inK(lt, 0.15, 0.2) * (0.9 + 0.25 * ck); if (k > 0 && lt < 1.75) bigText('BUÁÁÁ!', 820 + shake(lt, 0.2, 6, 0.5), 760, 76, k, { color: '#8fd3ff', rot: 0.12 }); });
  cbSnow(lt, 18, 'hk', { a: 0.5, s: 0.8 });
  hookTitle(lt);
});

// ---------------------------------------------------------------- 2 born on 10 January
scene('born', { z1: 1.0, z2: 1.3, closeKey: 'mom' }, (p, lt) => {
  setHospital({ monitor: true });
  cbCalendar(840, 560, 0.62, 10, { month: 'JANEIRO', head: '#4f86d9', circle: clamp((lt - 0.45) / 0.5), rot: 0.05 });
  cbBed(150, FEET + 60, 780, { sheet: '#ffffff' });
  const m = personAt(470, FEET + 20, 1.0, MOM({ eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], top: { type: 'gown', color: '#bfe8cf' }, lean: wig(lt, 2, 0.03), focus: 'mom',
    hold: (x, shY) => cbBaby(0, shY + 90 + Math.sin(lt * 3) * 4, 0.9, { blanket: '#7fb6e6', skin: CB.skin.tan, eyes: 'closed', mouth: 'smile' }) }));
  cbHearts(470, m.top, lt, 4);
  label('10 DE JANEIRO', 540, 380, 50, inK(lt, cue(p, '10') - 0.05, 0.25), '#4f86d9', '#fff', -0.04);
});
// 3 outside, a freezing cold: the window frosts, the thermometer drops, snow blows past
scene('coldOutside', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8fa9c6'); g.addColorStop(1, '#e3edf6'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  // the hospital building in the snow
  cbShape(cbP.rr(160, 420, 760, 900, 18), '#e9eef3', { bb: [420, 1320], shade: 10 });
  cbShape(cbP.rr(160, 400, 760, 50, 14), '#ffffff', { flat: true, shade: 0, lw: 5 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cbWindow(230 + c * 230, 500 + r * 230, 160, 150, (x, y, w, h) => { ctx.fillStyle = (r === 1 && c === 1) ? '#ffe7a8' : '#cfe0f0'; ctx.fillRect(x, y, w, h); }, { cross: true });
  cbShape(cbP.rr(470, 380, 140, 90, 12), '#e0403a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(522, 395, 36, 60, 4), '#fff', { flat: true, shade: 0, line: false }); cbShape(cbP.rr(510, 407, 60, 36, 4), '#fff', { flat: true, shade: 0, line: false });
  cbShape(cbP.smooth([[-300, 1330], [100, 1260], [540, 1300], [980, 1250], [1400, 1320], [1400, 2300], [-300, 2300]]), '#ffffff', { bb: [1250, 1500], shade: 5 });
  focusAt(540, 840, 170, 'hosp');
  cbThermo(910, 860 + shiver(lt, 3), 0.75, 0.75 - 0.6 * EZ.io(clamp((lt - 0.2) / 1.0)));
  ctx.save(); ctx.globalAlpha = 0.35; cbWindLines(lt, 1, 'cw'); ctx.restore();
  cbSnow(lt, 90, 'cold', { wind: 260, s: 1.1 });
  label('FRIO DE DOER', 540, 380, 56, inK(lt, cue(p, 'frio') - 0.1, 0.25), '#5bc0ff', '#fff', 0.04);
});
// 4 mom thinks nobody will come to the party: a thought bubble with an empty party ("0 convidados")
scene('momWorry', { z1: 1.05, z2: 1.4, ty: 960 }, (p, lt) => {
  setHospital({ monitor: false });
  cbWindow(80, 300, 260, 260, (x, y, w, h) => snowView(x, y, w, h, {}), {});
  cbBed(150, FEET + 60, 780, { sheet: '#ffffff' });
  const nin = cue(p, 'ninguém');
  personAt(560, FEET + 20, 1.0, MOM({ eyes: lt > nin ? 'teary' : 'open', mouth: lt > nin ? 'frown' : 'flat', brows: 0.6, arms: ['front', 'cheek'], top: { type: 'gown', color: '#bfe8cf' }, focus: 'mom', look: 0.6,
    hold: (x, shY) => cbBaby(0, shY + 90, 0.9, { blanket: '#7fb6e6', skin: CB.skin.tan, eyes: 'closed', mouth: 'smile' }) }));
  cbThought(800, 560, 200, () => {
    ctx.fillStyle = '#ffe3cf'; ctx.fillRect(600, 400, 400, 320);
    cbTable(640, 640, 960, '#d79b5f', '#ffb4c8'); cbCupcake(800, 640, 0.9, '#ff9fb5');
    for (let i = 0; i < 3; i++) cbShape(cbP.rr(650 + i * 110, 690, 70, 30, 6), '#8a6143', { flat: true, shade: 0, lw: 3 });
    cbBalloon(690, 470 + Math.sin(lt * 2) * 6, '#5bc0ff', 0.45);
  });
  labelW('0 CONVIDADOS', 800, 720, 40, inK(lt, nin - 0.1, 0.25), '#ffffff', CB.red, -0.05);
});
// 5 the nurse laughs
scene('nurseLaugh', { z1: 1.05, z2: 1.4, ty: 940 }, (p, lt) => {
  setHospital({ monitor: true });
  const r = cue(p, 'risada') - 0.2, laugh = lt > r;
  const n = personAt(540, FEET + 90 + (laugh ? -Math.abs(Math.sin(lt * 14)) * 14 : 0), 1.08, NURSE({ eyes: laugh ? 'happy' : 'open', mouth: laugh ? 'grin' : 'smile', arms: laugh ? ['hip', 'cheek'] : ['hip', 'wave'], lean: laugh ? -0.06 + Math.sin(lt * 14) * 0.04 : 0, focus: 'nurse' }));
  cbShape(cbP.rr(n.head[0] - 60, n.top - 10, 120, 46, 14), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(n.head[0] - 10, n.top - 4, 20, 34, 3), CB.red, { flat: true, shade: 0, line: false }); cbShape(cbP.rr(n.head[0] - 17, n.top + 3, 34, 20, 3), CB.red, { flat: true, shade: 0, line: false });
  if (laugh) for (let i = 0; i < 3; i++) { const u = mod(lt * 1.5 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText(['HA', 'HA!', 'HAHA'][i], n.head[0] + (i - 1) * 190, n.top - 30 - u * 140, 60 + i * 6, { color: '#fff', stroke: 10 }); ctx.restore(); }
});
// 6 in January the hospital is calm: an empty corridor, empty beds, a sleepy clock
scene('calmHospital', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  cbRoom('#cdeee2', '#e7dccd', FLOOR, { pattern: 'tiles', tileFrom: 640, floorPattern: 'boards' });
  for (let i = 0; i < 3; i++) { const x = 60 + i * 340; cbShape(cbP.rr(x, 760, 280, 80, 18), '#ffffff', { bb: [760, 840], shade: 6 }); cbShape(cbP.rr(x + 20, 720, 90, 50, 18), '#e8f4ff', { bb: [720, 770], shade: 4 }); for (const lx of [x + 20, x + 240]) cbShape(cbP.rr(lx, 840, 18, 200, 6), '#b9c7d6', { flat: true, shade: 0, lw: 3 }); }
  cbShape(cbP.ell(540, 400, 90, 90), '#ffffff', { bb: [310, 490], shade: 6 }); cbLine([[540, 400], [540, 340]], { w: 7 }); cbLine([[540, 400], [540 + Math.cos(lt * 0.6) * 50, 400 + Math.sin(lt * 0.6) * 50]], { w: 5 });
  const nr = personAt(540, FEET + 120, 0.95, NURSE({ eyes: 'closed', mouth: 'smile', arms: ['front', 'front'], lean: Math.sin(lt * 1.5) * 0.05, focus: 'nurse',
    hold: (x, shY) => { cbShape(cbP.rr(-50, shY + 70, 100, 80, 14), '#ffffff', { bb: [shY + 70, shY + 150], shade: 4 }); cbShape(cbP.ell(0, shY + 70, 40, 10), '#8a5a3c', { flat: true, shade: 0, lw: 3 }); } }));
  for (let i = 0; i < 3; i++) { const u = mod(lt * 0.5 + i / 3, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbText('z', nr.head[0] + 130 + u * 50, nr.top - u * 120, 40 + i * 8, { color: '#fff', stroke: 8 }); ctx.restore(); }
  label('ANDAR TRANQUILO', 540, 380, 50, inK(lt, cue(p, 'calminho') - 0.15, 0.25), '#9fe3cf', CB.line, -0.04);
});
// 7 the best room is yours: a door swings open onto a sparkling suite, the newborn in a golden crib
scene('bestRoom', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  cbRoom('#fdf1dc', '#d8b88f', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  cbWindow(620, 260, 340, 300, (x, y, w, h) => snowView(x, y, w, h, {}), {});
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 900, 700, '#ffe7a8', 0.5); ctx.restore();
  cbShape(cbP.rr(80, 330, 180, 220, 10), '#d7b26b', { bb: [330, 550], shade: 6 }); cbShape(cbP.rr(100, 350, 140, 180, 6), '#ffb4c8', { flat: true, shade: 0, lw: 3 }); cbStar(170, 440, 36, '#fffaf0');
  cbCrib(540, FEET + 120, 1.5, false); ctx.save(); ctx.translate(540, FEET - 110); ctx.scale(1.4, 1.4); cbBaby(0, Math.sin(lt * 3) * 3, 1, { blanket: '#7fb6e6', skin: CB.skin.tan, eyes: 'happy', mouth: 'smile' }); ctx.restore();
  focusAt(540, FEET - 165, 90, 'baby');
  cbCrown([540, FEET - 165], 80);
  sparkRing(540, FEET - 160, 260, 8, 18);
  // the door opening in front (screen-wide panel that swings away)
  const op = EZ.io(clamp(lt / 0.5)); if (op < 1) { ctx.save(); ctx.translate(-200, 0); ctx.scale(1 - op, 1); cbShape(cbP.rr(0, -200, 1500, 2400, 0), '#c99560', { flat: true, shade: 0, lw: 8 }); cbShape(cbP.ell(1350, 960, 30, 30), CB.yellow, { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  label('O MELHOR QUARTO', 540, 380, 54, inK(lt, 0.4, 0.25), CB.yellow, CB.line, -0.04);
});

// ---------------------------------------------------------------- age cards
scene('ageCard', { z1: 1.0, ty: 1040 }, (p, lt) => {
  ({ 6: () => setClass(), 11: () => { setOutside({ grey: true }); cbSnow(lt, 40, 'a11'); }, 18: () => setStreet(), 25: () => { setOutside({ grey: true }); coldTint(0.15); cbSnow(lt, 60, 'a25'); } }[p.age] || setHome)();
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
  heroAt(540, y + bounceY(lt, 0.4, 40), 1.05, JOAO(p.age, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], lean: wig(lt, 7, 0.06) }));
  if (p.age === 18 || p.age === 6) cbConfetti('age' + p.age, 24);
});

// ---------------------------------------------------------------- 6: the biggest in class, laces, reading aloud
scene('tallest', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setClass();
  for (const [x, i] of [[200, 0], [880, 1]]) personAt(x, FEET + 120, 0.78, KID(i, { eyes: 'wide', mouth: 'o', arms: ['down', 'down'], look: i ? -1 : 1, key: 'tl' + i }));
  const grow = EZ.back(clamp((lt - 0.3) / 0.5));
  const b = heroAt(540, FEET + 120, 0.95 + 0.12 * grow, JOAO(6, { eyes: 'happy', mouth: 'grin', arms: ['hip', 'hip'] }));
  // a height chart on the wall
  cbShape(cbP.rr(950, 420, 70, 700, 10), '#fff6c2', { bb: [420, 1120], shade: 5 }); for (let i = 0; i < 12; i++) cbLine([[950, 450 + i * 56], [975 + (i % 2) * 20, 450 + i * 56]], { w: 4 });
  cbLine([[620, b.top], [950, b.top]], { w: 5, c: CB.red }); 
  label('UM DOS MAIORES', 540, 380, 52, inK(lt, cue(p, 'maiores') - 0.15, 0.25), CB.coral, '#fff', 0.03);
});
scene('laces', { z1: 1.05, z2: 1.35, ty: 980 }, (p, lt) => {
  setClass();
  const kids = [[230, 0], [540, 2], [850, 3]];
  kids.forEach(([x, i]) => { const k = personAt(x, FEET + 60, 0.82, KID(i, { eyes: i === 2 ? 'teary' : 'wide', mouth: 'wavy', arms: ['front', 'front'], lean: 0.15 + Math.sin(lt * 5 + i) * 0.05, key: 'lc' + i, focus: i === 2 ? 'kid' : undefined }));
    cbLace(x + 20, FEET + 70, 0.9, lt + i); cbDefer(() => {}); if ((Math.floor(lt * 2) + i) % 2 === 0) cbText('?', k.head[0] + 100, k.top - 30, 90, { color: '#fff', stroke: 12 }); });
});
scene('readsAloud', { z1: 1.05, z2: 1.4, ty: 960 }, (p, lt) => {
  setClass();
  for (const [x, i] of [[180, 0], [900, 4]]) personAt(x, FEET + 120, 0.75, KID(i, { eyes: 'wide', mouth: 'o', arms: ['cheek', 'down'], look: i ? -1 : 1, key: 'ra' + i }));
  const b = heroAt(540, FEET + 100, 1.02, JOAO(6, { eyes: 'happy', mouth: Math.floor(lt * 7) % 2 ? 'o' : 'smile', arms: ['front', 'front'],
    hold: (x, shY) => { const o = EZ.o3(clamp((lt - 0.1) / 0.3)); ctx.save(); ctx.translate(0, shY + 120); cbShape(cbP.poly([[0, -60], [-150 * o - 10, -80], [-150 * o - 10, 60], [0, 80]]), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[0, -60], [150 * o + 10, -80], [150 * o + 10, 60], [0, 80]]), '#fffaf0', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 4; i++) { cbLine([[-120 * o, -40 + i * 28], [-20, -36 + i * 28]], { w: 3, c: '#b9c0c9' }); cbLine([[20, -36 + i * 28], [120 * o, -40 + i * 28]], { w: 3, c: '#b9c0c9' }); } cbShape(cbP.rr(-170 * o - 12, -84, 340 * o + 24, 150, 10), 'rgba(0,0,0,0)', { flat: true, shade: 0, line: false }); ctx.restore(); } }));
  cbNotes(b.head[0] + 160, b.top + 60, lt, 3, CB.purple);
  say('ERA UMA VEZ…', lt, cue(p, 'lê') - 0.1, { size: 60, y: 470 });
});

// ---------------------------------------------------------------- 11: the "tight month", the sale, double shopping, the July brother
scene('tightMonth', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setOutside({ grey: true }); coldTint(0.1); cbSnow(lt, 40, 'tm');
  const ap = cue(p, 'apertado');
  for (const [x, i] of [[190, 1], [890, 5]]) personAt(x, FEET + 60, 0.8, GUEST(i, { eyes: 'closed', mouth: 'frown', arms: ['cheek', 'down'], key: 'tm' + i }));
  cbWallet(540, 900 + shiver(lt, lt > ap ? 3 : 0), 1.05, lt);
  focusAt(540, 900, 200, 'wallet');
  if (lt > ap) for (let i = 0; i < 5; i++) { const u = clamp((lt - ap - i * 0.08) / 0.6); if (u <= 0) continue; ctx.save(); ctx.globalAlpha = 1 - u * 0.3; cbShape(cbP.ell(470 + i * 35, 960 + u * 420, 26, 26), '#e8c15d', { bb: [934 + u * 420, 986 + u * 420], shade: 5 }); ctx.restore(); }
  bigTextS('MÊS APERTADO', 540 + shake(lt, ap, 10, 5), 470, 96, inK(lt, ap - 0.1, 0.25), { color: '#ffffff', rot: -0.03 });
});
scene('sale', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setStore(); storeGoods('party');
  const lq = cue(p, 'liquidação');
  cbSaleBanner(540, 820, 1.0, inK(lt, lq - 0.25, 0.3), lt);
  focusAt(540, 820, 200, 'sale');
  heroAt(540, FEET + 180, 0.85, JOAO(11, { eyes: lt > lq ? 'wide' : 'open', mouth: lt > lq ? 'grin' : 'smile', arms: lt > lq ? ['high', 'high'] : ['down', 'down'], focus: null }));
  if (lt > lq) cbConfetti('sale', 30);
});
scene('doubleCart', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setStore(); storeGoods('party');
  const n = Math.min(14, Math.floor(clamp((lt - 0.15) / 1.3) * 14));
  cbCart(560, FEET + 40, 1.15, n, lt);
  focusAt(560, FEET - 260, 180, 'cart');
  personAt(150, FEET + 100, 0.85, MOM({ eyes: 'happy', mouth: 'grin', arms: ['high', 'front'], key: 'momc' }));
  personAt(930, FEET + 100, 0.85, PAI({ eyes: 'happy', mouth: 'grin', arms: ['front', 'high'], key: 'paic' }));
  labelW('x2', 820, 640, 90, inK(lt, cue(p, 'dobro') - 0.1, 0.25), CB.yellow, CB.red, 0.1);
});
scene('brotherJuly', { z1: 1.05, z2: 1.4, ty: 960, closeKey: 'irmao' }, (p, lt) => {
  setStore(); storeGoods('party');
  cbCart(320, FEET + 60, 0.85, 14, lt);
  heroAt(300, FEET + 150, 0.8, JOAO(11, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], focus: null }));
  const ac = cue(p, 'acreditar');
  const b = personAt(720, FEET + 120 + bounceY(lt, ac - 0.1, 30), 1.0, IRMAO({ eyes: 'wide', mouth: lt > ac - 0.2 ? 'shout' : 'o', arms: ['cheek', 'cheek'], focus: 'irmao' }));
  labelW('JULHO', b.head[0], b.chest + 40, 40, 1, '#ffd23f', CB.line, 0.05);
  if (lt > ac - 0.2) say('QUÊ?!', lt, ac - 0.2, { size: 70, y: 470 });
});

// ---------------------------------------------------------------- 18: the licence first, everybody wants a ride
scene('license', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setStreet();
  const an = cue(p, 'antes');
  cbLicense(540, 840 + Math.sin(lt * 3) * 8, 1.05 * inK(lt, 0.05, 0.3), clamp((lt - cue(p, 'carteira') - 0.1) / 0.3));
  focusAt(540, 840, 230, 'lic');
  for (const [x, i] of [[150, 0], [930, 1]]) personAt(x, FEET + 160, 0.75, AMIGO(i, { eyes: lt > an ? 'wide' : 'open', mouth: lt > an ? 'o' : 'smile', arms: lt > an ? ['cheek', 'down'] : ['down', 'down'] }));
  label('ANTES DE TODOS', 540, 380, 52, inK(lt, an - 0.1, 0.25), '#3fbf6a', '#fff', 0.03);
});
scene('rides', { z1: 1.0, z2: 1.25, ty: 1000 }, (p, lt) => {
  setStreet();
  cbCar(540, FEET + 120, 1.15, lt, { c: '#e0403a', driver: (x, y) => { cbHead(x, y + 15, 46, { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, eyes: 'happy', mouth: 'grin', key: 'drv', focus: 'joao' }); cbBeanie(x, y + 15, 46); } });
  const ca = cue(p, 'carona');
  [[90, 0], [250, 1], [830, 2], [990, 3]].forEach(([x, i], k) => { const run = clamp((lt - k * 0.15) / 0.6); const b = personAt(lerp(x < 540 ? -150 : 1230, x, EZ.o3(run)), FEET + 260 + walkY(lt, 4, 12), 0.6, AMIGO(i, { eyes: 'happy', mouth: 'shout', arms: k % 2 ? ['high', 'down'] : ['down', 'high'], lean: (x < 540 ? 0.1 : -0.1) })); if (lt > ca - 0.25 && k % 3 === 0) cbBubble('CARONA!', b.head[0] + (x < 540 ? 60 : -60), b.top - 60, b.head[0], b.top, { size: 40, t: TT - lt + ca - 0.25 + k * 0.08 }); });
});

// ---------------------------------------------------------------- the science: football, the chart, the age advantage
scene('scientists', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setCard('#7fb6e6');
  const v = (o) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, glasses: true, top: { type: 'gown', color: '#ffffff' }, key: 'sci', ...o });
  const s1 = personAt(360, FEET + 120, 0.95, v({ eyes: 'wide', mouth: 'o', arms: ['front', 'point'], focus: 'sci' }));
  personAt(760, FEET + 120, 0.95, v({ skin: CB.skin.dark, hair: { style: 'bun', color: CB.hair.black }, eyes: 'happy', mouth: 'grin', arms: ['high', 'down'], key: 'sci2', focus: 'sci' }));
  // a magnifying glass over a printout with dots
  cbDefer(() => {});
  ctx.save(); ctx.translate(s1.head[0] + 150, s1.chest + 30); ctx.rotate(-0.3 + Math.sin(lt * 3) * 0.1); cbLine([[60, 60], [140, 140]], { w: 20, c: '#8a6143' }); cbShape(cbP.ell(0, 0, 80, 80), 'rgba(200,235,255,0.7)', { flat: true, shade: 0, lw: 10 }); ctx.restore();
  label('CIENTISTAS', 540, 380, 58, inK(lt, 0.05, 0.25), '#ffffff', '#4f86d9', -0.03);
  if (lt > cue(p, 'coisa') - 0.1) cbExcl(820, 600, 0.8, lt, cue(p, 'coisa') - 0.1);
});
scene('soccerChart', { z1: 1.0, z2: 1.3, ty: 1060 }, (p, lt) => {
  setPitch();
  const kick = 0.35, bu = clamp((lt - kick) / 0.8);
  const b = heroAt(300, FEET + 200 - (lt > kick && lt < kick + 0.2 ? 20 : 0), 0.66, JOAO(18, { top: { type: 'shirt', color: '#4f86d9' }, eyes: 'happy', mouth: 'grin', arms: lt > kick ? ['up', 'down'] : ['down', 'up'], lean: lt > kick && lt < kick + 0.3 ? -0.15 : 0, focus: null }));
  cbText('1', b.head[0], b.chest + 60, 56, { color: '#fff', stroke: 8 });
  cbBall(lerp(380, 960, EZ.o3(bu)), FEET + 190 - Math.sin(bu * Math.PI) * 260, 30, lt * 12);
  cbBarChart(540, 780, 1.0, clamp((lt - 0.2) / 1.6));
  focusAt(540, 780, 230, 'chart');
  if (lt > cue(p, 'começo') - 0.1) labelW('JAN • FEV • MAR', 390, 1010, 34, inK(lt, cue(p, 'começo') - 0.1, 0.25), CB.red, '#fff', -0.05);
});
scene('advantage', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setPitch();
  for (const [x, i] of [[200, 2], [880, 0]]) personAt(x, FEET + 180, 0.62, KID(i, { top: { type: 'shirt', color: '#e0403a' }, eyes: 'wide', mouth: 'o', arms: ['down', 'down'], key: 'adv' + i }));
  const b = heroAt(540, FEET + 170 + bounceY(lt, 0.2, 30), 0.92, JOAO(11, { top: { type: 'shirt', color: '#4f86d9' }, eyes: 'happy', mouth: 'grin', arms: ['high', 'high'] }));
  cbBall(640, FEET + 150, 30, 0);
  sparkRing(b.head[0], b.head[1], b.r * 1.6, 6, 16);
  label('VANTAGEM DE IDADE', 540, 380, 52, inK(lt, cue(p, 'vantagem') - 0.15, 0.25), CB.yellow, CB.line, -0.03);
});

// ---------------------------------------------------------------- 25: everybody hates January, you don't
scene('hateJan', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOutside({ grey: true }); coldTint(0.2); cbSnow(lt, 70, 'hj', { wind: 120 });
  cbCalendar(540, 760, 0.85, 1, { month: 'JANEIRO', head: '#7b8ba3', rot: -0.04 + wig(lt, 2, 0.02) });
  const od = cue(p, 'odeia');
  if (lt > od - 0.05) { const u = EZ.o3(clamp((lt - od + 0.05) / 0.3)); ctx.save(); ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.strokeStyle = CB.red; ctx.beginPath(); ctx.moveTo(420, 640); ctx.lineTo(420 + 240 * u, 640 + 240 * u); if (u > 0.5) { ctx.moveTo(660, 640); ctx.lineTo(660 - 240 * (u - 0.5) * 2, 640 + 240 * (u - 0.5) * 2); } ctx.stroke(); ctx.restore(); }
  focusAt(540, 760, 200, 'cal');
  [[170, 1], [400, 3], [680, 0], [910, 5]].forEach(([x, i]) => { const g = personAt(x, FEET + 220 + shiver(lt + i, 2), 0.66, GUEST(i, { eyes: 'closed', mouth: 'frown', arms: ['cheek', 'hug'], key: 'hj' + i })); breath(g.head[0] + 50, g.head[1] + 40, lt + i * 0.2); });
});
scene('youNo', { z1: 1.05, z2: 1.35, ty: 960 }, (p, lt) => {
  setRadial('#ffd23f', '#ffe58a');
  const b = heroAt(540, FEET + 120 + bounceY(lt, 0.05, 50), 1.05, JOAO(25, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], lean: wig(lt, 5, 0.05) }));
  sparkRing(b.head[0], b.head[1], b.r * 1.7, 8, 20);
  bigTextS('VOCÊ NÃO!', 540, 460, 120, inK(lt, 0.05, 0.25), { color: '#fff', rot: -0.04 });
});
// friends arrive from the snow; the cake lights the dark month
scene('friendsArrive', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setWinterHome();
  const op = EZ.io(clamp((lt - 0.25) / 0.4));
  // the open front door with the snowstorm outside
  ctx.save(); ctx.beginPath(); ctx.rect(330, 500, 420, 830); ctx.clip(); const g = ctx.createLinearGradient(0, 500, 0, 1330); g.addColorStop(0, '#1c2457'); g.addColorStop(1, '#5a6aa0'); ctx.fillStyle = g; ctx.fillRect(330, 500, 420, 830); cbSnow(lt, 40, 'door', { x0: 330, x1: 750, y0: 480, y1: 1330, wind: 160 }); ctx.restore();
  cbShape(cbP.rr(310, 480, 460, 20, 6), '#8a6143', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.translate(330, 500); ctx.scale(1 - op * 0.85, 1); cbShape(cbP.rr(0, 0, 420, 830, 6), '#c99560', { bb: [0, 830], shade: 8 }); cbShape(cbP.ell(370, 430, 18, 18), CB.yellow, { flat: true, shade: 0, lw: 4 }); ctx.restore();
  if (op < 0.3) focusAt(540, 900, 200, 'door');
  const come = EZ.o3(clamp((lt - 0.45) / 0.6));
  [[420, 0], [560, 2], [690, 1]].forEach(([x, i], k) => { if (op < 0.3) return; const a = personAt(x, lerp(FEET - 60, FEET + 110, come) + walkY(lt + k, 3, 10), 0.7 + 0.15 * come, AMIGO(i, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: k === 1 ? ['high', 'wave'] : ['wave', 'down'], key: 'fa' + i })); cbBeanie(a.head[0], a.head[1], a.r, 0, ['#e0403a', '#3fbf6a', '#ff9f43'][k]); if (k === 1) focusAt(a.head[0], a.head[1], a.r, 'friends'); breath(a.head[0] + 40, a.head[1] + 40, lt + k * 0.3); });
  if (lt > cue(p, 'frio') - 0.1) label('TÁ FRIO!', 540, 380, 56, inK(lt, cue(p, 'frio') - 0.1, 0.25), '#5bc0ff', '#fff', 0.04);
});
scene('cakeGlow', { z1: 1.0, z2: 1.35, ty: 980 }, (p, lt) => {
  setWinterHome({ dark: true });
  const il = cue(p, 'ilumina'), lit = clamp((lt - 0.15) / 0.3);
  ctx.save(); ctx.fillStyle = `rgba(10,10,35,${0.45 - 0.25 * clamp((lt - il) / 0.5)})`; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, FEET - 300, 520 + 320 * clamp((lt - il) / 0.5), '#ffb84d', 0.55 * lit + 0.06 * Math.sin(lt * 14)); ctx.restore();
  [[150, 0], [930, 2], [300, 3], [780, 1]].forEach(([x, i]) => personAt(x, FEET - 40 + (i > 2 ? 0 : 0), 0.72, AMIGO(i, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], key: 'cg' + i })));
  cbTable(FEET + 30, 60, 1020, '#8a6143', '#ffd8a8');
  cbCake(540, FEET + 30, 0.9, { lines: [['25', 120, '#4f86d9']], candles: 5, lit: lit, c1: '#bfe3ff', c2: '#ffffff' });
  focusAt(540, FEET - 250, 200, 'cake');
});
scene('saddestMonth', { z1: 1.0, z2: 1.3, ty: 960 }, (p, lt) => {
  setDark('#1c2457', '#3b3f86');
  cbWindow(240, 420, 600, 640, (x, y, w, h) => snowView(x, y, w, h, { night: true }), { sky: '#1c2457', sky2: '#3b3f86' });
  focusAt(540, 740, 230, 'win');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1250, 520, '#ffb84d', 0.45 + 0.05 * Math.sin(lt * 12)); ctx.restore();
  cbShape(cbP.rr(140, 1180, 800, 40, 10), '#8a6143', { bb: [1180, 1220], shade: 6 });
  cbCupcake(540, 1180, 1.0, '#bfe3ff'); cbFlame(540, 1150, 1.0, 1, Math.sin(lt * 2) * 0.1, 3);
  label('O MÊS MAIS TRISTE DO ANO', 540, 380, 46, inK(lt, 0.05, 0.25), '#7b8ba3', '#fff', -0.03);
});
scene('smileReason', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setWinterHome();
  [[150, 0], [340, 2], [740, 1], [930, 3]].forEach(([x, i], k) => personAt(x, FEET + 120 + bounceY(lt, 0.2 + k * 0.1, 24), 0.78, AMIGO(i, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: k % 2 ? ['high', 'down'] : ['down', 'high'], key: 'sr' + i })));
  heroAt(540, FEET + 120, 0.95, JOAO(25, { eyes: 'happy', mouth: 'grin', arms: ['up', 'up'] }));
  cbConfetti('smile', 36);
  label('UM MOTIVO PRA SORRIR', 540, 380, 48, inK(lt, cue(p, 'motivo') - 0.1, 0.25), CB.yellow, CB.line, -0.03);
});
scene('itsYou', { z1: 1.05, z2: 1.3, ty: 980 }, (p, lt) => {
  setRadial('#ffb07a', '#ffc79e');
  for (let i = 0; i < 8; i++) { const u = mod(lt * 0.6 + i / 8, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbHeart(120 + i * 120, 1500 - u * 1200, 26 + 10 * Math.sin(i), '#ff5577'); ctx.restore(); }
  const b = heroAt(540, FEET + 130, 1.05, JOAO(25, { eyes: 'happy', mouth: 'grin', arms: ['hip', 'wave'], lean: wig(lt, 4, 0.04) }));
  const vc = cue(p, 'você');
  cbDefer(() => { const k = inK(lt, vc - 0.2, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 520 + Math.sin(lt * 4) * 8); ctx.scale(k * (1 + 0.05 * Math.sin(lt * 9)), k * (1 + 0.05 * Math.sin(lt * 9))); cbHeart(0, 0, 150, '#ff3d6e'); cbText('VOCÊ', 0, 10, 80, { color: '#fff', stroke: 12 }); ctx.restore(); });
});
scene('question', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setDark('#7fb6e6', '#4f86d9');
  ctx.save(); ctx.globalAlpha = 0.2; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + lt * 0.6; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(540, 1000); ctx.arc(540, 1000, 1600, a, a + TAU / 32); ctx.fill(); } ctx.restore();
  cbSnow(lt, 30, 'q', { a: 0.6 });
  const hi = lt < 1.6 ? Math.floor(lt * 9) % 12 : 0;
  cbMonthGrid(540, 980, 0.8, hi, clamp(lt / 0.5));
  focusAt(540, 980, 220, 'grid');
  cbDefer(() => { bigText('E VOCÊ, NASCEU', 540, 420, 90, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('EM QUAL MÊS?', 540, 540, 104, inK(lt, 0.25, 0.25), { color: CB.yellow, rot: 0.02 });
    const k = inK(lt, 1.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 1300 + Math.sin(lt * 6) * 8); ctx.scale(k, k); cbShape(cbP.rr(-250, -50, 500, 100, 50), '#fe2c55', { flat: true, shade: 0, lw: 6 }); cbText('COMENTA', -30, 20, 54, { color: '#fff' }); cbShape(cbP.poly([[150, -6], [200, -6], [175, 30]]), '#fff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } });
});
