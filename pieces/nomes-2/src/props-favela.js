// =====================================================================
//  PROPS for "Onde você vai nascer dessa vez? · FAVELA": the series look of setembro/janeiro (chibi: volume, cel
//  shadow, rim light, warm outline) fused with the "Onde você vai nascer" format (the globe + pin, number cards,
//  big titles on top). A new world: Rio's hills, the stacked houses of the Rocinha with blue water tanks and bare
//  bricks, the narrow alleys, the moto-táxi, the "gato" pole, the iFood stairs, the rich towers of São Conrado,
//  the laje at sunset, the baile funk wall of speakers, tourists. Hero: Kauã (a red cap worn backwards, a yellow
//  and green tank top), new for this piece.
// =====================================================================
const KA_AGE = { 0: 'small', 8: 'kid', 16: 'teen' };
const KA = (age, o = {}) => ({ age: KA_AGE[age] || 'kid', skin: CB.skin.brown, hair: { style: 'short', color: '#1d1412' }, focus: 'ka',
  top: age >= 16 ? { type: 'shirt', color: '#1fa36b' } : { type: 'shirt', color: '#ffd23f' },
  pants: age >= 16 ? '#2b3a5c' : '#3d8fe0', shoes: age >= 16 ? '#ffffff' : '#ff5f5f', key: 'ka' + age, ...o });
// a cap on a drawn person (g = personAt result); dir 1 = brim to the right, -1 = left, 0 = backwards (brim behind)
function cbCap(g, c = '#e0403a', dir = 0) {
  const [hx, hy] = g.head, r = g.r;
  const dome = () => { ctx.moveTo(hx - r * 1.02, hy - r * 0.22); ctx.bezierCurveTo(hx - r * 1.05, hy - r * 1.25, hx + r * 1.05, hy - r * 1.25, hx + r * 1.02, hy - r * 0.22); ctx.quadraticCurveTo(hx, hy - r * 0.42, hx - r * 1.02, hy - r * 0.22); ctx.closePath(); };
  if (dir === 0) cbShape(cbP.ell(hx, hy - r * 0.3, r * 0.5, r * 0.13), cbTone(c, -0.2), { flat: true, shade: 0, lw: 4 });
  cbShape(dome, c, { bb: [hy - r * 1.2, hy - r * 0.2], shade: 7, lw: 4.5 });
  cbShape(cbP.ell(hx, hy - r * 0.98, r * 0.1, r * 0.06), cbTone(c, -0.25), { flat: true, shade: 0, lw: 3 });
  if (dir) cbShape(cbP.ell(hx + dir * r * 0.95, hy - r * 0.3, r * 0.6, r * 0.15, dir * 0.08), cbTone(c, -0.1), { bb: [hy - r * 0.45, hy - r * 0.15], shade: 4, lw: 4.5 });
  else { ctx.save(); ctx.fillStyle = '#fff'; ctx.font = `900 ${r * 0.34}px ${CB.font}`; ctx.textAlign = 'center'; ctx.fillText('K', hx, hy - r * 0.58); ctx.restore(); }
}
const kaua = (x, y, s, age, o = {}) => { const g = personAt(x, y, s, KA(age, o)); cbCap(g, age >= 16 ? '#ffd23f' : '#e0403a', o.capDir ?? 0); return g; };
const VIZ = (i, o = {}) => ({ age: 'adult', pants: '#2f3e55', ...[
  { skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.black }, top: { type: 'shirt', color: '#ff9f43' } },
  { skin: CB.skin.tan, hair: { style: 'puffs', color: '#2a1a14', tie: '#ff5f8f' }, top: { type: 'dress', color: '#b89cff' } },
  { skin: CB.skin.brown, hair: { style: 'grey-bun', color: CB.hair.grey }, glasses: true, top: { type: 'dress', color: '#4fd1c5' } },
  { skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.brown }, beard: CB.hair.brown, top: { type: 'shirt', color: '#5bc0ff' } },
  { skin: CB.skin.brown, hair: { style: 'curly', color: '#1d1412' }, top: { type: 'hoodie', color: '#ff5f8f' } },
][i % 5], key: 'vz' + i, ...o });
const MAE_K = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'puffs', color: '#1d1412', tie: '#ffd23f' }, top: { type: 'dress', color: '#ff6b5a' }, key: 'maek', ...o });

// ---------------------------------------------------------------- a static layer cached at 2x (sharp under the camera zoom)
const FV_CACHE = {};
function cbCached(key, x0, y0, w, h, fn) {
  let c = FV_CACHE[key];
  if (!c) {
    c = document.createElement('canvas'); c.width = Math.ceil(w * 2); c.height = Math.ceil(h * 2);
    const saved = ctx, keepT = TT; ctx = c.getContext('2d'); TT = 0; ctx.setTransform(2, 0, 0, 2, -x0 * 2, -y0 * 2);
    try { fn(); } finally { ctx = saved; TT = keepT; }
    FV_CACHE[key] = c;
  }
  ctx.drawImage(c, x0, y0, w, h);
}
// ---------------------------------------------------------------- houses
const FV_COLS = ['#ff6b5a', '#ffd23f', '#5bc0ff', '#9be37a', '#ff9fb5', '#b89cff', '#ff9f43', '#4fd1c5', '#f2ead8', '#e8845a', '#7ad3ff', '#ffb3d0'];
// one house, bottom-left at (x, y); o: { night, tank, brick, door, win, antenna, laje }
function cbShack(x, y, w, h, c, o = {}) {
  const lw = o.lw ?? Math.max(2, Math.min(4.5, w / 30));
  if (o.brick) {   // bare bricks, the colour only on a painted band
    cbShape(cbP.rr(x, y - h, w, h, 3), '#c8714a', { bb: [y - h, y], shade: Math.min(8, w / 14), lw });
    ctx.save(); ctx.beginPath(); ctx.rect(x, y - h, w, h); ctx.clip(); ctx.strokeStyle = 'rgba(110,45,25,0.45)'; ctx.lineWidth = Math.max(1, w / 90);
    const bh = Math.max(5, h / 9); for (let yy = y - h + bh, r = 0; yy < y; yy += bh, r++) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); for (let xx = x + (r % 2 ? bh : 0); xx < x + w; xx += bh * 2) { ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy - bh); ctx.stroke(); } }
    ctx.restore();
    ctx.fillStyle = c; ctx.fillRect(x + lw / 2, y - h * 0.32, w - lw, h * 0.32 - lw / 2);
  } else cbShape(cbP.rr(x, y - h, w, h, 3), c, { bb: [y - h, y], shade: Math.min(9, w / 12), lw });
  // the laje: a slab edge with rebar on top
  cbShape(cbP.rr(x - w * 0.04, y - h - h * 0.08, w * 1.08, h * 0.1, 2), '#d9d2c4', { flat: true, shade: 0, lw: lw * 0.8 });
  if (o.laje !== false && w > 40) { ctx.save(); ctx.strokeStyle = '#6e5a4a'; ctx.lineWidth = Math.max(1.5, w / 60); for (const fx of [0.12, 0.88]) { ctx.beginPath(); ctx.moveTo(x + w * fx, y - h - h * 0.08); ctx.lineTo(x + w * fx, y - h - h * 0.24); ctx.stroke(); } ctx.restore(); }
  // windows (lit at night)
  const nw = o.win ?? (w > h * 1.3 ? 2 : 1), ww = w * (nw === 2 ? 0.24 : 0.34), wh = h * 0.3;
  for (let k = 0; k < nw; k++) {
    const wx = x + (nw === 2 ? w * (0.16 + k * 0.44) : (o.door ? w * 0.56 : w * 0.33)), wy = y - h * 0.78;
    const lit = o.night && ((x * 7 + k * 13 + h) % 5) > 1;
    cbShape(cbP.rr(wx, wy, ww, wh, 2), lit ? '#ffd86b' : '#3a4a66', { flat: true, shade: 0, lw: lw * 0.8 });
    if (lit && o.glow !== false) { ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(wx + ww / 2, wy + wh / 2, ww * 1.6, '#ffc94d', 0.35); ctx.restore(); }
    if (!lit) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(wx + ww * 0.12, wy + wh * 0.12, ww * 0.22, wh * 0.5); }
  }
  if (o.door) cbShape(cbP.rr(x + w * 0.14, y - h * 0.6, w * 0.26, h * 0.6, [w * 0.04, w * 0.04, 0, 0]), cbTone(c, -0.35), { flat: true, shade: 0, lw: lw * 0.8 });
  if (o.tank) {   // the blue water tank on the laje
    const tx = x + w * (o.tank === 2 ? 0.3 : 0.68), tw = Math.min(w * 0.36, h * 0.55), ty = y - h - h * 0.08;
    cbShape(cbP.rr(tx - tw / 2, ty - tw * 0.62, tw, tw * 0.62, tw * 0.08), '#2f7fd8', { bb: [ty - tw * 0.62, ty], shade: Math.min(6, tw / 8), lw: lw * 0.8 });
    cbShape(cbP.ell(tx, ty - tw * 0.62, tw * 0.5, tw * 0.12), '#5aa7f0', { flat: true, shade: 0, lw: lw * 0.8 });
  }
  if (o.antenna) cbLine([[x + w * 0.2, y - h - h * 0.08], [x + w * 0.2, y - h - h * 0.55], [x + w * 0.05, y - h - h * 0.45]], { w: Math.max(1.5, lw * 0.6), c: '#4a4a52' });
}
// a hill packed with houses (drawn back to front). cx: centre, base: foot of the hill, hw: half-width, hh: height.
function cbFavelaHill(cx, base, hw, hh, seed, o = {}) {
  const R = RNG(seed), prof = (dx) => hh * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(dx) / hw, 2)), 0.75);
  const green = o.green || '#5fb85a';
  const P = []; for (let i = 0; i <= 24; i++) { const dx = -hw * 1.08 + i * hw * 2.16 / 24; P.push([cx + dx, base - prof(dx * 0.93) - 10]); }
  P.push([cx + hw * 1.1, base + 40], [cx - hw * 1.1, base + 40]);
  cbShape(cbP.smooth(P), green, { bb: [base - hh, base], shade: 16, lw: 6 });
  // trees on the crest
  for (let i = 0; i < (o.trees ?? 9); i++) { const dx = R.r(-hw * 0.9, hw * 0.9), ty = base - prof(dx) + 8; cbShape(cbP.ell(cx + dx, ty, R.r(22, 40) * (o.s || 1), R.r(18, 30) * (o.s || 1)), cbTone(green, -0.12), { bb: [ty - 30, ty + 30], shade: 6, lw: 4 }); }
  const rows = o.rows || 16, rowH = hh / rows * 1.05;
  for (let r = rows - 1; r >= 0; r--) {
    const y = base - r * rowH * 0.92, k = 0.55 + 0.45 * (1 - r / rows), hwR = Math.sqrt(Math.max(0, 1 - Math.pow((r * rowH * 0.92 + rowH * 0.6) / hh, 1.0 / 0.75))) * hw;
    if (hwR < 30) continue;
    let x = cx - hwR + R.r(-10, 10);
    while (x < cx + hwR - 20) {
      const w = R.r(46, 92) * k * (o.s || 1), h = R.r(rowH * 1.0, rowH * 1.5);
      if (x + w > cx + hwR + 10) break;
      cbShack(x, y + R.r(-4, 4), w, h, FV_COLS[Math.floor(R.r(0, FV_COLS.length))], { night: o.night, brick: R.r(0, 1) < 0.3, tank: R.r(0, 1) < 0.35 ? (R.r(0, 1) < 0.5 ? 1 : 2) : 0, door: r === 0 && R.r(0, 1) < 0.6, antenna: R.r(0, 1) < 0.12, glow: !o.night || R.r(0, 1) < 0.5 });
      x += w + R.r(-6, 3);
    }
  }
  if (o.wires) { ctx.save(); ctx.strokeStyle = 'rgba(40,30,30,0.55)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { const y = base - R.r(0.15, 0.6) * hh, x0 = cx - hw * R.r(0.3, 0.8), x1 = cx + hw * R.r(0.3, 0.8); ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y + 40, x1, y - R.r(-30, 30)); ctx.stroke(); } ctx.restore(); }
}
// ---------------------------------------------------------------- Rio: sky, the two-humped mountain, the statue on the peak, the sea
const SKY = {
  day: ['#4fb3f0', '#bfe8ff'], sunset: ['#5a3c8f', '#ff8a5c', '#ffd09a'], night: ['#121636', '#2c2a63'], old: ['#e9c98e', '#f6e6c2'],
};
function cbSky(kind = 'day') {
  const c = SKY[kind], g = ctx.createLinearGradient(0, -300, 0, FLOOR);
  c.forEach((v, i) => g.addColorStop(i / (c.length - 1), v)); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
  if (kind === 'night') { const R = RNG('stars'); for (let i = 0; i < 70; i++) { ctx.save(); ctx.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(TT * 2 + i)); cbSparkle(R.r(-200, W + 200), R.r(-300, 700), R.r(4, 9)); ctx.restore(); } }
}
function cbStatue(x, y, s, c = '#f2ead8') {   // the open-armed statue on the peak (a tiny silhouette)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-9, -30, 18, 30, 3), cbTone(c, -0.1), { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.poly([[-10, -30], [10, -30], [7, -96], [-7, -96]]), c, { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.rr(-48, -94, 96, 13, 5), c, { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.ell(0, -106, 9, 10), c, { flat: true, shade: 0, lw: 3 });
  ctx.restore();
}
function cbRioMountains(o = {}) {
  const night = o.night, m1 = night ? '#2a3c5a' : (o.sunset ? '#7b5a8f' : '#6fae8a'), m2 = night ? '#22304a' : (o.sunset ? '#9a6a96' : '#8cc4a0');
  cbShape(cbP.smooth([[-200, 900], [60, 560], [190, 430], [300, 520], [380, 470], [520, 760], [700, 900], [-200, 980]]), m2, { bb: [430, 900], shade: 14, lw: 5 });   // two brothers
  cbShape(cbP.smooth([[520, 900], [760, 520], [840, 330], [900, 360], [980, 600], [1300, 900], [1300, 980], [520, 980]]), m1, { bb: [330, 900], shade: 14, lw: 5 });   // the peak
  cbStatue(870, 345, 0.9, night ? '#dcd6ff' : '#fff8ea');
  if (night) { ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(870, 300, 120, '#c9c3ff', 0.45); ctx.restore(); }
}
function cbSea(y, h = 220, night = false) {
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, night ? '#1d3a6a' : '#2a9fd6'); g.addColorStop(1, night ? '#13284a' : '#62c8ee');
  ctx.fillStyle = g; ctx.fillRect(-600, y, W + 1200, h);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let r = 0; r < 3; r++) { ctx.beginPath(); for (let x = -300; x <= W + 300; x += 30) { const yy = y + 30 + r * 60 + Math.sin(x * 0.02 + TT * 2 + r) * 7; x === -300 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
  ctx.restore();
}
// the street in front (a slope of cracked concrete with a gutter)
function cbStreet(y, c = '#cbbfae') {
  cbShape(cbP.rr(-600, y, W + 1200, H, 0), c, { bb: [y, y + 500], shade: 0, lw: 6 });
  ctx.save(); ctx.strokeStyle = 'rgba(90,70,60,0.25)'; ctx.lineWidth = 4; for (const [a, b] of [[120, 30], [520, -20], [860, 40]]) { ctx.beginPath(); ctx.moveTo(a, y + 80); ctx.lineTo(a + 60, y + 140 + b); ctx.lineTo(a + 40, y + 220); ctx.stroke(); } ctx.restore();
}
// the standard wide set: sky, mountains, sea, the hill, the street
function setFavela(lt, o = {}) {
  const kind = o.sky || 'day', night = kind === 'night';
  cbSky(kind);
  if (kind === 'day') { cbClouds(-100 + mod(lt * 20, 200), 120, 520, 120, 'c1'); cbClouds(640 - mod(lt * 14, 200), 260, 420, 100, 'c2'); }
  if (kind === 'sunset') { ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(300, 820, 600, '#ffcf8a', 0.6); ctx.restore(); cbShape(cbP.ell(300, 820, 90, 90), '#ffd86b', { flat: true, shade: 0, line: false }); }
  cbCached('mnt-' + kind, -300, 250, W + 600, 760, () => cbRioMountains({ night, sunset: kind === 'sunset' }));
  if (o.sea !== false) cbSea(900, 240, night);
  cbCached('hill-' + (o.seed || 'r') + kind, -400, 200, W + 800, 1000, () => cbFavelaHill(540 + (o.dx || 0), FLOOR + 40, o.hw || 760, o.hh || 760, o.seed || 'rocinha', { night, rows: o.rows || 15, wires: true }));
  cbStreet(FLOOR + 30, night ? '#6a6380' : '#cbbfae');
  if (night) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(70,60,140,0.25)'; ctx.fillRect(-600, -600, W + 1200, H + 1200); ctx.restore(); }
  else cbLightWash(800, 300, 1200, 'ffe7b0', 0.28);
}
// a near row of houses at street level (the alley walls, the backdrop of a close shot)
function cbHouseRow(y, seed, o = {}) {
  const R = RNG(seed); let x = -260;
  while (x < W + 260) { const w = R.r(170, 260), h = R.r(300, 460); cbShack(x, y, w, h, FV_COLS[Math.floor(R.r(0, FV_COLS.length))], { night: o.night, brick: R.r(0, 1) < 0.35, tank: R.r(0, 1) < 0.5 ? 1 : 0, door: R.r(0, 1) < 0.7, antenna: R.r(0, 1) < 0.3, lw: 5 }); x += w + R.r(-4, 6); }
}
function setStreetClose(lt, o = {}) {
  const kind = o.sky || 'day', night = kind === 'night';
  cbSky(kind);
  if (kind === 'day') cbClouds(100 + mod(lt * 24, 200), 160, 520, 110, 'c3');
  cbCached('hillfar-' + kind, -300, 200, W + 600, 900, () => { cbRioMountains({ night, sunset: kind === 'sunset' }); cbFavelaHill(540, 980, 900, 560, 'far', { night, rows: 12, s: 0.8, trees: 6 }); });
  cbCached('row-' + (o.seed || 'a') + kind, -300, 500, W + 600, 700, () => cbHouseRow(FLOOR + 30, o.seed || 'rowA', { night }));
  cbStreet(FLOOR + 30, night ? '#6a6380' : '#cbbfae');
  if (night) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(70,60,140,0.22)'; ctx.fillRect(-600, -600, W + 1200, H + 1200); ctx.restore(); }
  else cbLightWash(820, 260, 1200, 'ffe7b0', 0.3);
}
// ---------------------------------------------------------------- the globe (orthographic, rough cartoon continents)
const GEO = [
  [[-80, 10], [-75, 11], [-62, 10], [-50, 0], [-35, -5], [-39, -15], [-48, -28], [-58, -38], [-65, -55], [-73, -50], [-72, -30], [-70, -18], [-81, -5], [-80, 10]],
  [[-168, 66], [-140, 70], [-95, 72], [-80, 63], [-60, 55], [-66, 45], [-75, 35], [-80, 25], [-97, 26], [-97, 20], [-87, 15], [-80, 8], [-92, 15], [-105, 20], [-117, 32], [-124, 40], [-125, 49], [-135, 58], [-150, 60], [-165, 55], [-168, 66]],
  [[-50, 60], [-42, 60], [-20, 70], [-20, 80], [-50, 82], [-60, 77], [-50, 60]],
  [[-17, 15], [-17, 21], [-6, 36], [10, 37], [32, 31], [35, 28], [43, 12], [51, 11], [40, -5], [40, -15], [35, -25], [20, -35], [15, -28], [12, -6], [8, 4], [-8, 4], [-17, 15]],
  [[-10, 36], [-9, 43], [-2, 48], [5, 54], [10, 58], [5, 62], [15, 69], [30, 71], [60, 69], [80, 73], [110, 77], [140, 72], [180, 68], [170, 60], [160, 57], [140, 50], [130, 43], [122, 30], [120, 22], [108, 20], [105, 10], [100, 2], [98, 15], [90, 22], [80, 15], [77, 8], [72, 20], [60, 25], [57, 22], [52, 16], [44, 12], [38, 20], [35, 30], [27, 36], [22, 40], [15, 40], [12, 44], [3, 43], [-1, 37], [-10, 36]],
  [[114, -22], [122, -18], [131, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38], [131, -31], [115, -34], [114, -22]],
  [[-6, 50], [1, 51], [-2, 57], [-5, 58], [-6, 50]],
  [[44, -16], [50, -15], [48, -25], [44, -24], [44, -16]],
  [[130, 33], [141, 36], [142, 43], [138, 38], [130, 33]],
  [[95, 5], [105, -6], [115, -8], [120, -3], [110, 1], [100, 3], [95, 5]],
];
const RIO = [-43.2, -22.9];
function geoXYZ(lon, lat, lon0, lat0) {
  const d = Math.PI / 180, l = (lon - lon0) * d, p = lat * d, p0 = lat0 * d;
  return [Math.cos(p) * Math.sin(l), Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l), Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l)];
}
function cbGlobe(x, y, r, lon0, lat0 = 0, o = {}) {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 20;
  ctx.fillStyle = '#2f86d6'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  const og = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); og.addColorStop(0, '#5bb4f2'); og.addColorStop(1, '#1f6cbc');
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.fillStyle = og; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  for (const poly of GEO) {
    ctx.beginPath(); let first = true, vis = false;
    for (const [lo, la] of poly) { let [px, py, pz] = geoXYZ(lo, la, lon0, lat0); if (pz < 0) { const m = Math.hypot(px, py) || 1; px /= m; py /= m; } else vis = true; const X = x + px * r, Y = y - py * r; first ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); first = false; }
    if (!vis) continue; ctx.closePath(); ctx.fillStyle = '#7fd16a'; ctx.fill(); ctx.lineWidth = Math.max(2, r / 90); ctx.strokeStyle = '#3d7a3a'; ctx.stroke();
  }
  // antarctica rim
  ctx.fillStyle = '#f4f8ff'; ctx.beginPath(); let f = true; for (let lo = -180; lo <= 180; lo += 10) { let [px, py, pz] = geoXYZ(lo, -72, lon0, lat0); if (pz < 0) { const m = Math.hypot(px, py) || 1; px /= m; py /= m; } f ? ctx.moveTo(x + px * r, y - py * r) : ctx.lineTo(x + px * r, y - py * r); f = false; } ctx.lineTo(x + r, y + r); ctx.lineTo(x - r, y + r); ctx.closePath(); ctx.fill();
  // shading + rim light
  const sh = ctx.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.2, x, y, r * 1.05); sh.addColorStop(0, 'rgba(255,255,255,0.18)'); sh.addColorStop(0.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(10,20,60,0.45)');
  ctx.fillStyle = sh; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
  ctx.save(); ctx.lineWidth = Math.max(5, r / 40); ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
  const [px, py, pz] = geoXYZ(RIO[0], RIO[1], lon0, lat0);
  return { x: x + px * r, y: y - py * r, vis: pz > 0.1 };
}
// a map pin (tip at x, y)
function cbPin(x, y, s, c = '#e0403a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbFloorShadow(0, 4, 30, 9, 0.4);
  cbShape(() => { ctx.moveTo(0, 0); ctx.bezierCurveTo(-18, -34, -44, -58, -44, -88); ctx.arc(0, -88, 44, Math.PI, 0); ctx.bezierCurveTo(44, -58, 18, -34, 0, 0); ctx.closePath(); }, c, { bb: [-132, 0], shade: 9, lw: 6 });
  cbShape(cbP.ell(0, -88, 17, 17), '#fff', { flat: true, shade: 0, lw: 4 });
  ctx.restore();
}
// a starry space background for the globe
function setSpace(lt) {
  const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 1400); g.addColorStop(0, '#2c3a7a'); g.addColorStop(1, '#0e1430'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
  const R = RNG('space'); for (let i = 0; i < 90; i++) { ctx.save(); ctx.globalAlpha = 0.3 + 0.6 * Math.abs(Math.sin(lt * 1.5 + i)); cbSparkle(R.r(-300, W + 300), R.r(-300, H + 300), R.r(3, 8)); ctx.restore(); }
}
// ---------------------------------------------------------------- vehicles and street things
function cbMoto(x, y, s, lt, o = {}) {   // a red street bike, facing right; o.riders: [fn(seatX, seatY)], o.speed
  const sp = o.speed ?? 1, c = o.color || '#e0403a';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(o.tilt || 0);
  cbFloorShadow(0, 0, 210, 26, 0.35);
  for (const wx of [-140, 140]) { ctx.save(); ctx.translate(wx, -70); ctx.rotate(lt * 14 * sp); cbShape(cbP.ell(0, 0, 70, 70), '#2b2b33', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(0, 0, 40, 40), '#cfd4dc', { flat: true, shade: 0, lw: 5 }); for (let k = 0; k < 5; k++) { const a = k * TAU / 5; cbLine([[0, 0], [Math.cos(a) * 38, Math.sin(a) * 38]], { w: 5, c: '#7a7f8a' }); } ctx.restore(); }
  cbLine([[140, -70], [95, -200], [70, -250]], { w: 14, c: '#3a3f48' });   // fork
  cbShape(cbP.smooth([[-150, -150], [-40, -175], [60, -190], [110, -170], [90, -120], [-60, -110], [-150, -120]]), c, { bb: [-190, -110], shade: 9, lw: 6 });   // tank + body
  cbShape(cbP.rr(-90, -200, 150, 30, 14), '#2b2b33', { flat: true, shade: 0, lw: 5 });   // seat
  cbShape(cbP.rr(-60, -120, 130, 60, 14), '#9aa1ad', { bb: [-120, -60], shade: 6, lw: 5 });   // engine
  cbLine([[-50, -75], [-190, -60]], { w: 12, c: '#b8bec8' });   // exhaust
  cbShape(cbP.ell(80, -230, 28, 22), '#fff3b0', { flat: true, shade: 0, lw: 5 });   // headlight
  cbLine([[40, -270], [100, -262]], { w: 9, c: '#2b2b33' });   // handlebar
  if (o.brand) { ctx.save(); ctx.translate(-20, -150); ctx.rotate(-0.08); cbText(o.brand, 0, 12, 34, { color: '#fff', stroke: 6 }); ctx.restore(); }
  if (sp > 0.3) for (let k = 0; k < 3; k++) { const u = mod(lt * 2.5 + k / 3, 1); ctx.save(); ctx.globalAlpha = (1 - u) * 0.6; cbShape(cbP.ell(-210 - u * 120, -60 - u * 30, 18 + u * 26, 14 + u * 20), '#d8d4ce', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  const R = o.riders || []; R.forEach((f) => f(-10, -190));
  ctx.restore();
}
function cbHelmet(g, c = '#2b2b33') { const [hx, hy] = g.head, r = g.r; cbShape(() => { ctx.moveTo(hx - r * 1.1, hy + r * 0.1); ctx.bezierCurveTo(hx - r * 1.15, hy - r * 1.35, hx + r * 1.15, hy - r * 1.35, hx + r * 1.1, hy + r * 0.1); ctx.closePath(); }, c, { bb: [hy - r * 1.2, hy], shade: 8, lw: 5 }); ctx.save(); ctx.globalAlpha = 0.55; cbShape(cbP.rr(hx - r * 0.2, hy - r * 0.55, r * 1.2, r * 0.45, r * 0.15), '#9fd4ff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
function cbCar(x, y, s, o = {}) {   // a little hatchback, facing the viewer
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + (o.sq || 0)), s * (1 - (o.sq || 0)));
  cbFloorShadow(0, 0, 230, 30, 0.35);
  for (const wx of [-150, 150]) cbShape(cbP.rr(wx - 40, -70, 80, 70, 16), '#2b2b33', { flat: true, shade: 0, lw: 6 });
  cbShape(cbP.rr(-210, -230, 420, 180, 46), o.color || '#ff6b5a', { bb: [-230, -50], shade: 10, lw: 6 });
  cbShape(cbP.rr(-150, -340, 300, 130, [60, 60, 10, 10]), o.color || '#ff6b5a', { bb: [-340, -210], shade: 8, lw: 6 });
  cbShape(cbP.rr(-122, -320, 244, 96, [46, 46, 6, 6]), '#9fd4ff', { flat: true, shade: 0, lw: 5 });
  for (const sx of [-1, 1]) cbShape(cbP.ell(sx * 145, -150, 34, 26), o.lit ? '#fff3b0' : '#fff8e0', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(-80, -120, 160, 34, 8), '#e8e2d6', { flat: true, shade: 0, lw: 4 });
  ctx.restore();
}
// the light pole with the "gatos": a tangle of wires running to the houses
function cbPole(x, y, s, lt, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-22, -900, 44, 900, 8), '#b9b2a6', { bb: [-900, 0], shade: 8, lw: 6 });
  cbShape(cbP.rr(-150, -860, 300, 26, 6), '#8a8378', { flat: true, shade: 0, lw: 5 });
  for (const ix of [-120, -40, 40, 120]) cbShape(cbP.ell(ix, -870, 12, 14), '#e8e2d6', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.rr(30, -700, 110, 80, 10), '#6f7a86', { bb: [-700, -620], shade: 6, lw: 5 });   // transformer
  const R = RNG('wires'), cols = ['#2b2b33', '#e0403a', '#3d8fe0', '#2b2b33', '#ffd23f', '#2fa36b', '#2b2b33', '#ff9f43'];
  for (let i = 0; i < (o.n ?? 16); i++) {
    const sx = R.r(-140, 140), sy = -860 + R.r(-10, 30), ex = (i % 2 ? 1 : -1) * R.r(500, 900), ey = R.r(-700, -300), sag = R.r(60, 220) + Math.sin(lt * 2 + i) * 8;
    cbLine([[sx, sy], [(sx + ex) / 2, Math.max(sy, ey) + sag], [ex, ey]], { curve: true, w: R.r(4, 7), c: cols[i % cols.length] });
  }
  // the knot of wires
  for (let k = 0; k < 10; k++) { const a = k * 0.7 + lt * 0.3; cbLine([[-110 + k * 22, -830], [-60 + Math.sin(a) * 90, -760 + Math.cos(a * 1.3) * 40], [60 + k * 8, -800]], { curve: true, w: 5, c: cols[k % cols.length] }); }
  ctx.restore();
}
function cbSparks(x, y, lt, t0 = 0, n = 10) {
  if (lt < t0) return; const u = mod((lt - t0) * 2.2, 1), R = RNG('spk' + Math.floor((lt - t0) * 2.2));
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(x, y, 120 * (1 - u), '#fff3a0', 0.8 * (1 - u)); ctx.restore();
  for (let i = 0; i < n; i++) { const a = R.r(0, TAU), d = (40 + R.r(0, 160)) * EZ.o3(u); cbLine([[x + Math.cos(a) * d * 0.6, y + Math.sin(a) * d * 0.6 + u * u * 80], [x + Math.cos(a) * d, y + Math.sin(a) * d + u * u * 120]], { w: 6 * (1 - u) + 1, c: i % 2 ? '#fff3a0' : '#ffb22e' }); }
}
function cbCat(x, y, s, lt, c = '#ff9f43') {   // a cat sitting on a wire, tail swinging
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbLine([[30, -20], [80 + Math.sin(lt * 3) * 30, 40], [60 + Math.sin(lt * 3) * 50, 90]], { curve: true, w: 14, c: CB.line }); cbLine([[30, -20], [80 + Math.sin(lt * 3) * 30, 40], [60 + Math.sin(lt * 3) * 50, 90]], { curve: true, w: 8, c });
  cbShape(cbP.ell(0, -40, 50, 46), c, { bb: [-86, 6], shade: 6, lw: 5 });
  cbShape(cbP.ell(0, -110, 44, 40), c, { bb: [-150, -70], shade: 6, lw: 5 });
  for (const sx of [-1, 1]) cbShape(cbP.poly([[sx * 40, -128], [sx * 30, -170], [sx * 10, -142]]), c, { flat: true, shade: 0, lw: 4 });
  for (const sx of [-1, 1]) cbShape(cbP.ell(sx * 16, -112, 6, 9), CB.line, { flat: true, shade: 0, line: false });
  cbShape(cbP.poly([[-5, -98], [5, -98], [0, -92]]), '#ff8aa0', { flat: true, shade: 0, lw: 2 });
  for (const sx of [-1, 1]) for (const k of [-1, 1]) cbLine([[sx * 22, -96 + k * 4], [sx * 58, -100 + k * 10]], { w: 2, c: CB.line });
  ctx.restore();
}
// the baile funk wall of speakers
function cbSpeakerWall(x, y, cols, rows, lt, bpm = 130) {
  const beat = Math.pow(1 - mod(lt * bpm / 60, 1), 3), sz = 150;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const sx = x + (c - (cols - 1) / 2) * sz, sy = y - r * sz;
    cbShape(cbP.rr(sx - sz / 2 + 4, sy - sz + 4, sz - 8, sz - 8, 10), '#2a2a34', { bb: [sy - sz, sy], shade: 7, lw: 5 });
    const k = 1 + 0.08 * beat * ((r + c) % 2 ? 1 : 0.6);
    cbShape(cbP.ell(sx, sy - sz / 2, 46 * k, 46 * k), '#4a4a58', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.ell(sx, sy - sz / 2, 18 * k, 18 * k), '#1a1a22', { flat: true, shade: 0, lw: 3 });
  }
}
function cbDiscoLights(lt, y = 120) {
  const cols = ['#ff3d9a', '#3dd6ff', '#ffe03d', '#8a5cff', '#3dff8a'];
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 5; i++) { const a = Math.sin(lt * 1.7 + i * 1.3) * 0.6, x = 100 + i * 220; ctx.save(); ctx.translate(x, y); ctx.rotate(a); const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, cols[i] + 'aa'); g.addColorStop(1, cols[i] + '00'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(180, 1300); ctx.lineTo(-180, 1300); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// a delivery bag (the iFood red) on the back of the courier
function cbDeliveryBag(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.rr(-90, -90, 180, 170, 18), '#ea1d2c', { bb: [-90, 80], shade: 9, lw: 6 });
  cbShape(cbP.rr(-90, -90, 180, 34, [18, 18, 4, 4]), '#c4121f', { flat: true, shade: 0, lw: 5 });
  cbText('iFood', 0, 22, 46, { color: '#fff', stroke: 0 });
  ctx.restore();
}
// a stamp that slams in (screen space via cbDefer by the caller)
function cbStamp(str, x, y, size, k, c = '#e0403a', rot = -0.18) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = 2.2 - 1.2 * EZ.o3(clamp(k)); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 2);
  const w = cbTextW(str, size) + 80; ctx.lineWidth = 12; ctx.strokeStyle = c; ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.85, w, size * 1.5, 20); ctx.stroke(); cbText(str, 0, size * 0.33, size, { color: c, stroke: 0 }); ctx.restore();
}
// the "ticket to life" card of the series
function cbTicket(x, y, s, k, lines) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(-0.05);
  ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 12; ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.roundRect(-360, -170, 720, 340, 30); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([14, 12]); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(46,31,28,0.35)'; ctx.beginPath(); ctx.moveTo(-360, -100); ctx.lineTo(360, -100); ctx.stroke(); ctx.restore();
  cbText('BILHETE PRA VIDA', 0, -122, 32, { color: '#a08a7a', stroke: 0 });
  if (lines[0].startsWith('Brasil')) { const tw = cbTextW(lines[0], 44); opFlagBR(-tw / 2 - 74, -74, 56, 38); ctx.lineWidth = 3; ctx.strokeStyle = CB.line; ctx.strokeRect(-tw / 2 - 74, -74, 56, 38); cbText(lines[0], 18, -42, 44, { color: CB.line, stroke: 0 }); }
  else cbText(lines[0], 0, -42, 44, { color: CB.line, stroke: 0 });
  cbText(lines[1], 0, 76, 110, { color: '#ff9f2e', stroke: 12 });
  cbText(lines[2], 0, 140, 34, { color: '#6a5a50', stroke: 0 });
  ctx.restore();
}
// a person icon of the 1-in-4 grid
function cbPersonIcon(x, y, s, c) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.ell(0, -70, 30, 30), c, { bb: [-100, -40], shade: 5, lw: 5 }); cbShape(cbP.rr(-45, -36, 90, 80, [40, 40, 10, 10]), c, { bb: [-36, 44], shade: 6, lw: 5 }); ctx.restore(); }
// the favela plant: a spiny shrub with white flowers
function cbFavelaPlant(x, y, s, lt, hit = 0) {
  ctx.save(); ctx.translate(x + Math.sin(lt * 30) * 8 * hit, y); ctx.scale(s, s);
  cbLine([[0, 0], [0, -260]], { w: 16, c: '#7a5a3a' });
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.36, L = 150 + (i % 3) * 30, bx = Math.cos(a) * L, by = -200 + Math.sin(a) * L * 0.8;
    cbLine([[0, -140 - i * 10], [bx * 0.6, by + 30]], { w: 7, c: '#7a5a3a' });
    ctx.save(); ctx.translate(bx * 0.8, by + 10); ctx.rotate(a + Math.PI / 2 + wig(lt, 2, 0.05));
    cbShape(cbP.poly([[0, -70], [26, -40], [14, -36], [34, 0], [16, 0], [22, 40], [0, 22], [-22, 40], [-16, 0], [-34, 0], [-14, -36], [-26, -40]]), '#4f9a3a', { bb: [-70, 40], shade: 5, lw: 4 });
    for (let k = 0; k < 4; k++) cbLine([[(k - 1.5) * 12, -20 + k * 10], [(k - 1.5) * 12 + 10, -30 + k * 10]], { w: 2, c: '#e8f4d8' });   // stinging hairs
    ctx.restore();
    if (i % 2 === 0) { const fx = bx * 0.9, fy = by - 20; for (let p = 0; p < 5; p++) { const pa = p * TAU / 5 + lt; cbShape(cbP.ell(fx + Math.cos(pa) * 12, fy + Math.sin(pa) * 12, 9, 9), '#ffffff', { flat: true, shade: 0, lw: 2.5 }); } cbShape(cbP.ell(fx, fy, 6, 6), '#ffd23f', { flat: true, shade: 0, lw: 2 }); }
  }
  ctx.restore();
}
// a stylised top-down map of Rio's coast (for the "more than a thousand" dots)
function cbRioMap(x, y, s, k = 1, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-460, -560, 920, 1120, 40), '#7fc6ee', { flat: true, shade: 0, lw: 7 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-460, -560, 920, 1120, 40); ctx.clip();
  cbShape(cbP.smooth([[-470, -570], [470, -570], [470, 120], [300, 200], [180, 60], [90, 220], [-60, 160], [-200, 300], [-330, 220], [-470, 300]]), '#f0e3c4', { flat: true, shade: 0, lw: 6 });
  for (const [mx, my, rx, ry] of [[-240, -200, 120, 90], [60, -320, 150, 100], [250, -60, 110, 80], [-60, 20, 90, 70]]) cbShape(cbP.ell(mx, my, rx, ry), '#6fb35f', { bb: [my - ry, my + ry], shade: 6, lw: 5 });
  cbShape(cbP.smooth([[330, -470], [420, -420], [400, 40], [320, 60], [290, -200]]), '#6fc0ea', { flat: true, shade: 0, lw: 5 });   // the bay
  const R = RNG('dots'), n = Math.floor(260 * clamp(k));
  for (let i = 0; i < n; i++) { const px = R.r(-420, 400), py = R.r(-520, 180); const u = clamp((k * 260 - i) / 8); ctx.save(); ctx.translate(px, py); ctx.scale(u, u); ctx.fillStyle = FV_COLS[i % FV_COLS.length]; ctx.strokeStyle = CB.line; ctx.lineWidth = 2; ctx.fillRect(-8, -8, 16, 16); ctx.strokeRect(-8, -8, 16, 16); ctx.restore(); }
  ctx.restore();
  ctx.restore();
}
// a clipboard with the census count
function cbClipboard(x, y, s, val, k = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot ?? 0.04);
  cbShape(cbP.rr(-230, -280, 460, 560, 26), '#c98f5a', { bb: [-280, 280], shade: 9, lw: 7 });
  cbShape(cbP.rr(-190, -230, 380, 480, 12), '#fffdf4', { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.rr(-80, -300, 160, 60, 14), '#9aa1ad', { bb: [-300, -240], shade: 5, lw: 5 });
  cbText(o.head || 'CONTAGEM OFICIAL', 0, -170, 30, { color: '#6a5a50', stroke: 0 });
  cbText(o.str || Math.round(val * EZ.o3(clamp(k))).toLocaleString('pt-BR'), 0, 40, o.size || 104, { color: o.color || '#ff9f2e', stroke: 12 });
  cbText(o.foot || 'CENSO 2022', 0, 180, 30, { color: '#a08a7a', stroke: 0 });
  ctx.restore();
}
// a tower block of a rich neighbourhood
function cbTower(x, y, w, h, c = '#e8eef6', o = {}) {
  cbShape(cbP.rr(x - w / 2, y - h, w, h, 6), c, { bb: [y - h, y], shade: 10, lw: 5 });
  for (let r = 0; r < Math.floor(h / 70) - 1; r++) for (let k = 0; k < Math.floor(w / 60); k++) { const lit = o.night && (r * 3 + k * 5) % 4; cbShape(cbP.rr(x - w / 2 + 16 + k * 60, y - h + 26 + r * 70, 40, 44, 4), lit ? '#ffd86b' : (o.glass || '#9fd4ff'), { flat: true, shade: 0, lw: 2.5 }); }
  if (o.pool) cbShape(cbP.rr(x - w / 2 + 10, y - h - 18, w - 20, 18, 4), '#5bd0ff', { flat: true, shade: 0, lw: 3 });
}
// a tourist (sun hat, camera, sunburnt)
const TUR = (i, o = {}) => ({ age: 'adult', skin: cbMix(CB.skin.light, '#ff7a6a', 0.25), pants: '#d9c49a', ...[
  { hair: { style: 'short', color: CB.hair.blond }, top: { type: 'shirt', color: '#ff9fb5' } },
  { hair: { style: 'long', color: CB.hair.auburn }, top: { type: 'shirt', color: '#9be37a' } },
  { hair: { style: 'messy', color: CB.hair.brown }, glasses: true, top: { type: 'shirt', color: '#7ad3ff' } },
][i % 3], key: 'tu' + i, ...o });
function cbSunHat(g, c = '#f2e2b0') { const [hx, hy] = g.head, r = g.r; cbShape(cbP.ell(hx, hy - r * 0.55, r * 1.45, r * 0.32), c, { bb: [hy - r * 0.9, hy - r * 0.2], shade: 5, lw: 4 }); cbShape(() => { ctx.moveTo(hx - r * 0.8, hy - r * 0.6); ctx.bezierCurveTo(hx - r * 0.8, hy - r * 1.4, hx + r * 0.8, hy - r * 1.4, hx + r * 0.8, hy - r * 0.6); ctx.closePath(); }, c, { bb: [hy - r * 1.4, hy - r * 0.6], shade: 6, lw: 4 }); cbShape(cbP.rr(hx - r * 0.8, hy - r * 0.78, r * 1.6, r * 0.18, 4), '#e0403a', { flat: true, shade: 0, lw: 3 }); }
// the dancer silhouette of the 1996 music video (a generic figure in a hat, not a likeness)
function cbDancer(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const k = Math.sin(lt * 7), c = '#1b1820';
  cbFloorShadow(0, 0, 120, 24, 0.4);
  cbLine([[0, -280], [-60 - 20 * k, -140], [-50, 0]], { w: 34, c }); cbLine([[0, -280], [50, -140 + 10 * k], [70 + 30 * k, -10 + 20 * k]], { w: 34, c });
  cbShape(cbP.rr(-60, -520, 120, 260, 40), c, { flat: true, shade: 0, line: false });
  cbLine([[-50, -490], [-150, -580 - 60 * k]], { w: 30, c }); cbLine([[50, -490], [130, -360 + 40 * k]], { w: 30, c });
  cbShape(cbP.ell(0, -580, 56, 60), c, { flat: true, shade: 0, line: false });
  cbShape(cbP.ell(0, -622, 110, 20), c, { flat: true, shade: 0, line: false }); cbShape(cbP.rr(-60, -690, 120, 70, [30, 30, 0, 0]), c, { flat: true, shade: 0, line: false });
  ctx.restore();
}
function cbMovieCam(x, y, s, lt) {   // a film camera on a tripod, reels spinning
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const a of [-0.35, 0, 0.35]) cbLine([[0, -330], [Math.sin(a) * 300, 0]], { w: 14, c: '#3a3f48' });
  cbShape(cbP.rr(-150, -470, 300, 160, 24), '#2b2b33', { bb: [-470, -310], shade: 8, lw: 6 });
  cbShape(cbP.rr(150, -430, 90, 80, 10), '#4a4a58', { flat: true, shade: 0, lw: 5 });
  for (const [rx, ry] of [[-70, -540], [70, -540]]) { ctx.save(); ctx.translate(rx, ry); ctx.rotate(lt * 6); cbShape(cbP.ell(0, 0, 70, 70), '#3a3f48', { flat: true, shade: 0, lw: 6 }); for (let k = 0; k < 3; k++) { const a = k * TAU / 3; cbShape(cbP.ell(Math.cos(a) * 34, Math.sin(a) * 34, 16, 16), '#1a1a22', { flat: true, shade: 0, lw: 3 }); } ctx.restore(); }
  cbShape(cbP.ell(-200, -380, 20, 20), '#e0403a', { flat: true, shade: 0, lw: 4 });
  if (Math.floor(lt * 3) % 2) { ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(-200, -380, 50, '#ff3d3d', 0.8); ctx.restore(); }
  ctx.restore();
}
// the music app on a phone: a green disc with a play button and sound waves
function cbMusicApp(x, y, s, lt) {
  cbPhone(x, y, s, { screen: () => {
    ctx.fillStyle = '#121212'; ctx.fillRect(-60, -110, 120, 220);
    cbShape(cbP.ell(0, -30, 40, 40), '#1ed760', { flat: true, shade: 0, line: false });
    for (let k = 0; k < 3; k++) { ctx.save(); ctx.strokeStyle = '#121212'; ctx.lineWidth = 6 - k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -10 + k * 10, 26 - k * 6, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = '#fff'; ctx.font = `900 18px ${CB.font}`; ctx.textAlign = 'center'; ctx.fillText('Spotify', 0, 36);
    for (let k = 0; k < 9; k++) { const hh = 6 + 18 * Math.abs(Math.sin(lt * 8 + k)); ctx.fillStyle = '#1ed760'; ctx.fillRect(-44 + k * 10, 80 - hh, 6, hh); }
  } });
}
