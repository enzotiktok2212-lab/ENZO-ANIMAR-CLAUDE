// =====================================================================
//  SCENES — "Onde você vai nascer dessa vez? · FAVELA". One function per action. p = shot params: p.base = the
//  action's start (a word), p.st = this shot's start, p.end, p.setup (1..n). lt = TT - p.base (action time: cues
//  on the words), TT - p.st = shot time. Everything is drawn in world coords (1080x1920); cards and titles go
//  through cbDefer and stay sharp in screen space. Every scene acts: something moves, falls, pops or reacts on
//  the words. Heads drawn with focus:'…' (or focusAt) are the shot's subject: the camera centres them.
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


// ---------------------------------------------------------------- shared bits of this piece
const fvTitle = (a, b, lt, ta = 0, tb = 0.3, ca = '#fff', cb = CB.yellow, size = 84) => cbDefer(() => {
  bigText(a, 540, 430, size, inK(lt, ta, 0.25), { color: ca, rot: -0.03 });
  if (b) bigText(b, 540 + shake(lt, tb, 6), 540, size, inK(lt, tb, 0.25), { color: cb, rot: 0.02 });
});
const cardIn = (lt, t0) => inK(lt, t0, 0.3);
const dustPuff = (x, y, lt, t0, n = 5) => { if (lt < t0 || lt > t0 + 0.6) return; const u = (lt - t0) / 0.6; for (let i = 0; i < n; i++) { const a = Math.PI + i / (n - 1) * Math.PI; ctx.save(); ctx.globalAlpha = 1 - u; cbShape(cbP.ell(x + Math.cos(a) * 140 * u, y + Math.sin(a) * 40 * u, 30 + 30 * u, 22 + 20 * u), '#e8e0d2', { flat: true, shade: 0, lw: 3 }); ctx.restore(); } };
const runX = (lt, a, b, d = 1.2, t0 = 0) => lerp(a, b, EZ.io(clamp((lt - t0) / d)));

// ---------------------------------------------------------------- 1 THE SERIES OPENING (the same in every episode)
// A globe-roulette on deep blue with stars: a red pin stays fixed, the globe spins two turns and slows down, the pin
// flicks on every notch (tick-tick), it stops with Brazil under the pin (thud), Brazil fills with its flag, "BRASIL"
// pops and the flag card rises; zoom into Brazil, then into Rio (ring), a flash and the city panorama with its name.
const OP_INK = '#1f1a17', OP_Y = '#ffd21f';
const OP = (() => { const w = (s, from = 0) => (WORDS.find((x) => x.t0 >= from - 0.02 && nrm(x.w).startsWith(nrm(s))) || { t0: 0 }).t0;
  const tStop = w('Numa') - 0.05; return { tStop, tStick: tStop + 0.02, tZ1: tStop + 0.25, tZ2: tStop + 0.6, tPan: w('Rio', 2) - 0.06, NOTCH: 30 }; })();
const OP_K3 = (t) => { const k = clamp(t / OP.tStop); return 1 - Math.pow(1 - k, 3); };
const OP_TICKS = (() => { const th = (t) => -720 * (1 - OP_K3(t)), r = []; let last = Math.floor(th(0) / OP.NOTCH), lt = -1;
  for (let t = 0; t <= OP.tStop; t += 1 / 600) { const c = Math.floor(th(t) / OP.NOTCH); if (c !== last) { last = c; if (t - lt > 0.04) { r.push(t); lt = t; } } } return r; })();
const opFlick = (ticks, t) => { let lt = -9; for (const x of ticks) { if (x <= t) lt = x; else break; } return -22 * Math.exp(-(t - lt) / 0.045); };
const BR_C = [-52.5, -13.5];
const OP_GRAT = D3.geoGraticule10();
// a Lilita title line, white with the thick ink stroke and the drop shadow of the series
function opText(str, x, y, size, color = '#fff', stroke = 12, maxW = 1000) {
  ctx.save(); ctx.font = `${size}px Lilita, ${CB.font}`; const m = ctx.measureText(str).width; if (m > maxW) { ctx.translate(x, y); ctx.scale(maxW / m, maxW / m); ctx.translate(-x, -y); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.letterSpacing = '1px';
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowOffsetY = 8; ctx.lineWidth = stroke; ctx.strokeStyle = OP_INK; ctx.strokeText(str, x, y);
  ctx.shadowColor = 'transparent'; ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.restore();
}
function opBg(seed) {
  const g = ctx.createRadialGradient(540, 1056, 0, 540, 1056, 1150); g.addColorStop(0, '#2a4fa8'); g.addColorStop(0.55, '#16296a'); g.addColorStop(1, '#0c1640');
  ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
  const R = RNG('opstars' + seed); ctx.fillStyle = '#fff';
  for (let i = 0; i < 90; i++) { const x = Math.floor(R.r(0, 1080)), y = Math.floor(R.r(0, 1920)), r = 1.5 + R.r(0, 2.5); ctx.globalAlpha = 0.3 + R.r(0, 0.6); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
}
// the Brazilian flag in a box (x, y, w, h)
function opFlagBR(x, y, w, h) {
  ctx.save(); ctx.fillStyle = '#1e9e46'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#ffd520'; ctx.beginPath(); ctx.moveTo(x + w * 0.08, y + h / 2); ctx.lineTo(x + w / 2, y + h * 0.1); ctx.lineTo(x + w * 0.92, y + h / 2); ctx.lineTo(x + w / 2, y + h * 0.9); ctx.closePath(); ctx.fill();
  const r = Math.min(w, h) * 0.24; ctx.fillStyle = '#1f3f9e'; ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, r, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, r, 0, TAU); ctx.clip(); ctx.strokeStyle = '#fff'; ctx.lineWidth = r * 0.2; ctx.beginPath(); ctx.arc(x + w / 2 + r * 0.2, y + h / 2 + r * 2.2, r * 2.35, -Math.PI * 0.72, -Math.PI * 0.28); ctx.stroke();
  ctx.fillStyle = '#fff'; const R = RNG('brstars'); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(x + w / 2 + R.r(-0.7, 0.7) * r, y + h / 2 + R.r(0.05, 0.75) * r, r * 0.05, 0, TAU); ctx.fill(); } ctx.restore();
  ctx.restore();
}
// the globe: ocean, graticule, land, Brazil (flag inside, alpha trA), shading, ink rim, the yellow ring on Rio
function opGlobe(lam, phi, R, trA, ringA, cy = 1040) {
  const proj = D3.geoOrthographic().clipAngle(90).scale(R).translate([540, cy]).rotate([lam, phi]), path = D3.geoPath(proj, ctx);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = '#5f8cff'; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(540, cy, R + 20, 0, TAU); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath(); path({ type: 'Sphere' }); ctx.fillStyle = '#1f8cf0'; ctx.fill(); ctx.clip();
  if (R <= 3000) { ctx.beginPath(); path(OP_GRAT); ctx.globalAlpha = 0.12; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1; }
  ctx.lineJoin = 'round';
  ctx.beginPath(); path(GEO_LAND); ctx.fillStyle = '#5fd35a'; ctx.fill(); ctx.strokeStyle = '#1e4d1c'; ctx.lineWidth = 3.5; ctx.stroke();
  if (R > 1500) { ctx.beginPath(); path(GEO_BR); ctx.fillStyle = '#5fd35a'; ctx.fill(); ctx.strokeStyle = OP_INK; ctx.lineWidth = 6; ctx.stroke(); }
  if (trA > 0) {
    const [[x0, y0], [x1, y1]] = path.bounds(GEO_BR);
    ctx.save(); ctx.globalAlpha = trA; ctx.beginPath(); path(GEO_BR); ctx.save(); ctx.clip();
    if (x1 - x0 < 6000) opFlagBR(x0, y0, x1 - x0, y1 - y0); else { ctx.fillStyle = '#1e9e46'; ctx.fillRect(-600, -600, W + 1200, H + 1200); }
    ctx.restore(); ctx.strokeStyle = OP_INK; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
  }
  if (R <= 3000) { const sx = 540 - R, sy = cy - R, g = ctx.createRadialGradient(sx + 0.72 * R, sy + 0.64 * R, 0, sx + 0.72 * R, sy + 0.64 * R, 1.44 * R);
    g.addColorStop(0, 'rgba(255,255,255,0.32)'); g.addColorStop(0.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.35)'); ctx.fillStyle = g; ctx.fillRect(sx, sy, 2 * R, 2 * R); }
  ctx.restore();
  ctx.save(); ctx.beginPath(); path({ type: 'Sphere' }); ctx.strokeStyle = OP_INK; ctx.lineWidth = 9; ctx.stroke(); ctx.restore();
  const pt = proj(RIO);
  if (ringA > 0 && R > 3000) { ctx.save(); ctx.globalAlpha = ringA; ctx.fillStyle = '#ff3b30'; ctx.strokeStyle = OP_INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(pt[0], pt[1], 14, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (ringA > 0) { ctx.save(); ctx.globalAlpha = ringA; ctx.strokeStyle = OP_Y; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(pt[0], pt[1], 40, 0, TAU); ctx.stroke(); ctx.restore(); }
  return proj;
}
// the series pin: a red needle with a white head, its tip at (x, y), rotated by rot (deg) around the tip
function opPin(x, y, rot = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180); ctx.translate(-50, -190); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(38, 70); ctx.lineTo(50, 190); ctx.lineTo(62, 70); ctx.closePath(); ctx.fillStyle = '#ff3b30'; ctx.fill(); ctx.strokeStyle = OP_INK; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.arc(50, 48, 40, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 8; ctx.stroke();
  ctx.beginPath(); ctx.arc(50, 48, 15, 0, TAU); ctx.fillStyle = OP_INK; ctx.fill(); ctx.restore();
}
const opPop = (t, t0, d = 0.3) => (t < t0 ? 0 : EZ.back(clamp((t - t0) / d)));
const opVig = (a) => { if (a <= 0) return; const g = ctx.createRadialGradient(540, 960, 500, 540, 960, 1250); g.addColorStop(0, 'rgba(5,10,40,0)'); g.addColorStop(1, `rgba(5,10,40,${0.55 * a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
const opTitle = (t, k, last) => { if (k <= 0) return; ctx.save(); ctx.translate(540, 390); ctx.scale(k.s, k.s); ctx.translate(-540, -390 + k.y); ctx.globalAlpha = k.a;
  opText('ONDE VOCÊ VAI', 540, 302, 88); opText('NASCER', 540, 394, 88); opText(last, 540, 487, 88, OP_Y); ctx.restore(); };
const pw4 = (u) => 1 - Math.pow(1 - u, 4), sio = (u) => -(Math.cos(Math.PI * u) - 1) / 2, cub = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

scene('opening', { fixed: true }, (p, lt) => {
  const t = lt, { tStop, tStick, tZ1, tZ2, tPan } = OP;
  // the world's scale: a fast zoom-in from 1.9, a slow push while it spins, back to 1 on the first zoom
  let s = t < 0.38 ? 1.9 - 0.9 * pw4(t / 0.38) : t < tZ1 ? 1 + 0.1 * sio(clamp((t - 0.4) / (tStop - 0.4))) : 1.1 - 0.1 * (1 - Math.pow(1 - clamp((t - tZ1) / 0.4), 2));
  ctx.save(); ctx.translate(540, 960); ctx.scale(s, s); ctx.translate(-540, -960);
  opBg(3);
  const k = OP_K3(t), PHI0 = -RIO[1] + 26.7;
  let lam = -RIO[0] - 720 * (1 - k), phi = -10 + (PHI0 + 10) * k, R = 380;
  const z1 = cub(clamp((t - tZ1) / 0.4)), z2 = cub(clamp((t - tZ2) / 0.45));
  lam += (-BR_C[0] - lam) * z1; phi += (-BR_C[1] - phi) * z1; R = Math.exp(Math.log(380) + (Math.log(1250) - Math.log(380)) * z1);
  lam += (-RIO[0] - lam) * z2; phi += (-RIO[1] - phi) * z2; R = Math.exp(Math.log(R) + (Math.log(9000) - Math.log(R)) * z2);
  const proj = opGlobe(lam, phi, R, clamp((t - tStick) / 0.15) * (1 - clamp(z2 * 3)), clamp((t - tStick) / 0.1) * (1 - z2) + (t > tZ2 + 0.3 ? clamp((t - tZ2 - 0.3) / 0.15) : 0), 1040 - 80 * z1);
  // the pin: fixed while it spins (it flicks on every notch), then rides on Rio until the second zoom
  const pr = proj(RIO), f = t < tStick ? opFlick(OP_TICKS, t) * 0.45 : 0, b = t < tStick ? -Math.abs(opFlick(OP_TICKS, t)) * 0.25 : 0;
  if (t < tZ1) opPin(540, 869 + b, f); else opPin(pr[0], pr[1], 0, 1 - clamp((t - tZ2) / 0.2));
  // title, then BRASIL + the flag card, then "ENTRE O MORRO E O MAR"
  const ti = t < 0.4 ? { s: 1.2 - 0.2 * EZ.back(clamp(t / 0.4)), y: -40 * (1 - EZ.back(clamp(t / 0.4))), a: 1 } : { s: 1, y: -60 * clamp((t - tStick + 0.05) / 0.25), a: 1 - clamp((t - tStick + 0.05) / 0.25) };
  if (ti.a > 0) opTitle(t, ti, 'DESSA VEZ?');
  const hideT = 1 - clamp((t - tZ2 + 0.1) / 0.2);
  { const kk = opPop(t, tStick + 0.1); if (kk > 0 && hideT > 0) { ctx.save(); ctx.globalAlpha = clamp(kk * 3) * hideT; ctx.translate(540, 520); ctx.scale(0.6 + 0.4 * kk, 0.6 + 0.4 * kk); opText('BRASIL', 0, 0, 110); ctx.restore(); } }
  { const u = t - tStick - 0.2; if (u > 0 && hideT > 0) { const e = EZ.back(clamp(u / 0.4)), wv = Math.sin(t * 9) * 0.03; ctx.save(); ctx.globalAlpha = hideT; ctx.translate(540, 1331 + 300 * (1 - e)); ctx.rotate((-12 * (1 - e)) * Math.PI / 180); ctx.transform(1, wv, 0, 1, 0, 0);
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; ctx.fillStyle = '#fff'; ctx.fillRect(-120, -81, 240, 162); ctx.shadowColor = 'transparent';
    opFlagBR(-115, -76, 230, 152); ctx.lineWidth = 6; ctx.strokeStyle = OP_INK; ctx.strokeRect(-115, -76, 230, 152); ctx.restore(); } }
  { const kk = opPop(t, tZ2 + 0.15); if (kk > 0 && t < tPan) { ctx.save(); ctx.globalAlpha = clamp(kk * 3); ctx.translate(540, 470); ctx.scale(0.6 + 0.4 * kk, 0.6 + 0.4 * kk); opText('ENTRE O MORRO', 0, -40, 80); opText('E O MAR', 0, 44, 80, OP_Y); ctx.restore(); } }
  opVig(t < 0.4 ? 0 : t < tStop - 0.2 ? clamp((t - 0.4) / 0.5) : 1 - clamp((t - tStop + 0.2) / 0.3));
  ctx.restore();
  // the city: a flash and the panorama of Rio (the hill of houses, the statue, the sea), two neighbours waving
  if (t >= tPan) {
    const u = t - tPan, e = 1 - Math.pow(1 - clamp(u / 2.0), 2), sc = 1.3 - 0.26 * e;
    ctx.save(); ctx.globalAlpha = clamp(u / 0.12); ctx.translate(540, 960 + 80 * (1 - e)); ctx.scale(sc, sc); ctx.translate(-540, -960);
    setFavela(lt, { sky: 'day', seed: 'rocA' });
    const g1 = VIZ(1, { eyes: 'happy', mouth: 'grin', arms: [Math.sin(t * 9) > 0 ? 'wave' : 'high', 'down'] }), g2 = VIZ(2, { eyes: 'happy', mouth: 'open', arms: ['down', 'front'] });
    personAt(410 + 30 * clamp(u / 1), 1690, 0.55, g2); personAt(680, 1690 + hop(lt, 2.2, 14), 0.55, g1);
    ctx.restore();
    const kk = opPop(t, tPan + 0.1), k2 = clamp((t - tPan - 0.25) / 0.3);
    if (kk > 0) { ctx.save(); ctx.translate(540, 380); ctx.scale(1.8 - 0.8 * kk, 1.8 - 0.8 * kk); ctx.globalAlpha = clamp(kk * 3); opText('RIO DE JANEIRO', 0, 0, 120, OP_Y, 12, 960); ctx.restore(); }
    if (k2 > 0) { ctx.save(); ctx.globalAlpha = k2; opText('Cidade Maravilhosa · 6,2 milhões de pessoas', 540, 470 + 40 * (1 - k2), 50, '#fff', 9, 960); ctx.restore(); }
    flashOver(t, tPan, 0.3, 0.8);
    opVig(clamp(u / 0.4) * (1 - clamp((u - 1.3) / 0.3)) * 0.6);
  }
});
// 3 "uma chance em sete mil": the ticket to life drops, the newborn Kauã cries in his mum's arms on a laje
scene('ticketBaby', { z1: 1.05, z2: 1.3, ty: 1000 }, (p, lt) => {
  setStreetClose(lt, { seed: 'rowB' });
  const cry = 0.5 + 0.5 * Math.sin(lt * 18), sh = Math.sin(lt * 50) * 4;
  // the blue plastic tub with a yellow towel
  cbShape(cbP.poly([[300, 1090], [780, 1090], [730, 1330], [350, 1330]]), '#3d8fe0', { bb: [1090, 1330], shade: 10, lw: 7 });
  cbShape(cbP.ell(540, 1090, 245, 46), '#5aa7f0', { flat: true, shade: 0, lw: 7 });
  cbShape(cbP.ell(540, 1080, 210, 34), '#ffd23f', { flat: true, shade: 0, lw: 5 });
  ctx.save(); ctx.translate(540 + sh, 1010 - 8 * cry); ctx.scale(2.1 + 0.05 * cry, 2.1 - 0.04 * cry);
  cbBaby(0, 0, 1, { blanket: '#ffd23f', skin: CB.skin.brown, eyes: 'closed', mouth: cry > 0.35 ? 'shout' : 'o', focus: 'baby' });
  ctx.restore();
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const u = mod(lt * 2.2 + i / 3, 1); ctx.save(); ctx.globalAlpha = 1 - u; ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#3a8fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(540 + sx * (70 + u * 170), 900 - Math.sin(u * Math.PI) * 120 + u * 60, 11, 16, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (cry > 0.6) { ctx.save(); ctx.globalAlpha = 0.8; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.35; cbLine([[540 + Math.cos(a) * 250, 860 + Math.sin(a) * 190], [540 + Math.cos(a) * 300, 860 + Math.sin(a) * 230]], { w: 9, c: '#ffffff' }); } ctx.restore(); }
  cbDefer(() => {
    for (const [t0, x, y, r] of [[0.15, 220, 900, -0.12], [0.8, 860, 940, 0.14], [1.5, 230, 1230, -0.1], [2.1, 850, 1210, 0.1]]) { const u = (lt - t0) / 0.45; if (u < 0 || u > 1) continue; const k = u < 0.3 ? EZ.back(u / 0.3) : u > 0.75 ? 1 - (u - 0.75) / 0.25 : 1; bigText('BUÁÁÁ!', x + shake(lt, t0, 6, 6), y, 76, k, { color: '#8fd3ff', rot: r }); }
    { const c0 = cue(p, 'uma'), n = Math.round(7000 * EZ.o3(clamp((lt - c0) / 0.9)) / 1) ; cbTicket(540, 500 - (1 - EZ.back(clamp(lt / 0.35))) * 200, 1.1, clamp(lt / 0.2), ['Brasil · Rio de Janeiro', '1 em ' + n.toLocaleString('pt-BR'), 'bebês do mundo nasce numa favela do Rio']); }
  });
});
// 4 "Você é o Kauã": a kid in a red cap jumps on a laje, waves; his name card pops
scene('kaua', { z1: 1.0, z2: 1.3, ty: 980 }, (p, lt) => {
  setStreetClose(lt, { seed: 'rowC' });
  const j = hop(lt, 1.6, 50);
  const g = kaua(540, FEET + 60 + j, 0.95, 8, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'hip'], blush: 0.6 });
  dustPuff(540, FEET + 60, lt, 0.62);
  sparkRing(g.head[0], g.head[1], g.r * 1.9, 6, 16);
  cbDefer(() => { const k = cardIn(lt, cue(p, 'Kauã') - 0.1); if (k > 0) { ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); ctx.rotate(-0.04); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-250, -95, 500, 190, 30); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke(); cbText('KAUÃ', 0, 30, 120, { color: '#ff9f2e', stroke: 12 }); cbText('seu nome', 0, 78, 30, { color: '#6a5a50', stroke: 0 }); ctx.restore(); } });
});
// 5 "sua casa foi construída em cima da casa do vizinho": the neighbour's house, then Kauã's house drops on top (thud)
scene('stacked', { z1: 1.0, z2: 1.2, ty: 900 }, (p, lt) => {
  cbSky('day'); cbClouds(80 + mod(lt * 30, 200), 160, 600, 120, 'c5');
  cbCached('mnt-day', -300, 250, W + 600, 760, () => cbRioMountains({}));
  cbCached('hill-stackfar', -400, 200, W + 800, 1000, () => cbFavelaHill(540, FLOOR + 40, 900, 620, 'stk', { rows: 13, s: 0.8 }));
  cbStreet(FLOOR + 30);
  // the neighbour's house (blue), the neighbour at the window
  cbShack(290, FEET + 30, 500, 420, '#5bc0ff', { door: true, tank: 0, win: 1, lw: 6 });
  personAt(660, FEET - 210, 0.42, VIZ(0, { focus: undefined, eyes: 'wide', mouth: 'o', arms: ['up', 'up'], noShadow: true, key: 'vzst' }));
  // Kauã's house falls from the sky
  const td = cue(p, 'cima') - 0.35, u = clamp((lt - td) / 0.35), y = FEET - 420 - (1 - u * u) * 1200;
  const sq = lt > td + 0.35 ? 0.08 * Math.exp(-(lt - td - 0.35) * 8) * Math.cos((lt - td - 0.35) * 30) : 0;
  ctx.save(); ctx.translate(540, y); ctx.scale(1 + sq, 1 - sq); ctx.translate(-540, -y);
  cbShack(310, y, 460, 360, '#ffd23f', { brick: true, tank: 1, win: 2, lw: 6 });
  ctx.restore();
  focusAt(540, FEET - 560, 230, 'house');
  const g = kaua(540, y - 380 + 360, 0.55, 8, { focus: undefined, eyes: lt > td + 0.4 ? 'happy' : 'wide', mouth: lt > td + 0.4 ? 'grin' : 'o', arms: lt > td + 0.4 ? ['wave', 'wave'] : ['up', 'up'], noShadow: true });
  void g;
  dustPuff(540, FEET - 420, lt, td + 0.35, 7);
  if (lt > td + 0.33 && lt < td + 0.5) flashOver(lt, td + 0.33, 0.15, 0.4);
  label('SUA CASA', 760, 640, 44, cardIn(lt, td + 0.3), '#ffd23f', CB.line, 0.05);
  label('DO VIZINHO', 300, 1280, 44, cardIn(lt, cue(p, 'vizinho') - 0.1), '#5bc0ff', '#fff', -0.05);
});
// 6 "um em cada quatro cariocas mora numa favela": the grid of 16, four light up one by one
scene('oneInFour', { z1: 1.0, z2: 1.2, ty: 980 }, (p, lt) => {
  setStreetClose(lt, { seed: 'rowD' });
  ctx.save(); ctx.fillStyle = 'rgba(255,250,240,0.55)'; ctx.fillRect(-600, -600, W + 1200, H + 1200); ctx.restore();
  cbShape(cbP.rr(150, 640, 780, 700, 40), '#fffaf0', { bb: [640, 1340], shade: 10, lw: 7 });
  const on = [1, 6, 8, 15];
  for (let i = 0; i < 16; i++) { const cx = 260 + (i % 4) * 187, cy = 790 + Math.floor(i / 4) * 160, k = on.indexOf(i), lit = k >= 0 && lt > 0.35 + k * 0.28;
    const b = lit ? 1 + 0.25 * Math.exp(-(lt - 0.35 - k * 0.28) * 8) : 1; cbPersonIcon(cx, cy + (lit ? hop(lt + k, 2, 10) : 0), 0.9 * b, lit ? '#ff9f2e' : '#b9b5b0'); }
  focusAt(540, 990, 300, 'grid');
  fvTitle('1 EM CADA 4', 'CARIOCAS', lt, 0.05, 0.4, CB.yellow, '#fff', 90);
});
// 7 "E são mais de mil": the map of Rio fills with hundreds of little coloured squares
scene('thousand', { z1: 1.0, z2: 1.15, ty: 980 }, (p, lt) => {
  setCard('#bfe8ff');
  cbRioMap(540, 1000, 0.75, clamp(lt / 1.1), lt);
  focusAt(540, 1000, 300, 'map');
  cbDefer(() => { const k = cardIn(lt, 0.1); if (k > 0) { ctx.save(); ctx.translate(540, 470); ctx.scale(k, k); ctx.rotate(-0.03); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-280, -100, 560, 200, 30); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke(); cbText((Math.round(1000 * EZ.o3(clamp(lt / 1.0)))).toLocaleString('pt-BR') + '+', 0, 30, 110, { color: '#ff9f2e', stroke: 12 }); cbText('favelas no Rio', 0, 80, 32, { color: '#6a5a50', stroke: 0 }); ctx.restore(); } });
});
// 8 "O nome veio de uma planta, a favela, que queima a pele": 1897 on an old sepia hill; Kauã touches the plant: AI!
scene('plant', { z1: 1.0, z2: 1.3, ty: 980, closeKey: 'ka' }, (p, lt) => {
  cbSky('old');
  cbCached('oldhill', -300, 300, W + 600, 900, () => { cbShape(cbP.smooth([[-300, 1150], [100, 700], [500, 520], [900, 640], [1400, 1150]]), '#b9a06a', { bb: [520, 1150], shade: 16, lw: 6 }); const R = RNG('old'); for (let i = 0; i < 9; i++) { const x = R.r(250, 850), y = R.r(640, 900); cbShack(x, y, R.r(60, 90), R.r(50, 70), '#c8a878', { laje: false, win: 1 }); } });
  cbStreet(FLOOR + 30, '#d8c49a');
  const tq = cue(p, 'queima');
  cbFavelaPlant(700, FEET + 10, 1.25, lt, lt > tq - 0.1 ? Math.exp(-(lt - tq + 0.1) * 4) : 0);
  const reach = clamp((lt - tq + 0.5) / 0.4), ouch = lt > tq - 0.1;
  const g = kaua(ouch ? 400 - 40 * EZ.o3(clamp((lt - tq + 0.1) / 0.3)) : 420, FEET + 60 + (ouch ? hop(lt - tq, 3, 40) : 0), 0.9, 8, { eyes: ouch ? 'wide' : 'open', mouth: ouch ? 'shout' : 'o', arms: ouch ? ['up', 'up'] : ['down', reach > 0 ? 'point' : 'down'], red: ouch ? 0.5 : 0, look: 0.6 });
  if (ouch) { cbDefer(() => bigText('AI!', 300 + shake(lt, tq, 10), 820, 120, inK(lt, tq - 0.1, 0.2), { color: '#ff6b5a', rot: -0.1 })); for (let i = 0; i < 4; i++) cbStar(g.head[0] + Math.cos(lt * 5 + i * 1.6) * g.r * 1.4, g.head[1] - g.r * 1.2 + Math.sin(lt * 5 + i * 1.6) * 20, 16, '#ffd23f'); }
  label('1897', 850, 600, 70, cardIn(lt, 0.1), '#fffaf0', '#a0703a', 0.08);
  label('PLANTA FAVELA', 540, 380, 54, cardIn(lt, cue(p, 'planta') - 0.1), '#4f9a3a', '#fff', -0.04);
});
// 9 "Você mora na Rocinha, a maior do Brasil": the huge hill, a #1 medal swings down, Kauã cheers in front
scene('rocinha', { z1: 1.0, z2: 1.25, ty: 1000 }, (p, lt) => {
  setFavela(lt, { sky: 'day', seed: 'rocBig', hw: 820, hh: 880, rows: 18 });
  const g = kaua(540, FEET + 90 + hop(lt, 1.8, 26), 0.82, 8, { eyes: 'happy', mouth: 'grin', arms: ['high', 'wave'], blush: 0.5 });
  void g;
  const km = clamp((lt - cue(p, 'maior') + 0.1) / 0.4);
  if (km > 0) cbDefer(() => { const sw = Math.sin((lt - cue(p, 'maior')) * 6) * 0.3 * Math.exp(-(lt - cue(p, 'maior')) * 2); ctx.save(); ctx.translate(840, 560 + (1 - EZ.back(km)) * -500); ctx.rotate(sw); cbLine([[-40, -200], [0, 0], [40, -200]], { w: 22, c: '#e0403a' }); cbShape(cbP.ell(0, 60, 90, 90), '#ffcf3a', { bb: [-30, 150], shade: 10, lw: 7 }); cbText('#1', 0, 70, 70, { color: '#a0701a', stroke: 0 }); cbText('NO BRASIL', 0, 112, 22, { color: '#a0701a', stroke: 0 }); ctx.restore(); });
  fvTitle('ROCINHA', null, lt, 0.05, 0, CB.yellow, '#fff', 110);
});
// 10 "No papel, 72 mil pessoas": the census clipboard counts up; a stamp OFICIAL
scene('census', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setFavela(lt, { sky: 'day', seed: 'rocBig', hw: 820, hh: 880, rows: 18 });
  ctx.save(); ctx.fillStyle = 'rgba(30,30,50,0.25)'; ctx.fillRect(-600, -600, W + 1200, H + 1200); ctx.restore();
  const t72 = cue(p, '72');
  cbClipboard(540, 980 + Math.sin(lt * 3) * 6, 1.05, 72000, clamp((lt - t72 + 0.3) / 0.8), {});
  focusAt(540, 980, 260, 'clip');
  cbDefer(() => cbStamp('NO PAPEL', 760, 1250, 56, clamp((lt - cue(p, 'papel') + 0.1) / 0.25), '#3d8fe0', 0.12));
});
// 11 "Os vizinhos juram que é o dobro": neighbours pop out of every window shouting; the count gets a ×2 and ???
scene('neighbors', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setStreetClose(lt, { seed: 'rowE' });
  const spots = [[200, 820, 0], [540, 760, 1], [880, 820, 2], [360, 1070, 3], [720, 1070, 4]];
  spots.forEach(([x, y, i], k) => { const t = 0.1 + k * 0.15, u = EZ.back(clamp((lt - t) / 0.3)); if (u <= 0) return;
    cbShape(cbP.rr(x - 120, y - 210, 240, 260, 18), '#3a4a66', { flat: true, shade: 0, lw: 6 });
    ctx.save(); ctx.beginPath(); ctx.rect(x - 120, y - 210, 240, 260); ctx.clip(); personAt(x, y + 320 - 200 * u, 0.62, VIZ(i, { eyes: 'wide', mouth: 'shout', arms: ['up', i % 2 ? 'wave' : 'up'], noShadow: true, key: 'nb' + i, focus: k === 1 ? 'nb' : undefined })); ctx.restore();
    cbShape(cbP.rr(x - 140, y + 40, 280, 22, 6), '#d9d2c4', { flat: true, shade: 0, lw: 5 });
  });
  const tw = cue(p, 'dobro');
  cbDefer(() => { cbClipboard(540, 500, 0.6, 0, 1, { str: lt > tw - 0.1 ? '???' : '72.000', size: 120, color: lt > tw - 0.1 ? '#e0403a' : '#ff9f2e', foot: 'MORADORES', rot: -0.04 + shake(lt, tw, 0.03) }); cbStamp('x2', 800, 560, 100, clamp((lt - tw + 0.05) / 0.25), '#e0403a', 0.2); });
  say('É O DOBRO!', lt, cue(p, 'juram') - 0.1, { x: 300, y: 760, tx: 380, ty: 900, size: 54 });
});
// 12 "As vielas são tão estreitas que carro não passa": a car squeezes into the alley and gets stuck (honk)
scene('alley', { z1: 1.0, z2: 1.2, ty: 980 }, (p, lt) => {
  cbSky('day');
  // the two walls in perspective and the stairs going up
  cbCached('alley', -300, -300, W + 600, H + 600, () => {
    cbShape(cbP.poly([[-300, -300], [430, 300], [430, 1100], [-300, 1700]]), '#ff9f43', { bb: [-300, 1700], shade: 10, lw: 6 });
    cbShape(cbP.poly([[1380, -300], [650, 300], [650, 1100], [1380, 1700]]), '#5bc0ff', { bb: [-300, 1700], shade: 10, lw: 6 });
    for (const [x0, x1, c] of [[-300, 430, '#ffb36b'], [650, 1380, '#8ad3ff']]) for (let k = 0; k < 4; k++) { const f = k / 4, xa = lerp(x0, x1, f + 0.05), y = lerp(x0 < 500 ? -300 : -300, 300, f) + 260; cbShape(cbP.rr(xa, y + (x0 < 500 ? 200 : 200), 80 - k * 12, 120 - k * 18, 4), '#3a4a66', { flat: true, shade: 0, lw: 4 }); }
    cbShape(cbP.poly([[430, 1100], [650, 1100], [1380, 1700], [-300, 1700]]), '#cbbfae', { flat: true, shade: 0, lw: 6 });
    for (let k = 0; k < 9; k++) { const y = 1100 + k * 70, w = 220 + k * 170; cbLine([[540 - w / 2, y], [540 + w / 2, y]], { w: 5, c: 'rgba(90,70,60,0.45)' }); }
    for (let k = 0; k < 6; k++) cbLine([[440 + k * 4, 350 + k * 120], [640 - k * 4, 380 + k * 120 + 30]], { curve: false, w: 3, c: '#2b2b33' });
  });
  const tn = cue(p, 'carro') - 0.2, u = clamp((lt - tn) / 0.6), stuck = u >= 1;
  const sq = stuck ? 0.12 + 0.03 * Math.sin(lt * 30) * Math.exp(-(lt - tn - 0.6) * 3) : 0.12 * u;
  cbCar(540 + (stuck ? shake(lt, tn + 0.6, 10, 3) : 0), 1500 - 120 * EZ.o3(u), 1.35 - 0.15 * u, { sq: -sq, color: '#e0403a', lit: stuck && Math.floor(lt * 6) % 2 });
  focusAt(540, 1200, 220, 'car');
  if (stuck) { cbDefer(() => bigText('BI-BIIII!', 540 + shake(lt, tn + 0.6, 8), 820, 80, inK(lt, tn + 0.62, 0.2), { color: '#fff', rot: -0.06 })); for (let k = 0; k < 4; k++) cbStar(300 + k * 160, 1050 + Math.sin(lt * 9 + k) * 20, 18, '#ffd23f'); }
  label('ESTREITA DEMAIS', 540, 400, 54, cardIn(lt, cue(p, 'estreitas') - 0.1), '#fff', '#e0403a', -0.04);
});
// 13 "você sobe de moto-táxi: cinco reais a corrida": Kauã on the back of a moto racing uphill; R$ 5 coin, a fare card
scene('motoTaxi', { z1: 1.0, z2: 1.2, ty: 960 }, (p, lt) => {
  cbSky('day');
  ctx.save(); ctx.translate(540, 1000); ctx.rotate(-0.12); ctx.translate(-540, -1000);
  cbCached('slope', -500, 0, W + 1000, 2600, () => { cbHouseRow(1000, 'slopeRow'); cbStreet(1030); });
  const x = 540 + Math.sin(lt * 1.5) * 20;
  cbMoto(x, 1300, 1.0, lt, { speed: 1.3, tilt: Math.sin(lt * 6) * 0.02, riders: [
    (sx, sy) => { const d = personAt(sx + 80, sy + 70, 0.72, { age: 'adult', skin: CB.skin.dark, top: { type: 'shirt', color: '#ff9f2e' }, pants: '#2f3e55', arms: ['front', 'front'], key: 'mt', noShadow: true }); cbHelmet(d, '#2b2b33'); },
    (sx, sy) => { kaua(sx - 80, sy + 70, 0.7, 8, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'front'], noShadow: true }); },
  ] });
  ctx.restore();
  for (let k = 0; k < 6; k++) { const u = mod(lt * 2 + k / 6, 1); ctx.save(); ctx.globalAlpha = 1 - u; cbLine([[1000 - u * 900, 700 + k * 90], [1100 - u * 900, 690 + k * 90]], { w: 6, c: '#ffffff' }); ctx.restore(); }
  const t5 = cue(p, 'cinco');
  label('MOTO-TÁXI', 540, 380, 58, cardIn(lt, 0.05), '#ffd23f', CB.line, -0.04);
  if (lt > t5 - 0.1) cbDefer(() => { const k = inK(lt, t5 - 0.1, 0.25); ctx.save(); ctx.translate(820, 640); ctx.scale(k, k); ctx.rotate(Math.sin(lt * 4) * 0.1); cbShape(cbP.ell(0, 0, 110, 110), '#f2c94b', { bb: [-110, 110], shade: 8, lw: 7 }); cbShape(cbP.ell(0, 0, 82, 82), '#e8b43a', { flat: true, shade: 0, lw: 4 }); cbText('R$ 5', 0, 22, 62, { color: '#fff', stroke: 9 }); ctx.restore(); cbText('a corrida', 820, 790, 40, { color: '#fff', stroke: 9 }); });
});
// 14 "numa Honda CG, a moto mais vendida do país": the bike on a turntable, a trophy and a rising bar chart
scene('hondaCG', { z1: 1.0, z2: 1.2, ty: 1000 }, (p, lt) => {
  setRadial('#ff7a59', '#ffb27a');
  const spin = Math.sin(lt * 2) * 0.06;
  cbShape(cbP.ell(540, 1330, 420, 70), '#fffaf0', { bb: [1260, 1400], shade: 8, lw: 6 });
  cbMoto(540, 1320, 1.25, lt, { speed: 0.6, tilt: spin, brand: 'HONDA CG' });
  focusAt(540, 1050, 240, 'moto');
  sparkRing(540, 1050, 360, 8, 22);
  // the podium trophy
  const kt = cardIn(lt, cue(p, 'mais') - 0.1);
  if (kt > 0) { ctx.save(); ctx.translate(880, 780); ctx.scale(kt, kt); cbShape(cbP.poly([[-60, -120], [60, -120], [40, -20], [-40, -20]]), '#ffcf3a', { bb: [-120, -20], shade: 8, lw: 6 }); cbShape(cbP.rr(-20, -20, 40, 50, 6), '#e8b43a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-60, 30, 120, 36, 8), '#8a5a2a', { flat: true, shade: 0, lw: 5 }); cbText('#1', 0, -55, 46, { color: '#a0701a', stroke: 0 }); ctx.restore(); }
  label('A MAIS VENDIDA DO PAÍS', 540, 400, 48, cardIn(lt, cue(p, 'vendida') - 0.1), '#ffffff', '#e0403a', -0.04);
});
// 15 "A luz chegou por gato: fio puxado direto do poste": the pole, a cat walks the wire, a new wire is pulled, sparks
scene('gato', { z1: 1.0, z2: 1.25, ty: 900 }, (p, lt) => {
  setStreetClose(lt, { seed: 'rowF' });
  cbPole(540, FEET + 40, 1.0, lt, { n: 14 });
  const tf = cue(p, 'fio');
  // the new wire being pulled to a window
  if (lt > tf - 0.2) { const u = EZ.o3(clamp((lt - tf + 0.2) / 0.6)); cbLine([[540, FEET + 40 - 860], [lerp(540, 900, u), lerp(FEET - 820, FEET - 400, u) + 60 * u]], { curve: false, w: 8, c: '#e0403a' }); cbSparks(540, FEET - 820, lt, tf + 0.3, 12); }
  cbCat(lerp(200, 380, clamp(lt / 1.6)), FEET + 40 - 800 + 40 * Math.sin(clamp(lt / 1.6) * Math.PI) * 0.5, 0.8, lt);
  focusAt(540, 700, 200, 'pole');
  fvTitle('"GATO"', null, lt, cue(p, 'gato') - 0.1, 0, CB.yellow, '#fff', 110);
  label('FIO DIRETO DO POSTE', 540, 560, 44, cardIn(lt, tf - 0.1), '#fff', CB.line, 0.03);
});
// 16 "as favelas movimentam mais de 200 bilhões de reais por ano": a giant counter, notes rain over the hill, Kauã jaw drops
scene('money', { z1: 1.0, z2: 1.3, ty: 1000 }, (p, lt) => {
  setFavela(lt, { sky: 'day', seed: 'rocA' });
  const t2 = cue(p, '200');
  if (lt > t2 - 0.3) cbRealRain(lt - t2, 18, 'mr', { vals: [50, 100, 200], s: 0.7 });
  kaua(540, FEET + 90 + (lt > t2 ? hop(lt, 2.4, 30) : 0), 0.82, 8, { eyes: lt > t2 ? 'wide' : 'open', mouth: lt > t2 ? 'shout' : 'o', arms: lt > t2 ? ['high', 'high'] : ['cheek', 'down'], blush: 0.6 });
  cbDefer(() => { cbMoneyCounter(540, 470, 0.82, 200, cardIn(lt, t2 - 0.3), { count: clamp((lt - t2 + 0.3) / 0.9), size: 100 }); const k = cardIn(lt, cue(p, 'bilhões') - 0.05); if (k > 0) bigText('BILHÕES POR ANO', 540, 640, 64, k, { color: CB.yellow, rot: 0.02 }); });
  label('MAS NÃO SE ENGANE', 540, 380, 50, lt < t2 - 0.3 ? cardIn(lt, 0.05) : 0, '#fff', '#2f8a4a', -0.04);
});
// 17 "o entregador do iFood sobe o morro todo dia": the courier climbs the stairs with the red bag, hands it to Kauã (16)
scene('ifood', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  cbSky('day'); cbClouds(100 + mod(lt * 26, 200), 140, 600, 120, 'c7');
  cbCached('stairs', -300, 100, W + 600, 2300, () => {
    cbRioMountains({});
    cbHouseRow(820, 'stairRow');
    for (let k = 0; k < 10; k++) { const y = 860 + k * 60, x0 = 180 - k * 30, x1 = 900 + k * 30; cbShape(cbP.rr(x0, y, x1 - x0, 60, 3), k % 2 ? '#d9d0c0' : '#cbbfae', { flat: true, shade: 0, lw: 4 }); }
    cbShape(cbP.rr(-300, 1460, W + 600, 940, 0), '#cbbfae', { flat: true, shade: 0, lw: 5 });
    cbLine([[160, 1460], [470, 860]], { w: 10, c: '#7a7f8a' });
  });
  const up = clamp(lt / 1.3), cx = lerp(380, 620, up), cy = lerp(1460, 1060, up) + walkY(lt, 3, 16);
  const cr = personAt(cx, cy, 0.78, { age: 'adult', skin: CB.skin.tan, hair: { style: 'short', color: '#1d1412' }, top: { type: 'shirt', color: '#ea1d2c' }, pants: '#2f3e55', arms: up >= 1 ? ['reach', 'wave'] : ['down', 'wave'], eyes: 'happy', mouth: 'grin', lean: -0.08 * (1 - up), key: 'cour', focus: undefined });
  cbDeliveryBag(cr.head[0] - 70, cr.head[1] + 150, 0.75, { rot: -0.05 });
  const g = kaua(860, 1060, 0.7, 16, { eyes: 'happy', mouth: up >= 1 ? 'grin' : 'smile', arms: up >= 1 ? ['reach', 'down'] : ['wave', 'down'], look: -0.6, capDir: 0, focus: undefined });
  focusAt((cr.head[0] + g.head[0]) / 2, (cr.head[1] + g.head[1]) / 2, g.r * 1.6, 'pair');
  label('TODO DIA', 540, 380, 58, cardIn(lt, cue(p, 'todo') - 0.1), '#ea1d2c', '#fff', -0.04);
});
// 18 "o seu morro fica bem no meio de São Conrado e da Gávea": towers + beach on both sides; tags pop; $$$
scene('between', { z1: 1.0, z2: 1.15, ty: 960 }, (p, lt) => {
  cbSky('day');
  cbCached('between', -400, 0, W + 800, 2300, () => {
    cbRioMountains({});
    cbSea(1050, 900);
    cbFavelaHill(540, 1180, 420, 640, 'midHill', { rows: 13, s: 0.85 });
    for (const [x, h, c] of [[-150, 700, '#e8eef6'], [20, 880, '#f4efe6'], [170, 640, '#dfe8f2']]) cbTower(x, 1180, 150, h, c, { pool: true });
    for (const [x, h, c] of [[910, 760, '#e8eef6'], [1060, 900, '#f4efe6'], [1210, 620, '#dfe8f2']]) cbTower(x, 1180, 150, h, c, { pool: true });
    cbShape(cbP.rr(-400, 1180, W + 800, 90, 0), '#f2d9a6', { flat: true, shade: 0, lw: 5 });
  });
  focusAt(540, 900, 260, 'hill');
  const kl = cardIn(lt, cue(p, 'São') - 0.1), kr = cardIn(lt, cue(p, 'Gávea') - 0.1);
  label('SÃO CONRADO', 210, 700, 40, kl, '#fff', '#2f8a4a', -0.06);
  label('GÁVEA', 880, 700, 40, kr, '#fff', '#2f8a4a', 0.06);
  for (const [x, t] of [[200, cue(p, 'caros')], [880, cue(p, 'caros') + 0.12]]) for (let k = 0; k < 3; k++) { const u = mod((lt - t) * 0.9 + k / 3, 1); if (lt < t) continue; ctx.save(); ctx.globalAlpha = 1 - u; cbText('$', x + (k - 1) * 60, 600 - u * 160, 80, { color: '#2fbf71', stroke: 10 }); ctx.restore(); }
  label('SEU MORRO', 540, 380, 52, cardIn(lt, cue(p, 'meio') - 0.1), '#ffd23f', CB.line, 0.03);
});
// 19 "A vista que eles pagam milhões pra ter… você tem da laje": a rich man pays a stack; Kauã (16) relaxes on his laje at sunset
scene('laje', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  const tv = cue(p, 'você');
  if (lt < tv - 0.05) {
    cbSky('sunset'); ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 900, 600, '#ffcf8a', 0.5); ctx.restore();
    cbSea(920, 300);
    cbShape(cbP.rr(-300, FEET - 170, W + 600, 900, 0), '#e9e2d6', { bb: [FEET - 170, FEET + 400], shade: 0, lw: 6 });
    const g = personAt(540, FEET - 180, 0.9, { age: 'adult', skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, glasses: true, top: { type: 'shirt', color: '#ffffff' }, pants: '#2f3e55', arms: ['front', 'down'], eyes: 'happy', mouth: 'smile', key: 'rico', focus: 'rico', noShadow: true });
    cbMoneyStack(g.head[0] + 40, g.chest + 80, 0.9, 4, clamp(lt / 0.5));
    ctx.save(); ctx.globalAlpha = 0.45; cbShape(cbP.rr(-300, FEET - 330, W + 600, 200, 0), '#bfe8ff', { flat: true, shade: 0, lw: 5 }); ctx.restore(); cbLine([[-300, FEET - 330], [W + 300, FEET - 330]], { w: 12, c: '#c9ccd2' });
    cbDefer(() => label('APARTAMENTO DE LUXO', 540, 640, 40, cardIn(lt, 0.05), '#fff', CB.line, 0.03));
    cbDefer(() => cbMoneyCounter(540, 470, 0.7, 10000000, cardIn(lt, cue(p, 'milhões') - 0.1), { count: clamp((lt - cue(p, 'milhões') + 0.1) / 0.6), size: 90, bg: '#2f8a4a' }));
  } else {
    const l2 = lt - tv;
    cbSky('sunset'); ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(300, 820, 600, '#ffcf8a', 0.6); ctx.restore(); cbShape(cbP.ell(300, 830, 90, 90), '#ffd86b', { flat: true, shade: 0, line: false });
    cbCached('mnt-sunset', -300, 250, W + 600, 760, () => cbRioMountains({ sunset: true }));
    cbSea(900, 260);
    cbCached('lajeTop', -300, 900, W + 600, 1100, () => { cbShape(cbP.rr(-300, 1240, W + 600, 700, 0), '#b8b0a2', { bb: [1240, 1900], shade: 0, lw: 6 }); cbShape(cbP.rr(-300, 1220, W + 600, 30, 0), '#d9d2c4', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(820, 1060, 180, 160, 14), '#2f7fd8', { bb: [1060, 1220], shade: 8, lw: 6 }); cbShape(cbP.ell(910, 1060, 90, 22), '#5aa7f0', { flat: true, shade: 0, lw: 5 }); });
    // the plastic chair and Kauã leaning back
    cbShape(cbP.rr(390, FEET - 100, 300, 30, 10), '#f4f1ec', { flat: true, shade: 0, lw: 5 }); for (const lx of [410, 660]) cbLine([[lx, FEET - 90], [lx - 10, FEET + 10]], { w: 10, c: '#e6e1d6' });
    const g = kaua(540, FEET - 40, 0.9, 16, { eyes: 'happy', mouth: 'grin', arms: ['cheek', 'hip'], lean: -0.12 + wig(l2, 1.5, 0.02), blush: 0.4, capDir: 0 });
    void g;
    label('VISTA DE MILHÕES', 540, 420, 58, cardIn(l2, 0.05), '#2fbf71', '#fff', -0.04); label('DA SUA LAJE', 540, 560, 46, cardIn(l2, 0.35), '#ffd23f', CB.line, 0.04);
    for (let i = 0; i < 5; i++) { const u = mod(l2 * 0.5 + i / 5, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.8; cbShape(cbP.ell(200 + i * 160, 700 - u * 60, 18, 8), '#2b2030', { flat: true, shade: 0, line: false }); ctx.restore(); }   // birds
  }
});
// 20 "Sexta à noite é baile funk": night, the wall of speakers, disco lights, Kauã and friends dance on the beat
scene('baile', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setFavela(lt, { sky: 'night', seed: 'rocA' });
  cbDiscoLights(lt, 80);
  cbSpeakerWall(540, FEET - 150, 6, 3, lt);
  const beat = Math.pow(1 - mod(lt * 130 / 60, 1), 3);
  [[220, 0], [860, 2], [380, 4]].forEach(([x, i], k) => personAt(x, FEET + 120 - 30 * beat, 0.72, AMIGO(i, { eyes: 'happy', mouth: 'grin', arms: k % 2 ? ['high', 'wave'] : ['wave', 'high'], lean: Math.sin(lt * 6.8 + k) * 0.12, key: 'bf' + k })));
  kaua(620, FEET + 140 - 40 * beat, 0.8, 16, { eyes: 'happy', mouth: 'shout', arms: Math.floor(lt * 130 / 60) % 2 ? ['high', 'hip'] : ['hip', 'high'], lean: Math.sin(lt * 6.8) * 0.14, blush: 0.5 });
  cbNotes(540, 700, lt, 6, '#ff3d9a');
  fvTitle('BAILE FUNK', null, lt, cue(p, 'baile') - 0.1, 0, '#ff3d9a', '#fff', 120);
});
// 21 "Esse som nasceu em favelas como a sua, e hoje toca no mundo inteiro pelo Spotify": notes fly from the hill around the globe
scene('spotify', { z1: 1.0, z2: 1.2, ty: 980 }, (p, lt) => {
  const th = cue(p, 'hoje');
  if (lt < th - 0.05) {
    setFavela(lt, { sky: 'night', seed: 'rocA' });
    cbDiscoLights(lt, 80);
    for (let i = 0; i < 12; i++) { const u = mod(lt * 0.7 + i / 12, 1); ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 2); cbText(i % 2 ? '♪' : '♫', 540 + Math.sin(u * 7 + i) * 300, 1000 - u * 700, 70 + (i % 3) * 14, { color: ['#ff3d9a', '#3dd6ff', '#ffe03d'][i % 3], stroke: 8 }); ctx.restore(); }
    focusAt(540, 800, 200, 'notes');
    label('NASCEU AQUI', 540, 380, 56, cardIn(lt, cue(p, 'nasceu') - 0.1), '#ff3d9a', '#fff', -0.04);
  } else {
    const l2 = lt - th;
    setSpace(l2);
    cbGlobe(540, 1000, 380, -43 + l2 * 60, 10);
    focusAt(540, 1000, 300, 'globe2');
    for (let i = 0; i < 10; i++) { const a = l2 * 1.4 + i * TAU / 10; ctx.save(); ctx.globalAlpha = 0.9; cbText(i % 2 ? '♪' : '♫', 540 + Math.cos(a) * 470, 1000 + Math.sin(a) * 200, 66, { color: ['#1ed760', '#ffe03d', '#ff3d9a'][i % 3], stroke: 8 }); ctx.restore(); }
    cbMusicApp(830, 760, 1.35, l2);
    label('NO MUNDO INTEIRO', 540, 380, 54, cardIn(l2, 0.05), '#1ed760', '#121212', -0.04);
  }
});
// 22 "Em 1996, o Michael Jackson gravou um clipe numa favela aqui do lado": the calendar flips to 1996, a camera rolls, a dancer in a hat
scene('mj', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setStreetClose(lt, { seed: 'rowG' });
  const tc = cue(p, 'Michael') - 0.1;
  if (lt < tc) { setCard('#ffe0b8'); const f = clamp(lt / 0.8), yr = Math.round(lerp(2026, 1996, EZ.o3(f))); cbCalendar(540, 960, 1.0, yr, { month: 'ANO', head: '#e0403a', flip: mod(f * 6, 1) * (f < 1), rot: wig(lt, 3, 0.03) }); focusAt(540, 960, 240, 'cal'); }
  else {
    const l2 = lt - tc;
    ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 900, 500, '#fff3c4', 0.45); ctx.restore();
    cbMovieCam(230, FEET + 80, 0.8, l2);
    cbDancer(640, FEET + 80, 0.9, l2);
    focusAt(640, 880, 180, 'dancer');
    label('CLIPE', 540, 380, 64, cardIn(l2, cue(p, 'clipe') - tc - 0.1), '#fff', CB.line, -0.04);
    label('AQUI DO LADO', 540, 520, 44, cardIn(l2, cue(p, 'aqui') - tc - 0.1), '#ffd23f', CB.line, 0.04);
  }
});
// 23 "Hoje, turista paga uns 150 reais pra andar nas suas ruas": tourists in sun hats pay the guide, cameras flash
scene('tourists', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setStreetClose(lt, { seed: 'rowH' });
  const walk = runX(lt, -80, 40, 1.6);
  let gMid = null;
  [[200, 0], [370, 1], [540, 2]].forEach(([x, i], k) => { const g = personAt(x + walk, FEET + 120 + walkY(lt + k * 0.3, 2, 12), 0.72, TUR(i, { eyes: 'happy', mouth: 'grin', arms: k === 1 ? ['front', 'wave'] : ['front', 'down'], key: 'tur' + k, focus: undefined })); if (k === 1) gMid = g; cbSunHat(g); cbCamera(g.head[0], g.chest + 30, 0.35, { flash: Math.floor(lt * 3 + k) % 4 === 0 ? 1 : 0 }); });
  const gd = personAt(790, FEET + 120, 0.75, VIZ(4, { eyes: 'happy', mouth: 'grin', arms: ['point', 'reach'], key: 'guia', focus: undefined }));
  focusAt((gMid.head[0] + gd.head[0]) / 2, gd.head[1], gd.r * 1.6, 'grp');
  cbShape(cbP.rr(gd.head[0] - 60, gd.chest - 20, 120, 60, 8), '#ffd23f', { flat: true, shade: 0, lw: 4 }); ctx.save(); cbText('GUIA', gd.head[0], gd.chest + 20, 30, { color: CB.line, stroke: 0 }); ctx.restore();
  const t1 = cue(p, '150');
  if (lt > t1 - 0.1) { const u = clamp((lt - t1 + 0.1) / 0.5); cbRealFan(lerp(560, 720, u), lerp(1000, 960, u), 0.8, 3, 50, 1, -0.2); }
  cbDefer(() => cbMoneyCounter(540, 470, 0.8, 150, cardIn(lt, t1 - 0.2), { count: clamp((lt - t1 + 0.2) / 0.5), size: 100, bg: '#e0403a' }));
  label('TOUR PAGO', 540, 620, 44, cardIn(lt, cue(p, 'turista') - 0.1), '#fff', CB.line, 0.04);
});
// 24 "Você anda de graça": Kauã kicks a ball up the same street, GRÁTIS stamps in
scene('free', { z1: 1.0, z2: 1.25, ty: 980 }, (p, lt) => {
  setStreetClose(lt, { seed: 'rowH' });
  const x = runX(lt, 380, 600, 1.2);
  const g = kaua(x, FEET + 120 + walkY(lt, 2.4, 20), 0.85, 16, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'down'], blush: 0.4, capDir: 0 });
  void g;
  const bt = mod(lt * 1.2, 1); cbBall(x + 170, FEET + 60 - Math.abs(Math.sin(bt * Math.PI)) * 220, 46, lt * 8);
  cbDefer(() => cbStamp('GRÁTIS', 540, 520, 120, clamp((lt - cue(p, 'graça') + 0.15) / 0.25), '#2fbf71', -0.12));
});
// 25 OUTRO: the globe spins again, the pin lifts off, "Onde você vai nascer da próxima vez?"
scene('outro', { fixed: true }, (p, lt) => {
  // the series' loop: the globe spins again under the fixed pin (tick-tick), "ONDE VOCÊ VAI NASCER DA PRÓXIMA VEZ?"
  const s = lt < 0.38 ? 1.9 - 0.9 * pw4(lt / 0.38) : 1 + 0.08 * sio(clamp((lt - 0.4) / 1.2));
  ctx.save(); ctx.translate(540, 960); ctx.scale(s, s); ctx.translate(-540, -960);
  opBg(9);
  opGlobe(-RIO[0] + 220 * lt, -10, 380, 0, 0);
  const fl = opFlick(OUT_TICKS, lt);
  opPin(540, 869 - Math.abs(fl) * 0.25, fl * 0.45);
  opTitle(lt, { s: 1.2 - 0.2 * EZ.back(clamp(lt / 0.4)), y: -40 * (1 - EZ.back(clamp(lt / 0.4))), a: 1 }, 'DA PRÓXIMA VEZ?');
  ctx.restore();
});
const OUT_TICKS = (() => { const th = (t) => -900 * (t / 3.2), r = []; let last = Math.floor(th(0) / 30); for (let t = 0; t < 4; t += 1 / 600) { const c = Math.floor(th(t) / 30); if (c !== last) { last = c; r.push(t); } } return r; })();
