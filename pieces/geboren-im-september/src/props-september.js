// =====================================================================
//  "Geboren im September" — the hero Jonas (sapphire blue, the stone of September; red curls, freckles),
//  Papa and his ugly Christmas sweater, the closed Freibad in early autumn, the pony party, the statistics,
//  the September supermarket full of Lebkuchen, the Virgo glyph, the parcel with the sweater and the note.
// =====================================================================
const SEP = '#2f6fd8', SEP2 = '#1f4fa8';
const JS_AGE = { 0: 'small', 5: 'small', 7: 'small', 9: 'kid', 12: 'kid', 16: 'teen', 20: 'adult', 30: 'adult' };
const SEP_PATCH = (px, py) => { cbShape(cbP.ell(px, py, 20, 20), '#fff4e0', { flat: true, shade: 0, lw: 3 }); cbText('9', px, py + 9, 26, { color: SEP2, stroke: 0 }); };
const JS = (age, o = {}) => ({ age: JS_AGE[age] || 'kid', skin: CB.skin.light, hair: { style: 'messy', color: '#b0522a' }, freckles: true, iris: '#3f7fd0', focus: 'sp',
  beard: age >= 30 ? '#9a4a26' : undefined, glasses: age >= 20 ? '#2a2a3a' : undefined,
  top: age >= 16 ? { type: 'jacket', color: SEP, inner: '#fff3c4' } : { type: 'hoodie', color: SEP, patch: SEP_PATCH },
  pants: age >= 16 ? '#2f3e55' : '#5a6f9e', shoes: age < 16 ? '#ffffff' : '#e8b850', key: 'sp' + age, ...o });
const heroS = (x, y, s, P) => personAt(x, y, s, P);
const XMAS = (o = {}) => ({ type: 'sweater', color: '#d8322c', ...o });
const PAPA_S = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'short', color: '#7a3a1e' }, beard: '#7a3a1e', glasses: '#3a2a1a', iris: '#3f6a3a',
  top: XMAS(), pants: '#2f3e55', shoes: '#4a3428', key: 'papa', focus: 'papa', ...o });
const MAMA_S = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'wavy', color: '#e0b060' }, lashes: true, iris: '#3f7fd0', earrings: '#ffd23f',
  top: { type: 'gown', color: '#bfe3ff' }, key: 'mama', focus: 'mama', ...o });
const FRAU_S = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'afro', color: '#2a1a14' }, lashes: true, iris: '#4a2a1a', earrings: '#ffffff',
  top: { type: 'gown', color: '#ffd0dc' }, key: 'frau', focus: 'frau', ...o });
const sepBaby = (x, y, s, o = {}) => cbBaby(x, y, s, { blanket: o.blanket || '#bcd6ff', skin: CB.skin.light, eyes: o.eyes || 'happy', mouth: o.mouth || 'grin', bow: o.bow });

// a calendar badge "SEP 9"
function cbSepBadge(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.rr(-70, -76, 140, 152, 22), '#fffaf0', { bb: [-76, 76], shade: 8, lw: 6 });
  cbShape(cbP.rr(-70, -76, 140, 52, [22, 22, 0, 0]), SEP, { flat: true, shade: 0, lw: 6 });
  for (const sx of [-1, 1]) cbShape(cbP.rr(sx * 36 - 7, -92, 14, 30, 7), '#b9c7d6', { flat: true, shade: 0, lw: 3 });
  cbText(o.m || 'SEP', 0, -38, 34, { color: '#fff', stroke: 0 });
  cbText(o.day || '9', 0, 52, 70, { color: CB.line, stroke: 0 });
  ctx.restore();
}
// falling autumn leaves in the subject plane
function cbAutumn(lt, n = 18, seed = 'au') {
  const R = RNG('leaf' + seed);
  for (let i = 0; i < n; i++) { const x = mod(R.r(0, W) + Math.sin(lt * 1.5 + i) * 60, W + 100) - 50, y = mod(R.r(0, H) + lt * R.r(120, 220), H + 100) - 50;
    ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 2 + i); const c = ['#e07a2a', '#d8a23a', '#c0442a', '#e8b850'][i % 4];
    cbShape(cbP.smooth([[0, -22], [14, -6], [10, 14], [0, 22], [-10, 14], [-14, -6]]), c, { flat: true, shade: 0, lw: 3 }); cbLine([[0, -18], [0, 20]], { w: 2, c: cbTone(c, -0.3) }); ctx.restore(); }
}
// the Freibad: a turquoise pool behind a locked gate, a "GESCHLOSSEN" sign, autumn trees, grey sky
function setFreibad25(lt, o = {}) {
  L25(0.2, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, o.grey ? '#9fb0c0' : '#8fd0ff'); g.addColorStop(1, o.grey ? '#dfe6ec' : '#e8f7ff'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbClouds(-200, 140, W + 400, 260, 'fb' + (o.grey ? 'g' : ''));
    for (const [tx, s, c] of [[60, 1.2, '#e07a2a'], [330, 0.9, '#d8a23a'], [800, 1.1, '#c0442a'], [1040, 1.0, '#e8b850']]) {
      cbShape(cbP.rr(tx - 16, FLOOR - 330 * s, 32, 330 * s, 10), '#7a5638', { bb: [FLOOR - 330 * s, FLOOR], shade: 5 });
      cbShape(cbP.multi(cbP.ell(tx, FLOOR - 400 * s, 150 * s, 120 * s), cbP.ell(tx - 90 * s, FLOOR - 330 * s, 100 * s, 80 * s), cbP.ell(tx + 90 * s, FLOOR - 340 * s, 110 * s, 80 * s)), c, { bb: [FLOOR - 520 * s, FLOOR - 250 * s], shade: 10, outer: true });
    }
    // the pool and its tiles + diving board
    cbShape(cbP.rr(-400, FLOOR - 170, W + 800, 190, 0), '#e9e2d4', { flat: true, shade: 0, lw: 3 });
    const wg = ctx.createLinearGradient(0, FLOOR - 140, 0, FLOOR); wg.addColorStop(0, o.empty ? '#bcd8e0' : '#5fd0e8'); wg.addColorStop(1, o.empty ? '#a8c8d0' : '#2fa8d8'); ctx.fillStyle = wg; ctx.fillRect(-300, FLOOR - 140, W + 600, 130);
    cbShape(cbP.rr(700, FLOOR - 230, 260, 22, 6), '#3fa8d8', { bb: [FLOOR - 230, FLOOR - 208], shade: 4 }); cbShape(cbP.rr(930, FLOOR - 230, 22, 200, 4), '#b8c0c8', { flat: true, shade: 0, lw: 3 });
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#c8c0b0'); fg.addColorStop(1, '#b0a898'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
    haze25(FLOOR - 400, FLOOR, 0.2, '240,244,250');
  }, 3, 'fbFar' + (o.grey ? 'g' : '') + (o.empty ? 'e' : ''));
  if (o.gate !== false) L25(0.75, () => {   // the gate in front of the pool
    for (let x = -60; x <= W + 60; x += 64) cbShape(cbP.rr(x, 640, 22, FLOOR + 40 - 640, 8), '#4f6b7a', { bb: [640, FLOOR + 40], shade: 4 });
    cbShape(cbP.rr(-100, 660, W + 200, 30, 10), '#4f6b7a', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-100, FLOOR - 120, W + 200, 30, 10), '#4f6b7a', { flat: true, shade: 0, lw: 4 });
  });
  if (o.lock) {   // chain + swinging padlock
    const sw = Math.sin(lt * 6) * 0.35 * Math.exp(-lt * 0.7);
    for (let i = 0; i < 7; i++) cbShape(cbP.ell(400 + i * 46, 880 + Math.sin(i * 0.8) * 16, 26, 14, 0.2), '#b8bec4', { flat: true, shade: 0, lw: 4 });
    ctx.save(); ctx.translate(540, 910); ctx.rotate(sw); cbShape(cbP.rr(-60, 40, 120, 110, 18), '#e8b43a', { bb: [40, 150], shade: 8 }); ctx.lineWidth = 14; ctx.strokeStyle = '#b8bec4'; ctx.beginPath(); ctx.arc(0, 40, 40, Math.PI, 0); ctx.stroke(); cbShape(cbP.ell(0, 92, 12, 16), '#7a5a1a', { flat: true, shade: 0, lw: 2 }); ctx.restore();
  }
  vignette25(0.14);
}
// a garden party: lawn, picket fence, bunting, balloons, a table (o.empty: nobody's there)
function setGarden25(lt, o = {}) {
  L25(0.2, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#8fd0ff'); g.addColorStop(1, '#eaf8ff'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbShape(cbP.ell(860, 260, 70, 70), '#fff1a8', { flat: true, shade: 0, line: false }); cbGlow(860, 260, 260, '#fff1a8', 0.6);
    cbClouds(-200, 160, W + 400, 220, 'gd');
    for (const [hx, c] of [[-120, '#f2b632'], [300, '#ff9f80'], [720, '#9fd8c0']]) { cbShape(cbP.rr(hx, 520, 340, 420, 8), c, { bb: [520, 940], shade: 8 }); cbShape(cbP.poly([[hx - 30, 530], [hx + 170, 380], [hx + 370, 530]]), '#c0563c', { bb: [380, 530], shade: 6 }); cbWindow(hx + 110, 640, 120, 110, (x, y, w, h) => { ctx.fillStyle = '#cfe8ff'; ctx.fillRect(x, y, w, h); }, { cross: true }); }
    cbShape(cbP.rr(-400, 900, W + 800, FLOOR - 900, 0), '#6fbf5a', { flat: true, shade: 0, lw: 0, line: false });
    for (let x = -80; x < W + 80; x += 56) cbShape(cbP.poly([[x, FLOOR - 20], [x, 930], [x + 18, 905], [x + 36, 930], [x + 36, FLOOR - 20]]), '#fffaf0', { flat: true, shade: 0, lw: 3 });
    cbShape(cbP.rr(-100, 980, W + 200, 18, 4), '#fffaf0', { flat: true, shade: 0, lw: 3 });
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#7fcf6a'); fg.addColorStop(1, '#5aaf4a'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR - 20, W + 800, H);
    haze25(FLOOR - 300, FLOOR, 0.16);
  }, 3, 'gardenFar');
  cbBunting(-20, 300, W + 40);
  if (!o.noBalloons) for (let i = 0; i < 4; i++) cbBalloon(120 + i * 280, 520 + Math.sin(lt * 2 + i) * 18 - (o.float ? lt * 120 * (i % 2 + 1) : 0), [CB.coral, CB.yellow, '#5bc0ff', '#ff8fb0'][i], 0.75);
  L25(1.6, () => { plant25(-40, H - 220, 1.4, TT); plant25(1100, H - 240, 1.3, TT); }, 9, 'gardenFg');
  vignette25(0.12);
}
// a pony with a unicorn horn (the other kid's party)
function cbPony(x, y, s, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const st = Math.sin(lt * 8);
  for (const [lx, ph] of [[-80, 0], [-40, 1.6], [50, 0.8], [90, 2.4]]) cbShape(cbP.rr(lx - 12, -90, 24, 96 + Math.sin(lt * 8 + ph) * 6, 10), '#f4ece4', { bb: [-90, 6], shade: 5 });
  cbShape(cbP.ell(0, -140, 130, 70), '#fffaf4', { bb: [-210, -70], shade: 10 });
  cbShape(cbP.smooth([[80, -170], [120, -260], [170, -280], [200, -240], [170, -200], [130, -150]]), '#fffaf4', { bb: [-280, -150], shade: 8 });
  cbShape(cbP.ell(185, -250, 50, 36, 0.3), '#fffaf4', { bb: [-286, -214], shade: 6 });
  cbShape(cbP.poly([[160, -290], [174, -350], [184, -286]]), '#ffd23f', { bb: [-350, -286], shade: 4 });
  for (let i = 0; i < 5; i++) cbShape(cbP.ell(120 - i * 18, -260 + i * 26 + st * 4, 26, 18, 0.6), ['#ff8fb0', '#b89cff', '#5bc0ff', '#9be37a', '#ffd23f'][i], { flat: true, shade: 0, lw: 3 });
  for (let i = 0; i < 4; i++) cbShape(cbP.ell(-130 - i * 10, -150 + i * 24 + st * 6, 22, 16, 0.4), ['#ff8fb0', '#b89cff', '#5bc0ff', '#ffd23f'][i], { flat: true, shade: 0, lw: 3 });
  ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(196, -258, 7, 0, TAU); ctx.fill();
  cbShape(cbP.ell(214, -240, 8, 6), '#ffb4c8', { flat: true, shade: 0, lw: 0, line: false });
  cbShape(cbP.rr(-50, -220, 100, 40, 12), '#ff5f8f', { flat: true, shade: 0, lw: 3 });   // saddle
  ctx.restore();
}
// a week planner: MO..SO, with cupcakes on the busy days
function cbWeek(x, y, s, lt, days = [1, 2, 4, 5], hero = 5) {
  const D = ['MO', 'DI', 'MI', 'DO', 'FR', 'SA', 'SO'];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-480, -150, 960, 300, 26), '#fffaf0', { bb: [-150, 150], shade: 10 });
  cbShape(cbP.rr(-480, -150, 960, 70, [26, 26, 0, 0]), SEP, { flat: true, shade: 0, lw: 5 });
  D.forEach((d, i) => { const cx = -480 + 960 / 7 * (i + 0.5); cbText(d, cx, -102, 34, { color: '#fff', stroke: 0 }); if (i) cbLine([[-480 + 960 / 7 * i, -80], [-480 + 960 / 7 * i, 140]], { w: 3, c: '#d9d2c4' }); });
  days.forEach((d, k) => { const t = 0.1 + k * 0.2, kk = EZ.back(clamp((lt - t) / 0.3)); if (kk <= 0) return; ctx.save(); ctx.translate(-480 + 960 / 7 * (d + 0.5), 50); ctx.scale(kk, kk); cbCupcake(0, 0, 0.8, d === hero ? SEP : [CB.coral, CB.mint, '#b89cff', CB.yellow][k % 4]); ctx.restore(); });
  ctx.restore();
}
// an invitation card
function cbInvite(x, y, s, c, title, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-110, -80, 220, 160, 12), c, { bb: [-80, 80], shade: 6 });
  cbShape(cbP.rr(-94, -64, 188, 128, 8), '#fffaf0', { flat: true, shade: 0, lw: 3 });
  cbText(title, 0, -16, 30, { color: cbTone(c, -0.35), stroke: 0 }); cbText('SA 14 UHR', 0, 34, 26, { color: CB.line, stroke: 0 });
  ctx.restore();
}
// bars: births per month, September the tallest
function cbBars(x, y, s, k = 1, hi = 8) {
  const M = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], V = [0.78, 0.72, 0.8, 0.77, 0.82, 0.84, 0.92, 0.95, 1.0, 0.9, 0.82, 0.8];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-460, -420, 920, 520, 26), '#fffaf0', { bb: [-420, 100], shade: 10 });
  M.forEach((m, i) => { const bx = -420 + i * 72, h = 360 * V[i] * EZ.o3(clamp(k * 1.4 - i * 0.04)); const on = i === hi;
    cbShape(cbP.rr(bx, 40 - h, 54, h, 10), on ? SEP : '#c9d6e6', { bb: [40 - h, 40], shade: on ? 8 : 4, lw: on ? 5 : 3 }); cbText(m, bx + 27, 84, 34, { color: on ? SEP : '#8a96a6', stroke: 0 }); });
  ctx.restore();
}
// the British flag, waving
function cbFlagUK(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbLine([[0, -20], [0, 360]], { w: 10, c: '#8a6143' });
  const wave = (u, v) => [u * 300, v * 180 + Math.sin(TT * 5 + u * 6) * 14 * u];
  const path = () => { ctx.beginPath(); for (let i = 0; i <= 20; i++) ctx.lineTo(...wave(i / 20, 0)); for (let i = 20; i >= 0; i--) ctx.lineTo(...wave(i / 20, 1)); ctx.closePath(); };
  ctx.save(); path(); ctx.clip(); ctx.fillStyle = '#012169'; ctx.fillRect(-10, -40, 330, 260);
  const bar = (pts, w, c) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(...wave(...q)) : ctx.moveTo(...wave(...q)))); ctx.stroke(); };
  bar([[0, 0], [1, 1]], 36, '#fff'); bar([[1, 0], [0, 1]], 36, '#fff'); bar([[0, 0], [1, 1]], 12, '#c8102e'); bar([[1, 0], [0, 1]], 12, '#c8102e');
  bar([[0.5, 0], [0.5, 1]], 60, '#fff'); bar([[0, 0.5], [1, 0.5]], 60, '#fff'); bar([[0.5, 0], [0.5, 1]], 34, '#c8102e'); bar([[0, 0.5], [1, 0.5]], 34, '#c8102e');
  ctx.restore(); path(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.restore();
}
// a gold medal on a ribbon
function cbMedal(x, y, s, txt = '1') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.poly([[-50, -150], [-10, -150], [20, -40], [-20, -40]]), '#2f6fd8', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[50, -150], [10, -150], [-20, -40], [20, -40]]), '#d8322c', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, 20, 80, 80), '#ffc928', { bb: [-60, 100], shade: 10 }); cbShape(cbP.ell(0, 20, 58, 58), '#ffdf6a', { flat: true, shade: 0, lw: 3 });
  cbText(txt, 0, 40, 56, { color: '#a8741a', stroke: 0 });
  ctx.restore();
}
// the Virgo glyph ♍ in neon
function cbVirgo(x, y, s, k = 1, lt = 0) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  const fl = 0.85 + 0.15 * Math.sin(lt * 23) * Math.sin(lt * 7);
  cbGlow(0, 0, 220, '#9fd0ff', 0.6 * fl);
  ctx.save(); ctx.shadowColor = '#9fd0ff'; ctx.shadowBlur = 30 * fl; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = '#eef8ff';
  ctx.beginPath(); ctx.moveTo(-110, -60); ctx.lineTo(-110, 80); ctx.moveTo(-110, -40); ctx.quadraticCurveTo(-70, -100, -40, -40); ctx.lineTo(-40, 80); ctx.moveTo(-40, -40); ctx.quadraticCurveTo(0, -100, 30, -40); ctx.lineTo(30, 60);
  ctx.quadraticCurveTo(40, 120, 90, 90); ctx.quadraticCurveTo(140, 40, 90, 10); ctx.quadraticCurveTo(40, 0, 40, 130); ctx.stroke(); ctx.restore();
  ctx.restore();
}
// a Christmas tree with lights
function cbTree(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-30, -20, 60, 80, 8), '#7a5638', { bb: [-20, 60], shade: 5 });
  for (const [w, yy, c] of [[260, -20, '#2f8a4a'], [210, -170, '#38a055'], [150, -310, '#43b061']]) cbShape(cbP.poly([[0, yy - 200], [w, yy], [-w, yy]]), c, { bb: [yy - 200, yy], shade: 12 });
  cbStar(0, -520, 50 + 6 * Math.sin(lt * 8), CB.yellow); cbGlow(0, -520, 140, '#fff0a0', 0.7);
  for (let i = 0; i < 16; i++) { const yy = -460 + i * 28, xx = Math.sin(i * 2.4) * (40 + i * 12); const on = (i + Math.floor(lt * 6)) % 3; ctx.fillStyle = [CB.coral, CB.yellow, '#5bc0ff'][i % 3]; ctx.globalAlpha = on ? 1 : 0.35; ctx.beginPath(); ctx.arc(xx, yy, 12, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore();
}
// a cardboard parcel (open: 0..1)
function cbParcel(x, y, s, open = 0, label = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-160, -110, 320, 220, 10), '#c8935a', { bb: [-110, 110], shade: 10 });
  cbShape(cbP.rr(-20, -110, 40, 220, 0), '#e8c08a', { flat: true, shade: 0, lw: 2 });
  if (label) { cbShape(cbP.rr(40, -10, 100, 60, 6), '#fffaf0', { flat: true, shade: 0, lw: 3 }); cbText('MAMA', 90, 18, 20, { color: CB.line, stroke: 0 }); cbText('& PAPA', 90, 40, 18, { color: CB.line, stroke: 0 }); }
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 160, -110); ctx.rotate(sx * -open * 2.1); cbShape(cbP.rr(sx < 0 ? 0 : -160, -14, 160, 28, 6), '#b88048', { bb: [-14, 14], shade: 6 }); ctx.restore(); }
  ctx.restore();
}
// the sweater, folded flat (rising out of the parcel)
function cbSweaterFold(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-150, -90, 300, 180, 30), '#d8322c', { bb: [-90, 90], shade: 10 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-150, -90, 300, 180, 30); ctx.clip();
  for (const yy of [-50, 50]) { ctx.fillStyle = '#fffaf0'; ctx.fillRect(-160, yy - 10, 320, 20); ctx.fillStyle = CB.green; for (let x = -150; x < 150; x += 22) { ctx.beginPath(); ctx.moveTo(x, yy + 10); ctx.lineTo(x + 11, yy - 8); ctx.lineTo(x + 22, yy + 10); ctx.fill(); } }
  ctx.restore(); cbFlake(0, 0, 22);
  ctx.restore();
}
// a hand-written note
function cbNote(x, y, s, lines, k = 1, rot = -0.05) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s);
  cbShape(cbP.rr(-360, -260, 720, 520, 18), '#fffdf6', { bb: [-260, 260], shade: 10 });
  ctx.strokeStyle = '#cfe3f2'; ctx.lineWidth = 3; for (let yy = -170; yy < 240; yy += 70) { ctx.beginPath(); ctx.moveTo(-320, yy); ctx.lineTo(320, yy); ctx.stroke(); }
  lines.forEach(([t, sz], i) => cbText(t, i === lines.length - 1 ? 120 : 0, -110 + i * 72, sz, { color: '#2b4ea2', weight: 700, stroke: 0 }));
  cbHeart(-230, 170, 34, '#ff5577');
  ctx.restore();
}
// a school test with a grade
function cbTest(x, y, s, k, grade = 'A+', c = CB.red, rot = -0.05) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-220, -300, 440, 600, 14), '#fffdf6', { bb: [-300, 300], shade: 10 });
  for (let i = 0; i < 7; i++) { cbLine([[-170, -200 + i * 70], [100 - (i % 3) * 50, -200 + i * 70]], { w: 6, c: '#c9d3dc' }); cbLine([[140, -210 + i * 70], [156, -190 + i * 70], [190, -226 + i * 70]], { w: 6, c: '#2f8a4a' }); }
  if (k > 0) { const sc = 1 + 1.4 * (1 - EZ.o3(k)); ctx.save(); ctx.translate(30, -40); ctx.scale(sc, sc); ctx.rotate(-0.2); ctx.globalAlpha = k; ctx.lineWidth = 14; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.stroke(); cbText(grade, 0, 56, 170, { color: c, stroke: 0 }); ctx.restore(); }
  ctx.restore();
}
// German month grid for the ending
function cbMonthGridDE(x, y, s, hi, k = 1) {
  const M = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'], C = ['#5bc0ff', '#ff9fb5', '#9be37a', '#ffd23f', '#b89cff', '#ff9f43'];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  M.forEach((m, i) => { const c = i % 3, r = Math.floor(i / 3), kk = EZ.back(clamp(k * 1.6 - i * 0.05)); if (kk <= 0) return; const on = i === hi;
    ctx.save(); ctx.translate(-250 + c * 250, -270 + r * 180); ctx.scale(kk * (on ? 1.12 : 1), kk * (on ? 1.12 : 1)); ctx.rotate(on ? -0.05 : 0);
    cbShape(cbP.rr(-110, -72, 220, 144, 24), on ? CB.yellow : C[i % C.length], { bb: [-72, 72], shade: 6, lw: on ? 8 : 5 }); cbText(m, 0, 24, 66, { color: on ? CB.line : '#fff', stroke: on ? 0 : 10 }); ctx.restore(); });
  ctx.restore();
}
// the flat at night: a big window onto the city, a sofa, a lamp (o.lonely: one cupcake, one candle)
function setFlat25(lt, o = {}) {
  L25(0.2, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#d9c8ec'); g.addColorStop(1, '#c4b0dc'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbWindow(140, 170, 800, 560, (x, y, w, h) => {
      const g2 = ctx.createLinearGradient(0, y, 0, y + h); g2.addColorStop(0, '#2b2f7a'); g2.addColorStop(0.6, '#a85a9a'); g2.addColorStop(1, '#ff9a6a'); ctx.fillStyle = g2; ctx.fillRect(x, y, w, h);
      const R = RNG('city25');
      for (let i = 0; i < 11; i++) { const bx = x + i * 76 - 10, bh = R.r(160, 380); cbShape(cbP.rr(bx, y + h - bh, 70, bh + 10, 4), '#2b2a55', { flat: true, shade: 0, lw: 3 });
        for (let k = 0; k < 12; k++) { const wx = bx + 10 + (k % 3) * 20, wy = y + h - bh + 20 + Math.floor(k / 3) * 34; if (wy < y + h - 10 && R.r(0, 1) > 0.35) { ctx.fillStyle = '#ffd77a'; ctx.fillRect(wx, wy, 10, 14); } } }
    }, { cross: true, frame: '#f7efff' });
    cbShape(cbP.rr(60, FLOOR - 240, 960, 190, 60), '#5a6fb8', { bb: [FLOOR - 240, FLOOR - 50], shade: 10 });   // sofa
    cbShape(cbP.rr(20, FLOOR - 150, 1040, 150, 40), '#4a5fa8', { bb: [FLOOR - 150, FLOOR], shade: 10 });
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#9a7a62'); fg.addColorStop(1, '#836450'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
    ctx.strokeStyle = 'rgba(60,40,30,0.25)'; ctx.lineWidth = 3; for (let y = FLOOR + 60; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(-400, y); ctx.lineTo(W + 400, y); ctx.stroke(); }
    haze25(0, FLOOR, 0.12, '255,220,200');
  }, 3, 'flatFar');
  cbGlow(900, 700, 420, '#ffcf8a', 0.3);
  L25(1.6, () => { plant25(1080, H - 220, 1.3, TT); }, 9, 'flatFg');
  vignette25(o.lonely ? 0.32 : 0.16);
}
// December night: snow outside a window, the tree glowing
function setXmas25(lt) {
  L25(0.2, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#24345a'); g.addColorStop(1, '#3a4a78'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    cbWindow(600, 200, 380, 420, (x, y, w, h) => { const g2 = ctx.createLinearGradient(0, y, 0, y + h); g2.addColorStop(0, '#101a3a'); g2.addColorStop(1, '#3a4a80'); ctx.fillStyle = g2; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#fffaf0'; ctx.fillRect(x, y + h - 60, w, 60); }, { cross: true, frame: '#f4ead8' });
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#7a5a48'); fg.addColorStop(1, '#5e4434'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
  }, 3, 'xmasFar');
  cbSnow(lt, 40, 'xm');
  cbGlow(300, 800, 520, '#ffd77a', 0.28);
  vignette25(0.25);
}
const LK_WORDS = ['ICH MAG DICH', 'FÜR DICH', 'HAPPY BIRTHDAY', 'SÜSSE MAUS', 'DANKE'];
function cbLebkuchenHerz(x, y, s = 1, n = 0, word) {   // a gingerbread heart on a ribbon, white icing and a word
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbLine([[-60, -150], [0, -100], [60, -150]], { w: 7, c: '#d8322c' });
  const heart = cbP.smooth([[0, -60], [50, -110], [120, -100], [140, -40], [100, 40], [0, 120], [-100, 40], [-140, -40], [-120, -100], [-50, -110]]);
  cbShape(heart, '#a0582a', { bb: [-110, 120], shade: 12 });
  ctx.save(); ctx.setLineDash([10, 10]); ctx.lineWidth = 7; ctx.strokeStyle = '#ffffff'; ctx.beginPath();
  const pts = [[0, -40], [45, -88], [105, -80], [120, -35], [86, 30], [0, 96], [-86, 30], [-120, -35], [-105, -80], [-45, -88]];
  pts.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q))); ctx.closePath(); ctx.stroke(); ctx.restore();
  for (const [fx, fy, c] of [[-70, -50, '#ff6b8a'], [70, -50, '#ffd23f'], [0, 70, '#6fd08a']]) cbShape(cbP.ell(fx, fy, 14, 14), c, { flat: true, shade: 0, lw: 3 });
  const t = word || LK_WORDS[n % LK_WORDS.length], sz = t.length > 10 ? 22 : 28;
  cbText(t, 0, 12, sz, { color: '#ffffff', stroke: 0 });
  ctx.restore();
}
function cbSanta(x, y, s = 1) {   // a foil-wrapped chocolate Santa
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.smooth([[-46, 40], [-50, -20], [-36, -70], [0, -130], [36, -70], [50, -20], [46, 40]]), '#d8322c', { bb: [-130, 40], shade: 10 });
  cbShape(cbP.ell(0, -64, 28, 24), '#ffd9b8', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.smooth([[-30, -52], [0, -10], [30, -52], [0, -40]]), '#ffffff', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.rr(-48, -6, 96, 14, 6), '#2e1f1c', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.rr(-10, -8, 20, 18, 3), '#ffc928', { flat: true, shade: 0, lw: 2 });
  cbShape(cbP.ell(0, -134, 12, 12), '#ffffff', { flat: true, shade: 0, lw: 3 });
  ctx.fillStyle = '#2e1f1c'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 9, -70, 3.5, 0, TAU); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(-26, -10, 6, 26, 0.2, 0, TAU); ctx.fill();
  ctx.restore();
}
function cbSpekulatius(x, y, s = 1) {   // a box of Spekulatius biscuits with a windmill biscuit on the front
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-48, -70, 96, 110, 8), '#2b4ea2', { bb: [-70, 40], shade: 8 });
  cbShape(cbP.rr(-36, -56, 72, 60, 10), '#d99a52', { bb: [-56, 4], shade: 4 });
  ctx.strokeStyle = '#a8662c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(0, -6); ctx.moveTo(-22, -40); ctx.lineTo(22, -12); ctx.moveTo(22, -40); ctx.lineTo(-22, -12); ctx.stroke();
  cbShape(cbP.rr(-48, 12, 96, 16, 0), '#ffd23f', { flat: true, shade: 0, lw: 2 });
  ctx.restore();
}

// the German flag, waving
function cbFlagDE(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbLine([[0, -20], [0, 300]], { w: 10, c: '#8a6143' });
  const wave = (u, v) => [u * 260, v * 160 + Math.sin(TT * 5 + u * 6) * 12 * u];
  ['#1a1a1a', '#dd1f26', '#ffce00'].forEach((c, r) => { ctx.fillStyle = c; ctx.beginPath(); for (let i = 0; i <= 20; i++) ctx.lineTo(...wave(i / 20, r / 3)); for (let i = 20; i >= 0; i--) ctx.lineTo(...wave(i / 20, (r + 1) / 3)); ctx.fill(); });
  ctx.beginPath(); for (let i = 0; i <= 20; i++) ctx.lineTo(...wave(i / 20, 0)); for (let i = 20; i >= 0; i--) ctx.lineTo(...wave(i / 20, 1)); ctx.closePath(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.restore();
}
// the Wiesn: a Ferris wheel and beer tents at dusk, blue-and-white bunting, a Lebkuchenherz stand
function setWiesn25(lt) {
  L25(0.1, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#5a6fd8'); g.addColorStop(0.55, '#ff9aa8'); g.addColorStop(1, '#ffd8a0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    // Ferris wheel
    ctx.save(); ctx.translate(820, 520); ctx.lineWidth = 8; ctx.strokeStyle = '#f4f0ff'; ctx.beginPath(); ctx.arc(0, 0, 300, 0, TAU); ctx.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 300, Math.sin(a) * 300); ctx.lineWidth = 4; ctx.stroke(); cbShape(cbP.rr(Math.cos(a) * 300 - 26, Math.sin(a) * 300, 52, 44, 10), ['#ff5f8f', '#ffd23f', '#5bc0ff', '#9be37a'][i % 4], { flat: true, shade: 0, lw: 3 }); }
    ctx.restore(); cbShape(cbP.poly([[820, 520], [700, FLOOR - 200], [940, FLOOR - 200]]), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 6 });
    // beer tents
    for (const [tx, w, c] of [[-200, 620, '#ffffff'], [420, 520, '#ffffff']]) {
      cbShape(cbP.rr(tx, FLOOR - 340, w, 340, 6), '#f6ead8', { bb: [FLOOR - 340, FLOOR], shade: 8 });
      ctx.save(); ctx.beginPath(); ctx.rect(tx, FLOOR - 340, w, 120); ctx.clip(); for (let i = 0; i < w / 40; i++) { ctx.fillStyle = i % 2 ? '#2f6fd8' : '#ffffff'; ctx.beginPath(); ctx.moveTo(tx + i * 40, FLOOR - 340); ctx.lineTo(tx + i * 40 + 40, FLOOR - 340); ctx.lineTo(tx + i * 40 + 20, FLOOR - 220); ctx.fill(); } ctx.restore();
      cbShape(cbP.poly([[tx - 20, FLOOR - 340], [tx + w / 2, FLOOR - 470], [tx + w + 20, FLOOR - 340]]), '#2f6fd8', { bb: [FLOOR - 470, FLOOR - 340], shade: 6 });
      cbShape(cbP.rr(tx + w / 2 - 70, FLOOR - 170, 140, 170, 8), '#7a5638', { bb: [FLOOR - 170, FLOOR], shade: 6 });
    }
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#d8c0a0'); fg.addColorStop(1, '#c0a480'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
    haze25(FLOOR - 300, FLOOR, 0.2, '255,230,210');
  }, 3, 'wiesnFar');
  // blue-and-white bunting + string lights
  cbLine([[-40, 260], [540, 330], [1120, 260]], { w: 4, curve: true });
  for (let i = 0; i < 14; i++) { const u = (i + 0.5) / 14, px = -40 + 1160 * u, py = 260 + 4 * 70 * u * (1 - u); cbShape(cbP.poly([[px - 26, py], [px + 26, py], [px, py + 54]]), i % 2 ? '#2f6fd8' : '#ffffff', { flat: true, shade: 0, lw: 3 }); }
  for (let i = 0; i < 18; i++) { const x = 30 + i * 60, on = (i + Math.floor(lt * 5)) % 3; cbGlow(x, 200 + Math.sin(i) * 12, 26, '#ffe7a0', on ? 0.9 : 0.3); }
  // a Lebkuchenherz stand on the left (foreground)
  L25(1.3, () => { cbShape(cbP.rr(-120, 760, 300, 420, 10), '#a0582a', { bb: [760, 1180], shade: 8 }); for (let i = 0; i < 4; i++) cbLebkuchenHerz(-40 + (i % 2) * 120, 860 + Math.floor(i / 2) * 170, 0.42, i); }, 0, 'wiesnStand');
  vignette25(0.18);
}
// the supermarket in September: shelves full of Lebkuchen, Spekulatius and chocolate Santas
function setXmasStore25(lt) {
  L25(0.25, () => {
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#fff4e6'); g.addColorStop(1, '#f6e2cc'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, FLOOR + 400);
    for (const sx of [-300, 720]) { cbShape(cbP.rr(sx, 260, 660, 760, 14), '#b98a5e', { bb: [260, 1020], shade: 8 });
      for (let r = 0; r < 4; r++) { const y = 360 + r * 180; cbShape(cbP.rr(sx + 20, y + 70, 620, 18, 4), '#8a6143', { flat: true, shade: 0, lw: 3 });
        for (let k = 0; k < 5; k++) { const x = sx + 80 + k * 125, q = (r + k) % 3; if (q === 0) cbLebkuchenHerz(x, y + 10, 0.4, r * 5 + k); else if (q === 1) cbSanta(x, y + 60, 0.65); else cbSpekulatius(x, y + 20, 0.75); } } }
    cbShape(cbP.rr(330, 120, 420, 110, 16), '#d8322c', { bb: [120, 230], shade: 6 }); cbText('WEIHNACHTEN', 540, 196, 54, { color: '#fff', stroke: 0 });
    const fg = ctx.createLinearGradient(0, FLOOR, 0, H); fg.addColorStop(0, '#e8dccb'); fg.addColorStop(1, '#d4c4ae'); ctx.fillStyle = fg; ctx.fillRect(-400, FLOOR, W + 800, H);
    ctx.strokeStyle = 'rgba(120,90,60,0.18)'; ctx.lineWidth = 3; for (let i = -12; i < 14; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 60, FLOOR); ctx.lineTo(540 + i * 200, H); ctx.stroke(); }
    haze25(0, FLOOR, 0.14);
  }, 3.5, 'xstoreFar');
  shafts25(100, 120, 0.3, 3, 0.12);
  L25(1.6, () => { cbSanta(1000, H - 260, 2.2); cbSanta(80, H - 230, 1.9); }, 9, 'xstoreFg');
  vignette25(0.16);
}
