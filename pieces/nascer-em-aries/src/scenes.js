// =====================================================================
//  SCENES — "Ser de Áries não é tão ruim assim". One function per action. p = shot params: p.base = the action's
//  start (a word), p.end, p.setup (1..n). lt = TT - p.base. Everything is drawn in world coords (1080x1920);
//  cards and bubbles go through cbDefer and stay sharp in screen space. Every face acts on the words that cause it.
//  Heads drawn with focus:'…' (or focusAt) are the shot's subject: the camera (src/timeline.js) centres them.
//  World of this piece: the hero Rafa (red hoodie, the colour of Áries), a spring maternity, the ram beanie, the
//  classroom, the group work graded 10, the group chat "vamos ver", the GOL ticket, the van, the night sky with the
//  "ponto de Áries" sliding into Peixes, the angry ram, the rain + umbrella, the mountain with the ♈ flag.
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


const cryA = (t) => (t < 2.5 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 5.5)) : 0);
function hookTitle() {
  cbDefer(() => {
    bigText('SER DE ÁRIES', 540, 430, 104, inK(TT, 0.0, 0.25), { color: '#fff', rot: -0.03 });
    bigText('NÃO É TÃO RUIM', 540 + shake(TT, 1.2, 8), 560, 96, inK(TT, 1.1, 0.25), { color: CB.yellow, rot: 0.02 });
  });
}
// a spring maternity: a sunny window with a blossoming tree, hearts, a little "BERÇÁRIO" sign
function setMaternityA(lt) {
  cbRoom('#e6f2e4', '#c9a27a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  cbWindow(600, 220, 380, 380, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#9fd8ff'); g.addColorStop(1, '#eaf6ff'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    cbShape(cbP.ell(x + w * 0.75, y + h * 0.25, 40, 40), '#ffe25e', { flat: true, shade: 0, line: false });
    ctx.fillStyle = '#8fd07a'; ctx.fillRect(x, y + h * 0.72, w, h * 0.3);
    cbLine([[x + w * 0.35, y + h], [x + w * 0.35, y + h * 0.45]], { w: 14, c: '#7a5236' });
    for (const [dx, dy, r] of [[-60, -20, 60], [0, -70, 70], [60, -20, 60], [0, 10, 55]]) cbShape(cbP.ell(x + w * 0.35 + dx, y + h * 0.45 + dy, r, r * 0.85), '#ffa9c6', { flat: true, shade: 0, lw: 4 });
  }, { cross: true });
  cbShape(cbP.rr(90, 330, 220, 160, 10), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('BERÇÁRIO', 200, 405, 30, { color: ARI, stroke: 0 }); cbHeart(200, 450, 18, '#ff5f8f');
  for (let i = 0; i < 3; i++) cbHeart(820 + i * 60, 680 + Math.sin(lt * 3 + i) * 10, 16 + i * 3, i % 2 ? '#ff5f8f' : '#ff8fa8');
  cbLightWash(780, 380, 1000, 'fff2c0', 0.3);
}
// ---------------------------------------------------------------- 1 the hook: the baby in the ram beanie, crying
scene('hookBaby', { z1: 1.15, ty: 930 }, (p, lt) => {
  const ck = cryA(lt), cry = ck > 0.35;
  setMaternityA(lt);
  cbCrib(540, FEET + 200, 1.7, false);
  const bx = 540 + Math.sin(lt * 50) * 5 * ck, by = 1120 - 10 * ck, s = 2.3;
  ctx.save(); ctx.translate(bx, by); ctx.scale(s, s);
  cbBaby(0, 0, 1, { blanket: '#ffb4b0', skin: CB.skin.tan, eyes: 'closed', mouth: cry ? 'shout' : 'smile', focus: 'baby' });
  ctx.restore();
  cbRamBeanie(bx, by - 38 * s, 58 * s, Math.sin(lt * 30) * 0.04 * ck);
  focusAt(540, 1030, 150, 'baby');
  if (cry) for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const u = mod(lt * 2.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(540 + sx * (70 + u * 170), 1010 - Math.sin(u * Math.PI) * 120 + u * 60, 11, 16, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  cbDefer(() => { for (const [t0, x, y, r] of [[0.15, 250, 780, -0.12], [0.8, 830, 800, 0.14], [1.5, 260, 1190, -0.1]]) { const u = (lt - t0) / 0.5; if (u < 0 || u > 1) continue; const k = u < 0.3 ? EZ.back(u / 0.3) : u > 0.75 ? 1 - (u - 0.75) / 0.25 : 1; bigText('UÉÉÉ!', x, y, 80, k, { color: '#ffb4b0', rot: r }); } });
  hookTitle();
});
// 2 born on 21 March, the first day of Áries
scene('born21', { z1: 1.0, z2: 1.25, closeKey: 'maeA' }, (p, lt) => {
  setMaternityA(lt);
  const d21 = cue(p, '21'), pri = cue(p, 'primeiro');
  cbCalendar(850, 600, 0.6, 21, { month: 'MARÇO', head: ARI, circle: clamp((lt - d21 + 0.05) / 0.5), rot: 0.06 });
  personAt(450, FEET + 40, 1.0, MAE_A({ eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], lean: wig(lt, 2, 0.03), focus: 'maeA',
    hold: (x, shY) => { ctx.save(); ctx.translate(0, shY + 120); ctx.scale(1.1, 1.1); cbBaby(0, 0, 1, { blanket: '#ffb4b0', skin: CB.skin.tan, eyes: 'happy', mouth: 'grin' }); ctx.restore(); cbRamBeanie(0, shY + 120 - 38 * 1.1, 58 * 1.1, 0); } }));
  cbHearts(450, 640, lt, 5);
  label('21 DE MARÇO', 540, 380, 56, inK(lt, d21 - 0.05, 0.25), ARI, '#fff', -0.04);
  label('1º DIA DE ÁRIES', 540, 480, 46, inK(lt, pri - 0.1, 0.25), CB.yellow, CB.line, 0.03);
});
// 3 everyone says Áries is impatient
scene('impatientSay', { z1: 1.0, z2: 1.2 }, (p, lt) => {
  setMaternityA(lt);
  const im = cue(p, 'impaciente');
  personAt(330, FEET + 130, 0.95, VO({ eyes: 'open', mouth: lt > im ? 'o' : 'smile', arms: ['cheek', 'down'], look: 0.7, focus: 'g', key: 'is1' }));
  personAt(750, FEET + 130, 0.95, PAI_V({ eyes: lt > im ? 'wide' : 'open', mouth: 'wavy', arms: ['down', 'front'], look: -0.7, focus: 'g', key: 'is2' }));
  cbDefer(() => { const k = inK(lt, 0.1, 0.25); if (k > 0) { ctx.save(); ctx.translate(540, 560 + Math.sin(lt * 4) * 6); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-260, -60, 520, 120, 40), '#fff', { flat: true, shade: 0, lw: 6 }); cbText('TODO MUNDO DIZ…', 0, 16, 44, { color: CB.line }); ctx.restore(); } });
  bigTextS('IMPACIENTE!', 540 + shake(lt, im, 10, 6), 400, 100, inK(lt, im - 0.05, 0.25), { color: ARI, rot: -0.04 });
});
// 4 not even to be born you wanted to wait: the clock "09:00 previsto" vs the baby already out at 06:00
scene('noWait', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setCard('#fde3c8');
  const ne = cue(p, 'nascer'), es = cue(p, 'esperar');
  const spin = clamp((lt - 0.1) / 1.2);
  cbClock(540, 760, 1.1, 9 - 3 * EZ.io(spin), 0, {});
  focusAt(540, 760, 180, 'clk');
  const pop = EZ.back(clamp((lt - ne + 0.1) / 0.35));
  if (pop > 0) { ctx.save(); ctx.translate(540, 1240); ctx.scale(pop * 1.6, pop * 1.6); cbBaby(0, 0, 1, { blanket: '#ffb4b0', skin: CB.skin.tan, eyes: 'happy', mouth: 'grin' }); ctx.restore(); cbRamBeanie(540, 1240 - 38 * 1.6 * pop, 58 * 1.6 * pop, 0); if (pop > 0.9) sparkRing(540, 1220, 200, 6, 18); }
  label('PREVISTO: 9H', 540, 380, 46, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('NEM QUIS ESPERAR!', 540, 490, 80, inK(lt, es - 0.15, 0.25), { color: CB.yellow, rot: 0.03 });
});
// 5 the doctor jokes: first of the zodiac… and right on time
scene('doctorJoke', { z1: 1.0, z2: 1.25, closeKey: 'med' }, (p, lt) => {
  setMaternityA(lt);
  const pr = cue(p, 'primeiro'), ho = cue(p, 'hora');
  personAt(540, FEET + 120, 1.05, MEDICO({ eyes: lt > pr ? 'happy' : 'open', mouth: lt > pr ? 'grin' : 'smile', arms: ['front', 'front'], lean: wig(lt, 3, 0.03),
    hold: (x, shY) => { ctx.save(); ctx.translate(0, shY + 130); cbBaby(0, 0, 1, { blanket: '#ffb4b0', skin: CB.skin.tan, eyes: 'happy', mouth: 'grin' }); ctx.restore(); cbRamBeanie(0, shY + 130 - 38, 58, 0); } }));
  say('PRIMEIRO DO ZODÍACO…', lt, pr, { y: 470, ty: 620, size: 50 });
  if (lt > ho - 0.1) cbDefer(() => { const st = clamp((lt - ho + 0.1) / 0.25); ctx.save(); ctx.translate(800, 720); ctx.rotate(0.18); const s = 2 - EZ.o3(st); ctx.scale(s, s); ctx.globalAlpha = clamp(st * 2); ctx.lineWidth = 12; ctx.strokeStyle = '#3fbf6a'; ctx.beginPath(); ctx.roundRect(-190, -62, 380, 124, 20); ctx.stroke(); cbText('PONTUAL!', 0, 26, 70, { color: '#3fbf6a', stroke: 0 }); ctx.restore(); });
  label('#1', 230, 720, 80, inK(lt, pr + 0.2, 0.25), ARI, '#fff', -0.1);
});

// ---------------------------------------------------------------- age cards
scene('ageCard', { z1: 1.0, ty: 1040 }, (p, lt) => {
  ({ 6: () => { setClass({ board: 'zodiac' }); setDesks(); }, 11: () => { setClass({}); setDesks(); }, 18: () => setRoad(lt), 25: () => setOffice(lt) }[p.age] || setHome)();
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.3);
    ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-0.04 + wig(lt, 5, 0.02));
    ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12;
    const w = Math.max(560, cbTextW(p.title, 150) + 120);
    ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-w / 2, -130, w, 260, 36); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
    cbText(p.title, 0, 56, 150, { color: p.c1 || ARI });
    ctx.restore();
  });
  const y = FEET + 140 + 420 * (1 - EZ.back(clamp((lt - 0.05) / 0.35)));
  heroA(540, y + bounceY(lt, 0.4, 40), 1.05, RF(p.age, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], lean: wig(lt, 7, 0.06) }));
});

// ---------------------------------------------------------------- 6: who presents first? the arm is up before the question ends
scene('teacherAsks', { z1: 1.0, z2: 1.2, closeKey: 'prof' }, (p, lt) => {
  setClass({ board: 'zodiac' });
  const qu = cue(p, 'quem');
  cbDefer(() => cbChalk(220, 380, 640, 180, ['APRESENTAÇÃO'], { chars: Math.floor(lt * 22), size: 70 }));
  personAt(300, FEET + 120, 1.0, PROF({ eyes: 'open', mouth: 'o', arms: ['front', 'down'], look: 0.6, focus: 'prof' }));
  [[660, 0], [880, 2]].forEach(([x, i]) => personAt(x, FEET + 170, 0.7, PRIMO(i, { eyes: 'wide', mouth: 'wavy', arms: ['down', 'down'], key: 'ta' + i })));
  say('QUEM VAI PRIMEIRO?', lt, qu, { x: 540, y: 640, tx: 360, ty: 760, size: 52 });
});
scene('handUp', { z1: 1.05, z2: 1.35, ty: 1000 }, (p, lt) => {
  setClass({ board: 'zodiac' }); setDesks();
  const up = EZ.back(clamp((lt - 0.05) / 0.25)), fr = cue(p, 'frase');
  heroA(540, FEET + 130, 1.0, RF(6, { eyes: 'happy', mouth: 'grin', arms: up > 0.5 ? ['high', 'down'] : ['down', 'down'], lean: -0.05 * up }));
  if (up > 0.5) { ctx.save(); ctx.globalAlpha = 0.7; for (let i = 0; i < 3; i++) cbLine([[470 - i * 30, 900 + i * 50], [440 - i * 30, 980 + i * 50]], { w: 8, c: '#ffffff' }); ctx.restore(); }
  personAt(230, FEET + 190, 0.66, PRIMO(1, { eyes: 'wide', mouth: 'o', arms: ['down', 'down'], look: 0.7, key: 'hu1' }));
  personAt(860, FEET + 190, 0.66, PRIMO(0, { eyes: 'wide', mouth: 'o', arms: ['down', 'down'], look: -0.7, key: 'hu2' }));
  bigTextS('EU!', 540 + shake(lt, 0.1, 10, 6), 420, 150, inK(lt, 0.05, 0.2), { color: ARI, rot: -0.05 });
  label('…ANTES DO FIM DA FRASE', 540, 560, 42, inK(lt, fr - 0.5, 0.25), '#ffffff', CB.line, 0.03);
});
scene('nervousMinute', { z1: 1.0, z2: 1.2 }, (p, lt) => {
  setClass({ board: 'zodiac' }); setDesks();
  const vo = cue(p, 'você'), ou = cue(p, 'outros'), ma = cue(p, 'manhã');
  const relief = clamp((lt - ou + 0.2) / 0.3);
  cbStopwatch(540, 640, 0.8, Math.min(lt, ou) * 3);
  label(relief > 0 ? 'ELES: A MANHÃ INTEIRA' : 'VOCÊ: 1 MINUTO', 540, 400, 46, inK(lt, vo - 0.1, 0.25), relief > 0 ? '#ffffff' : CB.yellow, CB.line, -0.03);
  heroA(300, FEET + 140, 0.85, RF(6, { eyes: relief > 0 ? 'happy' : 'wide', mouth: relief > 0 ? 'grin' : 'wavy', arms: relief > 0 ? ['up', 'up'] : ['down', 'down'], look: 0.3 }));
  if (relief <= 0) cbSweat([300, 830], 70, lt);
  [[680, 0], [880, 2]].forEach(([x, i], k) => { personAt(x, FEET + 170, 0.7, PRIMO(i, { eyes: relief > 0 ? 'teary' : 'open', mouth: relief > 0 ? 'wavy' : 'smile', arms: ['down', 'down'], look: -0.5, key: 'nm' + i })); if (relief > 0) cbSweat([x, 1000], 55, lt + k); });
  if (lt > ma - 0.1) cbClock(880, 600, 0.45, 8 + mod(lt * 6, 4), mod(lt * 300, 60), {});
});

// ---------------------------------------------------------------- 11: "mandão" → nobody organised → the tasks → everybody 10
scene('bossy', { z1: 1.0, z2: 1.25, ty: 1000 }, (p, lt) => {
  setClass({}); setDesks();
  const ma = cue(p, 'mandão');
  heroA(540, FEET + 130, 1.0, RF(11, { eyes: 'open', mouth: lt > ma ? 'frown' : 'smile', brows: lt > ma ? 1 : 0, arms: ['hip', 'hip'] }));
  [[200, 0], [880, 2]].forEach(([x, i], k) => personAt(x, FEET + 150, 0.8, AMIGO(i, { age: 'kid', eyes: 'open', mouth: 'o', arms: [k ? 'down' : 'front', k ? 'front' : 'down'], look: k ? -0.7 : 0.7, key: 'bo' + i })));
  bigTextS('MANDÃO!', 540 + shake(lt, ma, 10, 6), 440, 120, inK(lt, ma - 0.05, 0.25), { color: ARI, rot: -0.04 });
});
scene('nobodyOrganizes', { z1: 1.0, z2: 1.2 }, (p, lt) => {
  setClass({});
  cbDefer(() => cbChalk(200, 360, 680, 220, ['TRABALHO EM GRUPO', 'QUEM ORGANIZA?'], { size: 58 }));
  setDesks();
  [[200, 0], [430, 1], [660, 2], [880, 3]].forEach(([x, i], k) => personAt(x, FEET + 150, 0.72, AMIGO(i, { age: 'kid', eyes: k % 2 ? 'closed' : 'open', mouth: 'flat', arms: ['down', 'chin'], look: (k - 1.5) * 0.3, key: 'no' + i, tint: ['#99aaaa', 0.08] })));
  const ni = cue(p, 'ninguém');
  label('NINGUÉM…', 540, 680, 60, inK(lt, ni - 0.1, 0.25), '#ffffff', CB.line, -0.03);
  for (let i = 0; i < 3; i++) { const u = mod(lt * 0.8 + i / 3, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.7; cbText('cri cri', 200 + i * 300, 1000 - u * 80, 34, { color: '#5a6470', stroke: 0, weight: 700 }); ctx.restore(); }
});
scene('taskSplit', { z1: 1.0, z2: 1.25 }, (p, lt) => {
  setClass({});
  const lines = ['ANA: DESENHA', 'LUÍS: PESQUISA', 'BIA: ESCREVE', 'RAFA: APRESENTA'];
  const n = clamp(lt / 1.4) * 4;
  cbDefer(() => { cbShape(cbP.rr(180, 340, 720, 380, 18), '#8a6143', { bb: [340, 720], shade: 10 }); cbShape(cbP.rr(200, 360, 680, 340, 10), '#2f5d4a', { bb: [360, 700], shade: 0 });
    lines.forEach((L, i) => { if (i < n) cbText(L, 540, 430 + i * 78, 50, { color: i === 3 ? '#ffd23f' : '#f4f1e6', weight: 800 }); }); });
  heroA(540, FEET + 130, 1.0, RF(11, { eyes: 'happy', mouth: 'grin', arms: ['high', 'front'], lean: wig(lt, 4, 0.04) }));
  [[200, 0], [880, 2]].forEach(([x, i], k) => personAt(x, FEET + 150, 0.8, AMIGO(i, { age: 'kid', eyes: 'happy', mouth: 'smile', arms: ['down', 'down'], look: k ? -0.7 : 0.7, key: 'ts' + i })));
});
scene('allTen', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setRadial('#fff2c8', '#ffe0a0');
  const de = cue(p, 'dez');
  cbGrade(540, 700, 1.1, clamp((lt - 0.05) / 0.35), -0.05);
  focusAt(540, 700, 220, 'grade');
  if (lt > de - 0.1) cbConfetti('ten', 40);
  [[200, 0], [400, 1], [680, 2]].forEach(([x, i], k) => personAt(x, FEET + 170, 0.7, AMIGO(i, { age: 'kid', eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], key: 'at' + i })));
  heroA(880, FEET + 70, 0.8, RF(11, { eyes: 'happy', mouth: 'grin', arms: ['high', 'up'], focus: undefined }));
  bigTextS('DEZ PRA TODO MUNDO!', 540, 400, 76, inK(lt, de - 0.1, 0.25), { color: CB.yellow, rot: -0.03 });
});

// ---------------------------------------------------------------- 18: "impulsivo" → the group chat → the GOL ticket → everybody buys
scene('impulsive', { z1: 1.0, z2: 1.25 }, (p, lt) => {
  setCard('#f6dcc0');
  const im = cue(p, 'impulsivo');
  heroA(540, FEET + 130, 1.0, RF(18, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'down'] }));
  bigTextS('IMPULSIVO!', 540 + shake(lt, im, 10, 6), 440, 120, inK(lt, im - 0.05, 0.25), { color: ARI, rot: 0.03 });
  if (lt > im) for (const sx of [-1, 1]) cbLine([[540 + sx * 260, 640], [540 + sx * 300, 560], [540 + sx * 270, 560], [540 + sx * 310, 480]], { w: 10, c: '#ffd23f' });
});
scene('groupChat', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setCard('#dff3e6');
  const tr = cue(p, 'três'), va = cue(p, 'vamos');
  cbCalendar(220, 520, 0.45, 1, { month: ['DEZ', 'JAN', 'FEV', 'MAR'][Math.min(3, Math.floor(clamp((lt - tr + 0.1) / 1.2) * 4))], head: '#1f8f6a', flip: mod(lt * 2, 1), rot: -0.06 });
  label('3 MESES', 220, 800, 46, inK(lt, tr - 0.1, 0.25), '#ffffff', CB.line, -0.05);
  cbGroupChat(640, 900, 2.6, 1 + clamp((lt - va + 0.3) / 1.4) * 5, { rot: 0.04 });
  focusAt(640, 900, 260, 'chat');
  bigTextS('«VAMOS VER…»', 540, 420, 90, inK(lt, va - 0.1, 0.25), { color: '#fff', rot: -0.03 });
});
scene('golTicket', { z1: 1.05, z2: 1.35, ty: 1000 }, (p, lt) => {
  setRadial('#ffe2cc', '#ffc49a');
  const tr = cue(p, 'trezentos'), co = cue(p, 'comprar');
  heroA(540, FEET + 130 + bounceY(lt, tr, 50), 1.0, RF(18, { eyes: 'happy', mouth: lt > tr ? 'shout' : 'grin', arms: ['front', lt > tr ? 'high' : 'down'],
    hold: (x, shY) => cbGolPhone(-200, shY + 60, 1.25, clamp((lt - tr + 0.15) / 0.35), { rot: -0.12, ok: lt > tr + 0.9 }) }));
  label('PASSAGEM GOL', 540, 400, 52, inK(lt, co - 0.1, 0.25), '#ff6a13', '#fff', -0.04);
  bigTextS('R$ 380', 540, 530, 110, inK(lt, tr - 0.05, 0.25), { color: CB.yellow, rot: 0.03 });
});
scene('groupBuys', { z1: 1.0, z2: 1.2, ty: 980 }, (p, lt) => {
  const no = cue(p, 'noite'), co = cue(p, 'comprou');
  if (lt < co - 0.1) {
    setDark('#1d2350', '#2f3a6e');
    [[220, 0], [540, 1], [860, 2]].forEach(([x, i], k) => { const d = clamp((lt - no - k * 0.25) / 0.3);
      personAt(x, FEET + 150, 0.8, AMIGO(i, { eyes: d > 0 ? 'wide' : 'open', mouth: d > 0 ? 'o' : 'smile', arms: ['front', 'down'], key: 'gb' + i,
        hold: (hx, shY) => cbGolPhone(0, shY + 150, 0.7, d, { ok: d > 0.5 }) })); });
    label('NA MESMA NOITE', 540, 420, 54, inK(lt, no - 0.15, 0.25), '#ffffff', CB.line, -0.03);
  } else {
    setRoad(lt);
    cbVan(540, FEET + 10, 1.1, lt);
    focusAt(540, FEET + 60, 200, 'van');
    bigTextS('TEVE VIAGEM!', 540, 440, 104, inK(lt, co, 0.25), { color: CB.yellow, rot: -0.03 });
  }
});

// ---------------------------------------------------------------- the fact: the first point of Áries
scene('whyFirst', { z1: 1.0, z2: 1.2, ty: 900 }, (p, lt) => {
  setCard('#efe6ff');
  cbZodiacWheel(540, 800, 1.0, 0, -lt * 0.6 + 0.4, inK(lt, 0.0, 0.35));
  focusAt(540, 800, 260, 'wheel');
  label('#1', 760, 520, 80, inK(lt, cue(p, 'primeiro') - 0.1, 0.25), ARI, '#fff', 0.1);
  bigTextS('POR QUE O 1º?', 540, 400, 96, inK(lt, 0.1, 0.25), { color: '#fff', rot: -0.03 });
});
scene('ancientSky', { z1: 1.0, z2: 1.2, ty: 950 }, (p, lt) => {
  const pr = cue(p, 'primavera'), so = cue(p, 'Sol');
  setNightSky(lt, { spring: lt > pr });
  cbConstellation(540, 760, 1.6, ARIES_STARS, clamp(lt / 1.0));
  label('HÁ 2.000 ANOS', 540, 400, 54, inK(lt, 0.05, 0.25), '#fff3d6', CB.line, -0.03);
  const sk = clamp((lt - so + 0.2) / 0.4);
  if (sk > 0) { cbSun(540, 820, 90 * EZ.back(sk), lt); focusAt(540, 820, 140, 'sun'); }
  if (lt > pr - 0.1) { for (let i = 0; i < 9; i++) cbFlower(80 + i * 115, FLOOR + 190 + (i % 2) * 40, 0.9 * EZ.back(clamp((lt - pr - i * 0.05) / 0.3)), ['#ff8fa8', '#ffd23f', '#ff9f43'][i % 3]); label('PRIMAVERA', 540, 1180, 52, inK(lt, pr - 0.05, 0.25), '#3fbf6a', '#fff', 0.03); }
});
scene('astronomers', { z1: 1.0, z2: 1.2, ty: 950 }, (p, lt) => {
  setNightSky(lt);
  const po = cue(p, 'ponto'), ce = cue(p, 'céu');
  cbConstellation(540, 560, 1.3, ARIES_STARS, 1);
  cbPointMark(560, 640, 1.0, clamp((lt - po + 0.15) / 0.3), { grid: clamp((lt - ce + 0.1) / 1.0) });
  cbTelescope(330, 1100, 0.9, -0.75);
  personAt(220, FEET + 160, 0.95, ASTRO({ eyes: lt > po ? 'happy' : 'closed', mouth: lt > po ? 'grin' : 'smile', arms: ['front', 'down'], look: 0.6 }));
  label('«PONTO DE ÁRIES»', 600, 820, 50, inK(lt, po - 0.1, 0.25), '#fff3d6', CB.line, -0.03);
  bigTextS('O CÉU INTEIRO SE MEDE DAQUI', 540, 410, 56, inK(lt, ce - 0.15, 0.25), { color: CB.yellow, rot: -0.02 });
});
scene('nowPisces', { z1: 1.0, z2: 1.2, ty: 900 }, (p, lt) => {
  setNightSky(lt);
  const pe = cue(p, 'Peixes');
  const slide = EZ.io(clamp((lt - 0.2) / 1.2));
  cbConstellation(420, 600, 1.2, ARIES_STARS, 1);
  cbConstellation(640, 900, 1.25, PEIXES_STARS, clamp((lt - 0.1) / 0.8), '#bfe3ff');
  cbPointMark(lerp(440, 660, slide), lerp(630, 900, slide), 1.0, 1);
  ctx.save(); ctx.globalAlpha = 0.6; ctx.setLineDash([12, 14]); ctx.strokeStyle = '#ff8f86'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(440, 630); ctx.lineTo(lerp(440, 660, slide), lerp(630, 900, slide)); ctx.stroke(); ctx.restore();
  focusAt(lerp(440, 660, slide), lerp(630, 900, slide), 160, 'pt');
  label('HOJE: EM PEIXES', 540, 400, 56, inK(lt, pe - 0.15, 0.25), '#bfe3ff', CB.line, -0.03);
  label('MAS O NOME FICOU', 540, 500, 42, inK(lt, pe + 0.4, 0.25), ARI, '#fff', 0.03);
});

// ---------------------------------------------------------------- 25: the angry ram → friends know it passes → first to arrive
scene('angryRam', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setOffice(lt);
  const br = cue(p, 'bravo');
  const angry = lt > br - 0.2;
  const b = heroA(540, FEET + 130 + (angry ? Math.sin(lt * 50) * 4 : 0), 1.0, RF(25, { eyes: 'open', mouth: angry ? 'shout' : 'flat', brows: angry ? 1.5 : 0, arms: angry ? ['hip', 'hip'] : ['down', 'down'], tint: angry ? ['#ff4a3a', 0.12] : undefined }));
  if (angry) { const hk = EZ.back(clamp((lt - br + 0.2) / 0.3)); for (const sx of [-1, 1]) cbHorn(b.head[0] + sx * b.r * 0.95, b.head[1] - b.r * 0.55, b.r * 0.42 * hk, sx);
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const u = mod(lt * 1.6 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(b.head[0] + sx * (b.r * 1.2 + u * 60), b.head[1] - b.r * 0.6 - u * 120, 20 + u * 24, 16 + u * 18), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }
  [[190, 0], [890, 1]].forEach(([x, i], k) => personAt(x, FEET + 160, 0.8, GERENTE({ eyes: 'wide', mouth: 'o', arms: ['front', 'front'], look: k ? -0.7 : 0.7, key: 'ar' + i, top: { type: 'shirt', color: ['#5f7dd8', '#3fbf6a'][i] } })));
  label('ARIANO BRAVO', 540, 400, 56, inK(lt, br - 0.2, 0.25), ARI, '#fff', -0.04);
});
scene('friendsCalm', { z1: 1.0, z2: 1.25 }, (p, lt) => {
  setHome();
  const ci = cue(p, 'cinco');
  const calm = clamp((lt - ci - 0.6) / 0.3);
  cbStopwatch(540, 600, 0.7, clamp((lt - ci + 0.2) / 1.0) * TAU);
  label('5 MINUTOS', 540, 400, 56, inK(lt, ci - 0.1, 0.25), CB.yellow, CB.line, -0.03);
  heroA(540, FEET + 140, 0.95, RF(25, { eyes: calm > 0 ? 'happy' : 'open', mouth: calm > 0 ? 'grin' : 'frown', brows: calm > 0 ? 0 : 1, arms: calm > 0 ? ['wave', 'down'] : ['hip', 'hip'] }));
  [[200, 0], [880, 2]].forEach(([x, i], k) => personAt(x, FEET + 150, 0.85, AMIGO(i, { age: 'adult', eyes: 'happy', mouth: 'smile', arms: [k ? 'down' : 'hip', k ? 'hip' : 'down'], look: k ? -0.7 : 0.7, key: 'fc' + i })));
  say('TRANQUILO…', lt, 0.1, { x: 240, y: 760, tx: 220, ty: 900, size: 40 });
});
scene('firstToArrive', { z1: 1.0, z2: 1.2 }, (p, lt) => {
  setRainy();
  cbRainH(lt);
  const ch = cue(p, 'chegar');
  const walk = EZ.o3(clamp(lt / 1.2));
  personAt(700, FEET + 140, 0.95, AMIGO(1, { age: 'adult', eyes: walk > 0.9 ? 'happy' : 'teary', mouth: walk > 0.9 ? 'grin' : 'wavy', arms: ['down', 'cheek'], look: -0.7, key: 'fa1', focus: 'fa' }));
  heroA(lerp(-120, 450, walk), FEET + 140 + Math.abs(Math.sin(lt * 9)) * -12 * (1 - walk), 0.95, RF(25, { eyes: 'happy', mouth: 'grin', arms: ['high', 'down'],
    hold: (x, shY) => cbUmbrella(20, shY + 10, 0.9, ARI, 1, 0.15) }));
  label('O PRIMEIRO A CHEGAR', 540, 410, 52, inK(lt, ch - 0.5, 0.25), '#ffffff', ARI, -0.03);
  if (walk > 0.95) cbHearts(580, 800, lt, 4);
});

// ---------------------------------------------------------------- the end: someone who goes first → that's you → which sign?
scene('mountainFlag', { z1: 1.0, z2: 1.2, ty: 800 }, (p, lt) => {
  setMountain(lt);
  const pr = cue(p, 'primeiro');
  heroA(520, 880, 0.7, RF(25, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'high'], noShadow: true, lean: wig(lt, 3, 0.03) }));
  cbFlag(610, 880, 0.9, clamp((lt - pr + 0.3) / 0.6), lt);
  [[240, 1500, 0], [400, 1640, 1], [780, 1600, 2]].forEach(([x, y, i]) => personAt(x, y, 0.7, AMIGO(i, { age: 'adult', eyes: 'happy', mouth: 'smile', arms: ['down', 'up'], look: x < 540 ? 0.6 : -0.6, key: 'mf' + i })));
  label('QUEM VAI PRIMEIRO?', 540, 400, 54, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});
scene('itsYou', { z1: 1.05, z2: 1.3, ty: 900 }, (p, lt) => {
  setMountain(lt);
  const vo = cue(p, 'você');
  heroA(520, 880, 0.75, RF(25, { eyes: 'happy', mouth: 'grin', arms: ['high', 'high'], noShadow: true }));
  cbFlag(610, 880, 0.9, 1, lt);
  sparkRing(520, 640, 220, 8, 22);
  cbDefer(() => { bigText('E ESSE ALGUÉM', 540, 410, 86, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('É VOCÊ', 540 + shake(lt, vo, 8), 540, 130, inK(lt, vo - 0.1, 0.25), { color: CB.yellow, rot: 0.02 }); });
});
scene('question', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setCard('#e6f2e4');
  const hi = lt < 1.0 ? Math.floor(lt * 14) % 12 : 0;
  cbZodiacWheel(540, 880, 0.85, hi, lt * 0.8, inK(lt, 0, 0.3));
  focusAt(540, 880, 230, 'wheel');
  cbDefer(() => { bigText('E VOCÊ, É DE', 540, 410, 90, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('QUAL SIGNO?', 540, 530, 104, inK(lt, 0.4, 0.25), { color: CB.yellow, rot: 0.02 });
    const k = inK(lt, 0.9, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 1240 + Math.sin(lt * 6) * 8); ctx.scale(k, k); cbShape(cbP.rr(-250, -50, 500, 100, 50), '#fe2c55', { flat: true, shade: 0, lw: 6 }); cbText('COMENTA', -30, 20, 54, { color: '#fff' }); cbShape(cbP.poly([[150, -6], [200, -6], [175, 30]]), '#fff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } });
});
