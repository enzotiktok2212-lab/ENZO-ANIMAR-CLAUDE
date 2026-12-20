// =====================================================================
//  «Qual é o país mais gay da América Latina?» — cast, props and the NEW places (Andes, Valparaíso, a Mexican street with
//  papel picado, the Avenida Paulista on Pride day). Characters: the Sobrenomes / Se você fosse body (svHuman).
// =====================================================================
const TANO = { skin: '#f0c9a2', male: true, hair: { style: 'curly', color: '#3a2414' }, beard: '#3a2414', cloth: { type: 'tunic', color: '#ffffff', belt: false, trim: '#74acdf', trim2: '#1b1b20' }, outfit: 'kit', stripes: '#74acdf', num: 10, numC: '#1b1b20', pants: '#1b1b20', boots: '#f4f4f2', key: 'tano', focus: 'tano' };
const PERUANO = { skin: '#b97a52', male: true, hair: { style: 'short', color: '#141010' }, cloth: { type: 'tunic', color: '#c8302a', belt: false, trim: '#f2c23a' }, pants: '#2a2f45', boots: '#5a3a26', key: 'peru', focus: 'peru' };
const PESQ = { skin: '#f0cdb0', fem: true, hair: { style: 'bun', color: '#6a3a1e' }, glasses: true, cloth: { type: 'top', color: '#3a7ad8', trim: '#2a5ab0' }, pants: '#2a2f45', boots: '#ffffff', lip: '#b05a5a', key: 'pesq', focus: null };
const INEGI = { skin: '#c48a5e', male: true, hair: { style: 'short', color: '#1b120c' }, cloth: { type: 'tunic', color: '#8a1c3a', belt: false, trim: '#f2e2c0' }, pants: '#3a3226', boots: '#3a2416', key: 'inegi', focus: 'inegi' };
const IBGE = { skin: '#8a5a3a', fem: true, hair: { style: 'puffs', color: '#1b120c' }, cloth: { type: 'top', color: '#1f5ab8', trim: '#f2c23a' }, pants: '#26324a', boots: '#f4f4f2', lip: '#8a3a3a', key: 'ibge', focus: 'ibge' };
const GOV = { skin: '#e2b08a', male: true, hair: { style: 'short', color: '#c8c4be' }, glasses: true, outfit: 'suit', shirt: '#f4f4f0', tie: '#2a6ad8', cloth: { type: 'tunic', color: '#2a2e3c', belt: false }, pants: '#2a2e3c', boots: '#141418', key: 'gov', focus: 'gov' };
const NOIVO_A = { skin: '#efc6a2', male: true, hair: { style: 'short', color: '#2a1a12' }, outfit: 'suit', shirt: '#ffffff', tie: '#d52b1e', cloth: { type: 'tunic', color: '#1f2a44', belt: false }, pants: '#1f2a44', boots: '#141418', key: 'noivoa', focus: 'noivoa' };
const NOIVO_B = { skin: '#c48a5e', male: true, hair: { style: 'messy', color: '#141010' }, beard: '#141010', outfit: 'suit', shirt: '#ffffff', tie: '#0039a6', cloth: { type: 'tunic', color: '#e8e2d4', belt: false }, pants: '#e8e2d4', boots: '#5a3a26', key: 'noivob', focus: 'noivob' };
const MEXI = (i) => ({ ...PEOPLE(i + 1), skin: ['#c48a5e', '#b97a52', '#d9a27a', '#8a5a3a'][i % 4], key: 'mx' + i, focus: null });
const BR = (i) => ({ ...PEOPLE(i), key: 'br' + i, focus: null, cloth: { type: i % 3 ? 'tunic' : 'top', color: ['#e40303', '#ff8c00', '#ffd23f', '#00a83a', '#2f6bff', '#a02bd8', '#ff5ab0', '#ffffff'][i % 8], belt: false }, pants: ['#2a2f45', '#3a5a8a', '#1b1b20', '#f4f4f2'][i % 4] });
const DRAG = { skin: '#d9a27a', fem: true, curvy: 1.2, hair: { style: 'long', side: true, color: '#ff5ab0' }, cloth: { type: 'dress', color: '#a02bd8', trim: '#ffd23f' }, pants: '#a02bd8', boots: '#ffd23f', lip: '#e0307c', hoops: true, key: 'drag', focus: 'drag' };
const SOLTEIRO = { skin: '#efc6a2', male: true, hair: { style: 'short', color: '#6a4a30' }, cloth: { type: 'tunic', color: '#3aa87a', belt: false, trim: '#2a7a5a' }, pants: '#2b3040', boots: '#f4f4f2', key: 'solt', focus: 'solt' };
const P3 = (base, o) => P2(base, o);

// a knitted chullo hat on a head (g = what hum() returned)
function pmChullo(g) {
  const [x, y] = g.head, r = g.r;
  cbShape(() => { ctx.moveTo(x - r * 1.06, y - r * 0.12); ctx.bezierCurveTo(x - r * 1.1, y - r * 1.3, x + r * 1.1, y - r * 1.3, x + r * 1.06, y - r * 0.12); ctx.closePath(); }, '#d23a2a', { bb: [y - r * 1.2, y], shade: 7, lw: 5 });
  for (let k = 0; k < 3; k++) { ctx.save(); ctx.beginPath(); ctx.rect(x - r * 1.2, y - r * (0.95 - k * 0.28), r * 2.4, r * 0.12); ctx.clip(); cbShape(() => { ctx.moveTo(x - r * 1.06, y - r * 0.12); ctx.bezierCurveTo(x - r * 1.1, y - r * 1.3, x + r * 1.1, y - r * 1.3, x + r * 1.06, y - r * 0.12); ctx.closePath(); }, ['#ffd23f', '#ffffff', '#2a8a5a'][k], { flat: true, shade: 0, lw: 0 }); ctx.restore(); }
  for (const sd of [-1, 1]) { cbShape(cbP.rr(x + sd * r * 0.98 - r * 0.14, y - r * 0.2, r * 0.28, r * 0.75, r * 0.1), '#d23a2a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(x + sd * r * 0.98, y + r * 0.62, r * 0.12, r * 0.12), '#ffd23f', { flat: true, shade: 0, lw: 3 }); }
  cbShape(cbP.ell(x, y - r * 1.02, r * 0.16, r * 0.16), '#ffd23f', { flat: true, shade: 0, lw: 4 });
}
// a llama (side view), x, y = feet
function pmLlama(x, y, s, lt, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  const c = o.c || '#f4ecdc', d = cbTone(c, -0.25), chew = Math.sin(lt * 9) * 3, look = o.look || 0;
  cbFloorShadow(0, 0, 150, 22, 0.3);
  for (const lx of [-90, -50, 50, 90]) cbShape(cbP.rr(lx - 14, -190, 28, 190, 12), lx % 20 ? d : c, { bb: [-190, 0], shade: 5, lw: 5 });
  cbShape(cbP.ell(0, -230, 150, 85), c, { bb: [-315, -145], shade: 8, lw: 6 });
  for (let k = 0; k < 7; k++) cbShape(cbP.ell(-110 + k * 36, -300 + Math.sin(k) * 6, 26, 20), c, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(90, -470, 60, 260, 26), c, { bb: [-470, -210], shade: 7, lw: 6 });
  ctx.save(); ctx.translate(130, -480); ctx.rotate(look);
  cbShape(cbP.ell(10, 0, 62, 46), c, { bb: [-46, 46], shade: 7, lw: 6 });
  for (const ex of [-12, 22]) cbShape(cbP.ell(ex, -62, 12, 30), c, { flat: true, shade: 0, lw: 5 });
  cbShape(cbP.ell(46, 10 + chew * 0.3, 30, 24), cbTone(c, -0.08), { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(18, -10, 9, o.squint ? 3 : 10), '#1b1d2a', { flat: true, shade: 0, lw: 0 });
  if (o.squint) { ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.moveTo(4, -26); ctx.lineTo(32, -20); ctx.stroke(); }
  ctx.restore();
  // a saddle blanket
  cbShape(cbP.rr(-70, -300, 130, 120, 14), '#d23a2a', { flat: true, shade: 0, lw: 5 }); for (let k = 0; k < 3; k++) cbShape(cbP.rr(-70, -282 + k * 36, 130, 12, 4), ['#ffd23f', '#2a8a5a', '#ffffff'][k], { flat: true, shade: 0, lw: 0 });
  ctx.restore();
}
// a phone held in the hand, screen facing the viewer; o.text (typed so far), o.bubble
function pmPhone(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.rr(-60, -110, 120, 220, 20), '#1b1b20', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-50, -96, 100, 192, 12), o.lit ? '#eaf2ff' : '#3a4a6a', { flat: true, shade: 0, lw: 0 }); ctx.restore(); }
// a clipboard / tablet in hand
function pmTablet(x, y, s, c = '#1f5ab8', txt = '') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.15);
  cbShape(cbP.rr(-70, -95, 140, 190, 14), c, { flat: true, shade: 0, lw: 6 }); cbShape(cbP.rr(-56, -80, 112, 160, 8), '#ffffff', { flat: true, shade: 0, lw: 0 });
  for (let k = 0; k < 4; k++) cbShape(cbP.rr(-42, -60 + k * 34, 84 - (k % 2) * 30, 12, 6), '#c8d2e4', { flat: true, shade: 0, lw: 0 });
  if (txt) cbText(txt, 0, 70, 26, { color: c, stroke: 0 }); ctx.restore(); }
// an empanada
function pmEmpanada(x, y, s, bite = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(() => { ctx.moveTo(-60, 10); ctx.quadraticCurveTo(0, -70, 60, 10); ctx.closePath(); }, '#e8a84a', { bb: [-50, 10], shade: 8, lw: 5 });
  for (let k = 0; k < 7; k++) { const a = Math.PI + (k + 0.5) / 7 * Math.PI, xx = Math.cos(a) * 52, yy = 10 + Math.sin(a) * 50; cbShape(cbP.ell(xx, yy * 0.8 + 2, 9, 7), '#c8862a', { flat: true, shade: 0, lw: 3 }); }
  if (bite) { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(50, -6, 26 * bite, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore(); }
// a podium (3 steps; places 1..3 left to right = 2,1,3)
function pmPodium(x, y, s, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const steps = [[-260, 210, '#c0c8d8', '2'], [0, 320, '#ffd23f', '1'], [260, 150, '#e0a070', '3']];
  for (const [sx, h, c, n] of steps) { cbShape(cbP.rr(sx - 130, -h, 260, h, 10), c, { bb: [-h, 0], shade: 10, lw: 7 }); cbText(n, sx, -h + 110, 110, { color: '#ffffff', stroke: 14 }); }
  ctx.restore(); return { top: (k) => [x + steps[k][0] * s, y - steps[k][1] * s] }; }
// a wardrobe, doors open by k (0..1); o.peek: list of drawers called inside
function pmWardrobe(x, y, s, k, lt, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-260, -760, 520, 760, 18), '#8a5a32', { bb: [-760, 0], shade: 10, lw: 8 });
  cbShape(cbP.rr(-230, -730, 460, 700, 10), '#2a1a12', { flat: true, shade: 0, lw: 5 });
  if (o.inside) o.inside(k);
  for (const sd of [-1, 1]) { const w = 230 * (1 - 0.85 * k); ctx.save(); const x0 = sd < 0 ? -230 : 230 - w; cbShape(cbP.rr(sd < 0 ? -230 - (230 * 0.85 * k) * 0 : x0, -730, w, 700, 8), '#a87444', { bb: [-730, -30], shade: 8, lw: 6 });
    cbShape(cbP.ell(sd < 0 ? -230 + w - 22 : 230 - w + 22, -380, 10, 10), '#ffd23f', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  cbShape(cbP.rr(-280, -790, 560, 50, 12), '#6a4222', { bb: [-790, -740], shade: 6, lw: 7 });
  ctx.restore(); }

// ---------------------------------------------------------------- NEW PLACES
function pmSky(c0, c1, c2) { const g = ctx.createLinearGradient(0, -600, 0, G); g.addColorStop(0, c0); g.addColorStop(0.6, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, G + 900); }
function pmGround(c, y = G - 40) { cbShape(cbP.rr(-800, y, W + 1600, 1800, 0), c, { bb: [y, y + 600], shade: 8, lw: 0 }); }
// the Andes with Machu Picchu terraces and the Huayna Picchu peak
function setAndes(lt) {
  pmSky('#7ac0f0', '#bfe4f8', '#eaf6ea'); s5Sun(860, 260, 110, lt);
  for (const [cx, w, h, c] of [[-100, 900, 900, '#8aa8b8'], [700, 1000, 1000, '#7a98aa'], [1200, 800, 760, '#90aebe']]) cbShape(() => { ctx.moveTo(cx - w, G); ctx.lineTo(cx - w * 0.1, G - h); ctx.lineTo(cx + w * 0.12, G - h * 0.96); ctx.lineTo(cx + w, G); ctx.closePath(); }, c, { bb: [G - h, G], shade: 8, lw: 5 });
  for (const [cx, h] of [[-100, 900], [700, 1000], [1200, 760]]) cbShape(() => { ctx.moveTo(cx - 140, G - h + 200); ctx.lineTo(cx - 10, G - h); ctx.lineTo(cx + 120, G - h + 220); ctx.lineTo(cx + 40, G - h + 170); ctx.lineTo(cx - 30, G - h + 230); ctx.closePath(); }, '#ffffff', { flat: true, shade: 0, lw: 4 });
  // the green peak
  cbShape(() => { ctx.moveTo(380, G - 160); ctx.bezierCurveTo(480, G - 760, 600, G - 820, 660, G - 620); ctx.bezierCurveTo(720, G - 450, 840, G - 300, 980, G - 160); ctx.closePath(); }, '#4f9a4a', { bb: [G - 820, G - 160], shade: 10, lw: 6 });
  // terraces
  for (let k = 0; k < 6; k++) { const y = G - 360 + k * 50; cbShape(cbP.rr(-300 + k * 30, y, 900 - k * 40, 46, 8), k % 2 ? '#7cc06a' : '#6aae5a', { bb: [y, y + 46], shade: 5, lw: 4 }); ctx.save(); ctx.globalAlpha = 0.5; cbLine([[-300 + k * 30, y + 44], [600 - k * 10, y + 44]], { w: 4, c: '#8a7a5a' }); ctx.restore(); }
  // stone ruins
  for (let k = 0; k < 5; k++) { const x = 40 + k * 120, y = G - 380 - (k % 2) * 30; cbShape(cbP.rr(x, y - 80, 90, 80, 4), '#b8ae98', { bb: [y - 80, y], shade: 6, lw: 4 }); cbShape(cbP.poly([[x - 6, y - 80], [x + 45, y - 125], [x + 96, y - 80]]), '#8a6a3a', { flat: true, shade: 0, lw: 4 }); }
  pmGround('#8fca6a'); for (let i = 0; i < 18; i++) { const R = RNG('and' + i); cbShape(cbP.ell(R.r(-300, 1380), R.r(G - 20, G + 300), R.r(14, 30), R.r(6, 10)), '#6aae5a', { flat: true, shade: 0, lw: 0 }); }
  for (let i = 0; i < 3; i++) { const x = mod(i * 420 + lt * 18, 1500) - 200; pmCloud(x, 220 + i * 90, 0.9); }
}
// Valparaíso: colourful houses climbing the hill, a funicular, the sea
function setValpo(lt) {
  pmSky('#8ad0ff', '#c8ecff', '#fff3e0');
  cbShape(cbP.rr(-800, G - 520, W + 1600, 140, 0), '#3a8ad8', { flat: true, shade: 0, lw: 0 });
  const cols = ['#ff6b6b', '#ffd23f', '#5bc0ff', '#9be37a', '#c88bff', '#ff9f43', '#4fd1c5', '#ff8fb0'];
  for (let row = 0; row < 6; row++) for (let i = 0; i < 9; i++) { const R = RNG('vp' + row + '-' + i), x = -280 + i * 190 + (row % 2) * 90 + R.r(-20, 20), y = G - 120 - row * 150 - Math.abs(i - 4) * 30, w = R.r(120, 170), h = R.r(110, 150);
    cbShape(cbP.rr(x, y - h, w, h, 4), cols[(row * 3 + i) % 8], { bb: [y - h, y], shade: 7, lw: 4.5 });
    cbShape(cbP.poly([[x - 10, y - h], [x + w / 2, y - h - 46], [x + w + 10, y - h]]), ['#b84a3a', '#6a7a8a', '#3a4a6a'][i % 3], { flat: true, shade: 0, lw: 4 });
    for (let k = 0; k < 2; k++) cbShape(cbP.rr(x + 18 + k * (w - 60), y - h + 30, 30, 40, 4), '#eaf6ff', { flat: true, shade: 0, lw: 3 }); }
  // funicular
  cbLine([[820, G - 60], [1060, G - 820]], { w: 14, c: '#6a5a4a' }); { const u = mod(lt * 0.1, 1); cbShape(cbP.rr(lerp(810, 1030, u) - 50, lerp(G - 80, G - 790, u) - 80, 100, 80, 10), '#e0403a', { bb: [0, 1], shade: 6, lw: 5 }); }
  pmGround('#d8c8a8'); for (let k = 0; k < 14; k++) cbShape(cbP.rr(-300 + k * 110, G + 10 + (k % 2) * 40, 90, 30, 10), '#c8b896', { flat: true, shade: 0, lw: 0 });
}
// a Mexican street: pastel houses, papel picado strung across, a cactus pot
function setMexStreet(lt) {
  pmSky('#ffb46a', '#ffd9a0', '#fff0d8');
  const cols = ['#ff6b8a', '#4fd1c5', '#ffd23f', '#9a6bff', '#ff9f43', '#5bc0ff'];
  for (let i = 0; i < 7; i++) { const x = -320 + i * 250, w = 250, h = 520 + (i % 3) * 60, y = G - 40;
    cbShape(cbP.rr(x, y - h, w, h, 0), cols[i % 6], { bb: [y - h, y], shade: 8, lw: 5 });
    cbShape(cbP.rr(x + 70, y - 230, 110, 230, [55, 55, 0, 0]), '#6a3a22', { bb: [y - 230, y], shade: 6, lw: 5 });
    cbShape(cbP.rr(x + 40, y - h + 70, 70, 90, 6), '#eaf6ff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(x + 140, y - h + 70, 70, 90, 6), '#eaf6ff', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(x - 6, y - h - 20, w + 12, 26, 4), cbTone(cols[i % 6], -0.2), { flat: true, shade: 0, lw: 4 }); }
  // papel picado
  for (const yy of [330, 470]) { ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = '#4a3a2a'; ctx.beginPath(); ctx.moveTo(-300, yy); ctx.quadraticCurveTo(540, yy + 80, 1380, yy); ctx.stroke(); ctx.restore();
    for (let k = 0; k < 18; k++) { const x = -260 + k * 92, t = (x + 300) / 1680, y = yy + 4 * t * (1 - t) * 80 * 1 - 0, sw2 = Math.sin(lt * 3 + k) * 0.12;
      ctx.save(); ctx.translate(x, y); ctx.rotate(sw2); cbShape(() => { ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(34, 70); for (let z = 0; z < 5; z++) { ctx.lineTo(34 - z * 17 - 8, 58); ctx.lineTo(34 - (z + 1) * 17, 70); } ctx.closePath(); }, ['#ff3b6b', '#ffd23f', '#3ad07a', '#3a9aff', '#ff8a2a', '#c060ff'][k % 6], { flat: true, shade: 0, lw: 3 }); ctx.restore(); } }
  pmGround('#d8b48a'); for (let k = 0; k < 16; k++) cbShape(cbP.rr(-300 + k * 100, G + 30 + (k % 3) * 50, 80, 24, 8), '#c8a07a', { flat: true, shade: 0, lw: 0 });
}
// Avenida Paulista on Pride day: towers, the MASP red frame, a huge rainbow flag over the crowd
function setPaulista(lt) {
  pmSky('#6ab8ff', '#a8d8ff', '#e8f4ff');
  for (let i = 0; i < 9; i++) { const R = RNG('sp' + i), x = -300 + i * 190, h = R.r(600, 1000), w = R.r(150, 190); cbShape(cbP.rr(x, G - 60 - h, w, h, 4), ['#c8d4e4', '#a8b8cc', '#dce4ee', '#b8c4d4'][i % 4], { bb: [G - 60 - h, G - 60], shade: 8, lw: 4 });
    for (let r = 0; r < Math.floor(h / 70); r++) for (let c = 0; c < 3; c++) cbShape(cbP.rr(x + 18 + c * (w - 36) / 3, G - h - 30 + r * 70, (w - 60) / 3, 40, 3), '#eaf4ff', { flat: true, shade: 0, lw: 0 }); }
  // the MASP: a glass box held by two red beams
  cbShape(cbP.rr(-40, G - 520, 620, 190, 4), '#3a4a5a', { bb: [G - 520, G - 330], shade: 8, lw: 5 }); for (let k = 0; k < 10; k++) cbShape(cbP.rr(-28 + k * 60, G - 505, 46, 160, 2), '#6a8aa8', { flat: true, shade: 0, lw: 0 });
  for (const xx of [-70, 550]) cbShape(cbP.rr(xx, G - 560, 60, 520, 4), '#e0302a', { bb: [G - 560, G - 40], shade: 8, lw: 6 });
  cbShape(cbP.rr(-70, G - 560, 680, 50, 4), '#e0302a', { bb: [0, 1], shade: 6, lw: 6 }); cbShape(cbP.rr(-70, G - 330, 680, 40, 4), '#e0302a', { bb: [0, 1], shade: 6, lw: 6 });
  pmGround('#5a5e6a');
}
// a crowd of tiny people far behind (x0..x1, at y), bouncing and waving flags
function pmCrowd(lt, y, n, s = 0.42, seed = 1, o = {}) {
  for (let i = 0; i < n; i++) { const R = RNG('cr' + seed + i), x = R.r(o.x0 ?? -250, o.x1 ?? 1330), yy = y + R.r(-30, 30), j = -Math.abs(Math.sin(lt * R.r(5, 8) + i)) * 14;
    hum(x, yy + j, s * R.r(0.9, 1.1), P3(BR(i + seed * 3), { arms: i % 3 ? ['cheer', 'cheer'] : ['wave', 'down'], mouth: 'smile', eyes: 'happy', noShadow: true, focus: null }));
    if (o.flags && i % 4 === 0) { ctx.save(); ctx.translate(x + 40 * s, yy - 700 * s); ctx.rotate(Math.sin(lt * 3 + i) * 0.15); ctx.beginPath(); ctx.rect(0, 0, 200 * s, 130 * s); ctx.clip(); drawFlag('RAINBOW', [0, 0, 200 * s, 130 * s]); ctx.restore(); } }
}
function pmCloud(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(() => { ctx.moveTo(-120, 30); ctx.arc(-70, 10, 50, Math.PI * 0.6, Math.PI * 1.6); ctx.arc(0, -20, 70, Math.PI * 1.1, Math.PI * 1.9); ctx.arc(80, 10, 50, Math.PI * 1.4, Math.PI * 0.4); ctx.closePath(); }, '#ffffff', { bb: [-90, 40], shade: 6, lw: 5 }); ctx.restore(); }
