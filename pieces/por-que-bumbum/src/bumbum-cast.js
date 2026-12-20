// =====================================================================
//  «Por que os homens são tão atraídos por bumbum?» — cast and props (the Sobrenomes / Nomes / Se você fosse engine).
//  Nothing explicit: everybody dressed; the shapes are told with outline silhouettes, labels and icons.
// =====================================================================
const RAFA = { skin: '#d9a27a', male: true, hair: { style: 'short', color: '#2a1a12' }, cloth: { type: 'tunic', color: '#f2a03a', belt: false, trim: '#d07a1a' }, pants: '#2f4a7a', boots: '#f4f4f2', key: 'rafa', focus: 'rafa' };
const RAFA_GYM = { ...RAFA, cloth: { type: 'tunic', color: '#2a2f3a', belt: false, trim: '#f2a03a', short: true }, pants: '#1b1b20', key: 'rafag', focus: 'rafag' };
const RAFA_BEACH = { ...RAFA, cloth: { type: 'tunic', color: '#5bc0e0', belt: false, trim: '#ffffff', short: true }, pants: '#f2c23a', boots: '#d9a27a', key: 'rafab', focus: 'rafab' };
const JU = { skin: '#c98a5e', fem: true, hair: { style: 'long', side: true, color: '#1e140e' }, cloth: { type: 'top', color: '#e0405a', trim: '#b82a44' }, pants: '#2a2f45', boots: '#ffffff', lip: '#a8484e', key: 'ju', focus: 'ju' };
const MOCA = { skin: '#efc6a2', fem: true, curvy: 1.35, hair: { style: 'long', side: true, color: '#c88a3a' }, cloth: { type: 'top', color: '#7a5ad8', trim: '#5a3ab8' }, pants: '#8fb4dc', boots: '#ffffff', lip: '#c0606a', key: 'moca', focus: 'moca' };
const MOCA_BEACH = { ...MOCA, cloth: { type: 'top', color: '#ff7a5a', trim: '#e0583a' }, pants: '#ff7a5a', boots: '#efc6a2', key: 'mocab' };
const MOCA_GYM = { ...MOCA, cloth: { type: 'top', color: '#ff4f9a', trim: '#e0307c' }, pants: '#2a2140', key: 'mocag' };
const MULHER = { skin: '#b97a52', fem: true, curvy: 1.25, hair: { style: 'bun', color: '#24160f' }, cloth: { type: 'top', color: '#ff8fb0', trim: '#e06a90' }, pants: '#3a2a50', boots: '#ffffff', lip: '#a8484e', key: 'mulher', focus: 'mulher' };
const CAVE_M = { skin: '#c48a5e', male: true, hair: { style: 'messy', color: '#2a1a10' }, beard: '#2a1a10', cloth: { type: 'tunic', color: '#9a6a3a', belt: false, trim: '#6a4422', short: true }, pants: '#6a4422', shorts: '#6a4422', boots: '#c48a5e', key: 'cavem', focus: 'cavem' };
const CAVE_F = { skin: '#d9a27a', fem: true, curvy: 1.25, hair: { style: 'long', color: '#3a2412' }, cloth: { type: 'top', color: '#a8763e', trim: '#7a4e22' }, pants: '#8a5a2e', shorts: '#8a5a2e', boots: '#d9a27a', key: 'cavef', focus: 'cavef' };
const CAVE = (i) => ({ ...(i % 2 ? CAVE_F : CAVE_M), skin: ['#c48a5e', '#d9a27a', '#8a5a3a', '#e2b08a'][i % 4], hair: { style: ['messy', 'long', 'curly', 'messy'][i % 4], color: ['#2a1a10', '#3a2412', '#140c08', '#5a3a22'][i % 4] }, key: 'cave' + i, focus: null });
const SINGH = { skin: '#a8724f', male: true, hair: { style: 'short', color: '#e4e0da' }, glasses: true, cloth: { type: 'tunic', color: '#3a4a6a', belt: false }, outfit: 'suit', shirt: '#f4f4f0', tie: '#a03030', pants: '#2a2e3c', boots: '#141418', key: 'singh', focus: 'singh' };
const CIENT = (i) => ({ skin: ['#f0cdb0', '#8a5a3a', '#e2ad85'][i % 3], fem: i === 1, hair: { style: ['short', 'bun', 'short'][i % 3], color: ['#5a4030', '#1b120c', '#c8c4be'][i % 3] }, glasses: i !== 1, cloth: { type: 'tunic', color: '#f8f8f6', belt: false, trim: '#d8dce4' }, pants: '#3a4256', boots: '#2a2a30', key: 'cient' + i, focus: i === 0 ? 'cient' : null });
const CEGO = { skin: '#e2ad85', male: true, hair: { style: 'short', color: '#3a2a1e' }, cloth: { type: 'tunic', color: '#4a6a5a', belt: false, trim: '#2a4a3a' }, pants: '#2b2f3a', boots: '#3a2a1e', key: 'cego', focus: 'cego' };
const HOMEM = (i) => ({ ...PEOPLE(i * 2), male: true, fem: false, hair: { style: ['short', 'messy', 'curly', 'short'][i % 4], color: ['#3a2a1e', '#140c08', '#1b120c', '#6a4a30'][i % 4] }, cloth: { type: 'tunic', color: ['#5a7ac8', '#3aa87a', '#c85a5a', '#8a6ac8'][i % 4], belt: false }, pants: '#2b3040', key: 'hom' + i, focus: null });
const BM = (base, o) => P2(base, o);

// ---- props
// a line-drawn front silhouette (head + hourglass outline); waist 0..1 (0.7 = the classic ratio), glow 0..1
function bmSil(x, y, s, waist = 0.7, o = {}) {
  const c = o.c || '#ffffff', lw = (o.lw || 9) / s;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.glow) { cbGlow(0, -200, 260, o.glowC || '#ffd23f', 0.55 * o.glow); }
  const hw = 120, ww = hw * waist, sw2 = 100;
  ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -470, 48, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-30, -420); ctx.lineTo(-sw2, -380); ctx.bezierCurveTo(-sw2 - 6, -300, -ww - 4, -250, -ww, -200); ctx.bezierCurveTo(-ww, -150, -hw - 6, -110, -hw, -40); ctx.bezierCurveTo(-hw + 6, 40, -70, 90, -60, 160);
  ctx.moveTo(30, -420); ctx.lineTo(sw2, -380); ctx.bezierCurveTo(sw2 + 6, -300, ww + 4, -250, ww, -200); ctx.bezierCurveTo(ww, -150, hw + 6, -110, hw, -40); ctx.bezierCurveTo(hw - 6, 40, 70, 90, 60, 160); ctx.stroke();
  if (o.arrows) { const a = o.arrows; ctx.save(); ctx.globalAlpha = a; for (const sd of [-1, 1]) { cbLine([[sd * (ww + 90), -200], [sd * (ww + 26), -200]], { w: 9, c: '#ffd23f' }); cbShape(cbP.poly([[sd * (ww + 14), -200], [sd * (ww + 44), -222], [sd * (ww + 44), -178]]), '#ffd23f', { flat: true, shade: 0, lw: 0 }); } ctx.restore(); }
  ctx.restore();
}
// a side silhouette (profile line: head, back, the lower-back curve) with a protractor showing the angle (k 0..1)
function bmProfile(x, y, s, k = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = o.c || '#ffffff'; ctx.lineWidth = 9 / s; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(10, -520, 50, 0, TAU); ctx.stroke();
  // front line
  ctx.beginPath(); ctx.moveTo(40, -470); ctx.bezierCurveTo(70, -400, 90, -330, 70, -260); ctx.bezierCurveTo(50, -200, 60, -120, 70, -60); ctx.bezierCurveTo(80, 40, 50, 160, 40, 260); ctx.stroke();
  // back line with the lumbar curve and the rise
  ctx.beginPath(); ctx.moveTo(-20, -470); ctx.bezierCurveTo(-60, -400, -70, -320, -50, -240); ctx.bezierCurveTo(-30, -180, -40, -140, -80, -90); ctx.bezierCurveTo(-130, -30, -110, 60, -60, 110); ctx.bezierCurveTo(-30, 160, -20, 220, -10, 260); ctx.stroke();
  // protractor at the lower back
  const px = -60, py = -170;
  ctx.save(); ctx.globalAlpha = clamp(k * 2); cbShape(() => { ctx.moveTo(px, py); ctx.arc(px, py, 150, Math.PI * 0.5, Math.PI * 1.0); ctx.closePath(); }, 'rgba(255,210,63,0.35)', { flat: true, shade: 0, lw: 5, c: '#ffd23f' }); ctx.restore();
  const a = Math.PI * 0.5 + Math.PI * 0.25 * EZ.o3(k);
  cbLine([[px, py], [px + Math.cos(Math.PI * 0.5) * 170, py + Math.sin(Math.PI * 0.5) * 170]], { w: 7, c: '#ffd23f' });
  cbLine([[px, py], [px + Math.cos(a) * 170, py + Math.sin(a) * 170]], { w: 7, c: '#ffd23f' });
  if (k > 0.5) { ctx.save(); ctx.scale(1 / s, 1 / s); cbText(Math.round(45 * EZ.o3(k)) + '°', (px - 150) * s, (py + 200) * s, 70, { color: '#ffd23f' }); ctx.restore(); }
  ctx.restore();
}
// a year card (calendar page with a big year), pops in
function bmYear(x, y, s, year, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.rotate(-0.03);
  cbShape(cbP.rr(-230, -190, 460, 380, 34), '#ffffff', { bb: [-190, 190], shade: 8, lw: 8 });
  cbShape(cbP.rr(-230, -190, 460, 110, [34, 34, 0, 0]), '#e0403a', { flat: true, shade: 0, lw: 8 });
  for (const sx of [-120, 120]) cbShape(cbP.rr(sx - 14, -224, 28, 70, 14), '#5a5a66', { flat: true, shade: 0, lw: 5 });
  cbText(String(year), 0, 92, 150, { color: CB.line, stroke: 0 }); ctx.restore();
}
// molecules (a little chain of balls) flying along a path from (x0,y0) to (x1,y1), u 0..1
function bmMolecules(x0, y0, x1, y1, u, c = '#ffd23f', n = 5, seed = 1) {
  for (let i = 0; i < n; i++) { const q = clamp(u * 1.3 - i * 0.07), e = EZ.io(q), x = lerp(x0, x1, e) + Math.sin(q * 9 + i + seed) * 40, y = lerp(y0, y1, e) - Math.sin(q * Math.PI) * 160;
    cbShape(cbP.ell(x, y, 22, 22), i % 2 ? c : '#2a2a30', { bb: [y - 22, y + 22], shade: 6, lw: 4 }); if (i) cbLine([[x, y], [lerp(x0, x1, EZ.io(clamp(u * 1.3 - (i - 1) * 0.07))), y]], { w: 4, c: '#2a2a30' }); }
}
// a safe/vault with a padlock (lock 0 = open, 1 = shut)
function bmSafe(x, y, s, lock = 1, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) cbGlow(0, 0, 420, '#ffd23f', 0.4 * glow);
  cbShape(cbP.rr(-220, -220, 440, 440, 30), '#d9a83a', { bb: [-220, 220], shade: 12, lw: 8 }); cbShape(cbP.rr(-180, -180, 360, 360, 20), '#c4922a', { flat: true, shade: 0, lw: 5 });
  cbText('RESERVA', 0, -110, 60, { color: '#ffffff', stroke: 8 });
  const sh = lerp(-60, 0, lock); ctx.lineWidth = 26; ctx.strokeStyle = '#8a8a96'; ctx.beginPath(); ctx.arc(0, 0 + sh, 60, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = CB.line; ctx.lineWidth = 5; ctx.stroke();
  cbShape(cbP.rr(-90, 0, 180, 140, 20), lock > 0.9 ? '#3fae5a' : '#e0403a', { bb: [0, 140], shade: 8, lw: 6 }); cbShape(cbP.ell(0, 60, 16, 16), CB.line, { flat: true, shade: 0, lw: 0 }); cbShape(cbP.rr(-6, 60, 12, 40, 4), CB.line, { flat: true, shade: 0, lw: 0 });
  ctx.restore();
}
// a battery filling 0..1
function bmBattery(x, y, s, k) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-60, -300, 120, 50, 12), '#d8dce4', { flat: true, shade: 0, lw: 7 });
  cbShape(cbP.rr(-150, -260, 300, 520, 40), '#1b1b20', { flat: true, shade: 0, lw: 9 });
  const h = 460 * k, col = k < 0.35 ? '#e0403a' : k < 0.7 ? '#ffd23f' : '#3fd25a';
  if (h > 4) cbShape(cbP.rr(-120, 230 - h, 240, h, 24), col, { bb: [230 - h, 230], shade: 8, lw: 0 });
  cbText(Math.round(k * 100) + '%', 0, -340, 90, { color: '#ffffff', stroke: 10 });
  if (k > 0.98) cbGlow(0, 0, 360, '#3fd25a', 0.35);
  ctx.restore();
}
// a fish (omega-3)
function bmFish(x, y, s, rot = 0, c = '#ff8a4a') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cbShape(cbP.poly([[90, 0], [150, -60], [150, 60]]), cbTone(c, -0.1), { flat: true, shade: 0, lw: 6 });
  cbShape(cbP.ell(0, 0, 110, 56), c, { bb: [-56, 56], shade: 8, lw: 6 }); cbShape(cbP.ell(-60, -12, 12, 12), '#ffffff', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(-62, -12, 5, 5), CB.line, { flat: true, shade: 0, lw: 0 });
  for (const dx of [-10, 20, 50]) cbLine([[dx, -40], [dx - 16, 0], [dx, 40]], { w: 4, c: cbTone(c, -0.3), curve: true });
  ctx.restore(); }
// a cartoon brain
function bmBrain(x, y, s, lt, glow = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) cbGlow(0, 0, 380, '#ff9fd0', 0.4 * glow);
  const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r = 200 + (i % 2 ? 24 : -6); pts.push([Math.cos(a) * r * 1.2, Math.sin(a) * r * 0.85]); }
  cbShape(cbP.smooth(pts), '#ffa8c8', { bb: [-200, 200], shade: 12, lw: 8 });
  for (let i = 0; i < 6; i++) cbLine([[-200 + i * 70, -120 + (i % 2) * 40], [-170 + i * 70, -20], [-210 + i * 70, 80 - (i % 3) * 20]], { w: 6, c: '#e07aa0', curve: true });
  cbLine([[0, -170], [0, 160]], { w: 6, c: '#e07aa0' });
  ctx.restore(); }
// a cartoon mannequin torso on a stand (waist 0..1)
function bmMannequin(x, y, s, waist = 0.7, c = '#f2e6d4') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbLine([[0, 0], [0, -260]], { w: 14, c: '#6a5a4a' }); cbShape(cbP.ell(0, 0, 90, 20), '#6a5a4a', { flat: true, shade: 0, lw: 5 });
  const hw = 110, ww = hw * waist;
  cbShape(cbP.smooth([[-40, -640], [-110, -610], [-ww, -460], [-hw, -330], [-hw * 0.8, -260], [hw * 0.8, -260], [hw, -330], [ww, -460], [110, -610], [40, -640]]), c, { bb: [-640, -260], shade: 12, lw: 7 });
  cbShape(cbP.rr(-22, -690, 44, 60, 12), c, { flat: true, shade: 4, lw: 6 });
  ctx.restore(); }
// dark glasses on a head returned by hum()
function bmShades(g) { if (!g || !g.head) return; const [hx, hy] = g.head, r = g.r; for (const sd of [-1, 1]) cbShape(cbP.rr(hx + sd * r * 0.36 - r * 0.28, hy + r * 0.02, r * 0.56, r * 0.3, r * 0.1), '#141418', { flat: true, shade: 0, lw: 4 }); cbLine([[hx - r * 0.1, hy + r * 0.12], [hx + r * 0.1, hy + r * 0.12]], { w: 5, c: '#141418' }); }
// a pregnant belly in front of a body returned by hum() (s = figure scale)
function bmBelly(x, y, s, c) { cbShape(cbP.ell(x + 6 * s, y - 500 * s, 84 * s, 86 * s), c, { bb: [y - 586 * s, y - 414 * s], shade: 10, lw: 6 }); }
// a big yes/no mark that pops (ok true = ✓ green, false = ✗ red)
function bmMark(x, y, s, k, ok = true) { if (k <= 0) return; fx(() => { ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); cbShape(cbP.ell(0, 0, 80, 80), ok ? '#3fae5a' : '#e0403a', { bb: [-80, 80], shade: 8, lw: 8 });
  if (ok) cbLine([[-38, 2], [-8, 32], [42, -30]], { w: 20, c: '#ffffff' }); else { cbLine([[-32, -32], [32, 32]], { w: 20, c: '#ffffff' }); cbLine([[32, -32], [-32, 32]], { w: 20, c: '#ffffff' }); } ctx.restore(); }); }
// a big cross over a label (k = how much of the strike is drawn)
function bmStrike(x, y, w, k, c = '#e0403a') { if (k <= 0) return; fx(() => { ctx.save(); ctx.translate(x, y); const e = EZ.o3(k); cbLine([[-w / 2, -w * 0.25], [-w / 2 + w * e, -w * 0.25 + w * 0.5 * e]], { w: 26, c }); if (k > 0.5) { const e2 = EZ.o3((k - 0.5) * 2); cbLine([[w / 2, -w * 0.25], [w / 2 - w * e2, -w * 0.25 + w * 0.5 * e2]], { w: 26, c }); } ctx.restore(); }); }
// the time spiral (purple swirl) for "milhões de anos"
function bmSpiral(lt, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(540, 960); ctx.rotate(-lt * 2.4);
  for (let k = 0; k < 6; k++) { ctx.strokeStyle = k % 2 ? '#8a5ae0' : '#c8a8ff'; ctx.lineWidth = 34; ctx.beginPath(); for (let i = 0; i < 120; i++) { const t = i / 120, r = 40 + t * 1300, an = t * 9 + k * TAU / 6; i ? ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r) : ctx.moveTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.stroke(); }
  ctx.restore(); }
// a gazelle-like antelope running (simple)
function bmAntelope(x, y, s, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const ph = lt * 14;
  for (const [lx, o] of [[-70, 0], [-40, 1.5], [70, 3], [100, 4.5]]) { const a = Math.sin(ph + o) * 0.6; cbLine([[lx, -150], [lx + Math.sin(a) * 120, -150 + Math.cos(a) * 140]], { w: 14, c: '#a8763e' }); }
  cbShape(cbP.ell(10, -190, 150, 70), '#c8904e', { bb: [-260, -120], shade: 8, lw: 6 }); cbShape(cbP.ell(-150, -270, 46, 40), '#c8904e', { bb: [-310, -230], shade: 6, lw: 6 });
  cbLine([[-160, -300], [-190, -400]], { w: 8, c: '#3a2a1e' }); cbLine([[-140, -300], [-150, -400]], { w: 8, c: '#3a2a1e' }); cbShape(cbP.ell(-170, -272, 7, 7), CB.line, { flat: true, shade: 0, lw: 0 });
  cbShape(cbP.ell(60, -160, 110, 30), '#f2e0c0', { flat: true, shade: 0, lw: 0 });
  ctx.restore(); }
// a simple runway stage with spotlights
function setRunway(lt) { s5Grad(['#1a1030', '#2a1a4a', '#3a2460']); for (let i = 0; i < 4; i++) cbRays(140 + i * 270, -300, 220, 2200, Math.sin(lt * 1.3 + i) * 0.25, 0.1);
  cbShape(cbP.poly([[340, 1050], [740, 1050], [1100, 1800], [-20, 1800]]), '#e8e0f0', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.poly([[340, 1050], [740, 1050], [760, 1090], [320, 1090]]), '#c8c0d8', { flat: true, shade: 0, lw: 4 });
  for (let i = 0; i < 10; i++) { const x = -40 + i * 125, j = Math.abs(Math.sin(lt * 5 + i)) * 10; cbShape(cbP.ell(x, 1760 - j, 46, 52), '#120c1e', { flat: true, shade: 0, lw: 0 }); cbShape(cbP.rr(x - 70, 1800 - j, 140, 300, 50), '#120c1e', { flat: true, shade: 0, lw: 0 }); if (mod(lt * 1.7 + i * 0.37, 1) < 0.1) cbGlow(x + 30, 1780, 120, '#ffffff', 0.9); }
}
// a prehistoric savanna at day (warm), acacia trees
function setSavanna(lt, o = {}) {
  s5Grad(o.night ? ['#0e1430', '#1e2450', '#3a3060'] : ['#ffb86a', '#ffd89a', '#fff0c8']);
  if (o.night) { s5Stars(80); s5Moon(820, 300, 70); } else s5Sun(820, 420, 110, lt, '#fff2b0');
  for (const [x, s] of [[120, 1.0], [960, 0.8]]) { ctx.save(); ctx.translate(x, 1240); ctx.scale(s, s); cbLine([[0, 0], [10, -300], [-40, -420]], { w: 30, c: o.night ? '#1e1a2a' : '#5a3a22', curve: true }); cbShape(cbP.ell(-40, -450, 230, 70), o.night ? '#1a2a24' : '#5a8a3a', { bb: [-520, -380], shade: 8 }); ctx.restore(); }
  s5Ground(1240, o.night ? '#2a2a3a' : '#d8b066', o.night ? '#1a1a28' : '#b08a48', {});
  for (let i = 0; i < 14; i++) { const x = -80 + i * 90 + (i % 3) * 20; cbLine([[x, 1250], [x - 10, 1200]], { w: 5, c: o.night ? '#3a3a50' : '#8a6a2a' }); cbLine([[x + 10, 1250], [x + 18, 1205]], { w: 5, c: o.night ? '#3a3a50' : '#8a6a2a' }); }
}
// a retro "program" window (old loading)
function bmProgram(x, y, s, k, lt) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-360, -230, 720, 460, 20), '#0f1a12', { flat: true, shade: 0, lw: 8 }); cbShape(cbP.rr(-360, -230, 720, 70, [20, 20, 0, 0]), '#2a3a8a', { flat: true, shade: 0, lw: 8 });
  cbText('ANCESTRAL.EXE', -60, -180, 40, { color: '#ffffff', stroke: 0 });
  const lines = ['> procurando: forma', '> procurando: curva', '> procurando: proporção'];
  lines.forEach((l, i) => { const q = clamp(k * 3 - i); if (q <= 0) return; ctx.save(); ctx.textAlign = 'left'; ctx.font = '700 38px monospace'; ctx.fillStyle = '#5aff7a'; ctx.fillText(l.slice(0, Math.floor(l.length * q)), -320, -80 + i * 60); ctx.restore(); });
  cbShape(cbP.rr(-320, 130, 640, 44, 10), '#1e2a20', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-316, 134, 632 * ((lt * 0.35) % 1), 36, 8), '#5aff7a', { flat: true, shade: 0, lw: 0 });
  cbText('RODANDO HÁ 2.000.000 ANOS', 0, 90, 34, { color: '#9affb0', stroke: 0 });
  ctx.restore(); }
// a TV and a phone (crossed out later)
function bmTV(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-200, -140, 400, 260, 20), '#1b1b20', { flat: true, shade: 0, lw: 8 }); cbShape(cbP.rr(-176, -118, 352, 214, 10), '#5bc0ff', { flat: true, shade: 0, lw: 4 }); cbLine([[-60, 120], [-90, 190]], { w: 10 }); cbLine([[60, 120], [90, 190]], { w: 10 }); cbText('TV', 0, 10, 80, { color: '#ffffff' }); ctx.restore(); }
