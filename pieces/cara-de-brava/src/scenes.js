// =====================================================================
//  SCENES — one function per action. p = shot params: p.base = the action's start (a word), p.end, p.setup (1..n).
//  lt = TT - p.base. Everything is drawn in world coords (1080x1920); cards and bubbles go through cbDefer and
//  stay sharp in screen space. Every scene moves on its own (characters, props, effects), on top of the camera.
//  Heads drawn with focus:'…' are the shot's subject: the camera (src/timeline.js) centres them above the captions.
// =====================================================================
const SCENES = {}, SCENE_CAM = {};
function scene(name, cam, fn) { SCENE_CAM[name] = cam || {}; SCENES[name] = (p) => fn(p, TT - p.base, p.end - p.base); }
const nrm = (s) => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
function cue(p, w, from = 0) { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w).startsWith(nrm(w))); return x ? x.t0 - p.base : 0; }
const sparkRing = (x, y, r, n = 8, s = 20) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + TT * 1.5; cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, s + 8 * Math.sin(TT * 7 + i)); } };
const speedLines = (x, y, a = 1, n = 18) => { const R = RNG('sl'); ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${0.55 * a})`; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const ang = i / n * TAU + R.r(-0.1, 0.1), r0 = 520 + R.r(0, 200) - mod(TT * 900 + i * 77, 300), r1 = r0 + 260; ctx.lineWidth = R.r(6, 14); ctx.beginPath(); ctx.moveTo(x + Math.cos(ang) * r0, y + Math.sin(ang) * r0); ctx.lineTo(x + Math.cos(ang) * r1, y + Math.sin(ang) * r1); ctx.stroke(); } ctx.restore(); };
const bigText = (str, x, y, size, k, o = {}) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText(str, 0, size * 0.36, size, { color: o.color || CB.yellow, stroke: o.stroke ?? Math.max(12, size * 0.14) }); ctx.restore(); };
const bigTextS = (str, x, y, size, k, o = {}) => cbDefer(() => bigText(str, x, y, size, k, o));   // in screen space (top band)
const flashOver = (lt, t0, d = 0.25, a = 0.9) => { const u = (lt - t0) / d; if (u >= 0 && u < 1) cbDefer(() => { ctx.save(); ctx.fillStyle = `rgba(255,255,255,${a * (1 - u)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
const steam = (x, y, lt, n = 3) => { for (let i = 0; i < n; i++) { const u = mod(lt * 1.4 + i / n, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; cbShape(cbP.ell(x + (i - 1) * 70 + Math.sin(u * 6 + i) * 20, y - u * 200, 30 + 30 * u, 24 + 24 * u), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } };
const angerMark = (x, y, s, lt) => { const k = 1 + 0.15 * Math.sin(lt * 14); ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); cbLine([[10, -40], [10, -12], [40, -10]], { w: 12, c: CB.red }); ctx.restore(); } ctx.restore(); };
const shake = (lt, t0, a = 14, d = 6) => (lt > t0 ? Math.sin(lt * 80) * a * Math.exp(-(lt - t0) * d) : 0);
// a bubble above the subject: the tail points down to the head the camera centred (screen x 540)
const say = (str, lt, t0, o = {}) => { if (lt > t0 - 0.05) cbBubble(str, o.x ?? 540, o.y ?? 520, o.tx ?? 540, o.ty ?? 700, { size: o.size || 60, t: TT - lt + t0 - 0.05 }); };

// ---------------------------------------------------------------- the hook: three scenes in the first line
// the title lives on absolute time, so it carries over the cuts between the three hook scenes
function hookTitle() {
  const t = TT, tc = (w) => { const x = WORDS.find((q) => nrm(q.w).startsWith(nrm(w))); return x ? x.t0 : 0; };
  cbDefer(() => {
    bigText('POR QUE É CHATO', 540, 420, 88, inK(t, 0.0, 0.25), { color: '#fff', rot: -0.03 });
    bigText('TER CARA DE BRAVA?', 540 + shake(t, tc('brava'), 10), 545, 96, inK(t, tc('cara') - 0.05, 0.25), { color: CB.yellow, rot: 0.02 });
    const ks = inK(t, tc('sem') - 0.05, 0.25); if (ks > 0) { ctx.save(); ctx.translate(540, 680); ctx.scale(ks, ks); ctx.rotate(-0.04); cbShape(cbP.rr(-250, -48, 500, 96, 48), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbText('SEM ESTAR BRAVA', 0, 18, 52, { color: CB.red }); ctx.restore(); }
  });
}
// 1 "Por que é chato": the school corridor — she walks in scowling, steam, everyone steps aside
scene('hookA', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setLockers({ c: '#5f7dd8' });
  for (const [kx, i, d] of [[160, 0, -1], [920, 1, 1]]) personAt(kx + d * 120 * fadeK(lt, 0.15, 0.4), FEET + 20, 0.78, KID(i, { age: 'teen', eyes: 'wide', mouth: 'o', arms: ['cheek', 'cheek'], lean: d * 0.12 * fadeK(lt, 0.15, 0.4), key: 'hk' + i }));
  const b = personAt(lerp(420, 540, EZ.o3(clamp(lt / 0.5))), FEET + 120 + walkY(lt, 2.4, 18), 1.12, BIA(17, { eyes: 'open', mouth: 'flat', arms: ['down', 'down'], lean: wig(lt, 7.5, 0.04) }));
  steam(b.head[0], b.top - 10, lt); angerMark(b.head[0] + b.r * 0.9, b.head[1] - b.r * 0.8, 1.1, lt);
  hookTitle();
});
// 2 "ter cara de brava": the bathroom mirror — her face and her reflection, the same brava look
scene('hookB', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setBathroom();
  const b = personAt(540, FEET + 180 + bounceY(lt, 0.0, 20), 1.25, BIA(17, { eyes: 'open', mouth: 'flat', arms: ['cheek', 'down'], lean: wig(lt, 3, 0.03) }));
  angerMark(b.head[0] - b.r * 1.0, b.head[1] - b.r * 0.9, 1.0, lt);
  hookTitle();
});
// 3 "sem estar brava": the park — she's having the best time with an ice cream… and still looks brava
scene('hookC', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setOutside(); cbBunting(-20, 330, W + 40, 'party');
  for (let i = 0; i < 3; i++) { const bx = mod(lt * 120 + i * 360, 1300) - 100, by = 560 + i * 60 + Math.sin(lt * 9 + i) * 14; cbLine([[bx - 24, by - Math.abs(Math.sin(lt * 16 + i)) * 16], [bx, by], [bx + 24, by - Math.abs(Math.sin(lt * 16 + i)) * 16]], { w: 6 }); }
  const b = personAt(540, FEET + 130 + Math.abs(Math.sin(lt * 6)) * -30, 1.12, BIA(17, { eyes: 'open', mouth: 'grin', arms: ['wave', 'front'], lean: wig(lt, 5, 0.05), hold: (x, shY) => cbIceCream(70, shY + 120, 0.6, CB.pink) }));
  cbHearts(b.head[0], b.top + 40, lt, 6); sparkRing(b.head[0], b.head[1], b.r * 1.7, 8, 22);
  hookTitle();
  cbConfetti('hookc', 30);
});
function setBathroom() {
  cbRoom('#cfeaf2', '#e9e3d4', FLOOR, { pattern: 'tiles', tileFrom: 200, floorPattern: 'checker' });
  // a big mirror behind her with her reflection (seen from the back: the puffs)
  cbShape(cbP.rr(170, 230, 740, 760, 30), '#d9c7a3', { bb: [230, 990], shade: 8 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(196, 256, 688, 708, 22); ctx.clip();
  const g = ctx.createLinearGradient(0, 256, 0, 964); g.addColorStop(0, '#e8f6fb'); g.addColorStop(1, '#bfe0ec'); ctx.fillStyle = g; ctx.fillRect(196, 256, 688, 708);
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.moveTo(230, 964); ctx.lineTo(520, 256); ctx.lineTo(600, 256); ctx.lineTo(310, 964); ctx.fill();
  ctx.restore();
  cbShape(cbP.rr(120, FLOOR - 220, 840, 60, 14), '#ffffff', { bb: [FLOOR - 220, FLOOR - 160], shade: 6 });   // sink counter
  cbShape(cbP.rr(470, FLOOR - 270, 26, 60, 8), '#b9c0c9', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(470, FLOOR - 270, 80, 20, 8), '#b9c0c9', { flat: true, shade: 0, lw: 4 });
  for (const [x, c] of [[240, CB.pink], [300, CB.mint], [820, '#ffd23f']]) cbShape(cbP.rr(x, FLOOR - 310, 40, 90, 12), c, { bb: [FLOOR - 310, FLOOR - 220], shade: 5 });
  cbShape(cbP.rr(40, 300, 90, 520, 20), '#ff9fb5', { bb: [300, 820], shade: 8 });   // towel
  cbLightWash(540, 200);
}

// ---------------------------------------------------------------- age cards (as in the series)
scene('ageCard', { z1: 1.0, ty: 1040 }, (p, lt) => {
  ({ 5: () => setBedroom(), 8: () => setSchool(['ABC']), 11: () => setUK(), 14: () => setLockers({ c: '#9be37a' }), 17: () => setStreet(), 26: () => setApartment(), 35: () => setHospital({ monitor: true }) }[p.age] || setHome)();
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.3);
    ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-0.04 + wig(lt, 5, 0.02));
    ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12;
    const w = Math.max(560, cbTextW(p.title, 150) + 120);
    ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-w / 2, -130, w, 260, 36); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
    cbText(p.title, 0, 56, 150, { color: CB.coral });
    ctx.restore();
  });
  const y = FEET + 140 + 420 * (1 - EZ.back(clamp((lt - 0.05) / 0.35)));
  personAt(540, y + bounceY(lt, 0.4, 40), p.age >= 26 ? 0.95 : 1.05, BIA(p.age, { eyes: 'open', mouth: 'smile', arms: ['wave', 'up'], lean: wig(lt, 7, 0.06) }));
  cbConfetti('age' + p.age, 30);
});

// ---------------------------------------------------------------- 5: the puppy
scene('puppy', { z1: 1.0, z2: 1.3 }, (p, lt) => {
  setHome();
  const open = fadeK(lt, 0.15, 0.3), jump = clamp((lt - 0.3) / 0.5);
  const b = personAt(380, FEET + 80 + bounceY(lt, 0.2, 40), 1.0, BIA(5, { eyes: 'wide', mouth: lt > 0.35 ? 'grin' : 'o', arms: lt > 0.35 ? ['up', 'up'] : ['front', 'front'], lean: wig(lt, 8, 0.05) }));
  cbGiftBox(740, FEET + 40, 0.9, open);
  // the puppy springs out of the box in an arc and lands next to her
  const px = lerp(740, 640, EZ.io(jump)), py = lerp(FEET - 140, FEET + 60, jump) - Math.sin(jump * Math.PI) * 330;
  if (lt > 0.25) cbPuppy(px, py + bounceY(lt, 0.8, 30), 0.85, lt, { flip: true, jump: true, rot: jump < 1 ? -0.4 + jump * 0.4 : 0 });
  if (lt > 0.3) { cbConfetti('pup', 40); sparkRing(740, FEET - 260, 200, 8, 18); }
  if (lt > 0.8) cbHearts(b.head[0], b.top, lt - 0.8, 5);
});
scene('bestDay', { z1: 1.05, ty: 960 }, (p, lt) => {
  setOutside(); cbBunting(-20, 300, W + 40, 'party'); cbFence(FLOOR - 120);
  // she spins round holding the puppy up, still with the brava face
  const spin = lt * 5;
  const b = personAt(540, FEET + 80 + bounceY(lt, 0.0, 30) + Math.abs(Math.sin(lt * 7)) * -24, 1.1, BIA(5, { eyes: 'open', mouth: 'grin', arms: ['high', 'high'], lean: Math.sin(spin) * 0.12,
    hold: (x, shY) => cbPuppy(0, shY - 210, 0.55, lt, { flip: Math.sin(spin) > 0 }) }));
  cbDefer(() => { const k = inK(lt, 0.05, 0.3); bigText('MELHOR DIA', 540, 430, 104, k, { color: '#fff', rot: -0.04 + wig(lt, 8, 0.02) }); bigText('DA SUA VIDA!', 540, 550, 104, inK(lt, cue(p, 'vida') - 0.1, 0.3), { color: CB.coral, rot: 0.03 }); });
  cbConfetti('best', 70);
  for (let i = 0; i < 5; i++) cbBalloon(150 + i * 190, 1250 - mod(lt * 160 + i * 140, 900), [CB.coral, CB.mint, CB.pink, '#5bc0ff', CB.yellow][i], 0.75);
});
scene('momFreeze', { z1: 1.0, z2: 1.3 }, (p, lt) => {
  setHome();
  const freeze = cue(p, 'congela') - 0.05, frozen = lt > freeze;
  // mom walks in from the right… and freezes mid-step when she sees the face
  const mx = frozen ? 600 : lerp(680, 600, clamp(lt / Math.max(0.1, freeze)));
  const m = personAt(mx, FEET + 70 + (frozen ? 0 : walkY(lt)), 1.0, MOM({ eyes: frozen ? 'wide' : 'happy', mouth: frozen ? 'o' : 'smile', arms: frozen ? ['up', 'down'] : ['down', 'wave'], lean: frozen ? -0.08 : wig(lt, 9, 0.05), focus: 'mom' }));
  personAt(260, FEET + 90, 0.95, BIA(5, { eyes: 'open', mouth: 'smile', arms: ['front', 'front'], focus: null, hold: (x, shY) => cbPuppy(0, shY + 150, 0.45, lt) }));
  if (frozen) {   // ice: a blue tint, frost sparkles and a shiver
    const u = fadeK(lt, freeze, 0.2);
    ctx.save(); ctx.globalAlpha = 0.25 * u; ctx.fillStyle = '#9fdcff'; ctx.beginPath(); ctx.ellipse(m.head[0], m.head[1] + 140, 230, 420, 0, 0, TAU); ctx.fill(); ctx.restore();
    for (let i = 0; i < 6; i++) cbSparkle(m.head[0] + Math.cos(i + lt * 2) * 200, m.head[1] + Math.sin(i * 2 + lt) * 260, 20, '#e8f7ff');
    cbExcl(m.head[0] + 170, m.top - 40, 0.9, lt, freeze);
  }
});
scene('momAsk', { z1: 1.05, z2: 1.35, ty: 900 }, (p, lt) => {
  setHome();
  const m = personAt(560, FEET + 80, 1.08, MOM({ eyes: 'wide', mouth: 'o', arms: ['cheek', 'cheek'], lean: wig(lt, 4, 0.04) + 0.04 * Math.sin(lt * 18) * Math.exp(-lt * 2), focus: 'mom', brows: -1 }));
  cbSweat(m.head, m.r, lt);
  say('TÁ BRAVA COMIGO, FILHA?', lt, 0.0, { size: 56 });
});
scene('happyFace', { z1: 1.15, z2: 1.5, ty: 880 }, (p, lt) => {
  setHome();
  const feliz = cue(p, 'feliz');
  const b = personAt(540, FEET + 120 + bounceY(lt, 0.0, 30), 1.2, BIA(5, { eyes: 'open', mouth: lt > feliz - 0.2 ? 'grin' : 'smile', arms: ['front', 'front'], lean: wig(lt, 3, 0.04),
    hold: (x, shY) => cbPuppy(0, shY + 170, 0.5, lt, { tilt: 0.2 + Math.sin(lt * 4) * 0.2 }) }));
  sparkRing(b.head[0], b.head[1], b.r * 1.6, 8, 20);
  cbHearts(b.head[0], b.top, lt, 6);
  cbDefer(() => { const k = inK(lt, feliz - 0.15, 0.3); if (k <= 0) return; ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-0.05 + wig(lt, 6, 0.02)); cbShape(cbP.rr(-250, -62, 500, 124, 30), CB.yellow, { flat: true, shade: 0, lw: 7 }); cbText('CARA FELIZ', 0, 26, 74, { color: CB.line }); cbLine([[0, 66], [0, 150]], { w: 10 }); cbShape(cbP.poly([[-26, 140], [26, 140], [0, 180]]), CB.line, { flat: true, shade: 0, line: false }); ctx.restore(); });
});

// ---------------------------------------------------------------- 8: fractions, the teacher, the note
scene('fraction', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setSchool(['1/2 + 1/4'], { chars: Math.floor(lt * 14), size: 120 });
  setDesks(FEET - 20);
  // she bounces in her seat, hand up, hearts pop from the board
  const b = personAt(540, FEET + 120 + Math.abs(Math.sin(lt * 6)) * -26, 1.0, BIA(8, { eyes: 'open', mouth: 'grin', arms: ['down', 'high'], lean: wig(lt, 6, 0.08) }));
  cbShape(cbP.rr(380, FEET + 60, 320, 40, 10), '#d79b5f', { bb: [FEET + 60, FEET + 100], shade: 6 });
  for (let i = 0; i < 5; i++) { const u = mod(lt * 0.9 + i / 5, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbHeart(300 + i * 120 + Math.sin(u * 6 + i) * 30, 700 - u * 300, 26, '#ff5577'); ctx.restore(); }
  cbSparkle(b.head[0] + 160, b.head[1] - 120, 26 + 8 * Math.sin(lt * 9));
});
scene('teacher', { z1: 1.0, z2: 1.35 }, (p, lt) => {
  setSchool(['1/2 + 1/4 ='], { size: 110 });
  const stop = cue(p, 'meio'), turned = lt > stop;
  // writing… the chalk snaps, she stops mid-sentence and turns round
  const t = personAt(560, FEET + 60, 1.0, PROF({ eyes: turned ? 'wide' : 'happy', mouth: turned ? 'o' : 'smile', arms: turned ? ['down', 'down'] : ['down', 'up'], lean: turned ? 0 : 0.06 + Math.sin(lt * 18) * 0.03, look: turned ? 0 : 1, focus: 'prof' }));
  if (turned) { cbExcl(t.head[0] + 180, t.top, 0.8, lt, stop); for (let i = 0; i < 2; i++) { const u = clamp((lt - stop) / 0.5); cbShape(cbP.rr(700 + i * 40 + u * 80 * (i ? 1 : -1), 640 + u * 500, 40, 18, 6), '#f4f1e6', { flat: true, shade: 0, lw: 3, alpha: 1 - u }); } }
});
scene('teacherAsk', { z1: 1.1, z2: 1.4, ty: 920 }, (p, lt) => {
  setSchool(['1/2 + 1/4 ='], { size: 110 });
  const t = personAt(540, FEET + 80, 1.08, PROF({ eyes: 'open', mouth: 'o', brows: -0.8, arms: ['hip', 'hip'], lean: -0.05 + wig(lt, 3, 0.03), focus: 'prof' }));
  say('ALGUM PROBLEMA?', lt, 0.0);
  personAt(960, FEET + 220, 0.75, BIA(8, { eyes: 'open', mouth: 'smile', arms: ['down', 'down'], focus: null }));
});
scene('note', { z1: 1.0, z2: 1.25, ty: 1060 }, (p, lt) => {
  setHome();
  // the note flies in, unfolds, the word ATITUDE gets underlined twice; mom reads it with raised brows
  const m = personAt(540, FEET + 110, 1.0, MOM({ eyes: 'wide', mouth: 'flat', brows: -0.9, arms: ['front', 'front'], focus: 'mom' }));
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.35), sob = cue(p, 'atitude');
    ctx.save(); ctx.translate(540 + (1 - k) * 600, 560 - (1 - k) * 200); ctx.rotate(-0.08 + (1 - k) * 1.2 + wig(lt, 4, 0.02)); ctx.scale(Math.max(0.01, k), Math.max(0.01, k));
    ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; ctx.fillStyle = '#fffdf2'; ctx.fillRect(-330, -200, 660, 400); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.strokeRect(-330, -200, 660, 400);
    for (let i = 0; i < 5; i++) cbLine([[-290, -110 + i * 66], [290, -110 + i * 66]], { w: 3, c: 'rgba(90,140,210,0.4)' });
    cbText('BILHETE DA ESCOLA', 0, -130, 40, { color: '#7a6e64' });
    cbText('Sobre a sua', 0, -30, 62, { color: CB.line });
    if (lt > sob - 0.15) { const k2 = inK(lt, sob - 0.15, 0.25); ctx.save(); ctx.scale(k2, k2); cbText('ATITUDE', 0, 100, 110, { color: CB.red }); ctx.restore(); }
    const u = clamp((lt - sob) / 0.4); if (u > 0) { cbLine([[-220, 128], [-220 + 440 * u, 122]], { w: 9, c: CB.red }); cbLine([[-200, 150], [-200 + 400 * clamp(u * 1.5 - 0.5), 146]], { w: 7, c: CB.red }); }
    ctx.restore();
  });
});

// ---------------------------------------------------------------- 11: picture day
scene('photoDay', { z1: 1.0, z2: 1.3 }, (p, lt) => {
  setPhotoStudio();
  const fl = mod(lt, 0.9) < 0.12 ? 1 - mod(lt, 0.9) / 0.12 : 0;
  personAt(560, FEET + 60, 0.95, BIA(11, { eyes: 'open', mouth: 'smile', arms: ['hip', 'hip'], lean: wig(lt, 2, 0.03) }));
  cbCamera(200, FEET - 300, 0.7, { tripod: true, flash: fl, rot: wig(lt, 2, 0.03) });
  if (fl > 0) flashOver(0, 0, 1, 0.6 * fl);
});
scene('capricha', { z1: 1.15, z2: 1.5, ty: 880 }, (p, lt) => {
  setPhotoStudio();
  // she gives it everything: the biggest grin… under the same brows. Sparkles, a camera flash every 0.5 s
  const b = personAt(540, FEET + 120 + bounceY(lt, 0.0, 26), 1.15, BIA(11, { eyes: 'open', mouth: 'shout', arms: ['cheek', 'cheek'], lean: wig(lt, 10, 0.04), blush: 1 }));
  sparkRing(b.head[0], b.head[1], b.r * 1.7, 10, 26);
  if (mod(lt, 0.5) < 0.08) flashOver(0, 0, 1, 0.55);
  cbDefer(() => bigText('CAPRICHOU!', 540, 500, 96, inK(lt, 0.1, 0.3), { color: CB.yellow, rot: -0.05 }));
});
scene('photogLower', { z1: 1.0, z2: 1.35, ty: 950 }, (p, lt) => {
  setPhotoStudio();
  const low = clamp((lt - 0.2) / 1.0);
  const f = personAt(540, FEET + 90, 1.05, FOTO({ eyes: 'open', mouth: 'wavy', brows: -0.8, arms: ['front', 'front'], focus: 'foto', lean: wig(lt, 2, 0.03) }));
  cbCamera(540, f.chest - 60 + EZ.io(low) * 260, 0.62, { rot: EZ.io(low) * 0.35 });
  cbSweat(f.head, f.r, lt);
});
scene('neutra', { z1: 1.1, z2: 1.4, ty: 920 }, (p, lt) => {
  setPhotoStudio();
  const f = personAt(540, FEET + 90, 1.08, FOTO({ eyes: 'open', mouth: 'grin', brows: -0.6, arms: ['front', 'wave'], focus: 'foto', lean: wig(lt, 3, 0.04) }));
  cbCamera(470, f.chest + 200, 0.5, { rot: 0.5 });
  cbSweat(f.head, f.r, lt);
  say('VAMOS FAZER UMA NEUTRA?', lt, 0.0, { size: 52 });
});
function setPhotoStudio() {
  cbRoom('#e9e2d6', '#a8815c', FLOOR, { floorPattern: 'boards' });
  const g = ctx.createRadialGradient(540, 700, 60, 540, 700, 760); g.addColorStop(0, '#8fb6f0'); g.addColorStop(1, '#3f68b8');
  cbShape(cbP.rr(120, 160, 840, 1110, 10), g, { flat: true, shade: 0, lw: 6 });
  ctx.fillStyle = 'rgba(255,255,255,0.07)'; const R = RNG('bk'); for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(R.r(140, 940), R.r(180, 1240), R.r(30, 80), 0, TAU); ctx.fill(); }
  cbShape(cbP.rr(90, 130, 900, 44, 14), '#6b4a30', { bb: [130, 174], shade: 4 });
  for (const [x, d] of [[-40, 1], [1120, -1]]) { cbLine([[x, FEET], [x, 560]], { w: 12, c: '#3a3f48' }); ctx.save(); ctx.translate(x, 500); ctx.rotate(d * 0.4); cbShape(cbP.rr(-100, -80, 200, 160, 14), '#fffdf4', { bb: [-80, 80], shade: 6 }); ctx.restore(); }
}

// ---------------------------------------------------------------- 14: new school, alone, the friend
function setLunch() {
  cbRoom('#cfeee0', '#e9e3d4', FLOOR, { pattern: 'tiles', tileFrom: 600, floorPattern: 'checker' });
  for (const wx of [140, 620]) cbWindow(wx, 260, 320, 240, (x, y, w, h) => cbClouds(x, y, w, h, 'lw' + wx));
  cbShape(cbP.ell(960, 210, 46, 46), '#ffffff', { bb: [164, 256], shade: 5 }); cbLine([[960, 210], [960, 182]], { w: 5 }); cbLine([[960, 210], [960 + Math.cos(TT * 2) * 22, 210 + Math.sin(TT * 2) * 22]], { w: 5 });
}
scene('newSchool', { z1: 1.0, z2: 1.25 }, (p, lt) => {
  setLockers({ c: '#ff7a59' });
  // she walks in with her backpack; everybody in the corridor stops and stares
  const x = lerp(320, 540, EZ.o3(clamp(lt / 0.45)));
  personAt(x, FEET + 70 + walkY(lt, 2.4, 16), 1.0, BIA(14, { eyes: 'open', mouth: 'smile', arms: ['down', 'down'], lean: wig(lt, 7.5, 0.04) }));
  for (const [kx, i, fl] of [[140, 0, false], [930, 1, true]]) personAt(kx, FEET + 30, 0.8, KID(i, { age: 'teen', eyes: lt > 0.5 ? 'wide' : 'open', mouth: lt > 0.5 ? 'o' : 'smile', arms: ['down', 'down'], look: fl ? -1 : 1 }));
});
scene('alone', { z1: 1.0, z2: 1.3 }, (p, lt) => {
  setLunch();
  // the busy table at the back laughs; she eats alone; a tumbleweed rolls past
  for (let i = 0; i < 4; i++) personAt(160 + i * 250, FLOOR + 60 + Math.abs(Math.sin(lt * 6 + i)) * -14, 0.55, KID(i, { age: 'teen', eyes: 'happy', mouth: 'grin', arms: [i % 2 ? 'up' : 'down', 'down'], key: 'bk' + i }));
  cbTable(FLOOR + 40, 40, 1040, '#b9c7d6');
  const b = personAt(540, FEET + 150, 1.0, BIA(14, { eyes: 'open', mouth: 'flat', arms: ['front', 'front'], lean: wig(lt, 1.5, 0.02) }));
  cbTable(FEET + 30, 260, 820, '#d79b5f');
  cbPlate(540, FEET + 20, 1.0, 'rice');
  const tw = mod(lt * 420, 1600) - 300; cbTumbleweed(tw, FEET + 60 - Math.abs(Math.sin(lt * 6)) * 50, 60, lt * 6);
  // the month passes: a calendar flips its pages (from "mês")
  const mes = cue(p, 'mês'); if (lt > mes - 0.3) cbDefer(() => { const k = inK(lt, mes - 0.3, 0.25), day = Math.min(30, 1 + Math.floor((lt - mes + 0.3) * 30)); ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); cbCal(0, 0, 0.75, 'POR UM MÊS', day, { rot: -0.05 }); ctx.restore(); });
});
scene('friend', { z1: 1.0, z2: 1.3, closeKey: 'amiga' }, (p, lt) => {
  setLunch();
  const sit = fadeK(lt, 0.0, 0.5);
  personAt(360, FEET + 150, 1.0, BIA(14, { eyes: 'open', mouth: 'smile', arms: ['front', 'front'], focus: p.setup % 2 === 0 ? null : 'bia' }));
  personAt(lerp(960, 740, sit), FEET + 140 + (sit < 1 ? walkY(lt, 3, 20) : 0), 1.0, AMIGA({ eyes: 'happy', mouth: 'grin', arms: ['front', 'wave'], lean: wig(lt, 6, 0.05), focus: 'amiga' }));
  cbTable(FEET + 30, 160, 920, '#d79b5f'); cbPlate(360, FEET + 20, 0.9); cbPlate(740, FEET + 20, 0.9, 'chicken');
  if (sit >= 1) cbHearts(560, 700, lt - 0.5, 4);
});
scene('friendSays', { z1: 1.1, z2: 1.4, ty: 920 }, (p, lt) => {
  setLunch();
  const a = personAt(560, FEET + 150, 1.08, AMIGA({ eyes: 'happy', mouth: 'grin', arms: ['cheek', 'hip'], lean: Math.sin(lt * 14) * 0.05, focus: 'amiga' }));
  cbTable(FEET + 30, 160, 920, '#d79b5f');
  say('EU MORRIA DE MEDO DE VOCÊ.', lt, 0.0, { size: 50 });
  for (let i = 0; i < 3; i++) { const u = mod(lt * 1.3 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('HA', a.head[0] + 220 + i * 30, a.head[1] - 60 - u * 160, 54, { color: CB.yellow, stroke: 10 }); ctx.restore(); }
});
scene('friendAsk', { z1: 1.05, z2: 1.35, ty: 920 }, (p, lt) => {
  setLunch();
  const tá = cue(p, 'Tá');
  personAt(300, FEET + 160, 0.9, BIA(14, { eyes: 'open', mouth: 'smile', arms: ['front', 'front'], focus: null }));
  const a = personAt(600, FEET + 150, 1.05, AMIGA({ eyes: lt > tá ? 'wide' : 'open', mouth: lt > tá ? 'o' : 'smile', brows: lt > tá ? -0.9 : 0, arms: lt > tá ? ['cheek', 'cheek'] : ['front', 'front'], lean: -0.08, look: -1, focus: 'amiga' }));
  if (lt > tá) cbSweat(a.head, a.r, lt);
  cbTable(FEET + 30, 120, 960, '#d79b5f');
  say('TÁ BRAVA COMIGO?', lt, tá);
});
// ---------------------------------------------------------------- the comment call
scene('squad', { z1: 1.0, z2: 1.3, ty: 940 }, (p, lt) => {
  setUK();
  // the whole group jumps for the photo… she stands in the middle with the brava face
  const xs = [150, 340, 540, 740, 930];
  xs.forEach((x, i) => {
    if (i === 2) personAt(x, FEET + 120 + bounceY(lt, 0.25, 30), 0.92, BIA(17, { eyes: 'open', mouth: 'smile', arms: ['down', 'down'] }));
    else personAt(x, FEET + 80 + Math.abs(Math.sin(lt * 6 + i)) * -40, 0.82, GUEST(i, { age: 'teen', eyes: 'happy', mouth: 'grin', arms: [i % 2 ? 'up' : 'wave', i % 2 ? 'wave' : 'up'], key: 'sq' + i, lean: wig(lt + i, 8, 0.06) }));
  });
  const k = inK(lt, 0.1, 0.25); if (k > 0) { ctx.save(); ctx.strokeStyle = CB.yellow; ctx.lineWidth = 12; ctx.setLineDash([26, 16]); ctx.lineDashOffset = -lt * 120; ctx.beginPath(); ctx.ellipse(540, FEET - 260, 190 * k, 300 * k, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  cbConfetti('sq', 30);
});
scene('comment', { z1: 1.0, z2: 1.25, ty: 1060 }, (p, lt) => {
  setBedroom();
  personAt(540, FEET + 120 + bounceY(lt, 0.0, 20), 0.95, BIA(17, { eyes: 'open', mouth: 'smile', arms: ['down', 'wave'] }));
  // a comment box types her name; a heart counter climbs
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.3); ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); ctx.rotate(-0.02);
    ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-430, -150, 860, 300, 34); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke();
    cbText('COMENTA O NOME DELA', 0, -70, 56, { color: CB.line });
    cbShape(cbP.rr(-380, -20, 760, 110, 55), '#f1f3f6', { flat: true, shade: 0, lw: 4 });
    const name = '@a_brava_da_turma', n = Math.floor(clamp((lt - 0.3) / 1.0) * name.length);
    cbText(name.slice(0, n) + (mod(lt, 0.5) < 0.25 ? '|' : ''), -340, 55, 52, { color: '#fe2c55', align: 'left' });
    ctx.restore();
    const kk = inK(lt, 0.9, 0.3); if (kk > 0) { ctx.save(); ctx.translate(890, 760 + Math.sin(lt * 6) * 10); ctx.scale(kk, kk); cbHeart(0, 0, 60, '#fe2c55'); cbText(String(Math.floor(clamp((lt - 0.9) / 1.2) * 999)), 0, 120, 52, { color: '#fff', stroke: 10 }); ctx.restore(); }
    for (let i = 0; i < 3; i++) { const u = mod(lt * 1.6 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.translate(540, 760 + u * 120); cbShape(cbP.poly([[-40, 0], [40, 0], [0, 50]]), CB.yellow, { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  });
});

// ---------------------------------------------------------------- 17: ice-cream shop
function setShop() {
  cbRoom('#ffe1ec', '#f4ece0', FLOOR, { pattern: 'stripes', floorPattern: 'checker' });
  for (let i = 0; i < 14; i++) { const x = -60 + i * 90; cbShape(cbP.rr(x, 120, 90, 90, 0), i % 2 ? '#ffffff' : '#ff5f8f', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(x + 45, 210, 45, 30), i % 2 ? '#ffffff' : '#ff5f8f', { flat: true, shade: 0, lw: 4 }); }
  for (let i = 0; i < 5; i++) cbIceCream(150 + i * 195, 560, 0.75, [CB.pink, CB.mint, CB.yellow, '#b89cff', '#ffb36b'][i], { c2: [CB.mint, CB.pink, '#b89cff', CB.yellow, CB.mint][i] });
}
function counter(y = FEET - 40) {
  cbShape(cbP.rr(-60, y, W + 120, 300, 12), '#ffffff', { bb: [y, y + 300], shade: 8 });
  cbShape(cbP.rr(-60, y - 30, W + 120, 40, 10), '#ff5f8f', { bb: [y - 30, y + 10], shade: 4 });
  for (let i = 0; i < 5; i++) { cbShape(cbP.rr(30 + i * 210, y + 30, 180, 110, 12), '#e1f5ff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(120 + i * 210, y + 80, 70, 30), [CB.pink, CB.mint, CB.yellow, '#b89cff', '#ffb36b'][i], { flat: true, shade: 0, lw: 3 }); }
}
const CAP = (o) => ({ ...o, hold: o.hold });
function capOn(b) { const [hx, hy] = b.head, r = b.r; cbShape(cbP.ell(hx, hy - r * 0.62, r * 1.02, r * 0.55), '#ff5f8f', { bb: [hy - r * 1.2, hy - r * 0.3], shade: 6 }); cbShape(cbP.ell(hx + r * 0.5, hy - r * 0.45, r * 0.7, r * 0.16), '#e0407a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(hx, hy - r * 1.12, r * 0.14, r * 0.14), '#ffffff', { flat: true, shade: 0, lw: 3 }); }
scene('shop', { z1: 1.0, z2: 1.3 }, (p, lt) => {
  setShop();
  // first day at the job: she scoops, the scoop pops onto the cone
  const b = personAt(540, FEET + 20, 1.0, BIA(17, { eyes: 'open', mouth: 'smile', arms: ['front', 'up'], lean: wig(lt, 5, 0.04), top: { type: 'shirt', color: '#ff9fb5' } }));
  capOn(b);
  counter();
  const u = mod(lt, 0.9) / 0.9; cbScoop(700, FEET - 120 - Math.sin(u * Math.PI) * 140, 0.6, [CB.mint, CB.pink, CB.yellow][Math.floor(lt / 0.9) % 3]);
  cbIceCream(700, FEET - 10, 0.7, CB.pink, { noScoop: true });
  cbDefer(() => { const k = inK(lt, cue(p, 'sorveteria') - 0.1, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 500); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-280, -60, 560, 120, 60), '#ff5f8f', { flat: true, shade: 0, lw: 7 }); cbText('SORVETERIA', 0, 24, 70, { color: '#fff' }); ctx.restore(); } });
});
scene('quiet', { z1: 1.15, z2: 1.45, ty: 880 }, (p, lt) => {
  setShop();
  // close on her: she does nothing, the mouth stays shut — dots appear one by one
  const b = personAt(540, FEET + 60, 1.12, BIA(17, { eyes: 'open', mouth: 'flat', arms: ['front', 'front'], lean: wig(lt, 1.5, 0.02), top: { type: 'shirt', color: '#ff9fb5' } }));
  capOn(b); counter(FEET + 20);
  for (let i = 0; i < 3; i++) if (lt > 0.25 + i * 0.25) cbShape(cbP.ell(b.head[0] + 170 + i * 46, b.head[1] - b.r * 0.4 + bounceY(lt, 0.25 + i * 0.25, 20), 14, 14), '#ffffff', { flat: true, shade: 0, lw: 4 });
});
scene('customer', { z1: 1.05, z2: 1.35, ty: 900 }, (p, lt) => {
  setShop();
  const c = personAt(560, FEET + 160, 1.1, CLIENTE({ eyes: 'open', mouth: 'shout', brows: -1, arms: ['hip', 'point'], lean: 0.05 + Math.sin(lt * 20) * 0.03, focus: 'cli', red: 0.3 }));
  angerMark(c.head[0] - c.r * 1.0, c.head[1] - c.r * 0.9, 0.9, lt);
  say('CHAMA O GERENTE!', lt, cue(p, 'cliente') - 0.1);
});
scene('manager', { z1: 1.05, z2: 1.35, ty: 920 }, (p, lt) => {
  setShop();
  const sorri = cue(p, 'Sorri');
  const g = personAt(lerp(1150, 560, EZ.o3(clamp(lt / 0.5))), FEET + 60 + (lt < 0.5 ? walkY(lt, 3, 20) : 0), 1.05, GERENTE({ eyes: 'happy', mouth: 'grin', arms: lt > sorri ? ['hip', 'high'] : ['down', 'wave'], lean: wig(lt, 4, 0.04), focus: 'ger' }));
  counter(FEET + 80);
  if (lt > sorri) { say('SORRI MAIS!', lt, sorri, { size: 66 }); sparkRing(g.head[0], g.head[1], g.r * 1.5, 6, 18); }
});
scene('smileMore', { z1: 1.15, z2: 1.5, ty: 880 }, (p, lt) => {
  setShop();
  // the smile stretches wider and wider — the brows stay where they are; an eye twitch
  const b = personAt(540, FEET + 120, 1.18, BIA(17, { eyes: 'open', mouth: 'shout', arms: ['cheek', 'cheek'], lean: Math.sin(lt * 30) * 0.015, blush: 0.8, top: { type: 'shirt', color: '#ff9fb5' } }));
  capOn(b);
  for (let i = 0; i < 3; i++) cbLine([[b.head[0] + b.r * 1.15, b.head[1] - 40 + i * 40], [b.head[0] + b.r * 1.45 + Math.sin(lt * 40) * 6, b.head[1] - 60 + i * 50]], { w: 6, c: '#fff' });
  sparkRing(b.head[0], b.head[1], b.r * 1.6, 8, 18);
});
scene('kidCry', { z1: 1.05, z2: 1.35, ty: 940 }, (p, lt) => {
  setShop();
  counter(FEET + 160);
  // the scoop falls off the cone… and the kid wails, tears flying
  const fall = clamp((lt - 0.1) / 0.4);
  const k = personAt(540, FEET + 120, 1.15, MENINO({ eyes: 'closed', mouth: 'shout', brows: -1, arms: ['front', 'up'], lean: Math.sin(lt * 16) * 0.05, focus: 'kid' }));
  cbIceCream(700, k.chest - 60, 0.6, CB.pink, { noScoop: true, rot: 0.3 });
  cbScoop(720 + fall * 40, k.chest - 200 + fall * fall * 520, 0.55, CB.pink);
  for (let i = 0; i < 8; i++) { const u = mod(lt * 2 + i / 8, 1), sx = i % 2 ? 1 : -1; ctx.save(); ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(k.head[0] + sx * (k.r * 0.4 + u * 220), k.head[1] + u * 160 - Math.sin(u * Math.PI) * 120, 12, 16, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  cbDefer(() => bigText('BUÁÁÁ!', 540, 520, 110, inK(lt, 0.2, 0.25), { color: '#5bc0ff', rot: Math.sin(lt * 20) * 0.04 }));
});

// ---------------------------------------------------------------- 26: the wedding
function setGarden() { setOutside(); cbArch(540, FLOOR + 120, 1.0); for (let i = 0; i < 18; i++) { const R = RNG('pet', i); const x = mod(R.r(0, W) + TT * 40 * R.r(0.5, 1.2), W + 100) - 50, y = mod(R.r(0, H) + TT * 90, H); cbShape(cbP.ell(x, y, 10, 6, TT * 2 + i), i % 2 ? CB.pink : '#ffffff', { flat: true, shade: 0, lw: 2 }); } }
scene('wedding', { z1: 1.0, z2: 1.3 }, (p, lt) => {
  setGarden();
  const n = personAt(400, FEET + 60 + bounceY(lt, 0.1, 30), 0.95, NOIVA({ eyes: 'happy', mouth: 'grin', arms: ['high', 'down'], focus: 'noiva' }));
  cbCrown(n.head, n.r);
  personAt(690, FEET + 80, 0.95, BIA(26, { eyes: 'teary', mouth: 'smile', arms: ['cheek', 'down'], top: { type: 'dress', color: '#b89cff' }, lean: wig(lt, 3, 0.04) }));
  cbConfetti('wed', 50);
});
scene('priest', { z1: 1.05, z2: 1.35, ty: 920 }, (p, lt) => {
  setGarden();
  const pr = personAt(540, FEET + 70, 1.05, PADRE({ eyes: 'open', mouth: 'o', brows: 0.4, arms: ['front', 'front'], focus: 'padre', lean: wig(lt, 2, 0.03) }));
  cbShape(cbP.rr(510, pr.chest - 80, 60, 26, 6), '#ffffff', { flat: true, shade: 0, lw: 3 });
  ctx.save(); ctx.translate(540, pr.chest + 60); ctx.rotate(wig(lt, 3, 0.05)); cbShape(cbP.rr(-90, -60, 180, 120, 10), '#7a2c2c', { bb: [-60, 60], shade: 6 }); cbLine([[0, -60], [0, 60]], { w: 5, c: '#f4e1a6' }); ctx.restore();
  say('ALGUÉM SE OPÕE?', lt, cue(p, 'alguém') - 0.1);
});
scene('turn', { z1: 1.0, z2: 1.2, ty: 900 }, (p, lt) => {
  setGarden();
  // three rows of guests: their heads whip round to the camera (to you), one row after the other
  [[FLOOR + 40, 0.55, 6, 0.0], [FLOOR + 200, 0.68, 5, 0.12], [FLOOR + 400, 0.82, 4, 0.24]].forEach(([y, s, n, d], r) => {
    const turned = lt > 0.1 + d;
    for (let i = 0; i < n; i++) { const x = 540 + (i - (n - 1) / 2) * 1000 / n;
      personAt(x, y + (turned ? bounceY(lt, 0.1 + d, 16) : 0), s, GUEST(i + r * 2, { eyes: turned ? 'wide' : 'closed', mouth: turned ? 'o' : 'smile', brows: turned ? 0.6 : 0, look: turned ? 0 : (i % 2 ? 1.2 : -1.2), arms: ['down', 'down'], key: 'gu' + r + i, focus: r === 2 && (i === 1 || i === 2) ? 'guest' : null })); }
    cbShape(cbP.rr(-60, y - 10, W + 120, 30, 10), '#ffffff', { bb: [y - 10, y + 20], shade: 4 });
  });
  if (lt > 0.1 && lt < 0.6) for (let i = 0; i < 6; i++) cbLine([[100 + i * 180, 700], [140 + i * 180, 620]], { w: 8, c: 'rgba(255,255,255,0.85)' });
});
scene('bride', { z1: 1.1, z2: 1.4, ty: 920 }, (p, lt) => {
  setGarden();
  const tá = cue(p, 'Tá');
  const n = personAt(540, FEET + 90, 1.08, NOIVA({ eyes: lt > tá ? 'wide' : 'open', mouth: lt > tá ? 'o' : 'smile', brows: lt > tá ? -0.9 : 0, arms: lt > tá ? ['cheek', 'cheek'] : ['front', 'front'], lean: wig(lt, 4, 0.04), focus: 'noiva', look: lt < tá ? -1 : 0 }));
  cbCrown(n.head, n.r);
  if (lt > tá) cbSweat(n.head, n.r, lt);
  say('TÁ BRAVA COMIGO?', lt, tá);
});

// ---------------------------------------------------------------- the research
function setNight() {
  cbRoom('#4a4f8f', '#5a4466', FLOOR, { pattern: 'dots', floorPattern: 'boards' });
  cbWindow(120, 240, 340, 300, (x, y, w, h) => { ctx.fillStyle = '#16204a'; ctx.fillRect(x, y, w, h); cbShape(cbP.ell(x + w * 0.7, y + h * 0.3, 40, 40), '#fff4c2', { flat: true, shade: 0, line: false }); const R = RNG('st'); ctx.fillStyle = '#fff'; for (let i = 0; i < 20; i++) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(TT * 3 + i); ctx.beginPath(); ctx.arc(x + R.r(0, w), y + R.r(0, h), 2.5, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }, { sky: '#16204a', sky2: '#2b3470' });
}
scene('night', { z1: 1.0, z2: 1.3, ty: 900 }, (p, lt) => {
  setNight();
  const b = personAt(540, FEET + 60, 1.0, BIA(26, { eyes: 'open', mouth: 'flat', arms: ['front', 'front'], lean: wig(lt, 1.2, 0.02) }));
  cbTable(FEET - 140, 160, 920, '#8a6143');
  cbLaptop(540, FEET - 140, 0.9, { screen: () => { ctx.fillStyle = '#eef4ff'; ctx.fillRect(-150, -95, 300, 190); cbShape(cbP.rr(-130, -70, 260, 36, 18), '#ffffff', { flat: true, shade: 0, lw: 3 }); const q = 'por que eu pareço brava?'; cbText(q.slice(0, Math.floor(lt * 16)), -116, -44, 20, { color: CB.line, align: 'left' }); } });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, b.head[1] + 60, 360, '#8fc8ff', 0.5 + 0.1 * Math.sin(lt * 9)); ctx.restore();
  for (let i = 0; i < 4; i++) if (mod(lt * 7 + i, 4) < 0.6) cbText(['tac', 'tic'][i % 2], 400 + i * 90, FEET - 300 - i * 20, 36, { color: '#fff', stroke: 8 });
});
scene('fact01', { z1: 1.0, ty: 1060 }, (p, lt) => {
  setNight(); cbTable(FEET + 40, 60, 1020, '#8a6143');
  // a stopwatch: the hand flicks round one tenth of a second; faces flash past being judged
  const ang = clamp((lt - 0.2) / 0.5) * TAU * 0.1 * 10;
  cbStopwatch(540, 1000, 1.25, ang); if (globalThis.FOCUS) { const m = ctx.getTransform(); FOCUS.push({ key: 'watch', x: m.a * 540 + m.e, y: m.d * 1000 + m.f, r: 140 * m.a }); }
  for (let i = 0; i < 6; i++) { const u = mod(lt * 1.5 + i / 6, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); cbHead(lerp(-120, 1200, u), 1350 + (i % 2) * 40, 56, { skin: [CB.skin.light, CB.skin.tan, CB.skin.brown][i % 3], hair: GUESTS[i].hair, eyes: 'open', mouth: 'flat', key: 'jf' + i }); cbText(i % 2 ? '✓' : '✗', lerp(-120, 1200, u), 1240, 56, { color: i % 2 ? '#3fbf6a' : CB.red, stroke: 8 }); ctx.restore(); }
  cbCard([{ text: '0,1 SEGUNDO', size: 96, color: CB.red }, { text: 'pra julgar um rosto', size: 46 }, { text: 'Willis & Todorov · Psychological Science, 2006', size: 24, color: '#8a7f75', weight: 700 }], 540, 520, { t: p.base + 0.15 });
});
scene('brows', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setBathroom();
  const b = personAt(540, FEET + 260, 1.35, BIA(26, { eyes: 'open', mouth: 'flat', arms: ['down', 'down'], lean: wig(lt, 1, 0.01) }));
  // a red marker circles the brows, then the card
  const u = clamp((lt - 0.15) / 0.5);
  if (u > 0) { ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = CB.red; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(b.head[0], b.head[1] - b.r * 0.2, b.r * 0.85, b.r * 0.32, -0.05, -Math.PI / 2, -Math.PI / 2 + TAU * u); ctx.stroke(); ctx.restore(); }
  const ra = cue(p, 'raiva');
  if (lt > ra - 0.2) cbCard([{ text: '= RAIVA', size: 104, color: CB.red }, { text: 'sobrancelha baixa, em repouso', size: 44 }, { text: 'Said, Sebe & Todorov · Emotion, 2009', size: 24, color: '#8a7f75', weight: 700 }], 540, 500, { t: p.base + ra - 0.2 });
  else { const k = inK(lt, 0.2, 0.3); cbDefer(() => bigText('SOBRANCELHA BAIXA', 540, 500, 76, k, { color: '#fff', rot: -0.03 })); }
});
scene('computer', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setNight();
  cbTable(FEET - 40, 60, 1020, '#8a6143');
  cbLaptop(540, FEET - 40, 2.0, { screen: () => {
    ctx.fillStyle = '#eef4ff'; ctx.fillRect(-150, -95, 300, 190);
    cbHead(-60, 10, 56, { skin: HERO_SKIN, hair: { style: 'puffs', color: HERO_HAIR }, eyes: 'open', mouth: 'flat', rbf: 1, key: 'scan' });
    const sy = -95 + mod(lt * 220, 190); ctx.fillStyle = 'rgba(224,64,58,0.3)'; ctx.fillRect(-150, sy, 300, 8);
    ctx.save(); ctx.setLineDash([10, 6]); ctx.lineWidth = 4; ctx.strokeStyle = CB.red; ctx.strokeRect(-130, -70, 140, 150); ctx.restore();
    cbShape(cbP.rr(30, -50, 110, 90, 10), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbText('RAIVA', 85, -18, 22, { color: CB.line }); cbText(Math.round(87 * clamp((lt - 0.2) / 0.6)) + '%', 85, 26, 38, { color: CB.red });
  } });
  const fp = [540, FEET - 40 - 220]; if (globalThis.FOCUS) { const m = ctx.getTransform(); FOCUS.push({ key: 'screen', x: m.a * fp[0] + m.e, y: m.d * fp[1] + m.f, r: 150 * m.a }); }
  if (lt > 0.8) cbExcl(900, 520, 0.8, lt, 0.8);
});

// ---------------------------------------------------------------- Brazil: "cara de poucos amigos"… but many
function setBrazil() {   // a Brazilian beach promenade: sea, sugarloaf hill, palms, flags, the wavy black-and-white sidewalk
  const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#d6f2ff'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, 900);
  cbShape(cbP.ell(860, 260, 70, 70), '#ffe25e', { bb: [190, 330], shade: 6, rim: false });
  cbShape(cbP.smooth([[-100, 720], [120, 560], [260, 420], [360, 470], [430, 720]]), '#5c8f63', { bb: [420, 720], shade: 10 });   // the hill
  cbShape(cbP.smooth([[600, 720], [700, 600], [820, 640], [1000, 560], [1180, 720]]), '#6fa274', { bb: [560, 720], shade: 8 });
  const sg = ctx.createLinearGradient(0, 700, 0, 860); sg.addColorStop(0, '#2fa6d9'); sg.addColorStop(1, '#5ccfe6'); ctx.fillStyle = sg; ctx.fillRect(-200, 700, W + 400, 160);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let x = -200; x < W + 200; x += 20) ctx.lineTo(x, 740 + i * 30 + Math.sin(x * 0.03 + TT * 2 + i) * 6); ctx.stroke(); }
  ctx.fillStyle = '#f6e3b4'; ctx.fillRect(-200, 860, W + 400, 200);   // sand
  // the promenade: black and white waves
  ctx.fillStyle = '#f7f3ea'; ctx.fillRect(-200, 1060, W + 400, H);
  ctx.fillStyle = '#2e2a2a'; for (let r = 0; r < 9; r++) { const y0 = 1080 + r * 110; ctx.beginPath(); ctx.moveTo(-200, y0); for (let x = -200; x <= W + 200; x += 10) ctx.lineTo(x, y0 + Math.sin(x * 0.012 + r) * 30); for (let x = W + 200; x >= -200; x -= 10) ctx.lineTo(x, y0 + 40 + Math.sin(x * 0.012 + r) * 30); ctx.fill(); }
  for (const px of [60, 1010]) { cbShape(cbP.rr(px - 14, 520, 28, 560, 10), '#a8754f', { bb: [520, 1080], shade: 5 }); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.55 + Math.sin(TT * 2 + i) * 0.05; cbShape(cbP.ell(px + Math.cos(a) * 110, 520 + Math.sin(a) * 60, 120, 26, a), '#3f9a5a', { flat: true, shade: 0, lw: 4 }); } }
  cbBunting(-20, 180, W + 40, 'br');
}
scene('brazil', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setBrazil();
  const b = personAt(540, FEET + 120 + bounceY(lt, 0.0, 30), 1.05, BIA(26, { eyes: 'open', mouth: 'flat', arms: ['hip', 'hip'], lean: wig(lt, 2, 0.03) }));
  cbFlagBR(130, 420, 0.7);
  cbDefer(() => { const k = inK(lt, 0.05, 0.3); ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); cbShape(cbP.rr(-230, -50, 460, 100, 50), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbText('NO BRASIL', 0, 20, 60, { color: '#1f9a4a' }); ctx.restore(); });
});
scene('poucos', { z1: 1.05, z2: 1.35, ty: 980 }, (p, lt) => {
  setBrazil();
  // a single lonely friend waves from the side…
  personAt(540, FEET + 120, 1.05, BIA(26, { eyes: 'open', mouth: 'flat', arms: ['hip', 'hip'] }));
  personAt(950, FEET + 150, 0.7, GUEST(3, { eyes: 'happy', mouth: 'smile', arms: ['down', 'wave'], key: 'lone' }));
  cbDefer(() => { bigText('CARA DE', 540, 420, 100, inK(lt, 0.0, 0.3), { color: '#fff', rot: -0.03 }); bigText('POUCOS AMIGOS', 540 + shake(lt, cue(p, 'amigos'), 8), 540, 100, inK(lt, cue(p, 'poucos') - 0.1, 0.3), { color: CB.yellow, rot: 0.02 }); });
});
scene('many', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setBrazil();
  // …then friends pour in from both sides and hug her
  const ring = [[200, FEET + 60, 0.85], [880, FEET + 60, 0.85], [330, FEET + 170, 0.92], [750, FEET + 170, 0.92], [80, FEET + 190, 0.92], [1000, FEET + 190, 0.92]];
  ring.forEach(([x, y, s], i) => { const u = EZ.back(clamp((lt - 0.05 - i * 0.07) / 0.35)), sx = x < 540 ? -1 : 1; personAt(lerp(x + sx * 600, x, u), y + Math.abs(Math.sin(lt * 7 + i)) * -30, s, GUEST(i, { eyes: 'happy', mouth: 'grin', arms: [i % 2 ? 'up' : 'hug', i % 2 ? 'hug' : 'up'], key: 'mf' + i })); });
  personAt(540, FEET + 230, 1.0, BIA(26, { eyes: 'open', mouth: 'grin', arms: ['up', 'up'], lean: wig(lt, 6, 0.05) }));
  cbConfetti('many', 80);
  cbDefer(() => bigText('VÁRIOS!', 540, 480, 130, inK(lt, cue(p, 'vários') - 0.1, 0.3), { color: CB.yellow, rot: -0.04 + wig(lt, 8, 0.02) }));
});

// ---------------------------------------------------------------- the share call
scene('share', { z1: 1.0, z2: 1.15, ty: 960 }, (p, lt) => {
  setBedroom();
  const manda = cue(p, 'manda'), sent = lt > manda + 0.35;
  // a hand holds the phone: the share sheet, her friend's angry-looking avatar gets picked, the plane flies
  const py = 980 + Math.sin(lt * 2) * 8;
  cbShape(cbP.ell(600, py + 380, 200, 140), HERO_SKIN, { bb: [py + 240, py + 520], shade: 8 });
  cbPhone(540, py, 3.2, { screen: () => {
    ctx.fillStyle = '#fffaf0'; ctx.fillRect(-60, -120, 120, 240);
    ctx.fillStyle = '#ffe3cf'; ctx.fillRect(-52, -110, 104, 96); cbHead(0, -58, 30, { skin: HERO_SKIN, hair: { style: 'puffs', color: HERO_HAIR }, eyes: 'open', mouth: 'flat', rbf: 1, key: 'th' });
    cbText('Enviar para', 0, 8, 12, { color: CB.line });
    for (let i = 0; i < 4; i++) { const x = -42 + i * 28, sel = i === 2; cbHead(x, 34, 11, { skin: [CB.skin.light, CB.skin.tan, CB.skin.tan, CB.skin.brown][i], hair: GUESTS[i].hair, eyes: 'open', mouth: 'smile', rbf: sel ? 1 : 0, key: 'av' + i });
      if (sel && lt > manda - 0.2) { ctx.save(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fe2c55'; ctx.beginPath(); ctx.arc(x, 34, 15, 0, TAU); ctx.stroke(); ctx.restore(); } }
    cbShape(cbP.rr(-40, 70, 80, 26, 13), lt > manda ? '#fe2c55' : '#b9c0c9', { flat: true, shade: 0, lw: 2 }); cbText('ENVIAR', 0, 88, 12, { color: '#fff' });
  } });
  const fp = [540, py - 140]; if (globalThis.FOCUS) { const m = ctx.getTransform(); FOCUS.push({ key: 'phone', x: m.a * fp[0] + m.e, y: m.d * fp[1] + m.f, r: 170 * m.a }); }
  if (sent) { const u = clamp((lt - manda - 0.35) / 0.8); ctx.save(); ctx.translate(540 + u * 600, 1100 - u * 900); ctx.rotate(-0.7); cbShape(cbP.poly([[-80, 30], [90, 0], [-80, -30], [-40, 0]]), '#ffffff', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  if (lt < manda) for (let i = 0; i < 2; i++) { const u = mod(lt * 1.2 + i / 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('?', i ? 960 : 120, 1000 - u * 200, 110, { color: '#fff', stroke: 14 }); ctx.restore(); }
});
scene('swear', { z1: 1.1, z2: 1.4, ty: 900 }, (p, lt) => {
  setApartment();
  const juro = cue(p, 'Juro'), j = lt > juro - 0.1;
  const b = personAt(540, FEET + 140 + (j ? bounceY(lt, juro - 0.1, 30) : 0), 1.1, BIA(26, { eyes: 'open', mouth: 'smile', arms: j ? ['front', 'high'] : ['down', 'wave'], lean: wig(lt, 3, 0.03) }));
  cbHearts(b.head[0], b.top + 20, lt, 5);
  cbDefer(() => { const k = inK(lt, 0.05, 0.3); ctx.save(); ctx.translate(540, 480); ctx.scale(k, k); ctx.rotate(-0.03); cbShape(cbP.rr(-330, -56, 660, 112, 56), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbText('ELA NÃO TÁ BRAVA', 0, 22, 62, { color: CB.line }); ctx.restore(); if (j) bigText('JURO!', 540, 630, 110, inK(lt, juro - 0.1, 0.25), { color: CB.coral, rot: 0.05 }); });
});

// ---------------------------------------------------------------- 35: the daughter
scene('born', { z1: 1.0, z2: 1.3 }, (p, lt) => {
  setHospital({ monitor: true });
  const top = cbBed(140, FEET + 60, 800, { sheet: '#ffffff' });
  const b = personAt(540, FEET + 20, 1.0, BIA(35, { eyes: 'open', mouth: 'smile', arms: ['front', 'front'], top: { type: 'gown', color: '#bfe8cf' }, lean: wig(lt, 2, 0.03),
    hold: (x, shY) => cbBaby(0, shY + 90 + Math.sin(lt * 3) * 4, 0.9, { blanket: '#ff9fb5', skin: HERO_SKIN, eyes: 'closed', mouth: 'smile', bow: CB.pink }) }));
  cbHearts(540, b.top, lt, 6);
  sparkRing(540, b.head[1], 300, 8, 16);
});
scene('eyesOpen', { z1: 1.0, ty: 980 }, (p, lt) => {
  setHospital({ monitor: true }); cbCrib(540, FEET + 120, 1.6, false);
  const op = cue(p, 'olhos') - 0.05, open = lt > op;
  ctx.save(); ctx.translate(540, 1100); ctx.scale(2.6, 2.6);
  cbBaby(0, Math.sin(lt * 2) * 3, 1, { blanket: '#ff9fb5', skin: HERO_SKIN, eyes: open ? 'open' : 'closed', mouth: open ? 'flat' : 'smile', bow: CB.pink, rbf: open ? clamp((lt - op) / 0.3) : 0 });
  ctx.restore();
  const fp = [540, 1100 - 38 * 2.6]; if (globalThis.FOCUS) { const m = ctx.getTransform(); FOCUS.push({ key: 'baby', x: m.a * fp[0] + m.e, y: m.d * fp[1] + m.f, r: 60 * 2.6 * m.a }); }
  if (open) sparkRing(540, 1000, 260, 6, 18);
});
scene('furious', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setHospital({ monitor: true }); ctx.save(); ctx.fillStyle = 'rgba(40,30,60,0.25)'; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore();
  // the same baby… with the brava face; a thunder cloud over her
  const sh = shake(lt, 0.02, 12, 4);
  ctx.save(); ctx.translate(540 + sh, 1120); ctx.scale(2.6, 2.6);
  cbShape(cbP.smooth([[-70, 20], [-80, -40], [-50, -95], [0, -112], [50, -95], [80, -40], [70, 20], [40, 95], [-40, 95]]), '#ff9fb5', { bb: [-110, 95], shade: 10 });
  cbHead(0, -38, 58, { skin: HERO_SKIN, hair: { style: 'tuft', color: HERO_HAIR }, eyes: 'open', mouth: 'frown', rbf: 1, key: 'babyf', blush: 0.4, focus: 'baby' });
  cbShape(cbP.smooth([[-62, 6], [0, 30], [62, 6], [55, 40], [0, 60], [-55, 40]]), cbTone('#ff9fb5', -0.06), { bb: [0, 60], shade: 5 });
  cbBow(0, -100, 1, CB.pink);
  ctx.restore();
  const cy = 700 + Math.sin(lt * 3) * 10, flash = mod(lt, 0.6) < 0.08;
  cbShape(cbP.multi(cbP.ell(540, cy, 190, 70), cbP.ell(450, cy - 40, 100, 74), cbP.ell(640, cy - 50, 110, 84)), flash ? '#fff7a8' : '#6b7280', { bb: [cy - 130, cy + 70], shade: 10, outer: true });
  if (flash) cbShape(cbP.poly([[560, cy + 40], [520, cy + 140], [560, cy + 140], [520, cy + 250], [610, cy + 110], [570, cy + 110], [600, cy + 40]]), CB.yellow, { flat: true, shade: 0, lw: 4 });
  cbDefer(() => bigText('FURIOSA', 540 + shake(lt, 0, 10, 3), 470, 140, inK(lt, 0.0, 0.25), { color: CB.yellow, rot: -0.05 }));
});
scene('sameFace', { z1: 1.0, ty: 1000 }, (p, lt) => {
  setHospital({ monitor: false });
  // her face and the baby's face side by side, the same brows; a mirror "=" pops between
  const k1 = inK(lt, 0.0, 0.3), k2 = inK(lt, 0.15, 0.3);
  ctx.save(); ctx.translate(300, 980); ctx.scale(k1, k1); cbHead(0, 0, 190, { skin: HERO_SKIN, hair: { style: 'puffs', color: HERO_HAIR }, eyes: 'open', mouth: 'flat', rbf: 1, key: 'sf1', focus: 'bia', look: Math.sin(lt * 3) * 0.5 }); ctx.restore();
  ctx.save(); ctx.translate(790, 1010); ctx.scale(k2, k2); cbHead(0, 0, 150, { skin: HERO_SKIN, hair: { style: 'tuft', color: HERO_HAIR }, eyes: 'open', mouth: 'flat', rbf: 1, key: 'sf2', focus: 'baby', look: -Math.sin(lt * 3) * 0.5 }); cbBow(0, -150, 1.4, CB.pink); ctx.restore();
  cbDefer(() => { bigText('=', 545, 1000, 200, inK(lt, 0.3, 0.25), { color: '#fff' }); const k = inK(lt, cue(p, 'cara') - 0.15, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-250, -60, 500, 120, 60), CB.yellow, { flat: true, shade: 0, lw: 7 }); cbText('A SUA CARA', 0, 24, 70, { color: CB.line }); ctx.restore(); } });
});
scene('grandma', { z1: 1.0, z2: 1.3, ty: 920 }, (p, lt) => {
  setHospital({ monitor: false });
  const tá = cue(p, 'Tá'), lean = EZ.o3(clamp(lt / 0.6));
  personAt(300, FEET + 120, 0.92, BIA(35, { eyes: 'open', mouth: 'flat', arms: ['front', 'front'], top: { type: 'gown', color: '#bfe8cf' }, focus: null, hold: (x, shY) => cbBaby(0, shY + 90, 0.8, { blanket: '#ff9fb5', skin: HERO_SKIN, eyes: 'open', mouth: 'flat', bow: CB.pink, rbf: 1, focus: 'baby' }) }));
  // grandma (her mom, older) leans in close to the baby, same worried face as 20 years ago
  const v = personAt(lerp(820, 640, lean), FEET + 90, 1.05, VOVO_B({ eyes: lt > tá ? 'wide' : 'happy', mouth: lt > tá ? 'o' : 'smile', brows: lt > tá ? -1 : 0, arms: ['front', 'front'], lean: -0.18 * lean, focus: 'vo' }));
  if (lt > tá) { cbSweat(v.head, v.r, lt); say('TÁ BRAVA COMIGO, MEU AMOR?', lt, tá, { size: 50 }); }
});
scene('final', { z1: 1.05, z2: 1.35, ty: 920 }, (p, lt) => {
  setHospital({ monitor: false });
  const essa = cue(p, 'essa');
  const b = personAt(500, FEET + 120, 1.05, BIA(35, { eyes: 'open', mouth: lt > 0.05 && lt < essa + 1.6 ? 'flat' : 'smile', arms: ['front', 'front'], top: { type: 'gown', color: '#bfe8cf' }, lean: wig(lt, 1.5, 0.02),
    hold: (x, shY) => cbBaby(0, shY + 90 + Math.sin(lt * 3) * 4, 0.85, { blanket: '#ff9fb5', skin: HERO_SKIN, eyes: 'open', mouth: 'smile', bow: CB.pink, rbf: 1 }) }));
  personAt(950, FEET + 150, 0.85, VOVO_B({ eyes: 'wide', mouth: 'o', arms: ['cheek', 'cheek'], focus: null }));
  say('MÃE… ESSA É A CARA FELIZ DELA.', lt, cue(p, 'Mãe') - 0.05, { size: 46 });
  if (lt > essa + 0.5) { cbHearts(b.head[0], b.top, lt - essa - 0.5, 6); }
});
