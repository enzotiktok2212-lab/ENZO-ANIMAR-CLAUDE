// =====================================================================
//  SCENES — "Am 15. Mai geboren zu sein ist gar nicht so schlimm" (German, after @medvision34's "Born on May 15th").
//  One function per action; p.base = the action's first word, p.setup = 1..n (its shots). lt = TT - p.base.
//  Own cast and one set per action (src/props-mai.js). May everywhere: apple blossom and lily of the valley,
//  rapeseed yellow, the Maibaum, the Baltic in May sun; nobody stands still.
// =====================================================================
const SCENES = {}, SCENE_CAM = {};
function scene(name, cam, fn) { SCENE_CAM[name] = cam || {}; SCENES[name] = (p) => fn(p, TT - p.base, p.end - p.base); }
const nrm = (s) => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
function cue(p, w, from = 0) { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w).startsWith(nrm(w))); return x ? x.t0 - p.base : 0; }
const sparkRing = (x, y, r, n = 8, s = 20) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + TT * 1.5; cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, s + 8 * Math.sin(TT * 7 + i)); } };
const bigText = (str, x, y, size, k, o = {}) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText(str, 0, size * 0.36, size, { color: o.color || CB.yellow, stroke: o.stroke ?? Math.max(12, size * 0.14) }); ctx.restore(); };
const bigTextS = (str, x, y, size, k, o = {}) => cbDefer(() => bigText(str, x, y, size, k, o));
const flashOver = (lt, t0, d = 0.25, a = 0.9, c = '255,255,255') => { const u = (lt - t0) / d; if (u >= 0 && u < 1) cbDefer(() => { ctx.save(); ctx.fillStyle = `rgba(${c},${a * (1 - u)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
const shake = (lt, t0, a = 14, d = 6) => (lt > t0 ? Math.sin(lt * 80) * a * Math.exp(-(lt - t0) * d) : 0);
const labelW = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(rot); const w = cbTextW(str, size) + 70; cbShape(cbP.rr(-w / 2, -size * 0.75, w, size * 1.5, size * 0.6), bg, { flat: true, shade: 0, lw: 7 }); cbText(str, 0, size * 0.36, size, { color: fg }); ctx.restore(); };
const label = (str, x, y, size, k, bg = CB.yellow, fg = CB.line, rot = -0.04) => cbDefer(() => labelW(str, x, y, size, k, bg, fg, rot));
const sp = (p, t0, a, b, kind = 'playful') => (TT < p.base + t0 ? a : springMove(p.base + t0, a, b, SPRING[kind] || SPRING.playful));
const pop = (lt, t0) => EZ.back(clamp((lt - t0) / 0.28));
const person = (x, y, s, P) => personAt(x, y, s, P);
const speedLines = (lt, a = 0.5, dir = -1) => cbDefer(() => { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; const R = RNG('spd'); for (let i = 0; i < 18; i++) { const y = R.r(300, 1300), x = mod(R.r(0, W) + dir * lt * 2600, W + 400) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dir * R.r(120, 260), y); ctx.stroke(); } ctx.restore(); });
const notes = (x, y, lt, n = 4) => { for (let i = 0; i < n; i++) { const u = mod(lt * 0.8 + i / n, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); ctx.translate(x + Math.sin(u * 6 + i) * 60 + (i - n / 2) * 50, y - u * 260); cbShape(cbP.ell(0, 0, 16, 12, -0.4), [CROC, MZ2, '#ff7a59'][i % 3], { flat: true, shade: 0, lw: 3 }); cbLine([[14, -4], [14, -50], [34, -40]], { w: 5, c: [CROC, MZ2, '#ff7a59'][i % 3] }); ctx.restore(); } };
// a butterfly fluttering on a figure-eight
function cbButterfly(x, y, s, lt, seed = 0, c = '#ffb347') {
  const px = x + Math.sin(lt * 1.3 + seed) * 120, py = y + Math.sin(lt * 2.6 + seed) * 50, f = Math.abs(Math.sin(lt * 18 + seed));
  ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
  for (const sx of [-1, 1]) { ctx.save(); ctx.scale(sx * (0.3 + 0.7 * f), 1); cbShape(cbP.multi(cbP.ell(20, -14, 22, 18, 0.4), cbP.ell(16, 12, 14, 12, -0.3)), c, { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  cbShape(cbP.rr(-3, -20, 6, 38, 3), CB.line, { flat: true, shade: 0, line: false }); ctx.restore();
}
// May in the air (screen layer): blossom petals, a butterfly or two, a bee
function mayAir(lt, k, seed = 'air', o = {}) {
  if (k <= 0) return;
  cbDefer(() => { cbPetals(lt, Math.round(14 * k), seed, { a: 0.9, s: 0.85, wind: 60 });
    if (o.bf) for (let i = 0; i < o.bf; i++) cbButterfly(200 + i * 620, 660 + i * 90, 0.85, lt, i * 2.3, [RAPS, '#ff9fc8', SKY][i % 3]); });
}
const sunWash = (k) => { if (k <= 0) return; cbDefer(() => { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.3 * k; const g = ctx.createRadialGradient(860, 220, 50, 860, 220, 1500); g.addColorStop(0, '#ffe8a0'); g.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
// Sophie holding baby Maja; returns the baby's head on screen
function sophieBaby(x, y, s, lt, o = {}) {
  const b = person(x, y, s, SOPHIE({ eyes: o.eyes || 'happy', mouth: o.mouth || 'smile', arms: ['front', 'front'], look: o.look || 0, lean: o.lean ?? wig(lt, 2, 0.03), top: o.top }));
  const bx = x + (o.dx || 0), by = b.chest + 36 * s, bs = 0.95 * s;
  majaBaby(bx, by + Math.sin(lt * 9) * (o.rock ? 6 : 0), bs, { eyes: o.babyEyes || 'happy', mouth: o.babyMouth || 'grin', blanket: o.blanket });
  focusAt(bx, by - 40 * bs, 60 * bs, 'baby');
  return [bx, by - 38 * bs];
}
const euro = (lt, t0, n = 22, seed = 'eu') => { if (lt > t0) cbDefer(() => cbEuroRain(lt - t0, n, seed)); };

// ---------------------------------------------------------------- 1 HOOK (3 quick shots): the calendar rips Jan→Apr in a blur and
// MAI 15 slams down; a stork races over the rapeseed fields with the crying baby; it drops her into Mama's and Papa's arms
scene('hook', { z1: 1.0, ty: 960 }, (p, lt) => {
  setRadial('#8fd0ff', '#4aa8ff', { cy: 900 });
  const mai = cue(p, 'Mai');
  const land = mai - 0.12, months = ['JAN', 'FEB', 'MÄR', 'APR'], per = Math.max(0.1, (land - 0.05) / months.length);
  months.forEach((m, i) => { const t0 = i * per, u = clamp((lt - t0 - per * 0.55) / 0.35); if (lt < t0) return; if (u >= 1) return;   // each page shows, then rips off up and away
    ctx.save(); ctx.translate(540 + u * (i % 2 ? 520 : -520), 900 - u * 900); ctx.rotate((i % 2 ? 1 : -1) * u * 1.4); cbCal(0, 0, 1.2, m, ['3', '27', '9', '30'][i], { head: ['#8a96a6', '#d94a8a', '#8e5bd9', '#3fae5e'][i] }); ctx.restore(); });
  const k = lt > land ? EZ.back(clamp((lt - land) / 0.2)) : 0;
  if (k > 0) { ctx.save(); ctx.translate(540 + shake(lt, land, 16), 900 + bounceY(lt, land + 0.2, 0)); ctx.scale(1.25 * (2 - k), 1.25 * (2 - k)); ctx.globalAlpha = clamp(k * 1.5); cbCal(0, 0, 1, 'MAI', '15', { head: MAI }); ctx.restore(); sparkRing(540, 900, 300, 10, 22); }
  focusAt(540, 900, 230, 'cal');
  if (lt < land) speedLines(lt, 0.45, 1);
  flashOver(lt, land, 0.22, 0.85, '255,250,230');
  cbDefer(() => { cbPetals(lt, 22, 'hk', { a: 0.9, wind: 160 }); bigText('AM 15. MAI', 540 + shake(lt, mai, 10), 410, 140, inK(lt, 0.05, 0.2), { color: RAPS, rot: -0.04 }); });
});
scene('stork', { z1: 1.0, ty: 960 }, (p, lt) => {
  skyG('#3ea0ff', '#cfeeff', 1500);
  for (let i = 0; i < 4; i++) cbCloudW(mod(900 - lt * 1400 + i * 420, 1600) - 250, 300 + (i % 2) * 260, 0.8 + (i % 2) * 0.3, 0);
  ctx.save(); ctx.translate(0, 1250); for (let r = 0; r < 4; r++) { ctx.fillStyle = r % 2 ? '#ffd21a' : '#7ad06a'; ctx.fillRect(-400, r * 170, W + 800, 170); } ctx.restore();
  for (let i = 0; i < 8; i++) { const x = mod(i * 190 - lt * 900, W + 300) - 150; cbLeafTree(x, 1300, 0.6, lt, i % 3 === 0); }
  const y = 760 + Math.sin(lt * 6) * 30, x = 600 - lt * 60;
  cbStork(x, y, 1.3, lt, { flip: true, rot: 0.06, bundle: (bx, by) => { majaBaby(bx, by, 0.75, { eyes: 'closed', mouth: Math.sin(lt * 9) > -0.3 ? 'shout' : 'open', blanket: '#cfe8ff' }); } });
  focusAt(x - 120, y + 40, 120, 'stork');
  speedLines(lt, 0.5, 1);
  cbDefer(() => bigText('GEBOREN ZU SEIN…', 540, 410, 82, inK(lt, 0.0, 0.2), { color: '#ffffff', rot: 0.03 }));
});
scene('drop', { z1: 1.0, ty: 1000, punch: 'schlimm' }, (p, lt) => {
  setGardenEvening(lt);
  const sch = cue(p, 'schlimm');
  const u = clamp(lt / 0.55), by = lerp(-100, FEET - 150, EZ.io(u)), caught = u >= 1;
  person(330, FEET + 160 - (caught ? 0 : 60 * Math.sin(u * Math.PI)), 0.92, SOPHIE({ top: { type: 'cardigan', color: '#ffe08a', inner: '#ffffff' }, eyes: 'happy', mouth: 'shout', arms: ['up', 'up'], look: 0.6, lean: 0.08, focus: undefined }));
  person(750, FEET + 160 - (caught ? 0 : 60 * Math.sin(u * Math.PI + 0.4)), 0.92, MALIK({ eyes: 'happy', mouth: 'shout', arms: ['up', 'up'], look: -0.6, lean: -0.08, focus: undefined }));
  majaBaby(540, by + (caught ? bounceY(lt, 0.55, 30) : 0), 1.0, { eyes: caught ? 'happy' : 'closed', mouth: caught ? 'grin' : 'shout', blanket: '#cfe8ff' }); focusAt(540, by - 40, 70, 'baby');
  if (!caught) { ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 3; i++) cbLine([[500 + i * 40, by - 140], [500 + i * 40, by - 240]], { w: 6, c: '#ffffff' }); ctx.restore(); }
  cbStork(900 + lt * 500, 360 - lt * 120, 0.6, lt, { flip: false });
  if (caught) { sparkRing(540, by - 30, 180, 8, 18); cbHearts(540, by - 120, lt - 0.55, 4); }
  flashOver(lt, 0.55, 0.2, 0.5, '255,240,210');
  mayAir(lt, 1, 'dr', { bf: 1 });
  bigTextS('GAR NICHT SO SCHLIMM!', 540 + shake(lt, sch, 8), 430, 76, inK(lt, 0.0, 0.22), { color: RAPS, rot: -0.03 });
});
// 2 born on 15 May: Papa twirls the baby round the room, the calendar leaf flies in, Mama laughs from the bed
scene('born', { z1: 1.0, z2: 1.2, closeKey: 'malik', punch: '15' }, (p, lt) => {
  setMaiBedroom(lt);
  const nr = cue(p, '15'), we = cue(p, 'Welt');
  person(200, FEET + 200, 0.78, SOPHIE({ eyes: 'happy', mouth: lt > we ? 'shout' : 'grin', arms: ['wave', 'front'], look: 0.7, focus: undefined }));
  const sw = Math.sin(lt * 4.5), x = 600 + sw * 70;
  const b = person(x, FEET + 150 + Math.abs(Math.cos(lt * 4.5)) * -26, 0.98, MALIK({ eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], look: -sw * 0.6, lean: sw * 0.14 }));
  majaBaby(x + sw * 30, b.head[1] - b.r * 1.55 + Math.cos(lt * 9) * 8, 0.85, { eyes: 'happy', mouth: 'grin' }); focusAt(x, b.head[1] - 120, 140, 'malik');
  cbDefer(() => { const k = inK(lt, nr - 0.25, 0.3); if (k > 0) { ctx.save(); ctx.translate(sp(p, nr - 0.25, -260, 820), 640); ctx.rotate(0.08 + wig(lt, 4, 0.05)); ctx.scale(0.5 * k, 0.5 * k); cbCal(0, 0, 1, 'MAI', '15', { head: MAI }); ctx.restore(); } });
  if (lt > nr) sparkRing(820, 640, 150, 6, 14);
  if (lt > we) cbConfetti('bn', 30);
  bigTextS('15. MAI', 540 + shake(lt, nr, 8), 420, 120, inK(lt, nr - 0.1, 0.25), { color: RAPS, rot: -0.03 });
  mayAir(lt, 0.5, 'bn');
});
// 3 "mitten im schönsten Frühling": Papa runs the pram down an avenue of blossoming trees, petals storm past
scene('spring', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Frühling' }, (p, lt) => {
  L25(0.2, () => { skyG('#5ab4ff', '#dff4ff', 1000); cbSun(820, 300, 80, lt); cbRaps(760, 1000, lt, 'sp'); }, 2, 'sp1');
  const fr = cue(p, 'Frühling');
  floorG('#7ad06a', '#5cbf4a', 1000); ctx.fillStyle = '#e8d8b8'; ctx.fillRect(-400, 1180, W + 800, 220);
  for (let i = 0; i < 6; i++) { const tx = mod(i * 260 - lt * 700, W + 520) - 260; cbShape(cbP.rr(tx - 16, 760, 32, 420, 10), '#7a5236', { bb: [760, 1180], shade: 6 }); for (let j = 0; j < 6; j++) cbShape(cbP.ell(tx + Math.cos(j * 1.1) * 100, 720 + Math.sin(j * 1.7) * 70, 80, 60), j % 3 ? '#ffd8e4' : '#ffffff', { bb: [650, 790], shade: 5, lw: 4 }); }
  const x = 600 + Math.sin(lt * 2) * 20;
  person(x + 230, FEET + 160 + walkY(lt, 6, 26), 0.9, MALIK({ eyes: 'happy', mouth: 'shout', arms: ['front', 'front'], look: -0.6, lean: -0.16, focus: undefined }));
  cbPram(x - 40, FEET + 30 + Math.abs(Math.sin(lt * 12)) * -6, 0.95, lt, MAI, (bx, by) => { majaBaby(bx, by - 10, 0.6, { eyes: lt > fr ? 'happy' : 'wide', mouth: lt > fr ? 'grin' : 'o' }); });
  focusAt(x - 50, FEET - 120, 110, 'pram');
  speedLines(lt, 0.3, -1); cbBird(300, 560, 0.9, lt, 1, false, true);
  cbDefer(() => cbPetals(lt, 40, 'spr', { a: 1, wind: 260 }));
  bigTextS('SCHÖNSTER FRÜHLING', 540 + shake(lt, fr, 6), 430, 84, inK(lt, fr - 0.1, 0.25), { color: '#ffffff', rot: -0.03 });
  sunWash(1);
});
// 4 before you even leave the hospital: Mama carries Maja down the corridor towards the sunny exit
scene('leave', { z1: 1.0, z2: 1.2, ty: 1000, closeKey: 'sophie' }, (p, lt) => {
  setHospHall(lt);
  const x = lerp(700, 470, clamp(lt / 2));
  sophieBaby(x, FEET + 150 + walkY(lt, 2.6, 14), 0.92, lt, { top: { type: 'coat', color: '#ffe08a' }, eyes: 'happy', mouth: 'grin', look: -0.3, babyEyes: 'happy', babyMouth: 'smile' });
  person(x + 250, FEET + 170 + walkY(lt + 0.3, 2.6, 14), 0.84, MALIK({ eyes: 'happy', mouth: 'smile', arms: ['front', 'down'], look: -0.5, focus: undefined }));
  cbDefer(() => { ctx.save(); ctx.translate(x + 250, 1130); cbShape(cbP.rr(-60, -60, 120, 90, 14), '#9a6a4a', { bb: [-60, 30], shade: 6, lw: 4 }); ctx.restore(); });
  label('NOCH IM KRANKENHAUS…', 540, 400, 52, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});
// 5 Tante Heike leans in over the pram and whispers
scene('whisper', { z1: 1.05, z2: 1.3, ty: 980, closeKey: 'heike', punch: 'Tante' }, (p, lt) => {
  setMaiBedroom(lt);
  const ta = cue(p, 'Tante');
  const lean = 0.08 + 0.12 * EZ.io(clamp(lt / 0.6));
  const b = person(660, FEET + 150, 1.0, HEIKE({ eyes: 'happy', mouth: lt > ta ? 'o' : 'smile', arms: ['cheek', 'front'], look: -0.8, lean: -lean }));
  cbShape(cbP.rr(160, FEET - 140, 330, 120, 40), MAI, { bb: [FEET - 140, FEET - 20], shade: 8, lw: 5 }); for (const wx of [210, 440]) cbShape(cbP.ell(wx, FEET - 10, 34, 34), '#3a3f4a', { bb: [FEET - 44, FEET + 24], shade: 5 });
  majaBaby(330, FEET - 160, 0.75, { eyes: 'wide', mouth: 'o' }); focusAt(330, FEET - 190, 50, 'baby');
  if (lt > ta) for (let i = 0; i < 3; i++) { const u = mod(lt * 1.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('psst', b.head[0] - 140 - u * 80, b.head[1] - 20 - i * 30, 34, { color: '#d94a8a', stroke: 6 }); ctx.restore(); }
  label('DEINE TANTE…', 540, 420, 56, inK(lt, ta - 0.1, 0.25), '#ffc4d6', CB.line, 0.03);
});
// 6 "Die wird ein Dickkopf. Für immer." — the baby frowns, a little bull pops up behind, a stamp: DICKKOPF
scene('dickkopf', { z1: 1.0, z2: 1.25, ty: 960, punch: 'Dickkopf' }, (p, lt) => {
  setRadial('#ffd8c8', '#ffb8a0', { cy: 900 });
  const dk = cue(p, 'Dickkopf'), im = cue(p, 'immer');
  cbStier(540, 880 - 60 * EZ.back(clamp((lt - dk + 0.1) / 0.4)), 1.5 * pop(lt, dk - 0.1), lt, { steam: lt > dk });
  majaBaby(540, 1080, 1.25, { eyes: 'open', mouth: lt > dk ? 'frown' : 'flat', blanket: '#cfe8ff' }); focusAt(540, 1030, 80, 'baby');
  cbDefer(() => { if (lt > dk) { ctx.save(); ctx.translate(540, 1080); ctx.fillStyle = cbTone(CB.skin.brown, -0.25); for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 26, -78); ctx.rotate(sx * 0.4); ctx.fillRect(-16, -3, 32, 6); ctx.restore(); } ctx.restore(); } });
  bigTextS('DICKKOPF!', 540 + shake(lt, dk, 10), 430, 120, inK(lt, dk - 0.1, 0.22), { color: CORAL, rot: -0.05 });
  label('FÜR IMMER.', 540, 560, 56, inK(lt, im - 0.1, 0.25), '#ffffff', CB.line, 0.03);
});
// 7 half of Germany… the map splits in two
scene('halb', { z1: 1.0, ty: 960, punch: 'Deutschland' }, (p, lt) => {
  setCard('#2f5a8a');
  const de = cue(p, 'Deutschland');
  const split = EZ.back(clamp((lt - de) / 0.4));
  cbGermany(540, 900, 1.0 * pop(lt, 0.0), split, '#c8ccd4', '#ffd43b'); focusAt(540, 900, 200, 'map');
  for (let i = 0; i < 6; i++) cbHead(360 + (i % 3) * 60 - 60 * split, 820 + Math.floor(i / 3) * 90, 26, { skin: [CB.skin.light, CB.skin.tan, CB.skin.brown][i % 3], hair: { style: ['short', 'bob', 'bald'][i % 3], color: '#6a5a4a' }, eyes: 'open', brows: 1, mouth: 'frown', key: 'dl' + i });
  bigTextS('HALB DEUTSCHLAND', 540, 430, 92, inK(lt, 0.05, 0.25), { color: '#ffffff', rot: -0.03 });
});
// 8 "Sternzeichen sind totaler Quatsch" — Opa Günther at the Stammtisch, arms crossed, bangs the table
scene('quatsch', { z1: 1.05, z2: 1.3, ty: 990, closeKey: 'guenther', punch: 'Quatsch' }, (p, lt) => {
  setPubNight(lt);
  const st = cue(p, 'Sternzeichen'), qu = cue(p, 'Quatsch');
  const bang = lt > qu;
  person(540 + shake(lt, qu, 12), FEET + 150, 1.0, GUENTHER({ eyes: 'open', mouth: bang ? 'shout' : 'frown', arms: bang ? ['high', 'down'] : ['hip', 'hip'], look: 0.1, red: bang ? 0.5 : 0.15, lean: bang ? 0.06 : 0 }));
  person(150, FEET + 210, 0.72, GUENTHER({ key: 'g2', mustache: undefined, hair: { style: 'short', color: '#8a7a6a' }, top: { type: 'jacket', color: '#5a4a3a', inner: '#e8e0d0' }, eyes: 'closed', mouth: 'flat', arms: ['front', 'down'], look: 0.6, focus: undefined }));
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(320 + i * 220, FLOOR + 30 - (bang ? 30 * Math.exp(-(lt - qu) * 6) * (i % 2 ? 1 : 0.5) : 0)); cbShape(cbP.rr(-30, -90, 60, 90, 8), 'rgba(255,210,90,0.9)', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-30, -100, 60, 22, 8), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  cbDefer(() => { const k = pop(lt, st - 0.1); if (k > 0) { ctx.save(); ctx.translate(820, 520); ctx.scale(0.5 * k, 0.5 * k); cbZodiacWheel(0, 0, 1, 1, lt * 0.5, 1); ctx.restore(); if (bang) cbNoSign(820, 520, 120, pop(lt, qu), () => {}); } });
  bigTextS('TOTALER QUATSCH!', 540 + shake(lt, qu, 8), 430, 88, inK(lt, qu - 0.1, 0.22), { color: '#ffffff', rot: -0.04 });
});
// 9 the other half swears: Luna the astrologer over her crystal ball
scene('astro', { z1: 1.0, z2: 1.25, ty: 980, closeKey: 'luna', punch: 'schwört' }, (p, lt) => {
  setAstroTent(lt);
  const sw = cue(p, 'schwört');
  person(540, FEET + 150, 1.0, LUNA({ eyes: lt > sw ? 'wide' : 'closed', mouth: lt > sw ? 'o' : 'smile', arms: lt > sw ? ['high', 'high'] : ['front', 'front'], look: 0 }));
  cbCrystalBall(540, FLOOR + 150, 0.95, lt);
  cbDefer(() => { cbConstellation(540, 600, 1, [[-160, 20], [-80, -30], [0, 0], [70, -50], [150, -10], [60, 60]], clamp((lt - 0.2) / 0.8), '#ffe9a8'); });
  bigTextS('DIE ANDERE HÄLFTE…', 540, 420, 76, inK(lt, 0.05, 0.25), { color: '#e2ccff', rot: -0.03 });
});
// 10 "the biggest stubborn heads": little Maja, arms crossed, won't put on the rain jacket — Papa begs
scene('stur', { z1: 1.0, z2: 1.25, ty: 1000, closeKey: 'maja8', punch: 'Sturköpfe' }, (p, lt) => {
  setKitchenCal(lt);
  const st = cue(p, 'Sturköpfe');
  person(230, FEET + 160, 0.9, MALIK({ eyes: lt > st ? 'teary' : 'open', mouth: 'wavy', arms: ['front', 'front'], look: 0.7, lean: 0.06 + wig(lt, 3, 0.03), focus: undefined }));
  cbDefer(() => { ctx.save(); ctx.translate(330, 1020); ctx.rotate(-0.2); cbShape(cbP.smooth([[-50, -60], [50, -60], [70, 60], [-70, 60]]), RAPS, { bb: [-60, 60], shade: 8, lw: 4 }); ctx.restore(); });
  const b = person(650, FEET + 170 + (lt > st ? bounceY(lt, st, 18) : 0), 0.95, MAJA(8, { eyes: 'closed', mouth: 'frown', arms: ['hug', 'hug'], look: 0.4, brows: 1.3, red: lt > st ? 0.3 : 0 }));
  if (lt > st) cbStier(b.head[0] + 170, b.head[1] - 120, 0.45 * pop(lt, st), lt, { steam: true });
  bigTextS('STURKOPF!', 540 + shake(lt, st, 8), 430, 112, inK(lt, st - 0.1, 0.22), { color: CORAL, rot: -0.04 });
});
// 11 "…and the most loyal people they know": Maja shares her umbrella / sticks with her friend in the rain
scene('treu', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'treuesten' }, (p, lt) => {
  setMaiPark(lt);
  const tr = cue(p, 'treuesten');
  const R = RNG('tr'); ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#bfe6ff'; ctx.lineWidth = 4; for (let i = 0; i < 40; i++) { const x = R.r(0, W), y = mod(R.r(0, H) + lt * 900, H); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 40); ctx.stroke(); } ctx.restore();
  person(700, FEET + 170, 0.88, FRIEND8(0, { eyes: lt > tr ? 'happy' : 'teary', mouth: lt > tr ? 'grin' : 'wavy', arms: ['down', 'hug'], look: -0.5, focus: 'friend' }));
  const b = person(430, FEET + 170, 0.9, MAJA(8, { eyes: 'happy', mouth: 'smile', arms: ['up', 'hug'], look: 0.6 }));
  cbUmbrella(560, b.head[1] - 120, 1.0, MAI, 1, 0.05);
  if (lt > tr) cbHearts(560, b.head[1] - 60, lt - tr, 4);
  bigTextS('UND DIE TREUESTEN', 540 + shake(lt, tr, 6), 430, 80, inK(lt, tr - 0.1, 0.25), { color: '#ffffff', rot: -0.03 });
});

// ---------------------------------------------------------------- age cards: a May sun badge (rays spin open round the age)
function sunBadge(lt, p) {
  cbDefer(() => { const k = inK(lt, 0.0, 0.32); if (k <= 0) return; const cx = 540, cy = 470;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.rotate(-0.05 + 0.05 * EZ.o3(clamp(lt / 0.5)) + wig(lt, 3, 0.015));
    const w = Math.max(560, cbTextW(p.title, 116) + 140);
    ctx.save(); ctx.rotate(-lt * 0.5); for (let i = 0; i < 16; i++) { ctx.save(); ctx.rotate(i / 16 * TAU); cbShape(cbP.poly([[-46, -w * 0.3], [0, -w * 0.3 - 120], [46, -w * 0.3]]), i % 2 ? RAPS : '#ffb627', { flat: true, shade: 0, lw: 5 }); ctx.restore(); } ctx.restore();
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 12; cbShape(cbP.rr(-w / 2, -95, w, 190, 40), p.c1 || MAI, { flat: true, shade: 0, lw: 8 }); ctx.restore();
    cbText(p.title, 0, 40, p.title.length > 9 ? 96 : 116, { color: '#ffffff', stroke: 12 }); ctx.restore();
    if (lt < 0.7) { const R = RNG('sb' + p.title); for (let i = 0; i < 18; i++) { const a = R.r(0, TAU), d = 140 + 520 * EZ.o3(clamp(lt / 0.7)); ctx.save(); ctx.globalAlpha = 1 - lt / 0.7; ctx.translate(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.6); ctx.rotate(i + lt * 6); cbShape(cbP.ell(0, 0, 14, 9), [RAPS, BLOSS, SKY, '#ffffff'][i % 4], { flat: true, shade: 0, lw: 2 }); ctx.restore(); } }
    if (p.sub) labelW(p.sub, cx, 680, 50, inK(lt, cue(p, p.subAt || '') - 0.1, 0.25), p.subBg || CORAL, '#ffffff', 0.03); });
}
const AGE_SET = { 8: () => setRadial('#cfe8ff', '#9fd0ff', { cy: 960 }), 28: () => setRadial('#bfeaff', '#7cc8f0', { cy: 960 }), 36: () => setRadial('#ffe0cc', '#ffc0a0', { cy: 960 }), 42: () => setRadial('#fff2b8', '#ffe07a', { cy: 960 }) };
scene('ageCard', { z1: 1.0, ty: 1060 }, (p, lt) => {
  AGE_SET[p.age](lt);
  const a = p.age;
  if (a === 8) {   // Maja zooms in on roller skates and stops with a spin
    const x = sp(p, 0.05, -220, 540);
    const b = person(x, FEET + 170 + bounceY(lt, 0.6, 40), 1.0, MAJA(8, { eyes: 'happy', mouth: 'shout', arms: ['high', 'wave'], lean: x < 500 ? 0.12 : wig(lt, 4, 0.04) }));
    for (const sx of [-1, 1]) cbShape(cbP.rr(x + sx * 34 - 36, FEET + 150, 72, 26, 10), CORAL, { bb: [FEET + 150, FEET + 176], shade: 5, lw: 4 });
    if (x < 520) speedLines(lt, 0.4, 1);
  } else if (a === 28) {   // grown-up Maja with a suitcase and sunglasses, the beach bag on her shoulder
    const b = person(540, FEET + 150 + walkY(lt, 3, 12), 1.0, MAJA(28, { eyes: 'happy', mouth: 'grin', arms: ['front', 'wave'], look: 0.2 }));
    cbShape(cbP.rr(330, FEET - 120, 150, 210, 18), '#3a8ad8', { bb: [FEET - 120, FEET + 90], shade: 8, lw: 5 }); ln25([[360, FEET - 120], [360, FEET - 200], [450, FEET - 200], [450, FEET - 120]], 8, '#2a3a5a');
    for (let i = 0; i < 2; i++) cbGull(240 + i * 600, 760 + i * 60, 0.8, lt, i);
  } else if (a === 36) {   // Maja on the sofa scrolling — eyebrows up
    const b = person(540, FEET + 150, 1.0, MAJA(36, { top: { type: 'shirt', color: '#2fb0a0' }, eyes: 'wide', mouth: 'o', arms: ['front', 'chin'], look: -0.2 }));
    cbPhone(b.head[0] - 100, b.chest + 40, 0.6, { screen: () => { ctx.fillStyle = CORAL; ctx.fillRect(-60, -110, 120, 40); } });
  } else {   // 42: relaxed, sunglasses up, an iced coffee
    const b = person(540, FEET + 150 + bounceY(lt, 0.3, 20), 1.0, MAJA(42, { top: { type: 'shirt', color: '#ffffff' }, eyes: 'happy', mouth: 'smile', arms: ['front', 'hip'], look: 0.2 }));
    cbShape(cbP.rr(b.head[0] - 110, b.chest + 10, 60, 100, 10), '#c8905a', { bb: [b.chest + 10, b.chest + 110], shade: 6, lw: 4 });
  }
  sunBadge(lt, p);
});

// ---------------------------------------------------------------- 8: the calendar trick
scene('muttertag', { z1: 1.0, z2: 1.2, ty: 960, punch: 'vorbei' }, (p, lt) => {
  setKitchenCal(lt);
  const vo = cue(p, 'vorbei');
  cbMaiCal(540, 760, 0.95, { muttertag: true, cross: clamp((lt - vo + 0.1) / 0.3), k15: 0.4 }); focusAt(540, 760, 200, 'cal');
  person(820, FEET + 200 + bounceY(lt, vo, 40), 0.72, MAJA(8, { eyes: 'happy', mouth: lt > vo ? 'shout' : 'grin', arms: lt > vo ? ['high', 'high'] : ['point', 'hip'], look: -0.7, focus: undefined }));
  bigTextS('MUTTERTAG: VORBEI!', 540 + shake(lt, vo, 8), 330, 80, inK(lt, vo - 0.1, 0.25), { color: '#d94a8a', rot: -0.03 });
});
// 9 the early-May kids share their birthday with the Muttertag brunch: one tiny candle, nobody looks
scene('brunch', { z1: 1.0, z2: 1.2, ty: 1000, closeKey: 'maikid0', punch: 'teilen' }, (p, lt) => {
  setBrunchCafe(lt);
  const te = cue(p, 'teilen'), mu = cue(p, 'Muttertagsbrunch');
  person(200, FEET + 180, 0.84, SOPHIE({ key: 'mom1', top: { type: 'cardigan', color: '#ff9fc8', inner: '#ffffff' }, eyes: 'happy', mouth: 'shout', arms: ['high', 'front'], look: 0.6, focus: undefined }));
  person(880, FEET + 180, 0.84, HEIKE({ key: 'mom2', eyes: 'happy', mouth: 'shout', arms: ['front', 'wave'], look: -0.6, focus: undefined }));
  const b = person(540, FEET + 200, 0.86, MAIKID(0, { focus: 'maikid0', eyes: lt > te ? 'teary' : 'open', mouth: lt > te ? 'wavy' : 'flat', arms: ['down', 'down'], look: 0.1 }));
    ctx.save(); ctx.translate(0, 120); cbShape(cbP.ell(540, FEET - 20, 70, 24), '#ffffff', { bb: [FEET - 44, FEET + 4], shade: 4, lw: 4 }); cbShape(cbP.rr(510, FEET - 70, 60, 50, 10), '#ffd8a0', { bb: [FEET - 70, FEET - 20], shade: 6, lw: 4 }); cbFlame(540, FEET - 84, 0.4, 1, 0, 3); ctx.restore();
  if (lt > mu) for (let i = 0; i < 3; i++) cbShape(cbP.ell(300 + i * 240, FEET - 40, 46, 30), ['#ff9fc8', '#ffffff', RAPS][i], { bb: [FEET - 70, FEET - 10], shade: 6, lw: 4 });
  label('ANFANG MAI = GETEILT', 540, 420, 50, inK(lt, 0.1, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('GETEILT…', 540 + shake(lt, te, 6), 560, 90, inK(lt, te - 0.1, 0.22), { color: '#ffc4d6', rot: 0.03 });
});
// 10 the 15th slides right past the chaos — Maja down a big slide past the brunch queue
scene('slide', { z1: 1.0, z2: 1.15, ty: 1000, punch: 'vorbei' }, (p, lt) => {
  setSlideCafe(lt);
  const ch = cue(p, 'Chaos'), vo = cue(p, 'vorbei');
  for (let i = 0; i < 4; i++) person(150 + i * 120, FEET + 220, 0.62, [SOPHIE, HEIKE, MALIK, SOPHIE][i]({ key: 'q' + i, eyes: 'open', mouth: lt > ch ? 'shout' : 'flat', arms: ['hip', 'front'], look: 0.6, lean: wig(lt, 3 + i, 0.04), focus: undefined }));
  cbShape(cbP.smooth([[1100, 420], [700, 760], [600, 1120], [660, 1160], [760, 800], [1160, 470]]), CORAL, { bb: [420, 1160], shade: 8, lw: 5 });
  const u = clamp((lt - 0.2) / 1.6), sx = lerp(1050, 640, u), sy = lerp(450, 1060, EZ.io(u));
  const b = person(sx, sy + 120, 0.8, MAJA(8, { eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], lean: -0.3 + 0.3 * u }));
  if (u < 1) speedLines(lt, 0.3, -1);
  if (lt > vo) sparkRing(b.head[0], b.head[1], 120, 6, 14);
  bigTextS('…AM CHAOS VORBEI!', 540 + shake(lt, vo, 6), 430, 78, inK(lt, vo - 0.15, 0.25), { color: RAPS, rot: -0.03 });
});
// 11 her very own big day: the park under the Maibaum, a strawberry cake, friends cheering, the spotlight
scene('ownDay', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'großen' }, (p, lt) => {
  setMaiPark(lt);
  const gr = cue(p, 'großen');
  for (let i = 0; i < 3; i++) person([170, 900, 300][i], FEET + 200 + bounceY(lt, 0.2 + i * 0.25, 40), 0.72, FRIEND8(i, { eyes: 'happy', mouth: 'shout', arms: ['high', 'wave'], look: [0.7, -0.7, 0.5][i], focus: undefined }));
  const b = person(560, FEET + 160 + (lt > gr ? bounceY(lt, gr, 40) : 0), 0.95, MAJA(8, { eyes: 'happy', mouth: lt > gr ? 'shout' : 'grin', arms: lt > gr ? ['high', 'high'] : ['front', 'front'] }));
  cbCake(560, b.chest + 220, 0.5, { c1: '#ffd0d8' }); for (let i = 0; i < 8; i++) cbFlame(470 + i * 26, b.chest + 30, 0.35, 1, 0, i);
  cbDefer(() => { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createLinearGradient(560, 0, 560, 1400); g.addColorStop(0, 'rgba(255,240,180,0.5)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(480, 0); ctx.lineTo(640, 0); ctx.lineTo(820, 1400); ctx.lineTo(300, 1400); ctx.fill(); ctx.restore(); });
  if (lt > gr) cbConfetti('own', 40);
  bigTextS('DEIN EIGENER TAG!', 540 + shake(lt, gr, 8), 430, 86, inK(lt, gr - 0.15, 0.25), { color: RAPS, rot: -0.03 });
  mayAir(lt, 0.8, 'od', { bf: 1 });
});

// ---------------------------------------------------------------- 28: the travel trick
scene('pfingsten', { z1: 1.0, z2: 1.2, ty: 980, punch: 'verdoppelt' }, (p, lt) => {
  setOstseeTown(lt);
  const pf = cue(p, 'Pfingsten'), os = cue(p, 'Ostsee'), ve = cue(p, 'verdoppelt');
  person(540, FEET + 150 + walkY(lt, 3, 12), 0.95, MAJA(28, { eyes: 'happy', mouth: lt > ve ? 'grin' : 'smile', arms: lt > ve ? ['high', 'hip'] : ['wave', 'down'], look: 0.3 }));
  cbDefer(() => { const k = pop(lt, pf - 0.1); if (k > 0) { ctx.save(); ctx.translate(800, 760); ctx.rotate(0.06); ctx.scale(0.42 * k, 0.42 * k); cbMaiCal(0, 0, 1, { k15: 1 }); ctx.restore(); }
    labelW('2 WOCHEN VOR PFINGSTEN', 540, 420, 48, inK(lt, pf - 0.2, 0.25), MAI, '#ffffff', -0.03);
    if (lt > os - 0.1) labelW('OSTSEEBAD', 300, 560, 44, inK(lt, os - 0.1, 0.25), '#ffffff', MAI2, 0.04);
    if (lt > ve - 0.1) bigText('NOCH NICHT ×2!', 540 + shake(lt, ve, 6), 680, 74, inK(lt, ve - 0.1, 0.22), { color: RAPS, rot: -0.03 }); });
});
// 12 the holiday flat costs 89 € a night… in July it's 178
scene('fewo', { z1: 1.0, z2: 1.2, ty: 1000, closeKey: 'fiete', punch: 'neunundachtzig' }, (p, lt) => {
  setFewo(lt);
  const ne = cue(p, 'neunundachtzig');
  person(780, FEET + 150, 0.95, FIETE({ eyes: 'happy', mouth: lt > ne ? 'shout' : 'smile', arms: ['wave', 'point'], look: -0.6 }));
  person(300, FEET + 170, 0.88, MAJA(28, { eyes: lt > ne ? 'wide' : 'happy', mouth: lt > ne ? 'o' : 'grin', arms: ['front', 'down'], look: 0.6, focus: undefined }));
  cbDefer(() => { const k = pop(lt, ne - 0.15); if (k > 0) { ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.04); ctx.scale(k, k); cbShape(cbP.rr(-230, -110, 460, 220, 24), '#ffffff', { flat: true, shade: 0, lw: 7 }); cbText('MAI', 0, -50, 40, { color: MAI2, stroke: 0 }); cbText('89 €', 0, 60, 120, { color: '#3fae5e', stroke: 0 }); cbText('/ Nacht', 170, 92, 26, { color: '#7a7a86', stroke: 0 }); ctx.restore(); } });
  if (lt > ne) cbDefer(() => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + lt * 2; cbEuroCoin(540 + Math.cos(a) * 280, 560 + Math.sin(a) * 140, 30, lt * 4 + i); } });
});
scene('juli', { z1: 1.0, ty: 960, punch: 'hundertachtundsiebzig' }, (p, lt) => {
  setFewo(lt);
  const hu = cue(p, 'hundertachtundsiebzig');
  cbDefer(() => { ctx.save(); ctx.translate(540, 720); ctx.rotate(-0.04); cbShape(cbP.rr(-230, -110, 460, 220, 24), '#ffffff', { flat: true, shade: 0, lw: 7 }); cbText('MAI', 0, -50, 40, { color: MAI2, stroke: 0 }); cbText('89 €', 0, 60, 120, { color: '#3fae5e', stroke: 0 }); ctx.restore();
    const k = pop(lt, hu - 0.15); if (k > 0) { ctx.save(); ctx.translate(560 + shake(lt, hu, 14), 1010); ctx.rotate(0.06); ctx.scale(k, k); cbShape(cbP.rr(-250, -120, 500, 240, 24), '#e0403a', { flat: true, shade: 0, lw: 7 }); cbText('JULI', 0, -54, 42, { color: '#ffffff', stroke: 0 }); cbText('178 €', 0, 64, 124, { color: '#ffffff', stroke: 0 }); ctx.restore(); } });
  focusAt(540, 860, 200, 'tags');
  if (lt > hu) flashOver(lt, hu, 0.25, 0.4, '255,80,60');
  label('IM JULI…', 540, 420, 60, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});
// 13 Maja on the almost-empty beach in her Strandkorb for half the price
scene('strand', { z1: 1.0, z2: 1.2, ty: 1000, closeKey: 'maja28', punch: 'Hälfte' }, (p, lt) => {
  setOstseeBeach(lt);
  const ha = cue(p, 'Hälfte');
  cbStrandkorb(540, FEET + 60, 1.0, CORAL);
  const b = person(540, FEET + 40, 0.82, MAJA(28, { top: { type: 'tee', color: RAPS }, eyes: 'closed', mouth: 'smile', arms: ['cheek', 'cheek'], look: 0, lean: wig(lt, 1.5, 0.03) }));
  cbSwimRing(220, FEET + 160, 0.7, '#ff5f8f');
  bigTextS('HALBER PREIS', 540 + shake(lt, ha, 8), 430, 100, inK(lt, ha - 0.1, 0.22), { color: RAPS, rot: -0.04 });
  sunWash(1);
});
// 14 …while the summer kids still claim July is better — from the car window
scene('sommerkids', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'besser' }, (p, lt) => {
  setStauA7(lt);
  const be = cue(p, 'besser');
  cbCar(540, FEET + 120, 0.95, lt, { c: '#ffd43b', driver: (x, y) => cbHead(x, y + 10, 40, { ...SUMMER(0), eyes: 'open', mouth: 'shout', key: 'drv' }), back: (x, y) => cbHead(x, y + 10, 40, { ...SUMMER(1), eyes: 'happy', mouth: 'shout', key: 'bk' }) });
  focusAt(540, FEET - 60, 110, 'car');
  cbDefer(() => { const k = pop(lt, be - 0.4); if (k > 0) { ctx.save(); ctx.translate(560, 640); ctx.scale(k, k); ctx.rotate(-0.03); cbShape(cbP.rr(-300, -110, 600, 220, 50), '#ffffff', { flat: true, shade: 0, lw: 7 }); cbShape(cbP.poly([[40, 100], [90, 100], [20, 180]]), '#ffffff', { flat: true, shade: 0, lw: 7 }); ctx.fillStyle = '#ffffff'; ctx.fillRect(20, 90, 80, 20); cbText('DER JULI', 0, -14, 70, { color: CB.line, stroke: 0 }); cbText('IST BESSER!', 0, 70, 70, { color: CORAL, stroke: 0 }); ctx.restore(); } });
  label('DIE SOMMERKINDER:', 540, 420, 52, inK(lt, 0.05, 0.25), RAPS, CB.line, -0.03);
});
// 15 …from a four-hour jam on the A7: the clock spins, they melt
scene('stau', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Stau' }, (p, lt) => {
  setStauA7(lt);
  const vi = cue(p, 'vier'), st = cue(p, 'Stau');
  cbCar(540, FEET + 120, 0.95, lt, { c: '#ffd43b', driver: (x, y) => cbHead(x, y + 10, 40, { ...SUMMER(0), eyes: 'teary', mouth: 'wavy', red: 0.5, key: 'drv' }), back: (x, y) => cbHead(x, y + 10, 40, { ...SUMMER(1), eyes: 'closed', mouth: 'frown', red: 0.5, key: 'bk' }) });
  focusAt(540, FEET - 60, 110, 'car');
  cbDefer(() => { const k = pop(lt, vi - 0.1); if (k > 0) { ctx.save(); ctx.translate(820, 600); ctx.scale(0.8 * k, 0.8 * k); cbClock(0, 0, 1, lt * 6); ctx.restore(); cbText('4 STD.', 820, 760, 54, { color: '#ffffff', stroke: 10 }); } });
  for (let i = 0; i < 2; i++) { const u = mod(lt * 1.5 + i * 0.5, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(500 + i * 120, 1040 + u * 60, 10, 16), '#8fd3ff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  bigTextS('STAU AUF DER A7', 540 + shake(lt, st, 8), 430, 88, inK(lt, st - 0.1, 0.22), { color: '#ffffff', rot: -0.03 });
});

// ---------------------------------------------------------------- 36: the debate
scene('poll', { z1: 1.0, z2: 1.2, ty: 940 }, (p, lt) => {
  setPhoneDesk(lt);
  cbPollPhone(540, 900, 0.95 * pop(lt, 0.0), 0, 0.5, 0.5, 0, { rot: wig(lt, 2, 0.02) }); focusAt(540, 820, 200, 'phone');
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(540 + sx * 250, 1250); ctx.rotate(sx * -0.3); cbShape(cbP.rr(-50, -120, 100, 240, 46), MAJA(36).skin, { bb: [-120, 120], shade: 8, lw: 5 }); ctx.restore(); }
  bigTextS('ÜBER 35?', 540, 380, 100, inK(lt, cue(p, 'über') - 0.1, 0.25), { color: '#ffffff', rot: -0.03 });
});
scene('nein', { z1: 1.0, ty: 940, punch: 'nein' }, (p, lt) => {
  setPhoneDesk(lt);
  const ne = cue(p, 'nein');
  cbPollPhone(540, 900, 0.95, clamp((lt - 0.1) / 0.8), 0.5, 0.5, 12400); focusAt(540, 820, 200, 'phone');
  if (lt > ne) cbDefer(() => { for (let i = 0; i < 5; i++) { const u = mod(lt * 0.8 + i / 5, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.translate(200 + i * 170, 1300 - u * 500); cbShape(cbP.ell(0, 0, 36, 36), '#e0403a', { flat: true, shade: 0, lw: 4 }); cbText('NEIN', 0, 10, 22, { color: '#ffffff', stroke: 0 }); ctx.restore(); } });
  bigTextS('DAS HALBE INTERNET: NEIN', 540 + shake(lt, ne, 6), 380, 66, inK(lt, ne - 0.15, 0.25), { color: CORAL, rot: -0.03 });
});
// 16 …until the 15th gives you 23 degrees
scene('grad', { z1: 1.0, z2: 1.2, ty: 1000, closeKey: 'maja36', punch: 'dreiundzwanzig' }, (p, lt) => {
  setGardenEvening(lt);
  const gr = cue(p, 'dreiundzwanzig');
  const b = person(560, FEET + 150, 0.98, MAJA(36, { top: { type: 'shirt', color: '#2fb0a0' }, eyes: lt > gr ? 'happy' : 'open', mouth: lt > gr ? 'shout' : 'smile', arms: lt > gr ? ['high', 'high'] : ['front', 'hip'], look: 0.3 }));
  cbDefer(() => { const k = pop(lt, gr - 0.2); if (k > 0) { ctx.save(); ctx.translate(230, 760); ctx.scale(k, k); cbWarmThermo(0, 0, 1, clamp((lt - gr + 0.2) / 0.6), '23°'); ctx.restore(); } });
  bigTextS('23 GRAD!', 540 + shake(lt, gr, 8), 430, 120, inK(lt, gr - 0.1, 0.22), { color: RAPS, rot: -0.04 });
  mayAir(lt, 0.6, 'gd', { bf: 1 });
  sunWash(1);
});
// 17 a hot grill in the garden
scene('grill', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Grill' }, (p, lt) => {
  setGardenEvening(lt);
  const gr = cue(p, 'Grill');
  const b = person(330, FEET + 150, 0.95, MAJA(36, { top: { type: 'shirt', color: '#2fb0a0' }, eyes: 'happy', mouth: 'grin', arms: ['front', 'up'], look: 0.6, lean: wig(lt, 3, 0.04) }));
  cbLine([[b.head[0] + 120, b.chest + 40], [b.head[0] + 240, b.chest - 40]], { w: 8, c: '#9aa0aa' });
  cbGrill(700, FEET + 40, 1.1, lt); focusAt(700, FEET - 160, 120, 'grill');
  if (lt > gr) cbGlow(700, FEET - 160, 420, '#ff7a2a', 0.3 + 0.1 * Math.sin(lt * 9));
  bigTextS('HEISSER GRILL', 540 + shake(lt, gr, 6), 430, 96, inK(lt, gr - 0.1, 0.22), { color: '#ff8a3a', rot: -0.03 });
});
// 18 and even your most tired friends actually show up — with the baby, the dog, the yawns
scene('friends', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'auftauchen' }, (p, lt) => {
  setGardenEvening(lt);
  const mu = cue(p, 'müdesten'), au = cue(p, 'auftauchen');
  const arr = (i, t0, x) => sp(p, t0, i % 2 ? 1300 : -250, x, 'smooth');
  const j = person(arr(0, 0.0, 190), FEET + 190 + walkY(lt, 3, 14), 0.8, GRILLPAL(0, { eyes: lt < au ? 'closed' : 'happy', mouth: lt < au ? 'o' : 'grin', arms: ['front', 'wave'], look: 0.6, focus: undefined }));
  majaBaby(j.head[0] + 10, j.chest + 70, 0.5, { eyes: 'closed', mouth: 'smile', bow: undefined, blanket: '#ffd8a0' });
  person(arr(1, mu, 890), FEET + 190 + walkY(lt, 3, 14), 0.8, GRILLPAL(1, { eyes: lt < au ? 'closed' : 'happy', mouth: lt < au ? 'flat' : 'shout', arms: ['wave', 'front'], look: -0.6, focus: undefined }));
  person(arr(0, mu + 0.3, 360), FEET + 220 + walkY(lt, 3, 14), 0.72, GRILLPAL(2, { eyes: 'happy', mouth: 'grin', arms: ['high', 'down'], look: 0.5, focus: undefined }));
  const b = person(620, FEET + 160 + bounceY(lt, au, 40), 0.92, MAJA(36, { top: { type: 'shirt', color: '#2fb0a0' }, eyes: 'happy', mouth: lt > au ? 'shout' : 'grin', arms: lt > au ? ['high', 'high'] : ['wave', 'down'], look: -0.2 }));
  if (lt > au) { cbConfetti('fr', 30); sparkRing(b.head[0], b.head[1], 140, 6, 14); }
  bigTextS('ALLE KOMMEN!', 540 + shake(lt, au, 8), 430, 104, inK(lt, au - 0.1, 0.22), { color: RAPS, rot: -0.03 });
});
// 19 a survey of 40,000 people
scene('survey', { z1: 1.0, ty: 960, punch: 'vierzigtausend' }, (p, lt) => {
  setSurveyBoard(lt);
  const vi = cue(p, 'vierzigtausend');
  cbText('UMFRAGE', 540, 260, 64, { color: MAI2, stroke: 0 });
  const n = Math.round(8 + 22 * clamp((lt - vi + 0.2) / 0.8));
  for (let i = 0; i < n; i++) { const c = i % 6, r = Math.floor(i / 6); cbHead(180 + c * 144, 380 + r * 92, 34, { skin: [CB.skin.light, CB.skin.tan, CB.skin.brown, CB.skin.dark][(i * 7) % 4], hair: { style: ['short', 'bob', 'curly', 'bun', 'messy'][(i * 3) % 5], color: ['#3a2a20', '#e8c060', '#1d1412', '#b84a2a'][(i * 5) % 4] }, eyes: 'happy', mouth: 'smile', key: 'sv' + i }); }
  focusAt(540, 600, 220, 'board');
  bigTextS('40.000 MENSCHEN', 540 + shake(lt, vi, 6), 980, 96, inK(lt, vi - 0.1, 0.22), { color: CORAL, rot: -0.03 });
});
// 20 May-born adults rate themselves the luckiest: Maja gets the clover medal on a podium
scene('lucky', { z1: 1.0, z2: 1.2, ty: 1000, closeKey: 'maja36', punch: 'Glücklichsten' }, (p, lt) => {
  setGoldMai(lt);
  const gl = cue(p, 'Glücklichsten');
  for (const [x, h, c, m] of [[240, 160, '#c8ccd4', 'MÄR'], [840, 120, '#e0a070', 'JUL']]) { cbShape(cbP.rr(x - 130, FEET - h + 60, 260, h + 200, 12), c, { bb: [FEET - h + 60, FEET + 260], shade: 8, lw: 5 }); cbText(m, x, FEET - h + 140, 50, { color: '#ffffff', stroke: 8 }); }
  cbShape(cbP.rr(410, FEET - 60, 260, 320, 12), RAPS, { bb: [FEET - 60, FEET + 260], shade: 8, lw: 5 }); cbText('MAI', 540, FEET + 40, 60, { color: '#ffffff', stroke: 8 });
  const b = person(540, FEET - 70 + (lt > gl ? bounceY(lt, gl, 40) : 0), 0.9, MAJA(36, { top: { type: 'shirt', color: '#2fb0a0' }, eyes: 'happy', mouth: lt > gl ? 'shout' : 'grin', arms: lt > gl ? ['high', 'high'] : ['front', 'front'] }));
  if (lt > gl - 0.2) cbClover(b.head[0], b.chest + 60, 0.6 * pop(lt, gl - 0.2), lt);
  if (lt > gl) cbConfetti('lk', 36);
  bigTextS('DIE GLÜCKLICHSTEN!', 540 + shake(lt, gl, 8), 430, 84, inK(lt, gl - 0.1, 0.22), { color: '#3fae5e', rot: -0.03 });
});
// 21 the winter kids lose it in the comments
scene('comments', { z1: 1.0, ty: 940, punch: 'ausrasten' }, (p, lt) => {
  setSnowyBack(lt);
  const wi = cue(p, 'Winterkinder'), au = cue(p, 'ausrasten');
  cbCommentPhone(540 + shake(lt, au, 10), 900, 0.95, lt, [
    { t: 'MANIPULIERT!!!', skin: CB.skin.light, cap: '#3f7fd9', c: '#e0403a' },
    { t: 'Fake-Studie 😡', skin: CB.skin.tan, cap: '#e0403a' },
    { t: 'Januar ist besser!', skin: CB.skin.brown, cap: '#3fae5e' },
    { t: 'NIEMALS!!', skin: CB.skin.dark, cap: '#8a5ad8', c: '#e0403a' }], clamp(0.3 + (lt - wi + 0.2) / 1.4));
  focusAt(540, 820, 200, 'phone');
  bigTextS('WINTERKINDER RASTEN AUS', 540 + shake(lt, au, 8), 380, 66, inK(lt, au - 0.15, 0.22), { color: '#ffffff', rot: -0.03 });
});

// ---------------------------------------------------------------- 42: no shovel, no Dispo, no 35 degrees
function noScene(p, lt, word, icon, txt, setFn, o = {}) {
  setFn(lt);
  const k = cue(p, word);
  const b = person(o.x ?? 540, FEET + 150 + (lt > k ? bounceY(lt, k + 0.3, 20) : 0), 0.95, MAJA(42, { top: { type: 'shirt', color: '#ffffff' }, eyes: 'happy', mouth: lt > k ? 'grin' : 'smile', arms: o.arms || ['hip', 'wave'], look: 0.3 }));
  cbDefer(() => { cbNoSign(540, 620, 150, pop(lt, k - 0.1), (x, y) => icon(x, y, 1.0)); });
  bigTextS(txt, 540 + shake(lt, k + 0.2, 6), 380, 84, inK(lt, k, 0.22), { color: o.c || '#ffffff', rot: -0.03 });
  return b;
}
scene('noSnow', { z1: 1.0, ty: 1060 }, (p, lt) => { noScene(p, lt, 'Schneeschippen', iconShovel, 'KEIN SCHNEE', (l) => { setMaiPark(l); }, { arms: ['high', 'hip'] }); mayAir(lt, 0.6, 'ns'); });
scene('noDispo', { z1: 1.0, ty: 1060 }, (p, lt) => { noScene(p, lt, 'Dispo', iconDispo, 'KEIN DISPO', (l) => { setGoldMai(l); }, { arms: ['front', 'wave'], c: RAPS }); euro(lt, cue(p, 'Dispo'), 18, 'nd'); });
scene('noHeat', { z1: 1.0, ty: 1060 }, (p, lt) => { noScene(p, lt, 'fünfunddreißig', iconHeat, 'KEINE 35 GRAD', (l) => { setOstseeBeach(l); }, { arms: ['cheek', 'wave'], c: SKY }); });
// ---------------------------------------------------------------- finale: quietly the best day in the whole calendar
scene('finale', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'beste' }, (p, lt) => {
  setRapsHammock(lt);
  const be = cue(p, 'beste'), ka = cue(p, 'Kalender');
  cbHammock(540, FEET - 20, 1.45, lt, (x, y) => { cbHead(x - 60, y - 40, 70, { ...MAJA(42), eyes: 'closed', mouth: 'smile', key: 'maja42' }); focusAt(x - 60, y - 40, 70, 'maja'); });
  cbDefer(() => { const k = pop(lt, ka - 0.3); if (k > 0) { ctx.save(); ctx.translate(800, 760); ctx.rotate(0.08); ctx.scale(0.42 * k, 0.42 * k); cbMaiCal(0, 0, 1, { crown: clamp((lt - ka) / 0.3), k15: 1 }); ctx.restore(); } });
  mayAir(lt, 1, 'fin', { bf: 2 });
  bigTextS('GANZ LEISE…', 540, 360, 76, inK(lt, 0.0, 0.25), { color: '#ffffff', rot: -0.03 });
  bigTextS('DER BESTE TAG!', 540 + shake(lt, be, 6), 470, 96, inK(lt, be - 0.1, 0.25), { color: RAPS, rot: 0.02 });
  sunWash(1);
});
scene('question', { z1: 1.0, ty: 880 }, (p, lt) => {
  setCard(MAI);
  const d = lt < 1.0 ? 1 + (Math.floor(lt * 18) % 31) : 0;
  cbDefer(() => { ctx.save(); ctx.translate(540, 900); ctx.rotate(wig(lt, 3, 0.03)); ctx.scale(pop(lt, 0), pop(lt, 0)); cbShape(cbP.rr(-220, -230, 440, 460, 40), '#ffffff', { flat: true, shade: 0, lw: 8 }); cbShape(cbP.rr(-220, -230, 440, 110, [40, 40, 0, 0]), CORAL, { flat: true, shade: 0, lw: 8 }); cbText('DEIN TAG', 0, -158, 52, { color: '#ffffff', stroke: 0 }); cbText(d ? String(d) : '?', 0, 120, 230, { color: d ? CB.line : MAI2, stroke: 0 }); ctx.restore();
    cbPetals(lt, 14, 'q', { a: 0.9 }); bigText('UND DU?', 540, 390, 90, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('AN WELCHEM TAG?', 540, 510, 76, inK(lt, 0.4, 0.25), { color: RAPS, rot: 0.02 }); });
  focusAt(540, 900, 200, 'card');
});
