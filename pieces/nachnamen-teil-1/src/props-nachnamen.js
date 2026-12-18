// =====================================================================
//  PROPS for "Was dein Nachname bedeutet" (DE): the same chibi kit and taller cast as the Brazilian piece, plus the
//  German things: a water mill and flour, a fox, a rooster, a raven, Bach's organ, the Schützenfest target and musket,
//  a half-built timber frame, a loom, the farm steward's ledger, a North Sea dike with a lighthouse.
// =====================================================================
function svBirdC(x, y, s, lt, c = '#5bc0ff', o = {}) {   // a little bird of any colour; o.flip, o.fly
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); const f = Math.sin(lt * (o.fly ? 22 : 10)) * (o.fly ? 0.9 : 0.3);
  cbShape(cbP.ell(0, 0, 34, 26), c, { bb: [-26, 26], shade: 5, lw: 4 });
  ctx.save(); ctx.rotate(-f); cbShape(cbP.ell(-10, -20, 30, 12, -0.5), cbTone(c, -0.2), { flat: true, shade: 0, lw: 3.5 }); ctx.restore();
  cbShape(cbP.poly([[-30, -4], [-52, -10], [-48, 8]]), cbTone(c, -0.25), { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.poly([[30, -4], [50, 2], [30, 8]]), o.beak || '#ffb02e', { flat: true, shade: 0, lw: 3 });
  ctx.fillStyle = c === '#2b2d33' ? '#fff' : CB.line; ctx.beginPath(); ctx.arc(14, -6, 4.5, 0, TAU); ctx.fill(); ctx.restore();
}
function svFox(x, y, s = 1, lt = 0, o = {}) {   // an orange fox with a white-tipped bushy tail
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  cbFloorShadow(0, 0, 140, 20, 0.3);
  const run = o.run ? Math.sin(lt * 18) : 0;
  for (const [lx, ph] of [[-80, 0], [-55, Math.PI], [55, Math.PI], [80, 0]]) { ctx.save(); ctx.translate(lx, -105); ctx.rotate(run * 0.5 * Math.cos(ph)); cbShape(cbP.rr(-11, 0, 22, 105, 8), '#3a2a24', { bb: [0, 105], shade: 3, lw: 4 }); ctx.restore(); }
  const tw = Math.sin(lt * 5) * 12;
  cbShape(cbP.smooth([[-120, -140], [-230, -200 + tw], [-290, -150 + tw], [-220, -110], [-130, -110]]), '#e8782a', { bb: [-210, -110], shade: 7 });
  cbShape(cbP.ell(-268, -160 + tw, 30, 22), '#fff4e8', { flat: true, shade: 0, lw: 3.5 });
  cbShape(cbP.smooth([[-140, -140], [-60, -190], [80, -190], [130, -160], [110, -105], [-120, -100]]), '#ee8530', { bb: [-190, -100], shade: 10 });
  cbShape(cbP.ell(80, -125, 45, 22), '#fff4e8', { flat: true, shade: 0, lw: 3 });
  ctx.save(); ctx.translate(120, -175); ctx.rotate(o.look || 0);
  cbShape(cbP.smooth([[-40, 20], [-25, -40], [30, -45], [110, 0], [100, 22], [20, 40]]), '#ee8530', { bb: [-45, 40], shade: 6 });
  cbShape(cbP.smooth([[40, 10], [110, 0], [100, 22], [40, 32]]), '#fff4e8', { flat: true, shade: 0, lw: 3 });
  for (const ex of [-10, 25]) { cbShape(cbP.poly([[ex - 18, -30], [ex, -95], [ex + 18, -32]]), '#e8782a', { flat: true, shade: 0, lw: 3.5 }); cbShape(cbP.poly([[ex - 8, -34], [ex, -70], [ex + 8, -34]]), '#3a2a24', { flat: true, shade: 0, lw: 2 }); }
  ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(108, -2, 9, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(45, -12, 6, 9, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(47, -15, 2.5, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}
function svRooster(x, y, s = 1, lt = 0, o = {}) {   // a proud rooster; o.crow opens the beak, head up
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  cbFloorShadow(0, 0, 90, 16, 0.3);
  for (const lx of [-18, 18]) { cbLine([[lx, -90], [lx, -8]], { w: 9, c: '#e8a42a' }); cbLine([[lx - 18, -4], [lx + 20, -4]], { w: 8, c: '#e8a42a' }); }
  // tail
  const tc = ['#2a6a4a', '#3a3a8a', '#1a4a3a', '#2a2a5a'];
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-60, -150); ctx.rotate(-1.2 + i * 0.32 + Math.sin(lt * 3 + i) * 0.04); cbShape(cbP.ell(0, -70, 22, 80), tc[i], { bb: [-150, 10], shade: 5, lw: 3.5 }); ctx.restore(); }
  cbShape(cbP.smooth([[-80, -150], [-40, -190], [40, -170], [70, -120], [30, -85], [-60, -90]]), '#c4553a', { bb: [-190, -85], shade: 8 });
  cbShape(cbP.ell(-10, -135, 45, 28, -0.3), '#a8402a', { flat: true, shade: 0, lw: 3.5 });
  ctx.save(); ctx.translate(55, -185); ctx.rotate(o.crow ? -0.5 : 0);
  cbShape(cbP.ell(0, -20, 34, 42), '#e8a04a', { bb: [-62, 22], shade: 5 });
  cbShape(cbP.smooth([[-18, -55], [-14, -85], [0, -66], [12, -92], [22, -64], [34, -80], [30, -50]]), '#e0303a', { bb: [-92, -50], shade: 4, lw: 3.5 });
  cbShape(cbP.ell(20, 22, 10, 16), '#e0303a', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.poly([[28, -30], [62, -22], [28, -12]]), '#ffc23a', { flat: true, shade: 0, lw: 3 });
  if (o.crow) cbShape(cbP.poly([[28, -14], [58, 2], [28, -4]]), '#ffc23a', { flat: true, shade: 0, lw: 3 });
  ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(12, -30, 6, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// ---- the water mill: a stone-and-timber mill with a big turning wheel in a stream; (x, y) = bottom left of the house
function svMill(x, y, s, lt, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  svHouse(0, 0, 420, 520, { win: 1, chimney: false, doorX: 60, roof: '#9a4a32', wall: '#f3e6cf', beam: '#5a3a26', shutter: '#7a4a2c' });
  // the wheel at the side
  const cx = 520, cy = -200, R = 230, a = lt * (o.fast ? 2.4 : 1.1);
  cbShape(cbP.ell(cx, cy, R, R), '#7a5236', { bb: [cy - R, cy + R], shade: 10, lw: 6 });
  cbShape(cbP.ell(cx, cy, R - 40, R - 40), '#2a3d4a', { flat: true, shade: 0, lw: 5 });
  for (let i = 0; i < 12; i++) { const t = a + i * TAU / 12; cbLine([[cx, cy], [cx + Math.cos(t) * (R - 30), cy + Math.sin(t) * (R - 30)]], { w: 12, c: '#8a6040' }); ctx.save(); ctx.translate(cx + Math.cos(t) * (R - 10), cy + Math.sin(t) * (R - 10)); ctx.rotate(t); cbShape(cbP.rr(-14, -40, 28, 80, 4), '#9a6a44', { flat: true, shade: 0, lw: 3.5 }); ctx.restore(); }
  cbShape(cbP.ell(cx, cy, 34, 34), '#5a3a26', { flat: true, shade: 0, lw: 4 });
  // water falling from a wooden chute onto the wheel
  cbShape(cbP.rr(cx - 60, cy - R - 60, 330, 40, 6), '#8a5a36', { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.globalAlpha = 0.8; for (let i = 0; i < 5; i++) { const u = mod(lt * 2 + i / 5, 1); cbShape(cbP.ell(cx + 20 + i * 8, cy - R - 20 + u * 90, 14, 22), '#9fd4ff', { flat: true, shade: 0, lw: 2.5 }); } ctx.restore();
  ctx.restore();
}
function svSack(x, y, s = 1, label = 'MEHL', o = {}) {   // a flour sack
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.smooth([[-80, 0], [-95, -120], [-60, -200], [-30, -230], [30, -230], [60, -200], [95, -120], [80, 0]]), '#efe3c4', { bb: [-230, 0], shade: 10 });
  cbLine([[-34, -205], [34, -205]], { w: 8, c: '#a8743f' });
  if (label) cbText(label, 0, -90, 46, { color: '#8a6a50', stroke: 0 });
  ctx.restore();
}
// a cloud of flour: white puffs bursting out of (x, y) from t0
function flourPuff(x, y, lt, t0, n = 10, R0 = 320, d = 1.0) {
  const u = (lt - t0) / d; if (u < 0 || u > 1) return; const Rr = RNG('fp' + Math.round(x) + n);
  for (let i = 0; i < n; i++) { const a = Rr.r(0, TAU), v = Rr.r(0.4, 1) * R0, r = Rr.r(40, 90) * (0.6 + u);
    ctx.save(); ctx.globalAlpha = 0.75 * (1 - u * u); ctx.fillStyle = '#fffdf6'; ctx.shadowColor = 'rgba(255,255,255,0.9)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * v * EZ.o3(u), y + Math.sin(a) * v * 0.7 * EZ.o3(u) - 60 * u, r, r * 0.8, 0, 0, TAU); ctx.fill(); ctx.restore(); }
}
// white flour dust on a character from hum(): dots over the head and shoulders
function flourOn(g, amt = 1, seed = 'f') { const [hx, hy] = g.head, R = RNG('fo' + seed); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 26 * amt; i++) { ctx.beginPath(); ctx.arc(hx + R.r(-1.1, 1.1) * g.r, hy + R.r(-1.2, 3.5) * g.r, R.r(4, 11), 0, TAU); ctx.fill(); }
  cbShape(cbP.ell(hx, hy - g.r * 0.95, g.r * 0.8, g.r * 0.22), '#fbf8f0', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
function svFallingFlour(lt, a = 1) { const R = RNG('ff2'); ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 60; i++) { const x = R.r(-100, W + 100) + Math.sin(lt + i) * 20, y = mod(R.r(0, 2000) + lt * R.r(80, 200), 2000) - 100; ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(x, y, R.r(3, 8), 0, TAU); ctx.fill(); } ctx.restore(); }
// ---- Bach's church organ: pipes and a gilded case
function svOrgan(x, y, s = 1, lt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-360, -820, 720, 820, 20), '#7a4a2c', { bb: [-820, 0], shade: 12 });
  cbShape(cbP.rr(-330, -790, 660, 30, 8), '#e8c14a', { flat: true, shade: 0, lw: 4 });
  const pipes = 15; for (let i = 0; i < pipes; i++) { const px = -300 + i * 600 / (pipes - 1), ph = 300 + Math.abs(Math.sin(i * 0.55 + 1.2)) * 330 - Math.abs(i - 7) * 14;
    cbShape(cbP.rr(px - 17, -330 - ph, 34, ph, [17, 17, 0, 0]), '#d8dce2', { bb: [-330 - ph, -330], shade: 6, lw: 3.5 }); cbShape(cbP.ell(px, -360, 10, 6), CB.line, { flat: true, shade: 0, line: false }); }
  cbShape(cbP.rr(-330, -330, 660, 120, 10), '#8a5a36', { bb: [-330, -210], shade: 5 });
  // keys
  cbShape(cbP.rr(-260, -200, 520, 60, 6), '#fbfaf4', { flat: true, shade: 0, lw: 4 }); for (let i = 0; i < 18; i++) if (i % 7 !== 2 && i % 7 !== 6) cbShape(cbP.rr(-240 + i * 28, -200, 16, 34, 3), CB.line, { flat: true, shade: 0, line: false });
  ctx.restore();
}
// ---- Schützenfest: a wooden bird on a tall pole (the Vogelschießen target) and an old musket
function svPoleBird(x, y, s, broken = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-14, -900, 28, 900, 8), '#a8743f', { bb: [-900, 0], shade: 4, lw: 4 });
  for (const [px, py, r] of [[0, -960, 70], [-90, -990, 46], [90, -990, 46], [0, -1050, 40]]) { const d = broken * (px === 0 && py === -1050 ? 1 : 0.6); ctx.save(); ctx.translate(px * (1 + d * 2), py - d * 300 + d * d * 900); ctx.rotate(d * 4 * Math.sign(px || 1));
    cbShape(cbP.ell(0, 0, r, r * 0.6), '#d23a33', { bb: [-r, r], shade: 6, lw: 4 }); ctx.restore(); }
  ctx.restore();
}
function svMusket(x, y, ang, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  cbShape(cbP.smooth([[-40, -20], [80, -14], [90, 20], [-60, 34]]), '#8a5a36', { bb: [-20, 34], shade: 4, lw: 4 });
  cbShape(cbP.rr(80, -12, 280, 18, 6), '#5a5e67', { bb: [-12, 6], shade: 3, lw: 3.5 }); ctx.restore(); }
function svTarget(x, y, s = 1, hit = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-10, 0, 20, 260, 6), '#8a5a36', { flat: true, shade: 0, lw: 4 });
  for (const [r, c] of [[150, '#fbfaf4'], [115, '#d23a33'], [80, '#fbfaf4'], [45, '#d23a33'], [15, '#fbfaf4']]) cbShape(cbP.ell(0, 0, r, r), c, { flat: true, shade: 0, lw: 4 });
  if (hit > 0) { cbShape(cbP.ell(0, 0, 14, 14), CB.line, { flat: true, shade: 0, line: false }); ctx.save(); ctx.globalAlpha = 1 - hit; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; cbLine([[Math.cos(a) * 20, Math.sin(a) * 20], [Math.cos(a) * (40 + hit * 90), Math.sin(a) * (40 + hit * 90)]], { w: 6, c: '#ffd23f' }); } ctx.restore(); }
  ctx.restore(); }
function svChain(g) { const [hx, hy] = g.head; ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#e8c14a'; ctx.beginPath(); ctx.ellipse(hx, hy + g.r * 1.55, g.r * 0.85, g.r * 0.8, 0, 0.15, Math.PI - 0.15); ctx.stroke(); ctx.restore(); cbShape(cbP.ell(hx, hy + g.r * 2.35, g.r * 0.25, g.r * 0.25), '#f2c230', { bb: [hy + g.r * 2.1, hy + g.r * 2.6], shade: 4, lw: 3.5 }); }
// ---- carpentry: a half-built timber frame; k (0..1) raises the beams one by one
function svFrame(x, y, w, h, k, o = {}) {
  const beams = [[0, 0, w, 0], [0, 0, 0, -h], [w, 0, w, -h], [0, -h, w, -h], [w / 2, 0, w / 2, -h], [0, 0, w / 2, -h], [w, 0, w / 2, -h], [-30, -h, w / 2, -h - h * 0.6], [w + 30, -h, w / 2, -h - h * 0.6], [w / 4, -h, w / 4, -h - h * 0.3], [w * 0.75, -h, w * 0.75, -h - h * 0.3]];
  ctx.save(); ctx.translate(x, y);
  beams.forEach(([x1, y1, x2, y2], i) => { const u = clamp(k * beams.length - i); if (u <= 0) return; const e = EZ.back(u); cbLine([[x1, y1 - (1 - e) * 200], [x1 + (x2 - x1) * e, y1 + (y2 - y1) * e - (1 - e) * 200]], { w: 26, c: '#9a6a44' }); });
  ctx.restore();
}
function svBeam(x, y, ang, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); cbShape(cbP.rr(-200, -16, 400, 32, 4), '#b07a4a', { bb: [-16, 16], shade: 4, lw: 4 }); ctx.restore(); }
// ---- a weaver's loom with coloured warp threads and a moving shuttle
function svLoom(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sx of [-260, 260]) cbShape(cbP.rr(sx - 18, -620, 36, 620, 6), '#8a5a36', { bb: [-620, 0], shade: 4, lw: 4 });
  cbShape(cbP.rr(-280, -640, 560, 40, 6), '#8a5a36', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-280, -300, 560, 36, 6), '#8a5a36', { flat: true, shade: 0, lw: 4 });
  for (let i = 0; i < 24; i++) cbLine([[-230 + i * 20, -600], [-230 + i * 20, -300]], { w: 4, c: ['#d23a33', '#2f6fb3', '#e8c14a'][i % 3] });
  const woven = Math.min(10, Math.floor(lt * 4)); for (let r = 0; r < woven; r++) cbShape(cbP.rr(-240, -340 - r * 16, 480, 14, 3), ['#2f6fb3', '#d23a33', '#e8c14a', '#3f8f5a'][r % 4], { flat: true, shade: 0, lw: 2.5 });
  const sx = Math.sin(lt * 6) * 220; cbShape(cbP.ell(sx, -350 - woven * 16, 50, 16), '#c89a5a', { bb: [-366, -334], shade: 3, lw: 3.5 });
  ctx.restore(); }
function svLedger(x, y, s, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-150, -110, 300, 220, 10), '#fbf3df', { bb: [-110, 110], shade: 6 }); cbLine([[0, -110], [0, 110]], { w: 4, c: '#8a6a50' });
  for (let i = 0; i < 5; i++) { const w2 = 100 * clamp(k * 5 - i); for (const sd of [-1, 1]) if (w2 > 0) cbLine([[sd * 130, -70 + i * 36], [sd * 130 + -sd * w2 * 1.1, -70 + i * 36]], { w: 5, c: '#6a5a50' }); }
  ctx.restore(); }
// ---- the North: the sea behind a green dike, a red-and-white lighthouse, sheep
function setNorth(lt) {
  svSky('day'); cbClouds(-100 + mod(lt * 25, 200), 140, 560, 120, 'nc');
  svSea(980);
  svCached('lighthouse', 600, 300, 400, 800, () => { ctx.save(); ctx.translate(820, 1010);
    cbShape(cbP.poly([[-70, 0], [-45, -560], [45, -560], [70, 0]]), '#fbfaf4', { bb: [-560, 0], shade: 8 });
    ctx.save(); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-45, -560); ctx.lineTo(45, -560); ctx.lineTo(70, 0); ctx.clip(); ctx.fillStyle = '#d23a33'; for (let i = 0; i < 4; i++) ctx.fillRect(-80, -120 - i * 140, 160, 70); ctx.restore();
    cbShape(cbP.rr(-60, -650, 120, 90, 10), '#ffe9a8', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.poly([[-70, -650], [0, -720], [70, -650]]), '#d23a33', { flat: true, shade: 0, lw: 5 }); ctx.restore(); });
  cbGlow(820, 405, 200, '#fff6c0', 0.3 + 0.2 * Math.sin(lt * 4));
  const g = ctx.createLinearGradient(0, 1080, 0, H); g.addColorStop(0, '#8fc45a'); g.addColorStop(1, '#6a9a3e'); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-700, 1150); ctx.quadraticCurveTo(540, 1030, W + 700, 1150); ctx.lineTo(W + 700, H + 300); ctx.lineTo(-700, H + 300); ctx.closePath(); ctx.fill(); cbLine([[-700, 1150], [540, 1090], [W + 700, 1150]], { w: 5, curve: true });
  for (let i = 0; i < 4; i++) { const sx = 80 + i * 270 + Math.sin(lt * 0.5 + i) * 10; cbShape(cbP.multi(cbP.ell(sx, 1110, 44, 30), cbP.ell(sx - 26, 1100, 24, 22), cbP.ell(sx + 26, 1100, 24, 22)), '#fbfaf4', { bb: [1076, 1140], shade: 4, outer: true }); cbShape(cbP.ell(sx + 46, 1100, 14, 16), '#3a3a40', { flat: true, shade: 0, lw: 3 }); }
}
function svBigSuffixDE(x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.05);
  cbShape(cbP.rr(-360, -120, 720, 240, 40), '#fffaf0', { bb: [-120, 120], shade: 10, lw: 8 });
  ctx.font = `150px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = CB.line; ctx.strokeText('-SEN', -150, 55); ctx.fillStyle = '#ff9f2e'; ctx.fillText('-SEN', -150, 55);
  cbText('=', 70, 40, 110, { color: CB.line, stroke: 0 }); cbText('SOHN', 220, 45, 84, { color: '#2f6fb3', stroke: 0 });
  ctx.restore(); }
// the Roman eagle standard (aquila)
function svAquila(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.rr(-9, -420, 18, 420, 6), '#8a5a36', { bb: [-420, 0], shade: 3, lw: 3.5 });
  cbShape(cbP.smooth([[0, -470], [-90, -520], [-120, -470], [-40, -455], [0, -430], [40, -455], [120, -470], [90, -520]]), '#e8c14a', { bb: [-520, -430], shade: 6, lw: 4 });
  cbShape(cbP.ell(0, -490, 22, 24), '#f2c230', { flat: true, shade: 0, lw: 3.5 });
  ctx.restore(); }
