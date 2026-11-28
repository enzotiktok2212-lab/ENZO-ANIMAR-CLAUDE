// =====================================================================
//  SCENES — one function per action. p = shot params: p.base = the action's start (a word), p.end, p.setup (1..n).
//  lt = TT - p.base. Everything is drawn in world coords (1080x1920); cards and bubbles go through cbDefer
//  and so stay sharp in screen space. SCENE_CAM[name] = { focus (wide), close (close-up point), z1, z2 }.
// =====================================================================
const SCENES = {}, SCENE_CAM = {};
function scene(name, cam, fn) { SCENE_CAM[name] = cam || {}; SCENES[name] = (p) => fn(p, TT - p.base, p.end - p.base); }
const nrm = (s) => s.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
// local time of the first word starting with `w` at or after the action start
function cue(p, w, from = 0) { const x = WORDS.find((q) => q.t0 >= p.base + from - 0.02 && nrm(q.w).startsWith(nrm(w))); return x ? x.t0 - p.base : 0; }
const sparkRing = (x, y, r, n = 8, s = 20) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + TT * 1.5; cbSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, s + 8 * Math.sin(TT * 7 + i)); } };
const speedLines = (x, y, a = 1, n = 18) => { const R = RNG('sl'); ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${0.55 * a})`; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const ang = i / n * TAU + R.r(-0.1, 0.1), r0 = 520 + R.r(0, 200) - mod(TT * 900 + i * 77, 300), r1 = r0 + 260; ctx.lineWidth = R.r(6, 14); ctx.beginPath(); ctx.moveTo(x + Math.cos(ang) * r0, y + Math.sin(ang) * r0); ctx.lineTo(x + Math.cos(ang) * r1, y + Math.sin(ang) * r1); ctx.stroke(); } ctx.restore(); };
const bigText = (str, x, y, size, k, o = {}) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText(str, 0, size * 0.36, size, { color: o.color || CB.yellow, stroke: o.stroke ?? Math.max(12, size * 0.14) }); ctx.restore(); };
const poof = (x, y, lt, t0, n = 7) => { const u = clamp((lt - t0) / 0.5); if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const a = i / n * TAU; cbShape(cbP.ell(x + Math.cos(a) * 120 * u, y + Math.sin(a) * 90 * u, 50 * (1 - u * 0.6), 44 * (1 - u * 0.6)), '#ffffff', { flat: true, shade: 0, lw: 4, alpha: 1 - u }); } };
const flashOver = (lt, t0, d = 0.25, a = 0.9) => { const u = (lt - t0) / d; if (u >= 0 && u < 1) cbDefer(() => { ctx.save(); ctx.fillStyle = `rgba(255,255,255,${a * (1 - u)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
function backpackStraps(age, c = '#ff5f8f') { return (x, shY) => { const tw = CB_BODY[CB_BODY[age] ? age : 'small'].torsoW; for (const sx of [-1, 1]) cbShape(cbP.rr(sx * tw * 0.3 - 11, shY + 4, 22, 120, 8), c, { flat: true, shade: 0, lw: 3.5 }); }; }
function holdSign(text, o = {}) { return (x, shY) => cbSignBoard(0, shY + 120, o.s || 0.7, text, { rot: o.rot || 0, chars: o.chars }); }
function holdPhone(o = {}) { return (x, shY) => cbPhone(o.dx ?? 0, shY + (o.dy ?? 60), o.s || 0.55, o); }

// ---------------------------------------------------------------- the hook
scene('hook', { focus: [540, 900], z1: 1.0 }, (p, lt) => {
  setRadial('#7b5cff', '#9b82ff', { cy: 760 });
  speedLines(540, 760, 1);
  const k = EZ.back(clamp(lt / 0.28)), shake = Math.exp(-lt * 6) * 18;
  bigText('2010', 540 + Math.sin(lt * 70) * shake, 560, 330, k * (1 + 0.05 * Math.sin(lt * 14)), { rot: -0.06 + wig(lt, 9, 0.03) });
  const jump = Math.abs(Math.sin(lt * 7)) * -90;
  personAt(540, FEET + 80 + jump, 1.05, BIA(16, { eyes: 'wide', mouth: 'shout', arms: ['up', 'up'], lean: wig(lt, 9, 0.08), brows: 0.6 }));
  cbConfetti('hook', 60);
  sparkRing(540, 560, 360, 10, 26);
});
scene('grumpy', { focus: [540, 950], close: [540, 640], z1: 1.08, z2: 1.55 }, (p, lt) => {
  setRadial('#ff6b5b', '#ff8a7a', { cy: 700 });
  const b = personAt(540, FEET + 60, 1.12, BIA(16, { eyes: 'open', mouth: 'frown', brows: -1, red: 0.25 + 0.15 * Math.sin(lt * 9), arms: ['hip', 'hip'], lean: wig(lt, 4, 0.03) }));
  // a storm cloud over her head that flashes lightning
  const cy = b.top - 150 + Math.sin(lt * 3) * 10, flash = (mod(lt, 0.7) < 0.08) && lt > 0.3;
  cbShape(cbP.multi(cbP.ell(540, cy, 170, 70), cbP.ell(460, cy - 40, 90, 70), cbP.ell(620, cy - 50, 100, 80)), flash ? '#fff7a8' : '#6b7280', { bb: [cy - 120, cy + 60], shade: 10, outer: true });
  if (flash) cbShape(cbP.poly([[560, cy + 40], [520, cy + 140], [560, cy + 140], [520, cy + 250], [610, cy + 110], [570, cy + 110], [600, cy + 40]]), CB.yellow, { flat: true, shade: 0, lw: 4 });
  for (let i = 0; i < 4; i++) { const dt = 0.15 + i * 0.12, k = inK(lt, dt, 0.25), a = -0.9 + i * 0.6; bigText('2010'[i], 540 + Math.cos(a) * 330, 760 + Math.sin(a) * 120 + bounceY(lt, dt, 40), 130, k, { color: '#fff', rot: a * 0.3 }); }
  cbRain(0.6);
});
scene('ipadDrop', { focus: [540, 1000], close: [540, 900], z1: 1.02, z2: 1.3 }, (p, lt) => {
  setNursery();
  cbCrib(540, FEET + 40, 1.9, false);
  const land = 0.32, fall = clamp(lt / land), y = lt < land ? lerp(-300, FEET - 330, EZ.i2(fall)) : FEET - 330 + bounceY(lt, land, 50);
  cbBaby(420, FEET - 300 + Math.sin(lt * 4) * 4, 1.15, { eyes: lt > land ? 'wide' : 'closed', mouth: lt > land ? 'o' : 'smile', blanket: HERO_C });
  cbIpad(690, y, 0.85, { rot: lt < land ? lt * 6 : wig(lt, 10, 0.05) * Math.exp(-(lt - land) * 3), glow: lt > land ? 1 : 0.3 });
  if (lt < land) for (let i = 0; i < 4; i++) cbLine([[690 + (i - 1.5) * 40, y - 200], [690 + (i - 1.5) * 40, y - 360]], { w: 8, c: 'rgba(255,255,255,0.8)' });
  if (lt > land) { sparkRing(690, y, 220, 8, 18); cbShape(cbP.rr(540 - 304, FEET - 74, 608, 42, 16), '#fdfeff', { bb: [FEET - 74, FEET - 32], shade: 5 }); }
});
scene('twins', { focus: [540, 860], z1: 1.04 }, (p, lt) => {
  setCard('#ffe1f0');
  const k1 = inK(lt, 0.02), k2 = inK(lt, 0.15);
  ctx.save(); ctx.translate(300, 880); ctx.scale(k1, k1); cbBaby(0, bounceY(lt, 0.4, 30), 1.45, { eyes: 'happy', mouth: 'grin', blanket: HERO_C }); ctx.restore();
  ctx.save(); ctx.translate(790, 880); ctx.scale(k2, k2); cbIpad(0, bounceY(lt, 0.5, 30), 0.95, { face: mod(lt, 0.9) > 0.6 ? 'wink' : 'smile', glow: 0.6 }); ctx.restore();
  for (const [x, t0] of [[300, 0.35], [790, 0.45]]) { const k = inK(lt, t0); if (k > 0) { ctx.save(); ctx.translate(x, 520); ctx.scale(k, k); cbShape(cbP.rr(-110, -44, 220, 88, 44), CB.purple, { bb: [-44, 44], shade: 6 }); cbText('2010', 0, 20, 56, { color: '#fff' }); ctx.restore(); } }
  bigText('=', 545, 900, 170, inK(lt, 0.3), { color: '#fff' });
  for (const [x, c] of [[300, CB.coral], [790, CB.yellow]]) { ctx.save(); ctx.translate(x - 20, 760); ctx.rotate(-0.2); cbShape(cbP.poly([[-50, 0], [50, 0], [0, -120]]), c, { bb: [-120, 0], shade: 6 }); cbShape(cbP.ell(0, -124, 16, 16), '#fff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
});
scene('adultsPoint', { focus: [540, 950], close: [540, 880], z1: 1.0, z2: 1.4 }, (p, lt) => {
  setHome();
  const lean = 0.12 * fadeK(lt, 0.1, 0.4), cr = cue(p, 'criança');
  personAt(110 - 80 * (1 - fadeK(lt, 0, 0.4)), FEET + 60, 0.9, TIO({ eyes: 'open', mouth: 'grin', arms: ['down', 'point'], lean: lean, brows: 0.6 }));
  personAt(970 + 80 * (1 - fadeK(lt, 0.15, 0.4)), FEET + 60, 0.9, PROFM({ eyes: 'open', mouth: 'o', arms: ['point', 'down'], lean: -lean, brows: 0.6 }));
  const kid = personAt(540, FEET + 90, 0.95, BIA(6, { eyes: lt > cr ? 'wide' : 'happy', mouth: lt > cr ? 'o' : 'grin', arms: ['front', 'front'], hold: (x, shY) => cbIpad(0, shY + 70, 0.42, { glow: 0.8 }) }));
  cbGlow(540, kid.head[1] + 40, 240, '#bfe8ff', 0.45);
  if (lt > cr - 0.05) cbBubble('CRIANÇA DO IPAD!', 540, 520, 300, 700, { size: 64, t: p.base + cr - 0.05 });
});
scene('genZ', { focus: [540, 900], close: [600, 820], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setRadial('#5bc0ff', '#7fd0ff', { cy: 800 });
  const push = cue(p, 'Alpha'), u = EZ.back(clamp((lt - push) / 0.35)), bx = lerp(600, 830, u);
  if (u > 0 && lt - push < 0.5) for (let i = 0; i < 4; i++) cbLine([[bx - 120 - i * 10, 860 + i * 90], [bx - 300 - i * 40, 860 + i * 90]], { w: 9, c: 'rgba(255,255,255,0.85)' });
  cbPicket(250 + 30 * u, FEET - 140, 0.85, 'GERAÇÃO Z', '#ffffff', '#2b6cd8', -0.06);
  personAt(330 + 40 * u, FEET + 40, 1.0, GENZ({ eyes: 'happy', mouth: 'smile', arms: [u > 0 ? 'reach' : 'down', u > 0 ? 'point' : 'front'], lean: 0.15 * u }));
  personAt(bx, FEET + 40, 0.85, BIA(6, { eyes: u > 0.1 ? 'wide' : 'open', mouth: u > 0.1 ? 'o' : 'flat', arms: u > 0.1 ? ['up', 'up'] : ['down', 'down'], lean: 0.35 * u * (1 - clamp((lt - push - 0.4) / 0.4)) }));
});
scene('genAlpha', { focus: [540, 900], close: [480, 820], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setRadial('#ff9fb5', '#ffb9ca', { cy: 800 });
  const push = cue(p, 'Z'), u = EZ.back(clamp((lt - push) / 0.35)), bx = lerp(480, 250, u);
  if (u > 0 && lt - push < 0.5) for (let i = 0; i < 4; i++) cbLine([[bx + 120 + i * 10, 860 + i * 90], [bx + 300 + i * 40, 860 + i * 90]], { w: 9, c: 'rgba(255,255,255,0.85)' });
  cbPicket(820 - 30 * u, FEET - 140, 0.8, 'GERAÇÃO ALPHA', '#ffffff', '#d8322c', 0.06);
  personAt(760 - 40 * u, FEET + 40, 1.0, ALPHA({ eyes: 'happy', mouth: 'grin', arms: [u > 0 ? 'point' : 'front', 'reach'], lean: -0.15 * u }));
  personAt(bx, FEET + 40, 0.85, BIA(6, { eyes: u > 0.1 ? 'wide' : 'open', mouth: u > 0.1 ? 'o' : 'flat', arms: u > 0.1 ? ['up', 'up'] : ['down', 'down'], lean: -0.35 * u * (1 - clamp((lt - push - 0.4) / 0.4)) }));
});
scene('nobody', { focus: [540, 1000], z1: 1.1 }, (p, lt) => {
  setDark();
  cbSpot(540, FEET, 1);
  cbPicket(180, FEET + 40, 0.75, 'GERAÇÃO Z', '#ffffff', '#2b6cd8', -1.35);
  cbPicket(900, FEET + 60, 0.75, 'GERAÇÃO ALPHA', '#ffffff', '#d8322c', 1.35);
  const b = personAt(540, FEET, 0.95, BIA(6, { eyes: 'teary', mouth: 'wavy', brows: -0.8, arms: ['down', 'down'], lean: wig(lt, 2, 0.03) }));
  // a tumbleweed of sadness: a tiny rain cloud
  const cy = b.top - 90; cbShape(cbP.multi(cbP.ell(540, cy, 110, 44), cbP.ell(490, cy - 30, 60, 46), cbP.ell(590, cy - 30, 66, 50)), '#8a94a6', { bb: [cy - 80, cy + 40], shade: 8, outer: true });
  ctx.save(); ctx.strokeStyle = '#8fd3ff'; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { const x = 470 + i * 28, y = cy + 40 + mod(lt * 500 + i * 37, 120); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 22); ctx.stroke(); } ctx.restore();
});

// ---------------------------------------------------------------- age / grade cards
scene('ageCard', { focus: [540, 900], z1: 1.0 }, (p, lt) => {
  setRadial(p.c1 || '#ffd23f', p.c2 || '#ffe27a', { cy: 820 });
  const k = inK(lt, 0.0, 0.3);
  ctx.save(); ctx.translate(540, 640); ctx.scale(k, k); ctx.rotate(-0.04 + wig(lt, 5, 0.02));
  ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 12;
  const w = Math.max(560, cbTextW(p.title, 150) + 120);
  ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-w / 2, -130, w, 260, 36); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText(p.title, 0, 56, 150, { color: CB.coral });
  ctx.restore();
  const k2 = inK(lt, 0.18, 0.3); if (k2 > 0) { ctx.save(); ctx.translate(540, 840); ctx.scale(k2, k2); ctx.rotate(0.05); cbShape(cbP.rr(-150, -56, 300, 112, 56), YEAR_COL, { bb: [-56, 56], shade: 8 }); cbText(String(p.yr), 0, 26, 78, { color: '#fff' }); ctx.restore(); }
  const y = FEET + 120 + 400 * (1 - EZ.back(clamp((lt - 0.1) / 0.35)));
  personAt(540, y + (p.age >= 30 ? 160 : 0), p.age >= 30 ? 0.8 : 0.92, BIA(p.age, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'up'], lean: wig(lt, 7, 0.06) }));
  cbConfetti('age' + p.yr, 30);
});

// ---------------------------------------------------------------- 6: first day + the dab
scene('firstDay', { focus: [540, 1000], close: [540, 1000], z1: 1.0, z2: 1.4 }, (p, lt) => {
  setHouse();
  const b = personAt(540, FEET + 60 + Math.abs(Math.sin(lt * 8)) * -36, 0.95, BIA(6, { eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], hold: (x, shY) => { backpackStraps('small')(x, shY); cbSignBoard(0, shY + 120, 0.72, '1º DIA', { rot: wig(lt, 8, 0.05) }); } }));
  sparkRing(540, b.head[1], 260, 6, 16);
});
scene('momPhoto', { focus: [540, 950], close: [500, 820], z1: 1.0, z2: 1.35 }, (p, lt) => {
  setHouse();
  const shot = cue(p, 'foto');
  personAt(700, FEET + 60, 0.88, BIA(6, { eyes: lt > shot && lt < shot + 0.2 ? 'closed' : 'happy', mouth: 'grin', arms: ['front', 'front'], hold: (x, shY) => { backpackStraps('small')(x, shY); cbSignBoard(0, shY + 120, 0.72, '1º DIA'); } }));
  const m = personAt(280, FEET + 80, 0.95, MOM({ eyes: 'happy', mouth: 'smile', arms: ['front', 'front'], lean: 0.04 }));
  cbPhone(280, m.chest + 40 + Math.sin(lt * 3) * 6, 0.75, { screen: () => { ctx.fillStyle = '#ffe08a'; ctx.fillRect(-60, -120, 120, 240); cbHead(0, 10, 34, { skin: HERO_SKIN, hair: { style: 'puffs', color: HERO_HAIR }, eyes: 'happy', mouth: 'grin', key: 'ph' }); } });
  if (lt > shot) { const u = clamp((lt - shot) / 0.3); cbGlow(280, m.chest, 300, '#ffffff', 1 - u); flashOver(lt, shot, 0.22, 0.8); }
});
scene('dab', { focus: [540, 950], close: [540, 760], z1: 1.02, z2: 1.45 }, (p, lt) => {
  setRadial('#ffd23f', '#ffe27a', { cy: 800 });
  const hit = cue(p, 'dab'), on = lt > hit - 0.25;
  if (lt > hit) { ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.05); ctx.fillStyle = '#fffdf8'; ctx.fillRect(-380, -520, 760, 900); ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.strokeRect(-380, -520, 760, 900); ctx.restore(); }
  personAt(540, FEET - (lt > hit ? 80 : 0), 1.02, BIA(6, { eyes: on ? 'closed' : 'happy', mouth: on ? 'smile' : 'grin', arms: on ? ['cheek', 'up'] : ['front', 'front'], lean: on ? -0.32 : wig(lt, 6, 0.05), hold: on ? backpackStraps('small') : (x, shY) => { backpackStraps('small')(x, shY); cbSignBoard(0, shY + 120, 0.72, '1º DIA'); } }));
  if (on) bigText('DAB!', 760, 520, 120, inK(lt, hit - 0.25), { color: CB.coral, rot: 0.15 });
  flashOver(lt, hit, 0.25, 0.9);
});
scene('xmas', { focus: [540, 950], close: [560, 780], z1: 1.0, z2: 1.4 }, (p, lt) => {
  cbRoom('#ffe1d6', '#c99b72', FLOOR, { pattern: 'dots', floorPattern: 'boards' });
  // the tree with blinking lights
  cbShape(cbP.poly([[880, 360], [1040, 900], [720, 900]]), '#2f8a4a', { bb: [360, 900], shade: 12 });
  for (let i = 0; i < 9; i++) { const on = (Math.floor(lt * 6) + i) % 2; cbShape(cbP.ell(780 + (i * 53) % 220, 520 + i * 40, 12, 12), on ? [CB.yellow, CB.red, '#5bc0ff'][i % 3] : '#555', { flat: true, shade: 0, lw: 3 }); }
  cbStar(880, 350, 40, CB.yellow);
  cbBunting(-20, 200, W + 40, 'party');
  const show = cue(p, 'mostra');
  personAt(300, FEET + 40, 0.92, MOM({ eyes: 'happy', mouth: 'grin', arms: ['high', 'high'] }));
  const fy = lerp(900, 560, EZ.back(clamp((lt - show + 0.2) / 0.35)));
  cbPolaroid(300, fy, 0.55, -0.08 + wig(lt, 5, 0.04), () => { ctx.fillStyle = '#ffe27a'; ctx.fillRect(-150, -150, 300, 300); cbPerson(0, 150, 0.55, BIA(6, { eyes: 'closed', arms: ['cheek', 'up'], lean: -0.32, key: 'mini' })); }, { label: '2016' });
  personAt(760, FEET + 40, 0.92, BIA(16, { eyes: 'closed', mouth: 'wavy', red: 0.7 + 0.2 * Math.sin(lt * 8), arms: ['cheek', 'cheek'], lean: wig(lt, 3, 0.04) }));
  cbHat(760, 0);
});
function cbHat() { }   // (kept as a hook; no Santa hats on the hero)

// ---------------------------------------------------------------- 7: fidget spinners
scene('spinBan', { focus: [540, 950], close: [540, 640], z1: 1.0, z2: 1.5 }, (p, lt) => {
  cbRoom('#f6e6c8', '#c9a27a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  cbShape(cbP.rr(300, 300, 480, 830, 12), '#a8754f', { bb: [300, 1130], shade: 10 });   // the classroom door
  cbShape(cbP.rr(340, 340, 400, 200, 8), '#cfe9ff', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(720, 760, 16, 16), CB.yellow, { flat: true, shade: 0, lw: 3 });
  const slap = cue(p, 'proíbe'), k = inK(lt, slap - 0.1, 0.2), sh = lt > slap ? Math.exp(-(lt - slap) * 8) * 14 : 0;
  if (k > 0) { ctx.save(); ctx.translate(540 + Math.sin(lt * 80) * sh, 660); ctx.scale(k * 1.3, k * 1.3); ctx.rotate(-0.06);
    cbShape(cbP.rr(-150, -170, 300, 340, 14), '#fffaf0', { bb: [-170, 170], shade: 6 });
    cbText('PROIBIDO', 0, -110, 46, { color: CB.red });
    cbSpinner(0, 30, 0.85, 0, CB.purple);
    ctx.lineWidth = 16; ctx.strokeStyle = CB.red; ctx.beginPath(); ctx.arc(0, 30, 110, 0, TAU); ctx.moveTo(-78, -48); ctx.lineTo(78, 108); ctx.stroke();
    ctx.restore(); }
  personAt(200, FEET + 60, 0.9, PROF({ eyes: 'open', mouth: lt > slap ? 'shout' : 'flat', brows: -0.7, arms: ['down', lt > slap - 0.1 ? 'point' : 'down'], lean: 0.05 }));
  personAt(840, FEET + 80, 0.82, BIA(7, { eyes: 'wide', mouth: 'o', arms: ['cheek', 'cheek'] }));
});
scene('backpack', { focus: [540, 950], close: [560, 900], z1: 1.02, z2: 1.3 }, (p, lt) => {
  cbRoom('#f6e6c8', '#c9a27a', FLOOR, { pattern: 'stripes', floorPattern: 'boards' });
  personAt(330, FEET + 40, 1.0, BIA(7, { eyes: 'happy', mouth: 'grin', brows: 0.7, arms: ['down', 'point'], lean: wig(lt, 5, 0.04) }));
  setDesks(FEET - 40);
  const op = fadeK(lt, 0.05, 0.25), bx = 780, by = FEET - 40;
  cbShape(cbP.rr(bx - 150, by - 250, 300, 250, 60), '#ff5f8f', { bb: [by - 250, by], shade: 12 });
  cbShape(cbP.rr(bx - 90, by - 130, 180, 90, 24), '#ff7fa3', { bb: [by - 130, by - 40], shade: 4 });
  ctx.save(); ctx.translate(bx - 150, by - 250); ctx.rotate(-1.1 * op); cbShape(cbP.rr(0, -40, 300, 60, 30), '#ff7fa3', { bb: [-40, 20], shade: 4 }); ctx.restore();
  const t3 = cue(p, 'três');
  for (let i = 0; i < 3; i++) { const t0 = t3 - 0.2 + i * 0.13, u = EZ.back(clamp((lt - t0) / 0.35)); if (u <= 0) continue;
    const x = bx + (i - 1) * 200 * u - 60 * u, y = by - 260 - 420 * u + Math.sin(lt * 4 + i) * 16;
    cbSpinner(x, y, 1.0, lt * 18 + i, [CB.purple, '#5bc0ff', CB.coral][i]); bigText(String(i + 1), x + 70, y - 90, 70, u, { color: '#fff' }); }
});

// ---------------------------------------------------------------- 8: Musical.ly
scene('musically', { focus: [540, 950], close: [540, 760], z1: 1.0, z2: 1.45 }, (p, lt) => {
  setBedroom();
  cbShape(cbP.ell(300, 760, 130, 130), '#fff6d6', { bb: [630, 890], shade: 6 }); cbShape(cbP.ell(300, 760, 90, 90), '#fffef4', { flat: true, shade: 0, lw: 3 }); cbGlow(300, 760, 320, '#fff4c2', 0.6);   // ring light
  cbShape(cbP.rr(292, 890, 16, 240, 4), '#666', { flat: true, shade: 0, lw: 3 });
  const beat = Math.floor(lt * 4) % 2;
  personAt(640, FEET + 30 + Math.abs(Math.sin(lt * 4 * Math.PI)) * -30, 0.95, BIA(8, { eyes: 'happy', mouth: 'grin', arms: beat ? ['up', 'hip'] : ['hip', 'up'], lean: beat ? 0.12 : -0.12 }));
  cbPhone(300, 760, 0.65, { bg: '#111', screen: () => { cbText('♪', 0, 30, 110, { color: '#ff3d7f' }); cbText('♪', 8, 26, 110, { color: '#25f4ee' }); } });
  cbNotes(640, 600, lt, 6);
});
scene('hideIt', { focus: [540, 950], close: [540, 760], z1: 1.02, z2: 1.5 }, (p, lt) => {
  setDark('#3a1f3f', '#5a2f4f');
  cbSpot(540, FEET, 0.8);
  const hide = cue(p, 'achar') - 0.2, gone = lt > hide;
  const b = personAt(540, FEET, 1.0, BIA(8, { eyes: 'wide', mouth: gone ? 'smile' : 'wavy', brows: gone ? 0 : 0.8, arms: gone ? ['down', 'down'] : ['front', 'front'], hold: gone ? null : (x, shY) => cbPhone(0, shY + 90, 0.5, { bg: '#111', screen: () => cbText('♪', 0, 30, 90, { color: '#ff3d7f' }) }) }));
  if (!gone) { cbSweat(b.head, b.r, lt); cbExcl(240, 600, 1, lt, 0.05); cbExcl(840, 560, 1.1, lt, 0.2); }
  else { const u = clamp((lt - hide) / 0.4); if (u < 1) cbPhone(lerp(540, 1200, EZ.i2(u)), lerp(b.chest, 300, u) - Math.sin(u * Math.PI) * 300, 0.5, { rot: u * 12, bg: '#111' }); ctx.save(); ctx.strokeStyle = CB.yellow; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(540, b.top - 30, 110, 26, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
});

// ---------------------------------------------------------------- 2020: "só 15 dias"
scene('board2020', { focus: [540, 760], close: [540, 520], z1: 1.0, z2: 1.35 }, (p, lt) => {
  setSchool(['MARÇO', '2020'], { chars: Math.floor(lt * 16), size: 120 });
  for (let i = 0; i < 3; i++) personAt(200 + i * 340, FEET + 140, 0.78, i === 1 ? BIA(10, { eyes: 'open', mouth: 'smile', arms: ['down', 'down'] }) : KID(i, { age: 'kid', eyes: 'open', mouth: 'smile' }));
  setDesks(FEET + 10);
  const c = Math.min(11, Math.floor(lt * 16)); if (c < 11) { const x = 150 + 390 + (c - 5) * 60; drawChalkHand(x, c < 5 ? 470 : 640); }
});
function drawChalkHand(x, y) { cbShape(cbP.rr(x - 6, y - 50, 14, 50, 4), '#ffffff', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(x + 4, y - 60, 26, 26), CB.skin.light, { flat: true, shade: 3, lw: 4 }); }
scene('teacher15', { focus: [540, 950], close: [700, 850], z1: 1.0, z2: 1.4 }, (p, lt) => {
  setSchool(['MARÇO', '2020'], { size: 120 });
  const say = cue(p, 'São') - 0.1, cheer = cue(p, 'dias');
  personAt(200, FEET + 40, 0.95, PROF({ eyes: 'happy', mouth: lt > say ? 'grin' : 'smile', arms: ['down', 'wave'] }));
  if (lt > say) cbBubble('SÓ 15 DIAS!', 380, 400, 260, 640, { size: 76, t: p.base + say });
  const on = lt > cheer - 0.2;
  personAt(720, FEET + 60 + (on ? Math.abs(Math.sin(lt * 9)) * -70 : 0), 0.95, BIA(10, { eyes: on ? 'happy' : 'open', mouth: on ? 'shout' : 'smile', arms: on ? ['up', 'up'] : ['down', 'down'] }));
  if (on) { cbConfetti('fd', 50); sparkRing(720, 700, 260, 8, 18); }
});
scene('neverBack', { focus: [540, 950], close: [540, 700], z1: 1.08, z2: 1.3 }, (p, lt) => {
  setSchool(['MARÇO', '2020'], { size: 120 });
  ctx.save(); ctx.fillStyle = 'rgba(40,50,70,0.35)'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
  // empty desks with chairs upside down
  setDesks(FEET - 40);
  for (const dx of [250, 830]) { ctx.save(); ctx.translate(dx, FEET - 60); ctx.scale(1, -1); cbShape(cbP.rr(-70, 0, 140, 20, 6), '#5f7dd8', { flat: true, shade: 0, lw: 4 }); for (const lx of [-60, 50]) cbShape(cbP.rr(lx, 20, 12, 90, 4), '#666', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  // calendar pages flying off
  for (let i = 0; i < 8; i++) { const u = mod(lt * 1.2 + i / 8, 1), x = 300 + i * 70 + u * 500, y = 900 - u * 700 + Math.sin(u * 8 + i) * 60; ctx.save(); ctx.globalAlpha = 1 - u; cbCalendar(x, y, 0.22, i + 3, { month: ['ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV'][i], rot: u * 4 + i, head: '#5bc0ff' }); ctx.restore(); }
  // a cobweb growing in the corner
  const g = fadeK(lt, 0.2, 1.2); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 0); const a = i / 5 * Math.PI / 2; ctx.lineTo(Math.cos(a) * 320 * g, Math.sin(a) * 320 * g); ctx.stroke(); } for (let r = 1; r < 5; r++) { ctx.beginPath(); ctx.arc(0, 0, r * 70 * g, 0, Math.PI / 2); ctx.stroke(); } ctx.restore();
});

// ---------------------------------------------------------------- 2021: school at home
scene('signLaptop', { focus: [540, 1000], close: [620, 1000], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setKitchen();
  personAt(860, FEET - 40, 0.8, MOM({ eyes: 'happy', mouth: 'smile', arms: ['front', 'down'] }));
  const b = personAt(300, FEET + 40, 0.95, BIA(10, { eyes: 'open', mouth: 'smile', arms: ['front', 'wave'], lean: wig(lt, 3, 0.03) }));
  cbTable(FEET - 200, 40, 1040, '#e3b07a');
  cbLaptop(640, FEET - 200, 0.9, { screen: () => cbCallGrid(-150, -95, 300, 190, 3, 2, { me: 4 }) });
  const k = inK(lt, 0.15, 0.3); if (k > 0) { ctx.save(); ctx.translate(900, FEET - 290); ctx.scale(k, k); cbSignBoard(0, 0, 0.75, '5º ANO', { rot: 0.12 }); ctx.restore(); }
  cbShape(cbP.rr(110, FEET - 250, 70, 60, 10), '#ffffff', { bb: [FEET - 250, FEET - 190], shade: 4 });   // a mug
  puffs2(145, FEET - 270, lt);
});
function puffs2(x, y, lt) { for (let i = 0; i < 3; i++) { const u = mod(lt * 0.9 + i / 3, 1); ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + (i - 1) * 16, y - u * 100); ctx.quadraticCurveTo(x + (i - 1) * 16 + 20, y - u * 100 - 30, x + (i - 1) * 16, y - u * 100 - 60); ctx.stroke(); ctx.restore(); } }
scene('callGrid', { focus: [540, 900], close: [540, 900], z1: 1.0, z2: 1.25 }, (p, lt) => {
  setCard('#1f2733');
  const shot = cue(p, 'print'), u = EZ.back(clamp((lt - shot) / 0.4));
  ctx.save(); ctx.translate(540, 880); ctx.rotate(-0.06 * u); ctx.scale(1 - 0.15 * u, 1 - 0.15 * u); ctx.translate(-540, -880);
  if (u > 0) { ctx.fillStyle = '#fffdf8'; ctx.fillRect(60, 340, 960, 1080); ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.strokeRect(60, 340, 960, 1080); }
  cbCallGrid(90, 380, 900, 900, 4, 4, { me: 5, meEyes: lt > shot ? 'closed' : 'happy' });
  if (u > 0) cbText('FOTO DA TURMA 2021', 540, 1370, 56, { color: CB.line });
  ctx.restore();
  flashOver(lt, shot, 0.25, 0.95);
});
scene('mute', { focus: [540, 900], close: [540, 760], z1: 1.0, z2: 1.35 }, (p, lt) => {
  setCard('#1f2733');
  // the teacher, big on screen, shouting
  ctx.save(); ctx.beginPath(); ctx.roundRect(70, 330, 940, 760, 30); ctx.clip(); ctx.fillStyle = '#e5dbff'; ctx.fillRect(70, 330, 940, 760);
  personAt(540, 1500, 1.25, PROF({ eyes: 'open', mouth: 'shout', brows: -0.8, arms: ['down', 'down'], red: 0.3 + 0.2 * Math.sin(lt * 10), lean: wig(lt, 12, 0.04) })); ctx.restore();
  ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.roundRect(70, 330, 940, 760, 30); ctx.stroke(); ctx.restore();
  const say = cue(p, 'você'), name = cue(p, 'nome');
  if (lt > say - 0.1) cbBubble('VOCÊ TÁ NO MUDO!', 540, 420, 540, 620, { size: 66, t: p.base + say - 0.1 });
  for (let i = 0; i < 7; i++) { const t0 = say + 0.15 + i * 0.22, k = inK(lt, t0, 0.2); if (k > 0) { const a = i * 2.4; ctx.save(); ctx.translate(540 + Math.cos(a) * 380, 760 + Math.sin(a) * 300); ctx.scale(k, k); cbMute(0, 0, 1.1); ctx.restore(); } }
  // her small tile at the bottom
  cbCallGrid(90, 1110, 280, 220, 1, 1, { me: 0, mute: 'all', meEyes: 'open', meMouth: 'flat' });
  if (lt > name - 0.6) { const k = inK(lt, name - 0.6); cbCard([{ text: 'NO MUDO × 999', size: 54, color: CB.red }, { text: 'BIA × 2', size: 40 }], 690, 1220, { t: p.base + name - 0.6 }); }
});

// ---------------------------------------------------------------- 2022: masks
scene('newSchool', { focus: [540, 950], z1: 1.02 }, (p, lt) => {
  setOutside();
  // a school building
  cbShape(cbP.rr(100, 420, 880, 720, 10), '#f4c27a', { bb: [420, 1140], shade: 10 });
  cbShape(cbP.rr(330, 330, 420, 130, 20), '#e0503a', { bb: [330, 460], shade: 8 }); cbText('ESCOLA', 540, 425, 76, { color: '#fff' });
  for (let i = 0; i < 3; i++) cbWindow(160 + i * 280, 520, 200, 160, (x, y, w, h) => { ctx.fillStyle = '#cfe9ff'; ctx.fillRect(x, y, w, h); });
  cbShape(cbP.rr(430, 820, 220, 320, 10), '#3f6fd8', { bb: [820, 1140], shade: 8 });
  const x = lerp(-100, 540, EZ.o3(clamp(lt / 0.8)));
  const b = personAt(x, FEET + 60 + Math.abs(Math.sin(lt * 10)) * -24, 0.92, BIA(11, { eyes: 'happy', mouth: 'smile', arms: ['wave', 'down'], hold: backpackStraps('kid') }));
  cbMask(b.head, b.r);
});
scene('masks', { focus: [540, 950], close: [540, 760], z1: 1.0, z2: 1.4 }, (p, lt) => {
  setLockers();
  const look = Math.sin(lt * 3) > 0 ? 1 : -1;
  [[180, 1], [400, 2], [640, -1], [880, 3]].forEach(([x, i], k) => {
    const P = i < 0 ? BIA(11, { look, eyes: 'open', mouth: 'flat' }) : KID(i, { age: 'kid', look, eyes: 'open', mouth: 'flat' });
    const b = personAt(x, FEET + 40 + (k % 2) * 20, 0.82, P);
    if (lt > 0.1 + k * 0.12) cbMask(b.head, b.r, ['#bfe3ff', '#ffd1dc', '#c9f2d0', '#fff1a8'][k]);
  });
});
scene('friendFace', { focus: [540, 950], close: [380, 720], z1: 1.0, z2: 1.5 }, (p, lt) => {
  setLockers({ c: '#e07a5f' });
  const off = cue(p, 'rosto') - 0.15, u = clamp((lt - off) / 0.4), m = cue(p, 'março');
  const a = personAt(360, FEET + 40, 0.95, AMIGO({ eyes: 'happy', mouth: u > 0.3 ? 'grin' : 'flat', arms: u > 0 && u < 1 ? ['cheek', 'down'] : ['down', 'down'] }));
  if (u < 1) { ctx.save(); ctx.translate(0, -u * 90); ctx.globalAlpha = 1 - u; cbMask(a.head, a.r, '#ffd1dc'); ctx.restore(); }
  const b = personAt(740, FEET + 40, 0.92, BIA(11, { eyes: u > 0.2 ? 'wide' : 'open', mouth: u > 0.2 ? 'o' : 'flat', arms: u > 0.2 ? ['cheek', 'cheek'] : ['down', 'down'] }));
  if (u <= 0.2) cbMask(b.head, b.r);
  if (u > 0.2) { bigText('?!', 860, b.top - 60, 120, inK(lt, off + 0.1), { color: CB.yellow, rot: 0.2 }); sparkRing(360, a.head[1], 200, 6, 16); }
  if (lt > m - 0.1) { const k = inK(lt, m - 0.1); ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); cbCal(0, 0, 0.75, 'MARÇO', '2022', { head: '#3f9a5a', rot: wig(lt, 6, 0.04) }); ctx.restore(); }
});

// ---------------------------------------------------------------- the generations
scene('research', { focus: [540, 900], close: [540, 640], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setBedroom();
  personAt(540, FEET + 120, 1.0, BIA(11, { eyes: 'open', mouth: 'flat', brows: 0.5, arms: ['front', 'front'] }));
  const q = 'GERAÇÃO DE 2010?', n = Math.floor(lt * 22);
  ctx.save(); ctx.translate(540, 560); cbShape(cbP.rr(-400, -60, 800, 120, 60), '#ffffff', { bb: [-60, 60], shade: 6 });
  ctx.lineWidth = 10; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(-330, -6, 26, 0, TAU); ctx.moveTo(-312, 14); ctx.lineTo(-290, 36); ctx.stroke();
  cbText(q.slice(0, n) + (Math.floor(lt * 4) % 2 ? '|' : ''), -270, 18, 52, { color: CB.line, align: 'left' }); ctx.restore();
});
function genCard(p, lt, o) {
  setCard(o.bg);
  const k = inK(lt, 0.02, 0.35);
  ctx.save(); ctx.translate(540, 700); ctx.scale(k, k); ctx.rotate(o.rot);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-400, -300, 800, 600, 40); ctx.fill(); ctx.restore();
  ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.roundRect(-400, -300, 800, 600, 40); ctx.stroke();
  ctx.fillStyle = o.head; ctx.beginPath(); ctx.roundRect(-400, -300, 800, 130, [40, 40, 0, 0]); ctx.fill(); ctx.stroke();
  cbText(o.who, 0, -215, 64, { color: '#fff' });
  cbText(o.gen, 0, -60, Math.min(96, 96 * 700 / cbTextW(o.gen, 96)), { color: CB.line });
  cbText(o.range, 0, 60, 92, { color: o.head });
  // a ruler with the hero's year pinned on it
  const [a, b] = o.span, fill = clamp((lt - 0.3) / 0.9), x0 = -320, x1 = 320;
  cbShape(cbP.rr(x0, 140, x1 - x0, 36, 18), '#e6e0d4', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(x0, 140, (x1 - x0) * fill + 1, 36, 18), o.head, { flat: true, shade: 0, lw: 4 });
  const px = lerp(x0, x1, (2010 - a) / (b - a)), pk = inK(lt, 0.9, 0.3);
  if (pk > 0) { ctx.save(); ctx.translate(px, 150); ctx.scale(pk, pk); cbShape(cbP.poly([[0, 0], [-30, -50], [30, -50]]), CB.yellow, { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(0, -70, 40, 40), CB.yellow, { bb: [-110, -30], shade: 4 }); cbText('10', 0, -56, 40, { color: CB.line }); ctx.restore(); }
  ctx.restore();
  personAt(540, FEET + 230, 0.95, BIA(11, { eyes: lt > 0.9 ? 'happy' : 'open', mouth: lt > 0.9 ? 'grin' : 'smile', arms: lt > 0.9 ? ['up', 'hip'] : ['down', 'down'], lean: wig(lt, 4, 0.04) }));
  cbDefer(() => cbText(o.src, 540, 1100, 30, { color: 'rgba(255,255,255,0.85)', weight: 700 }));
}
scene('pew', { focus: [540, 900], close: [540, 820], z1: 1.0, z2: 1.1 }, (p, lt) => genCard(p, lt, { bg: '#5b8fe6', head: '#2b6cd8', who: 'PEW RESEARCH', gen: 'GERAÇÃO Z', range: '1997–2012', span: [1997, 2012], rot: -0.03, src: 'Pew Research Center, 2019' }));
scene('mccrindle', { focus: [540, 900], close: [540, 820], z1: 1.0, z2: 1.1 }, (p, lt) => genCard(p, lt, { bg: '#ef7a6a', head: '#d8322c', who: 'McCRINDLE', gen: 'GERAÇÃO ALPHA', range: '2010–2024', span: [2010, 2024], rot: 0.03, src: 'McCrindle Research' }));
scene('both', { focus: [540, 950], close: [540, 800], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setSplit('#5b8fe6', '#ef7a6a');
  cbText('Z', 270, 520, 260, { color: 'rgba(255,255,255,0.35)' }); cbText('α', 810, 540, 280, { color: 'rgba(255,255,255,0.35)' });
  const two = cue(p, 'duas') - 0.2, u = EZ.back(clamp(lt / 0.4));
  for (const sx of [-1, 1]) {
    const x = 540 + sx * 250 * u, hi = lt > two;
    const b = personAt(x, FEET + 40 + (hi ? Math.abs(Math.sin(lt * 8)) * -30 : 0), 0.9, BIA(11, { eyes: 'happy', mouth: 'grin', arms: hi ? (sx < 0 ? ['down', 'high'] : ['high', 'down']) : ['wave', 'down'], lean: -sx * 0.08 }));
    const k = inK(lt, 0.2 + (sx + 1) * 0.1); if (k > 0) { ctx.save(); ctx.translate(x, b.top - 40); ctx.scale(k, k); cbShape(cbP.rr(-110, -44, 220, 88, 44), sx < 0 ? '#2b6cd8' : '#d8322c', { bb: [-44, 44], shade: 6 }); cbText(sx < 0 ? 'GEN Z' : 'ALPHA', 0, 18, 48, { color: '#fff' }); ctx.restore(); }
  }
  if (lt > two) { sparkRing(540, 760, 120, 6, 20); bigText('AS DUAS!', 540, 470, 96, inK(lt, two), { color: '#fff', rot: -0.05 }); }
});
scene('neither', { focus: [540, 950], z1: 1.08 }, (p, lt) => {
  setDark('#3a3a4a', '#4a4a5c');
  cbSpot(540, FEET, 0.7);
  const vanish = cue(p, 'nenhuma') - 0.15;
  for (const sx of [-1, 1]) { const x = 540 + sx * 250; if (lt < vanish) personAt(x, FEET + 40, 0.9, BIA(11, { eyes: 'open', mouth: 'flat', arms: ['down', 'down'] })); poof(x, FEET - 300, lt, vanish); }
  if (lt > vanish) { const b = personAt(540, FEET + 40, 0.9, BIA(11, { eyes: 'teary', mouth: 'wavy', brows: -0.8, arms: ['down', 'down'] }));
    for (const [x, t, c] of [[340, 'GEN Z', '#2b6cd8'], [740, 'ALPHA', '#d8322c']]) { const k = inK(lt, vanish + 0.15); ctx.save(); ctx.translate(x, 560); ctx.scale(k, k); cbShape(cbP.rr(-110, -44, 220, 88, 44), c, { bb: [-44, 44], shade: 6 }); cbText(t, 0, 18, 48, { color: '#fff' }); ctx.lineWidth = 14; ctx.strokeStyle = CB.red; ctx.beginPath(); ctx.moveTo(-120, -60); ctx.lineTo(120, 60); ctx.moveTo(120, -60); ctx.lineTo(-120, 60); ctx.stroke(); ctx.restore(); } }
});

// ---------------------------------------------------------------- 13: Sunday lunch
function lunchSet() {
  cbRoom('#ffe9c7', '#c99b72', FLOOR, { pattern: 'dots', floorPattern: 'boards' });
  cbWindow(380, 240, 320, 260, (x, y, w, h) => { cbClouds(x, y, w, h, 'lu'); });
  cbBunting(-20, 180, W + 40, 'party');
}
scene('skibidi', { focus: [540, 950], close: [540, 700], z1: 1.0, z2: 1.4 }, (p, lt) => {
  lunchSet();
  personAt(160, FEET - 20, 0.85, TIO({ eyes: 'closed', mouth: 'wavy', arms: ['cheek', 'cheek'] }));
  personAt(920, FEET - 20, 0.85, BIA(13, { eyes: 'open', mouth: 'flat', brows: -0.5, arms: ['down', 'down'] }));
  // the cousin, standing on a chair, singing into a spoon
  const jump = Math.abs(Math.sin(lt * 6)) * -40;
  cbShape(cbP.rr(430, FEET - 300, 220, 30, 8), '#a8754f', { bb: [FEET - 300, FEET - 270], shade: 4 });
  personAt(540, FEET - 300 + jump, 0.95, PRIMO({ eyes: 'closed', mouth: 'shout', arms: ['up', 'front'], lean: wig(lt, 8, 0.1), hold: (x, shY) => { cbShape(cbP.rr(30, shY + 20, 16, 110, 6), '#c9d0d6', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(38, shY + 10, 26, 34), '#dfe6ee', { bb: [shY - 24, shY + 44], shade: 4 }); } }));
  cbNotes(540, 560, lt, 7, CB.coral);
  cbTable(FEET - 130, 20, 1060, '#d79b5f', '#ff8a7a');
  cbPlate(260, FEET - 150, 1, 'rice'); cbPlate(540, FEET - 150, 1, 'chicken'); cbPlate(820, FEET - 150, 1, 'farofa');
});
scene('grandma', { focus: [540, 950], close: [360, 700], z1: 1.02, z2: 1.6 }, (p, lt) => {
  lunchSet();
  const turn = cue(p, 'olha') - 0.1, u = EZ.io(clamp((lt - turn) / 0.4));
  personAt(330, FEET - 20, 0.95, VO({ eyes: 'open', mouth: 'flat', brows: -1 * u, look: u, arms: ['down', 'down'] }));
  const b = personAt(780, FEET - 20 + 30 * u, 0.9 - 0.06 * u, BIA(13, { eyes: u > 0.5 ? 'wide' : 'open', mouth: u > 0.5 ? 'wavy' : 'flat', arms: u > 0.5 ? ['cheek', 'down'] : ['down', 'down'], lean: -0.1 * u }));
  if (u > 0.5) cbSweat(b.head, b.r, lt);
  if (u > 0.5) { ctx.save(); ctx.strokeStyle = 'rgba(255,80,80,0.8)'; ctx.lineWidth = 8; ctx.setLineDash([24, 18]); ctx.lineDashOffset = -lt * 200; ctx.beginPath(); ctx.moveTo(420, 640); ctx.lineTo(700, 700); ctx.stroke(); ctx.restore(); }
  cbTable(FEET - 130, 20, 1060, '#d79b5f', '#ff8a7a');
  cbPlate(330, FEET - 150, 1, 'rice'); cbPlate(780, FEET - 150, 1, 'chicken');
});

// ---------------------------------------------------------------- 14: fractions
scene('fraction', { focus: [540, 900], close: [540, 520], z1: 1.0, z2: 1.35 }, (p, lt) => {
  setSchool(['½ + ⅓ = ?'], { size: 140 });
  const ask = cue(p, 'quem') - 0.1;
  personAt(170, FEET + 40, 0.95, PROFM({ eyes: 'open', mouth: lt > ask ? 'grin' : 'smile', arms: ['down', lt > ask ? 'up' : 'point'], brows: 0.4 }));
  if (lt > ask) cbBubble('QUEM LEMBRA?', 400, 820, 260, 900, { size: 64, t: p.base + ask });
  for (let i = 0; i < 3; i++) { const b = personAt(440 + i * 220, FEET + 160, 0.8, i === 1 ? BIA(14, { eyes: 'open', mouth: 'flat', arms: ['down', 'down'] }) : KID(i + 2, { age: 'teen', eyes: 'open', mouth: 'flat' })); if (lt > ask) cbSweat(b.head, b.r, lt + i * 0.3); }
  setDesks(FEET + 50);
});
scene('silence', { focus: [540, 950], z1: 1.06 }, (p, lt) => {
  setSchool(['½ + ⅓ = ?'], { size: 140 });
  ctx.save(); ctx.fillStyle = 'rgba(90,100,120,0.35)'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore();
  for (let i = 0; i < 4; i++) personAt(160 + i * 250, FEET + 140, 0.78, i === 2 ? BIA(14, { eyes: 'open', mouth: 'flat', look: -1 }) : KID(i, { age: 'teen', eyes: 'open', mouth: 'flat', look: 1 }));
  setDesks(FEET + 30);
  // a tumbleweed rolling across
  const x = lerp(-150, 1250, lt / 1.0), y = FEET + 200 - Math.abs(Math.sin(lt * 9)) * 60;
  ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 9); ctx.strokeStyle = '#b08a55'; ctx.lineWidth = 6; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 70, 40 + i * 3, i * 0.7, 0, TAU); ctx.stroke(); } ctx.restore();
  bigText('...', 540, 820, 140, inK(lt, 0.1), { color: '#fff' });
});
scene('learnedMute', { focus: [540, 950], close: [560, 900], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setKitchen();
  personAt(330, FEET + 40, 0.95, BIA(10, { eyes: 'closed', mouth: 'o', arms: ['cheek', 'down'], lean: wig(lt, 2, 0.05) }));
  cbTable(FEET - 200, 40, 1040, '#e3b07a');
  cbLaptop(720, FEET - 200, 1.0, { screen: () => { ctx.fillStyle = '#e5dbff'; ctx.fillRect(-150, -95, 300, 190); cbHead(0, 10, 60, { ...PROFM(), eyes: 'open', mouth: 'grin', key: 'lap' }); cbText('½', -100, -30, 50, { color: CB.line }); } });
  cbText('Z', 470 + Math.sin(lt * 3) * 10, 620 - mod(lt * 80, 80), 80, { color: '#fff', stroke: 10 }); cbText('z', 540, 700 - mod(lt * 80 + 40, 80), 56, { color: '#fff', stroke: 8 });
  const m = cue(p, 'mudo') - 0.1; if (lt > m) { const k = inK(lt, m); ctx.save(); ctx.translate(720, 820); ctx.scale(k * 2.2, k * 2.2); cbMute(0, 0, 1); ctx.restore(); }
  // a flashback haze
  cbDefer(() => { ctx.save(); const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.7); g.addColorStop(0, 'rgba(255,230,180,0)'); g.addColorStop(1, 'rgba(255,230,180,0.65)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); });
});

// ---------------------------------------------------------------- 16: the camera roll
function photoGrid(x, y, w, cols, rows, lt, scroll = 0) {
  const cw = w / cols;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, px = x + c * cw, py = y + r * cw - scroll;
    ctx.fillStyle = ['#ffe3cf', '#e5dbff', '#cfe9ff', '#d8f5d0'][i % 4]; ctx.fillRect(px + 2, py + 2, cw - 4, cw - 4);
    if (cw > 40) { ctx.fillStyle = '#e3b07a'; ctx.fillRect(px + 2, py + cw * 0.7, cw - 4, cw * 0.3 - 2); ctx.fillStyle = '#cfd5dd'; ctx.fillRect(px + cw * 0.25, py + cw * 0.5, cw * 0.5, cw * 0.22); ctx.fillStyle = HERO_SKIN; ctx.beginPath(); ctx.arc(px + cw * 0.5, py + cw * 0.36, cw * 0.14, 0, TAU); ctx.fill(); ctx.fillStyle = HERO_HAIR; ctx.beginPath(); ctx.arc(px + cw * 0.36, py + cw * 0.22, cw * 0.07, 0, TAU); ctx.arc(px + cw * 0.64, py + cw * 0.22, cw * 0.07, 0, TAU); ctx.fill(); }
  }
}
scene('gallery', { focus: [540, 950], close: [540, 760], z1: 1.0, z2: 1.35 }, (p, lt) => {
  cbRoom('#d9d0f5', '#a98b73', FLOOR, { pattern: 'dots', floorPattern: 'boards' });
  cbShape(cbP.rr(60, FEET - 330, 960, 240, 60), '#5f7dd8', { bb: [FEET - 330, FEET - 90], shade: 10 });   // sofa
  personAt(300, FEET - 60, 0.85, MOM({ eyes: 'happy', mouth: 'smile', arms: ['down', 'down'], noShadow: true }));
  personAt(700, FEET - 60, 0.88, BIA(16, { eyes: 'open', mouth: 'smile', arms: ['front', 'front'], noShadow: true }));
  ctx.save(); ctx.translate(560, 820); ctx.rotate(-0.08); cbShape(cbP.rr(-190, -340, 380, 680, 44), '#2f3540', { bb: [-340, 340], shade: 8 });
  ctx.beginPath(); ctx.roundRect(-170, -310, 340, 620, 24); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-180, -320, 360, 640);
  photoGrid(-170, -250, 340, 4, 14, lt, mod(lt * 900, 400)); ctx.fillStyle = '#fff'; ctx.fillRect(-180, -320, 360, 80); cbText('2026', -150, -262, 44, { color: CB.line, align: 'left' }); ctx.restore();
});
scene('gallery2020', { focus: [540, 900], close: [540, 600], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setCard('#2f3540');
  const z = cue(p, 'centenas'), u = EZ.io(clamp((lt - z) / 1.0)), cols = Math.round(lerp(4, 16, u));
  ctx.save(); ctx.beginPath(); ctx.roundRect(90, 300, 900, 1180, 40); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(90, 300, 900, 1180);
  photoGrid(100, 440, 880, cols, Math.ceil(cols * 1.15), lt, 0);
  ctx.fillStyle = '#fff'; ctx.fillRect(90, 300, 900, 130); cbText('2020', 130, 400, 80, { color: CB.coral, align: 'left' }); ctx.restore();
  const k = inK(lt, z + 0.3); if (k > 0) { ctx.save(); ctx.translate(760, 1340); ctx.scale(k, k); ctx.rotate(-0.06); cbShape(cbP.rr(-200, -60, 400, 120, 60), CB.yellow, { bb: [-60, 60], shade: 6 }); cbText(Math.round(lerp(40, 873, clamp((lt - z) / 1.2))) + ' FOTOS', 0, 22, 56, { color: CB.line }); ctx.restore(); }
});
scene('kitchenPhotos', { focus: [540, 950], close: [540, 800], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setCard('#ffd8a8');
  const days = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SEG'];
  days.forEach((d, i) => { const t0 = i * 0.32, u = EZ.back(clamp((lt - t0) / 0.3)); if (u <= 0) return;
    const x = 300 + (i % 2) * 480 + (i % 3) * 20, y = 520 + Math.floor(i / 2) * 420, s = 0.95 * u;
    cbPolaroid(x, y - (1 - u) * 300, s, (i % 2 ? 0.08 : -0.07) + (1 - u) * 0.5, () => { setKitchenMini(); cbPerson(0, 150, 0.5, BIA(10, { eyes: ['open', 'closed', 'happy'][i % 3], mouth: ['smile', 'o', 'flat'][i % 3], arms: ['front', 'front'], key: 'kp' + i })); cbShape(cbP.rr(-150, 90, 300, 30, 6), '#e3b07a', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(55, 30, 90, 62, 6), '#cfd5dd', { flat: true, shade: 0, lw: 3 }); }, { label: d, bg: '#d6f0e8' }); });
});
function setKitchenMini() { ctx.fillStyle = '#d6f0e8'; ctx.fillRect(-150, -150, 300, 300); ctx.strokeStyle = '#b5d8cc'; ctx.lineWidth = 2; for (let y = -150; y < 150; y += 30) { ctx.beginPath(); ctx.moveTo(-150, y); ctx.lineTo(150, y); ctx.stroke(); } }
scene('lostYear', { focus: [540, 900], close: [540, 640], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setCard('#9fb4d6');
  for (let i = 0; i < 6; i++) { const t0 = 0.1 + i * 0.18, u = clamp((lt - t0) / 0.6); if (u >= 1) continue; ctx.save(); ctx.globalAlpha = 1 - u * 0.6; cbCal(540 + u * (i % 2 ? 600 : -600), 640 - u * 400 + u * u * 200, 1.0, ['MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO'][i], '2020', { rot: u * (i % 2 ? 3 : -3), head: '#5bc0ff' }); ctx.restore(); }
  cbCal(540, 640, 1.0, 'ANO LETIVO', '2020', { head: '#e0403a', cross: 1 });
  personAt(540, FEET + 160, 0.9, BIA(16, { eyes: 'closed', mouth: 'frown', arms: ['down', 'down'], lean: wig(lt, 2, 0.03) }));
});
scene('momGained', { focus: [540, 900], close: [700, 640], z1: 1.0, z2: 1.45 }, (p, lt) => {
  setKitchen();
  ctx.save(); ctx.filter = 'sepia(0.35)';
  personAt(780, FEET - 20, 0.9, MOM({ eyes: 'happy', mouth: 'smile', arms: ['front', 'down'] }));
  personAt(300, FEET + 40, 0.95, BIA(10, { eyes: 'open', mouth: 'smile', arms: ['front', 'front'] }));
  cbTable(FEET - 200, 40, 1040, '#e3b07a');
  cbLaptop(620, FEET - 200, 0.9, { screen: () => cbCallGrid(-150, -95, 300, 190, 3, 2, { me: 4 }) });
  ctx.restore();
  cbHearts(780, 560, lt, 7);
});
scene('hugMom', { focus: [540, 950], close: [540, 680], z1: 1.0, z2: 1.45 }, (p, lt) => {
  setRadial('#ffb3c7', '#ffc9d7', { cy: 760 });
  const u = EZ.back(clamp(lt / 0.4));
  personAt(lerp(200, 440, u), FEET + 40, 0.95, BIA(16, { eyes: 'happy', mouth: 'smile', arms: ['hug', 'hug'], lean: 0.1 * u }));
  personAt(lerp(880, 660, u), FEET + 40, 0.98, MOM({ eyes: 'happy', mouth: 'smile', arms: ['hug', 'hug'], lean: -0.1 * u }));
  cbHearts(540, 640, lt, 8);
  const y10 = cue(p, '2010') - 0.15; if (lt > y10) { const k = inK(lt, y10); ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); cbHeart(0, 0, 150, '#ff5577'); cbText('2010', 0, 10, 80, { color: '#fff', stroke: 10 }); ctx.restore(); sparkRing(540, 470, 240, 10, 22); }
});

// ---------------------------------------------------------------- the good news
scene('goodNews', { focus: [540, 950], close: [540, 760], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setRadial('#ffd23f', '#ffe27a', { cy: 700 });
  bigText('NOTÍCIA BOA!', 540, 470, 120, inK(lt, 0.05), { color: '#fff', rot: -0.05 + wig(lt, 6, 0.02) });
  const crowd = cue(p, 'não') - 0.1;
  for (let i = 0; i < 6; i++) { const t0 = crowd + i * 0.08, k = EZ.back(clamp((lt - t0) / 0.3)); if (k <= 0) continue; const x = [120, 300, 780, 960, 200, 880][i], y = FEET + (i < 4 ? 80 : 220); ctx.save(); ctx.translate(x, y + (1 - k) * 400); personAt(0, 0, 0.7, KID(i, { age: 'teen', eyes: 'happy', mouth: 'grin', arms: ['up', 'wave'] })); ctx.restore(); }
  personAt(540, FEET + 60, 0.95, BIA(16, { eyes: 'happy', mouth: 'grin', arms: ['up', 'up'], lean: wig(lt, 7, 0.05) }));
  cbConfetti('gn', 40);
});
scene('count', { focus: [540, 900], close: [540, 820], z1: 1.0, z2: 1.12 }, (p, lt) => {
  setCard('#dff1ff');
  const end = cue(p, 'Brasil'), u = clamp((lt - 0.2) / Math.max(0.5, end - 0.2)), n = Math.round(2861868 * (1 - (1 - u) ** 3));
  const k = inK(lt, 0.0);
  ctx.save(); ctx.translate(540, 470); ctx.scale(k, k);
  cbShape(cbP.rr(-420, -130, 840, 260, 36), CB.yellow, { bb: [-130, 130], shade: 8 });
  cbText(lt < 0.25 ? '?' : n.toLocaleString('pt-BR'), 0, 30, 120, { color: CB.line });
  cbText('NASCIDOS NO BRASIL EM 2010', 0, 100, 40, { color: CB.line, weight: 800 }); ctx.restore();
  // a crowd of faces filling up row by row
  const rows = 8, cols = 9, shown = Math.floor(u * rows * cols);
  for (let i = 0; i < Math.min(shown, rows * cols); i++) { const r = Math.floor(i / cols), c = i % cols, x = 80 + c * 115 + (r % 2) * 40, y = 720 + r * 92; ctx.save(); ctx.translate(x, y); const pk = clamp((u * rows * cols - i) / 3); ctx.scale(pk, pk); cbFace(0, 0, 40, i, { eyes: 'happy', mouth: 'smile' }); ctx.restore(); }
  cbFlagBR(820, 160, 0.55);
  cbDefer(() => cbText('Fonte: SINASC / DATASUS', 540, 1560, 28, { color: 'rgba(40,40,60,0.7)', weight: 700 }));
});
scene('allMute', { focus: [540, 900], close: [540, 800], z1: 1.0, z2: 1.25 }, (p, lt) => {
  setCard('#1f2733');
  const u = EZ.io(clamp(lt / 1.4)), cols = Math.round(lerp(3, 7, u));
  cbCallGrid(70, 330, 940, 940 * 1.2, cols, Math.round(cols * 1.2), { me: Math.floor(cols * 0.6) * cols + 1, mute: 'all' });
});

// ---------------------------------------------------------------- 2040
scene('sonDay', { focus: [540, 950], close: [540, 900], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setHouse({ wall: '#bde3ff', roof: '#7b5cff', door: '#ff7a59' });
  // a hover car crossing the sky: it's 2040
  const cx = mod(lt * 600, 1600) - 250; ctx.save(); ctx.translate(cx, 250 + Math.sin(lt * 4) * 14); cbShape(cbP.rr(-110, -40, 220, 70, 35), '#ff5f8f', { bb: [-40, 30], shade: 6 }); cbShape(cbP.rr(-60, -80, 120, 50, 24), '#cfe9ff', { flat: true, shade: 0, lw: 4 }); cbGlow(0, 50, 80, '#8fd3ff', 0.8); ctx.restore();
  personAt(330, FEET + 60, 0.95, BIA(30, { eyes: 'happy', mouth: 'smile', arms: ['down', 'wave'] }));
  personAt(720, FEET + 60 + Math.abs(Math.sin(lt * 8)) * -30, 0.95, FILHO({ eyes: 'happy', mouth: 'grin', arms: ['up', 'down'], hold: backpackStraps('small', '#7b5cff') }));
});
scene('makeSign', { focus: [540, 900], close: [540, 760], z1: 1.0, z2: 1.3 }, (p, lt) => {
  setKitchen();
  personAt(540, FEET + 40, 1.0, BIA(30, { eyes: 'open', mouth: 'smile', arms: ['front', 'front'] }));
  cbTable(FEET - 200, 40, 1040, '#e3b07a');
  cbSignBoard(540, FEET - 100, 1.1, '1º DIA', { chars: Math.floor(lt * 6) });
  const c = Math.min(6, Math.floor(lt * 6)); drawChalkHand(540 - 120 + c * 45, FEET - 100);
});
scene('sonAsk', { focus: [540, 950], close: [720, 760], z1: 1.0, z2: 1.45 }, (p, lt) => {
  setHouse({ wall: '#bde3ff', roof: '#7b5cff', door: '#ff7a59' });
  const ask = cue(p, 'Pera') - 0.15;
  personAt(330, FEET + 60, 0.95, BIA(30, { eyes: 'happy', mouth: 'smile', arms: ['down', 'down'] }));
  personAt(720, FEET + 60, 0.95, FILHO({ eyes: lt > ask ? 'wide' : 'happy', mouth: lt > ask ? 'o' : 'smile', arms: ['front', 'front'], hold: (x, shY) => { backpackStraps('small', '#7b5cff')(x, shY); cbSignBoard(0, shY + 120, 0.72, '1º DIA'); } }));
  if (lt > ask) cbBubble('PERA, VOCÊ TEVE AULA ONLINE?', 540, 470, 680, 700, { size: 50, t: p.base + ask });
  if (lt > ask) for (let i = 0; i < 3; i++) bigText('?', 860 + i * 50, 560 - i * 60 + Math.sin(lt * 6 + i) * 10, 80, inK(lt, ask + 0.2 + i * 0.1), { color: CB.yellow, rot: 0.2 });
});
scene('onlyYear', { focus: [540, 950], close: [330, 720], z1: 1.02, z2: 1.5 }, (p, lt) => {
  setHouse({ wall: '#bde3ff', roof: '#7b5cff', door: '#ff7a59' });
  const b = personAt(330, FEET + 60, 0.95, BIA(30, { eyes: 'happy', mouth: 'wavy', red: 0.4, arms: ['cheek', 'down'], lean: wig(lt, 5, 0.04) }));
  cbSweat(b.head, b.r, lt);
  personAt(720, FEET + 60, 0.95, FILHO({ eyes: 'open', mouth: 'flat', brows: -0.6, arms: ['hip', 'hip'] }));
  cbBubble('SÓ UM ANO E POUCO…', 420, 470, 340, 640, { size: 54, t: p.base });
});
scene('takePhoto', { focus: [540, 950], z1: 1.0 }, (p, lt) => {
  setHouse({ wall: '#bde3ff', roof: '#7b5cff', door: '#ff7a59' });
  const shot = cue(p, 'foto') - 0.1;
  personAt(300, FEET + 80, 0.95, BIA(30, { eyes: 'happy', mouth: 'grin', arms: ['up', 'up'] }));
  cbPhone(300, 560, 0.7, { screen: () => { ctx.fillStyle = '#bde3ff'; ctx.fillRect(-60, -120, 120, 240); cbHead(0, 10, 32, { ...FILHO(), eyes: 'happy', mouth: 'grin', key: 'ph2' }); } });
  personAt(740, FEET + 60, 0.95, FILHO({ eyes: lt > shot && lt < shot + 0.2 ? 'closed' : 'happy', mouth: 'grin', arms: ['front', 'front'], hold: (x, shY) => { backpackStraps('small', '#7b5cff')(x, shY); cbSignBoard(0, shY + 120, 0.72, '1º DIA'); } }));
  if (lt > shot) { cbGlow(300, 560, 300, '#ffffff', 1 - clamp((lt - shot) / 0.3)); flashOver(lt, shot, 0.22, 0.85); }
});
scene('ipadKid', { focus: [540, 900], close: [540, 640], z1: 1.0, z2: 1.35 }, (p, lt) => {
  setDark('#2a2140', '#3d2f5c');
  const say = cue(p, 'Tá') - 0.1;
  cbPolaroid(540, 840, 1.55, -0.05 + wig(lt, 2, 0.01), () => {
    ctx.save(); ctx.scale(0.32, 0.32); ctx.translate(-540, -1000); setHouse({ wall: '#bde3ff', roof: '#7b5cff', door: '#ff7a59' }); ctx.restore();
    cbPerson(0, 150, 0.5, FILHO({ eyes: lt > say ? 'happy' : 'open', mouth: 'smile', brows: lt > say ? 0.8 : 0, arms: ['front', 'front'], hold: (x, shY) => { backpackStraps('small', '#7b5cff')(x, shY); cbSignBoard(0, shY + 120, 0.72, '1º DIA'); } }));
  }, { label: '2040' });
  if (lt > say) cbBubble('TÁ BOM, CRIANÇA DO IPAD.', 540, 420, 560, 600, { size: 54, t: p.base + say });
  if (lt > say + 0.6) { const k = inK(lt, say + 0.6); ctx.save(); ctx.translate(860, 1180); ctx.scale(k, k); ctx.rotate(0.3); cbIpad(0, 0, 0.6, { face: 'wink' }); ctx.restore(); }
});

// ---------------------------------------------------------------- call to action
scene('cta', { focus: [540, 950], close: [540, 860], z1: 1.0, z2: 1.12 }, (p, lt) => {
  setRadial('#7b5cff', '#9b82ff', { cy: 760 });
  personAt(540, FEET + 80, 1.0, BIA(16, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'point'], lean: wig(lt, 5, 0.05) }));
  const k = inK(lt, 0.05);
  if (k > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-0.04); cbShape(cbP.rr(-400, -150, 800, 300, 40), '#ffffff', { bb: [-150, 150], shade: 8 }); cbText('NASCEU EM 2010?', 0, -30, 76, { color: CB.purple }); cbText('MARCA ALGUÉM 👇', 0, 80, 64, { color: CB.coral }); ctx.restore(); }
  cbConfetti('cta', 40);
});
scene('follow', { focus: [540, 900], z1: 1.0 }, (p, lt) => {
  setRadial('#ff7a59', '#ff9a7a', { cy: 900 });
  const k = EZ.o3(clamp(lt / 0.6));
  for (let i = 0; i < 9; i++) { const a = (i - 4) / 9 * 2.4 * k + lt * 0.15; ctx.save(); ctx.translate(540, 1500); ctx.rotate(a); ctx.translate(0, -820); const y = 2006 + i; cbShape(cbP.rr(-110, -56, 220, 112, 56), y === 2010 ? CB.yellow : '#ffffff', { bb: [-56, 56], shade: 6 }); cbText(String(y), 0, 24, 64, { color: y === 2010 ? CB.line : CB.purple }); ctx.restore(); }
  const b = 1 + 0.08 * Math.sin(lt * 9);
  ctx.save(); ctx.translate(540, 1060); ctx.scale(b, b); cbShape(cbP.rr(-260, -75, 520, 150, 75), CB.purple, { bb: [-75, 75], shade: 8 }); cbText('+ SEGUIR', 0, 28, 80, { color: '#fff' }); ctx.restore();
  bigText('QUAL É O SEU ANO?', 540, 1260, 70, inK(lt, 0.3), { color: '#fff' });
});
