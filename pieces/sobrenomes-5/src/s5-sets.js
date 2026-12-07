// =====================================================================
//  SETS of «Sobrenomes 5» — every place is NEW (none of the village square, kitchen, alley, pigsty, barn, wall walk,
//  throne room… of the earlier parts). Each set is built in layers for depth: sky/back wall → far silhouettes with
//  haze → the middle ground → the floor with texture and contact shadows → framing things in the foreground, plus
//  its own light (glow, rays) and moving ambience (embers, dust, fireflies, steam, leaves).
// =====================================================================
const S5 = {};
function s5Grad(stops, y0 = -700, y1 = 1400) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(-900, -900, W + 1800, H + 1800); }
function s5Haze(y, h, c = '#ffffff', a = 0.35) { const g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, c); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(-900, y - h, W + 1800, h); ctx.restore(); }
function s5Ground(y, c1, c2, o = {}) { const g = ctx.createLinearGradient(0, y, 0, H + 400); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-900, y, W + 1800, H + 900); cbLine([[-900, y], [W + 900, y]], { w: 6 });
  const R = RNG('gr' + y + c1);
  if (o.grass) { ctx.save(); for (let i = 0; i < 90; i++) { const x = R.r(-500, W + 500), yy = y + R.r(10, 700), s = 0.6 + (yy - y) / 700; ctx.globalAlpha = 0.55; cbLine([[x, yy], [x - 6 * s, yy - 22 * s]], { w: 4, c: o.grass }); cbLine([[x + 8 * s, yy], [x + 12 * s, yy - 18 * s]], { w: 4, c: o.grass }); } ctx.restore(); }
  if (o.stones) { ctx.save(); ctx.globalAlpha = 0.5; for (let r = 0; r < 9; r++) { const yy = y + 20 + r * r * 9 + r * 20, hh = 18 + r * 6; for (let c = -8; c < 16; c++) { const w = 70 + r * 16; cbShape(cbP.rr(c * w + (r % 2) * w / 2 + R.r(-6, 6), yy, w - 8, hh, hh / 2), o.stones, { flat: true, shade: 0, lw: 2.5 }); } } ctx.restore(); }
  if (o.planks) { ctx.save(); ctx.globalAlpha = 0.3; ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 4; for (let k = -14; k <= 14; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 95, y); ctx.lineTo(540 + k * 340, H + 400); ctx.stroke(); } for (let r = 1; r < 8; r++) { const yy = y + r * r * 14; for (let k = -10; k < 14; k++) if ((k + r) % 3 === 0) { ctx.beginPath(); ctx.moveTo(540 + k * (95 + r * 30), yy); ctx.lineTo(540 + k * (95 + r * 30), yy + 10 + r * 6); ctx.stroke(); } } ctx.restore(); }
  if (o.tiles) { ctx.save(); ctx.globalAlpha = 0.28; ctx.strokeStyle = o.tiles; ctx.lineWidth = 4; for (let k = -14; k <= 14; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 80, y); ctx.lineTo(540 + k * 300, H + 400); ctx.stroke(); } for (let r = 1; r < 12; r++) { const yy = y + r * r * 8; ctx.beginPath(); ctx.moveTo(-900, yy); ctx.lineTo(W + 900, yy); ctx.stroke(); } ctx.restore(); }
  if (o.pebbles) { ctx.save(); for (let i = 0; i < 40; i++) { const x = R.r(-400, W + 400), yy = y + R.r(20, 600); ctx.globalAlpha = 0.5; cbShape(cbP.ell(x, yy, R.r(6, 16), R.r(4, 9)), o.pebbles, { flat: true, shade: 0, lw: 2 }); } ctx.restore(); }
}
// moving ambience
function s5Embers(lt, x, y, w = 300, n = 14, c = '#ffb43a') { const R = RNG('em' + x); for (let i = 0; i < n; i++) { const u = mod(lt * R.r(0.3, 0.6) + i / n, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; cbShape(cbP.ell(x + R.r(-w / 2, w / 2) + Math.sin(u * 8 + i) * 30, y - u * 700, 6, 6), c, { flat: true, shade: 0, line: false }); ctx.restore(); } }
function s5Dust(lt, x0, x1, y0, y1, n = 20, c = '#fff6d0') { const R = RNG('du' + x0 + y0); for (let i = 0; i < n; i++) { const x = R.r(x0, x1) + Math.sin(lt * 0.7 + i) * 30, y = R.r(y0, y1) + Math.cos(lt * 0.5 + i * 2) * 30; ctx.save(); ctx.globalAlpha = 0.35 + 0.35 * Math.sin(lt * 2 + i); cbShape(cbP.ell(x, y, 4, 4), c, { flat: true, shade: 0, line: false }); ctx.restore(); } }
function s5Fireflies(lt, n = 16, y0 = 500, y1 = 1300) { const R = RNG('ff'); for (let i = 0; i < n; i++) { const x = R.r(-100, W + 100) + Math.sin(lt * 0.8 + i) * 60, y = R.r(y0, y1) + Math.cos(lt * 0.6 + i * 3) * 40, a = 0.5 + 0.5 * Math.sin(lt * 4 + i * 2); cbGlow(x, y, 40, '#fff2a0', 0.5 * a); cbShape(cbP.ell(x, y, 5, 5), '#fffbd0', { flat: true, shade: 0, line: false }); } }
function s5Leaves(lt, n = 10, c = ['#6fb43a', '#e0a42a', '#c4553a']) { const R = RNG('fl'); for (let i = 0; i < n; i++) { const u = mod(lt * R.r(0.08, 0.16) + i / n, 1), x = R.r(-200, W + 200) + Math.sin(u * 9 + i) * 80, y = -300 + u * 2200; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 12 + i); cbShape(cbP.ell(0, 0, 18, 8), c[i % c.length], { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } }
function s5Smoke(x, y, lt, n = 6, s = 1, c = '#ffffff', a = 0.5) { for (let i = 0; i < n; i++) { const u = mod(lt * 0.35 + i / n, 1); ctx.save(); ctx.globalAlpha = a * Math.sin(u * Math.PI); cbShape(cbP.ell(x + Math.sin(u * 5 + i) * 40 * s + u * 80 * s, y - u * 500 * s, (30 + u * 60) * s, (24 + u * 40) * s), c, { flat: true, shade: 0, line: false }); ctx.restore(); } }
function s5Clouds(lt, y, n = 4, a = 0.85) { const R = RNG('c5' + y); for (let i = 0; i < n; i++) { const x = mod(R.r(0, 1600) + lt * R.r(8, 20), 1900) - 400, yy = y + R.r(-80, 80), s = R.r(0.7, 1.2); ctx.save(); ctx.globalAlpha = a; for (const [dx, dy, r] of [[0, 0, 70], [70, -30, 80], [150, 0, 66], [75, 20, 60]]) cbShape(cbP.ell(x + dx * s, yy + dy * s, r * s, r * 0.7 * s), '#ffffff', { flat: true, shade: 0, line: false }); ctx.restore(); } }
// framing in the very front (drawn last by the set's caller with s5Front)
function s5FrontLeaves(sd, y, s = 1, c = '#3f7f2c') { ctx.save(); ctx.translate(sd < 0 ? -60 : W + 60, y); ctx.scale(sd * s, s); for (let i = 0; i < 7; i++) { ctx.save(); ctx.rotate(-0.9 + i * 0.28); cbShape(cbP.ell(130, 0, 150, 46), i % 2 ? c : cbTone(c, 0.15), { bb: [-46, 46], shade: 6, lw: 5 }); cbLine([[10, 0], [260, 0]], { w: 3, c: cbTone(c, -0.3) }); ctx.restore(); } ctx.restore(); }
function s5Torch(x, y, lt, s = 1, seed = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbGlow(0, -140, 340, '#ffb84a', 0.45 + 0.08 * Math.sin(lt * 13 + seed)); cbShape(cbP.poly([[-16, 0], [16, 0], [26, -110], [-26, -110]]), '#6a3a1e', { bb: [-110, 0], shade: 5, lw: 4 }); cbShape(cbP.rr(-32, -130, 64, 28, 8), '#5d5f66', { flat: true, shade: 0, lw: 4 }); cbFlame(0, -130, 0.75, 1, Math.sin(lt * 7 + seed) * 0.25, seed); ctx.restore(); }
function s5Brazier(x, y, lt, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 150, 26, 0.35); cbGlow(0, -200, 520, '#ff9a3a', 0.5 + 0.06 * Math.sin(lt * 11));
  for (const sd of [-1, 1]) cbLine([[sd * 40, 0], [sd * 70, -120]], { w: 12, c: '#3a3a44' }); cbShape(cbP.smooth([[-130, -170], [130, -170], [90, -100], [-90, -100]]), '#4a4a58', { bb: [-170, -100], shade: 6, lw: 5 });
  for (let i = 0; i < 3; i++) cbFlame(-60 + i * 60, -165, 0.9 - (i % 2) * 0.2, 1, Math.sin(lt * 6 + i) * 0.25, i); s5Embers(lt, 0, -200, 160, 10); ctx.restore(); }
function s5Fence(y, x0, x1, c = '#a8743f', h = 160, gap = 110) { for (let x = x0; x <= x1; x += gap) cbShape(cbP.rr(x - 13, y - h, 26, h + 10, [12, 12, 2, 2]), c, { bb: [y - h, y], shade: 5, lw: 4.5 }); for (const yy of [y - h * 0.75, y - h * 0.35]) cbShape(cbP.rr(x0 - 20, yy, x1 - x0 + 40, 20, 8), cbTone(c, 0.08), { flat: true, shade: 0, lw: 4 }); }
function s5Stars(n = 70, a = 1) { const R = RNG('s5st'); for (let i = 0; i < n; i++) { ctx.save(); ctx.globalAlpha = a * (0.35 + 0.55 * Math.abs(Math.sin(TT * 1.7 + i))); cbSparkle(R.r(-300, W + 300), R.r(-500, 820), R.r(6, 14)); ctx.restore(); } }
function s5Moon(x, y, r = 80) { cbGlow(x, y, r * 4, '#fff6d0', 0.4); cbShape(cbP.ell(x, y, r, r), '#fff6d0', { flat: true, shade: 0, lw: 4 }); for (const [dx, dy, rr] of [[-22, -18, 16], [24, 20, 11], [10, -34, 8]]) cbShape(cbP.ell(x + dx, y + dy, rr, rr), '#efe2b0', { flat: true, shade: 0, line: false }); }
function s5Sun(x, y, r, lt, c = '#ffd27a') { cbGlow(x, y, r * 5, c, 0.6); cbRays(x, y, r * 8, r * 10, 0.25, 0.12); cbShape(cbP.ell(x, y, r, r), c, { flat: true, shade: 0, line: false }); }
// stone wall blocks
function s5Blocks(x, y, w, h, c = '#8a8a98', o = {}) { cbShape(cbP.rr(x, y, w, h, o.r ?? 4), c, { bb: [y, y + h], shade: 10, lw: 6 }); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.globalAlpha = 0.45; const bh = o.bh || 60, bw = o.bw || 120; for (let r = 0; r * bh < h; r++) for (let k = -1; k * bw < w + bw; k++) cbShape(cbP.rr(x + k * bw + (r % 2) * bw / 2 + 4, y + r * bh + 4, bw - 8, bh - 8, 10), cbTone(c, (r * 7 + k * 3) % 3 === 0 ? -0.08 : 0.05), { flat: true, shade: 0, lw: 2.5, line: cbTone(c, -0.35) }); ctx.restore(); }
function s5Merlons(x0, x1, y, c = '#8a8a98', mw = 90, mh = 90) { for (let x = x0; x < x1; x += mw * 1.8) s5Blocks(x, y - mh, mw, mh + 8, c, { bh: 45, bw: 90 }); }

// ---------------------------------------------------------------- 1 the tower top of Faria castle, by night (k = dawn 0..1)
function setTowerTop(lt, dawn = 0) {
  if (dawn <= 0) s5Grad(['#0b1030', '#1d2458', '#3a3a7a']); else s5Grad([cbMix('#0b1030', '#4a6ab8', dawn), cbMix('#1d2458', '#ff9a6a', dawn), cbMix('#3a3a7a', '#ffd6a0', dawn)]);
  s5Stars(70, 1 - dawn); if (dawn < 0.6) s5Moon(870, 200, 70); if (dawn > 0) s5Sun(300, 1080 - 240 * dawn, 90, lt, '#ffd88a');
  // the valley far below: hills, a lit village, a river
  cbShape(cbP.smooth([[-700, 1150], [-100, 960], [400, 1010], [900, 930], [1800, 1100], [1800, 1500], [-700, 1500]]), cbMix('#1f2a4a', '#7a8a6a', dawn), { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.smooth([[-700, 1180], [200, 1060], [700, 1100], [1800, 1060], [1800, 1500], [-700, 1500]]), cbMix('#2a3458', '#8fa070', dawn), { flat: true, shade: 0, lw: 4 });
  const R = RNG('vl'); for (let i = 0; i < 22; i++) { const x = R.r(-200, W + 200), y = R.r(1080, 1150); cbShape(cbP.rr(x, y - 22, 28, 22, 3), cbMix('#3a3a5a', '#e8d8c0', dawn), { flat: true, shade: 0, lw: 2 }); if (dawn < 0.7) cbGlow(x + 14, y - 10, 26, '#ffd27a', 0.8 * (1 - dawn)); }
  s5Haze(1150, 220, dawn > 0 ? '#ffd6a0' : '#5a6aa8', 0.35);
  // the parapet: merlons left and right, flagpole
  s5Blocks(-900, 1150, W + 1800, 600, cbMix('#4a4a62', '#a89a8a', dawn), { bh: 70, bw: 140 });
  s5Merlons(-300, 160, 1150, cbMix('#4a4a62', '#a89a8a', dawn), 110, 120); s5Merlons(900, 1500, 1150, cbMix('#4a4a62', '#a89a8a', dawn), 110, 120);
  cbLine([[980, 1150], [980, 380]], { w: 12, c: '#5a3a26' }); const f = (k) => Math.sin(lt * 5 + k) * 14; cbShape(() => { ctx.moveTo(986, 390); ctx.lineTo(1180, 400 + f(1)); ctx.lineTo(1150, 470 + f(2)); ctx.lineTo(1180, 540 + f(3)); ctx.lineTo(986, 540); ctx.closePath(); }, '#c4302a', { flat: true, shade: 0, lw: 5 });
  s5Ground(1250, cbMix('#5a5a70', '#b8a898', dawn), cbMix('#2a2a3a', '#7a6a5a', dawn), { stones: cbMix('#6a6a80', '#c8b8a8', dawn) });
  s5Torch(120, 1260, lt, 1.0, 1); s5Torch(960, 1260, lt, 1.0, 2);
}
// ---------------------------------------------------------------- 2 Faria castle on its green hill, seen from the road
function setCastleHill(lt, dawn = 1) {
  s5Grad(['#5aa8e8', '#bfe6ff', '#ffe8c0']); s5Sun(880, 330, 80, lt, '#fff0b0'); s5Clouds(lt, 360, 4);
  svHills(1000, { c1: '#9ccf7a', c2: '#7fb064' });
  // the hill and the castle on top
  cbShape(cbP.smooth([[-200, 1250], [200, 880], [540, 800], [880, 880], [1280, 1250]]), '#6faa4a', { bb: [800, 1250], shade: 14, lw: 6 });
  ctx.save(); ctx.translate(540, 840); ctx.scale(0.95, 0.95);
  s5Blocks(-280, -260, 560, 260, '#d8ccb4', { bh: 44, bw: 88 }); for (const x of [-330, 230]) { s5Blocks(x, -420, 100, 420, '#e2d6be', { bh: 44, bw: 88 }); cbShape(cbP.poly([[x - 16, -420], [x + 50, -520], [x + 116, -420]]), '#c4553a', { bb: [-520, -420], shade: 6, lw: 5 }); }
  s5Blocks(-80, -520, 160, 520, '#ece0c8', { bh: 44, bw: 80 }); s5Merlons(-90, 100, -520, '#ece0c8', 40, 46);
  cbShape(cbP.rr(-50, -130, 100, 130, [50, 50, 0, 0]), '#3a2a20', { flat: true, shade: 0, lw: 5 }); for (const x of [-150, 150]) cbShape(cbP.rr(x - 14, -200, 28, 60, [14, 14, 0, 0]), '#2a2030', { flat: true, shade: 0, lw: 4 });
  cbLine([[0, -566], [0, -700]], { w: 8, c: '#5a3a26' }); cbShape(() => { const f = (k) => Math.sin(lt * 5 + k) * 8; ctx.moveTo(4, -700); ctx.lineTo(120, -690 + f(1)); ctx.lineTo(100, -650 + f(2)); ctx.lineTo(120, -610 + f(3)); ctx.lineTo(4, -615); ctx.closePath(); }, '#c4302a', { flat: true, shade: 0, lw: 4 });
  ctx.restore();
  // a winding road up the hill
  cbShape(cbP.smooth([[500, 840], [560, 840], [700, 1000], [620, 1150], [760, 1400], [540, 1400], [470, 1150], [560, 1000]]), '#e8d2a0', { flat: true, shade: 0, lw: 4 });
  for (const [x, y, s] of [[110, 1180, 0.8], [960, 1160, 0.9], [300, 1060, 0.5]]) svTree(x, y, s, 'ch' + x);
  s5Ground(1300, '#7fbf4a', '#5f9a3a', { grass: '#4f8a2f' });
}
// ---------------------------------------------------------------- 3 the countryside with huge farms… and Coutinho's tiny plot
function setFarmland(lt) {
  s5Grad(['#6ab8f0', '#d8f2ff']); s5Sun(220, 280, 70, lt, '#fff2b0'); s5Clouds(lt, 300, 5);
  // patchwork fields on the far hills
  const cols = ['#a8d06a', '#d8c060', '#8fc05a', '#c8a848', '#9cd07a'];
  for (let r = 0; r < 3; r++) for (let c = -2; c < 7; c++) cbShape(cbP.poly([[c * 260 - 80 + r * 60, 880 + r * 90], [c * 260 + 180 + r * 60, 880 + r * 90], [c * 260 + 200 + r * 80, 970 + r * 100], [c * 260 - 70 + r * 80, 970 + r * 100]]), cols[(r * 3 + c + 9) % 5], { flat: true, shade: 0, lw: 3 });
  s5Haze(980, 140, '#ffffff', 0.4);
  // a big manor far left, a red barn far right
  svHouse(-120, 1060, 380, 300, { wall: '#fbf5ea', barra: '#2f6fb3' }); ctx.save(); ctx.translate(900, 1080); cbShape(cbP.rr(-110, -170, 220, 170, 4), '#c4302a', { bb: [-170, 0], shade: 8, lw: 5 }); cbShape(cbP.poly([[-130, -170], [0, -260], [130, -170]]), '#6a3a2a', { flat: true, shade: 0, lw: 5 }); ctx.restore();
  s5Ground(1150, '#8fcf5a', '#5f9a3a', { grass: '#4f8a2f', pebbles: '#a89a7a' });
  s5Fence(1200, -300, 160, '#c8a46a', 120, 120); s5Fence(1200, 920, 1400, '#c8a46a', 120, 120);
  s5Leaves(lt, 6, ['#9be37a', '#ffd23f']);
}
// ---------------------------------------------------------------- 4 a modern Brazilian street (asphalt, kerb, colourful houses, wires, a palm)
function setModernStreet(lt, o = {}) {
  s5Grad(['#58b4f0', '#cdefff']); s5Clouds(lt, 300, 3);
  const cols = ['#ffd36a', '#7fd0c0', '#ff9f8a', '#b8a8ff', '#9be37a', '#ffb0c8'];
  for (let i = 0; i < 6; i++) { const x = -360 + i * 330, h = 520 + (i % 3) * 120, c = cols[i];
    cbShape(cbP.rr(x, 1180 - h, 320, h, 4), c, { bb: [1180 - h, 1180], shade: 12, lw: 6 }); cbShape(cbP.rr(x - 10, 1180 - h - 24, 340, 30, 6), cbTone(c, -0.25), { flat: true, shade: 0, lw: 5 });
    for (let r = 0; r < 2; r++) { cbShape(cbP.rr(x + 40, 1180 - h + 60 + r * 200, 100, 120, 6), '#bfe6ff', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(x + 180, 1180 - h + 60 + r * 200, 100, 120, 6), '#bfe6ff', { flat: true, shade: 0, lw: 5 }); cbLine([[x + 30, 1180 - h + 190 + r * 200], [x + 150, 1180 - h + 190 + r * 200]], { w: 8, c: '#ffffff' }); }
    cbShape(cbP.rr(x + 110, 1000, 100, 180, [6, 6, 0, 0]), cbTone(c, -0.4), { flat: true, shade: 0, lw: 5 });
    if (i === 2) { cbShape(cbP.rr(x + 20, 940, 280, 50, 8), '#2f6fb3', { flat: true, shade: 0, lw: 4 }); cbText(o.shop || 'PADARIA', x + 160, 978, 34, { color: '#ffffff', stroke: 0 }); } }
  // wires and a lamp post
  ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = '#2b2b30'; for (const dy of [0, 26, 50]) { ctx.beginPath(); ctx.moveTo(-300, 520 + dy); ctx.quadraticCurveTo(540, 640 + dy, 1400, 520 + dy); ctx.stroke(); } ctx.restore();
  cbLine([[60, 1240], [60, 560]], { w: 16, c: '#5d5f66' }); cbLine([[60, 580], [160, 560]], { w: 10, c: '#5d5f66' }); cbShape(cbP.rr(140, 560, 70, 26, 8), '#ffe8a0', { flat: true, shade: 0, lw: 4 });
  // pavement + kerb + asphalt with lane marks
  cbShape(cbP.rr(-900, 1180, W + 1800, 70, 0), '#d8d0c4', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-900, 1240, W + 1800, 26, 0), '#bab2a6', { flat: true, shade: 0, lw: 4 });
  s5Ground(1266, '#5a5d66', '#3a3c44'); for (let i = -3; i < 8; i++) cbShape(cbP.rr(i * 260 + mod(o.roll || 0, 260), 1560, 150, 22, 6), '#ffffff', { flat: true, shade: 0, line: false });
}
// ---------------------------------------------------------------- 5 the motte: a wooden keep on a little earth mound, a palisade, a moat
function setMotte(lt) {
  s5Grad(['#7ab8e8', '#e6f4ff']); s5Clouds(lt, 260, 4); svHills(1020, { c1: '#b8d88a', c2: '#98c070' });
  cbShape(cbP.smooth([[80, 1200], [300, 880], [540, 820], [780, 880], [1000, 1200]]), '#8a6a3a', { bb: [820, 1200], shade: 16, lw: 6 });
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 6; i++) cbLine([[260 + i * 90, 1150], [330 + i * 70, 900]], { w: 4, c: '#6a4a26' }); ctx.restore();
  ctx.save(); ctx.translate(540, 840); cbShape(cbP.rr(-130, -300, 260, 300, 4), '#b07a4a', { bb: [-300, 0], shade: 10, lw: 6 }); for (let i = -5; i <= 5; i++) cbLine([[i * 24, -296], [i * 24, -4]], { w: 3, c: 'rgba(60,30,10,0.4)' });
  cbShape(cbP.poly([[-160, -300], [0, -440], [160, -300]]), '#7a4a2a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-30, -200, 60, 80, [30, 30, 0, 0]), '#3a2418', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  for (let x = 120; x < 980; x += 44) { const y = 1160 + Math.sin(x) * 6; cbShape(cbP.poly([[x - 20, y], [x - 20, y - 150], [x, y - 190], [x + 20, y - 150], [x + 20, y]]), '#a8743f', { bb: [y - 190, y], shade: 4, lw: 4 }); }
  cbShape(cbP.rr(-900, 1220, W + 1800, 60, 0), '#5aa8d0', { flat: true, shade: 0, lw: 4 });
  s5Ground(1280, '#9ccf6a', '#6faa4a', { grass: '#4f8a2f' });
}
// ---------------------------------------------------------------- 6 a spice bazaar: striped awnings, mounds of spices in baskets, hanging lanterns
function setBazaar(lt) {
  s5Grad(['#ffb86a', '#ffe0a8', '#f6d0a0']); s5Sun(540, 380, 90, lt, '#fff0b0');
  // arches far behind
  for (let i = -1; i < 5; i++) { const x = i * 280 - 40; cbShape(cbP.rr(x, 600, 260, 600, 4), '#e8c898', { bb: [600, 1200], shade: 8, lw: 5 }); cbShape(cbP.rr(x + 50, 720, 160, 480, [80, 80, 0, 0]), '#a8643a', { flat: true, shade: 0, lw: 5 }); }
  s5Haze(1200, 300, '#ffd6a0', 0.45);
  // awnings
  for (const [x, c] of [[-60, '#c4302a'], [380, '#2f6fb3'], [820, '#3f8f5a']]) { ctx.save(); ctx.translate(x, 760); const sw = Math.sin(lt * 2 + x) * 6; cbShape(cbP.poly([[-20, 0], [440, 0], [470, 140 + sw], [-50, 140 + sw]]), c, { bb: [0, 140], shade: 8, lw: 5 }); ctx.save(); ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(440, 0); ctx.lineTo(470, 140 + sw); ctx.lineTo(-50, 140 + sw); ctx.clip(); for (let k = 0; k < 9; k++) ctx.fillStyle = '#fff4dc', ctx.fillRect(-40 + k * 110, 0, 50, 200); ctx.restore(); for (let k = 0; k < 9; k++) cbShape(cbP.ell(-40 + k * 60, 145 + sw, 30, 18), k % 2 ? c : '#fff4dc', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  for (const x of [200, 640, 1000]) { cbLine([[x, 900], [x, 980]], { w: 4 }); s3Lantern(x, 1030, 0.7, lt); }
  s5Ground(1260, '#e8c890', '#c8a060', { stones: '#d8b070' });
  s5Dust(lt, 0, W, 500, 1300, 24, '#fff2c0');
}
// spice baskets in a row (front of the stall)
function s5SpiceRow(y, lt) { const C = ['#c4302a', '#e0a42a', '#ffd23f', '#7a4a2a', '#3f8f5a', '#e86a2a']; for (let i = 0; i < 6; i++) { const x = 80 + i * 185; cbFloorShadow(x, y, 100, 18, 0.3); cbShape(cbP.smooth([[x - 85, y - 120], [x + 85, y - 120], [x + 70, y], [x - 70, y]]), '#b8844a', { bb: [y - 120, y], shade: 8, lw: 5 }); for (let k = 0; k < 3; k++) cbLine([[x - 78, y - 90 + k * 30], [x + 78, y - 90 + k * 30]], { w: 3, c: 'rgba(80,40,10,0.4)' }); cbShape(cbP.smooth([[x - 80, y - 118], [x - 40, y - 190], [x, y - 210], [x + 40, y - 190], [x + 80, y - 118]]), C[i], { bb: [y - 210, y - 118], shade: 10, lw: 5 }); ctx.save(); ctx.globalAlpha = 0.5; const R = RNG('sp' + i); for (let k = 0; k < 10; k++) cbShape(cbP.ell(x + R.r(-55, 55), y - R.r(130, 190), 4, 4), cbTone(C[i], -0.3), { flat: true, shade: 0, line: false }); ctx.restore(); } }
// ---------------------------------------------------------------- 7 a modern flat: big mirror, sofa, a window over the city at night with neon
function setFlatNight(lt) {
  s5Grad(['#2a2450', '#3a2a5a']); cbShape(cbP.rr(560, 260, 460, 560, 8), '#0e1430', { flat: true, shade: 0, lw: 7 }); ctx.save(); ctx.beginPath(); ctx.rect(570, 270, 440, 540); ctx.clip(); s5Stars(30); for (let i = 0; i < 7; i++) { const x = 560 + i * 70, h = 160 + (i * 73) % 220; cbShape(cbP.rr(x, 810 - h, 60, h, 2), '#1a2048', { flat: true, shade: 0, lw: 2 }); for (let k = 0; k < 6; k++) if ((i + k) % 3) cbShape(cbP.rr(x + 10 + (k % 2) * 24, 820 - h + 20 + Math.floor(k / 2) * 40, 14, 18, 2), '#ffd27a', { flat: true, shade: 0, line: false }); } ctx.restore(); cbLine([[790, 260], [790, 820]], { w: 7 });
  cbGlow(300, 520, 420, '#ff4fd8', 0.25); cbShape(cbP.rr(140, 360, 320, 90, 45), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 10, line: '#ff6fe0' }); cbText('GOLD', 300, 425, 62, { color: '#ffd23f', stroke: 0 });
  s5Ground(1260, '#4a3a6a', '#2a1f40', { planks: true }); cbShape(cbP.ell(540, 1520, 460, 90), '#c4302a', { flat: true, shade: 0, lw: 5 });
}
// ---------------------------------------------------------------- 8 Toledo by night: the walled city on its hill, the cathedral spire, the old gate
function setToledoGate(lt) {
  s5Grad(['#101436', '#2a2a5e', '#4a3a6a']); s5Stars(80); s5Moon(220, 230, 66);
  ctx.save(); ctx.globalAlpha = 0.9; cbShape(cbP.smooth([[-300, 1000], [100, 760], [600, 700], [1000, 760], [1400, 1000], [1400, 1200], [-300, 1200]]), '#2a2a48', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  for (let i = 0; i < 16; i++) { const x = -100 + i * 85, h = 90 + (i * 37) % 110; cbShape(cbP.rr(x, 840 - h + Math.abs(i - 8) * 14, 70, h, 2), '#3a3658', { flat: true, shade: 0, lw: 3 }); if (i % 3) cbShape(cbP.rr(x + 25, 860 - h + Math.abs(i - 8) * 14, 14, 18, 3), '#ffd27a', { flat: true, shade: 0, line: false }); }
  cbShape(cbP.rr(660, 520, 70, 260, 2), '#3a3658', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.poly([[650, 520], [695, 380], [740, 520]]), '#3a3658', { flat: true, shade: 0, lw: 3 });
  // the city wall and the horseshoe gate
  s5Blocks(-900, 900, W + 1800, 500, '#8a7a6a', { bh: 60, bw: 120 }); s5Merlons(-900, 2000, 900, '#8a7a6a', 70, 70);
  cbShape(() => { ctx.moveTo(360, 1400); ctx.lineTo(360, 1100); ctx.arc(540, 1080, 190, Math.PI * 0.92, Math.PI * 2.08); ctx.lineTo(720, 1400); ctx.closePath(); }, '#1a1424', { flat: true, shade: 0, lw: 7 });
  ctx.save(); ctx.beginPath(); ctx.moveTo(360, 1400); ctx.lineTo(360, 1100); ctx.arc(540, 1080, 190, Math.PI * 0.92, Math.PI * 2.08); ctx.lineTo(720, 1400); ctx.clip(); cbGlow(540, 1300, 300, '#ffb84a', 0.35); ctx.restore();
  for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI; cbShape(cbP.rr(540 + Math.cos(a) * 205 - 20, 1080 + Math.sin(a) * 205 - 14, 40, 28, 6), i % 2 ? '#c8b8a0' : '#a8643a', { flat: true, shade: 0, lw: 3 }); }
  s5Torch(280, 1180, lt, 0.9, 3); s5Torch(800, 1180, lt, 0.9, 4);
  s5Ground(1400, '#5a5068', '#2e2a3a', { stones: '#6a6078' });
}
// ---------------------------------------------------------------- 9 a Brazilian family dining room: printed tablecloth, a fruit bowl, the saint's picture, a ceiling fan
function setDining(lt) {
  s5Grad(['#f6e2c0', '#efcf9a']); ctx.save(); ctx.globalAlpha = 0.18; for (let i = -10; i < 20; i++) cbShape(cbP.rr(i * 90, -700, 40, 2200, 0), '#c88a4a', { flat: true, shade: 0, line: false }); ctx.restore();
  cbShape(cbP.rr(-900, 1040, W + 1800, 24, 0), '#a8643a', { flat: true, shade: 0, lw: 5 });
  // the old photo frames and a clock
  for (const [x, y, w, h] of [[110, 520, 170, 210], [840, 480, 150, 190]]) { cbShape(cbP.rr(x, y, w, h, 8), '#7a4a2a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(x + 16, y + 16, w - 32, h - 32, 4), '#e8d8b8', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.ell(x + w / 2, y + h * 0.42, 24, 28), '#a88a6a', { flat: true, shade: 0, line: false }); cbShape(cbP.rr(x + w / 2 - 40, y + h * 0.58, 80, 50, [30, 30, 0, 0]), '#a88a6a', { flat: true, shade: 0, line: false }); }
  ctx.save(); ctx.translate(540, 470); cbShape(cbP.ell(0, 0, 80, 80), '#f8f4e8', { flat: true, shade: 0, lw: 7 }); cbLine([[0, 0], [Math.sin(lt * 0.5) * 50, -Math.cos(lt * 0.5) * 50]], { w: 6 }); cbLine([[0, 0], [40, 10]], { w: 7 }); ctx.restore();
  // the fan
  ctx.save(); ctx.translate(540, 120); cbLine([[0, -300], [0, 0]], { w: 8 }); for (let i = 0; i < 4; i++) { const a = lt * 6 + i * Math.PI / 2; ctx.save(); ctx.scale(1, 0.3); ctx.rotate(a); cbShape(cbP.rr(10, -24, 240, 48, 20), '#a8743f', { flat: true, shade: 0, lw: 4 }); ctx.restore(); } cbShape(cbP.ell(0, 0, 34, 20), '#d8b070', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  s5Ground(1240, '#d8a870', '#b8844a', { tiles: '#7a4a26' });
}
function s5Table(y, w = 900, c = '#ffffff') { ctx.save(); ctx.translate(540, y); cbFloorShadow(0, 210, w * 0.55, 40, 0.3); for (const x of [-w / 2 + 60, w / 2 - 60]) cbShape(cbP.rr(x - 18, 0, 36, 210, 6), '#7a4a2a', { bb: [0, 210], shade: 4, lw: 4 }); cbShape(cbP.smooth([[-w / 2 - 20, -20], [w / 2 + 20, -20], [w / 2 + 30, 110], [-w / 2 - 30, 110]]), c, { bb: [-20, 110], shade: 8, lw: 5 }); ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 9; i++) for (let k = 0; k < 2; k++) cbShape(cbP.ell(-w / 2 + 50 + i * (w / 8.5), 20 + k * 50, 16, 16), i % 2 ? '#c4302a' : '#2f6fb3', { flat: true, shade: 0, line: false }); ctx.restore(); ctx.restore(); }
// ---------------------------------------------------------------- 10 the bramble: a thicket of blackberry bushes with thorns, summer light
function setBramble(lt) {
  s5Grad(['#7ac0f0', '#e8f8ff']); s5Sun(860, 260, 70, lt, '#fff2b0'); s5Clouds(lt, 320, 3); svHills(1000, { c1: '#a8d880', c2: '#88c060' });
  s5Ground(1200, '#7fbf4a', '#5a9a34', { grass: '#3f7a2a' });
  for (const [x, y, s] of [[-40, 1260, 1.1], [1120, 1260, 1.15], [260, 1180, 0.7], [820, 1180, 0.7]]) s5Bush(x, y, s, lt);
}
function s5Bush(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const R = RNG('bu' + x); cbFloorShadow(0, 0, 260, 40, 0.3);
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 8), r = 220; cbShape(cbP.ell(Math.cos(a) * r * 0.9, -150 + Math.sin(a) * r * 0.75, 120, 100), i % 2 ? '#3f7f2c' : '#4f8f34', { bb: [-400, 0], shade: 10, lw: 5 }); }
  ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = '#6a3a2a'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-200 + i * 100, -40); ctx.quadraticCurveTo(-150 + i * 90, -320, -60 + i * 60, -420); ctx.stroke(); for (let k = 0; k < 5; k++) { const u = k / 5, px = lerp(-200 + i * 100, -60 + i * 60, u), py = lerp(-40, -420, u); cbShape(cbP.poly([[px, py], [px + 14, py - 6], [px + 4, py + 10]]), '#8a4a3a', { flat: true, shade: 0, lw: 2 }); } } ctx.restore();
  for (let i = 0; i < 16; i++) { const bx = R.r(-220, 220), by = R.r(-380, -80); if (o.noBerries) continue; s5Berry(bx, by, 1, i % 3 === 0 ? '#c4302a' : '#2a1438'); }
  ctx.restore(); }
function s5Berry(x, y, s = 1, c = '#2a1438') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, dy] of [[0, 0], [-12, -8], [12, -8], [-10, 10], [10, 10], [0, -18], [0, 18]]) cbShape(cbP.ell(dx, dy, 11, 11), c, { flat: true, shade: 0, lw: 2.5 }); cbShape(cbP.ell(-4, -6, 4, 3), 'rgba(255,255,255,0.6)', { flat: true, shade: 0, line: false }); cbShape(cbP.poly([[-10, -26], [0, -36], [10, -26], [0, -22]]), '#4f8f34', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
// ---------------------------------------------------------------- 11 a misty dawn pasture: a fence, a milking stool, cows, a little cowshed
function setPasture(lt) {
  s5Grad(['#ffcfa0', '#ffe8c8', '#e8f0e0']); s5Sun(220, 820, 110, lt, '#ffe0a0'); svHills(1000, { c1: '#b8d890', c2: '#98c878' });
  ctx.save(); ctx.translate(880, 1120); cbShape(cbP.rr(-160, -220, 320, 220, 4), '#e8d8c0', { bb: [-220, 0], shade: 8, lw: 5 }); cbShape(cbP.poly([[-190, -220], [0, -330], [190, -220]]), '#a8643a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-50, -130, 100, 130, [50, 50, 0, 0]), '#7a4a2a', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  s5Haze(1160, 300, '#ffffff', 0.55);
  s5Ground(1160, '#a8d878', '#7fb054', { grass: '#5a9a3a' }); s5Fence(1190, -300, 1400, '#d8c8a0', 140, 160);
  ctx.save(); for (let i = 0; i < 5; i++) { const u = mod(lt * 0.03 + i / 5, 1); ctx.globalAlpha = 0.4 * Math.sin(u * Math.PI); cbShape(cbP.ell(-300 + u * 1700, 1120 + (i % 2) * 60, 340, 50), '#ffffff', { flat: true, shade: 0, line: false }); } ctx.restore();
}
function s5Cow(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); cbFloorShadow(0, 0, 230, 32, 0.3);
  [-140, -80, 90, 150].forEach((lx, i) => { cbShape(cbP.rr(lx - 20, -170, 40, 170, 14), '#f6f0e6', { bb: [-170, 0], shade: 6, lw: 4.5 }); cbShape(cbP.rr(lx - 22, -26, 44, 26, 6), '#3a2a20', { flat: true, shade: 0, lw: 4 }); });
  cbShape(cbP.smooth([[-220, -300], [0, -330], [190, -310], [230, -220], [190, -150], [-210, -150], [-240, -220]]), '#f6f0e6', { bb: [-330, -150], shade: 12, lw: 5.5 });
  for (const [dx, dy, rx, ry] of [[-120, -260, 70, 46], [40, -220, 60, 40], [150, -280, 40, 30]]) cbShape(cbP.ell(dx, dy, rx, ry), '#2b2b30', { flat: true, shade: 0, line: false });
  cbShape(cbP.ell(40, -150, 46, 26), '#ffb3c0', { flat: true, shade: 0, lw: 4 }); for (let i = -1; i <= 1; i++) cbShape(cbP.rr(40 + i * 22 - 6, -130, 12, 24, 6), '#ff9fb0', { flat: true, shade: 0, lw: 3 });
  cbLine([[-235, -260], [-275, -180 + Math.sin(lt * 4) * 12]], { w: 7 }); cbShape(cbP.ell(-278, -175 + Math.sin(lt * 4) * 12, 12, 18), '#2b2b30', { flat: true, shade: 0, line: false });
  ctx.save(); ctx.translate(250, -290 + Math.sin(lt * 2) * 4); ctx.rotate(o.moo ? -0.25 : 0); cbShape(cbP.rr(-60, -60, 150, 130, 50), '#f6f0e6', { bb: [-60, 70], shade: 8, lw: 5 }); cbShape(cbP.ell(-20, -30, 40, 30), '#2b2b30', { flat: true, shade: 0, line: false });
  for (const sd of [-1, 1]) cbShape(cbP.poly([[-10 + sd * 10, -56], [10 + sd * 30, -100], [30 + sd * 10, -50]]), '#e8d8b0', { flat: true, shade: 0, lw: 3.5 });
  cbShape(cbP.rr(30, 10, 80, 64, 28), '#ffb3c0', { flat: true, shade: 0, lw: 4 }); for (const sd of [-1, 1]) cbShape(cbP.ell(70 + sd * 16, 40, 6, 9), '#a8505f', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(20, -10, 10, 12), '#1b0f0b', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(17, -14, 4, 4), '#ffffff', { flat: true, shade: 0, line: false });
  if (o.moo) cbShape(cbP.ell(70, 70, 26, 14), '#7a1a2a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); ctx.restore(); }
// ---------------------------------------------------------------- 12 a modern café counter (padaria): espresso machine, cake stand, menu board
function setCafe(lt) {
  s5Grad(['#f2e0c8', '#e8cfa8']); ctx.save(); ctx.globalAlpha = 0.9; for (let r = 0; r < 5; r++) for (let c = -6; c < 14; c++) cbShape(cbP.rr(c * 100 + (r % 2) * 50, 780 + r * 52, 96, 48, 6), '#ffffff', { flat: true, shade: 0, lw: 2 }); ctx.restore();
  cbShape(cbP.rr(140, 300, 420, 300, 10), '#2b2b30', { flat: true, shade: 0, lw: 7 }); cbText('MENU', 350, 370, 48, { color: '#ffd23f', stroke: 0 }); for (const [i, s] of ['PÃO DE QUEIJO', 'CAFÉ C/ LEITE', 'MILKSHAKE'].entries()) cbText(s, 350, 440 + i * 50, 30, { color: '#ffffff', stroke: 0 });
  cbShape(cbP.rr(720, 600, 260, 200, 20), '#c9cdd3', { bb: [600, 800], shade: 10, lw: 6 }); cbShape(cbP.rr(760, 640, 180, 60, 10), '#2b2b30', { flat: true, shade: 0, lw: 4 }); s5Smoke(840, 600, lt, 4, 0.5);
  cbShape(cbP.rr(-900, 1050, W + 1800, 70, 6), '#a8643a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-900, 1120, W + 1800, 300, 0), '#7a4a2a', { bb: [1120, 1420], shade: 10, lw: 6 });
  s5Ground(1420, '#e8d8c0', '#c8b8a0', { tiles: '#8a7a6a' });
}
// ---------------------------------------------------------------- 13 the cork-oak wood (montado): huge oaks, acorns on the ground, golden light
function setOakWood(lt) {
  s5Grad(['#ffd08a', '#ffe8c0', '#e8e0b0']); s5Sun(800, 520, 90, lt, '#fff0b0');
  for (const [x, y, s, c] of [[100, 1050, 0.6, '#7a9a5a'], [980, 1060, 0.55, '#7a9a5a']]) svTree(x, y, s, 'ow' + x, c);
  s5Haze(1100, 260, '#ffe8c0', 0.5);
  s5Ground(1150, '#c8b868', '#9a8a48', { grass: '#7a7a3a', pebbles: '#7a5a2a' });
  // THE oak: a thick twisted trunk with the bark stripped (cork), a wide crown
  ctx.save(); ctx.translate(540, 1240);
  for (const [a, b, c, d] of [[-60, -380, -330, -560], [50, -400, 320, -580], [0, -430, 20, -720]]) cbShape(s5Limb([[a * 0.5, b + 120], [a, b], [c, d]], [44, 34, 20]).path(0), '#6a4a2a', { shade: 0, lw: 5 });
  cbShape(cbP.smooth([[-150, 0], [-90, -60], [-70, -260], [-100, -420], [-20, -470], [60, -440], [90, -280], [80, -60], [160, 0]]), '#6a4a2a', { bb: [-470, 0], shade: 14, lw: 6 });
  cbShape(cbP.smooth([[-70, -30], [-50, -120], [-55, -230], [50, -240], [60, -120], [80, -30]]), '#b8643a', { bb: [-240, -30], shade: 6, lw: 4 });
  for (let k = 0; k < 5; k++) cbLine([[-80 + k * 8, -300 - k * 30], [-30 + k * 20, -330 - k * 26]], { w: 3, c: 'rgba(40,20,10,0.35)' });
  for (const [x, y, r] of [[-380, -600, 210], [380, -620, 220], [0, -720, 270], [-200, -820, 190], [210, -840, 190], [0, -560, 200]]) cbShape(cbP.ell(x, y, r, r * 0.72), '#5f8a3a', { bb: [y - r, y + r], shade: 18, lw: 6 });
  const R = RNG('ac'); for (let i = 0; i < 24; i++) s5Acorn(R.r(-450, 450), R.r(-900, -520), 0.8); ctx.restore();
  ctx.save(); const R2 = RNG('ag'); for (let i = 0; i < 18; i++) s5Acorn(R2.r(-200, 1300), R2.r(1250, 1700), 1); ctx.restore();
  s5Dust(lt, 200, 900, 500, 1100, 18);
}
function s5Acorn(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.ell(0, 8, 16, 21), '#c8843a', { bb: [-13, 29], shade: 4, lw: 3.5 }); cbShape(cbP.smooth([[-19, -2], [-16, -16], [0, -21], [16, -16], [19, -2]]), '#7a5a2a', { flat: true, shade: 0, lw: 3.5 }); cbLine([[0, -20], [2, -30]], { w: 4, c: '#5a3a1e' }); ctx.restore(); }
// ---------------------------------------------------------------- 14 the salting cellar: stone vault, barrels of salt, hams hanging from beams, a lantern
function setSaltCellar(lt) {
  s5Grad(['#3a2a24', '#5a4034']); for (let i = -1; i < 5; i++) { ctx.save(); ctx.translate(i * 300, 0); cbShape(() => { ctx.moveTo(-150, 1300); ctx.lineTo(-150, 500); ctx.arc(0, 500, 150, Math.PI, 0); ctx.lineTo(150, 1300); ctx.closePath(); }, '#6a5040', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  s5Blocks(-900, 140, W + 1800, 220, '#5a4438', { bh: 50, bw: 110 });
  cbShape(cbP.rr(-900, 330, W + 1800, 40, 4), '#4a3020', { flat: true, shade: 0, lw: 5 });
  for (let i = 0; i < 6; i++) { const x = 40 + i * 200, sw = Math.sin(lt * 1.5 + i) * 0.05; ctx.save(); ctx.translate(x, 370); ctx.rotate(sw); cbLine([[0, 0], [0, 80]], { w: 4 }); cbShape(cbP.smooth([[-34, 80], [34, 80], [60, 200], [30, 290], [-30, 290], [-60, 200]]), '#b8643a', { bb: [80, 290], shade: 10, lw: 5 }); cbShape(cbP.ell(0, 280, 30, 18), '#f2e6d8', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  s3Lantern(900, 820, 0.9, lt); cbGlow(900, 820, 500, '#ffc867', 0.35);
  s5Ground(1240, '#7a6a58', '#4a3e34', { stones: '#8a7a68' });
}
// ---------------------------------------------------------------- 15 a modern doctor's office: X-ray box, the heart poster, a scale
function setDoctor(lt) {
  s5Grad(['#e6f4f6', '#cfe6ea']); cbShape(cbP.rr(-900, 1000, W + 1800, 300, 0), '#bfe0e4', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(110, 320, 300, 380, 10), '#2b3a4a', { flat: true, shade: 0, lw: 6 }); cbGlow(260, 510, 200, '#bff2ff', 0.4); cbShape(cbP.rr(130, 340, 260, 340, 6), '#a8e0f0', { flat: true, shade: 0, lw: 3 });
  for (let k = 0; k < 6; k++) cbLine([[180, 400 + k * 44], [340, 400 + k * 44]], { w: 6, c: 'rgba(255,255,255,0.6)', curve: false }); cbLine([[260, 360], [260, 660]], { w: 10, c: 'rgba(255,255,255,0.7)' });
  cbShape(cbP.rr(680, 340, 300, 380, 8), '#ffffff', { flat: true, shade: 0, lw: 6 }); cbHeart(830, 500, 80, '#e0403a'); cbText('CORAÇÃO', 830, 660, 34, { color: '#2f6fb3', stroke: 0 });
  s5Ground(1300, '#e8eef0', '#c8d4d8', { tiles: '#8aa0a8' });
}
// ---------------------------------------------------------------- 16 the cathedral steps: a big façade with a rose window, a square with pigeons
function setCathedral(lt) {
  s5Grad(['#8ac8f0', '#e8f6ff']); s5Clouds(lt, 260, 3);
  cbShape(cbP.rr(140, 220, 800, 1100, 6), '#ece0c8', { bb: [220, 1320], shade: 12, lw: 6 }); for (const x of [60, 940]) { s5Blocks(x, 60, 160, 1260, '#e2d6be', { bh: 60, bw: 80 }); cbShape(cbP.poly([[x - 10, 60], [x + 80, -160], [x + 170, 60]]), '#5a6a8a', { flat: true, shade: 0, lw: 5 }); }
  cbShape(cbP.ell(540, 520, 150, 150), '#5a6ab8', { flat: true, shade: 0, lw: 7 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; cbLine([[540, 520], [540 + Math.cos(a) * 150, 520 + Math.sin(a) * 150]], { w: 5 }); cbShape(cbP.ell(540 + Math.cos(a + 0.26) * 100, 520 + Math.sin(a + 0.26) * 100, 22, 22), ['#e0403a', '#ffd23f', '#3f8f5a'][i % 3], { flat: true, shade: 0, lw: 3 }); }
  cbShape(cbP.rr(400, 900, 280, 420, [140, 140, 0, 0]), '#7a4a2a', { flat: true, shade: 0, lw: 6 }); cbLine([[540, 900], [540, 1320]], { w: 5 });
  for (let k = 0; k < 4; k++) cbShape(cbP.rr(-900, 1300 + k * 40, W + 1800, 44, 4), cbTone('#d8ccb4', -k * 0.05), { flat: true, shade: 0, lw: 4 });
  s5Ground(1460, '#d8ccb4', '#b8ac94', { stones: '#c8bca4' });
}
// ---------------------------------------------------------------- 17 the wild beach of 1556 at sunset: the wreck on the reef, palms, a big black cauldron
function setWreckBeach(lt) {
  s5Grad(['#4a3a7a', '#ff8a5a', '#ffd08a']); s5Sun(780, 960, 120, lt, '#ffd88a');
  svSea(1000, 'dusk'); ctx.save(); ctx.translate(820, 1010); ctx.rotate(0.25); cbShape(cbP.smooth([[-160, 0], [160, 0], [120, 70], [-130, 70]]), '#5a3a26', { flat: true, shade: 0, lw: 5 }); cbLine([[0, 0], [-30, -260]], { w: 10, c: '#5a3a26' }); cbShape(cbP.poly([[-30, -250], [-160, -120], [-40, -110]]), '#e8dcc0', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  for (const [x, s] of [[80, 1.1], [1020, 0.95]]) s5Palm(x, 1250, s, lt);
  s5Ground(1180, '#f2d8a0', '#d8b878', { pebbles: '#c8a868' });
  ctx.save(); ctx.globalAlpha = 0.7; cbLine(Array.from({ length: 40 }, (_, k) => [-200 + k * 40, 1180 + Math.sin(k * 0.6 + lt * 2) * 8]), { w: 8, c: '#ffffff' }); ctx.restore();
}
function s5Palm(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 120, 20, 0.25); cbShape(cbP.smooth([[-24, 0], [24, 0], [40, -300], [80, -620], [50, -630], [0, -320]]), '#8a5a36', { bb: [-630, 0], shade: 8, lw: 5 }); for (let k = 0; k < 9; k++) cbLine([[-18 + k * 9, -k * 70], [18 + k * 9, -k * 70 - 6]], { w: 3, c: 'rgba(60,30,10,0.5)' });
  for (let i = 0; i < 7; i++) { const a = -Math.PI + i / 6 * Math.PI + Math.sin(lt * 1.5 + i) * 0.05; ctx.save(); ctx.translate(66, -625); ctx.rotate(a); cbShape(cbP.smooth([[0, -10], [140, -40], [280, 10], [140, 30], [0, 10]]), i % 2 ? '#3f8f3a' : '#4fa04a', { bb: [-40, 30], shade: 6, lw: 4.5 }); ctx.restore(); }
  for (const [dx, dy] of [[50, -600], [86, -596], [66, -580]]) cbShape(cbP.ell(dx, dy, 18, 18), '#7a5a2a', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
function s5Cauldron(x, y, s, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 260, 36, 0.35); for (let i = 0; i < 4; i++) cbFlame(-120 + i * 80, -10, 0.9, 1, Math.sin(lt * 7 + i) * 0.3, i); cbGlow(0, -80, 320, '#ff9a3a', 0.4);
  for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 160 - 12, -60, 24, 70, 6), '#2b2b30', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.smooth([[-240, -330], [240, -330], [230, -170], [150, -60], [-150, -60], [-230, -170]]), '#3a3a44', { bb: [-330, -60], shade: 14, lw: 6 });
  if (o.inside) { ctx.save(); ctx.beginPath(); ctx.rect(-400, -900, 800, 570); ctx.clip(); o.inside(); ctx.restore(); }
  cbShape(cbP.ell(0, -330, 250, 46), '#4a4a58', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(0, -328, 220, 34), '#c8e8f0', { flat: true, shade: 0, lw: 3 });
  for (let i = 0; i < 5; i++) { const u = mod(lt * 1.8 + i / 5, 1); cbShape(cbP.ell(-150 + i * 70, -340 - u * 20, 12 * (1 - u) + 4, 10 * (1 - u) + 3), '#ffffff', { flat: true, shade: 0, lw: 2 }); }
  s5Smoke(0, -380, lt, 6, 0.8, '#ffffff', 0.45); ctx.restore(); }
// ---------------------------------------------------------------- 18 a Brazilian back yard on Sunday: tiled barbecue, laje stairs, a water tank, bunting
function setQuintal(lt) {
  s5Grad(['#5ab4f0', '#d8f2ff']); s5Clouds(lt, 260, 3);
  cbShape(cbP.rr(-900, 520, W + 1800, 760, 0), '#f2e2c8', { bb: [520, 1280], shade: 0, lw: 6 }); ctx.save(); ctx.globalAlpha = 0.25; for (let r = 0; r < 15; r++) for (let c = -8; c < 16; c++) cbShape(cbP.rr(c * 90 + (r % 2) * 45, 520 + r * 50, 86, 46, 2), '#c8a070', { flat: true, shade: 0, lw: 2 }); ctx.restore();
  cbShape(cbP.rr(760, 300, 200, 220, 10), '#2f8fd0', { bb: [300, 520], shade: 10, lw: 6 }); cbText('ÁGUA', 860, 430, 36, { color: '#ffffff', stroke: 0 });
  cbBunting(540, 560, 1300, 'party');
  // the tiled churrasqueira with its chimney
  ctx.save(); ctx.translate(250, 1260); cbShape(cbP.rr(-200, -420, 400, 420, 6), '#c8643a', { bb: [-420, 0], shade: 10, lw: 6 }); ctx.save(); ctx.globalAlpha = 0.35; for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) cbShape(cbP.rr(-196 + c * 80 + (r % 2) * 40, -416 + r * 52, 76, 48, 2), '#a8482a', { flat: true, shade: 0, lw: 2 }); ctx.restore(); cbShape(cbP.rr(-150, -340, 300, 150, 10), '#2b2020', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-80, -900, 160, 480, 4), '#c8643a', { bb: [-900, -420], shade: 8, lw: 6 }); s5Smoke(0, -900, lt, 6, 1.2, '#e8e8e8', 0.5); ctx.restore();
  s5Ground(1280, '#c8c0b0', '#a8a090', { tiles: '#6a6a6a' });
}
// ---------------------------------------------------------------- 19 the woodcutter's clearing: stacked logs, the chopping block, pines and morning sunbeams
function setClearing(lt) {
  s5Grad(['#9ad0f0', '#e8f8ff']); for (let i = 0; i < 14; i++) { const x = -200 + i * 110, h = 500 + (i * 61) % 260; cbShape(cbP.poly([[x - 90, 1150], [x, 1150 - h], [x + 90, 1150]]), i % 2 ? '#2f5a3a' : '#3a6a44', { flat: true, shade: 0, lw: 4 }); }
  s5Haze(1150, 300, '#e8f8ff', 0.45); cbRays(300, -100, 1200, 1800, 0.3, 0.16);
  s5Ground(1150, '#8ab85a', '#6a9840', { grass: '#4f7a2f' });
  ctx.save(); ctx.translate(880, 1220); for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - r; c++) { const x = -200 + c * 110 + r * 55, y = -60 - r * 100; cbShape(cbP.ell(x, y, 58, 56), '#a8743f', { bb: [y - 56, y + 56], shade: 6, lw: 5 }); cbShape(cbP.ell(x, y, 40, 38), '#e8c890', { flat: true, shade: 0, lw: 3 }); ctx.lineWidth = 2.5; ctx.strokeStyle = '#b8843a'; ctx.beginPath(); ctx.arc(x, y, 22, 0, TAU); ctx.stroke(); } ctx.restore();
  s5Leaves(lt, 6, ['#6fb43a', '#4f8f34']);
}
function s5Log(x, y, s, split = 0, lt = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 150, 24, 0.3); cbShape(cbP.rr(-120, -150, 240, 150, 10), '#8a5a36', { bb: [-150, 0], shade: 10, lw: 5 }); cbShape(cbP.ell(0, -150, 120, 30), '#e8c890', { flat: true, shade: 0, lw: 4 });
  const sx = split * 70; if (split <= 0) { ctx.save(); ctx.translate(0, -230); cbShape(cbP.rr(-70, -190, 140, 190, 8), '#9a6a3a', { bb: [-190, 0], shade: 8, lw: 5 }); cbShape(cbP.ell(0, -190, 70, 18), '#f2d8a0', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  else for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * sx, -230 + split * 60); ctx.rotate(sd * split * 0.9); cbShape(cbP.rr(sd < 0 ? -70 : 0, -190, 70, 190, 6), '#9a6a3a', { bb: [-190, 0], shade: 6, lw: 5 }); cbShape(cbP.rr(sd < 0 ? -4 : 0, -190, 4, 190, 0), '#f2d8a0', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
  ctx.restore(); }
// ---------------------------------------------------------------- 20 a sunset picnic on a hill: blanket, basket, a fruit tree of «amaro» fruit
function setPicnic(lt) {
  s5Grad(['#ff8fa8', '#ffc8a0', '#ffe8c0']); s5Sun(540, 880, 140, lt, '#fff0b0'); svHills(1060, { c1: '#e8a888', c2: '#c88a6a' });
  s5Ground(1180, '#c8d88a', '#98b060', { grass: '#7a9a4a' }); cbShape(cbP.poly([[180, 1480], [900, 1480], [1000, 1700], [80, 1700]]), '#e0403a', { flat: true, shade: 0, lw: 5 }); ctx.save(); ctx.beginPath(); ctx.moveTo(180, 1480); ctx.lineTo(900, 1480); ctx.lineTo(1000, 1700); ctx.lineTo(80, 1700); ctx.clip(); ctx.fillStyle = '#ffffff'; for (let i = 0; i < 12; i++) ctx.fillRect(80 + i * 80, 1460, 36, 260); for (let k = 0; k < 4; k++) ctx.fillRect(0, 1490 + k * 60, 1100, 24); ctx.restore();
  s5Fireflies(lt, 10, 700, 1200);
}
// ---------------------------------------------------------------- 21 Vila Rica (Ouro Preto) in 1789: colonial church towers on the hills, cobbled slope
function setVilaRica(lt) {
  s5Grad(['#5aa8e8', '#cfeeff', '#ffe8c8']); s5Clouds(lt, 300, 4);
  cbShape(cbP.smooth([[-400, 1100], [100, 760], [600, 820], [1100, 700], [1500, 1100]]), '#6faa5a', { bb: [700, 1100], shade: 0, lw: 5 });
  ctx.save(); ctx.translate(760, 720); ctx.scale(0.7, 0.7); cbShape(cbP.rr(-220, -300, 440, 300, 4), '#fbf7ee', { bb: [-300, 0], shade: 8, lw: 5 }); for (const sd of [-1, 1]) { cbShape(cbP.rr(sd * 220 - 70, -520, 140, 520, 4), '#fbf7ee', { bb: [-520, 0], shade: 8, lw: 5 }); cbShape(cbP.ell(sd * 220, -540, 70, 50), '#2f6fb3', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(sd * 220 - 30, -440, 60, 80, [30, 30, 0, 0]), '#3a3a4a', { flat: true, shade: 0, lw: 3 }); } cbShape(cbP.poly([[-230, -300], [0, -420], [230, -300]]), '#fbf7ee', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-50, -140, 100, 140, [50, 50, 0, 0]), '#7a4a2a', { flat: true, shade: 0, lw: 4 }); ctx.restore();
  for (let i = 0; i < 6; i++) svHouse(-200 + i * 260, 1180 - (i % 2) * 30, 240, 280 + (i % 3) * 40, { wall: ['#fbf5ea', '#ffe8a8', '#bfe0ff'][i % 3], barra: '#2f6fb3' });
  s5Ground(1240, '#b8b0a0', '#8a8272', { stones: '#a8a090' });
}
// ---------------------------------------------------------------- 22 a green Basque valley: white farmhouses with red timbers, mountains
function setBasque(lt) {
  s5Grad(['#7ac0f0', '#e8f8ff']); s5Clouds(lt, 300, 4);
  for (const [x, h, c] of [[100, 700, '#7a9ab8'], [700, 860, '#6a8aa8'], [1200, 640, '#7a9ab8']]) { cbShape(cbP.poly([[x - 560, 1150], [x, 1150 - h], [x + 560, 1150]]), c, { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[x - 110, 1150 - h + 150], [x, 1150 - h], [x + 110, 1150 - h + 150], [x + 40, 1150 - h + 120], [x - 30, 1150 - h + 160]]), '#ffffff', { flat: true, shade: 0, lw: 4 }); }
  cbShape(cbP.smooth([[-500, 1200], [200, 1000], [800, 1060], [1600, 980], [1600, 1300], [-500, 1300]]), '#7fc05a', { flat: true, shade: 0, lw: 5 });
  for (const [x, y, s] of [[150, 1100, 0.45], [880, 1080, 0.4]]) s5Caserio(x, y, s, false);
  s5Ground(1220, '#8fd060', '#5f9a3a', { grass: '#4f8a2f' });
}
function s5Caserio(x, y, s, isNew, ribbon = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 420, 50, 0.3);
  cbShape(cbP.rr(-380, -420, 760, 420, 4), isNew ? '#ffffff' : '#f2ece0', { bb: [-420, 0], shade: 12, lw: 6 });
  for (const xx of [-380, -120, 120, 360]) cbShape(cbP.rr(xx, -420, 22, 420, 0), '#a8322a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-390, -230, 780, 22, 0), '#a8322a', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.poly([[-460, -400], [0, -640], [460, -400]]), '#c4553a', { bb: [-640, -400], shade: 10, lw: 6 });
  for (const xx of [-260, 180]) { cbShape(cbP.rr(xx, -380, 90, 110, 4), '#bfe6ff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(xx - 10, -380, 22, 110, 2), '#3f8f5a', { flat: true, shade: 0, lw: 3 }); cbShape(cbP.rr(xx + 78, -380, 22, 110, 2), '#3f8f5a', { flat: true, shade: 0, lw: 3 }); }
  cbShape(cbP.rr(-70, -200, 140, 200, [70, 70, 0, 0]), '#7a4a2a', { flat: true, shade: 0, lw: 5 });
  if (ribbon > 0) { const k = ribbon; cbLine([[-400, -240], [400, -240]], { w: 26 * k, c: '#e0403a' }); ctx.save(); ctx.scale(k, k); cbShape(cbP.poly([[-10, -240], [-110, -310], [-110, -170]]), '#e0403a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[10, -240], [110, -310], [110, -170]]), '#e0403a', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(0, -240, 30, 30), '#c4302a', { flat: true, shade: 0, lw: 5 }); ctx.restore(); }
  ctx.restore(); }
// ---------------------------------------------------------------- 23 a Frankish camp in the dark forest: a longhouse, round shields, a bonfire
function setFrankCamp(lt) {
  s5Grad(['#2a3a3a', '#5a6a5a', '#8a8a6a']); for (let i = 0; i < 16; i++) { const x = -200 + i * 100, h = 700 + (i * 53) % 300; cbShape(cbP.rr(x, 1150 - h, 46 + (i % 3) * 16, h, 6), i % 2 ? '#3a2a20' : '#4a3628', { flat: true, shade: 0, lw: 4 }); }
  s5Haze(1100, 400, '#a8b098', 0.5);
  ctx.save(); ctx.translate(760, 1150); cbShape(cbP.rr(-300, -260, 600, 260, 6), '#7a5a3a', { bb: [-260, 0], shade: 10, lw: 6 }); for (let i = -6; i <= 6; i++) cbLine([[i * 48, -256], [i * 48, -4]], { w: 3, c: 'rgba(40,20,10,0.4)' }); cbShape(cbP.poly([[-360, -240], [0, -520], [360, -240]]), '#c8a860', { bb: [-520, -240], shade: 10, lw: 6 }); for (const sd of [-1, 1]) cbLine([[sd * 20, -500], [sd * 90, -600]], { w: 12, c: '#7a5a3a' });
  for (let i = 0; i < 4; i++) { const x = -240 + i * 160; cbShape(cbP.ell(x, -120, 60, 60), ['#c4302a', '#2f6fb3', '#e0a42a', '#3f8f5a'][i], { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(x, -120, 18, 18), '#c9cdd3', { flat: true, shade: 0, lw: 4 }); } ctx.restore();
  s5Ground(1200, '#6a6a44', '#4a4a2e', { grass: '#3a4a24', pebbles: '#5a5a3a' });
  s5Brazier(220, 1300, lt, 0.9);
}
// ---------------------------------------------------------------- 24 a market by the walls of a Portuguese town: crowd, whitewash, a horseshoe arch
function setWallMarket(lt) {
  s5Grad(['#69b8f0', '#e8f8ff']); s5Sun(880, 260, 70, lt, '#fff2b0');
  s5Blocks(-900, 600, W + 1800, 700, '#e8d8b8', { bh: 70, bw: 140 }); s5Merlons(-900, 2000, 600, '#e8d8b8', 70, 70);
  cbShape(() => { ctx.moveTo(400, 1300); ctx.lineTo(400, 960); ctx.arc(540, 940, 150, Math.PI * 0.9, Math.PI * 2.1); ctx.lineTo(680, 1300); ctx.closePath(); }, '#8fc8ff', { flat: true, shade: 0, lw: 7 });
  ctx.save(); ctx.beginPath(); ctx.moveTo(400, 1300); ctx.lineTo(400, 960); ctx.arc(540, 940, 150, Math.PI * 0.9, Math.PI * 2.1); ctx.lineTo(680, 1300); ctx.clip(); svHills(1150, { c1: '#e8c890', c2: '#d8b070' }); s5Palm(600, 1300, 0.5, lt); ctx.restore();
  s5Ground(1300, '#e8d0a0', '#c8a878', { stones: '#d8c090' });
}
// ---------------------------------------------------------------- 25 a Moorish palace court: horseshoe arches, tiles, a fountain with water jets
function setMoorish(lt) {
  s5Grad(['#3a6ab8', '#8ac0f0', '#ffe8c8']);
  for (let i = -1; i < 5; i++) { const x = i * 280 - 30; cbShape(cbP.rr(x - 30, 500, 60, 800, 4), '#f2e6cc', { bb: [500, 1300], shade: 8, lw: 5 }); ctx.save(); ctx.lineWidth = 34; ctx.strokeStyle = '#f2e6cc'; ctx.beginPath(); ctx.arc(x + 140, 640, 120, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(x + 140, 640, 137, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 140, 640, 103, Math.PI * 0.86, Math.PI * 2.14); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.9; for (let k = 0; k < 7; k++) cbShape(cbP.ell(x + 140 + Math.cos(Math.PI * (0.9 + k * 0.2)) * 120, 640 + Math.sin(Math.PI * (0.9 + k * 0.2)) * 120, 10, 10), k % 2 ? '#c4302a' : '#2f6fb3', { flat: true, shade: 0, line: false }); ctx.restore(); }
  cbShape(cbP.rr(-900, 340, W + 1800, 160, 0), '#e8d8b0', { bb: [340, 500], shade: 0, lw: 6 }); ctx.save(); ctx.globalAlpha = 0.8; for (let i = 0; i < 30; i++) { const x = -200 + i * 60; cbShape(cbP.poly([[x, 360], [x + 30, 420], [x, 480], [x - 30, 420]]), i % 2 ? '#2f6fb3' : '#3f8f5a', { flat: true, shade: 0, lw: 2 }); } ctx.restore();
  // tiles band (azulejo/zellige) at the base
  for (let c = -6; c < 14; c++) for (let r = 0; r < 2; r++) { const x = c * 90, y = 1120 + r * 90; cbShape(cbP.rr(x, y, 88, 88, 2), '#f8f6ee', { flat: true, shade: 0, lw: 2 }); cbStar(x + 44, y + 44, 30, ['#2f6fb3', '#3f8f5a', '#e0a42a'][(c + r + 9) % 3]); }
  s5Ground(1300, '#e8d8b8', '#c8b898', { tiles: '#8a7a5a' });
  ctx.save(); ctx.translate(540, 1500); cbShape(cbP.ell(0, 0, 300, 60), '#5ab8d8', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-40, -120, 80, 120, 10), '#f2e6cc', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 6; i++) { const u = mod(lt * 1.5 + i / 6, 1); cbShape(cbP.ell(Math.sin(i * 2) * 60 * u, -160 + 220 * u * u - 120 * u, 8, 12), '#bfeeff', { flat: true, shade: 0, lw: 2 }); } ctx.restore();
}
// ---------------------------------------------------------------- 26 an apple orchard in bloom… which later turns into a pop stage (k = stage lights)
function setOrchard(lt, stage = 0) {
  if (stage > 0) s5Grad([cbMix('#8ad0f0', '#2a1040', stage), cbMix('#e8f8ff', '#6a1a6a', stage)]); else s5Grad(['#8ad0f0', '#e8f8ff']);
  if (stage < 1) s5Clouds(lt, 280, 4, 0.85 * (1 - stage));
  svHills(1020, { c1: cbMix('#b8e08a', '#5a2a6a', stage), c2: cbMix('#98c870', '#3a1a4a', stage) });
  for (const [x, y, s] of [[-40, 1150, 0.95], [1100, 1160, 1.0], [300, 1050, 0.55], [800, 1050, 0.6]]) s5AppleTree(x, y, s, lt);
  s5Ground(1220, cbMix('#9cd06a', '#2a1030', stage), cbMix('#6faa4a', '#140818', stage), stage < 0.5 ? { grass: '#4f8a2f' } : { planks: true });
  if (stage > 0) { for (let i = 0; i < 5; i++) { const a = Math.sin(lt * 2 + i) * 0.4; ctx.save(); ctx.globalAlpha = 0.25 * stage; ctx.translate(100 + i * 220, -200); ctx.rotate(a); const g = ctx.createLinearGradient(0, 0, 0, 1600); g.addColorStop(0, ['#ff4fd8', '#5bc0ff', '#ffd23f', '#9be37a', '#ff8fa0'][i]); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(260, 1600); ctx.lineTo(-260, 1600); ctx.fill(); ctx.restore(); } }
  s5Leaves(lt, 8, ['#ffffff', '#ffc8d8']);
}
function s5AppleTree(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbFloorShadow(0, 0, 220, 36, 0.3); cbShape(cbP.smooth([[-40, 0], [-30, -260], [-90, -360], [0, -330], [90, -380], [30, -260], [40, 0]]), '#7a5030', { bb: [-380, 0], shade: 10, lw: 5 });
  for (const [dx, dy, r] of [[-170, -470, 160], [0, -560, 190], [170, -470, 160], [-90, -640, 130], [100, -650, 130]]) cbShape(cbP.ell(dx, dy, r, r * 0.8), '#5f9a3a', { bb: [dy - r, dy + r], shade: 16, lw: 5 });
  const R = RNG('ap' + x); for (let i = 0; i < 18; i++) { const ax = R.r(-260, 260), ay = R.r(-720, -380); s5Apple(ax, ay, 0.9); } for (let i = 0; i < 10; i++) cbShape(cbP.ell(R.r(-260, 260), R.r(-720, -400), 9, 9), '#ffe0ea', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
function s5Apple(x, y, s = 1, c = '#e0403a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.smooth([[-22, -14], [-6, -20], [0, -14], [6, -20], [22, -14], [26, 8], [12, 24], [0, 20], [-12, 24], [-26, 8]]), c, { bb: [-20, 24], shade: 6, lw: 3.5 }); cbLine([[0, -16], [3, -30]], { w: 3.5, c: '#5a3a1e' }); cbShape(cbP.ell(10, -28, 10, 5, -0.4), '#4f8f34', { flat: true, shade: 0, lw: 2 }); cbShape(cbP.ell(-10, -6, 5, 7), 'rgba(255,255,255,0.55)', { flat: true, shade: 0, line: false }); ctx.restore(); }
// ---------------------------------------------------------------- 27 the old notary's office (cartório): shelves of ledgers, a big stamp, piles of papers, a queue line
function setCartorio(lt) {
  s5Grad(['#d8e0c8', '#b8c4a8']); ctx.save(); ctx.globalAlpha = 0.12; for (let i = -10; i < 20; i++) cbShape(cbP.rr(i * 70, -700, 30, 2200, 0), '#5a6a4a', { flat: true, shade: 0, line: false }); ctx.restore();
  for (const x of [-20, 1100]) s4Shelf(x, 1240, 300, 5, (x0, y0, w, k) => { const R = RNG('lg' + x + k); let bx = x0 + 10; while (bx < x0 + w - 40) { s4Book(bx, y0, R.r(120, 150), ['#5a3a2a', '#2f4a6a', '#6a2a2a', '#3a5a3a'][Math.floor(R.r(0, 4))]); bx += 40; } });
  cbShape(cbP.rr(300, 320, 480, 120, 10), '#2f4a3a', { flat: true, shade: 0, lw: 6 }); cbText('CARTÓRIO', 540, 405, 64, { color: '#f2e6c8', stroke: 0 });
  ctx.save(); ctx.translate(540, 560); cbShape(cbP.ell(0, 0, 70, 70), '#f8f4e8', { flat: true, shade: 0, lw: 6 }); cbLine([[0, 0], [Math.sin(lt * 0.6) * 46, -Math.cos(lt * 0.6) * 46]], { w: 5 }); ctx.restore();
  s5Ground(1260, '#a88a5a', '#7a6040', { planks: true });
  s5Dust(lt, 300, 800, 500, 1200, 16, '#fffbe0');
}
function s5Desk(y, w = 820) { ctx.save(); ctx.translate(540, y); cbFloorShadow(0, 0, w * 0.55, 40, 0.3); cbShape(cbP.rr(-w / 2, -300, w, 300, 8), '#7a4a2a', { bb: [-300, 0], shade: 10, lw: 6 }); cbShape(cbP.rr(-w / 2 - 20, -330, w + 40, 44, 8), '#a8643a', { flat: true, shade: 0, lw: 5 }); for (let i = 0; i < 3; i++) cbShape(cbP.rr(-w / 2 + 40 + i * (w - 80) / 3, -250, (w - 80) / 3 - 20, 90, 6), '#6a3a1e', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
// ---------------------------------------------------------------- 28 the hall of surnames: a museum wall full of carved name plaques, warm spotlights
function setNameHall(lt) {
  s5Grad(['#3a2040', '#5a2a4a']); const R = RNG('nh'); const names = ['SILVA', 'SANTOS', 'OLIVEIRA', 'SOUZA', 'LIMA', 'COSTA', 'ROCHA', 'DIAS', 'NETO', 'CAMPOS', 'FARIAS', 'MOTA', 'LEITE', 'XAVIER', 'MOURA', 'CUNHA', 'PIRES', 'AMARAL'];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const x = 60 + c * 340 + (r % 2) * 60, y = 180 + r * 170, n = names[(r * 3 + c) % names.length]; cbShape(cbP.rr(x, y, 300, 120, 14), '#8a5a36', { bb: [y, y + 120], shade: 8, lw: 5 }); cbShape(cbP.rr(x + 12, y + 12, 276, 96, 10), '#a8743f', { flat: true, shade: 0, lw: 3 }); cbText(n, x + 150, y + 76, 40, { color: '#ffe8b0', stroke: 0 }); }
  for (let i = 0; i < 3; i++) cbGlow(200 + i * 340, 200, 300, '#ffd27a', 0.3);
  s5Ground(1260, '#5a3a2a', '#3a2418', { planks: true }); cbShape(cbP.ell(540, 1520, 460, 90), '#8a1a2a', { flat: true, shade: 0, lw: 5 });
}
