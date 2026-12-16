// =====================================================================
//  SCENES — "Im Februar geboren zu sein ist gar nicht so schlimm" (German). One function per action; p.base = the
//  action's first word, p.setup = 1..n (its shots). lt = TT - p.base. Every action lands on its word (cue).
//  Own cast and one set per action (src/props-februar.js). More action than Januar: things fly in on springs,
//  something pops on every key word (a mini-hook), people enter and leave, nobody stands still.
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
const say = (str, lt, t0, o = {}) => { if (lt > t0 - 0.05) cbBubble(str, o.x ?? 540, o.y ?? 520, o.tx ?? 540, o.ty ?? 700, { size: o.size || 60, t: TT - lt + t0 - 0.05 }); };
const drip = (x, y, lt, seed = 0) => { const u = mod(lt * 1.6 + seed, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(x, y + u * 90, 8, 12), '#9fd4ff', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); };
// a spring from a to b starting at lt = t0 (local time of the action)
const sp = (p, t0, a, b, kind = 'playful') => (TT < p.base + t0 ? a : springMove(p.base + t0, a, b, SPRING[kind] || SPRING.playful));
const pop = (lt, t0) => EZ.back(clamp((lt - t0) / 0.28));
const person = (x, y, s, P, lt = 0) => { const b = personAt(x, y, s, P); costumeOn(b, P, lt); if (P.laurel) cbLaurel(b.head[0], b.head[1], b.r); return b; };
const speedLines = (lt, a = 0.5, dir = -1) => cbDefer(() => { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; const R = RNG('spd'); for (let i = 0; i < 18; i++) { const y = R.r(300, 1300), x = mod(R.r(0, W) + dir * lt * 2600, W + 400) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dir * R.r(120, 260), y); ctx.stroke(); } ctx.restore(); });
// Anke holding the baby (drawn in front of her), returns the baby's head on screen
function ankeBaby(x, y, s, lt, o = {}) {
  const b = person(x, y, s, ANKE({ eyes: o.eyes || 'happy', mouth: o.mouth || 'smile', arms: ['front', 'front'], look: o.look || 0, lean: o.lean ?? wig(lt, 2, 0.03), brows: o.brows, top: o.top }));
  const bx = x + (o.dx || 0), by = b.chest + 36 * s, bs = 0.95 * s;
  febBaby(bx, by + Math.sin(lt * 9) * (o.rock ? 6 : 0), bs, { eyes: o.babyEyes || 'happy', mouth: o.babyMouth || 'grin' });
  focusAt(bx, by - 40 * bs, 60 * bs, 'baby');
  return [bx, by - 38 * bs];
}

// ---------------------------------------------------------------- 1 HOOK: a confetti cannon goes off in the delivery room, the newborn cries
scene('hook', { z1: 1.1, ty: 990 }, (p, lt) => {
  setDelivery(lt);
  cbConfettiCannon(250, FEET - 60, 0.9, clamp((lt - 0.05) / 1.1), -0.55 + Math.max(0, 0.2 - lt) );
  person(860, FEET + 140 + bounceY(lt, 0.1, 30), 0.8, UTE({ eyes: 'happy', mouth: 'grin', arms: ['up', 'hip'], look: -0.6, focus: undefined }));
  const cry = Math.sin(lt * 8) > -0.25;
  const [hx, hy] = ankeBaby(470 + shake(lt, 0.05, 10), FEET + 130, 1.0, lt, { eyes: 'closed', mouth: 'smile', babyEyes: 'closed', babyMouth: cry ? 'shout' : 'open', rock: true, look: 0.3 });
  drip(hx - 26, hy + 4, lt); drip(hx + 26, hy + 4, lt, 0.5);
  cbDefer(() => { const fe = cue(p, 'Februar'), ga = cue(p, 'gar');
    bigText('IM FEBRUAR', 540 + shake(lt, fe, 10), 390, 124, inK(lt, fe - 0.12, 0.22), { color: MAG, rot: -0.04 });
    bigText('GEBOREN ZU SEIN…', 540, 510, 66, inK(lt, fe + 0.3, 0.22), { color: '#fff', rot: 0.02 });
    bigText('GAR NICHT SO SCHLIMM!', 540, 616, 64, inK(lt, ga - 0.1, 0.22), { color: GOLDF, rot: -0.03 }); });
  flashOver(lt, 0.05, 0.2, 0.7, '255,240,250');
});
// 2 the promise: a locked pay envelope bounces in, coins orbit it
scene('promise', { z1: 1.0, z2: 1.18, ty: 980, punch: 'Gehalt' }, (p, lt) => {
  setRadial('#16a89a', '#13968a', { cy: 950 });
  const ge = cue(p, 'Gehalt'), wa = cue(p, 'warum');
  const y = sp(p, 0, 1700, 980);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + lt * 2.2; cbEuroCoin(540 + Math.cos(a) * 330, y + Math.sin(a) * 120, 40, lt * 6 + i); }
  cbEnvelope(540, y + shake(lt, ge, 12), 1.45, '', lt > ge ? 'GEHALT' : '', { lock: true, rot: wig(lt, 5, 0.05) }); focusAt(540, y, 200, 'env');
  label('WARUM?', 540, 400, 66, inK(lt, wa - 0.2, 0.25), '#ffffff', CB.line, -0.04);
  bigTextS('DEIN ERSTES GEHALT', 540, 520, 72, inK(lt, ge - 0.1, 0.25), { color: GOLDF, rot: 0.03 });
});
// 3 born in the middle of carnival: the parade passes under the window, a calendar flies in
scene('born', { z1: 1.0, z2: 1.2, closeKey: 'anke', punch: 'Karneval' }, (p, lt) => {
  setParadeRoom(lt);
  const ka = cue(p, 'Karneval');
  ankeBaby(680, FEET + 140, 0.95, lt, { eyes: 'happy', mouth: 'grin', look: -0.5, babyEyes: 'happy', babyMouth: lt > ka ? 'grin' : 'smile' });
  cbDefer(() => { const k = inK(lt, ka - 0.2, 0.3); if (k > 0) { ctx.save(); ctx.translate(sp(p, ka - 0.2, -200, 270), 760); ctx.rotate(-0.1 + wig(lt, 4, 0.05)); ctx.scale(0.6 * k, 0.6 * k); cbCal(0, 0, 1, 'FEBRUAR', '11', { head: MAG }); ctx.restore(); } });
  if (lt > ka) { cbCarnMask(300, 470 + Math.sin(lt * 4) * 10, 0.9 * pop(lt, ka), MAG, -0.1); }
  bigTextS('MITTEN IM KARNEVAL', 540, 420, 76, inK(lt, ka - 0.1, 0.25), { color: GOLDF, rot: -0.03 });
});
// 4 confetti on the corridor floor: a nurse pushes a cart through it, confetti swirls up
scene('corridor', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Konfetti' }, (p, lt) => {
  setConfettiCorridor(lt);
  const ko = cue(p, 'Konfetti');
  const x = lerp(250, 830, clamp(lt / 2.2));
  const b = person(x, FEET + 150 + walkY(lt, 3, 14), 0.85, UTE({ key: 'nurse2', skin: CB.skin.brown, hair: { style: 'bun', color: '#1d1412' }, top: { type: 'shirt', color: '#5bc0ff' }, pants: '#5bc0ff', glasses: undefined, eyes: 'happy', mouth: lt > ko ? 'o' : 'smile', arms: ['front', 'front'], focus: 'nurse' }));
  cbShape(cbP.rr(x + 60, b.chest + 40, 160, 120, 10), '#e8eef4', { bb: [b.chest + 40, b.chest + 160], shade: 6 });
  if (lt > ko) { const R = RNG('swirl'); for (let i = 0; i < 40; i++) { const u = clamp((lt - ko) * 0.9 + R.r(0, 0.3)); ctx.save(); ctx.translate(x + R.r(-200, 200), FEET + 120 - u * R.r(300, 800)); ctx.rotate(lt * 6 + i); ctx.fillStyle = [MAG, GOLDF, FEB, '#5bc0ff'][i % 4]; ctx.fillRect(-10, -6, 20, 12); ctx.restore(); } }
  label('KONFETTI ÜBERALL', 540, 400, 58, inK(lt, ko - 0.1, 0.25), MAG, '#fff', -0.03);
});
// 5 the midwife's red clown nose: it pops on with a squeak, she honks it at the baby
scene('nose', { z1: 1.05, z2: 1.3, ty: 980, closeKey: 'ute', punch: 'Clownsnase' }, (p, lt) => {
  setKreissaalDoor(lt);
  const cn = cue(p, 'Clownsnase');
  const b = person(560, FEET + 130 + (lt > cn ? bounceY(lt, cn, 26) : 0), 1.05, UTE({ eyes: lt > cn ? 'happy' : 'open', mouth: lt > cn ? 'grin' : 'smile', arms: lt > cn ? ['wave', 'hip'] : ['front', 'hip'], lean: lt > cn ? wig(lt, 10, 0.05) : 0 }));
  const sq = lt > cn ? 1 + 0.25 * Math.exp(-(lt - cn) * 8) * Math.cos((lt - cn) * 30) : 0;
  cbClownNose(b.head[0] + 2, b.head[1] + b.r * 0.38, b.r * 0.2, lt, lt > cn - 0.1 ? sq : 0);
  if (lt > cn) cbDefer(() => bigText('TRÖÖT!', 820, 760, 80, inK(lt, cn + 0.1, 0.2), { color: '#fff', rot: 0.15 }));
  label('DIE HEBAMME', 540, 400, 56, inK(lt, 0.05, 0.25), '#8e6ad8', '#fff', -0.03);
});
// 6 Papa bursts in through the sliding doors, dressed as a pirate, a parrot balloon bobbing
scene('pirate', { z1: 1.0, z2: 1.25, ty: 990, closeKey: 'kai', punch: 'Pirat' }, (p, lt) => {
  setEntrance(lt);
  const pi = cue(p, 'Pirat');
  const x = sp(p, 0.1, 1350, 560, 'smooth');
  const b = person(x, FEET + 140 + walkY(lt, 3.5, x > 600 ? 22 : 0), 1.0, KAI({ eyes: 'happy', mouth: 'shout', arms: lt > pi ? ['high', 'wave'] : ['up', 'front'], lean: x > 600 ? -0.1 : wig(lt, 6, 0.04), costume: 'pirate' }));
  cbBalloon(b.head[0] + 230, b.head[1] - 230 + Math.sin(lt * 3) * 16, MAG, 0.9);
  if (lt > pi) { cbConfetti('pir', 30); sparkRing(b.head[0], b.head[1], 200, 8, 16); }
  bigTextS('ALS PIRAT!', 540 + shake(lt, pi, 10), 430, 110, inK(lt, pi - 0.1, 0.25), { color: GOLDF, rot: -0.04 });
  label('DIREKT VOM UMZUG', 540, 560, 46, inK(lt, cue(p, 'Umzug') - 0.15, 0.25), '#ffffff', CB.line, 0.03);
});

// ---------------------------------------------------------------- age cards: a gold carnival ticket instead of Januar's white pill
function ticket(lt, p) {
  cbDefer(() => { const k = inK(lt, 0.0, 0.32); if (k <= 0) return; ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); ctx.rotate(0.05 - 0.09 * EZ.o3(clamp(lt / 0.5)) + wig(lt, 4, 0.015));
    const w = Math.max(620, cbTextW(p.title, 128) + 170), h = 230;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 14; ctx.fillStyle = GOLDF;
    ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.arc(w / 2, 0, 34, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.arc(-w / 2, 0, 34, Math.PI / 2, -Math.PI / 2, true); ctx.closePath(); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.setLineDash([14, 12]); ctx.lineWidth = 5; ctx.strokeStyle = '#a8780a'; ctx.strokeRect(-w / 2 + 50, -h / 2 + 22, w - 100, h - 44); ctx.restore();
    cbText(p.title, 0, 46, p.title.length > 9 ? 100 : 128, { color: p.c1 || MAG, stroke: 14 }); ctx.restore();
    if (lt < 0.6) { const R = RNG('tk' + p.title); for (let i = 0; i < 22; i++) { const a = R.r(0, TAU), d = 120 + 500 * EZ.o3(clamp(lt / 0.6)); ctx.save(); ctx.globalAlpha = 1 - lt / 0.6; ctx.translate(540 + Math.cos(a) * d, 470 + Math.sin(a) * d * 0.6); ctx.rotate(i + lt * 8); ctx.fillStyle = [MAG, FEB, '#ffffff', '#5bc0ff'][i % 4]; ctx.fillRect(-12, -7, 24, 14); ctx.restore(); } }
    if (p.sub) labelW(p.sub, 540, 668, 50, inK(lt, cue(p, p.subAt || '') - 0.1, 0.25), p.subBg || '#ffffff', CB.line, 0.03); });
}
function setSnowGate(lt) {   // the school gate on the last day before the holidays, snow, a FERIEN banner
  L25(0.2, () => { fillG('#a8c8ee', '#eef4fb'); cbShape(cbP.rr(100, 360, 880, FLOOR - 360, 8), '#e8d8c8', { bb: [360, FLOOR], shade: 10 }); for (let i = 0; i < 3; i++) cbWindow(160 + i * 280, 440, 200, 220, (x, y, w, h) => { ctx.fillStyle = '#ffe7a8'; ctx.fillRect(x, y, w, h); }, { frame: '#ffffff', cross: true });
    cbIcicles(100, 980, 360, 'sg'); }, 2, 'sgt');
  floorG('#ffffff', '#e4eef8'); cbSnow(lt, 30, 'sg', { wind: 30 });
}
const AGE_SET = { 6: setSchoolCarnival, 11: setSnowGate, 18: setTeenRoom, 24: setOfficeLobby };
scene('ageCard', { z1: 1.0, ty: 1060 }, (p, lt) => {
  AGE_SET[p.age](lt);
  const a = p.age;
  if (a === 6) {   // Lotta runs in as a little pirate, a rattle in her hand, jumps
    const x = sp(p, 0.05, -200, 560);
    person(x, FEET + 170 + bounceY(lt, 0.6, 70) + walkY(lt, 4, x < 500 ? 20 : 0), 1.0, LOTTA(6, { eyes: 'happy', mouth: 'shout', arms: ['high', 'wave'], lean: x < 500 ? 0.1 : 0, costume: 'pirate' }));
    for (let i = 0; i < 2; i++) person(140 + i * 800, FEET + 220, 0.66, KIDC(i * 3, { eyes: 'happy', mouth: 'grin', arms: ['up', 'wave'], look: i ? -0.7 : 0.7, focus: undefined }));
  } else if (a === 11) {   // she bursts out of the gate, throws her school bag in the air, a FERIEN banner unrolls
    const y = sp(p, 0.1, FEET + 400, FEET + 160);
    const b = person(560, y + bounceY(lt, 0.7, 50), 1.0, LOTTA(11, { eyes: 'happy', mouth: 'shout', arms: ['high', 'high'], lean: wig(lt, 6, 0.05) }));
    const u = clamp((lt - 0.3) / 1.0); if (u > 0 && u < 1) { ctx.save(); ctx.translate(560 + u * 260, b.head[1] - 80 - Math.sin(u * Math.PI) * 420); ctx.rotate(u * 8); cbShape(cbP.rr(-60, -50, 120, 100, 16), MAG, { bb: [-50, 50], shade: 8 }); ctx.restore(); }
  } else if (a === 18) {   // she sits up in bed with the phone, the group chat fills
    person(400, FEET + 150, 0.95, LOTTA(18, { eyes: 'happy', mouth: 'grin', arms: ['front', 'wave'], look: 0.5 }));
    cbChatPhone(720, 880 + Math.sin(lt * 3) * 8, 1.2, lt, clamp(lt / 1.2));
  } else {   // 24: first day — badge, coffee, the colleague waves her in
    const x = sp(p, 0.05, 1300, 640, 'smooth');
    person(220, FEET + 150, 0.9, DANA({ eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], look: 0.7, focus: undefined }));
    const b = person(x, FEET + 150 + (x > 700 ? walkY(lt, 3, 18) : 0), 1.0, LOTTA(24, { eyes: 'happy', mouth: 'smile', arms: ['front', 'down'], look: -0.4,
      hold: (hx, shY) => { cbShape(cbP.rr(-30, shY + 60, 60, 80, 10), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-32, shY + 50, 64, 18, 6), FEB, { flat: true, shade: 0, lw: 3 }); } }));
    cbShape(cbP.rr(x - 70, b.chest - 10, 70, 46, 6), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(x - 70, b.chest - 10, 70, 14, 4), MAG, { flat: true, shade: 0, line: false });
  }
  ticket(lt, p);
});

// ---------------------------------------------------------------- the school: costumes, the Berliner, the mustard
scene('costumes', { z1: 1.0, z2: 1.15, ty: 1000, punch: 'verkleidet' }, (p, lt) => {
  setCostumeClass(lt);
  const vk = cue(p, 'verkleidet');
  [[120, 0], [310, 1], [770, 2], [960, 3]].forEach(([x, i], k) => { const t0 = 0.1 + k * 0.18; if (lt < t0) return; const y = sp(p, t0, FEET + 700, FEET + 220);
    person(x, y + bounceY(lt, t0 + 0.35, 40), 0.62, KIDC(i, { eyes: 'happy', mouth: lt > vk ? 'shout' : 'grin', arms: lt > vk ? ['high', 'up'] : ['up', 'down'], look: x < 540 ? 0.6 : -0.6, lean: wig(lt + k, 5, 0.06), focus: 'kids' }), lt); });
  person(540, FEET + 210 + bounceY(lt, vk, 40), 0.78, LOTTA(6, { eyes: 'happy', mouth: 'shout', arms: ['wave', 'high'], costume: 'pirate' }), lt);
  if (lt > vk) cbConfetti('cos', 36);
  label('DIE GANZE KLASSE', 540, 400, 56, inK(lt, 0.05, 0.25), FEB, '#fff', -0.03);
  bigTextS('VERKLEIDET!', 540 + shake(lt, vk, 8), 520, 96, inK(lt, vk - 0.05, 0.25), { color: GOLDF, rot: 0.03 });
});
scene('bakery', { z1: 1.0, z2: 1.15, ty: 1000, punch: 'dreißig' }, (p, lt) => {
  setBakery(lt);
  const dr = cue(p, 'dreißig'), eu = cue(p, 'Euro');
  const n = lt > dr ? Math.min(30, Math.floor((lt - dr) * 40) + 6) : 6;
  cbBerlinerTray(sp(p, 0, 1500, 650), FEET - 140, 0.62, n, lt, lt > eu - 0.1 ? '12 €' : '');
  person(190, FEET + 170, 0.78, ANKE({ top: { type: 'cardigan', color: '#ff9f43', inner: '#fff3e0' }, eyes: lt > dr ? 'wide' : 'happy', mouth: lt > dr ? 'o' : 'grin', arms: ['point', 'hip'], look: 0.8 }));
  if (lt > eu) { for (let i = 0; i < 3; i++) cbEuroCoin(560 + i * 70, FEET - 520 + sp(p, eu + i * 0.08, -200, 0), 34, lt * 5 + i); }
  focusAt(600, FEET - 240, 130, 'tray');
  bigTextS('30 BERLINER', 540, 430, 96, inK(lt, dr - 0.1, 0.25), { color: GOLDF, rot: -0.03 });
});
scene('senf', { z1: 1.0, z2: 1.3, ty: 980, closeKey: 'jonas', punch: 'Senf' }, (p, lt) => {
  setClassTable(lt);
  const se = cue(p, 'Senf'), wo = cue(p, 'wochenlang');
  const hot = lt > se ? clamp((lt - se) / 0.4) : 0;
  person(220, FEET + 200, 0.72, KIDC(1, { eyes: 'happy', mouth: lt > se + 0.3 ? 'shout' : 'grin', arms: lt > se + 0.3 ? ['cheek', 'up'] : ['front', 'down'], look: 0.7, focus: undefined }), lt);
  person(870, FEET + 200, 0.72, KIDC(3, { eyes: lt > se + 0.3 ? 'happy' : 'open', mouth: lt > se + 0.3 ? 'shout' : 'smile', arms: lt > se + 0.3 ? ['hug', 'cheek'] : ['down', 'front'], look: -0.7, focus: undefined }), lt);
  const b = person(540 + shake(lt, se, 12), FEET + 210 - (lt > se ? 30 * hot : 0), 0.85, JONAS({ eyes: lt > se ? 'wide' : 'happy', mouth: lt > se ? 'shout' : 'grin', arms: lt > se ? ['high', 'high'] : ['front', 'front'], red: hot, lean: wig(lt, 14, 0.05 * hot) }), lt);
  if (lt < se) cbBerliner(b.head[0] + 10, b.head[1] + b.r * 1.3, 0.7, { seed: 9 });
  else { cbBerliner(b.head[0] + 170, b.head[1] + b.r * 1.5 + (lt - se) * 260, 0.7, { seed: 9, bite: true, senf: true, rot: (lt - se) * 4 }); cbSenfBurst(b.head[0], b.head[1] + b.r * 0.6, clamp((lt - se) / 0.6), lt);
    for (const sx of [-1, 1]) { const u = mod((lt - se) * 2, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(b.head[0] + sx * b.r * (1.1 + u * 0.4), b.head[1] - u * 90, 20 + u * 26, 20 + u * 26), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }
  bigTextS('SENF!', 540 + shake(lt, se, 14), 430, 140, inK(lt, se - 0.02, 0.2), { color: '#f2c40c', rot: -0.06 });
  if (lt > wo) label('WOCHENLANG…', 540, 570, 50, inK(lt, wo - 0.1, 0.25), '#ffffff', CB.line, 0.03);
  flashOver(lt, se, 0.18, 0.6, '255,230,120');
});

// ---------------------------------------------------------------- 11: winter holidays — sledging vs. the maths test
scene('sled', { z1: 1.0, z2: 1.15, ty: 1000, punch: 'Schlittenfahren' }, (p, lt) => {
  setSledHill(lt);
  const ha = cue(p, 'Hausaufgaben'), sf = cue(p, 'Schlittenfahren');
  if (lt < sf - 0.2) {   // at the top: she tosses the homework, the sheets fly away
    const b = person(560, FEET + 60, 0.95, LOTTA(11, { top: { type: 'jacket', color: FEB, inner: '#ffffff' }, eyes: 'happy', mouth: 'shout', arms: lt > ha ? ['high', 'high'] : ['front', 'front'] }));
    if (lt > ha) for (let i = 0; i < 4; i++) { const u = clamp((lt - ha) / 1.0); cbPaper(560 + (i - 1.5) * 120 * (1 + u * 3), b.head[1] - u * 500 + i * 30, 0.7, u * 6 + i); }
    cbSled(360, FEET + 60, 0.7, 0.05);
  } else {   // down the hill at full speed
    const u = clamp((lt - sf + 0.2) / 1.8), x = lerp(260, 860, u), y = lerp(980, 1160, u);
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.32); cbSled(0, 0, 0.85, 0); person(-20, -40, 0.85, LOTTA(11, { top: { type: 'jacket', color: FEB, inner: '#ffffff' }, eyes: 'happy', mouth: 'shout', arms: ['high', 'front'], lean: -0.2 })); ctx.restore();
    const R = RNG('spr'); for (let i = 0; i < 12; i++) { const k = mod(lt * 2 + i / 12, 1); cbShape(cbP.ell(x - 120 - k * 200, y - 30 - k * 80 + R.r(-30, 30), 14 * (1 - k) + 4, 14 * (1 - k) + 4), '#ffffff', { flat: true, shade: 0, lw: 2 }); }
    speedLines(lt, 0.5, 1);
  }
  bigTextS('KEINE HAUSAUFGABEN!', 540, 420, 72, inK(lt, ha - 0.1, 0.25), { color: GOLDF, rot: -0.03 });
});
scene('exam', { z1: 1.0, z2: 1.25, ty: 1000, closeKey: 'mats', punch: 'Mathearbeit' }, (p, lt) => {
  setExamRoom(lt);
  const no = cue(p, 'November'), ma = cue(p, 'Mathearbeit');
  cbWallClock(880, 640, 0.9, lt * 3);
  person(400, FEET + 150, 0.95, MATS({ eyes: lt > ma ? 'wide' : 'open', mouth: lt > ma ? 'wavy' : 'frown', brows: -0.6, arms: ['front', 'cheek'], lean: wig(lt, 3, 0.03) }));
  cbShape(cbP.rr(140, FEET - 80, 800, 40, 10), '#b88a5a', { bb: [FEET - 80, FEET - 40], shade: 6 });
  cbMathTest(700, FEET - 300 + sp(p, ma - 0.2, 300, 0), 0.75, lt);
  if (lt > ma) for (let i = 0; i < 3; i++) { const u = mod(lt * 1.6 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(330 + i * 60, 760 + u * 120, 10, 15), '#9fd4ff', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
  label('DEIN FREUND AUS NOVEMBER', 540, 400, 46, inK(lt, no - 0.2, 0.25), '#c8783a', '#fff', -0.03);
  flashOver(lt, ma + 0.2, 0.2, 0.5, '220,230,255');
});

// ---------------------------------------------------------------- 18: Mallorca — 300 € shatters, the week after, 49 €
scene('price', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'dreihundert' }, (p, lt) => {
  setCafe(lt);
  const dh = cue(p, 'dreihundert');
  [[230, 0], [850, 2]].forEach(([x, i]) => person(x, FEET + 170, 0.82, CLQ(i, { eyes: lt > dh ? 'wide' : 'happy', mouth: lt > dh ? 'o' : 'grin', arms: lt > dh ? ['cheek', 'cheek'] : ['front', 'down'], look: x < 540 ? 0.7 : -0.7, focus: undefined })));
  person(540, FEET + 150, 0.9, LOTTA(18, { eyes: lt > dh ? 'wide' : 'happy', mouth: lt > dh ? 'shout' : 'smile', arms: ['front', 'front'] }));
  cbFlightPhone(540, 700 + sp(p, 0, 500, 0), 1.6, 'KÖLN → PALMA', lt > dh ? '300 €' : '…', { brand: 'FLÜGE', hot: lt > dh, date: 'FERIEN' }); focusAt(540, 700, 220, 'phone');
  cbDefer(() => cbPriceShatter(540, 520, 0.65, '300 €', inK(lt, dh - 0.05, 0.2), 0));
  flashOver(lt, dh, 0.2, 0.5, '255,120,120');
});
scene('weekAfter', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'Woche' }, (p, lt) => {
  setDeskWall(lt);
  const wo = cue(p, 'Woche'), vo = cue(p, 'vor');
  if (lt < 0.9) cbDefer(() => cbPriceShatter(540, 520, 0.65, '300 €', 1, clamp(lt / 0.6)));
  cbFebCal(470, 800, 0.68, { bday: 11, ferien: [8, 14], circle: lt > wo ? clamp((lt - wo) / 0.5) : 0, circleRow: 2, rot: -0.03 }); focusAt(470, 800, 200, 'cal');
  person(800, FEET + 170, 0.72, LOTTA(18, { eyes: 'happy', mouth: lt > vo ? 'grin' : 'smile', arms: ['point', 'hip'], look: -0.8, lean: -0.05, focus: undefined }));
  label('DIE WOCHE DANACH!', 540, 400, 60, inK(lt, wo - 0.1, 0.25), MAG, '#fff', -0.03);
});
scene('fly', { z1: 1.0, z2: 1.15, ty: 960, punch: 'neunundvierzig' }, (p, lt) => {
  setSeaSky(lt);
  const ry = cue(p, 'Ryanair'), nn = cue(p, 'neunundvierzig');
  const x = lerp(250, 830, clamp(lt / 2.4));
  cbPlane(x, 720 + Math.sin(lt * 3) * 20, 1.0, -0.06, { brand: 'RYANAIR' }); focusAt(x, 720, 200, 'plane');
  for (let i = 0; i < 6; i++) { const hx = x - 120 + i * 50; if (i < 3) cbHead(hx, 712, 13, { ...CLQ(i), eyes: 'happy', mouth: 'grin', key: 'w' + i }); }
  cbDefer(() => { const k = inK(lt, nn - 0.1, 0.25); if (k > 0) { ctx.save(); ctx.translate(540, 1020); ctx.rotate(-0.08); ctx.scale(k, k); cbShape(cbP.rr(-230, -100, 460, 200, 40), '#2f8a4a', { bb: [-100, 100], shade: 8, lw: 8 }); cbText('49 €', 0, 50, 140, { color: '#fff', stroke: 12 }); ctx.restore(); } });
  if (lt > nn) cbConfetti('fly', 30);
  bigTextS('ALLE FLIEGEN MIT!', 540, 430, 80, inK(lt, ry - 0.2, 0.25), { color: '#ffffff', rot: -0.03 });
});

// ---------------------------------------------------------------- why February is short: Rome, the leftover days
scene('short', { z1: 1.0, z2: 1.15, ty: 960, punch: 'kurz' }, (p, lt) => {
  setCalendarWall(lt);
  const ku = cue(p, 'kurz');
  const M = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN'];
  M.forEach((m, i) => { const k = pop(lt, 0.05 + i * 0.07); if (k <= 0) return; const c = i % 3, r = Math.floor(i / 3), on = i === 1, sq = on && lt > ku ? 0.7 : 1;
    ctx.save(); ctx.translate(250 + c * 290, 640 + r * 380 + (on && lt > ku ? 60 : 0)); ctx.scale(k * 0.62, k * 0.62 * sq); ctx.rotate(on ? wig(lt, 8, 0.05) : 0); cbCal(0, 0, 1, m, on ? '28' : (i % 2 ? '30' : '31'), { head: on ? MAG : '#5bc0ff' }); ctx.restore(); });
  focusAt(540, 840, 200, 'cals');
  bigTextS('SO KURZ?', 540 + shake(lt, ku, 10), 430, 110, inK(lt, ku - 0.1, 0.25), { color: MAG, rot: -0.04 });
});
scene('roman', { z1: 1.0, z2: 1.12, ty: 960, punch: 'Winter' }, (p, lt) => {
  setForum(lt);
  const ka = cue(p, 'Kalender'), wi = cue(p, 'Winter');
  ctx.save(); ctx.translate(540, 760); ctx.scale(0.8, 0.8); cbRomanCalDE(0, 0, 1, clamp((lt - ka + 0.3) / 0.8), lt > wi ? clamp((lt - wi) / 0.4) : 0); ctx.restore(); focusAt(540, 800, 230, 'rcal');
  person(210, FEET + 150, 0.66, ROMAN({ eyes: 'happy', mouth: lt > wi ? 'o' : 'grin', arms: ['point', 'hip'], look: 0.8, focus: undefined }));
  label('IM ALTEN ROM', 540, 400, 56, inK(lt, 0.05, 0.25), '#a8783a', '#fff', -0.03);
});
scene('leftover', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'übrig' }, (p, lt) => {
  setRomanHall(lt);
  const er = cue(p, 'erfand'), ue = cue(p, 'übrig');
  cbShape(cbP.rr(340, FEET - 260, 400, 240, 20), '#8a5a30', { bb: [FEET - 260, FEET - 20], shade: 10, lw: 7 }); cbText('FEBRUAR', 540, FEET - 120, 60, { color: '#ffe0a8', stroke: 0 }); focusAt(540, FEET - 300, 170, 'box');
  const R = RNG('lv'); for (let i = 0; i < 9; i++) { const t0 = er + i * 0.18; if (lt < t0) continue; const y = Math.min(FEET - 290 - (i % 3) * 20, sp(p, t0, 100, FEET - 290 - (i % 3) * 20, 'bouncy')); cbDayTile(420 + (i % 5) * 60 + R.r(-10, 10), y, 0.55, 20 + i, R.r(-0.4, 0.4)); }
  person(880, FEET + 170, 0.82, ROMAN({ key: 'roman2', eyes: 'happy', mouth: lt > ue ? 'grin' : 'smile', arms: ['up', 'down'], look: -0.8, lean: wig(lt, 4, 0.04) }));
  bigTextS('DIE TAGE, DIE ÜBRIG WAREN', 540, 430, 62, inK(lt, ue - 0.3, 0.25), { color: GOLDF, rot: -0.03 });
});
scene('rare', { z1: 1.0, z2: 1.15, ty: 960, punch: 'wenigsten' }, (p, lt) => {
  setLecture(lt);
  const se = cue(p, 'seltener'), we = cue(p, 'wenigsten');
  ctx.save(); ctx.translate(540, 760); ctx.scale(0.95, 0.95); cbBirthBars(0, 0, 1, clamp((lt - 0.1) / 1.2), lt > we ? 1 : -1); ctx.restore(); focusAt(540, 700, 230, 'bars');
  if (lt > we) { ctx.save(); ctx.translate(540 - 420 * 0.95 + 72 * 0.95 + 26, 520 + Math.sin(lt * 6) * 8); cbShape(cbP.poly([[-30, -40], [30, -40], [0, 0]]), MAG, { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
  bigTextS('SELTENER!', 540 + shake(lt, se, 8), 420, 100, inK(lt, se - 0.1, 0.25), { color: MAG, rot: -0.04 });
  label('DIE WENIGSTEN BABYS', 540, 530, 50, inK(lt, we - 0.1, 0.25), '#ffffff', CB.line, 0.03);
});
scene('lucky29', { z1: 1.0, z2: 1.2, ty: 960, punch: '29' }, (p, lt) => {
  setStage(lt);
  const nn = cue(p, '29'), ch = cue(p, 'Chance');
  cbGoldCal29(540, 840, 0.9, lt, pop(lt, nn - 0.15)); focusAt(540, 840, 200, 'g29');
  if (lt > nn) sparkRing(540, 840, 360, 10, 22);
  bigTextS('1 : 1461', 540 + shake(lt, ch, 10), 440, 130, inK(lt, ch - 0.05, 0.25), { color: GOLDF, rot: -0.03 });
  flashOver(lt, nn - 0.05, 0.25, 0.6, '255,230,150');
});

// ---------------------------------------------------------------- 24: the promise kept — the salary per day
scene('salary', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'gleich' }, (p, lt) => {
  setFlatDesk(lt);
  const gl = cue(p, 'gleich');
  ['JAN', 'FEB', 'MÄR'].forEach((m, i) => { const x = sp(p, 0.05 + i * 0.22, 1500, 250 + i * 290); cbEnvelope(x, 720 + (i % 2) * 40, 0.66, m, '2.800 €', { rot: (i - 1) * 0.05 }); });
  focusAt(540, 860, 240, 'envs');
  cbLaptop2(540, FEET - 30, 0.8, () => { cbText('GEHALT', 0, -230, 60, { color: '#5a6478', stroke: 0 }); cbText('+2.800 €', 0, -120, 96, { color: '#2f8a4a', stroke: 0 }); });
  person(900, FEET + 200, 0.7, LOTTA(24, { focus: undefined, eyes: 'happy', mouth: lt > gl ? 'grin' : 'smile', arms: ['point', 'hip'], look: -0.8 }));
  bigTextS('JEDEN MONAT GLEICH', 540, 430, 76, inK(lt, gl - 0.15, 0.25), { color: '#ffffff', rot: -0.03 });
});
scene('days28', { z1: 0.95, ty: 940, punch: 'achtundzwanzig' }, (p, lt) => {
  setPlanner(lt);
  const az = cue(p, 'achtundzwanzig');
  cbMonthBlock(300, 1020, 0.95, 'JANUAR', 31, clamp(lt / 0.8), '#5bc0ff');
  const k = lt > az ? clamp((lt - az) / 0.6) : 0;
  cbMonthBlock(780, 1020 + shake(lt, az, 10), 0.95 + 0.1 * Math.exp(-(lt - az) * 6) * (lt > az), 'FEBRUAR', 28, clamp(lt / 0.8), MAG);
  focusAt(540, 860, 200, 'blocks');
  bigTextS('NUR 28 TAGE', 540 + shake(lt, az, 12), 430, 110, inK(lt, az - 0.1, 0.25), { color: MAG, rot: -0.04 });
});
scene('perDay', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'mehr' }, (p, lt) => {
  setGoldRoom(lt);
  const pt = cue(p, 'pro'), me = cue(p, 'mehr');
  cbCoinStack(250, FEET - 80, 1.1, 9, clamp((lt - 0.2) / 0.8)); cbCoinStack(830, FEET - 80, 1.1, 10, clamp((lt - 0.4) / 0.8), true);
  cbDefer(() => { labelW('JAN: 90 €', 250, 1000, 44, inK(lt, 0.4, 0.25), '#ffffff', CB.line, -0.03); labelW('FEB: 100 €', 830, 960, 54, inK(lt, pt - 0.1, 0.25), MAG, '#fff', 0.03); });
  person(540, FEET + 150 + bounceY(lt, me, 60), 1.0, LOTTA(24, { eyes: 'happy', mouth: 'shout', arms: lt > me ? ['high', 'high'] : ['front', 'hip'] }));
  if (lt > me) cbEuroRain(lt - me, 26, 'pd');
  bigTextS('PRO TAG MEHR!', 540 + shake(lt, me, 12), 430, 104, inK(lt, me - 0.1, 0.25), { color: '#ffffff', rot: -0.03 });
  flashOver(lt, me, 0.2, 0.5, '255,240,160');
});
scene('finale', { z1: 1.0, z2: 1.2, ty: 1000, punch: 'mehr' }, (p, lt) => {
  setCarnivalStreet(lt);
  const ku = cue(p, 'kurz'), me = cue(p, 'mehr');
  [[230, 0], [850, 1]].forEach(([x, i]) => person(x, FEET + 170 + bounceY(lt, me + i * 0.1, 30), 0.82, CLQ(i, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: lt > me ? ['high', 'wave'] : ['front', 'down'], look: x < 540 ? 0.7 : -0.7, focus: undefined })));
  const b = person(540, FEET + 150, 0.98, LOTTA(24, { top: { type: 'jacket', color: FEB, inner: '#fff3e0' }, eyes: 'happy', mouth: lt > me ? 'shout' : 'smile', arms: ['front', 'front'] }));
  cbBerliner(540, b.chest + 70, 0.9, { seed: 3 }); cbShape(cbP.rr(532, b.chest - 20, 16, 50, 4), '#5bc0ff', { flat: true, shade: 0, lw: 3 }); cbFlame(540, b.chest - 22, 1.0, 1, 0, 0); cbGlow(540, b.chest, 260, '#ffcf7a', 0.5);
  if (lt > me) { cbConfetti('fin', 44); sparkRing(540, b.chest, 300, 10, 18); }
  bigTextS('KURZ…', 540, 420, 90, inK(lt, ku - 0.1, 0.25), { color: '#ffffff', rot: -0.03 });
  bigTextS('ABER MEHR FÜR JEDEN TAG!', 540, 530, 64, inK(lt, me - 0.15, 0.25), { color: GOLDF, rot: 0.02 });
});
scene('question', { z1: 1.0, ty: 860 }, (p, lt) => {
  setCard('#14a89a');
  const hi = lt < 1.0 ? Math.floor(lt * 14) % 12 : 1;
  cbMonthGridDE(540, 900, 0.62, hi, clamp(lt / 0.6)); focusAt(540, 860, 150, 'grid');
  cbDefer(() => { bigText('UND DU?', 540, 390, 84, inK(lt, 0.0, 0.25), { color: '#fff', rot: -0.03 }); bigText('WELCHER MONAT?', 540, 500, 80, inK(lt, 0.4, 0.25), { color: GOLDF, rot: 0.02 }); });
});
