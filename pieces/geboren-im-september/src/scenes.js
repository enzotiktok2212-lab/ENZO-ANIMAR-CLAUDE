// =====================================================================
//  SCENES — "Warum es blöd ist, im September geboren zu sein" (German). One function per action; p.base = the
//  action's first word, p.setup = 1..n (the shots of the action). lt = TT - p.base. Every action lands on its word
//  (cue), one clear gesture per shot. Heads drawn with focus:'…' are the subject the camera centres.
//  World: the hero Jonas (sapphire hoodie, red curls), Papa's ugly Christmas sweater, the closed Freibad, the pony
//  party, Lebkuchen in September, the Virgo glyph, the Wiesn, the parcel, the Gymnasium, and the circle closing.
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
const KIDF = (i, o = {}) => FRIEND(i, { age: 'small', ...o });
const tear = (x, y, lt, n = 2) => { for (let i = 0; i < n; i++) drip(x + (i ? 40 : -40), y, lt, i * 0.5); };
const HA = (lt, t0) => cbDefer(() => { for (let i = 0; i < 4; i++) bigText('HA', 170 + i * 250, 700 + (i % 2) * 90 + Math.sin(TT * 10 + i) * 10, 84, inK(lt, t0 + i * 0.12, 0.2), { color: CB.yellow, rot: (i % 2 ? 1 : -1) * 0.15 }); });
// mom in the maternity, with or without the baby (o.red: 0..1 blushing)
const momAt = (x, s, lt, o = {}) => personAt(x, FEET + 120, s, MAMA_S({ eyes: o.eyes || 'happy', mouth: o.mouth || 'smile', arms: o.arms || ['front', 'front'], red: o.red || 0, blush: o.red ? 1 : 0.4, look: o.look || 0, lean: wig(lt, 2, 0.03), key: o.key || 'mama',
  hold: o.baby ? (hx, shY) => sepBaby(0, shY + 150, 1.0, { eyes: o.babyEyes || 'happy', mouth: o.babyMouth || 'grin' }) : undefined }));

// ---------------------------------------------------------------- 1 the hook (the original's line, translated): a crying newborn, the SEP 9 neon, the title
scene('hook', { z1: 1.1, ty: 980 }, (p, lt) => {
  setMaternity25(lt, { bunting: false });
  L25(0.6, () => { ctx.save(); ctx.translate(800, 700); const fl = 0.85 + 0.15 * Math.sin(lt * 23) * Math.sin(lt * 7);
    cbGlow(0, 0, 260, '#7fb0ff', 0.55 * fl); cbShape(cbP.rr(-100, -100, 200, 200, 32), '#16203f', { flat: true, shade: 0, lw: 6 });
    ctx.save(); ctx.shadowColor = '#7fb0ff'; ctx.shadowBlur = 30 * fl; cbText('9', 0, 46, 130, { color: '#e2eeff', stroke: 0 }); ctx.restore(); ctx.restore(); });
  const rock = Math.sin(lt * 5.2), cry = lt < 2.0 && Math.sin(lt * 5.5) > -0.3;
  const b = momAt(470 + rock * 14, 1.0, lt, { eyes: 'wide', mouth: 'wavy', baby: true, babyEyes: 'closed', babyMouth: cry ? 'shout' : 'frown', look: 0.4 });
  cbDefer(() => { for (const [t0, x, y, r] of [[0.15, 250, 760, -0.12], [0.9, 840, 1150, 0.12]]) { const u = (lt - t0) / 0.6; if (u < 0 || u > 1) continue; bigText('UÄÄÄH!', x, y, 90, u < 0.3 ? EZ.back(u / 0.3) : u > 0.8 ? 1 - (u - 0.8) / 0.2 : 1, { color: '#9fc4ff', rot: r }); } });
  const im = cue(p, 'im');
  cbDefer(() => {
    bigText('WARUM ES BLÖD IST,', 540 + shake(lt, 0.02, 8), 370, 74, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 });
    bigText('IM SEPTEMBER', 540, 480, 104, inK(lt, im - 0.1, 0.25), { color: '#9fc4ff', rot: 0.02 });
    bigText('GEBOREN ZU SEIN', 540, 590, 72, inK(lt, im + 0.35, 0.25), { color: CB.yellow, rot: -0.02 });
  });
});
// 2 the promise: a shaking box marked 16
scene('promise', { z1: 1.0, z2: 1.15, ty: 960 }, (p, lt) => {
  setCard('#dce8ff');
  const sc = cue(p, 'Schlimmste'), se = cue(p, 'sechzehn');
  cbMystery(540, 1080, 1.25, 0, lt); focusAt(540, 920, 200, 'box');
  for (let i = 0; i < 5; i++) { const u = mod(lt * 0.7 + i / 5, 1); ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); cbText('?', 300 + i * 120, 900 - u * 260, 60 + (i % 2) * 20, { color: SEP, stroke: 8 }); ctx.restore(); }
  label('DAS SCHLIMMSTE…', 540, 420, 62, inK(lt, sc - 0.1, 0.25), SEP, '#fff', -0.03);
  bigTextS('MIT 16', 540 + shake(lt, se, 10), 560, 120, inK(lt, se - 0.08, 0.25), { color: CB.yellow, rot: 0.03 });
});
// 3 born on the 9th: the calendar pops, mom holds you
scene('born9', { z1: 1.0, z2: 1.2, closeKey: 'mama', punch: '9' }, (p, lt) => {
  setHospitalNight();
  const nn = cue(p, '9');
  momAt(540, 1.0, lt, { baby: true, eyes: 'happy', mouth: 'grin' });
  cbDefer(() => { const k = inK(lt, nn - 0.1, 0.3); if (k > 0) { ctx.save(); ctx.translate(800, 620); ctx.scale(k * 0.62, k * 0.62); ctx.rotate(0.08); cbCal(0, 0, 1, 'SEPTEMBER', '9', { head: SEP }); ctx.restore(); } });
  if (lt > nn) sparkRing(800, 620, 170, 6, 14);
  label('9. SEPTEMBER', 540, 400, 60, inK(lt, nn - 0.05, 0.25), '#ffffff', SEP2, -0.03);
});
// 4 Papa can't wait: he bursts in, in the Christmas sweater
scene('dadRush', { z1: 1.0, z2: 1.2, ty: 960, punch: 'Weihnachtspulli' }, (p, lt) => {
  setCorridor(); cbLightWash(540, 300);
  const st = cue(p, 'stürmt'), wp = cue(p, 'Weihnachtspulli');
  const x = lt < st ? 1300 : lerp(1300, 560, EZ.back(clamp((lt - st) / 0.45)));
  const run = lt > st && lt < st + 0.5;
  const d = personAt(x, FEET + 130 + (run ? walkY(lt, 4, 26) : 0), 1.0, PAPA_S({ eyes: 'happy', mouth: 'shout', arms: run ? ['up', 'up'] : ['wave', 'up'], lean: run ? -0.15 : wig(lt, 3, 0.04) }));
  if (run) for (let i = 0; i < 4; i++) cbLine([[x + 90 + i * 10, FEET - 300 + i * 70], [x + 260 + i * 30, FEET - 300 + i * 70]], { w: 8, c: 'rgba(255,255,255,0.85)' });
  if (lt > wp) cbSnow(lt - wp, 22, 'dr');
  label('ER KANN NICHT WARTEN!', 540, 400, 52, inK(lt, 0.1, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('WEIHNACHTSPULLI!', 540, 520, 82, inK(lt, wp - 0.05, 0.25), { color: '#ff6b5a', rot: 0.03 });
});
// 5 he lifts you: "Unser Weihnachtsgeschenk!"
scene('dadLift', { z1: 1.0, z2: 1.2, punch: 'Weihnachtsgeschenk' }, (p, lt) => {
  setMaternity25(lt);
  const he = cue(p, 'hebt'), un = cue(p, 'Unser');
  const up = EZ.back(clamp((lt - he) / 0.4));
  personAt(540, FEET + 130, 1.0, PAPA_S({ eyes: 'happy', mouth: lt > un - 0.1 ? 'shout' : 'grin', arms: ['high', 'high'],
    hold: (hx, shY) => { sepBaby(0, shY - 120 - 120 * up, 1.0, { eyes: 'happy', mouth: 'grin' }); cbGiftBow(0, shY - 30 - 120 * up, 0.8 * inK(lt, un, 0.3), '#d8322c'); } }));
  if (lt > un) { cbConfetti('lift', 40); sparkRing(540, 600, 300, 8, 18); }
  say('UNSER WEIHNACHTSGESCHENK!', lt, un - 0.05, { y: 420, ty: 560, size: 50 });
});
// 6 Mama turns bright red
scene('momBlush', { z1: 1.05, z2: 1.3, ty: 940, punch: 'knallrot' }, (p, lt) => {
  setRadial('#ffd8cc', '#ffc4b4');
  const kr = cue(p, 'knallrot'), r = clamp((lt - kr + 0.2) / 0.4);
  momAt(540, 1.05, lt, { baby: true, eyes: r > 0.5 ? 'closed' : 'wide', mouth: 'wavy', red: r, arms: ['front', 'front'] });
  if (r > 0.5) for (let i = 0; i < 3; i++) { const u = mod(lt * 1.5 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbText('~', 420 + i * 120, 560 - u * 120, 60, { color: '#fff', stroke: 8 }); ctx.restore(); }
  bigTextS('KNALLROT!', 540 + shake(lt, kr, 10), 440, 120, inK(lt, kr - 0.05, 0.25), { color: '#ff4436', rot: -0.04 });
});
// 7 "Warum… verstehst du erst später": mom hides her face, a big question mark
scene('whyLater', { z1: 1.0, z2: 1.2, ty: 960 }, (p, lt) => {
  setDark('#2a2140', '#3d2f5c'); cbGlow(540, 900, 600, '#ffcf8a', 0.25);
  const sp = cue(p, 'später');
  momAt(540, 1.0, lt, { eyes: 'closed', mouth: 'wavy', red: 0.8, arms: ['cheek', 'cheek'] });
  cbDefer(() => bigText('?', 820 + Math.sin(lt * 6) * 12, 620, 200, inK(lt, 0.0, 0.25), { color: CB.yellow, rot: 0.15 }));
  label('WARUM?', 540, 400, 66, inK(lt, 0.0, 0.25), '#ffffff', CB.line, -0.03);
  label('…ERST SPÄTER', 540, 510, 50, inK(lt, sp - 0.2, 0.25), SEP, '#fff', 0.03);
});

// ---------------------------------------------------------------- age cards
const SETS_AGE = { 5: () => setStreet(), 7: (lt) => setSchoolFront(lt), 9: (lt) => setCityMorning(lt), 12: (lt) => setClass25(lt), 16: () => setBedroom(), 18: (lt) => setMountain(lt), 20: (lt) => setOffice(lt), 30: () => { setCorridor(); cbLightWash(540, 300); } };
scene('ageCard', { z1: 1.0, ty: 1040 }, (p, lt) => {
  (SETS_AGE[p.age] || setHome)(lt);
  cbDefer(() => {
    const k = inK(lt, 0.0, 0.3);
    ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-0.04 + wig(lt, 5, 0.02));
    ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12;
    const w = Math.max(560, cbTextW(p.title, 150) + 120);
    ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-w / 2, -130, w, 260, 36); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
    cbText(p.title, 0, 56, 150, { color: p.c1 || SEP });
    ctx.restore();
    if (p.sub) labelW(p.sub, 540, 700, 50, inK(lt, cue(p, p.subAt || '') - 0.1, 0.25), p.subBg || CB.yellow, CB.line, 0.03);
  });
  const y = FEET + 140 + 420 * (1 - EZ.back(clamp((lt - 0.05) / 0.35)));
  const P = p.age === 18 ? JS(18, { top: { type: 'tee', color: '#ffffff', print: (x, yy) => { cbShape(cbP.rr(x - 50, yy - 30, 100, 60, 6), '#5bc0ff', { flat: true, shade: 0, lw: 2 }); } } }) : JS(p.age);
  const mood = p.mood || { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'] };
  heroS(540, y + bounceY(lt, 0.4, 40), p.age >= 16 ? 1.0 : 1.05, { ...P, ...mood, lean: wig(lt, 7, 0.06) });
  if (p.age === 20) { cbCupcake(800, FEET + 40, 0.9, SEP); cbShape(cbP.rr(793, FEET - 70, 14, 50, 4), CB.yellow, { flat: true, shade: 0, lw: 2 }); cbShape(cbP.ell(800, FEET - 82, 9, 15), '#ffb11f', { flat: true, shade: 0, lw: 2 }); }
});

// ---------------------------------------------------------------- 5: the Freibad closed yesterday → summer is over
scene('poolClosed', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'zugemacht' }, (p, lt) => {
  setFreibad25(lt, { lock: true });
  const zu = cue(p, 'zugemacht'), stop = lt > zu - 0.1;
  const x = stop ? 540 : lerp(-200, 540, EZ.o3(clamp(lt / 0.8)));
  heroS(x, FEET + 150 + (stop ? 0 : walkY(lt, 3.5, 28)), 0.95, JS(5, { eyes: stop ? 'wide' : 'happy', mouth: stop ? 'o' : 'grin', arms: stop ? ['cheek', 'cheek'] : ['up', 'up'],
    hold: (hx, shY) => cbSwimRing(0, shY + 150, 0.8, '#ff5f8f') }));
  label('GESCHLOSSEN', 540, 420, 72, inK(lt, zu - 0.1, 0.25), '#e0403a', '#fff', 0.04);
  label('SEIT GESTERN', 540, 530, 44, inK(lt, cue(p, 'gestern') - 0.1, 0.25), '#ffffff', CB.line, -0.03);
});
scene('summerOver', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setRainy();
  cbAutumn(lt, 22, 'so');
  cbRainCloud(540, 470, 0.9, 1, lt);
  const h = heroS(540, FEET + 150, 0.95, JS(5, { eyes: 'teary', mouth: 'frown', arms: ['down', 'down'], hold: (hx, shY) => cbSwimRing(0, shY + 230, 0.8 * (1 - 0.4 * clamp(lt / 1.2)), '#ff5f8f') }));
  tear(540, h.head[1] + 20, lt);
  label('SOMMER VORBEI', 540, 330, 56, inK(lt, cue(p, 'Sommer') - 0.1, 0.25), '#e07a2a', '#fff', -0.03);
});

// ---------------------------------------------------------------- 7: three birthdays in one week → three parties on one Saturday → everyone at the pony
scene('weekCal', { z1: 1.0, z2: 1.15, ty: 1060 }, (p, lt) => {
  setLockers();
  const wo = cue(p, 'Woche');
  [[220, 0], [540, 1], [860, 2]].forEach(([x, i], k) => { const up = inK(lt, k * 0.35, 0.25);
    personAt(x, FEET + 170, 0.78, KIDF(i, { eyes: 'happy', mouth: 'shout', arms: up > 0.5 ? ['high', 'down'] : ['down', 'down'], key: 'wk' + i, hold: up > 0.5 ? (hx, shY) => cbPartyHat(0, shY - 200, 0.5, 0.1, ['#ff5f8f', '#9be37a', '#ffd23f'][k]) : undefined })); });
  cbDefer(() => { const k = inK(lt, wo - 0.25, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); cbWeek(0, 0, 0.9, lt - wo + 0.25); ctx.restore(); } });
  label('3 GEBURTSTAGE', 540, 360, 58, inK(lt, 0.05, 0.25), CB.yellow, CB.line, -0.03);
});
scene('threeParties', { z1: 1.0, z2: 1.15, ty: 1000, punch: 'Samstag' }, (p, lt) => {
  setRadial('#fff0a8', '#ffe27a');
  const sa = cue(p, 'Samstag');
  heroS(540, FEET + 150, 0.95, JS(7, { eyes: lt > sa ? 'wide' : 'open', mouth: lt > sa ? 'o' : 'flat', arms: ['front', 'front'], look: Math.sin(lt * 4) * 0.8 }));
  cbDefer(() => { [[230, '#ff8fb0', 'PARTY!', -0.12], [540, '#9be37a', 'PARTY!', 0.03], [850, '#ffd23f', 'PARTY!', 0.12]].forEach(([x, c, t, r], i) => { const k = inK(lt, 0.05 + i * 0.25, 0.25); if (k > 0) { ctx.save(); ctx.translate(x, 640); ctx.scale(k, k); cbInvite(0, 0, 0.9, c, t, r); ctx.restore(); } }); });
  bigTextS('SAMSTAG!', 540 + shake(lt, sa, 10), 420, 110, inK(lt, sa - 0.05, 0.25), { color: '#e0403a', rot: -0.03 });
});
scene('aloneParty', { z1: 1.0, z2: 1.25, ty: 1000 }, (p, lt) => {
  setHome();
  cbShape(cbP.rr(300, FEET - 40, 480, 40, 10), '#fffaf0', { bb: [FEET - 40, FEET], shade: 6 }); cbShape(cbP.rr(320, FEET, 440, 150, 8), '#ff8fb0', { bb: [FEET, FEET + 150], shade: 8 });
  cbCake(540, FEET - 40, 0.42, { c1: '#bcd6ff' });
  const h = heroS(540, FEET - 30, 0.85, JS(7, { eyes: 'open', mouth: 'flat', arms: ['down', 'down'], look: Math.sin(lt * 2) * 0.9, hold: (hx, shY) => cbPartyHat(0, shY - 200, 0.5, 0.25, SEP) }));
  cbDefer(() => { cbText('zirp… zirp…', 820, 1000 + Math.sin(lt * 12) * 4, 40, { color: '#fff', stroke: 8 }); });
  label('RATE MAL…', 540, 380, 64, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});
scene('pony', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Pony' }, (p, lt) => {
  setGarden25(lt);
  const po = cue(p, 'Pony'), k = EZ.back(clamp((lt - po + 0.25) / 0.4));
  cbPony(540 + (1 - k) * 700, FEET + 120, 1.15, lt);
  personAt(540 + (1 - k) * 700, FEET - 140 + Math.abs(Math.sin(lt * 8)) * -14, 0.6, KIDF(3, { eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], key: 'rider' }));
  [[170, 0], [300, 1], [830, 2], [960, 4]].forEach(([x, i], j) => personAt(x, FEET + 200 + walkY(lt + j, 3, 20), 0.6, KIDF(i, { eyes: 'happy', mouth: 'shout', arms: ['high', j % 2 ? 'wave' : 'high'], look: x < 540 ? 0.8 : -0.8, key: 'pk' + i })));
  focusAt(540, FEET - 120, 220, 'pony');
  if (lt > po) cbConfetti('pony', 40);
  bigTextS('DAS PONY!', 540, 420, 110, inK(lt, po - 0.05, 0.25), { color: '#ff8fb0', rot: 0.03 });
});
// ---------------------------------------------------------------- the fact: not bad luck, statistics (Germany, Destatis)
scene('statistic', { z1: 1.0, z2: 1.15, ty: 960, punch: 'Statistik' }, (p, lt) => {
  setCard('#dce8ff');
  const st = cue(p, 'Statistik');
  cbBars(540, 1020, 1.0, clamp((lt - 0.2) / 1.0)); focusAt(540, 900, 260, 'bars');
  label('KEIN PECH…', 540, 400, 62, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('STATISTIK!', 540 + shake(lt, st, 8), 520, 104, inK(lt, st - 0.05, 0.25), { color: SEP, rot: 0.03 });
});
scene('babiesDE', { z1: 1.0, z2: 1.15, ty: 960, punch: 'zweitausenddreihundert' }, (p, lt) => {
  setCard('#e9f4ff');
  const off = lt * 160;
  for (let r = -2; r < 10; r++) for (let c = 0; c < 5; c++) {
    const x = 110 + c * 215 + (r % 2) * 50, y = mod(r * 230 + off, 2300) - 200;
    cbShape(cbP.rr(x - 90, y - 110, 180, 220, 30), '#ffffff', { bb: [y - 110, y + 110], shade: 8 });
    cbHead(x, y - 20, 50, { skin: [CB.skin.light, CB.skin.tan, CB.skin.brown, CB.skin.dark][(r + c + 8) % 4], hair: { style: 'tuft', color: CB.hair.brown }, eyes: (r + c) % 3 ? 'closed' : 'happy', mouth: 'smile', key: 'bs' + r + c });
    cbShape(cbP.rr(x - 70, y + 20, 140, 70, 24), [CB.mint, CB.pink, '#bfe3ff', CB.yellow][(r * 3 + c + 20) % 4], { bb: [y + 20, y + 90], shade: 5 });
  }
  focusAt(540, 900, 240, 'sea');
  const zw = cue(p, 'zweitausenddreihundert'), jt = cue(p, 'Jeden');
  cbDefer(() => { cbFlagDE(150, 330, 0.8);
    const n = Math.round(2300 * EZ.o3(clamp((lt - zw + 0.2) / 0.9)));
    const k = inK(lt, zw - 0.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); cbShape(cbP.rr(-330, -120, 660, 240, 30), '#fffaf0', { flat: true, shade: 0, lw: 7 }); cbText('+' + n.toLocaleString('de-DE'), 0, 30, 130, { color: CB.coral, stroke: 0 }); cbText('BABYS IM SEPTEMBER', 0, 92, 36, { color: CB.line, stroke: 0 }); ctx.restore(); } });
  label('JEDEN TAG!', 540, 790, 64, inK(lt, jt - 0.05, 0.25), CB.yellow, CB.line, 0.03);
  label('IN DEUTSCHLAND', 540, 380, 50, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
});

// ---------------------------------------------------------------- 9: party shopping → Lebkuchen already → a Lebkuchenherz on the cake
scene('xmasStore', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Lebkuchen' }, (p, lt) => {
  setXmasStore25(lt);
  const le = cue(p, 'Lebkuchen'), sh = lt > le - 0.1;
  const x = sh ? 540 : lerp(1300, 540, EZ.o3(clamp(lt / 0.6)));
  heroS(x, FEET + 150 + (sh ? bounceY(lt, le, 70) : walkY(lt, 3, 22)), 0.95, JS(9, { eyes: sh ? 'wide' : 'happy', mouth: sh ? 'shout' : 'grin', arms: sh ? ['up', 'up'] : ['front', 'front'],
    hold: sh ? undefined : (hx, shY) => { cbShape(cbP.rr(-60, shY + 80, 120, 160, 6), '#fffaf0', { flat: true, shade: 0, lw: 3 }); cbText('PARTY', 0, shY + 130, 24, { color: CB.line, stroke: 0 }); } }));
  if (sh) for (let i = 0; i < 22; i++) { const R = RNG('sn' + i); cbStar(mod(R.r(0, W) + Math.sin(lt * 2 + i) * 40, W), mod(R.r(0, H) + lt * 260, H), 10 + (i % 3) * 4, '#ffffff'); }
  label('LEBKUCHEN?!', 540, 400, 66, inK(lt, le - 0.05, 0.25), '#8a4a22', '#fff', -0.03);
  label('& SPEKULATIUS', 540, 510, 46, inK(lt, cue(p, 'Spekulatius') - 0.1, 0.25), CB.yellow, CB.line, 0.03);
});
scene('lebkuchenCake', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Lebkuchenherz' }, (p, lt) => {
  setKitchen();
  const lh = cue(p, 'Lebkuchenherz');
  cbShape(cbP.rr(200, FEET + 20, 680, 46, 14), '#ffffff', { bb: [FEET + 20, FEET + 66], shade: 6 }); cbShape(cbP.rr(230, FEET + 66, 620, 220, 10), '#ffcf86', { bb: [FEET + 66, FEET + 286], shade: 10 });
  personAt(540, FEET - 60, 0.95, JS(9, { eyes: lt > lh ? 'open' : 'happy', mouth: lt > lh ? 'flat' : 'grin', brows: lt > lh ? -0.7 : 0, arms: lt > lh ? ['down', 'down'] : ['up', 'up'] }));
  cbCake(540, FEET + 30, 0.6, { c1: '#bcd6ff' });
  if (lt > lh - 0.5) { const y = springMove(p.base + lh - 0.5, 200, FEET - 230, SPRING.playful); cbLine([[540, -100], [540, y - 140]], { w: 5, c: '#d8322c' }); ctx.save(); ctx.translate(540, y); cbLebkuchenHerz(0, 0, 0.95, 0, 'FROHES FEST'); ctx.restore(); }
  bigTextS('EIN LEBKUCHENHERZ', 540, 420, 80, inK(lt, lh - 0.05, 0.25), { color: '#c0703a', rot: -0.03 });
});
// ---------------------------------------------------------------- 12: Virgo → the whole class laughs
scene('virgo', { z1: 1.0, z2: 1.25, ty: 1000, punch: 'Jungfrau' }, (p, lt) => {
  setNightSky(lt);
  personAt(800, FEET + 170, 0.8, KIDF(0, { age: 'kid', eyes: 'open', mouth: 'o', look: -0.8, arms: ['chin', 'down'], key: 'asker' }));
  heroS(420, FEET + 150, 0.95, JS(12, { eyes: 'happy', mouth: 'smile', arms: ['hip', 'wave'], look: 0.5, focus: 'virgo' }));
  cbDefer(() => cbVirgo(540, 560, 0.9, inK(lt, 0.0, 0.3), lt));
  label('JUNGFRAU', 540, 360, 60, inK(lt, 0.05, 0.25), '#9fc4ff', CB.line, -0.03);
});
scene('classLaugh', { z1: 1.0, z2: 1.15, ty: 1000, punch: 'kaputt' }, (p, lt) => {
  setClass25(lt);
  const ka = cue(p, 'kaputt');
  heroS(540, FEET + 110, 1.0, JS(12, { red: EZ.io(clamp(lt / 0.6)), eyes: 'closed', mouth: 'wavy', arms: ['cheek', 'cheek'], sq: 0.02 * Math.sin(lt * 14) }));
  [[160, 1], [330, 2], [750, 3], [920, 4]].forEach(([x, i], j) => personAt(x, FEET + 230 + Math.abs(Math.sin(lt * 9 + j)) * -12, 0.66, KIDF(i, { age: 'kid', eyes: 'closed', mouth: 'grin', arms: ['hip', j % 2 ? 'point' : 'hip'], look: x < 540 ? 0.8 : -0.8, lean: Math.sin(lt * 9 + j) * 0.12, key: 'cl' + i })));
  HA(lt, 0.0);
  bigTextS('KAPUTTLACHEN!', 540 + shake(lt, ka, 8), 430, 86, inK(lt, ka - 0.05, 0.25), { color: CB.yellow, rot: 0.03 });
});
// ---------------------------------------------------------------- 16: count back nine months → December → Papa's sweater → oh no
scene('countBack', { z1: 1.0, z2: 1.2, ty: 1020 }, (p, lt) => {
  setHome();
  const M = ['SEPTEMBER', 'AUGUST', 'JULI', 'JUNI', 'MAI', 'APRIL', 'MÄRZ', 'FEBRUAR', 'JANUAR', 'DEZEMBER'];
  const n = Math.min(9, Math.floor(lt * 5.2));
  personAt(540, FEET + 140, 1.0, JS(16, { eyes: 'open', mouth: n === 9 ? 'o' : 'flat', arms: ['up', 'down'], look: 0 }));
  cbDefer(() => { cbCal(540, 600, 0.75, M[n], n === 9 ? '!' : '9', { head: n === 9 ? '#2f8a4a' : SEP, rot: wig(lt, 8, 0.04) }); });
  label('−' + n + ' MONATE', 540, 360, 54, inK(lt, 0.1, 0.2), '#ffffff', CB.line, -0.03);
});
scene('xmasNight', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Pulli' }, (p, lt) => {
  setXmas25(lt);
  cbTree(300, FEET + 100, 0.95, lt);
  const pu = cue(p, 'Pulli');
  personAt(720, FEET + 140, 0.95, PAPA_S({ eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], look: -0.3 }));
  if (lt > pu - 0.1) sparkRing(720, 900, 220, 8, 18);
  label('DEZEMBER', 540, 380, 60, inK(lt, 0.0, 0.25), '#2f8a4a', '#fff', -0.03);
  label('WEIHNACHTEN', 540, 490, 50, inK(lt, cue(p, 'Weihnachten') - 0.1, 0.25), '#d8322c', '#fff', 0.03);
  label('PAPAS PULLI…', 540, 600, 46, inK(lt, pu - 0.1, 0.25), CB.yellow, CB.line, -0.02);
});
scene('ohNo', { z1: 1.1, z2: 1.35, ty: 940, punch: 'nein' }, (p, lt) => {
  setRadial('#c8f0c0', '#b0e0a8');
  personAt(540, FEET + 100, 1.15, JS(16, { tint: ['#6fbf5a', 0.45 * EZ.io(clamp(lt / 0.5))], eyes: 'wide', mouth: 'wavy', arms: ['cheek', 'cheek'], sq: 0.03 * Math.sin(lt * 30) }));
  bigTextS('OH NEIN!', 540 + shake(lt, cue(p, 'nein'), 12), 430, 130, inK(lt, 0.0, 0.25), { color: '#e0403a', rot: -0.04 });
});
// ---------------------------------------------------------------- 18: the Wiesn — a Lebkuchenherz with your name
scene('oktoberfest', { z1: 1.0, z2: 1.15, ty: 1000 }, (p, lt) => {
  setWiesn25(lt);
  const ok = cue(p, 'Oktoberfest');
  heroS(540, FEET + 150, 0.95, JS(18, { top: { type: 'tee', color: '#ffffff' }, eyes: 'happy', mouth: 'shout', arms: ['high', 'up'], lean: wig(lt, 6, 0.08) }));
  [[220, 0], [860, 2]].forEach(([x, i], k) => personAt(x, FEET + 170 + Math.abs(Math.sin(lt * 7 + k)) * -10, 0.78, FRIEND(i, { age: 'teen', eyes: 'happy', mouth: 'shout', arms: [k ? 'down' : 'high', k ? 'high' : 'down'], look: k ? -0.6 : 0.6, key: 'ok' + i })));
  if (lt > ok) cbConfetti('wiesn', 30);
  label('DIE GANZE CLIQUE', 540, 380, 52, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('OKTOBERFEST!', 540, 500, 96, inK(lt, ok - 0.05, 0.25), { color: '#5bc0ff', rot: 0.03 });
});
scene('lebkuchenName', { z1: 1.0, z2: 1.25, ty: 1000, punch: 'Namen' }, (p, lt) => {
  setRadial('#ffe0b8', '#ffd0a0');
  const na = cue(p, 'Namen'), le = cue(p, 'Lebkuchenherz');
  personAt(540, FEET + 150, 1.0, JS(18, { top: { type: 'tee', color: '#ffffff' }, eyes: 'happy', mouth: lt > na ? 'grin' : 'smile', blush: 1, arms: ['front', 'front'],
    hold: (hx, shY) => { const k = inK(lt, le - 0.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(0, shY + 150); ctx.scale(k, k); cbLebkuchenHerz(0, 0, 1.0, 0, lt > na - 0.1 ? 'JONAS' : 'ALLES GUTE'); ctx.restore(); } } }));
  if (lt > na) cbHearts(540, 800, lt - na, 6);
  label('WIEDER?!', 540, 380, 60, inK(lt, cue(p, 'wieder') - 0.1, 0.25), '#c0703a', '#fff', -0.03);
  label('MIT DEINEM NAMEN', 540, 490, 48, inK(lt, na - 0.2, 0.25), CB.yellow, CB.line, 0.03);
});
// ---------------------------------------------------------------- 20: alone → a parcel → the sweater and the note → you love September
scene('parcelArrive', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Paket' }, (p, lt) => {
  setFlat25(lt);
  const pa = cue(p, 'Paket'), y = springMove(p.base + pa - 0.3, -300, FEET + 60, SPRING.playful);
  heroS(380, FEET + 150, 0.95, JS(20, { eyes: lt > pa ? 'wide' : 'open', mouth: lt > pa ? 'o' : 'flat', arms: lt > pa ? ['cheek', 'down'] : ['down', 'down'], look: 0.6, focus: 'pa' }));
  if (lt > pa - 0.3) { cbParcel(760, Math.min(y, FEET + 60), 0.75, 0); focusAt(760, FEET - 40, 120, 'pa'); }
  cbDefer(() => { if (lt > 0.1 && lt < pa + 0.6) bigText('DING DONG!', 760, 640, 64, inK(lt, 0.1, 0.2), { color: CB.yellow, rot: 0.08 }); });
  label('EIN PAKET!', 540, 400, 64, inK(lt, pa - 0.05, 0.25), '#c8935a', '#fff', -0.03);
});
scene('parcelOpen', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Weihnachtspulli' }, (p, lt) => {
  setApartment();
  const wp = cue(p, 'Weihnachtspulli'), ze = cue(p, 'Zettel'), op = clamp(lt / 0.4);
  heroS(540, FEET + 60, 1.0, JS(20, { eyes: 'wide', mouth: 'o', arms: ['front', 'front'] }));
  cbParcel(540, FEET + 180, 0.95, op, false);
  if (lt > wp - 0.2) { const r = EZ.back(clamp((lt - wp + 0.2) / 0.4)); cbSweaterFold(540, FEET + 140 - 220 * r, 0.9); cbGlow(540, FEET - 80, 300, '#ffe7a8', 0.5 * r); }
  if (lt > ze - 0.1) { ctx.save(); ctx.translate(760, FEET - 120 - 40 * clamp(lt - ze)); ctx.rotate(0.15); cbShape(cbP.rr(-70, -50, 140, 100, 6), '#fffdf6', { bb: [-50, 50], shade: 5 }); cbHeart(30, 10, 14, '#ff5577'); ctx.restore(); }
  label('PAPAS PULLI', 540, 400, 60, inK(lt, wp - 0.1, 0.25), '#d8322c', '#fff', -0.03);
  label('+ EIN ZETTEL', 540, 510, 48, inK(lt, ze - 0.1, 0.25), '#ffffff', CB.line, 0.03);
});
scene('note', { z1: 1.0, z2: 1.1, ty: 920 }, (p, lt) => {
  setCard('#fff0d8');
  cbDefer(() => cbNote(540, 760, 1.0, [['Immer noch unser', 58], ['schönstes', 58], ['Weihnachtsgeschenk!', 54], ['— Mama & Papa', 42]], EZ.back(clamp(lt / 0.4)), -0.05));
  focusAt(540, 900, 200, 'note');
});
scene('loveSept', { z1: 1.0, z2: 1.25, ty: 960 }, (p, lt) => {
  setRadial('#ffd6e4', '#ffc0d6');
  cbGlow(540, 900, 700, '#ffd9a0', 0.4);
  const li = cue(p, 'liebst');
  const h = heroS(540, FEET + 140 + Math.sin(lt * 3) * 6, 1.0, JS(20, { top: XMAS(), eyes: lt > li ? 'happy' : 'teary', mouth: 'grin', arms: ['hug', 'hug'], lean: Math.sin(lt * 2.4) * 0.08 }));
  if (lt < li) tear(540, h.head[1] + 20, lt);
  cbHearts(540, 900, lt, 7);
  bigTextS('♥ SEPTEMBER ♥', 540, 430, 96, inK(lt, cue(p, 'September') - 0.1, 0.25), { color: '#ff5f8f', rot: -0.03 });
});
// ---------------------------------------------------------------- the advantage: the Stichtag → the oldest in class → more Gymnasium recommendations
scene('goodNews', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Vorteil' }, (p, lt) => {
  setRadial('#fff0a8', '#ffe27a');
  personAt(540, FEET + 140, 1.0, JS(20, { eyes: 'happy', mouth: 'grin', arms: ['up', 'up'], lean: Math.sin(lt * 8) * 0.05 }));
  cbConfetti('good', 40, 0);
  bigTextS('EIN VORTEIL!', 540, 440, 110, inK(lt, cue(p, 'Vorteil') - 0.05, 0.25), { color: '#2f8a4a', rot: -0.03 });
});
scene('stichtag', { z1: 1.0, z2: 1.15, ty: 960 }, (p, lt) => {
  setCard('#e3f6ea');
  const ju = cue(p, 'Juni');
  cbCal(330, 980, 0.8, 'JUNI', '30', { head: '#e0403a', rot: -0.05 });
  cbCal(760, 1000, 0.8 * (lt > ju ? 1 : 0.9), 'SEPTEMBER', '9', { head: SEP, rot: 0.06 });
  cbDefer(() => { const k = clamp((lt - ju) / 0.5); if (k > 0) cbLine([[460, 980], [460 + 160 * k, 980]], { w: 12, c: '#2f8a4a' }); });
  focusAt(540, 960, 260, 'cal');
  label('STICHTAG EINSCHULUNG', 540, 400, 50, inK(lt, cue(p, 'Stichtag') - 0.1, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('30. JUNI', 540, 520, 96, inK(lt, ju - 0.2, 0.25), { color: '#e0403a', rot: 0.03 });
});
scene('oldest', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setClass25(lt);
  const al = cue(p, 'Ältesten');
  [[150, 0.6, 0], [330, 0.68, 1], [750, 0.7, 2], [930, 0.62, 4]].forEach(([x, s, i]) => personAt(x, FEET + 210, s, KIDF(i, { age: 'kid', eyes: 'open', mouth: 'smile', arms: ['down', 'down'], look: x < 540 ? 0.8 : -0.8, key: 'od' + i })));
  const h = heroS(540, FEET + 160 + bounceY(lt, al, 30), 0.95, JS(7, { eyes: 'happy', mouth: 'grin', arms: ['hip', 'hip'] }));
  if (lt > al - 0.1) { const y = springMove(p.base + al - 0.1, h.top - 300, h.top + 10, SPRING.playful); ctx.save(); ctx.translate(540, Math.min(y, h.top + 10)); cbShape(cbP.poly([[-80, 0], [-80, -70], [-40, -30], [0, -90], [40, -30], [80, -70], [80, 0]]), '#ffc928', { bb: [-90, 0], shade: 6 }); ctx.restore(); }
  label('DIE ÄLTESTEN DER KLASSE', 540, 400, 50, inK(lt, al - 0.1, 0.25), SEP, '#fff', -0.03);
});
scene('gymnasium', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Gymnasium' }, (p, lt) => {
  setSchoolFront(lt);
  const gy = cue(p, 'Gymnasium'), em = cue(p, 'Empfehlung');
  heroS(380, FEET + 150, 0.95, JS(9, { eyes: 'happy', mouth: 'grin', arms: ['front', 'high'], look: 0.4, focus: 'gy',
    hold: (hx, shY) => { const k = inK(lt, em - 0.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(-10, shY + 130); ctx.scale(k * 0.8, k * 0.8); cbShape(cbP.rr(-120, -150, 240, 300, 10), '#fffdf6', { bb: [-150, 150], shade: 8 }); cbText('EMPFEHLUNG', 0, -90, 26, { color: CB.line, stroke: 0 }); cbText('GYMNASIUM', 0, 0, 34, { color: '#2f8a4a', stroke: 0 }); cbLine([[-40, 60], [-10, 90], [50, 20]], { w: 10, c: '#2f8a4a' }); ctx.restore(); } } }));
  personAt(780, FEET + 160, 0.9, PROFA({ eyes: 'happy', mouth: 'smile', arms: ['point', 'down'], look: -0.6, focus: 'gy' }));
  if (lt > gy) cbConfetti('gy', 30);
  label('LAUT STUDIEN', 540, 380, 46, inK(lt, cue(p, 'Studien') - 0.1, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('GYMNASIUM!', 540, 500, 100, inK(lt, gy - 0.05, 0.25), { color: '#2f8a4a', rot: 0.03 });
});
// ---------------------------------------------------------------- 30: the circle closes
scene('cal9b', { z1: 1.0, z2: 1.2, ty: 960, punch: '9' }, (p, lt) => {
  setCard('#dce8ff');
  const nn = cue(p, '9');
  heroS(540, FEET + 140, 1.0, JS(30, { eyes: lt > nn ? 'wide' : 'happy', mouth: lt > nn ? 'o' : 'grin', arms: lt > nn ? ['cheek', 'cheek'] : ['front', 'front'] }));
  cbDefer(() => { const k = inK(lt, nn - 0.15, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 560); ctx.scale(k * 0.7, k * 0.7); cbCal(0, 0, 1, 'SEPTEMBER', '9', { head: SEP }); ctx.restore(); } });
  if (lt > nn) sparkRing(540, 560, 200, 8, 16);
});
scene('sweaterOn', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Weihnachtspulli' }, (p, lt) => {
  setWinterHome();
  const wp = cue(p, 'Weihnachtspulli'), on = lt > wp - 0.1;
  heroS(540, FEET + 140, 1.0, JS(30, { top: on ? XMAS() : JS(30).top, eyes: on ? 'happy' : 'open', mouth: on ? 'grin' : 'smile', arms: on ? ['hip', 'wave'] : ['front', 'front'], hold: on ? undefined : (hx, shY) => cbSweaterFold(0, shY + 140, 0.6) }));
  if (on) { flashOver(lt, wp - 0.1, 0.25, 0.8); cbSnow(lt - wp, 24, 'so'); sparkRing(540, 900, 260, 8, 18); }
  label('UND WAS ZIEHST DU AN?', 540, 400, 50, inK(lt, 0.05, 0.25), '#ffffff', CB.line, -0.03);
  bigTextS('DEN PULLI!', 540, 520, 100, inK(lt, wp - 0.05, 0.25), { color: '#ff6b5a', rot: 0.03 });
});
scene('liftDaughter', { z1: 1.0, z2: 1.2, punch: 'Weihnachtsgeschenk' }, (p, lt) => {
  setMaternity25(lt);
  const he = cue(p, 'hebst'), un = cue(p, 'Unser'), up = EZ.back(clamp((lt - he) / 0.4));
  heroS(540, FEET + 130, 1.0, JS(30, { top: XMAS(), eyes: 'happy', mouth: lt > un - 0.1 ? 'shout' : 'grin', arms: ['high', 'high'],
    hold: (hx, shY) => sepBaby(0, shY - 120 - 120 * up, 1.0, { blanket: '#ffd0dc', bow: '#ff5f8f' }) }));
  if (lt > un) { cbConfetti('lift2', 40); sparkRing(540, 600, 300, 8, 18); }
  say('UNSER WEIHNACHTSGESCHENK!', lt, un - 0.05, { y: 420, ty: 560, size: 50 });
});
scene('wifeBlush', { z1: 1.05, z2: 1.3, ty: 940, punch: 'knallrot' }, (p, lt) => {
  setRadial('#ffd8cc', '#ffc4b4');
  const kr = cue(p, 'knallrot'), r = clamp((lt - kr + 0.3) / 0.4);
  personAt(540, FEET + 120, 1.05, FRAU_S({ eyes: r > 0.5 ? 'closed' : 'wide', mouth: 'wavy', red: r, blush: 1, arms: ['front', 'front'], hold: (hx, shY) => sepBaby(0, shY + 150, 1.0, { blanket: '#ffd0dc', bow: '#ff5f8f' }) }));
  bigTextS('KNALLROT!', 540 + shake(lt, kr, 10), 440, 120, inK(lt, kr - 0.05, 0.25), { color: '#ff4436', rot: -0.04 });
  label('JETZT DEINE FRAU', 540, 570, 46, inK(lt, cue(p, 'Frau') - 0.1, 0.25), '#ffffff', CB.line, 0.03);
});
scene('question', { z1: 1.0, ty: 860 }, (p, lt) => {
  setCard('#dce8ff');
  const hi = lt < 1.0 ? Math.floor(lt * 14) % 12 : 8;
  cbMonthGridDE(540, 900, 0.62, hi, clamp(lt / 0.6)); focusAt(540, 860, 150, 'grid');
  cbDefer(() => { bigText('UND DU?', 540, 390, 84, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('WELCHER MONAT?', 540, 500, 80, inK(lt, 0.4, 0.25), { color: CB.yellow, rot: 0.02 });
    const k = inK(lt, 0.9, 0.3); if (k > 0) { ctx.save(); ctx.translate(540, 1240 + Math.sin(lt * 6) * 8); ctx.scale(k, k); cbShape(cbP.rr(-260, -50, 520, 100, 50), '#fe2c55', { flat: true, shade: 0, lw: 6 }); cbText('KOMMENTIER', 0, 20, 52, { color: '#fff' }); ctx.restore(); } });
});
