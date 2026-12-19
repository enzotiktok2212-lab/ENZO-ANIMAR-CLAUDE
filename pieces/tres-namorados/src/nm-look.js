// =====================================================================
//  «Como ter três namorados sem ninguém descobrir» — CAST and VIEWS.
//  The same chibi ink style as the other PT-BR pieces, with more angles and detail:
//   • front  : hum() (physics, poses)          • profile : bmSide()
//   • back   : nmBack()  (hair from behind, shirt seams, arms and legs)
//   • bust   : nmBust()  (close-up head + shoulders with the detailed cbHead, clothes with folds)
//   • hands  : nmHand()  (top-down hand with nails, knuckles, a ring)
//  plus lighting helpers (warm glows, light cones, bokeh, vignette) used by the sets.
// =====================================================================
const N_BIA = { skin: '#d8a07a', fem: true, curvy: 1.15, hair: { style: 'long', side: true, color: '#3a2216' }, cloth: { type: 'top', color: '#d8344f', trim: '#a82038' }, pants: '#2b2f45', boots: '#f4f0ea', lip: '#a8404a', key: 'bia', focus: 'bia' };
const N_BIA_DRESS = { ...N_BIA, cloth: { type: 'top', color: '#b0122e', trim: '#7a0a1e' }, pants: '#b0122e', boots: '#1e1418', key: 'biad' };
const N_RAFA = { skin: '#c88d64', male: true, hair: { style: 'short', color: '#1e140e' }, cloth: { type: 'tunic', color: '#2a9d8f', belt: false, trim: '#1d7a6f', short: true }, pants: '#232833', boots: '#f4f4f2', key: 'rafa', focus: 'rafa' };
const N_DIEGO = { skin: '#eac09c', male: true, hair: { style: 'short', color: '#5a3a22' }, glasses: false, cloth: { type: 'tunic', color: '#3f6fc4', belt: false }, outfit: 'suit', shirt: '#f2f4f8', tie: '#24365e', pants: '#2a2f3e', boots: '#2a1e18', key: 'diego', focus: 'diego' };
const N_LEO = { skin: '#9a6440', male: true, hair: { style: 'short', color: '#140c08' }, beard: '#1e140e', cloth: { type: 'tunic', color: '#7d55c7', belt: false, trim: '#5b3aa0' }, pants: '#3a3f4f', boots: '#ececec', key: 'leo', focus: 'leo' };
const N_MAE = { skin: '#d8a07a', fem: true, hair: { style: 'bun', color: '#8a8580' }, glasses: true, cloth: { type: 'top', color: '#5aa06a', trim: '#3a7a4a' }, pants: '#4a4258', boots: '#6a4a3a', key: 'mae', focus: 'mae' };
const N_AMIGA = { skin: '#f0c8a8', fem: true, hair: { style: 'long', color: '#d8a040' }, cloth: { type: 'top', color: '#ff8a3a', trim: '#e06a1a' }, pants: '#3a4a7a', boots: '#ffffff', lip: '#c0505a', key: 'amiga', focus: 'amiga' };
const NM_C = { rafa: '#2a9d8f', diego: '#3f6fc4', leo: '#8a5ad8', bia: '#d8344f', mae: '#e0405a' };
const NM = (base, o) => P2(base, o);

// ---------------------------------------------------------------- lighting
function nmGlow(x, y, r, col, a = 0.5) {   // additive warm light
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
function nmCone(x, y, w, h, col = 'rgba(255,214,150,1)', a = 0.22) {   // a light cone from a lamp at (x,y) down to y+h
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 40, y); ctx.lineTo(x + 40, y); ctx.lineTo(x + w / 2, y + h); ctx.lineTo(x - w / 2, y + h); ctx.closePath(); ctx.fill(); ctx.restore();
}
function nmBokeh(lt, seed, n, y0, y1, cols, rmax = 60, a = 0.35) {   // soft out-of-focus lights, drifting slowly
  const R = RNG('bk' + seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = R.r(-200, 1280) + Math.sin(lt * 0.3 + i) * 12, y = R.r(y0, y1), r = R.r(rmax * 0.35, rmax), c = cols[i % cols.length];
    const g = ctx.createRadialGradient(x, y, r * 0.55, x, y, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = a * (0.6 + 0.4 * Math.sin(lt * 1.1 + i * 1.7) ** 2); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function nmVignette(a = 0.5, col = '0,0,0') { fx(() => { const g = ctx.createRadialGradient(540, 900, 380, 540, 960, 1250); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }); }
function nmGrad(stops, y0 = -400, y1 = 2300) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(-900, -900, W + 1800, H + 1800); }
// draw fn() on an offscreen layer (same transform), then blur the layer ONCE onto the frame (a per-shape filter is
// very slow); in the physics dry-run (tiny canvas) it just runs fn so the drawing order stays the same
const NM_BL = []; let NM_BD = 0;
function nmBlur(px, fn) {
  if (ctx.canvas.width < 200 || px <= 0) { fn(); return; }
  const depth = NM_BD; if (!NM_BL[depth]) { const c = document.createElement('canvas'); c.width = W; c.height = H; NM_BL[depth] = c; }
  const L = NM_BL[depth], main = ctx, lc = L.getContext('2d'), m = main.getTransform();
  lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, W, H); lc.setTransform(m);
  NM_BD++; ctx = lc; try { fn(); } finally { ctx = main; NM_BD--; }
  main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.filter = `blur(${px}px)`; main.drawImage(L, 0, 0); main.restore();
}
function nmTag(name, x, y, k, c) {   // a name pill with a coloured dot (as on a map)
  if (k <= 0) return; fx(() => { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); const w = cbTextW(name, 40) + 74;
    cbShape(cbP.rr(-w / 2, -32, w, 64, 32), '#1c1a22', { flat: true, shade: 0, lw: 4, line: c });
    cbShape(cbP.ell(-w / 2 + 32, 0, 11, 11), c, { flat: true, shade: 0, lw: 0, line: false }); cbText(name, 18, 14, 40, { color: '#ffffff', stroke: 0 }); ctx.restore(); });
}

// ---------------------------------------------------------------- BACK VIEW (seen from behind; f = small turn of the head -1..1)
function nmBack(x, y, s, P, o = {}) {
  const lt = TT, fem = isFem(P), skin = P.skin, top = (P.cloth && P.cloth.color) || '#4f7fc2', pants = P.pants || '#2f3a50', shoe = P.boots || '#eee';
  const hairC = (P.hair && P.hair.color) || '#2a1a12', hs = (P.hair && P.hair.style) || 'short';
  const ph = o.walk ? lt * o.walk * TAU : 0, bob = o.walk ? -Math.abs(Math.sin(ph)) * 12 : Math.sin(lt * 2 + x) * 2.5;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 130, 24, 0.34); ctx.translate(0, bob + (o.jump || 0)); ctx.rotate(o.lean || 0);
  const hipW = fem ? 92 * (P.curvy || 1) : 80, shW = fem ? 92 : 112, wa = fem ? 64 : 82;
  // legs
  for (const sd of [-1, 1]) { const sw = o.walk ? Math.sin(ph + (sd > 0 ? Math.PI : 0)) * 30 : 0;
    cbShape(cbP.smooth([[sd * 8, -380], [sd * (hipW - 4), -370], [sd * (hipW - 18), -200], [sd * 50 + sw * 0.3, -40], [sd * 18 + sw * 0.3, -40], [sd * 12, -220]]), pants, { bb: [-380, 0], shade: 8 });
    cbShape(cbP.rr(sd * 34 - 38 + sw * 0.3, -46, 76, 50, 22), shoe, { bb: [-46, 4], shade: 5 }); }
  if (P.pants !== P.cloth?.color) cbLine([[0, -360], [0, -230]], { w: 4, c: cbTone(pants, -0.35) });
  // arms (behind/at the sides, o.arms = [angleL, angleR] radians from down, outward positive)
  const AR = o.arms || [0.12 + Math.sin(ph) * 0.25 * (o.walk ? 1 : 0), 0.12 - Math.sin(ph) * 0.25 * (o.walk ? 1 : 0)];
  const armD = (sd, a) => { ctx.save(); ctx.translate(sd * (shW - 14), -610); ctx.rotate(-sd * a);
    cbShape(cbP.smooth([[-24, -10], [24, -10], [22, 140], [16, 250], [-16, 250], [-22, 140]]), skin, { bb: [-10, 250], shade: 6 });
    cbShape(cbP.smooth([[-28, -14], [28, -14], [26, P.cloth?.short || P.cloth?.type === 'top' ? 80 : 230], [-26, P.cloth?.short || P.cloth?.type === 'top' ? 80 : 230]]), top, { bb: [-14, 230], shade: 6 });
    cbShape(cbP.ell(0, 272, 24, 30), skin, { bb: [240, 300], shade: 4 }); ctx.restore(); };
  armD(-1, AR[0]); armD(1, AR[1]);
  // torso: shirt with the back seam, shoulder blades and folds
  const tor = cbP.smooth([[-shW, -630], [-shW * 0.45, -668], [shW * 0.45, -668], [shW, -630], [wa + 6, -500], [hipW, -372], [-hipW, -372], [-wa - 6, -500]]);
  cbShape(tor, top, { bb: [-668, -372], shade: 10 });
  ctx.save(); ctx.globalAlpha = 0.28; for (const sd of [-1, 1]) { cbLine([[sd * 50, -600], [sd * 34, -540], [sd * 12, -520]], { w: 4, c: cbTone(top, -0.45), curve: true }); cbLine([[sd * (wa - 10), -470], [sd * (wa - 30), -420]], { w: 3, c: cbTone(top, -0.45) }); } ctx.restore();
  if (P.outfit === 'suit') cbLine([[0, -660], [0, -380]], { w: 4, c: cbTone(top, -0.4) });
  // neck + head from behind
  const hx = (o.turn || 0) * 18, hy = -760;
  cbShape(cbP.rr(-26, -712, 52, 60, 16), cbTone(skin, -0.08), { flat: true, shade: 0, lw: 5 });
  for (const sd of [-1, 1]) cbShape(cbP.ell(hx + sd * 74, hy + 8, 13, 20), skin, { flat: true, shade: 3, lw: 5 });
  if (hs === 'long') cbShape(cbP.smooth([[hx - 82, hy - 30], [hx - 70, hy - 88], [hx, hy - 104], [hx + 70, hy - 88], [hx + 82, hy - 30], [hx + 92 + Math.sin(lt * 1.6) * 6, hy + 150], [hx + 60, hy + 200], [hx, hy + 210], [hx - 60, hy + 200], [hx - 92 + Math.sin(lt * 1.6) * 6, hy + 150]]), hairC, { bb: [hy - 100, hy + 210], shade: 12 });
  else if (hs === 'bun') { cbShape(cbP.ell(hx, hy - 10, 76, 84), hairC, { bb: [hy - 90, hy + 70], shade: 10 }); cbShape(cbP.ell(hx, hy - 92, 34, 30), hairC, { bb: [hy - 120, hy - 60], shade: 6 }); }
  else if (hs === 'curly') { const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, rr = 86 + (i % 2) * 10; pts.push([hx + Math.cos(a) * rr, hy - 12 + Math.sin(a) * rr * 0.95]); } cbShape(cbP.smooth(pts), hairC, { bb: [hy - 100, hy + 80], shade: 10 }); }
  else cbShape(cbP.smooth([[hx - 76, hy + 20], [hx - 78, hy - 50], [hx - 40, hy - 92], [hx + 40, hy - 92], [hx + 78, hy - 50], [hx + 76, hy + 20], [hx + 50, hy + 56], [hx - 50, hy + 56]]), hairC, { bb: [hy - 92, hy + 56], shade: 10 });
  ctx.save(); ctx.globalAlpha = 0.3; for (let i = -2; i <= 2; i++) cbLine([[hx + i * 22, hy - 80], [hx + i * 26, hy + (hs === 'long' ? 160 : 30)]], { w: 3, c: cbTone(hairC, 0.35), curve: false }); ctx.restore();
  if (o.hold) o.hold(0, -470);
  ctx.restore();
  if (P.focus && globalThis.FOCUS) focusAt(x, y - 640 * s, 70 * s, P.focus);
}

// ---------------------------------------------------------------- BUST (close-up): head radius r, shoulders below
// o: eyes, mouth, look, brows, blush, tilt, talk (mouth opens with the voice), sweat, hand: fn(drawn above clothes)
function nmBust(x, y, r, P, o = {}) {
  const lt = TT, fem = isFem(P), top = (P.cloth && P.cloth.color) || '#4f7fc2', skin = P.skin;
  ctx.save(); ctx.translate(x, y + Math.sin(lt * 1.6) * r * 0.012); ctx.rotate((o.tilt || 0) + Math.sin(lt * 0.9) * 0.012);
  const sh = r * (fem ? 2.05 : 2.35);
  // shoulders / chest with folds
  cbShape(cbP.poly([[-sh * 1.04, r * 9], [-sh * 1.02, r * 2.3], [-sh * 0.96, r * 1.86], [-sh * 0.8, r * 1.6], [-sh * 0.55, r * 1.42], [-r * 0.45, r * 1.22], [r * 0.45, r * 1.22], [sh * 0.55, r * 1.42], [sh * 0.8, r * 1.6], [sh * 0.96, r * 1.86], [sh * 1.02, r * 2.3], [sh * 1.04, r * 9]]), top, { bb: [r * 1.2, r * 4], shade: r * 0.1 });
  ctx.save(); ctx.globalAlpha = 0.3; for (const sd of [-1, 1]) cbLine([[sd * sh * 0.78, r * 1.62], [sd * sh * 0.74, r * 2.4], [sd * sh * 0.76, r * 4]], { w: r * 0.03, c: cbTone(top, -0.5), curve: true }); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.25; for (const sd of [-1, 1]) { cbLine([[sd * sh * 0.62, r * 1.7], [sd * sh * 0.4, r * 2.3], [sd * sh * 0.46, r * 3.0]], { w: r * 0.03, c: cbTone(top, -0.5), curve: true }); } ctx.restore();
  // neck + collar
  cbShape(cbP.smooth([[-r * 0.36, r * 0.6], [r * 0.36, r * 0.6], [r * 0.42, r * 1.32], [0, r * 1.52], [-r * 0.42, r * 1.32]]), cbTone(skin, -0.06), { flat: true, shade: 0, lw: r * 0.035 });
  ctx.save(); ctx.globalAlpha = 0.25; cbShape(cbP.ell(0, r * 0.78, r * 0.38, r * 0.16), cbTone(skin, -0.5), { flat: true, shade: 0, line: false }); ctx.restore();
  if (P.outfit === 'suit') { cbShape(cbP.poly([[-r * 0.5, r * 1.18], [0, r * 1.95], [r * 0.5, r * 1.18], [r * 0.3, r * 1.12], [0, r * 1.5], [-r * 0.3, r * 1.12]]), P.shirt || '#fff', { flat: true, shade: 0, lw: r * 0.03 }); cbShape(cbP.poly([[-r * 0.09, r * 1.5], [r * 0.09, r * 1.5], [r * 0.14, r * 2.6], [0, r * 2.8], [-r * 0.14, r * 2.6]]), P.tie || '#333', { flat: true, shade: 0, lw: r * 0.03 }); }
  else cbLine([[-r * 0.5, r * 1.24], [0, r * 1.5], [r * 0.5, r * 1.24]], { w: r * 0.04, c: cbTone(top, -0.35), curve: true });
  if (fem && P.hair && P.hair.style === 'long') { ctx.save(); ctx.globalAlpha = 1; for (const sd of [-1, 1]) cbShape(cbP.smooth([[sd * r * 0.8, r * 0.2], [sd * r * 1.12, r * 0.9], [sd * r * 1.22, r * 1.9], [sd * r * 0.95, r * 2.05], [sd * r * 0.8, r * 1.2]]), P.hair.color, { bb: [0, r * 2], shade: r * 0.06, lw: r * 0.035 }); ctx.restore(); }
  // head (the detailed one), with an animated mouth when talking
  const talk = o.talk ? (Math.sin(lt * 17) > 0.1 ? 'o' : 'smile') : null;
  const saveLw = CB.lw; CB.lw = Math.max(5, r * 0.04);
  cbHead(0, 0, r, { ...P, eyes: o.eyes || 'open', mouth: talk || o.mouth || 'smile', look: o.look || 0, brows: o.brows || 0, red: o.red || 0, narrow: o.narrow });
  CB.lw = saveLw;
  if (o.blush) { ctx.save(); ctx.globalAlpha = 0.35 * o.blush; for (const sd of [-1, 1]) { cbShape(cbP.ell(sd * r * 0.52, r * 0.42, r * 0.18, r * 0.1), '#ff6a7a', { flat: true, shade: 0, line: false }); } ctx.restore(); }
  if (o.sweat) { const u = mod(lt * 1.2, 1); ctx.save(); ctx.globalAlpha = 1 - u * 0.6; cbShape(cbP.smooth([[r * 0.95, -r * 0.5 + u * r * 0.7], [r * 1.04, -r * 0.3 + u * r * 0.7], [r * 0.95, -r * 0.2 + u * r * 0.7], [r * 0.86, -r * 0.3 + u * r * 0.7]]), '#8fd3ff', { flat: true, shade: 0, lw: r * 0.025, line: '#3a8fd0' }); ctx.restore(); }
  if (o.hand) o.hand();
  ctx.restore();
  if (P.focus && globalThis.FOCUS) focusAt(x, y + r * 0.6, r * 0.3, 'FIX');
}

// ---------------------------------------------------------------- HAND (seen from above; ang = direction of the fingers, 0 = up)
function nmHand(x, y, s, o = {}) {
  const skin = o.skin || '#d8a07a', sleeve = o.sleeve || '#d8344f', lt = TT;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.ang || 0); ctx.scale(s, s);
  cbShape(cbP.smooth([[-120, 260], [-110, 520], [110, 520], [120, 260]]), skin, { bb: [260, 520], shade: 8 });   // wrist
  cbShape(cbP.smooth([[-150, 330], [150, 330], [170, 700], [-170, 700]]), sleeve, { bb: [330, 700], shade: 10 });
  ctx.save(); ctx.globalAlpha = 0.25; cbLine([[-100, 400], [-60, 560]], { w: 6, c: cbTone(sleeve, -0.5) }); cbLine([[60, 380], [90, 600]], { w: 6, c: cbTone(sleeve, -0.5) }); ctx.restore();
  const palm = cbP.smooth([[-140, 30], [-120, -90], [-40, -120], [60, -120], [130, -80], [140, 60], [110, 230], [-100, 240]]);
  // fingers: [x at the knuckle, length, angle]
  const F = [[-104, 175, -0.12], [-38, 220, -0.03], [28, 228, 0.04], [92, 190, 0.11]];
  F.forEach(([fx0, L, a], i) => { const sp = o.spread ? o.spread * (i - 1.5) * 0.06 : 0; ctx.save(); ctx.translate(fx0, -90); ctx.rotate(a + sp);
    cbShape(cbP.rr(-33, -L, 66, L + 30, 32), skin, { bb: [-L, 30], shade: 7 });
    cbShape(cbP.rr(-20, -L + 8, 40, 52, 18), cbMix(skin, '#ffffff', 0.45), { flat: true, shade: 0, lw: 4 });   // nail
    ctx.save(); ctx.globalAlpha = 0.3; cbLine([[-16, -L * 0.42], [16, -L * 0.42]], { w: 4, c: cbTone(skin, -0.5) }); cbLine([[-14, -L * 0.72], [14, -L * 0.72]], { w: 3, c: cbTone(skin, -0.5) }); ctx.restore();
    if (o.ring === i) { const gl = o.ringGlow || 0; cbShape(cbP.rr(-36, -L * 0.36, 72, 30, 10), '#f2c94c', { bb: [-L * 0.36, -L * 0.36 + 30], shade: 5, lw: 4 }); cbShape(cbP.ell(0, -L * 0.36 + 2, 18, 15), '#bfefff', { flat: true, shade: 0, lw: 4 });
      if (gl > 0) { nmGlow(0, -L * 0.36, 160 * gl, 'rgba(255,240,200,1)', 0.8 * gl); cbStar4(0, -L * 0.36, 70 * gl, lt); } }
    ctx.restore(); });
  cbShape(palm, skin, { bb: [-120, 240], shade: 10 });
  ctx.save(); ctx.translate(-130, 80); ctx.rotate(-0.9); cbShape(cbP.rr(-30, -170, 62, 200, 30), skin, { bb: [-170, 30], shade: 7 }); cbShape(cbP.rr(-20, -162, 42, 50, 18), cbMix(skin, '#ffffff', 0.45), { flat: true, shade: 0, lw: 4 }); ctx.restore();   // thumb
  ctx.save(); ctx.globalAlpha = 0.3; for (const [a, b] of [[-108, -44], [-44, 22], [22, 86]]) cbLine([[a + 20, -96], [b - 20, -100]], { w: 4, c: cbTone(skin, -0.45) }); cbLine([[-60, 120], [40, 40], [90, 120]], { w: 4, c: cbTone(skin, -0.45), curve: true }); ctx.restore();
  ctx.restore();
}
function cbStar4(x, y, r, lt) { ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 1.5); ctx.fillStyle = '#ffffff'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, rr = i % 2 ? r * 0.18 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }

// ---------------------------------------------------------------- a real-looking phone (glass, bezel, island, buttons)
// o.screen(fn) local 300x620 centred; o.back = seen face-down (camera bump); o.buzz 0..1 shakes; o.glow
function nmPhone(x, y, s, o = {}) {
  const lt = TT, bz = o.buzz ? Math.sin(lt * 70) * 8 * o.buzz : 0;
  ctx.save(); ctx.translate(x + bz, y); ctx.rotate((o.rot || 0) + (o.buzz ? Math.sin(lt * 55) * 0.02 * o.buzz : 0)); ctx.scale(s, s);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.filter = 'blur(18px)'; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(-150, -300, 330, 660, 60); ctx.fill(); ctx.restore();
  for (const [bx, by, bh] of [[-176, -170, 70], [-176, -80, 70], [170, -130, 110]]) cbShape(cbP.rr(bx, by, 10, bh, 4), '#3a3d44', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.rr(-172, -340, 344, 680, 58), o.back ? (o.case || '#2c3038') : '#16171b', { bb: [-340, 340], shade: 6, lw: 6 });
  if (o.back) {
    cbShape(cbP.rr(-140, -310, 170, 180, 40), cbTone(o.case || '#2c3038', 0.08), { bb: [-310, -130], shade: 5, lw: 5 });
    for (const [cx, cy] of [[-95, -265], [-95, -175], [-15, -220]]) { cbShape(cbP.ell(cx, cy, 30, 30), '#0b0c10', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(cx - 8, cy - 8, 8, 8), '#5a6a8a', { flat: true, shade: 0, line: false }); }
    ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-172, 120); ctx.lineTo(172, -40); ctx.lineTo(172, 40); ctx.lineTo(-172, 200); ctx.fill(); ctx.restore();
  } else {
    ctx.save(); ctx.beginPath(); ctx.roundRect(-156, -324, 312, 648, 46); ctx.clip();
    ctx.fillStyle = o.bg || '#0f1116'; ctx.fillRect(-160, -330, 320, 660); if (o.screen) o.screen();
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(-52, -308, 104, 30, 15); ctx.fill();   // island
    const gl = ctx.createLinearGradient(-160, -330, 160, 330); gl.addColorStop(0, 'rgba(255,255,255,0.10)'); gl.addColorStop(0.45, 'rgba(255,255,255,0)'); ctx.fillStyle = gl; ctx.fillRect(-160, -330, 320, 660);
    ctx.restore();
    if (o.glow) nmGlow(0, 0, 420, 'rgba(140,190,255,1)', 0.25 * o.glow);
  }
  ctx.restore();
}
// phone screen pieces (local coords of nmPhone's screen)
function nmLock(time, date, notes = [], k = 1) {
  const g = ctx.createLinearGradient(0, -330, 0, 330); g.addColorStop(0, '#2a1f3d'); g.addColorStop(1, '#5a2a44'); ctx.fillStyle = g; ctx.fillRect(-160, -330, 320, 660);
  cbText(date, 0, -205, 22, { color: 'rgba(255,255,255,0.85)', stroke: 0 }); cbText(time, 0, -130, 92, { color: '#ffffff', stroke: 0 });
  notes.forEach((n, i) => { const kk = clamp(k * notes.length - i); if (kk <= 0) return; ctx.save(); ctx.translate(0, -10 + i * 104 + (1 - EZ.o3(kk)) * 40); ctx.globalAlpha = kk;
    ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.beginPath(); ctx.roundRect(-140, -42, 280, 92, 22); ctx.fill();
    cbShape(cbP.ell(-104, 4, 24, 24), n.c, { flat: true, shade: 0, line: false }); cbText(n.who[0], -104, 13, 26, { color: '#fff', stroke: 0 });
    cbText(n.who, -70, -8, 22, { align: 'left', color: '#16171b', weight: 800 }); cbText(n.txt, -70, 22, 20, { align: 'left', color: '#3a3a44', weight: 600 }); ctx.restore(); });
}
