// =====================================================================
//  «Qual é o país mais gay…» — HOOK v2 (the user: the first version was «muito simples»): a TV-show stage with moving
//  spotlights, haze, an LED wall and a crowd; six contestants (one per country); the Argentine gets the big red NO;
//  a stadium podium with flashes; a dark vault with a CONFIDENTIAL file; a press conference full of microphones and flashes.
//  These scenes replace the ones of the same name in src/pmg-scenes.js (registered later).
// =====================================================================
// additive light cone from (x, y) pointing at angle a (0 = down)
function pmBeam(x, y, a, len, w, col, al = 0.5) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(0, 0, 0, len); g.addColorStop(0, col.replace('A', (al).toFixed(2))); g.addColorStop(1, col.replace('A', '0'));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.lineTo(w, len); ctx.lineTo(-w, len); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function pmHaze(lt, y0, y1, a = 0.25) { ctx.save(); for (let i = 0; i < 6; i++) { const x = mod(i * 330 + lt * 30 * (i % 2 ? 1 : -1), 1900) - 400; ctx.globalAlpha = a; const g = ctx.createRadialGradient(x, lerp(y0, y1, (i % 3) / 2), 20, x, lerp(y0, y1, (i % 3) / 2), 420); g.addColorStop(0, 'rgba(220,210,255,0.5)'); g.addColorStop(1, 'rgba(220,210,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - 420, y0 - 420, 840, y1 - y0 + 840); } ctx.restore(); }
// camera flashes (screen space)
function pmFlashes(lt, n = 5, seed = 'fl', y0 = 300, y1 = 1400) { fx(() => { const R = RNG(seed + Math.floor(lt * 7)); for (let i = 0; i < n; i++) { if (R.r(0, 1) < 0.55) continue; const x = R.r(60, 1020), y = R.r(y0, y1), r = R.r(40, 110);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 2, x, y, r * 2.2); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.25, 'rgba(255,255,240,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 2.2, y - r * 2.2, r * 4.4, r * 4.4);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke(); } ctx.restore(); } }); }
// a row of audience heads in the foreground (dark, some phones lit)
function pmAudience(lt, y, n = 9, s = 1.0, seed = 'au') { const R = RNG(seed); for (let i = 0; i < n; i++) { const x = -120 + i * (1320 / (n - 1)) + R.r(-30, 30), bob = Math.sin(lt * 6 + i * 1.3) * 10, hy = y + R.r(-20, 30) + bob;
  cbShape(cbP.ell(x, hy + 190 * s, 150 * s, 120 * s), '#0d0b1c', { flat: true, shade: 0, lw: 0 }); cbShape(cbP.ell(x, hy, 72 * s, 80 * s), '#141128', { flat: true, shade: 0, lw: 0 });
  ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#7a6aff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, hy, 72 * s, Math.PI * 1.15, Math.PI * 1.65); ctx.stroke(); ctx.restore();
  if (i % 3 === 1) { const ax = x + 60 * s, ay = hy - 80 * s - Math.abs(Math.sin(lt * 4 + i)) * 20; cbLine([[x + 40 * s, hy + 80 * s], [ax, ay + 40 * s]], { w: 26 * s, c: '#141128' }); cbShape(cbP.rr(ax - 26 * s, ay - 46 * s, 52 * s, 92 * s, 8 * s), '#1b1b20', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(ax - 20 * s, ay - 38 * s, 40 * s, 76 * s, 5 * s), '#bfe0ff', { flat: true, shade: 0, lw: 0 }); cbGlow(ax, ay, 70 * s, '#bfe0ff', 0.35); } } }
// THE SHOW STAGE: violet night, a truss with lamps, an LED wall, a glossy floor; o.screen draws on the LED wall
function setShowStage(lt, o = {}) {
  const g = ctx.createLinearGradient(0, -400, 0, G); g.addColorStop(0, '#0b0620'); g.addColorStop(0.6, '#24104a'); g.addColorStop(1, '#3a1a5a'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, G + 900);
  // LED wall
  const sx = 40, sy = 260, sw = 1000, shh = 640; cbShape(cbP.rr(sx - 20, sy - 20, sw + 40, shh + 40, 16), '#1b1830', { flat: true, shade: 0, lw: 6 });
  ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, shh); ctx.clip();
  const cols = ['#e40303', '#ff8c00', '#ffed00', '#008026', '#004dff', '#750787']; for (let i = 0; i < 6; i++) { ctx.fillStyle = cols[i]; ctx.globalAlpha = 0.75; ctx.fillRect(sx + mod(i * sw / 6 + lt * 140, sw * 1.0) - sw / 6, sy, sw / 6 + 2, shh); ctx.fillRect(sx + mod(i * sw / 6 + lt * 140, sw * 1.0) + sw * 5 / 6, sy, sw / 6 + 2, shh); }
  ctx.globalAlpha = 0.35; ctx.fillStyle = '#000'; for (let y = sy; y < sy + shh; y += 10) ctx.fillRect(sx, y, sw, 3); for (let x = sx; x < sx + sw; x += 10) ctx.fillRect(x, sy, 3, shh);
  ctx.globalAlpha = 1; if (o.screen) o.screen(sx + sw / 2, sy + shh / 2); ctx.restore();
  // truss + lamps
  cbShape(cbP.rr(-200, 150, W + 400, 50, 6), '#5a5a6a', { flat: true, shade: 0, lw: 5 }); for (let x = -180; x < W + 200; x += 60) cbLine([[x, 150], [x + 30, 200]], { w: 5, c: '#3a3a4a' });
  const LAMPS = [120, 330, 540, 750, 960];
  LAMPS.forEach((x, i) => { cbShape(cbP.rr(x - 30, 196, 60, 60, 10), '#2a2a34', { flat: true, shade: 0, lw: 4 }); });
  // the stage floor: glossy with reflections
  const fg = ctx.createLinearGradient(0, G - 60, 0, G + 600); fg.addColorStop(0, '#2a1640'); fg.addColorStop(1, '#120a20'); ctx.fillStyle = fg; ctx.fillRect(-800, G - 60, W + 1600, 1200);
  cbShape(cbP.rr(-800, G - 66, W + 1600, 16, 0), '#ff3bd0', { flat: true, shade: 0, lw: 0 }); cbGlow(540, G - 58, 600, '#ff3bd0', 0.25);
  // moving beams
  LAMPS.forEach((x, i) => pmBeam(x, 256, Math.sin(lt * (1.1 + i * 0.17) + i * 1.9) * 0.5, 1500, 260, ['rgba(255,80,200,A)', 'rgba(120,160,255,A)', 'rgba(255,230,140,A)', 'rgba(120,160,255,A)', 'rgba(255,80,200,A)'][i], 0.32));
  pmHaze(lt, 300, G, 0.22);
}
// the vault room: dark, cold green-blue, a huge round vault door with light leaking out, a desk with a lamp
function setVault(lt, o = {}) {
  const g = ctx.createLinearGradient(0, -400, 0, G); g.addColorStop(0, '#05080c'); g.addColorStop(1, '#14222a'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, G + 900);
  for (let x = -400; x < W + 400; x += 120) cbShape(cbP.rr(x, -200, 110, G - 50 + 200, 0), '#16262e', { flat: true, shade: 0, lw: 2 });
  // the vault door
  const vx = 700, vy = 760, r = 420, op = o.open || 0;
  cbShape(cbP.ell(vx, vy, r + 40, r + 40), '#2a3a44', { flat: true, shade: 0, lw: 8 });
  if (op > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(vx, vy, 10, vx, vy, r * 1.6); lg.addColorStop(0, 'rgba(255,220,120,0.9)'); lg.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = lg; ctx.fillRect(vx - r * 2, vy - r * 2, r * 4, r * 4); ctx.restore(); }
  ctx.save(); ctx.translate(vx - r * 0.0 - op * 120, vy); ctx.scale(1 - op * 0.55, 1);
  cbShape(cbP.ell(0, 0, r, r), '#6a7a84', { bb: [-r, r], shade: 14, lw: 9 }); cbShape(cbP.ell(0, 0, r * 0.78, r * 0.78), '#7e8e98', { flat: true, shade: 0, lw: 6 });
  for (let k = 0; k < 16; k++) { const a = k * TAU / 16; cbShape(cbP.ell(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9, 16, 16), '#4a5a64', { flat: true, shade: 0, lw: 3 }); }
  ctx.rotate(lt * 0.4 + op * 3); for (let k = 0; k < 3; k++) { ctx.rotate(TAU / 3); cbShape(cbP.rr(-14, -r * 0.62, 28, r * 0.62, 10), '#c8d2dc', { flat: true, shade: 0, lw: 5 }); }
  cbShape(cbP.ell(0, 0, 70, 70), '#c8d2dc', { flat: true, shade: 0, lw: 6 }); ctx.restore();
  // light leaking from the rim (a closed door that hides something)
  if (op === 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,210,110,' + (0.45 + 0.2 * Math.sin(lt * 5)) + ')'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(vx, vy, r + 6, 0, TAU); ctx.stroke(); ctx.restore(); cbGlow(vx, vy, r + 120, '#ffd27a', 0.18); }
  pmGround('#1a262c'); for (let x = -400; x < W + 400; x += 140) cbLine([[x, G - 40], [x - 300, G + 900]], { w: 3, c: 'rgba(255,255,255,0.06)' });
}
// the press room: blue backdrop with stars, a lectern full of microphones
function setPressRoom(lt) {
  const g = ctx.createLinearGradient(0, -400, 0, G); g.addColorStop(0, '#0e2a5a'); g.addColorStop(1, '#1d4a8a'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, G + 900);
  for (let y = -100; y < G; y += 170) for (let x = -300; x < W + 300; x += 170) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff'; ctx.beginPath(); starPath(x + (Math.floor(y / 170) % 2) * 85, y, 26); ctx.fill(); ctx.restore(); }
  for (const xx of [130, 950]) { cbLine([[xx, G - 40], [xx, 280]], { w: 12, c: '#c8a040' }); ctx.save(); ctx.translate(xx + 6, 300); ctx.beginPath(); for (let k = 0; k <= 10; k++) ctx.lineTo(k * 18, Math.sin(lt * 3 + k * 0.6) * 10 + k * 3); for (let k = 10; k >= 0; k--) ctx.lineTo(k * 18, 260 + Math.sin(lt * 3 + k * 0.6) * 10 + k * 3); ctx.closePath(); ctx.fillStyle = '#2f6bff'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore(); }
  pmGround('#2a2f45');
  cbGlow(540, 600, 700, '#ffffff', 0.12);
}
function pmLectern(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(() => { ctx.moveTo(-200, -420); ctx.lineTo(200, -420); ctx.lineTo(160, 0); ctx.lineTo(-160, 0); ctx.closePath(); }, '#6a4a2e', { bb: [-420, 0], shade: 12, lw: 7 });
  cbShape(cbP.rr(-230, -450, 460, 50, 10), '#8a6a44', { bb: [-450, -400], shade: 6, lw: 6 });
  cbShape(cbP.ell(0, -240, 70, 70), '#f2e2b0', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.fillStyle = '#6a4a2e'; ctx.beginPath(); starPath(0, -240, 40); ctx.fill(); ctx.restore();
  const cols = ['#e0403a', '#2f6bff', '#ffd23f', '#3ad07a', '#ffffff', '#ff8c00', '#a02bd8'];
  for (let k = 0; k < 7; k++) { const a = -0.7 + k * 0.23, bx = -120 + k * 40, by = -450; const ex = bx + Math.sin(a) * 160, ey = by - Math.cos(a) * 160 + Math.sin(lt * 8 + k) * 3;
    cbLine([[bx, by], [ex, ey]], { w: 10, c: '#2a2a30' }); cbShape(cbP.ell(ex, ey, 22, 30), '#2a2a30', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(ex - 24, ey + 18, 48, 22, 4), cols[k], { flat: true, shade: 0, lw: 3 }); }
  ctx.restore(); }
// sweat drops
function pmSweat(g, lt) { if (!g) return; const [x, y] = g.head, r = g.r; for (let k = 0; k < 3; k++) { const q = mod(lt * 1.4 + k / 3, 1); ctx.save(); ctx.globalAlpha = 1 - q; cbShape(() => { const dx = x + (k - 1) * r * 0.9, dy = y - r * 0.4 + q * r * 1.2; ctx.moveTo(dx, dy - 22); ctx.quadraticCurveTo(dx + 14, dy, dx, dy + 12); ctx.quadraticCurveTo(dx - 14, dy, dx, dy - 22); }, '#9ad8ff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }
function pmHandFlag(code) { return (hx, hy) => { cbLine([[hx, hy + 30], [hx, hy - 170]], { w: 9, c: '#8a5a32' }); ctx.save(); ctx.translate(hx + 4, hy - 170); ctx.beginPath(); ctx.rect(0, 0, 120, 80); ctx.clip(); drawFlag(code, [0, 0, 120, 80]); ctx.restore(); ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = CB.line; ctx.strokeRect(hx + 4, hy - 170, 120, 80); ctx.restore(); }; }

// ---- the six contestants (one per country)
const CT_MEX = { ...MEXI(1), cloth: { type: 'tunic', color: '#006847', belt: false, trim: '#ce1126' }, key: 'ctmex', focus: null };
const CT_COL = { ...PEOPLE(2), cloth: { type: 'tunic', color: '#fcd116', belt: false, trim: '#003893' }, pants: '#003893', key: 'ctcol', focus: null };
const CT_CHL = { ...PEOPLE(4), male: true, fem: false, hair: { style: 'short', color: '#2a1a12' }, cloth: { type: 'tunic', color: '#d52b1e', belt: false, trim: '#ffffff' }, pants: '#0039a6', key: 'ctchl', focus: null };
const CT_BRA = { ...BR(1), cloth: { type: 'top', color: '#ffdf00', trim: '#009c3b' }, pants: '#009c3b', key: 'ctbra', focus: null };
const CONTESTANTS = [[PERUANO, 'PER', true], [CT_MEX, 'MEX'], [CT_CHL, 'CHL'], [CT_COL, 'COL'], [TANO, 'ARG'], [CT_BRA, 'BRA']];
function pmLineup(lt, ls, o = {}) {
  CONTESTANTS.forEach(([P, code, chullo], i) => {
    const x = 90 + i * 180, y = G + 20 + (i % 2) * 30, hop = -Math.abs(Math.sin(lt * 5 + i * 1.1)) * (o.hop ?? 18);
    const g = hum(x, y + hop, 0.62, P3(P, { arms: [i % 2 ? 'wave' : 'cheer', 'hold'], hold: pmHandFlag(code), mouth: 'smile', eyes: 'happy', look: (i - 2.5) * -0.12, focus: i === 4 ? 'tano' : null }));
    if (chullo) pmChullo(g);
    if (o.q) { const k = inK(ls, 0.05 + i * 0.1, 0.3); if (k > 0) cbText('?', x, y - 560 + Math.sin(lt * 4 + i) * 10, 90 * k, { color: '#ffd23f', stroke: 12 }); }
  });
}

// ---------------------------------------------------------------- 1. HOOK v2
scene('pmHook', { z1: 0.78, z2: 1.0, ty: 1000, wide: true }, (p, lt) => {
  const ls = PT(p);
  setShowStage(lt, { screen: (cx, cy) => { cbText('?', cx, cy + 110, 360 + 20 * Math.sin(lt * 4), { color: '#ffffff', stroke: 24 }); } });
  pmLineup(lt, ls, { q: p.panel === 1, hop: p.panel ? 10 : 22 });
  pmAudience(lt, G + 330, 9, 1.0);
  if (p.panel === 0) { epBig('O PAÍS MAIS GAY', 540, 470, 100, inK(ls, 0.1, 0.35), '#ff3bd0'); cbConfetti('hk', 60, -100); }
  else { bmL('DA AMÉRICA LATINA?', inK(ls, 0.05, 0.3), { y: 470, size: 66, bg: '#ffd23f' }); }
  pmFlashes(lt, 4, 'hk', 1500, 1750);
});
// ---------------------------------------------------------------- 2. «E não… não é a Argentina.» — the spotlight on him, then the big red NO
scene('mArgNo', { z1: 0.85, z2: 1.2, ty: 930, closeKey: 'tano' }, (p, lt) => {
  const ls = PT(p), tA = bmT(p, 'Argentina'), no = ls > tA;
  setShowStage(lt, { screen: (cx, cy) => { if (no) { ctx.fillStyle = 'rgba(200,0,20,' + (0.7 + 0.2 * Math.sin(lt * 20)) + ')'; ctx.fillRect(cx - 600, cy - 400, 1200, 800); cbText('✕', cx, cy + 150, 420, { color: '#ffffff', stroke: 20 }); } else { ctx.save(); ctx.globalAlpha = 0.9; drawFlag('ARG', [cx - 500, cy - 320, cx + 500, cy + 320]); ctx.restore(); } } });
  pmBeam(540, 200, 0, 1400, 330, no ? 'rgba(255,40,60,A)' : 'rgba(255,240,190,A)', 0.55);
  const step = EZ.o3(clamp(ls / 0.5));
  hum(540, G + 60 + 30 * step, 1.0, P3(TANO, { arms: no ? [armHead, armHead] : ['cheer', 'wave'], mouth: no ? 'o' : 'shout', eyes: no ? 'wide' : 'happy', lean: no ? -0.1 : 0.05, jump: no ? hopM(ls, tA, 70, 0.3) : -Math.abs(Math.sin(lt * 6)) * 24 }));
  pmAudience(lt, G + 360, 9, 1.0, 'au2');
  if (no) { fx(() => cbStamp('NÃO', 540, 1180, 200, inK(ls, tA, 0.22))); fx(() => { const q = clamp((ls - tA) / 0.25); if (q < 1) { ctx.save(); ctx.fillStyle = `rgba(255,0,30,${0.45 * (1 - q)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }); }
  else pmFlashes(lt, 5, 'ar');
});
// ---------------------------------------------------------------- 3. «Ela chegou perto.» — a stadium podium at night, the trophy rises out of reach
scene('pmPodioPerto', { z1: 0.62, ty: 990, wide: true }, (p, lt) => {
  const ls = PT(p); setStadium(lt);
  ctx.save(); ctx.fillStyle = 'rgba(10,10,40,0.35)'; ctx.fillRect(-800, -800, W + 1600, G + 900); ctx.restore();
  for (let i = 0; i < 4; i++) pmBeam(-100 + i * 420, -200, (i < 2 ? -1 : 1) * (0.25 + 0.1 * Math.sin(lt * 2 + i)), 1800, 300, 'rgba(255,250,220,A)', 0.28);
  const pod = pmPodium(540, G + 40, 1.0), [x2, y2] = pod.top(0), [x1, y1] = pod.top(1);
  const reach = clamp((ls - 0.25) / 0.4), rise = EZ.io(clamp((ls - 0.45) / 0.6));
  // the gold trophy rising on the top step, out of his reach
  ctx.save(); ctx.translate(x1, y1 - 40 - 260 * rise); ctx.rotate(Math.sin(lt * 3) * 0.05); cbGlow(0, -120, 200, '#ffd23f', 0.6);
  cbShape(() => { ctx.moveTo(-110, -260); ctx.lineTo(110, -260); ctx.quadraticCurveTo(100, -80, 0, -60); ctx.quadraticCurveTo(-100, -80, -110, -260); }, '#ffc21a', { bb: [-260, -60], shade: 10, lw: 7 });
  for (const sd of [-1, 1]) { ctx.lineWidth = 16; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(sd * 120, -200, 46, sd < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, sd < 0 ? Math.PI * 1.5 : Math.PI * 0.5); ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#ffc21a'; ctx.stroke(); }
  cbShape(cbP.rr(-24, -62, 48, 60, 4), '#ffc21a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-80, -8, 160, 30, 6), '#8a5a2a', { flat: true, shade: 0, lw: 6 }); ctx.restore();
  hum(x2 + 40 * reach, y2, 0.82, P3(TANO, { arms: [[2.6, -0.2], [2.3 * reach + 0.3, -0.1]], lean: 0.22 * reach, mouth: rise > 0.4 ? 'o' : 'smile', eyes: rise > 0.4 ? 'wide' : 'happy', jump: hopM(ls, 0.3, 60, 0.35) }));
  pmAudience(lt, G + 360, 9, 1.0, 'au3'); pmFlashes(lt, 7, 'pd');
  bmL('CHEGOU PERTO…', inK(ls, 0.1, 0.3), { y: 470, bg: '#74acdf', fg: '#ffffff', size: 66 });
});
// ---------------------------------------------------------------- 4. «Mas o primeiro lugar esconde um número | que nem o próprio governo conseguiu explicar.»
function pmFile(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || -0.08);
  cbShape(cbP.rr(-170, -120, 340, 240, 12), '#d8b878', { bb: [-120, 120], shade: 8, lw: 6 }); cbShape(cbP.rr(-170, -150, 140, 40, [12, 12, 0, 0]), '#d8b878', { flat: true, shade: 0, lw: 6 });
  ctx.save(); ctx.rotate(-0.18); ctx.strokeStyle = '#c8202a'; ctx.lineWidth = 8; ctx.strokeRect(-150, -40, 300, 70); ctx.font = '900 44px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#c8202a'; ctx.fillText('CONFIDENCIAL', 0, 12); ctx.restore();
  cbText('?', 110, 90, 90, { color: CB.line, stroke: 0 }); ctx.restore(); }
scene('pmSegredo', { z1: 0.85, z2: 1.25, ty: 940, closeKey: 'gov' }, (p, lt) => {
  const ls = PT(p);
  if (p.panel === 0) {   // the vault: he hides the confidential file behind his back, looking around
    setVault(lt);
    const look = Math.sin(lt * 3.2) * 0.8;
    const g = hum(360, G + 40, 1.0, P3(GOV, { arms: ['hold', [0.4, 0.3]], hold: (hx, hy) => pmFile(hx + 30, hy - 40, 0.55, lt, { rot: 0.3 }), mouth: 'flat', eyes: 'narrow', look, lean: 0.04 }));
    pmSweat(g, lt);
    // a flashlight beam crossing the room
    pmBeam(-120, 200, -0.9 + Math.sin(lt * 1.6) * 0.35, 1500, 200, 'rgba(255,250,200,A)', 0.35);
    bmL('O 1.º LUGAR ESCONDE UM NÚMERO', inK(ls, 0.1, 0.3), { y: 470, size: 54, bg: '#ffd23f' });
  } else {   // the press conference: microphones, flashes, he sweats and shrugs
    setPressRoom(lt);
    const close = p.setup % 2 === 0, shrug = Math.abs(Math.sin(lt * 3));
    const g = hum(540, G - 40, 1.0, P3(GOV, { arms: close ? [[1.0 + shrug * 0.3, -2.0], [1.0 + shrug * 0.3, -2.0]] : [[0.9, -1.4], 'hip'], mouth: close ? 'wavy' : 'flat', eyes: close ? 'wide' : 'open', look: Math.sin(lt * 2) * 0.4, tilt: close ? 0.12 : 0 }));
    pmSweat(g, lt);
    pmLectern(540, G + 140, 1.0, lt);
    // journalists' arms with microphones reaching in from the sides
    for (const [sx, a, c] of [[-60, 0.6, '#e0403a'], [1140, -0.6, '#2f6bff'], [-40, 0.3, '#3ad07a'], [1120, -0.35, '#ffd23f']]) { const reach = Math.sin(lt * 2 + sx) * 30; ctx.save(); ctx.translate(sx, G - 200 + (a > 0 ? a : -a) * 300); ctx.rotate(-a); cbLine([[0, 0], [0, -320 - reach]], { w: 54, c: '#3a3f55' }); cbShape(cbP.ell(0, -340 - reach, 46, 56), '#2a2a30', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-40, -300 - reach, 80, 34, 6), c, { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
    pmFlashes(lt, 8, 'pr', 300, 1300);
    bmL(close ? 'NEM O GOVERNO EXPLICA' : 'NEM O GOVERNO…', inK(ls, 0.1, 0.3), { y: 470, bg: '#ff3b6b', fg: '#ffffff', size: 62 });
  }
});
// ---------------------------------------------------------------- energy: the hit words of every action (punch + shake + jump), the scenes with no entrance
Object.assign(LANA_HITS, {
  pmHook: [['gay', 2], ['Latina', 3]], mArgNo: [['Argentina', 3]], pmPodioPerto: [['perto', 2]], pmSegredo: [['número', 2], ['governo', 2], ['explicar', 3]],
  mPeru: [['Peru', 3], ['4', 2]], pmPeru: [['contou', 2]], mMex: [['México', 3]], pmCasa: [['casa', 2, 1], ['5', 3]], pmMuito: [['muito', 3]], mMexPct: [['5', 3]],
  mDobro: [['dobro', 3]], mChile: [['Chile', 3], ['10%', 2]], pmCasamento: [['2022', 2], ['casar', 3]], pmEmpanada: [['empanada', 2], ['tudo', 2]], pmCorrida: [['pouco', 3]],
  mColombia: [['Colômbia', 3], ['11%', 2], ['dobro', 2]], mColArg: [['Argentina', 3]], mArg: [['2010', 3], ['primeiro', 2]], pmCongresso: [['casamento', 2]], mArgInteiro: [['inteiro', 3]],
  pmDocumento: [['dois', 2], ['mundo', 3]], pmPodioPorque: [['segundo', 3]], pmBoludo: [['boludo', 3]], pmComenta: [['escreveu', 2], ['vai', 3]],
  mBrasilDark: [['maior', 2], ['15%', 3]], pmParada: [['Guinness', 3], ['mundo', 2]], mBrasil: [['Brasil', 3]], pmLembra: [['começo', 3]], pmIBGE: [['2,9', 3], ['admitiram', 2]],
  pmVinte: [['20', 3]], pmCade: [['resto', 3]], pmArmario: [['armário', 3]], pmFinal: [['20', 2], ['Comenta', 3]],
});
Object.assign(LANA_NO_ENTRY, { pmHook: 1, pmComenta: 1, pmCorrida: 1, pmVinte: 1 });
