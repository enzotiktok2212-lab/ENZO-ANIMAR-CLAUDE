// =====================================================================
//  PROPS for "nascer em março": the hero (Lu, lilac hoodie), purple jacaranda trees and petals, the flower costume,
//  a smiling sun (with sunglasses), pollen, a warm thermometer, blooming flowers, the stepped pyramid with the
//  shadow serpent of the equinox, the day/night clock, the 12 h / 12 h scale, a hammock, a hand fan.
// =====================================================================
const LU_C = '#8e5bd9';
const LU_AGE = { 0: 'small', 6: 'small', 11: 'kid', 15: 'teen', 18: 'teen', 25: 'adult' };
const LU = (age, o = {}) => ({ age: LU_AGE[age] || 'kid', skin: CB.skin.brown, hair: { style: 'puffs', color: CB.hair.black, tie: '#ffd23f' }, rbf: 0, focus: 'lu',
  top: age >= 25 ? { type: 'shirt', color: LU_C } : { type: 'hoodie', color: LU_C }, pants: age >= 25 ? '#3d4a7a' : '#4b5fa8', shoes: '#ffffff', key: 'lu' + age, ...o });
const heroM = (x, y, s, P) => personAt(x, y, s, P);
const JAC = '#9b6fe0', JAC2 = '#c4a5f5', JAC3 = '#7a4fc4';

// a jacaranda: a crooked trunk and a wide lilac crown, drifting petals (world space)
function cbJacaranda(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.poly([[-16, 0], [-10, -160], [-80, -250], [-64, -260], [-2, -196], [50, -290], [66, -282], [14, -160], [16, 0]]), '#6b4430', { bb: [-290, 0], shade: 5 });
  const R = RNG('jac' + (o.key || ''));
  const blobs = []; for (let i = 0; i < 11; i++) blobs.push([R.r(-210, 210), R.r(-440, -240), R.r(70, 120)]);
  const sway = Math.sin(TT * 1.4 + (o.key || '').length) * 6;
  ctx.save(); ctx.translate(sway, 0);
  cbShape(cbP.multi(...blobs.map(([bx, by, br]) => cbP.ell(bx, by, br, br * 0.8))), o.c || JAC, { bb: [-560, -200], shade: 16, outer: true });
  for (let i = 0; i < 55; i++) { ctx.fillStyle = i % 3 ? JAC2 : JAC3; ctx.beginPath(); ctx.arc(R.r(-240, 240), R.r(-530, -230), R.r(5, 10), 0, TAU); ctx.fill(); }
  ctx.restore();
  for (let i = 0; i < 12; i++) { const px = R.r(-280, 280) + Math.sin(TT * 1.3 + i) * 34, py = mod(R.r(-420, 220) + TT * 70, 640) - 320; ctx.fillStyle = i % 2 ? JAC : JAC2; ctx.beginPath(); ctx.ellipse(px, py, 10, 6, TT * 2 + i, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// lilac petals falling over the whole frame (world space)
function cbPetals(lt, n = 40, seed = 'pt', o = {}) {
  const R = RNG(seed), x0 = o.x0 ?? -100, x1 = o.x1 ?? W + 100, y0 = o.y0 ?? -100, y1 = o.y1 ?? H, wind = o.wind ?? 50;
  ctx.save();
  for (let i = 0; i < n; i++) {
    const sp = R.r(70, 170), r = R.r(7, 13) * (o.s || 1), ph = R.r(0, 10);
    const y = y0 + mod(R.r(0, y1 - y0) + lt * sp, y1 - y0), x = x0 + mod(R.r(0, x1 - x0) + lt * wind + Math.sin(lt * 1.8 + ph) * 30, x1 - x0);
    ctx.globalAlpha = o.a ?? 0.95; ctx.fillStyle = [JAC, JAC2, '#d9c2ff'][i % 3]; ctx.strokeStyle = 'rgba(70,40,120,0.35)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.6, lt * 2.5 + ph, 0, TAU); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}
// the street "painted purple": a carpet of petals over a ground band
function cbPurpleCarpet(y0, y1, k = 1, seed = 'cp') {
  if (k <= 0) return; const R = RNG(seed);
  ctx.save(); ctx.globalAlpha = 0.85 * k; ctx.fillStyle = JAC2; ctx.fillRect(-300, y0, W + 600, (y1 - y0)); ctx.restore();
  for (let i = 0; i < 160 * k; i++) { ctx.fillStyle = [JAC, JAC3, '#d9c2ff'][i % 3]; ctx.beginPath(); ctx.ellipse(R.r(-200, W + 200), R.r(y0, y1), R.r(6, 12), R.r(4, 7), R.r(0, 3), 0, TAU); ctx.fill(); }
}
// a sunny street with jacarandas on both sides (for the hospital front and the "painted purple" street)
function setJacStreet(o = {}) {
  setStreet();
  cbPurpleCarpet(FLOOR + 10, H + 200, o.carpet ?? 1, 'jst');
  for (const [x, s, k] of [[40, 1.25, 'a'], [1040, 1.2, 'b']]) cbJacaranda(x, FLOOR + 40, s, { key: k });
}
// the flower costume: a ring of petals round the face (drawn after the person, on its head)
function cbFlowerCostume(head, r, lt, c = '#ffd23f', c2 = '#ff9fb5') {
  const [hx, hy] = head;
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + Math.sin(lt * 3) * 0.05; if (Math.sin(a) > 0.55) continue;   // none under the chin: the face stays clear
    const px = hx + Math.cos(a) * r * 1.36, py = hy + Math.sin(a) * r * 1.26;
    ctx.save(); ctx.translate(px, py); ctx.rotate(a + Math.PI / 2); cbShape(cbP.ell(0, 0, r * 0.3, r * 0.46), i % 2 ? c : c2, { bb: [-r * 0.46, r * 0.46], shade: 6, lw: 4 }); ctx.restore(); }
}
// a smiling sun; o.shades: sunglasses; o.rays: spinning rays
function cbSun(x, y, r, lt, o = {}) {
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.rotate(lt * 0.5); for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); cbShape(cbP.poly([[-r * 0.16, -r * 1.12], [0, -r * (1.55 + 0.08 * Math.sin(lt * 6 + i))], [r * 0.16, -r * 1.12]]), '#ffb627', { flat: true, shade: 0, lw: 4 }); } ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(0, 0, r * 2.2, '#ffe58a', 0.45); ctx.restore();
  cbShape(cbP.ell(0, 0, r, r), '#ffd23f', { bb: [-r, r], shade: 10 });
  if (o.shades) { for (const sx of [-1, 1]) cbShape(cbP.rr(sx * r * 0.42 - r * 0.3, -r * 0.3, r * 0.6, r * 0.38, r * 0.14), '#2b2233', { flat: true, shade: 0, lw: 4 }); cbLine([[-r * 0.14, -r * 0.18], [r * 0.14, -r * 0.18]], { w: 5 }); }
  else for (const sx of [-1, 1]) { cbShape(cbP.ell(sx * r * 0.34, -r * 0.16, r * 0.09, r * 0.13), CB.line, { flat: true, shade: 0, line: false }); }
  ctx.save(); ctx.lineWidth = r * 0.08; ctx.lineCap = 'round'; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, r * 0.12, r * 0.42, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); ctx.restore();
  for (const sx of [-1, 1]) { ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#ff7a59'; ctx.beginPath(); ctx.ellipse(sx * r * 0.62, r * 0.2, r * 0.15, r * 0.09, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// pollen in the air: yellow dots drifting
function cbPollen(lt, n = 60, seed = 'pl', a = 0.9) {
  const R = RNG(seed); ctx.save();
  for (let i = 0; i < n; i++) { const x = mod(R.r(0, W + 200) + lt * R.r(20, 70) + Math.sin(lt * 2 + i) * 30, W + 200) - 100, y = mod(R.r(0, H) - lt * R.r(30, 80), H);
    ctx.globalAlpha = a * (0.5 + 0.5 * Math.sin(lt * 3 + i)); ctx.fillStyle = i % 4 ? '#ffd23f' : '#fff3a8'; ctx.beginPath(); ctx.arc(x, y, R.r(3, 8), 0, TAU); ctx.fill(); }
  ctx.restore();
}
// a warm thermometer (red), k = level 0..1
function cbWarmThermo(x, y, s, k, txt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-46, -340, 92, 380, 46), '#ffffff', { bb: [-340, 40], shade: 8 });
  cbShape(cbP.ell(0, 40, 70, 70), '#ffffff', { bb: [-30, 110], shade: 8 });
  const top = 10 - 300 * k; cbShape(cbP.rr(-20, top, 40, 40 - top, 20), '#ff5a4f', { flat: true, shade: 0, line: false }); cbShape(cbP.ell(0, 40, 48, 48), '#ff5a4f', { flat: true, shade: 0, lw: 4 });
  for (let i = 0; i < 7; i++) cbLine([[24, -290 + i * 42], [40, -290 + i * 42]], { w: 4 });
  if (txt) cbText(txt, 0, -380, 54, { color: '#fff', stroke: 10 });
  ctx.restore();
}
// a flower on a stem that grows/blooms with k (0..1)
function cbFlower(x, y, s, c, k = 1, seed = 0) {
  if (k <= 0) return; const g = EZ.back(clamp(k));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(TT * 2 + seed) * 0.06);
  cbLine([[0, 0], [6, -60 * g], [0, -120 * g]], { w: 8, c: '#3f9a4a', curve: true });
  cbShape(cbP.ell(18, -50 * g, 22 * g, 10 * g), '#58b96c', { flat: true, shade: 0, lw: 3 });
  ctx.translate(0, -130 * g); ctx.scale(g, g);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + seed; cbShape(cbP.ell(Math.cos(a) * 30, Math.sin(a) * 30, 24, 24), c, { flat: true, shade: 0, lw: 3.5 }); }
  cbShape(cbP.ell(0, 0, 20, 20), '#ffd23f', { flat: true, shade: 0, lw: 3.5 });
  ctx.restore();
}
function cbFlowerBed(y, k, seed = 'fb', n = 9, s = 0.8) {
  const R = RNG(seed), cols = ['#ff9fb5', '#ffd23f', '#ffffff', JAC, '#ff7a59', '#5bc0ff'];
  for (let i = 0; i < n; i++) cbFlower(-20 + i * (1120 / (n - 1)) + R.r(-30, 30), y + R.r(-20, 30), s * R.r(0.8, 1.15), cols[i % cols.length], clamp(k * 1.4 - i * 0.05), i);
}
// the stepped pyramid (El Castillo, simplified): nine terraces, a central staircase, a temple on top.
// serpent: 0..1 — the triangles of light on the stair balustrade appear from the top down, joining the snake head at the foot
function cbPyramid(x, y, s, serpent = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const N = 9, wb = 900, wt = 300, hh = 620;
  for (let i = 0; i < N; i++) { const u0 = i / N, u1 = (i + 1) / N, w0 = lerp(wb, wt, u0), w1 = lerp(wb, wt, u1), y0 = -hh * u0, y1 = -hh * u1;
    cbShape(cbP.poly([[-w0 / 2, y0], [-w1 / 2 + 10, y1 + 8], [w1 / 2 - 10, y1 + 8], [w0 / 2, y0]]), i % 2 ? '#d9c39a' : '#cdb487', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(-w1 / 2 + 6, y1, w1 - 12, 16, 3), '#e9d8b4', { flat: true, shade: 0, lw: 3 }); }
  // the shadow side (right half darker)
  ctx.save(); ctx.globalAlpha = o.shadow ?? 0.22; ctx.fillStyle = '#5b3f2a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(wb / 2, 0); ctx.lineTo(wt / 2, -hh); ctx.lineTo(0, -hh); ctx.fill(); ctx.restore();
  // the staircase
  cbShape(cbP.poly([[-110, 0], [-60, -hh], [60, -hh], [110, 0]]), '#efe2c4', { flat: true, shade: 0, lw: 4 });
  for (let i = 1; i < 26; i++) { const u = i / 26, w = lerp(110, 60, u); cbLine([[-w, -hh * u], [w, -hh * u]], { w: 2.5, c: 'rgba(90,60,40,0.45)' }); }
  // the balustrade (left edge of the stairs) in shadow, with the light triangles of the serpent
  cbShape(cbP.poly([[-140, 0], [-84, -hh], [-60, -hh], [-110, 0]]), '#8a6a4a', { flat: true, shade: 0, lw: 3 });
  // the body of light: seven bright triangles lit from the top down, glowing
  for (let i = 6; i >= 0; i--) { const vis = clamp(serpent * 8 - (6 - i)); if (vis <= 0) continue; const u = 0.08 + i * 0.13, xx = lerp(-128, -76, u), yy = -hh * u;
    ctx.save(); ctx.globalAlpha = vis; ctx.globalCompositeOperation = 'screen'; cbGlow(xx - 40, yy, 90, '#ffe58a', 0.6); ctx.restore();
    ctx.save(); ctx.globalAlpha = vis; cbShape(cbP.poly([[xx - 8, yy + 46], [xx - 82, yy], [xx - 8, yy - 46]]), '#fff1b8', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
  // the serpent head at the foot of the stairs
  ctx.save(); ctx.translate(-150, -10); ctx.scale(1.6, 1.6);
  cbShape(cbP.smooth([[-50, 10], [-62, -34], [-20, -66], [34, -50], [44, 10]]), serpent > 0.95 ? '#e9d08a' : '#b89a72', { bb: [-66, 10], shade: 6 });
  cbShape(cbP.ell(-26, -34, 8, 7), CB.line, { flat: true, shade: 0, line: false });
  if (serpent > 0.9) { ctx.globalAlpha = clamp((serpent - 0.9) * 10); cbShape(cbP.poly([[-56, -10], [-96, -2], [-82, -14], [-100, -22], [-56, -20]]), '#e0403a', { flat: true, shade: 0, lw: 3 }); }
  ctx.restore();
  // the temple on top
  cbShape(cbP.rr(-120, -hh - 150, 240, 150, 8), '#d9c39a', { bb: [-hh - 150, -hh], shade: 8 });
  cbShape(cbP.rr(-40, -hh - 110, 80, 110, 6), '#5b3f2a', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(-135, -hh - 172, 270, 30, 6), '#e9d8b4', { flat: true, shade: 0, lw: 4 });
  ctx.restore();
}
// a clock face half day (sun) half night (moon); hand turns
function cbDayNightClock(x, y, s, lt, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.clip();
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(-260, -260, 260, 520); ctx.fillStyle = '#2b3a7a'; ctx.fillRect(0, -260, 260, 520);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(lt * 5 + i); ctx.beginPath(); ctx.arc(40 + (i * 53) % 190, -200 + (i * 97) % 400, 5, 0, TAU); ctx.fill(); }
  ctx.restore();
  ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; cbLine([[Math.cos(a) * 215, Math.sin(a) * 215], [Math.cos(a) * 240, Math.sin(a) * 240]], { w: 7, c: i < 6 && i > 0 ? '#fff' : CB.line }); }
  cbText('12h', -125, 20, 60, { color: CB.line }); cbText('12h', 125, 20, 60, { color: '#fff' });
  const a = -Math.PI / 2 + lt * 1.6; cbLine([[0, 0], [Math.cos(a) * 190, Math.sin(a) * 190]], { w: 14, c: '#e0403a' }); cbShape(cbP.ell(0, 0, 20, 20), CB.line, { flat: true, shade: 0, line: false });
  ctx.restore();
}
// a balance with "12h ☀" and "12h ☾" pans, tilt 0 = level
function cbBalance(x, y, s, tilt, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-20, -300, 40, 420, 12), '#c99560', { bb: [-300, 120], shade: 6 });
  cbShape(cbP.rr(-150, 100, 300, 40, 14), '#8a6143', { bb: [100, 140], shade: 6 });
  ctx.save(); ctx.translate(0, -300); ctx.rotate(tilt);
  cbShape(cbP.rr(-360, -14, 720, 28, 14), '#8a6143', { flat: true, shade: 0, lw: 5 });
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 330, 0); ctx.rotate(-tilt);
    cbLine([[0, 0], [-90, 180]], { w: 4 }); cbLine([[0, 0], [90, 180]], { w: 4 });
    cbShape(cbP.smooth([[-130, 180], [0, 240], [130, 180]]), '#e9d8b4', { bb: [180, 240], shade: 6 });
    if (sx < 0) cbSun(0, 110, 55, lt); else { cbShape(cbP.ell(0, 110, 55, 55), '#fff3c4', { bb: [55, 165], shade: 8 }); cbShape(cbP.ell(26, 96, 50, 50), '#2b3a7a', { flat: true, shade: 0, line: false }); }
    cbText('12h', 0, 300, 64, { color: '#fff', stroke: 12 });
    ctx.restore(); }
  ctx.restore();
  ctx.restore();
}
// a hammock between two posts, with a person drawn by fn(x, y) lying in it
function cbHammock(x, y, s, lt, fn) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sx of [-1, 1]) cbShape(cbP.rr(sx * 380 - 16, -380, 32, 400, 10), '#8a6143', { bb: [-380, 20], shade: 6 });
  const sw = Math.sin(lt * 2.2) * 18;
  ctx.save(); ctx.translate(sw, 0);
  if (fn) fn(0, -120);
  cbShape(cbP.smooth([[-370, -330], [-200, -90], [0, -40], [200, -90], [370, -330], [200, -140], [0, -100], [-200, -140]]), '#ff7a59', { bb: [-330, -40], shade: 8 });
  for (let i = 0; i < 6; i++) cbLine([[-280 + i * 112, -150 + Math.abs(i - 2.5) * 22], [-260 + i * 112, -60 + Math.abs(i - 2.5) * 10]], { w: 4, c: '#ffd23f' });
  ctx.restore();
  ctx.restore();
}
// a folding hand fan, opening with k
function cbHandFan(x, y, s, k, c = '#ff9fb5', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot);
  const a0 = -Math.PI / 2 - 1.1 * k, a1 = -Math.PI / 2 + 1.1 * k;
  ctx.fillStyle = c; ctx.strokeStyle = CB.line; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 120, a0, a1); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let i = 0; i <= 6; i++) { const a = lerp(a0, a1, i / 6); cbLine([[0, 0], [Math.cos(a) * 118, Math.sin(a) * 118]], { w: 3 }); }
  ctx.restore();
}
// a "NO ___" stamp: a red circle with a slash over an icon fn(x, y)
function cbNoSign(x, y, r, k, fn) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  cbShape(cbP.ell(0, 0, r, r), '#ffffff', { flat: true, shade: 0, lw: 5 }); fn && fn(0, 0);
  ctx.lineWidth = r * 0.16; ctx.strokeStyle = CB.red; ctx.beginPath(); ctx.arc(0, 0, r * 0.92, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.65, -r * 0.65); ctx.lineTo(r * 0.65, r * 0.65); ctx.stroke();
  ctx.restore();
}
// a little beach umbrella icon / suitcase icon for "sem férias"
function iconSuitcase(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.rr(-70, -40, 140, 100, 14), '#ff9f43', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.rr(-26, -70, 52, 34, 10), 'rgba(0,0,0,0)', { flat: true, shade: 0, lw: 6 }); cbLine([[-30, -40], [-30, 60]], { w: 5 }); cbLine([[30, -40], [30, 60]], { w: 5 }); ctx.restore(); }
function iconBalloon(x, y, s = 1) { ctx.save(); ctx.translate(x, y - 20); ctx.scale(s * 0.9, s * 0.9); cbBalloon(0, 0, CB.pink, 1); ctx.restore(); }
// a spring parade arch of flowers
function cbFlowerArch(x, y, s, lt) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.lineWidth = 34; ctx.strokeStyle = '#58b96c'; ctx.beginPath(); ctx.arc(0, 0, 420, Math.PI, TAU); ctx.stroke(); ctx.restore();
  const cols = ['#ff9fb5', '#ffd23f', '#ffffff', JAC, '#ff7a59'];
  for (let i = 0; i <= 16; i++) { const a = Math.PI + i / 16 * Math.PI; cbShape(cbP.ell(Math.cos(a) * 420, Math.sin(a) * 420 + Math.sin(lt * 4 + i) * 3, 30, 30), cols[i % 5], { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(Math.cos(a) * 420, Math.sin(a) * 420, 11, 11), '#ffd23f', { flat: true, shade: 0, lw: 2.5 }); }
  ctx.restore();
}
// a bee buzzing on a loop
function cbBee(x, y, s, lt, seed = 0) {
  const px = x + Math.sin(lt * 2.2 + seed) * 70, py = y + Math.sin(lt * 4.4 + seed) * 30;
  ctx.save(); ctx.translate(px, py); ctx.scale(s * (Math.cos(lt * 2.2 + seed) > 0 ? 1 : -1), s);
  for (const sx of [-1, 1]) { ctx.save(); ctx.globalAlpha = 0.75; cbShape(cbP.ell(sx * 6 - 4, -26 + Math.sin(lt * 50) * 4, 16, 22), '#e8f6ff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  cbShape(cbP.ell(0, 0, 34, 24), '#ffd23f', { flat: true, shade: 0, lw: 4 });
  for (const bx of [-8, 10]) cbShape(cbP.rr(bx - 5, -22, 10, 44, 4), CB.line, { flat: true, shade: 0, line: false });
  cbShape(cbP.ell(26, -4, 4, 4), CB.line, { flat: true, shade: 0, line: false });
  ctx.restore();
}

// the envelope of the baby-cry sample (30 fps, from 1.80 s of baby-crying.flac, 2.45 s), placed at t = 0.03: drives the mouth
const CRY_ENV_M = [0.03,0.09,0.24,0.41,0.52,0.67,0.67,0.81,0.76,0.8,0.64,0.64,0.62,0.68,0.77,0.9,0.79,0.82,1,0.86,0.84,0.68,0.64,0.61,0.54,0.51,0.53,0.54,0.51,0.51,0.38,0.34,0.25,0.24,0.26,0.23,0.2,0.14,0.14,0.16,0.17,0.24,0.36,0.35,0.09,0.05,0.26,0.73,0.78,0.39,0.12,0.04,0.03,0.03,0.03,0.03,0.03,0.17,0.07,0.08,0.4,0.4,0.15,0.05,0.03,0.03,0.03,0.03,0.03,0.03,0.03,0.03,0.03];
const cryKM = (t) => { const i = Math.floor((t - 0.03) * 30); return i < 0 || i >= CRY_ENV_M.length ? 0 : CRY_ENV_M[i]; };
