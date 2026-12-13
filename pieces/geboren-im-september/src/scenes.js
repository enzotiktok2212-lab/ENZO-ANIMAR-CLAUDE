// =====================================================================
//  SCENES — "Ser de Áries não é tão ruim assim". One function per action. p = shot params: p.base = the action's
//  start (a word), p.end, p.setup (1..n). lt = TT - p.base. Everything is drawn in world coords (1080x1920);
//  cards and bubbles go through cbDefer and stay sharp in screen space. Every face acts on the words that cause it.
//  Heads drawn with focus:'…' (or focusAt) are the shot's subject: the camera (src/timeline.js) centres them.
//  World of this piece: the heroine Duda (purple, the amethyst of February), a carnival maternity, the Kibon
//  cooler, the pool, the maths test, the flight deal, the Roman calendar, the 29th, the summer sale, the beach.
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
const AMIGO_V = (i, o = {}) => FRIEND(i, o);


const cryA = (t) => (t < 2.5 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 5.5)) : 0);
const SKIN_MAE = CB.skin.light;
// the baby of this episode: purple party hat
const babyF = (x, y, s, o = {}) => { cbBaby(x, y, s, { blanket: '#d9c2ff', skin: CB.skin.brown, eyes: o.eyes || 'happy', mouth: o.mouth || 'grin' }); cbPartyHat(x + 6 * s, y - 80 * s, 0.5 * s, 0.15, FEV); };

// ---------------------------------------------------------------- 1 the hook: mom rocks a crying newborn; a purple FEV neon + the title
function hookTitle(lt, na) {
  cbDefer(() => {
    const k0 = inK(lt, 0.0, 0.25);
    bigText('NASCER EM', 540, 370, 76, k0, { color: '#fff', rot: -0.03 });
    if (k0 > 0) for (const sx of [-1, 1]) { ctx.save(); ctx.translate(540 + sx * 400, 470); ctx.scale(k0 * 0.75, k0 * 0.75); ctx.rotate(sx * 0.12 + Math.sin(TT * 4) * 0.05); cbFevBadge(0, 0, 1, { day: '★' }); ctx.restore(); }
    bigText('FEVEREIRO', 540, 470, 112, inK(lt, 0.15, 0.25), { color: '#d9c2ff', rot: 0.02 });
    bigText('NÃO É TÃO RUIM', 540 + shake(lt, na, 8), 580, 80, inK(lt, na - 0.05, 0.25), { color: CB.yellow, rot: -0.02 });
  });
}
scene('hook', { z1: 1.12, ty: 980 }, (p, lt) => {
  const ck = cryA(lt), cry = ck > 0.35, rock = Math.sin(lt * 5.2);
  setMaternity25(lt, { bunting: false });
  L25(0.6, () => { ctx.save(); ctx.translate(790, 720); const fl = 0.85 + 0.15 * Math.sin(lt * 23) * Math.sin(lt * 7);
    cbGlow(0, 0, 260, '#b98cff', 0.55 * fl); cbShape(cbP.rr(-100, -100, 200, 200, 32), '#2a1640', { flat: true, shade: 0, lw: 6 });
    ctx.save(); ctx.shadowColor = '#b98cff'; ctx.shadowBlur = 30 * fl; cbText('FEV', 0, 28, 80, { color: '#efe2ff', stroke: 0 }); ctx.restore(); ctx.restore(); });
  carnival25(lt, { seed: 'hk', n: 30, serp: 3, y: 120 });
  const mx = 470 + rock * 14;
  const b = personAt(mx, FEET + 40, 1.0, MAE_A({ eyes: cry ? 'wide' : 'happy', mouth: cry ? 'wavy' : 'smile', arms: ['front', 'front'], lean: rock * 0.07, look: 0.45, focus: 'hook',
    hold: (x, shY) => { ctx.save(); ctx.translate(100, shY + 130); ctx.rotate(-0.5 + rock * 0.12);
      cbBaby(0, 0, 1.2, { blanket: '#d9c2ff', skin: CB.skin.brown, eyes: 'closed', mouth: cry ? 'shout' : 'smile' }); cbPartyHat(8, -96, 0.6, 0.2 + Math.sin(lt * 30) * 0.05 * ck, FEV);
      for (const [hx, hy] of [[-58, 70], [62, -10 + Math.abs(Math.sin(lt * 10)) * -12]]) cbShape(cbP.ell(hx, hy, 24, 21), SKIN_MAE, { bb: [hy - 21, hy + 21], shade: 4 });
      ctx.restore(); } }));
  if (cry) { const bh = [mx + 75, b.head[1] + 150]; for (const sx of [0.6, 1.3]) for (let i = 0; i < 3; i++) { const u = mod(lt * 2.2 + i / 3 + sx, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(bh[0] + 110 + sx * u * 110, bh[1] + 30 - Math.sin(u * Math.PI) * 90 * sx + u * 50, 10, 15, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); } }
  cbDefer(() => { for (const [t0, x, y, r] of [[0.2, 250, 760, -0.12], [1.0, 840, 1150, 0.12], [1.8, 250, 1180, -0.1]]) { const u = (lt - t0) / 0.6; if (u < 0 || u > 1) continue; const k = u < 0.3 ? EZ.back(u / 0.3) : u > 0.8 ? 1 - (u - 0.8) / 0.2 : 1; bigText('UÉÉÉ!', x, y, 96, k, { color: '#ffb4b0', rot: r }); } });
  hookTitle(lt, cue(p, 'não'));
});
// 2 the promise: a shaking mystery box "no final"
scene('promise', { z1: 1.0, z2: 1.15, ty: 960 }, (p, lt) => {
  setCard('#efe2ff');
  const fi = cue(p, 'final'), va = cue(p, 'vantagem'), ni = cue(p, 'ninguém');
  cbMystery(540, 1080, 1.25, 0, lt);
  focusAt(540, 920, 200, 'box');
  for (let i = 0; i < 5; i++) { const u = mod(lt * 0.7 + i / 5, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); cbText('?', 300 + i * 120, 900 - u * 260, 60 + (i % 2) * 20, { color: FEV, stroke: 8 }); ctx.restore(); }
  label('NO FINAL…', 540, 400, 60, inK(lt, fi - 0.1, 0.25), FEV, '#fff', -0.03);
  bigTextS('UMA VANTAGEM', 540, 520, 84, inK(lt, va - 0.1, 0.25), { color: CB.yellow, rot: 0.02 });
  label('QUE QUASE NINGUÉM PERCEBE', 540, 640, 40, inK(lt, ni - 0.2, 0.25), '#ffffff', CB.line, -0.02);
});
// 3 born in the middle of carnival
scene('bornCarnaval', { z1: 1.0, z2: 1.2, closeKey: 'maeA' }, (p, lt) => {
  setMaternity25(lt, { bunting: false });
  carnival25(lt, { seed: 'bc', n: 50 });
  const ca = cue(p, 'Carnaval');
  const b = personAt(540, FEET + 40, 1.0, MAE_A({ eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], lean: wig(lt, 2, 0.03), focus: 'maeA',
    hold: (x, shY) => babyF(0, shY + 150, 1.1) }));
  cbCarnMask(b.head[0] - 10, b.head[1] - b.r * 1.0, 0.55, '#ff5f8f', -0.1);
  bigTextS('EM PLENO CARNAVAL!', 540, 400, 84, inK(lt, ca - 0.1, 0.25), { color: CB.yellow, rot: -0.03 });
});
// 4 confetti in the hospital corridor; the doctor hands you to your mom
scene('confettiHall', { z1: 1.0, z2: 1.2, ty: 980 }, (p, lt) => {
  setMaternity25(lt, { bunting: false });
  carnival25(lt, { seed: 'ch', n: 60, serp: 6 });
  const en = cue(p, 'entrega'), so = cue(p, 'sorrindo');
  const u = EZ.io(clamp((lt - en + 0.1) / 0.7));
  const mom = personAt(760, FEET + 120, 0.9, MAE_A({ eyes: 'happy', mouth: lt > so - 0.1 ? 'grin' : 'smile', arms: ['front', 'front'], look: -0.6, focus: 'hall', key: 'm2' }));
  const doc = personAt(320, FEET + 120, 0.9, MEDICO({ eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], look: 0.6, focus: 'hall' }));
  babyF(lerp(330, 740, u), lerp(doc.chest + 60, mom.chest + 60, u) - Math.sin(u * Math.PI) * 60, 0.95);
  label('CONFETE NO HOSPITAL', 540, 400, 50, inK(lt, 0.1, 0.25), '#ffffff', CB.line, -0.03);
});
// 5 the best carnival gift she ever got
scene('bestGift', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setMaternity25(lt);
  carnival25(lt, { seed: 'bg', n: 24, serp: 0 });
  const pr = cue(p, 'presente');
  personAt(540, FEET + 40, 1.0, MAE_A({ eyes: 'happy', mouth: 'grin', arms: ['hug', 'hug'], blush: 1, focus: 'maeA', key: 'm3',
    hold: (x, shY) => { babyF(0, shY + 150, 1.1); cbGiftBow(0, shY + 260, 0.9 * EZ.back(clamp((lt - pr + 0.1) / 0.3)), '#ff5f8f'); } }));
  cbHearts(540, 700, lt, 6);
  label('O MELHOR PRESENTE', 540, 400, 56, inK(lt, pr - 0.1, 0.25), '#ff5f8f', '#fff', -0.03);
  label('DE CARNAVAL', 540, 500, 46, inK(lt, cue(p, 'Carnaval') - 0.1, 0.25), CB.yellow, CB.line, 0.03);
});

// ---------------------------------------------------------------- age cards (20: the promised box opens)
scene('ageCard', { z1: 1.0, ty: 1040 }, (p, lt) => {
  ({ 6: () => setClass25(lt), 11: () => setPool25(lt), 18: () => setHome(), 20: () => setStore25(lt) }[p.age] || setHome)();
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.3);
    ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-0.04 + wig(lt, 5, 0.02));
    ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12;
    const w = Math.max(560, cbTextW(p.title, 150) + 120);
    ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-w / 2, -130, w, 260, 36); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
    cbText(p.title, 0, 56, 150, { color: p.c1 || FEV });
    ctx.restore();
  });
  const y = FEET + 140 + 420 * (1 - EZ.back(clamp((lt - 0.05) / 0.35)));
  if (p.age === 20) {
    const pm = cue(p, 'prometi'), op = clamp((lt - pm + 0.2) / 0.5);
    heroF(390, y + bounceY(lt, 0.4, 40), 0.9, FV(20, { eyes: op > 0 ? 'happy' : 'wide', mouth: op > 0 ? 'shout' : 'o', arms: ['front', op > 0 ? 'high' : 'down'] }));
    cbMystery(720, FEET + 100, 0.65, EZ.o3(op), lt);
    if (op > 0.5) cbConfetti('open20', 30);
  } else heroF(540, y + bounceY(lt, 0.4, 40), 1.05, FV(p.age, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], lean: wig(lt, 7, 0.06) }));
});

// ---------------------------------------------------------------- 6: 40 Kibon popsicles in the first week → everybody knows your name
scene('kibonClass', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setClass25(lt);
  const qu = cue(p, 'quarenta'), ki = cue(p, 'Kibon');
  const op = EZ.o3(clamp((lt - qu + 0.1) / 0.4));
  personAt(300, FEET + 120, 0.85, MAE_A({ eyes: 'happy', mouth: 'grin', arms: ['front', 'down'], look: 0.6, focus: 'kb', key: 'm4' }));
  cbCooler(560, FEET + 90, 0.9, op);
  heroF(800, FEET + 150, 0.72, FV(6, { eyes: 'happy', mouth: 'grin', arms: ['high', 'down'], look: -0.5, focus: 'kb', hold: (x, shY) => cbPartyHat(0, shY - 210, 0.5, 0.1, FEV) }));
  cbDefer(() => cbKibonSign(540, 560, 0.42, inK(lt, ki - 0.1, 0.25), -0.05));
  label('40 PICOLÉS!', 540, 400, 60, inK(lt, qu - 0.1, 0.25), CB.yellow, CB.line, -0.03);
});
scene('everyoneKnows', { punch: 'nome', z1: 1.0, z2: 1.2 }, (p, lt) => {
  setClass25(lt);
  const se = cue(p, 'segundo'), no = cue(p, 'nome');
  heroF(540, FEET + 140, 0.95, FV(6, { eyes: 'happy', mouth: 'grin', blush: 1, arms: ['wave', 'down'], hold: (x, shY) => cbPopsicle(110, shY + 160, 0.5, '#ff9f43', 0.2, 1) }));
  [[250, 0], [830, 2]].forEach(([x, i], k) => personAt(x, FEET + 170, 0.66, FRIEND(i, { eyes: 'happy', mouth: 'shout', arms: [k ? 'down' : 'high', k ? 'high' : 'down'], look: k ? -0.7 : 0.7, key: 'ek' + i, hold: (hx, shY) => cbPopsicle(k ? -90 : 90, shY + 160, 0.42, ['#ff5f8f', '#9be37a'][k], 0, 1) })));
  label('2º DIA DE AULA', 540, 400, 50, inK(lt, se - 0.1, 0.25), '#ffffff', CB.line, -0.03);
  cbDefer(() => { for (const [t0, x, y, r] of [[no - 0.6, 270, 640, -0.1], [no - 0.3, 810, 620, 0.1], [no, 540, 520, -0.03]]) bigText('DUDA!', x, y, 70, inK(lt, t0, 0.2), { color: FEV, rot: r }); });
});

// ---------------------------------------------------------------- 11: the carnival holiday at the pool vs the August friend's maths test
scene('poolDay', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setPool25(lt);
  const de = cue(p, 'dever'), pi = cue(p, 'piscina');
  const bob = Math.sin(lt * 3) * 8;
  const h = heroF(480, FEET + 200 + bob, 0.95, FV(11, { eyes: 'happy', mouth: 'grin', arms: ['high', 'wave'], top: { type: 'tee', color: FEV } }));
  const f = personAt(800, FEET + 200 - bob, 0.75, FRIEND(0, { eyes: 'happy', mouth: 'shout', arms: ['high', 'down'], look: -0.6, key: 'pd0' }));
  const wl = Math.max(h.chest, f.chest) + 50;
  poolFront25(lt, wl);
  cbSwimRing(480, wl + 10 + bob, 0.95, '#ff5f8f');
  cbDefer(() => cbNoSign(540, 580, 100, inK(lt, de - 0.1, 0.25), () => cbNotebook(0, 0, 0.5, -0.1)));
  label('SEM DEVER DE CASA', 540, 400, 50, inK(lt, de - 0.1, 0.25), '#ffffff', CB.line, -0.03);
  if (lt > pi - 0.1) for (let i = 0; i < 5; i++) { const u = mod(lt * 1.4 + i / 5, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(380 + i * 80, wl - 30 - u * 80, 10, 14), '#bfeaff', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
});
scene('augustQuiz', { z1: 1.0, z2: 1.2 }, (p, lt) => {
  setClass25(lt);
  const ag = cue(p, 'agosto'), pr = cue(p, 'prova');
  const b = personAt(540, FEET + 130, 0.95, FRIEND(1, { eyes: lt > pr ? 'teary' : 'wide', mouth: 'wavy', arms: ['front', 'front'], focus: 'aq', key: 'aq1',
    hold: (x, shY) => cbQuiz(0, shY + 120, 0.55, 1, -0.06) }));
  cbSweat(b.head, b.r, lt);
  cbDefer(() => cbCal(820, 640, 0.36, 'AGOSTO', '14', { head: '#ff9f43', rot: 0.08 }));
  label('O AMIGO DE AGOSTO', 540, 400, 50, inK(lt, ag - 0.15, 0.25), '#ff9f43', '#fff', -0.03);
  label('PROVA NO ANIVERSÁRIO', 540, 500, 40, inK(lt, pr - 0.1, 0.25), '#ffffff', CB.line, 0.03);
});

// ---------------------------------------------------------------- 18: Salvador costs 900 → the week after → everybody flies Azul for 420
scene('tripPlan', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  setHome();
  const vi = cue(p, 'viajar');
  cbDefer(() => cbPoster(540, 560, 0.75 * EZ.back(clamp((lt - 0.1) / 0.3)), 'SALVADOR', -0.04));
  heroF(540, FEET + 140, 0.92, FV(18, { eyes: 'happy', mouth: 'grin', arms: ['high', 'up'] }));
  [[250, 0], [830, 2]].forEach(([x, i], k) => personAt(x, FEET + 160, 0.78, FRIEND(i, { age: 'teen', eyes: 'happy', mouth: 'shout', arms: ['high', 'down'], look: k ? -0.7 : 0.7, key: 'tp' + i })));
  label('BORA VIAJAR!', 540, 400, 56, inK(lt, vi - 0.1, 0.25), CB.yellow, CB.line, -0.03);
});
scene('price900', { punch: 'novecentos', z1: 1.0, z2: 1.25, ty: 1000 }, (p, lt) => {
  setHome();
  const no = cue(p, 'novecentos');
  const sh = lt > no - 0.05;
  heroF(540, FEET + 140 + (sh ? Math.sin(lt * 50) * 3 : 0), 0.95, FV(18, { eyes: sh ? 'wide' : 'open', mouth: sh ? 'o' : 'flat', arms: ['front', 'cheek'],
    hold: (x, shY) => cbFlightPhone(0, shY + 170, 1.0, 'SP → SSA', 'R$ 900', { date: 'CARNAVAL', hot: true, rot: -0.1 }) }));
  [[230, 0], [850, 2]].forEach(([x, i], k) => personAt(x, FEET + 170, 0.72, FRIEND(i, { age: 'teen', eyes: sh ? 'wide' : 'open', mouth: sh ? 'o' : 'smile', arms: ['cheek', 'down'], look: k ? -0.7 : 0.7, key: 'pn' + i })));
  bigTextS('R$ 900', 540 + shake(lt, no, 10, 6), 430, 130, inK(lt, no - 0.05, 0.25), { color: '#e0403a', rot: -0.04 });
  label('SÓ A PASSAGEM', 540, 560, 42, inK(lt, no + 0.4, 0.25), '#ffffff', CB.line, 0.03);
});
scene('nextWeek', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setHome();
  const se = cue(p, 'semana');
  const flip = clamp((lt - se + 0.2) / 0.5);
  cbDefer(() => cbCal(760, 620, 0.55, flip > 0.5 ? 'SEMANA SEGUINTE' : 'CARNAVAL', flip > 0.5 ? '+7' : '★', { head: flip > 0.5 ? '#2f8a4a' : '#e0403a', rot: 0.05 }));
  heroF(430, FEET + 140, 0.95, FV(18, { eyes: 'happy', mouth: 'grin', arms: ['point', 'down'], look: 0.5, focus: 'nw' }));
  label('E SE A GENTE FOR DEPOIS?', 540, 400, 46, inK(lt, 0.15, 0.25), '#ffffff', CB.line, -0.03);
});
scene('azulFlight', { z1: 1.0, z2: 1.15, ty: 960 }, (p, lt) => {
  setSky25(lt);
  const az = cue(p, 'Azul'), qu = cue(p, 'quatrocentos');
  const px = 540 + Math.sin(lt * 1.2) * 20, py = 880 + Math.sin(lt * 2) * 14;
  cbPlane(px, py, 1.35, -0.06, { brand: 'AZUL' });
  focusAt(540, 900, 220, 'plane');
  cbDefer(() => cbPriceTag2(560, 1190, 0.6, 'IDA E VOLTA', 'R$ 900', 'R$ 420', clamp((lt - qu + 0.6) / 0.9), -0.04));
  label('TODO MUNDO VOA', 540, 400, 54, inK(lt, 0.1, 0.25), '#ffffff', CB.line, -0.03);
  label('PELA AZUL', 540, 500, 50, inK(lt, az - 0.1, 0.25), '#1e48b8', '#fff', 0.03);
});

// ---------------------------------------------------------------- the fact: the Roman calendar, the leftover days, the 29th
scene('whyShort', { z1: 1.0, z2: 1.15, ty: 920 }, (p, lt) => {
  setCard('#efe2ff');
  const cu = cue(p, 'curto');
  cbCal(330, 900, 0.85, 'JANEIRO', '31', { head: '#5bc0ff', rot: -0.05 });
  cbCal(760, 960, 0.85 * (lt > cu - 0.1 ? 0.8 + 0.2 * Math.abs(Math.cos((lt - cu) * 8)) * Math.exp(-(lt - cu) * 3) : 1), 'FEVEREIRO', '28', { head: FEV, rot: 0.06 });
  focusAt(540, 920, 220, 'cal');
  bigTextS('POR QUE É O MAIS CURTO?', 540, 420, 64, inK(lt, 0.1, 0.25), { color: '#fff', rot: -0.03 });
});
scene('romanCal', { z1: 1.0, z2: 1.15, ty: 920 }, (p, lt) => {
  setCard('#f6ead0');
  const ro = cue(p, 'romano'), in_ = cue(p, 'inverno');
  cbRomanCal(540, 860, 1.0, clamp((lt - 0.05) / 0.8), clamp((lt - in_ + 0.1) / 0.4));
  focusAt(540, 920, 220, 'rc');
  if (lt > in_) cbSnow(lt, 30, 'rc');
  label('CALENDÁRIO ROMANO', 540, 420, 52, inK(lt, ro - 0.3, 0.25), '#7a4a24', '#fff', -0.03);
});
scene('leftovers', { z1: 1.0, z2: 1.15, ty: 920 }, (p, lt) => {
  setCard('#efe2ff');
  const so = cue(p, 'sobraram');
  const n = Math.round(28 * clamp((lt - 0.3) / (so - 0.1)));
  cbCal(540, 920, 1.0, 'FEVEREIRO', String(Math.max(1, n)), { head: FEV });
  focusAt(540, 920, 220, 'lf');
  for (let i = 0; i < 6; i++) { const u = mod(lt * 1.3 + i / 6, 1); if (lt > so + 0.3) break; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); ctx.translate(lerp(i % 2 ? 1000 : 80, 540, u), lerp(600 + i * 60, 900, u)); ctx.rotate(u * 3); cbShape(cbP.rr(-36, -30, 72, 60, 8), '#fffaf0', { flat: true, shade: 0, lw: 4 }); cbText(String(20 + i), 0, 14, 30, { color: CB.line, stroke: 0 }); ctx.restore(); }
  label('OS DIAS QUE SOBRARAM', 540, 420, 50, inK(lt, so - 0.2, 0.25), CB.yellow, CB.line, -0.03);
});
scene('leap29', { z1: 1.0, z2: 1.2, ty: 920 }, (p, lt) => {
  setDark('#1d1640', '#2f2360');
  const nn = cue(p, '29'), mi = cue(p, 'mil');
  const k = EZ.back(clamp((lt - nn + 0.1) / 0.35));
  cbGlow(540, 900, 380, '#b98cff', 0.6 * k);
  if (k > 0) cbCal(540, 900, 0.95 * k, 'FEVEREIRO', '29', { head: FEV });
  focusAt(540, 900, 220, 'l29');
  if (k > 0.8) sparkRing(540, 900, 280, 8, 20);
  label('1 EM 1.461', 540, 420, 70, inK(lt, mi - 0.1, 0.25), '#d9c2ff', CB.line, -0.03);
});

// ---------------------------------------------------------------- 20: the summer sale, the money that doubles, the sneaker, two presents
scene('saleSign', { z1: 1.0, z2: 1.0, ty: 1040 }, (p, lt) => {
  setStore25(lt);
  const li = cue(p, 'liquidação'), ve = cue(p, 'verão');
  cbDefer(() => cbSaleBanner(540, 470, 0.72, inK(lt, li - 0.1, 0.3), lt));
  heroF(540, FEET + 170, 0.88, FV(20, { eyes: 'happy', mouth: 'shout', arms: ['high', 'high'] }));
  label('DE VERÃO', 540, 345, 40, inK(lt, ve - 0.1, 0.25), CB.yellow, CB.line, 0.04);
});
scene('moneyDouble', { punch: 'dobro', z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setRadial('#efe2ff', '#e0d0ff');
  const di = cue(p, 'dinheiro'), do_ = cue(p, 'dobro');
  const dbl = lt > do_ - 0.05;
  heroF(540, FEET + 140, 0.95, FV(20, { eyes: 'happy', mouth: 'grin', arms: ['front', 'high'],
    hold: (x, shY) => cbRealFan(-120, shY + 140, 0.8, dbl ? 6 : 3, 50, clamp((lt - di + 0.2) / 0.4), -0.1) }));
  label('DINHEIRO DE ANIVERSÁRIO', 540, 400, 44, inK(lt, di - 0.1, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('RENDE O DOBRO!', 540 + shake(lt, do_, 8), 520, 96, inK(lt, do_ - 0.05, 0.25), { color: '#3fbf6a', rot: 0.03 });
});
scene('sneaker', { z1: 1.0, z2: 1.15, ty: 960 }, (p, lt) => {
  setStore25(lt);
  const qu = cue(p, 'quinhentos'), du = cue(p, 'duzentos');
  cbShape(cbP.rr(260, 1010, 560, 40, 12), '#e8d2b4', { bb: [1010, 1050], shade: 6 });
  cbSneaker(540, 1010, 1.6, '#ffffff', FEV, Math.sin(lt * 2) * 0.03);
  focusAt(540, 930, 220, 'snk');
  cbDefer(() => cbPriceTag2(560, 560, 0.75, 'TÊNIS', 'R$ 500', 'R$ 250', clamp((lt - qu) / ((du - qu) * 1.6 + 0.3)), 0.04));
});
scene('twoGifts', { punch: 'dois', z1: 1.0, z2: 1.0, ty: 1000 }, (p, lt) => {
  setStore25(lt);
  const de = cue(p, 'dezembro'), ch = cue(p, 'cheio'), do_ = cue(p, 'dois');
  personAt(330, FEET + 150, 0.8, FRIEND(3, { age: 'adult', eyes: lt > ch - 0.1 ? 'teary' : 'open', mouth: 'wavy', arms: ['front', 'down'], look: 0.5, focus: 'tg', key: 'tg3',
    hold: (x, shY) => cbShopBag(-70, shY + 240, 0.55, '#5a6478', '') }));
  heroF(740, FEET + 140, 0.86, FV(20, { eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], look: -0.4, focus: 'tg',
    hold: (x, shY) => { const k = EZ.back(clamp((lt - do_ + 0.1) / 0.3)); cbShopBag(-95, shY + 240, 0.55 * k, FEV, ''); cbShopBag(95, shY + 240, 0.55 * k, '#ff5f8f', ''); } }));
  label('AMIGO DE DEZEMBRO', 330, 640, 38, inK(lt, de - 0.15, 0.25), '#5bc0ff', '#fff', -0.04);
  label('PREÇO CHEIO', 330, 720, 36, inK(lt, ch - 0.1, 0.25), '#ffffff', CB.line, 0.03);
  bigTextS('2 PELO PREÇO DE 1', 540, 420, 76, inK(lt, do_ - 0.1, 0.25), { color: CB.yellow, rot: -0.03 });
});

// ---------------------------------------------------------------- the end: short but sweet → which month?
scene('shortSweet', { z1: 1.0, z2: 1.0, ty: 1000 }, (p, lt) => {
  setBeach25(lt);
  const ma = cue(p, 'mas');
  heroF(540, FEET + 140, 0.9, FV(20, { eyes: 'happy', mouth: 'grin', arms: ['high', 'wave'] }));
  [[240, 0], [840, 2]].forEach(([x, i], k) => personAt(x, FEET + 160, 0.75, FRIEND(i, { age: 'adult', eyes: 'happy', mouth: 'smile', arms: [k ? 'down' : 'high', k ? 'high' : 'down'], look: k ? -0.6 : 0.6, key: 'ss' + i })));
  cbDefer(() => { bigText('FEVEREIRO É CURTO…', 540, 400, 72, inK(lt, 0.05, 0.25), { color: '#fff', rot: -0.03 }); bigText('MAS APROVEITA CADA DIA', 540, 510, 62, inK(lt, ma - 0.1, 0.25), { color: CB.yellow, rot: 0.02 }); });
});
scene('question', { z1: 1.0, ty: 860 }, (p, lt) => {
  setCard('#efe2ff');
  const hi = lt < 1.0 ? Math.floor(lt * 14) % 12 : 1;
  cbMonthGrid(540, 900, 0.62, hi, clamp(lt / 0.6));
  focusAt(540, 860, 150, 'grid');
  cbDefer(() => { bigText('E VOCÊ,', 540, 390, 80, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('NASCEU EM QUE MÊS?', 540, 500, 78, inK(lt, 0.3, 0.25), { color: CB.yellow, rot: 0.02 });
    const k = inK(lt, 0.9, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 1240 + Math.sin(lt * 6) * 8); ctx.scale(k, k); cbShape(cbP.rr(-250, -50, 500, 100, 50), '#fe2c55', { flat: true, shade: 0, lw: 6 }); cbText('COMENTA', -30, 20, 54, { color: '#fff' }); cbShape(cbP.poly([[150, -6], [200, -6], [175, 30]]), '#fff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } });
});
