// =====================================================================
//  "Geboren im März" — its OWN cast and sets (nothing reused from Januar's or Februar's look):
//  the heroine Ida (brown braids, a crocus-purple headband, spring green), Mama Nadia (black curls), Papa Tom
//  (blond, round glasses), the midwife Birgit, the Kita teacher Frau Sommer, the Kita kids, the Easter friends
//  (Emil, Sara, Ben), the garden friends at 15, the travel pals at 18 (Can, Pia), the colleagues at 25 (Herr
//  Grau and Jana). Sets: the delivery room at dawn, the spring bedroom, the grey rainy window, the grey street,
//  the crocus meadow in front of the hospital, the Kita yard, the Kita stage, the Kita room with the cake,
//  the Easter garden, the garden party, the Yucatán sky, the pyramid at the equinox, the split day/night sky,
//  the grey office, the bright office, the horizon with the sun arc, the blooming park.
// =====================================================================
const MZ = '#4cb86a', MZ2 = '#2f8a4e', CROC = '#8e5bd9', CROC2 = '#b48cf0', SUNY = '#ffc93a';
const IDA_AGE = { 0: 'small', 6: 'small', 11: 'kid', 15: 'teen', 18: 'teen', 25: 'adult' };
const CROC_PATCH = (px, py) => { cbShape(cbP.ell(px, py, 21, 21), '#fff8e8', { flat: true, shade: 0, lw: 3 }); for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i - 1) * 0.5; cbShape(cbP.ell(px + Math.cos(a) * 7, py - 2 + Math.sin(a) * 7, 5, 10, a + Math.PI / 2), CROC, { flat: true, shade: 0, lw: 1.5 }); } cbLine([[px, py + 3], [px, py + 14]], { w: 3, c: MZ2 }); };
const IDA = (age, o = {}) => ({ age: IDA_AGE[age] || 'kid', skin: CB.skin.light, hair: { style: age >= 18 ? 'long' : 'braids', color: '#7a4a24' }, headband: CROC, freckles: age < 18, lashes: true, iris: '#5a7a3a', focus: 'ida',
  top: age >= 25 ? { type: 'shirt', color: MZ } : age >= 15 ? { type: 'jacket', color: MZ, inner: '#fff8e8' } : { type: 'hoodie', color: MZ, patch: CROC_PATCH },
  pants: age >= 15 ? '#34405e' : '#e8b83a', shoes: age >= 15 ? '#ffffff' : CROC, earrings: age >= 25 ? SUNY : undefined, key: 'ida' + age, ...o });
const NADIA = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'wavy', color: '#2a1610' }, lashes: true, iris: '#3a2a1a', earrings: SUNY, top: { type: 'gown', color: '#cfe8ff' }, key: 'nadia', focus: 'nadia', ...o });
const TOM = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'short', color: '#e0c070' }, glasses: '#3a3f4a', iris: '#3a6a9a', top: { type: 'cardigan', color: '#ff9f43', inner: '#ffffff' }, pants: '#3a4560', shoes: '#5a3a2a', key: 'tom', focus: 'tom', ...o });
const BIRGIT = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'bun', color: '#2a1a14' }, iris: '#3a2a1a', top: { type: 'shirt', color: '#5ac8c0' }, pants: '#5ac8c0', shoes: '#ffffff', key: 'birgit', focus: 'birgit', ...o });
const SOMMER = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'flowerbun', color: '#c8783a' }, lashes: true, iris: '#4a7a4a', top: { type: 'cardigan', color: '#ffd23f', inner: '#ffffff' }, pants: '#5a7aa8', key: 'sommer', focus: 'sommer', ...o });
const KITA = (i, o = {}) => ({ age: 'small', pants: '#3a4a6a', ...[
  { skin: CB.skin.dark, hair: { style: 'afro', color: '#1d1412' }, top: { type: 'tee', color: '#ff7a59' } },
  { skin: CB.skin.light, hair: { style: 'bob', color: '#f0d070' }, lashes: true, top: { type: 'dress', color: '#ff9fc8' } },
  { skin: CB.skin.tan, hair: { style: 'messy', color: '#3a2214' }, top: { type: 'tee', color: '#5bc0ff' } },
  { skin: CB.skin.light, hair: { style: 'curly', color: '#b84a2a' }, freckles: true, top: { type: 'hoodie', color: '#ffd23f' } },
][i % 4], key: 'kita' + i, ...o });
const OSTPAL = (i, o = {}) => ({ age: 'kid', pants: '#3a4060', ...[
  { skin: CB.skin.light, hair: { style: 'spiky', color: '#e8c060' }, top: { type: 'tee', color: '#ff5f6f' } },     // Emil
  { skin: CB.skin.brown, hair: { style: 'long', color: '#1d1412' }, lashes: true, top: { type: 'hoodie', color: '#ffb347' } },   // Sara
  { skin: CB.skin.tan, hair: { style: 'short', color: '#2a1a14' }, glasses: '#3a3f4a', top: { type: 'tee', color: '#5bc0ff' } },  // Ben
][i % 3], key: 'pal' + i, ...o });
const TEEN = (i, o = {}) => ({ age: 'teen', pants: '#2f3e55', ...[
  { skin: CB.skin.tan, hair: { style: 'curly', color: '#2a1a14' }, top: { type: 'shirt', color: '#ff7a59' } },   // Can
  { skin: CB.skin.light, hair: { style: 'bob', color: '#d86a8a' }, lashes: true, earrings: '#ffffff', top: { type: 'tee', color: '#5ac8c0' } },   // Pia
  { skin: CB.skin.dark, hair: { style: 'buzz', color: '#1d1412' }, top: { type: 'hoodie', color: '#ffd23f' } },
][i % 3], key: 'teen' + i, ...o });
const GRAU = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'bald', color: '#8a8a8a' }, beard: '#9a9a9a', glasses: '#5a5a6a', iris: '#5a6a7a', top: { type: 'jacket', color: '#7a808a', inner: '#d8dce2' }, pants: '#5a606a', key: 'grau', focus: 'grau', ...o });
const JANA = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'ponytail', color: '#2a1a14', tie: '#9aa0aa' }, lashes: true, iris: '#3a2a1a', top: { type: 'cardigan', color: '#9aa4b4', inner: '#e8eaee' }, pants: '#4a5060', key: 'jana', focus: 'jana', ...o });
const idaBaby = (x, y, s, o = {}) => cbBaby(x, y, s, { blanket: o.blanket || '#d8f2dc', skin: CB.skin.light, eyes: o.eyes || 'happy', mouth: o.mouth || 'grin', bow: o.bow ?? CROC });

// ---------------------------------------------------------------- props
// a crocus: three cupped purple petals on a short stem, opening with k (0..1); c = petal colour
function cbCrocus(x, y, s, k = 1, c = CROC, seed = 0) {
  if (k <= 0) return; const g = EZ.back(clamp(k)), open = 0.25 + 0.75 * clamp(k * 1.3 - 0.2);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(TT * 2.2 + seed) * 0.07);
  for (const sx of [-1, 1]) cbShape(cbP.smooth([[sx * 4, 0], [sx * 22, -50 * g], [sx * 10, -95 * g], [sx * 2, -40 * g]]), '#58b96c', { flat: true, shade: 0, lw: 3 });
  cbLine([[0, 0], [0, -70 * g]], { w: 7, c: '#f4f0e0' });
  ctx.translate(0, -70 * g); ctx.scale(g, g);
  const c2 = cbMix(c, '#ffffff', 0.35);
  for (const [a, cc] of [[-1, c2], [1, c2], [0, c]]) { ctx.save(); ctx.rotate(a * 0.42 * open); cbShape(cbP.smooth([[0, 4], [-22, -18], [-16, -66], [0, -82], [16, -66], [22, -18]]), cc, { bb: [-82, 4], shade: 6, lw: 3.5 }); ctx.restore(); }
  if (open > 0.6) for (let i = -1; i <= 1; i++) cbLine([[i * 5, -20], [i * 7, -46]], { w: 4, c: '#ff9f2a' });
  ctx.restore();
}
// a carpet of crocuses that blooms from the left to the right with k
function cbCrocusField(y0, y1, k, seed = 'cf', n = 26, s = 0.8) {
  const R = RNG(seed), cols = [CROC, CROC, CROC2, '#ffffff', '#ffd23f'];
  const P = []; for (let i = 0; i < n; i++) P.push([R.r(-40, W + 40), R.r(y0, y1), R.r(0.75, 1.15), cols[i % cols.length]]);
  P.sort((a, b) => a[1] - b[1]).forEach(([x, y, sc, c], i) => cbCrocus(x, y, s * sc * (0.7 + 0.5 * (y - y0) / Math.max(1, y1 - y0)), clamp(k * 1.6 - x / W * 0.6), c, i));
}
// an Easter egg, painted (stripes / dots / zigzag by seed)
function cbEgg(x, y, s, c = '#ff9fc8', seed = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.smooth([[0, -62], [34, -40], [44, 4], [32, 42], [0, 54], [-32, 42], [-44, 4], [-34, -40]]), c, { bb: [-62, 54], shade: 8, lw: 4 });
  const c2 = ['#ffffff', '#ffd23f', CROC, '#5bc0ff'][seed % 4];
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -4, 42, 56, 0, 0, TAU); ctx.clip();
  if (seed % 3 === 0) { ctx.fillStyle = c2; ctx.fillRect(-50, -12, 100, 14); ctx.fillRect(-50, 18, 100, 8); }
  else if (seed % 3 === 1) { ctx.fillStyle = c2; for (const [dx, dy] of [[-16, -24], [14, -10], [-10, 14], [18, 26], [0, -40]]) { ctx.beginPath(); ctx.arc(dx, dy, 7, 0, TAU); ctx.fill(); } }
  else { ctx.strokeStyle = c2; ctx.lineWidth = 7; ctx.beginPath(); for (let i = 0; i <= 8; i++) ctx.lineTo(-48 + i * 12, i % 2 ? -6 : 8); ctx.stroke(); }
  ctx.restore(); gloss25(-14, -32, 10, 6, 0.7);
  ctx.restore();
}
// a wicker basket (eggs drawn by the caller after it if wanted)
function cbBasket(x, y, s, n = 3, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = '#a8743a'; ctx.beginPath(); ctx.arc(0, -40, 110, Math.PI, TAU); ctx.stroke(); ctx.restore();
  for (let i = 0; i < n; i++) cbEgg(-60 + i * 60, -50 - (i % 2) * 14, 0.62, ['#ff9fc8', '#5bc0ff', '#ffd23f', CROC2][i % 4], i, (i - 1) * 0.2);
  cbShape(cbP.smooth([[-130, -40], [130, -40], [100, 60], [-100, 60]]), '#c8904a', { bb: [-40, 60], shade: 8, lw: 5 });
  for (let k = 0; k < 3; k++) cbLine([[-120 + k * 6, -14 + k * 26], [120 - k * 6, -14 + k * 26]], { w: 4, c: '#a8743a' });
  ctx.restore();
}
// a little bird (robin) that hops / flaps; flip faces left
function cbBird(x, y, s, lt, seed = 0, flip = false, fly = false) {
  ctx.save(); ctx.translate(x, y + (fly ? Math.sin(lt * 6 + seed) * 10 : -Math.abs(Math.sin(lt * 5 + seed)) * 14)); ctx.scale(s * (flip ? -1 : 1), s);
  const fl = fly ? Math.sin(lt * 26 + seed) : Math.sin(lt * 3 + seed) * 0.2;
  cbShape(cbP.smooth([[-46, -6], [-20, -30], [20, -30], [40, -6], [26, 22], [-26, 22]]), '#8a5a3a', { bb: [-30, 22], shade: 6, lw: 4 });
  cbShape(cbP.ell(12, 0, 22, 18), '#ff7a3a', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.ell(30, -26, 20, 18), '#8a5a3a', { bb: [-44, -8], shade: 6, lw: 4 });
  cbShape(cbP.ell(36, -30, 4, 4), CB.line, { flat: true, shade: 0, line: false });
  cbShape(cbP.poly([[48, -26], [64, -22], [48, -18]]), '#ffb627', { flat: true, shade: 0, lw: 2 });
  ctx.save(); ctx.translate(-8, -16); ctx.rotate(-0.4 - fl * 0.8); cbShape(cbP.ell(-16, 0, 26, 12), '#6a4028', { flat: true, shade: 0, lw: 3 }); ctx.restore();
  cbShape(cbP.poly([[-44, -6], [-70, -18], [-66, 4]]), '#6a4028', { flat: true, shade: 0, lw: 3 });
  ctx.restore();
}
// a grey rain cloud with drops (world space)
function cbGreyCloud(x, y, s, lt, rain = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (rain > 0) for (let i = 0; i < 9; i++) { const u = mod(lt * 1.8 + i / 9, 1); ctx.save(); ctx.globalAlpha = rain * (1 - u); cbShape(cbP.ell(-120 + i * 30, 40 + u * 220, 6, 12), '#8fb4d8', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
  cbShape(cbP.multi(cbP.ell(0, 0, 130, 60), cbP.ell(-80, 10, 80, 48), cbP.ell(80, 8, 86, 50), cbP.ell(10, -40, 80, 56)), '#9aa2ae', { bb: [-96, 60], shade: 8, lw: 5 });
  ctx.restore();
}
// a tissue box + sneeze puff "HATSCHI"
function cbSneeze(x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * EZ.back(clamp(k)), s * EZ.back(clamp(k))); const R = RNG('snz'); for (let i = 0; i < 9; i++) { const a = R.r(-0.7, 0.7), d = R.r(30, 120) * clamp(k * 2); cbShape(cbP.ell(Math.cos(a) * d, Math.sin(a) * d, R.r(14, 30), R.r(12, 24)), '#ffffff', { flat: true, shade: 0, lw: 3 }); } ctx.restore(); }
// the sun's path over the horizon: arc height h (0..1), with the sun at u (0..1 along the arc)
function cbSunArc(x, y, w, h, u, lt, o = {}) {
  ctx.save(); ctx.setLineDash([18, 14]); ctx.lineWidth = 8; ctx.strokeStyle = o.c || 'rgba(140,70,20,0.7)'; ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const v = i / 40; ctx.lineTo(x - w / 2 + v * w, y - Math.sin(v * Math.PI) * h); } ctx.stroke(); ctx.restore();
  if (u >= 0) cbSun(x - w / 2 + u * w, y - Math.sin(u * Math.PI) * h, o.r || 70, lt, { shades: o.shades });
}
// a little Mexico flag-free sign: a wooden signpost with two arrows
function cbSignpost(x, y, s, a, b) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-14, -340, 28, 340, 8), '#8a5a30', { bb: [-340, 0], shade: 6 });
  [[a, -280, 1, '#ffd23f'], [b, -180, -1, '#5ac8c0']].forEach(([t, yy, d, c]) => { const w = cbTextW(t, 40) + 60; ctx.save(); ctx.translate(d * 10, yy); cbShape(cbP.poly([[-w / 2 * d * -1, -36], [w / 2 * d, -36], [(w / 2 + 34) * d, 0], [w / 2 * d, 36], [-w / 2 * d * -1, 36]]), c, { flat: true, shade: 0, lw: 5 }); cbText(t, d * 10, 14, 40, { color: CB.line, stroke: 0 }); ctx.restore(); });
  ctx.restore(); }
// a daylight bar: a 24 h strip, day part in yellow (fraction d), night in navy
function cbDayBar(x, y, w, d, lbl) {
  cbShape(cbP.rr(x - w / 2, y - 50, w, 100, 50), '#24306a', { bb: [y - 50, y + 50], shade: 4, lw: 6 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(x - w / 2, y - 50, w, 100, 50); ctx.clip(); ctx.fillStyle = SUNY; ctx.fillRect(x - w / 2, y - 50, w * d, 100); ctx.restore();
  ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 50, w, 100, 50); ctx.stroke(); ctx.restore();
  if (lbl) { cbText(lbl[0], x - w / 2 + w * d / 2, y + 18, 50, { color: CB.line, stroke: 0 }); cbText(lbl[1], x + w * d / 2, y + 18, 50, { color: '#ffffff', stroke: 0 }); }
}
// a birthday cake with crocuses on top
function cbCrocusCake(x, y, s, lt, n = 1) { cbGlow(x, y - 160 * s, 460 * s, '#ffe08a', 0.55 + 0.08 * Math.sin(lt * 9)); cbCake(x, y, s, { c1: '#d9c2ff', c2: '#fff8e8', candles: n }); for (let i = 0; i < 3; i++) cbCrocus(x + (i - 1) * 110 * s, y - 380 * s, 0.55 * s, 1, [CROC, '#ffffff', SUNY][i], i); }

// ---------------------------------------------------------------- sets (each used once)
function meadowStrip(y, lt, k = 1, seed = 'ms') { floorG('#7fcf6a', '#5aa84a', y); cbCrocusField(y + 40, H - 380, k, seed, 30, 0.85); }
function setDawnDelivery(lt) {   // the delivery room at sunrise: mint walls, a big window onto a pink sunrise over a meadow
  L25(0.25, () => { fillG('#d8f2ea', '#bfe6da'); cbWindow(560, 150, 420, 500, (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ffb8c8'); g.addColorStop(0.7, '#ffe0a8'); g.addColorStop(1, '#9ad88a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      cbShape(cbP.ell(x + w * 0.6, y + h * 0.72, 70, 70), '#fff3b0', { flat: true, shade: 0, line: false }); ctx.fillStyle = '#7ac86a'; ctx.fillRect(x, y + h * 0.78, w, h * 0.22); }, { cross: true, frame: '#ffffff' });
    cbShape(cbP.rr(90, 230, 200, 150, 14), '#2f3a4a', { bb: [230, 380], shade: 6, lw: 6 }); cbLine([[110, 320], [150, 320], [170, 270], [190, 350], [210, 300], [270, 300]], { w: 5, c: '#5ae8a0' }); }, 3, 'dwn');
  floorG('#b8dcd0', '#98c8b8'); cbGlow(780, 420, 520, '#ffd8a8', 0.45); vignette25(0.25);
}
function setSpringBedroom(lt) { cbRoom('#fff2f6', '#c8a88a', FLOOR, { pattern: 'dots', floorPattern: 'boards' }); cbWindow(80, 200, 340, 380, (x, y, w, h) => { ctx.fillStyle = '#bfe6ff'; ctx.fillRect(x, y, w, h); cbShape(cbP.ell(x + 90, y + 90, 40, 40), '#fff3b0', { flat: true, shade: 0, line: false }); ctx.fillStyle = '#8ad07a'; ctx.fillRect(x, y + h - 80, w, 80); for (let i = 0; i < 6; i++) cbCrocus(x + 30 + i * 55, y + h - 20, 0.35, 1, i % 2 ? CROC : '#ffffff', i); }, { cross: true, frame: '#ffffff' }); }
function setGreyWindow(lt) {   // a dull living room, rain streaks on the window, a grey sky
  L25(0.2, () => { fillG('#b8bcc4', '#a4a8b0'); cbWindow(140, 180, 800, 520, (x, y, w, h) => { ctx.fillStyle = '#8c939e'; ctx.fillRect(x, y, w, h); cbGreyCloud(x + 200, y + 120, 0.8, lt, 0.8); cbGreyCloud(x + 560, y + 160, 0.9, lt + 0.4, 0.8); }, { cross: true, frame: '#dfe2e6' }); }, 2, 'gw');
  floorG('#9a948a', '#847e74'); cbShape(cbP.rr(140, FLOOR - 40, 800, 140, 30), '#7a808c', { bb: [FLOOR - 40, FLOOR + 100], shade: 8 });
  ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#5a6070'; ctx.fillRect(-400, -400, W + 800, H + 800); ctx.restore();
}
function setGreyStreet(lt) {
  L25(0.2, () => { fillG('#a8adb6', '#c4c8ce'); for (let i = 0; i < 5; i++) { const x = -40 + i * 240, h = 520 + (i % 2) * 140; cbShape(cbP.rr(x, FLOOR - h, 210, h, 6), ['#b0aaa2', '#9ca2ac', '#aaa29a'][i % 3], { bb: [FLOOR - h, FLOOR], shade: 6 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = '#8a929e'; ctx.fillRect(x + 36 + c * 90, FLOOR - h + 40 + r * 110, 50, 66); } } }, 2, 'gs');
  floorG('#8a8e94', '#74787e'); cbPollen(lt, 70, 'gsp', 0.9);
}
function setCrocusMeadow(lt) {   // in front of the hospital: the lawn, then crocuses everywhere
  L25(0.15, () => { fillG('#9fd6ff', '#e6f6ff', 0, FLOOR); cbClouds(0, 120, W, 300, 'cmc');
    cbShape(cbP.rr(180, 260, 720, FLOOR - 260, 10), '#f4f1ec', { bb: [260, FLOOR], shade: 10 }); cbShape(cbP.rr(180, 230, 720, 60, 10), '#e8e2da', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(420, 300, 240, 70, 14), '#e0403a', { flat: true, shade: 0, lw: 5 }); cbText('KLINIKUM', 540, 352, 44, { color: '#fff', stroke: 0 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = r === 1 && c === 2 ? '#ffe7a8' : '#a8d0ec'; ctx.fillRect(230 + c * 165, 420 + r * 170, 110, 110); } }, 2, 'cm');
  floorG('#86d070', '#5fb050', FLOOR - 20);
}
function setKitaYard(lt) {
  L25(0.2, () => { fillG('#a8e0ff', '#eaf8ff'); cbShape(cbP.rr(80, 330, 920, FLOOR - 330, 12), '#ffe2a8', { bb: [330, FLOOR], shade: 10 }); cbShape(cbP.poly([[40, 340], [540, 150], [1040, 340]]), '#5ac8c0', { bb: [150, 340], shade: 8 });
    cbShape(cbP.rr(240, 360, 600, 96, 20), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('KITA SONNENSCHEIN', 540, 426, 50, { color: '#e8802a', stroke: 0 });
    for (let i = 0; i < 4; i++) cbWindow(130 + i * 220, 500, 150, 170, (x, y, w, h) => { ctx.fillStyle = '#cfefff'; ctx.fillRect(x, y, w, h); }, { frame: '#ffffff', cross: true }); cbBunting(40, 480, 1000, 'kita'); }, 2, 'ky');
  floorG('#8ad07a', '#6ab45a'); cbFlowerBed(FLOOR + 60, 1, 'kyf', 9, 0.6);
}
function setKitaStage(lt) { cbRoom('#e8f6ff', '#d8b088', FLOOR, { pattern: 'stripes', floorPattern: 'boards' }); cbShape(cbP.rr(80, 120, 920, 90, 20), '#ffffff', { flat: true, shade: 0, lw: 5 }); cbText('FRÜHLINGSFEST', 540, 186, 64, { color: MZ2, stroke: 0 }); cbFlowerArch(540, 1000, 0.95, lt); cbBunting(40, 260, 1000, 'stg'); }
function setKitaRoom(lt) { cbRoom('#fff4d6', '#c89a6a', FLOOR, { pattern: 'dots', floorPattern: 'boards' }); for (let i = 0; i < 5; i++) cbBalloon(90 + i * 225, 520 + (i % 2) * 50 + Math.sin(lt * 2 + i) * 10, [CROC2, SUNY, '#ff9fc8', '#5bc0ff', MZ][i], 0.85); cbShape(cbP.rr(140, FLOOR - 30, 800, 60, 14), '#e8b878', { bb: [FLOOR - 30, FLOOR + 30], shade: 8 }); }
function setEasterGarden(lt) {   // the garden in the Easter holidays: a hedge, a fence, a blossoming tree, eggs hidden in the grass
  L25(0.15, () => { fillG('#8fd0ff', '#e2f6ff', 0, 900); cbClouds(0, 100, W, 300, 'egc'); cbShape(cbP.rr(-40, 640, W + 80, 300, 80), '#4a9a4a', { bb: [640, 940], shade: 10 });
    ctx.save(); ctx.translate(820, 900); cbShape(cbP.rr(-22, -360, 44, 360, 12), '#7a5030', { bb: [-360, 0], shade: 6 }); cbShape(cbP.multi(cbP.ell(0, -420, 190, 140), cbP.ell(-130, -360, 110, 90), cbP.ell(130, -360, 110, 90)), '#ffd0e0', { bb: [-560, -270], shade: 12, outer: true }); const R = RNG('blo'); for (let i = 0; i < 40; i++) { ctx.fillStyle = i % 2 ? '#ffffff' : '#ff9fc0'; ctx.beginPath(); ctx.arc(R.r(-220, 220), R.r(-540, -290), R.r(5, 9), 0, TAU); ctx.fill(); } ctx.restore(); }, 2, 'eg');
  for (let i = 0; i < 9; i++) cbShape(cbP.rr(-30 + i * 130, 880, 26, 160, [12, 12, 0, 0]), '#f6efe4', { bb: [880, 1040], shade: 5 }); cbShape(cbP.rr(-40, 930, W + 80, 22, 6), '#e8dccb', { flat: true, shade: 0, lw: 3 });
  floorG('#8ad070', '#6ab055', FLOOR - 60);
}
function setGardenParty(lt) {   // a garden at 15: fairy lights between two trees, a picnic table, the warm afternoon
  L25(0.15, () => { fillG('#ffd8a0', '#fff2d8', 0, 1000); cbSun(840, 260, 90, lt); for (const x of [60, 1020]) { ctx.save(); ctx.translate(x, 1000); cbShape(cbP.rr(-20, -500, 40, 500, 10), '#7a5030', { bb: [-500, 0], shade: 6 }); cbShape(cbP.multi(cbP.ell(0, -560, 170, 130), cbP.ell(-100, -480, 100, 80), cbP.ell(100, -480, 100, 80)), '#6ac05a', { bb: [-690, -400], shade: 12, outer: true }); ctx.restore(); }
    ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = '#5a4a3a'; ctx.beginPath(); ctx.moveTo(60, 500); ctx.quadraticCurveTo(540, 640, 1020, 500); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 11; i++) { const u = i / 10, x = 60 + u * 960, y = 500 + Math.sin(u * Math.PI) * 70; cbGlow(x, y + 16, 60, '#ffe08a', 0.6 + 0.3 * Math.sin(lt * 4 + i)); cbShape(cbP.ell(x, y + 16, 12, 16), ['#ffe08a', '#ff9fc8', '#bfe6ff'][i % 3], { flat: true, shade: 0, lw: 3 }); } }, 3, 'gp');
  floorG('#8ad070', '#6ab055', FLOOR - 40); cbFlowerBed(FLOOR + 100, 1, 'gpf', 10, 0.55);
}
function setYucatanSky(lt) {
  L25(0.1, () => { fillG('#4fb8f0', '#c8ecff', 0, 1150); for (let i = 0; i < 4; i++) { const x = mod(i * 330 - lt * 80, W + 400) - 200; cbShape(cbP.multi(cbP.ell(x, 260 + i * 80, 110, 44), cbP.ell(x + 70, 240 + i * 80, 80, 50), cbP.ell(x - 70, 250 + i * 80, 70, 36)), '#ffffff', { flat: true, shade: 0, lw: 3 }); } }, 2, 'ysk');
  const R = RNG('jng'); for (let i = 0; i < 22; i++) { const x = R.r(-80, W + 80), y = 1120 + R.r(0, 600); cbShape(cbP.ell(x, y, R.r(80, 140), R.r(60, 90)), ['#2f8a4a', '#3a9a52', '#257a40'][i % 3], { flat: true, shade: 0, lw: 3 }); }
  ctx.save(); ctx.translate(540, 1240); ctx.scale(0.28, 0.28); cbPyramid(0, 0, 1, 0); ctx.restore();
}
function setEquinoxSite(lt) {   // late afternoon at the pyramid: orange sky, the crowd in front
  L25(0.15, () => { fillG('#ff9a5a', '#ffe0a0', 0, FLOOR + 40); cbShape(cbP.ell(860, 420, 80, 80), '#fff3b0', { flat: true, shade: 0, line: false }); cbGlow(860, 420, 360, '#ffd08a', 0.6);
    const R = RNG('jg2'); for (let i = 0; i < 12; i++) cbShape(cbP.ell(R.r(-80, W + 80), FLOOR - 40 + R.r(-30, 30), R.r(90, 150), R.r(60, 90)), ['#3a7a3a', '#2f6a34'][i % 2], { flat: true, shade: 0, lw: 3 }); }, 2, 'eqs');
  floorG('#d8b878', '#b89458', FLOOR + 20);
}
function setSplitSky(lt, k = 1) {   // left half day, right half night, the horizon line at 1100
  const x = 540; fillG('#7fd0ff', '#d8f2ff', 0, H); ctx.save(); ctx.beginPath(); ctx.rect(x, -400, W + 400, H + 800); ctx.clip(); fillG('#14204a', '#2e3e7a', 0, H); for (let i = 0; i < 30; i++) { const R = RNG('st' + i); ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(lt * 4 + i); ctx.beginPath(); ctx.arc(R.r(x, W), R.r(80, 1000), R.r(2, 5), 0, TAU); ctx.fill(); } ctx.restore();
  floorG('#6ab055', '#4a8a40', 1180); ctx.save(); ctx.beginPath(); ctx.rect(x, 1180, W, H); ctx.clip(); floorG('#2a4a3a', '#1e3a2e', 1180); ctx.restore();
}
function setGreyOffice(lt) { cbRoom('#c4c8ce', '#8a8a8a', FLOOR, { pattern: 'tiles', floorPattern: 'checker', tileFrom: FLOOR * 0.75 }); cbWindow(620, 160, 380, 440, (x, y, w, h) => { ctx.fillStyle = '#8a939e'; ctx.fillRect(x, y, w, h); cbGreyCloud(x + 190, y + 130, 0.8, lt, 1); }, { cross: true, frame: '#e4e6ea' }); cbShape(cbP.rr(40, FLOOR - 40, 1000, 40, 10), '#9a9ea6', { bb: [FLOOR - 40, FLOOR], shade: 6 }); ctx.save(); ctx.globalAlpha = 0.15; ctx.fillStyle = '#4a5060'; ctx.fillRect(-400, -400, W + 800, H + 800); ctx.restore(); }
function setSunOffice(lt) { cbRoom('#fff4d0', '#c8a070', FLOOR, { pattern: 'dots', floorPattern: 'boards' }); cbWindow(620, 160, 380, 440, (x, y, w, h) => { ctx.fillStyle = '#9fdcff'; ctx.fillRect(x, y, w, h); cbSun(x + 200, y + 200, 90, lt, { shades: true }); }, { cross: true, frame: '#ffffff' }); cbRays(810, 380, 900, 1400, 0.5, 0.18); }
function setHorizon(lt) { L25(0.12, () => { fillG('#ffb070', '#ffe8b8', 0, 1150); }, 2, 'hz'); floorG('#7ac860', '#5aa84a', 1150); const R = RNG('hzt'); for (let i = 0; i < 7; i++) { const x = 40 + i * 170 + R.r(-20, 20); cbShape(cbP.ell(x, 1130, 90, 60), '#4a9a4a', { flat: true, shade: 0, lw: 3 }); } }
function setBloomPark(lt) {
  L25(0.15, () => { fillG('#9fdcff', '#f0faff', 0, 1000); cbClouds(0, 100, W, 300, 'bpc'); for (let i = 0; i < 3; i++) cbJacaranda(120 + i * 420, 1000, 0.95, { key: 'bp' + i, c: ['#ffc0d8', '#d9c2ff', '#ffe0a8'][i] }); }, 2, 'bp');
  floorG('#8ad070', '#6ab055', FLOOR - 40); cbCrocusField(FLOOR + 20, H - 380, 1, 'bpf', 22, 0.8);
}
