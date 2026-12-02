// =====================================================================
//  SCENES — "Nascer em julho não é tão horrível". One function per action. p = shot params: p.base = the action's
//  start (a word), p.end, p.setup (1..n). lt = TT - p.base. Everything is drawn in world coords (1080x1920);
//  cards and bubbles go through cbDefer and stay sharp in screen space. Every scene moves on its own, and every
//  face acts: the expression and the gesture change on the words that cause them.
//  Heads drawn with focus:'…' (or focusAt) are the shot's subject: the camera (src/timeline.js) centres them.
//  New world for this piece: the hero Davi (curly hair, orange hoodie), a winter maternity, the storm turning into
//  fireworks, the school's last day, reais everywhere, the pool, the Caloi, the Northeast beach vs the frozen South,
//  the Azul flight, the R$ 1.000.000, the office and the bank notification.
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
const AMIGO_V = (i, o = {}) => AMIGO(i, o);

function hookTitle() {
  cbDefer(() => {
    bigText('NASCER EM JULHO', 540, 430, 92, inK(TT, 0.0, 0.25), { color: '#fff', rot: -0.03 });
    bigText('NÃO É TÃO HORRÍVEL', 540 + shake(TT, 1.9, 8), 555, 92, inK(TT, 1.3, 0.25), { color: CB.yellow, rot: 0.02 });
  });
}
// a warm winter maternity: knitted bunting, a wooden crib, a frosty morning window with a sun, a heater glowing
function setMaternity(lt, o = {}) {
  cbRoom('#ffe1c4', '#c98f62', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  cbWindow(600, 220, 380, 380, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#9fd8ff'); g.addColorStop(1, '#eaf6ff'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    cbShape(cbP.ell(x + w * 0.7, y + h * 0.32, 46, 46), '#ffe25e', { flat: true, shade: 0, line: false });
    for (let i = 0; i < 4; i++) cbShape(cbP.poly([[x + i * 110 - 20, y + h], [x + i * 110 + 40, y + h - 150 - (i % 2) * 50], [x + i * 110 + 100, y + h]]), '#4f7f6a', { flat: true, shade: 0, line: false });
    ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(x + 20, y + h, 120, 60, 0, 0, TAU); ctx.ellipse(x + w - 10, y + h, 100, 70, 0, 0, TAU); ctx.fill(); ctx.restore();   // frost in the corners
  }, { cross: true });
  cbBunting(-20, 150, W + 40, 'party');
  cbShape(cbP.rr(90, 330, 200, 160, 10), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('BERÇÁRIO', 190, 405, 30, { color: JUL, stroke: 0 }); cbHeart(190, 450, 18, '#ff5f8f');
  // a little oil heater glowing on the left
  cbShape(cbP.rr(60, FLOOR - 230, 150, 230, 18), '#e9e2d2', { bb: [FLOOR - 230, FLOOR], shade: 8 }); for (let i = 0; i < 4; i++) cbLine([[85 + i * 33, FLOOR - 200], [85 + i * 33, FLOOR - 30]], { w: 6, c: '#cfc6b4' });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(135, FLOOR - 100, 220, '#ff9f43', 0.35 + 0.1 * Math.sin(lt * 4)); ctx.restore();
  cbLightWash(780, 380, 1000, 'ffe7b0', 0.3);
}
const babyHat = (bx, by, s, lean = 0) => cbBeanie(bx, by - 38 * s, 58 * s, lean, JUL);

// ---------------------------------------------------------------- 1 the hook: a newborn in an orange beanie crying, centred (synced to the cry)
scene('hookBaby', { z1: 1.15, ty: 930 }, (p, lt) => {
  const ck = cryKV(TT), cry = ck > 0.35;
  setMaternity(lt);
  cbCrib(540, FEET + 200, 1.7, false);
  const bx = 540 + shake(lt, 0, 7 * ck, 0.2) + Math.sin(lt * 50) * 5 * ck, by = 1120 - 10 * ck, s = 2.3 + 0.06 * ck;
  ctx.save(); ctx.translate(bx, by); ctx.scale(s, 2.3 - 0.04 * ck);
  cbBaby(0, 0, 1, { blanket: '#ffb27a', skin: CB.skin.brown, eyes: 'closed', mouth: cry ? 'shout' : (ck > 0.1 ? 'o' : 'frown'), focus: 'baby' });
  ctx.restore();
  babyHat(bx, by, s, Math.sin(lt * 30) * 0.04 * ck);
  focusAt(540, 1030, 150, 'baby');
  if (cry) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const u = mod(lt * 2.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(540 + sx * (70 + u * 170), 1010 - Math.sin(u * Math.PI) * 120 + u * 60, 11, 16, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (ck > 0.6) { ctx.save(); ctx.globalAlpha = 0.8; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.35; cbLine([[540 + Math.cos(a) * 260, 880 + Math.sin(a) * 200], [540 + Math.cos(a) * (300 + 40 * ck), 880 + Math.sin(a) * (240 + 40 * ck)]], { w: 9, c: '#ffffff' }); } ctx.restore(); }
  cbDefer(() => { for (const [t0, x, y, r] of [[0.2, 250, 760, -0.12], [0.75, 830, 800, 0.14], [1.6, 260, 1190, -0.1], [2.1, 820, 1170, 0.1]]) { const u = (lt - t0) / 0.42; if (u < 0 || u > 1) continue; const k = u < 0.3 ? EZ.back(u / 0.3) : u > 0.75 ? 1 - (u - 0.75) / 0.25 : 1; bigText('UÉÉÉ!', x + shake(lt, t0, 6, 6), y, 80, k, { color: '#ffb27a', rot: r }); } });
  hookTitle();
});
// 2 born on 20 July: mum lifts the baby by the frosty window, the calendar circles the 20
scene('born20', { z1: 1.0, z2: 1.3, closeKey: 'mae' }, (p, lt) => {
  setMaternity(lt);
  cbCalendar(860, 600, 0.6, 20, { month: 'JULHO', head: JUL, circle: clamp((lt - cue(p, '20') + 0.05) / 0.5), rot: 0.06 });
  const lift = EZ.back(clamp((lt - 0.2) / 0.5));
  personAt(470, FEET + 40, 1.0, MAE_V({ eyes: 'happy', mouth: 'grin', arms: ['high', 'high'], lean: wig(lt, 2, 0.03), focus: 'mae',
    hold: (x, shY) => { const yy = shY - 160 - 60 * lift + Math.sin(lt * 4) * 5; cbBaby(0, yy, 0.9, { blanket: '#ffb27a', skin: CB.skin.brown, eyes: lt > 0.7 ? 'happy' : 'closed', mouth: lt > 0.7 ? 'grin' : 'smile' }); cbBeanie(0, yy - 34, 52, 0, JUL); } }));
  cbHearts(470, 640, lt, 5);
  label('20 DE JULHO', 540, 380, 56, inK(lt, cue(p, '20') - 0.05, 0.25), JUL, '#fff', -0.04);
});
// 3 "everybody says your birthday will always fall in the holidays": aunties whispering over the crib
scene('vacSay', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setMaternity(lt);
  const fe = cue(p, 'férias');
  personAt(370, FEET + 130, 0.95, TIO_V(0, { eyes: 'open', mouth: lt > fe ? 'o' : 'smile', arms: ['cheek', 'down'], look: 0.7, focus: 'g', key: 'vs1' }));
  personAt(710, FEET + 130, 0.95, VO({ eyes: lt > fe ? 'wide' : 'open', mouth: lt > fe ? 'o' : 'grin', arms: ['down', 'chin'], look: -0.7, focus: 'g', key: 'vs2' }));
  cbDefer(() => { const k = inK(lt, 0.1, 0.25); if (k > 0) { ctx.save(); ctx.translate(540, 560 + Math.sin(lt * 4) * 6); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-250, -60, 500, 120, 40), '#fff', { flat: true, shade: 0, lw: 6 }); cbText('PSST… TODO MUNDO DIZ…', 0, 16, 38, { color: CB.line }); ctx.restore(); } });
  for (let i = 0; i < 3; i++) { const u = mod(lt * 1.1 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('?', 540 + Math.sin(u * 6 + i) * 70, 860 - u * 200, 60, { color: JUL }); ctx.restore(); }
});
scene('vacCalendar', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setCard('#ffd8a8');
  ctx.save(); ctx.translate(540 + shake(lt, cue(p, 'férias'), 10, 5), 920); ctx.rotate(-0.03 + wig(lt, 3, 0.02)); cbCalendar(0, 0, 0.95, 20, { month: 'JULHO', head: JUL, circle: clamp((lt - 0.15) / 0.5) }); ctx.restore();
  focusAt(540, 920, 240, 'cal');
  const st = cue(p, 'férias'), k = clamp((lt - st + 0.1) / 0.25);
  if (k > 0) cbDefer(() => { ctx.save(); ctx.translate(560, 980); ctx.rotate(-0.22); ctx.scale(2.2 - 1.2 * EZ.o3(k), 2.2 - 1.2 * EZ.o3(k)); ctx.globalAlpha = clamp(k * 2); ctx.lineWidth = 12; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.roundRect(-230, -70, 460, 140, 20); ctx.stroke(); cbText('FÉRIAS', 0, 34, 100, { color: '#e0403a', stroke: 0 }); ctx.restore(); });
  bigTextS('SEMPRE NAS FÉRIAS', 540, 470, 82, inK(lt, cue(p, 'sempre') - 0.1, 0.25), { color: '#fff', rot: -0.03 });
});
// 4 your school friends will never come to your party: friends leave with suitcases, then the empty party
scene('friendsAway', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setSchoolFront(lt, {});
  [[200, 0, -1], [880, 1, 1], [370, 2, -1]].forEach(([x, i, d], k) => { const run = clamp((lt - 0.1 - k * 0.12) / 1.6);
    const g = personAt(x + d * 340 * EZ.io(run), FEET + 150 + walkY(lt + k, 4, 16), 0.7, PRIMO(i, { age: 'kid', eyes: 'happy', mouth: 'grin', arms: ['wave', 'down'], look: d * 0.6, key: 'fa' + i }));
    ctx.save(); ctx.translate(g.head[0] - d * 90, FEET + 120); cbShape(cbP.rr(-50, -110, 100, 120, 14), ['#3d8fe0', '#ff5f8f', '#ffd23f'][k], { bb: [-110, 10], shade: 6 }); cbShape(cbP.rr(-20, -130, 40, 24, 8), '#3a3f48', { flat: true, shade: 0, lw: 3 }); ctx.restore(); });
  const b = heroV(540, FEET + 120, 0.8, DV(6, { eyes: 'teary', mouth: 'frown', arms: ['wave', 'down'], brows: -1.5 }));
  label('TCHAU! BOAS FÉRIAS!', 540, 380, 50, inK(lt, 0.15, 0.25), '#ffffff', CB.line, -0.03);
  void b;
});
scene('emptyParty', { z1: 1.05, z2: 1.35, ty: 1000 }, (p, lt) => {
  setHome(); cbBunting(-20, 260, W + 40);
  cbTable(FEET - 10, 120, 960, '#d79b5f', '#ffd8f0');
  for (let i = 0; i < 5; i++) { const x = 140 + i * 200; cbShape(cbP.rr(x - 50, FEET - 210, 100, 30, 10), '#ff9fb5', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(x - 44, FEET - 340, 18, 130, 6), '#ff9fb5', { flat: true, shade: 0, lw: 4 }); }   // empty chair backs
  cbCake(540, FEET - 10, 0.5, { lines: [['1', 100, JUL]], candles: 1, lit: 1, c1: '#ffe0b8', c2: '#ffffff' });
  for (const [x, c, k] of [[180, '#ff9fb5', 0], [900, '#9fe3cf', 1]]) cbBalloon(x, 620 + Math.sin(lt * 2 + k) * 10 + lt * 40, c, 0.8);
  heroV(540, FEET - 320 + Math.sin(lt * 2) * 4, 0.55, DV(0, { eyes: 'teary', mouth: 'frown', brows: -1.5, arms: ['down', 'down'], noShadow: true }));
  for (let i = 0; i < 3; i++) { const u = mod(lt * 0.8 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('cri', 200 + i * 340, 800 - u * 90, 44, { color: '#5a5f6a', stroke: 6 }); ctx.restore(); }
  bigTextS('NINGUÉM VEIO…', 540, 470, 96, inK(lt, cue(p, 'aparecer') - 0.1, 0.25), { color: '#fff', rot: -0.03 });
});
// 5 but the night you are born, a storm: the big window, lightning cracks
scene('stormNight', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  const te = cue(p, 'tempestade'), fl = lt > te - 0.05 && lt < te + 0.25 ? 0.9 * (1 - (lt - te + 0.05) / 0.3) : (lt > 0.3 && lt < 0.42 ? 0.5 : 0);
  setStormWindow(lt, { flash: fl, bolt: fl > 0.3 });
  cbCrib(540, FEET + 200, 1.4, false);
  ctx.save(); ctx.translate(540, 1120); ctx.scale(1.9, 1.9);
  cbBaby(0, 0, 1, { blanket: '#ffb27a', skin: CB.skin.brown, eyes: lt > te ? 'wide' : 'closed', mouth: lt > te ? 'o' : 'smile', focus: 'baby' }); ctx.restore();
  cbBeanie(540, 1120 - 38 * 1.9, 58 * 1.9, 0, JUL);
  focusAt(540, 1040, 140, 'baby');
  if (lt > te) cbExcl(700, 900, 0.7, lt, te);
  bigTextS('TEMPESTADE!', 540 + shake(lt, te, 12, 5), 470, 104, inK(lt, te - 0.1, 0.25), { color: '#cfe0ff', rot: -0.03 });
});
// 6 from the hospital window, the lightning looks like fireworks just for you
scene('babyWindow', { z1: 1.0, z2: 1.3, ty: 1000, closeKey: 'mae' }, (p, lt) => {
  const fw = clamp((lt - cue(p, 'relâmpagos') + 0.2) / 0.5);
  setStormWindow(lt, { flash: lt < 0.25 ? 0.6 * (1 - lt / 0.25) : 0, bolt: lt < 0.25, fw });
  personAt(540, FEET + 120, 1.0, MAE_V({ eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], look: 0, focus: 'mae',
    hold: (x, shY) => { cbBaby(0, shY + 90, 0.9, { blanket: '#ffb27a', skin: CB.skin.brown, eyes: fw > 0.3 ? 'happy' : 'wide', mouth: fw > 0.3 ? 'grin' : 'o' }); cbBeanie(0, shY + 56, 52, 0, JUL); } }));
  label('DA JANELA DO HOSPITAL', 540, 380, 46, inK(lt, 0.05, 0.25), '#ffffff', '#33407a', -0.03);
});
scene('fireworksSky', { z1: 1.05, z2: 1.35, ty: 980 }, (p, lt) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101540'); g.addColorStop(1, '#3a2f6a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 40; i++) { ctx.save(); ctx.globalAlpha = 0.4 + 0.5 * Math.sin(lt * 4 + i); cbSparkle((i * 137) % W, (i * 263) % 1300, 7); ctx.restore(); }
  if (lt < 0.35) cbBolt(540, 200, 700, 'fb', 12);
  cbFireworks(lt, 'fsk', { n: 8, y0: 300, y1: 900 });
  cbFirework(540, 760, 320, mod(lt / 1.2, 1), '#ffd23f', 0.3);
  focusAt(540, 760, 220, 'fw');
  for (let i = 0; i < 6; i++) { const x = -40 + i * 220, h = 260 + (i % 3) * 90; cbShape(cbP.rr(x, 1500 - h, 180, h + 500, 6), '#1c2050', { flat: true, shade: 0, line: false }); for (let r = 0; r < 3; r++) { ctx.fillStyle = '#ffe7a8'; ctx.fillRect(x + 40, 1540 - h + r * 80, 30, 34); ctx.fillRect(x + 110, 1540 - h + r * 80, 30, 34); } }
  bigTextS('FOGOS PRA VOCÊ!', 540, 470, 92, inK(lt, cue(p, 'fogos') - 0.1, 0.25), { color: CB.yellow, rot: 0.03 });
});
// 7 and that was only your first present: the baby gets a big bow, a gift box opens with sparkles
scene('firstGift', { z1: 1.05, z2: 1.35, ty: 980 }, (p, lt) => {
  setMaternity(lt);
  cbCrib(540, FEET + 200, 1.5, false);
  const op = clamp((lt - 0.3) / 0.5);
  ctx.save(); ctx.translate(540, 1090 + Math.sin(lt * 5) * 6); ctx.scale(2.0, 2.0);
  cbBaby(0, 0, 1, { blanket: '#ffb27a', skin: CB.skin.brown, eyes: 'happy', mouth: 'grin', focus: 'baby' }); ctx.restore();
  cbBeanie(540, 1090 - 76, 116, 0, JUL); cbGiftBow(540, 1090 - 230, 1.2);
  focusAt(540, 1010, 150, 'baby');
  cbGiftBox(840, FEET + 120, 0.8, op, '#5bc0ff');
  if (op > 0) for (let i = 0; i < 4; i++) { const u = mod(lt * 1.3 + i / 4, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbReal(840 + Math.sin(u * 5 + i) * 80, FEET - 60 - u * 400, 0.45, [20, 50, 100][i % 3], Math.sin(lt * 3 + i) * 0.5); ctx.restore(); }
  sparkRing(540, 1010, 270, 8, 22);
  label('1º PRESENTE', 540, 380, 64, inK(lt, cue(p, 'primeiro') - 0.1, 0.25), '#ff5f8f', '#fff', -0.04);
  label('…E SÓ O COMEÇO', 540, 480, 40, inK(lt, cue(p, 'presente') + 0.1, 0.25), '#ffffff', CB.line, 0.03);
});

// ---------------------------------------------------------------- age cards (each age its own world)
scene('ageCard', { z1: 1.0, ty: 1040 }, (p, lt) => {
  ({ 6: () => setSchoolFront(lt, { banner: 1 }), 8: () => { setHome(); cbBunting(-20, 240, W + 40); }, 11: () => setPool(lt), 15: () => setBeach(lt), 18: () => setCityMorning(lt), 25: () => setOffice(lt) }[p.age] || setHome)();
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.3);
    ctx.save(); ctx.translate(540, p.age === 6 ? 470 : 520); ctx.scale(k, k); ctx.rotate(-0.04 + wig(lt, 5, 0.02));
    ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12;
    const w = Math.max(560, cbTextW(p.title, 150) + 120);
    ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-w / 2, -130, w, 260, 36); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
    cbText(p.title, 0, 56, 150, { color: p.c1 || CB.coral });
    ctx.restore();
  });
  const y = FEET + 140 + 420 * (1 - EZ.back(clamp((lt - 0.05) / 0.35)));
  heroV(540, y + bounceY(lt, 0.4, 40), 1.05, DV(p.age, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], lean: wig(lt, 7, 0.06) }));
  if (p.age === 8) cbConfetti('age8', 24);
  if (p.age === 15) cbConfetti('age15', 18);
  if (p.age === 25) cbRealRain(lt, 8, 'a25', { s: 0.5 });
});

// ---------------------------------------------------------------- 6: the last school day, the report card, grandma pays R$ 20 per 10
scene('lastDay', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setSchoolFront(lt, { banner: clamp((lt - 0.2) / 0.4) });
  const bo = cue(p, 'boletim'), up = EZ.back(clamp((lt - bo + 0.15) / 0.4));
  [[180, 0], [900, 1]].forEach(([x, i], k) => personAt(x, FEET + 160 + bounceY(lt, 0.2 + k * 0.2, 40), 0.66, PRIMO(i, { age: 'small', eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], key: 'ld' + i })));
  heroV(540, FEET + 130 + bounceY(lt, bo, 40), 0.95, DV(6, { eyes: up > 0.5 ? 'wide' : 'happy', mouth: up > 0.5 ? 'o' : 'grin', arms: ['high', 'down'],
    hold: (x, shY) => { if (up > 0) cbBoletim(110, shY - 210 - 60 * up, 0.42 * up + 0.01, 1, 0.1); } }));
  });
scene('grandma', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  setHome(); cbBunting(-20, 240, W + 40, 'br');
  const vi = cue(p, 'vinte'), de = cue(p, 'dez'), give = EZ.o3(clamp((lt - vi + 0.1) / 0.5));
  ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.04); cbBoletim(0, 0, 0.62, clamp((lt - de + 0.6) / 0.8)); ctx.restore();
  personAt(350, FEET + 130, 0.92, VO({ eyes: 'happy', mouth: 'grin', arms: ['down', 'front'], look: 0.6, focus: 'vo',
    hold: (x, shY) => { if (give < 0.95) cbRealFan(150, shY + 130, 0.55, 3, 20, 1, 0.2); } }));
  const b = heroV(730, FEET + 120 + bounceY(lt, vi + 0.4, 50), 0.85, DV(6, { eyes: give > 0.6 ? 'happy' : 'wide', mouth: give > 0.6 ? 'grin' : 'o', arms: give > 0.6 ? ['high', 'down'] : ['front', 'down'], look: -0.6, blush: give,
    hold: (x, shY) => { if (give > 0) cbReal(-110, shY - 160 * give, 0.5, 20, Math.sin(lt * 6) * 0.3); } }));
  if (give > 0) sparkRing(b.head[0], b.head[1], b.r * 1.7, 5, 16);
  label('R$ 20 POR CADA 10', 540, 380, 54, inK(lt, vi - 0.1, 0.25), '#f2b84b', CB.line, -0.03);
});
scene('hundred', { z1: 1.05, z2: 1.35, ty: 980 }, (p, lt) => {
  setRadial('#fff2c8', '#ffe0a0');
  const ci = cue(p, 'cinco'), ce = cue(p, 'Cem'), n = clamp((lt - ci + 0.2) / 0.8);
  const b = heroV(540, FEET + 130 + bounceY(lt, ce, 60), 1.0, DV(6, { eyes: lt > ce ? 'happy' : 'wide', mouth: lt > ce ? 'shout' : 'o', arms: ['high', 'high'], blush: 1, lean: wig(lt, 6, 0.05),
    hold: (x, shY) => cbRealFan(190, shY + 40, 0.75, 5, 20, n, 0.35 + wig(lt, 5, 0.1)) }));
  if (lt > ce - 0.1) { cbRealRain(lt - ce, 12, 'h100', { vals: [20], s: 0.55 }); }
  cbDefer(() => cbMoneyCounter(540, 560, 1, 100, inK(lt, ce - 0.15, 0.25), { count: clamp((lt - ce + 0.1) / 0.6) }));
  label('5 NOTAS 10', 540, 380, 50, inK(lt, ci - 0.15, 0.25), '#ffffff', '#e0403a', 0.03);
  void b;
});
scene('calendarSoon', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setCard('#ffe0b8');
  const days = 14 + Math.min(6, Math.floor(lt / 0.22)), done = days >= 20;
  ctx.save(); ctx.translate(540, 940); ctx.rotate(-0.03 + wig(lt, 3, 0.02)); cbCalendar(0, 0, 1.0, days, { month: 'JULHO', head: JUL, circle: done ? clamp((lt - 1.4) / 0.4) : 0, flip: done ? 0 : clamp(1 - mod(lt / 0.22, 1) * 3) }); ctx.restore();
  focusAt(540, 940, 240, 'cal');
  if (done) cbConfetti('cs', 26);
  bigTextS('…E É O SEU ANIVERSÁRIO!', 540, 470, 72, inK(lt, cue(p, 'aniversário') - 0.1, 0.25), { color: '#fff', rot: -0.03 });
});
scene('vacParty', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setHome(); cbBunting(-20, 240, W + 40);
  const th = clamp((lt - 0.1) / 0.8);
  ctx.save(); ctx.translate(lerp(560, 960, th), lerp(900, 320, th) + 600 * th * th * 0.6); ctx.rotate(th * 6); cbShape(cbP.rr(-70, -80, 140, 160, 24), '#3d8fe0', { bb: [-80, 80], shade: 8 }); cbShape(cbP.rr(-50, -20, 100, 70, 12), '#2a6fc0', { flat: true, shade: 0, lw: 4 }); ctx.restore();   // the backpack flies away
  const b = heroV(540, FEET + 130 + bounceY(lt, 0.2, 60), 1.0, DV(6, { eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], lean: wig(lt, 6, 0.06) }));
  cbPartyHat(b.head[0] + 10, b.top + 10, 0.9, 0.12, '#ffd23f');
  cbConfetti('vp', 40);
  label('FÉRIAS + FESTA!', 540, 380, 64, inK(lt, cue(p, 'férias') - 0.1, 0.25), '#ffd23f', '#e0403a', -0.03);
});

// ---------------------------------------------------------------- 8: the cousins stay the whole week; every uncle slips you a R$ 50
scene('cousinsArrive', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#e3f6ff'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  cbClouds(-100, 140, W + 200, 260, 'ca');
  cbHouse(540, FLOOR + 40, 1.15, {});
  ctx.fillStyle = '#9a9aa2'; ctx.fillRect(-300, FLOOR + 40, W + 600, H);
  const arrive = EZ.o3(clamp(lt / 0.9));
  cbCar(lerp(-400, 300, arrive), FEET + 230, 0.8, lt, { run: arrive < 1, c: '#5bc0a8', back: (x, y) => { for (let i = 0; i < 3; i++) cbShape(cbP.ell(x - 50 + i * 50, y + Math.sin(lt * 8 + i) * 6, 22, 22), [CB.skin.light, CB.skin.dark, CB.skin.tan][i], { flat: true, shade: 0, lw: 3 }); } });
  [[650, 0], [790, 1], [930, 2]].forEach(([x, i], k) => { const run = clamp((lt - 0.8 - k * 0.12) / 0.5); if (run <= 0) return;
    personAt(x, FEET + 170 - Math.sin(run * Math.PI) * 60, 0.62, PRIMO(i, { age: 'kid', eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], key: 'ca' + i })); });
  heroV(540, FEET + 140 + bounceY(lt, 0.9, 40), 0.85, DV(8, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'high'] }));
  label('A SEMANA INTEIRA!', 540, 380, 56, inK(lt, cue(p, 'semana') - 0.15, 0.25), '#5bc0a8', '#fff', -0.03);
});
scene('uncleTip', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  setHome(); cbBunting(-20, 240, W + 40);
  const ci = cue(p, 'cinquenta'), give = EZ.o3(clamp((lt - ci + 0.5) / 0.6));
  const t = personAt(360, FEET + 130, 0.92, TIO_V(0, { eyes: 'happy', mouth: 'grin', arms: ['down', 'front'], look: 0.6, focus: 'tio0',
    hold: (x, shY) => cbReal(140 + 120 * give, shY + 150 - 40 * give, 0.55, 50, Math.sin(lt * 5) * 0.2) }));
  heroV(730, FEET + 120, 0.85, DV(8, { eyes: give > 0.7 ? 'happy' : 'wide', mouth: give > 0.7 ? 'grin' : 'o', arms: ['front', 'down'], look: -0.6, blush: give }));
  label('R$ 50 DE CADA TIO', 540, 380, 54, inK(lt, ci - 0.1, 0.25), '#e08a3c', '#fff', -0.03);
  void t;
});
scene('uncleSneak', { z1: 1.05, z2: 1.35, ty: 1000 }, (p, lt) => {
  setHome();
  const es = cue(p, 'escondido');
  // mum in the back, turned to the kitchen; the uncle and Davi in front, shh
  personAt(900, FEET + 60, 0.7, MAE_V({ eyes: 'closed', mouth: 'smile', arms: ['front', 'front'], look: 0.8, noShadow: true, key: 'mae' }));
  personAt(330, FEET + 150, 0.9, TIO_V(1, { eyes: 'happy', mouth: 'flat', arms: ['chin', 'down'], look: 0.5, focus: 'g', key: 'us' }));
  const b = heroV(620, FEET + 170, 0.82, DV(8, { eyes: 'happy', mouth: 'flat', arms: ['chin', 'front'], look: -0.4, focus: 'g',
    hold: (x, shY) => { ctx.save(); ctx.scale(1, 0.5 + 0.5 * Math.abs(Math.cos(lt * 4))); cbReal(90, shY + 130, 0.45, 50, 0.3); ctx.restore(); } }));
  cbDefer(() => { const k = inK(lt, es - 0.15, 0.25); if (k > 0) { ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); ctx.rotate(0.04); cbShape(cbP.rr(-280, -64, 560, 128, 40), '#ffffff', { flat: true, shade: 0, lw: 7 }); cbText('SHHH… ESCONDIDO', 0, 20, 50, { color: '#7b5cff' }); ctx.restore(); } });
  void b;
});
scene('sevenDays', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setCard('#ffd8f0');
  const se = cue(p, 'sete');
  for (let i = 0; i < 7; i++) { const k = EZ.back(clamp((lt - 0.1 - i * 0.14) / 0.3)); if (k <= 0) continue; const x = i < 4 ? 160 + i * 253 : 287 + (i - 4) * 253, y = 760 + Math.floor(i / 4) * 320;
    ctx.save(); ctx.translate(x, y); ctx.scale(k * 1.15, k * 1.15); ctx.rotate((i % 2 ? 0.05 : -0.05) + wig(lt + i, 4, 0.03)); cbShape(cbP.rr(-100, -120, 200, 240, 20), '#fffaf0', { bb: [-120, 120], shade: 8 }); cbShape(cbP.rr(-100, -120, 200, 60, [20, 20, 0, 0]), JUL, { flat: true, shade: 0, lw: 5 }); cbText(String(20 + i), 0, -76, 34, { color: '#fff', stroke: 0 }); cbCupcake(0, 70, 0.55, ['#ff9fb5', '#9fe3cf', '#ffd23f', '#b89cff'][i % 4]); ctx.restore(); }
  focusAt(540, 920, 260, 'cal');
  bigTextS(lt > se - 0.1 ? 'DURA SETE!' : 'NÃO DURA UM DIA…', 540 + shake(lt, se, 10, 5), 470, 96, inK(lt, 0.05, 0.25), { color: lt > se - 0.1 ? CB.yellow : '#fff', rot: -0.03 });
});

// ---------------------------------------------------------------- 11: pool + Kibon popsicle instead of homework; a Caloi bought with the uncles' notes
scene('poolKibon', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setPool(lt);
  const pi = cue(p, 'piscina'), ki = cue(p, 'picolé');
  // the homework notebook flies away on "em vez de dever de casa"
  const fly = clamp((lt - 0.4) / 0.7); if (fly < 1) { ctx.save(); ctx.translate(lerp(300, -200, fly), lerp(700, 300, fly)); ctx.rotate(fly * 4); cbShape(cbP.rr(-80, -100, 160, 200, 10), '#e0403a', { bb: [-100, 100], shade: 6 }); cbText('DEVER', 0, 10, 30, { color: '#fff', stroke: 0 }); ctx.restore(); }
  const b = heroV(540, 1330 + Math.sin(lt * 3) * 10, 1.0, DV(11, { top: { type: 'shirt', color: '#ffd23f' }, eyes: 'happy', mouth: lt > ki ? 'grin' : 'smile', arms: ['high', 'front'], noShadow: true,
    hold: (x, shY) => { if (lt > ki - 0.3) cbPopsicle(170, shY + 140, 0.9 * EZ.back(clamp((lt - ki + 0.3) / 0.3)) + 0.01, '#ff5f8f', 0.2, 1); } }));
  ctx.save(); ctx.globalAlpha = 0.65; cbShape(cbP.ell(540, 1420, 300, 60), '#1f8fd0', { flat: true, shade: 0, line: false }); ctx.restore();   // the water over his waist
  cbRing(540, 1420, 240 + 30 * Math.sin(lt * 3), 50, '#ff5f8f', 1);
  cbDefer(() => cbKibonSign(540, 600, 1.0, inK(lt, ki - 0.1, 0.3), 0.06 + wig(lt, 4, 0.04)));
  label(lt > ki - 0.1 ? 'PISCINA + PICOLÉ' : 'PISCINA', 540, 380, 60, inK(lt, pi - 0.1, 0.25), '#38b6e8', '#fff', -0.03);
  void b;
});
scene('caloi', { z1: 1.0, z2: 1.25, ty: 1000 }, (p, lt) => {
  const sun = clamp(lt / 3.4);
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, cbMix('#6fd0ff', '#ff8a5c', sun)); g.addColorStop(1, cbMix('#dff4ff', '#ffd27a', sun)); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  cbSun(820, lerp(420, 820, sun), 90, lt);
  const scroll = mod(lt * 420, 360);
  for (let i = -1; i < 5; i++) { const x = i * 360 - scroll; cbShape(cbP.ell(x, FLOOR - 40, 170, 110), '#58c46a', { bb: [FLOOR - 150, FLOOR], shade: 8 }); cbHouse(x + 180, FLOOR, 0.45, {}); }
  ctx.fillStyle = '#6b6f7a'; ctx.fillRect(-300, FLOOR, W + 600, 260); ctx.fillStyle = '#9bd36a'; ctx.fillRect(-300, FLOOR + 260, W + 600, H);
  for (let i = -1; i < 8; i++) { ctx.fillStyle = '#ffe58a'; ctx.fillRect(i * 200 - mod(lt * 700, 200), FLOOR + 120, 110, 16); }
  const no = cue(p, 'notas'), ca = cue(p, 'Caloi');
  cbBike(540, FEET + 110 + Math.sin(lt * 14) * 3, 0.9, lt, { c: '#e0403a', brand: 'CALOI', speed: 12, rider: (sx, sy) => heroV(sx + 30, sy + 250, 0.85, DV(11, { eyes: 'happy', mouth: 'shout', arms: ['front', 'front'], lean: 0.12, noShadow: true })) });
  for (let i = 0; i < 4; i++) { const u = mod(lt * 2 + i / 4, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbLine([[300 - u * 300, 1100 + i * 40], [380 - u * 300, 1100 + i * 40]], { w: 8, c: '#ffffff' }); ctx.restore(); }
  if (lt > no - 0.1 && lt < ca + 0.4) cbRealRain(lt - no, 8, 'cn', { vals: [50], s: 0.5, y1: 900 });
  label('CALOI NOVINHA!', 540, 380, 60, inK(lt, ca - 0.1, 0.25), '#e0403a', '#fff', -0.03);
  label('COM AS NOTAS DOS TIOS', 540, 480, 38, inK(lt, no - 0.1, 0.25), '#e08a3c', '#fff', 0.03);
});

// ---------------------------------------------------------------- 15: the South freezes; your party is on a beach in the Northeast
scene('southFreeze', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setSnowySouth(lt);
  [[360, 3], [720, 1]].forEach(([x, i], k) => { const g = personAt(x + Math.sin(lt * 40 + k) * 4, FEET + 140, 0.85, GUEST(i, { eyes: 'closed', mouth: 'wavy', arms: ['cheek', 'cheek'], brows: 1.5, key: 'sf' + i, focus: 'g', top: { type: 'sweater', color: ['#3d8fe0', '#e0403a'][k] }, tint: ['#9fd4ff', 0.2] }));
    cbBeanie(g.head[0], g.head[1], g.r, 0, ['#ff5f8f', '#ffd23f'][k]); });
  cbThermo(540, 900, 0.8, 0.1);
  label('O SUL CONGELA', 540, 380, 60, inK(lt, cue(p, 'Sul') - 0.15, 0.25), '#9fd4ff', '#1f3a6a', -0.03);
  bigTextS('-2°C', 540 + shake(lt, cue(p, 'congela'), 10, 6), 520, 96, inK(lt, cue(p, 'congela') - 0.1, 0.25), { color: '#ffffff', rot: 0.03 });
});
scene('beachParty', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setBeach(lt);
  const no = cue(p, 'Nordeste');
  cbBunting(-20, 260, W + 40);
  [[190, 0], [890, 1], [340, 2], [740, 3]].forEach(([x, i], k) => personAt(x, FEET + 160 + bounceY(lt, 0.2 + k * 0.12, 40), 0.68, AMIGO(i, { eyes: 'happy', mouth: k % 2 ? 'shout' : 'grin', arms: (Math.floor(lt * 3) + k) % 2 ? ['high', 'up'] : ['up', 'high'], key: 'bp' + i, top: { type: 'shirt', color: ['#ff5f8f', '#5bc0ff', '#ffd23f', '#9be37a'][k] } })));
  heroV(540, FEET + 140 + bounceY(lt, 0.1, 50), 1.0, DV(15, { top: { type: 'shirt', color: '#ff7a3c' }, eyes: 'happy', mouth: 'shout', arms: ['high', 'wave'], lean: wig(lt, 6, 0.06) }));
  cbConfetti('bpc', 26);
  label('PRAIA DO NORDESTE', 540, 380, 56, inK(lt, no - 0.15, 0.25), '#ffd23f', '#1fa3c9', -0.03);
  bigTextS('30°C ☀', 540, 520, 80, inK(lt, no + 0.1, 0.25), { color: '#fff', rot: 0.03 });
});
scene('cakeSea', { z1: 1.05, z2: 1.3, ty: 1000 }, (p, lt) => {
  setBeach(lt, { sunset: true });
  const co = cue(p, 'corta'), cut = clamp((lt - co - 0.1) / 0.5);
  [[190, 1], [890, 2]].forEach(([x, i], k) => personAt(x, FEET + 160 + bounceY(lt, co + 0.3 + k * 0.1, 30), 0.66, AMIGO(i, { eyes: 'happy', mouth: cut > 0.8 ? 'shout' : 'grin', arms: cut > 0.8 ? ['high', 'high'] : ['front', 'down'], key: 'ck' + i, top: { type: 'shirt', color: ['#5bc0ff', '#ffd23f'][k] } })));
  const b = heroV(540, FEET + 130, 1.0, DV(15, { top: { type: 'shirt', color: '#ff7a3c' }, eyes: 'happy', mouth: cut > 0.8 ? 'shout' : 'grin', arms: ['front', 'front'], blush: 0.6,
    hold: (x, shY) => { cbCake(0, shY + 250, 0.42, { lines: [['15', 110, JUL]], candles: 5, lit: 1 - cut, c1: '#ffe0b8', c2: '#ffffff' });
      ctx.save(); ctx.translate(110, shY + 120 + cut * 70); ctx.rotate(-0.6 + cut * 0.5); cbShape(cbP.rr(-8, -110, 16, 150, 6), '#c9ced6', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-14, 30, 28, 60, 8), '#3a3f48', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }));
  if (cut > 0.8) cbConfetti('cks', 26);
  label('DE FRENTE PRO MAR', 540, 380, 56, inK(lt, cue(p, 'mar') - 0.2, 0.25), '#1fa3c9', '#fff', -0.03);
  void b;
});

// ---------------------------------------------------------------- 18: the first internship salary, an Azul flight for R$ 200, waking up in another city
scene('firstSalary', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOffice(lt);
  const sa = cue(p, 'salário'), k = clamp((lt - sa + 0.1) / 0.4);
  cbShape(cbP.rr(200, FEET - 60, 680, 40, 10), '#a8743f', { bb: [FEET - 60, FEET - 20], shade: 6 });
  cbLaptop(760, FEET - 80, 0.7, { screen: () => { ctx.fillStyle = '#eef4ff'; ctx.fillRect(-150, -95, 300, 190); cbText('ESTÁGIO', 0, -30, 34, { color: '#3d8fe0', stroke: 0 }); } });
  const b = heroV(420, FEET + 120 + bounceY(lt, sa, 40), 0.95, DV(18, { eyes: k > 0.5 ? 'happy' : 'open', mouth: k > 0.5 ? 'grin' : 'smile', arms: k > 0.5 ? ['high', 'front'] : ['front', 'front'], look: 0.3,
    hold: (x, shY) => cbPhone(220, shY + 90, 0.9, { rot: 0.1, bg: '#eaffef', screen: () => { cbText('SALÁRIO', 0, -40, 22, { color: '#2f8a4a', stroke: 0 }); const kk = EZ.back(k); ctx.save(); ctx.scale(kk, kk); cbText('+R$ 1.200', 0, 20, 26, { color: '#2f8a4a', stroke: 0 }); ctx.restore(); } }) }));
  if (k > 0) sparkRing(b.head[0], b.head[1], b.r * 1.7, 5, 16);
  label('1º SALÁRIO DO ESTÁGIO', 540, 380, 48, inK(lt, sa - 0.15, 0.25), '#3fbf6a', '#fff', -0.03);
});
scene('ticketDeal', { z1: 1.05, z2: 1.35, ty: 980 }, (p, lt) => {
  setRadial('#cfe3ff', '#a9c8ff');
  const az = cue(p, 'Azul'), du = cue(p, 'duzentos');
  cbPlane(lerp(-300, 1400, mod(lt / 2.4, 1)), 400 + Math.sin(lt * 2) * 20, 0.9, -0.05, {});
  const b = heroV(540, FEET + 130, 1.0, DV(18, { eyes: lt > du ? 'wide' : 'open', mouth: lt > du ? 'shout' : 'o', arms: ['front', 'down'], look: 0,
    hold: (x, shY) => cbTicketPhone(220, shY + 110, 1.15, clamp((lt - du + 0.1) / 0.4), { rot: 0.12 }) }));
  if (lt > du) cbExcl(b.head[0] + b.r * 1.5, b.top - 40, 0.7, lt, du);
  label('PROMOÇÃO AZUL', 540, 380, 54, inK(lt, az - 0.15, 0.25), '#2a5bd7', '#fff', -0.03);
  cbDefer(() => cbMoneyCounter(540, 530, 0.75, 200, inK(lt, du - 0.1, 0.25), { count: clamp((lt - du) / 0.5), bg: '#2a5bd7', color: '#ffffff' }));
});
scene('planeFly', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a7fe0'); g.addColorStop(1, '#bfe3ff'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 6; i++) { const x = mod(i * 260 - lt * 500, W + 600) - 300; cbClouds(x, 900 + (i % 3) * 260, 380, 160, 'pf' + i); }
  cbPlane(540, 900 + Math.sin(lt * 2) * 14, 1.6, -0.06 + Math.sin(lt * 1.5) * 0.03, {});
  ctx.save(); ctx.beginPath(); ctx.ellipse(540 - 120 * 1.6 + 60, 900 - 6 * 1.6, 22, 22, 0, 0, TAU); ctx.restore();
  focusAt(540, 880, 220, 'plane');
  bigTextS('VOANDO DE AZUL ✈', 540, 470, 82, inK(lt, 0.05, 0.25), { color: '#fff', rot: -0.03 });
});
scene('cityWake', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setCityMorning(lt);
  const am = cue(p, 'amigos');
  cbBunting(-20, 250, W + 40);
  [[200, 0], [880, 1]].forEach(([x, i], k) => personAt(x, FEET + 150 + bounceY(lt, am + k * 0.1, 40), 0.75, AMIGO(i, { eyes: 'happy', mouth: lt > am ? 'shout' : 'grin', arms: lt > am ? ['high', 'high'] : ['wave', 'down'], key: 'cw' + i })));
  const b = heroV(540, FEET + 120 + bounceY(lt, 0.1, 30), 1.0, DV(18, { eyes: lt > 0.3 ? 'happy' : 'closed', mouth: 'grin', arms: ['high', 'up'], lean: wig(lt, 3, 0.04) }));
  cbPartyHat(b.head[0] - 8, b.top + 10, 0.9, -0.1, '#5bc0ff');
  if (lt > am) cbConfetti('cwc', 30);
  label('ANIVERSÁRIO EM OUTRA CIDADE', 540, 380, 42, inK(lt, cue(p, 'outra') - 0.15, 0.25), '#ff9f43', '#fff', -0.03);
});

// ---------------------------------------------------------------- the curious fact: the first million comes earlier; the piggy bank
scene('curiousFact', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setCard('#2f8a4a');
  for (let i = 0; i < 10; i++) { ctx.save(); ctx.globalAlpha = 0.25; cbReal((i * 211) % W, 300 + (i * 173) % 1300, 0.7, [20, 50, 100][i % 3], i); ctx.restore(); }
  const b = heroV(540, FEET + 120, 1.0, DV(18, { eyes: 'wide', mouth: 'o', arms: ['chin', 'down'], lean: wig(lt, 3, 0.04) }));
  cbExcl(b.head[0] + b.r * 1.6, b.top - 40, 0.8, lt, 0.2);
  cbDefer(() => { const k = inK(lt, 0.0, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 540); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-330, -90, 660, 180, 40), '#ffffff', { flat: true, shade: 0, lw: 8 }); cbText('DADO CURIOSO', 0, 26, 76, { color: '#e0403a' }); ctx.restore(); });
});
scene('gossipBR', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setRadial('#ffe58a', '#ffd23f');
  cbFlagBR(540, 760, 1.2);
  [[290, 3, 0.6], [790, 0, -0.6]].forEach(([x, i, lk], k) => personAt(x, FEET + 140, 0.9, GUEST(i, { eyes: k ? 'wide' : 'happy', mouth: k ? 'o' : 'grin', arms: k ? ['down', 'cheek'] : ['chin', 'down'], look: lk, key: 'gb' + i, focus: 'g' })));
  label('NO BRASIL, DIZEM QUE…', 540, 380, 50, inK(lt, 0.05, 0.25), '#ffffff', '#2f8a4a', -0.03);
});
scene('million', { z1: 1.05, z2: 1.35, ty: 1000 }, (p, lt) => {
  const g = ctx.createRadialGradient(540, 900, 50, 540, 900, 1300); g.addColorStop(0, '#3fbf6a'); g.addColorStop(1, '#14552c'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.5; cbRays(540, 900, 1200, 2000, lt * 0.2, 0.25); ctx.restore();
  const mi = cue(p, 'milhão');
  cbMoneyStack(220, FEET + 220, 0.9, 7, clamp((lt - 0.2) / 0.8)); cbMoneyStack(860, FEET + 220, 0.9, 8, clamp((lt - 0.3) / 0.8));
  const b = heroV(540, FEET + 130 + bounceY(lt, mi, 50), 1.0, DV(25, { top: { type: 'shirt', color: '#2f3e55' }, eyes: lt > mi ? 'happy' : 'wide', mouth: lt > mi ? 'shout' : 'o', arms: lt > mi ? ['high', 'high'] : ['cheek', 'cheek'], glasses: true }));
  if (lt > mi - 0.1) { cbRealRain(lt - mi, 22, 'mil', { vals: [100, 50, 100], s: 0.6 }); flashOver(lt, mi, 0.25, 0.6, '255,240,150'); }
  cbDefer(() => cbMoneyCounter(540, 560, 1, 1000000, inK(lt, mi - 0.15, 0.25), { count: clamp((lt - mi + 0.1) / 0.8), size: 104 }));
  label('O 1º MILHÃO', 540, 380, 60, inK(lt, cue(p, 'primeiro') - 0.1, 0.25), '#ffd23f', '#14552c', -0.03);
  void b;
});
scene('piggy', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setHome();
  const gu = cue(p, 'guardar'), fill = clamp((lt - 0.2) / 3.2);
  cbPiggy(730, FEET - 40, 1.15 + 0.2 * fill, lt, fill);
  for (let i = 0; i < 3; i++) { const u = mod(lt * 1.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = u < 0.85 ? 1 : (1 - u) / 0.15; ctx.translate(730, FEET - 300 - (1 - u) * 260); ctx.scale(1, 0.4 + 0.6 * (1 - u)); cbReal(0, 0, 0.5, [20, 50, 100][i], 0); ctx.restore(); }
  const b = heroV(320, FEET + 140, 1.0, DV(8, { eyes: 'happy', mouth: 'grin', arms: ['down', 'high'], look: 0.6 }));
  focusAt(540, FEET - 140, 180, 'piggy');
  label('GUARDA CADA NOTA', 540, 380, 56, inK(lt, gu - 0.15, 0.25), '#ff9fb5', '#fff', -0.03);
  void b;
});

// ---------------------------------------------------------------- 25: holidays on your birthday, the boss can't say no, R$ 1.500 in the account
scene('vacRequest', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOffice(lt);
  const fe = cue(p, 'férias'), k = EZ.back(clamp((lt - fe + 0.2) / 0.4));
  cbShape(cbP.rr(140, FEET - 60, 800, 40, 10), '#a8743f', { bb: [FEET - 60, FEET - 20], shade: 6 });
  const b = heroV(540, FEET + 120, 1.0, DV(25, { eyes: 'happy', mouth: 'grin', arms: ['high', 'down'], lean: wig(lt, 3, 0.04),
    hold: (x, shY) => { if (k > 0) { ctx.save(); ctx.translate(250, shY + 20); ctx.rotate(0.08); ctx.scale(k, k); cbShape(cbP.rr(-120, -150, 240, 300, 12), '#ffffff', { bb: [-150, 150], shade: 6 }); cbText('PEDIDO DE', 0, -90, 26, { color: '#5a5f6a', stroke: 0 }); cbText('FÉRIAS', 0, -50, 40, { color: '#3d8fe0', stroke: 0 }); cbText('20/07', 0, 40, 64, { color: JUL, stroke: 0 }); ctx.restore(); } } }));
  label('TODO ANO', 540, 380, 60, inK(lt, 0.05, 0.25), '#3d8fe0', '#fff', -0.03);
  void b;
});
scene('bossOk', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  setOffice(lt);
  const nao = cue(p, 'não'), stamp = clamp((lt - 0.5) / 0.25);
  personAt(360, FEET + 130, 0.92, GERENTE({ eyes: 'happy', mouth: 'grin', arms: stamp > 0 ? ['high', 'down'] : ['down', 'front'], look: 0.6, focus: 'ger', top: { type: 'shirt', color: '#5f7dd8' } }));
  heroV(730, FEET + 120 + bounceY(lt, 0.6, 40), 0.85, DV(25, { eyes: stamp > 0 ? 'happy' : 'open', mouth: stamp > 0 ? 'grin' : 'smile', arms: stamp > 0 ? ['high', 'high'] : ['front', 'down'], look: -0.6 }));
  if (stamp > 0) cbDefer(() => { ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.2); const s = 2 - EZ.o3(stamp); ctx.scale(s, s); ctx.globalAlpha = clamp(stamp * 2); ctx.lineWidth = 12; ctx.strokeStyle = '#3fbf6a'; ctx.beginPath(); ctx.roundRect(-210, -70, 420, 140, 20); ctx.stroke(); cbText('APROVADO', 0, 30, 80, { color: '#3fbf6a', stroke: 0 }); ctx.restore(); });
  label('NEM O CHEFE DIZ NÃO', 540, 400, 50, inK(lt, nao - 0.4, 0.25), '#ffffff', CB.line, -0.03);
});
scene('bankNotif', { z1: 1.05, z2: 1.35, ty: 1000 }, (p, lt) => {
  setRadial('#e7d6ff', '#c9b0ff');
  const mi = cue(p, 'mil');
  const b = heroV(540, FEET + 130 + bounceY(lt, mi, 60), 1.0, DV(25, { eyes: lt > mi ? 'happy' : 'wide', mouth: lt > mi ? 'shout' : 'o', arms: ['front', lt > mi ? 'high' : 'down'], look: 0,
    hold: (x, shY) => cbPhone(-230, shY + 120, 0.95, { rot: -0.15, bg: '#f3ecff', screen: () => { ctx.fillStyle = '#8a2be2'; ctx.fillRect(-60, -120, 120, 50); cbText('BANCO', 0, -86, 22, { color: '#fff', stroke: 0 }); cbText('+R$ 1.500', 0, 10, 24, { color: '#2f8a4a', stroke: 0 }); } }) }));
  cbDefer(() => cbBankNotif(540, 540, 1, clamp((lt - cue(p, 'terço') + 0.15) / 0.35), '+R$ ' + Math.round(1500 * EZ.o3(clamp((lt - cue(p, 'terço') + 0.1) / 1.2))).toLocaleString('pt-BR'), 'TERÇO DE FÉRIAS'));
  if (lt > mi) { cbRealRain(lt - mi, 14, 'bn', { vals: [100, 50], s: 0.55 }); sparkRing(b.head[0], b.head[1], b.r * 1.7, 6, 18); }
});
// everyone counts the days to the holidays… you were born in them
scene('countdown', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOffice(lt);
  const n = Math.max(1, 30 - Math.floor(lt * 9));
  cbCountdown(540, 760, 0.9, n, { rot: 0.04 + wig(lt, 3, 0.02) });
  [[200, 1], [880, 3]].forEach(([x, i], k) => personAt(x, FEET + 40, 0.66, GUEST(i, { eyes: 'open', mouth: 'wavy', arms: ['chin', 'down'], look: k ? -0.5 : 0.5, key: 'cd' + i, tint: ['#99aaaa', 0.08] })));
  focusAt(540, 760, 220, 'cal');
  label('TODO MUNDO CONTA OS DIAS…', 540, 380, 46, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});
scene('bornInThem', { z1: 1.0, z2: 1.2, ty: 900 }, (p, lt) => {
  setBeach(lt);
  cbHammock(540, 900, 0.95, lt, (x, y) => heroV(x, y + 60, 0.8, DV(25, { top: { type: 'shirt', color: '#ff7a3c' }, eyes: 'happy', mouth: 'grin', arms: ['up', 'up'], noShadow: true, glasses: false })));
  focusAt(540, 780, 110, 'dv');
  sparkRing(540, 760, 200, 6, 16);
  bigTextS('VOCÊ NASCEU NELAS', 540, 470, 86, inK(lt, cue(p, 'nasceu') - 0.1, 0.25), { color: '#fff', rot: -0.03 });
});
scene('question', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setBeach(lt, { sunset: true });
  ctx.save(); ctx.fillStyle = 'rgba(20,10,40,0.35)'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
  const hi = lt < 1.6 ? Math.floor(lt * 9) % 12 : 6;
  cbMonthGrid(540, 980, 0.8, hi, clamp(lt / 0.5));
  focusAt(540, 980, 220, 'grid');
  cbDefer(() => { bigText('E VOCÊ, NASCEU', 540, 420, 90, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('EM QUAL MÊS?', 540, 540, 100, inK(lt, 0.5, 0.25), { color: CB.yellow, rot: 0.02 });
    const k = inK(lt, 1.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 1300 + Math.sin(lt * 6) * 8); ctx.scale(k, k); cbShape(cbP.rr(-250, -50, 500, 100, 50), '#fe2c55', { flat: true, shade: 0, lw: 6 }); cbText('COMENTA', -30, 20, 54, { color: '#fff' }); cbShape(cbP.poly([[150, -6], [200, -6], [175, 30]]), '#fff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } });
});
