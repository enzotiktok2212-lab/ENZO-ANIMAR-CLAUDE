// =====================================================================
//  SETS, CAST and PROPS for "nascer em agosto" (made from "cara de brava"; src/sets-base.js — the September piece's sets — is loaded first:
//  rooms, outside, cards, confetti, calendar, KIDS, MAE() … are reused from there).
// =====================================================================
// ---- the hero's hair: two puffs (as in the 2010 piece), and her resting "angry" face
const _cbHairBack = cbHairBack, _cbHairFront = cbHairFront, _cbHead = cbHead;
cbHairBack = function (x, y, r, h) {
  if (h.veil) { ctx.save(); ctx.globalAlpha = 0.9; cbShape(cbP.smooth([[x - r * 0.9, y - r * 0.85], [x - r * 1.55, y + r * 0.6], [x - r * 1.35 + Math.sin(TT * 3) * 8, y + r * 2.3], [x + r * 1.35 + Math.sin(TT * 3 + 1) * 8, y + r * 2.3], [x + r * 1.55, y + r * 0.6], [x + r * 0.9, y - r * 0.85]]), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  if (h.style !== 'puffs') return _cbHairBack(x, y, r, h);
  const bob = Math.sin(TT * 7) * r * 0.03;
  cbShape(cbP.multi(cbP.ell(x - r * 0.98, y - r * 0.78 + bob, r * 0.46, r * 0.44), cbP.ell(x + r * 0.98, y - r * 0.78 - bob, r * 0.46, r * 0.44)), h.color, { bb: [y - r * 1.3, y - r * 0.3], shade: 9, outer: true });
  for (const sx of [-1, 1]) cbShape(cbP.rr(x + sx * r * 0.62 - r * 0.12, y - r * 0.68, r * 0.24, r * 0.16, 6), h.tie || CB.yellow, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(x, y - r * 0.12, r * 1.06, r * 1.0), h.color, { bb: [y - r, y + r], shade: 8 });
};
cbHairFront = function (x, y, r, h) {
  if (h.style !== 'puffs') return _cbHairFront(x, y, r, h);
  cbShape(cbP.smooth([[x - r * 1.0, y - r * 0.02], [x - r * 0.96, y - r * 0.66], [x - r * 0.4, y - r * 1.04], [x + r * 0.4, y - r * 1.04], [x + r * 0.96, y - r * 0.66], [x + r * 1.0, y - r * 0.02], [x + r * 0.8, y - r * 0.44], [x + r * 0.35, y - r * 0.5], [x, y - r * 0.62], [x - r * 0.35, y - r * 0.5], [x - r * 0.8, y - r * 0.44]]), h.color, { bb: [y - r * 1.1, y], shade: 8 });
};
// P.rbf: the "resting brava face" — heavy lids and thick brows slanting down to the nose, drawn over any expression.
// P.rbf can be a number 0..1 (how strong); the eyes still blink and the mouth still smiles: that is the joke.
cbHead = function (x, y, r, P) {
  _cbHead(x, y, r, P);
  if (globalThis.FOCUS && P.focus) { const m = ctx.getTransform(); FOCUS.push({ key: P.focus, x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, r: r * Math.hypot(m.a, m.b) }); }
  const k = P.rbf === true ? 1 : P.rbf || 0; if (k <= 0) return;
  const skin = P.skin || CB.skin.tan, ey = y + r * 0.08, ex = r * 0.36, rx = r * 0.15, ry = r * 0.19, look = (P.look || 0) * r * 0.08;
  const eyes = P.eyes || 'open';
  for (const sx of [-1, 1]) {
    const cx = x + sx * ex + look, inner = -sx;   // the inner corner points to the nose
    if (eyes !== 'closed' && eyes !== 'happy') {   // a heavy upper lid, lower at the inner corner
      const yi = ey - ry * (1.25 - 0.95 * k), yo = ey - ry * (1.25 - 0.45 * k);
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, ey, rx * 1.12, ry * 1.12, 0, 0, TAU); ctx.clip();
      ctx.fillStyle = cbTone(skin, -0.04); ctx.beginPath(); ctx.moveTo(cx - rx * 1.3, ey - ry * 1.4); ctx.lineTo(cx + rx * 1.3, ey - ry * 1.4);
      if (inner > 0) { ctx.lineTo(cx + rx * 1.3, yi); ctx.lineTo(cx - rx * 1.3, yo); } else { ctx.lineTo(cx + rx * 1.3, yo); ctx.lineTo(cx - rx * 1.3, yi); }
      ctx.closePath(); ctx.fill(); ctx.restore();
      cbLine(inner > 0 ? [[cx - rx * 1.1, yo], [cx + rx * 1.15, yi]] : [[cx - rx * 1.15, yi], [cx + rx * 1.1, yo]], { w: 5.5 });
    }
    // thick brow: high at the outside, low at the nose
    const bo = [cx - inner * r * 0.2, ey - ry * (1.95 - 0.15 * k)], bi = [cx + inner * r * 0.17, ey - ry * (1.95 - 0.95 * k)];
    cbShape(() => { ctx.moveTo(bo[0], bo[1] - 7); ctx.quadraticCurveTo((bo[0] + bi[0]) / 2, (bo[1] + bi[1]) / 2 - 12, bi[0], bi[1] - 5); ctx.lineTo(bi[0], bi[1] + 7); ctx.quadraticCurveTo((bo[0] + bi[0]) / 2, (bo[1] + bi[1]) / 2 + 2, bo[0], bo[1] + 5); ctx.closePath(); }, cbTone(P.hair ? P.hair.color : CB.hair.brown, -0.2), { flat: true, shade: 0, lw: 3 });
  }
};

// ---- cast
const HERO_C = '#ff9f43', HERO_SKIN = CB.skin.brown, HERO_HAIR = CB.hair.black;
const BIA_AGE = { 0: 'small', 5: 'small', 7: 'small', 10: 'kid', 13: 'kid', 17: 'teen', 18: 'teen', 26: 'adult', 30: 'adult' };
// the hero (Gabi, born in August): two puffs with orange ties, an orange hoodie; no brava face (rbf 0)
const BIA = (age, o = {}) => ({ age: BIA_AGE[age] || 'kid', skin: HERO_SKIN, hair: { style: 'puffs', color: HERO_HAIR, tie: '#ff7a59' }, rbf: 0, focus: 'bia',
  top: age >= 26 ? { type: 'shirt', color: '#ff9f43' } : { type: 'hoodie', color: HERO_C }, pants: age >= 26 ? '#3d4a7a' : '#4b5fa8', shoes: '#ffffff', key: 'gabi' + age, ...o });
const MOM = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'bun', color: '#3a2418' }, top: { type: 'dress', color: '#3fbfa6' }, key: 'mom', ...o });
const VOVO_B = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'grey-bun', color: CB.hair.grey }, glasses: true, top: { type: 'dress', color: '#b05fa8' }, key: 'vo', focus: 'vo', ...o });
const BISA = (o = {}) => VOVO_B({ hair: { style: 'grey-bun', color: '#f2efea' }, top: { type: 'dress', color: '#8f6fb8' }, key: 'bisa', ...o });
const PAI_G = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, top: { type: 'shirt', color: '#5f7dd8' }, pants: '#2f3e55', key: 'paig', focus: 'pai', ...o });
const VOVO_P = (o = {}) => ({ age: 'adult', skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.grey }, beard: CB.hair.grey, glasses: true, top: { type: 'shirt', color: '#3fbfa6' }, pants: '#4a3428', key: 'vop', ...o });
const TIO = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, top: { type: 'shirt', color: '#ff5f8f' }, pants: '#2f3e55', key: 'tio', ...o });
const NAMORADO = (o = {}) => ({ age: 'teen', skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.auburn }, top: { type: 'hoodie', color: '#3fbf6a' }, pants: '#3b5f9e', key: 'nam', ...o });
const NOIVO = (o = {}) => ({ age: 'adult', skin: CB.skin.tan, hair: { style: 'short', color: CB.hair.brown }, beard: CB.hair.brown, top: { type: 'shirt', color: '#2f3e55' }, pants: '#2f3e55', shoes: '#241817', key: 'noivo', ...o });
const PROF = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.auburn }, glasses: true, top: { type: 'dress', color: '#9be37a' }, key: 'prof', ...o });
const FOTO = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, top: { type: 'shirt', color: '#5f7dd8' }, pants: '#2f3e55', key: 'foto', ...o });
const AMIGA = (o = {}) => ({ age: 'teen', skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn }, top: { type: 'hoodie', color: '#ff9f43' }, pants: '#3b5f9e', key: 'amiga', ...o });
const CLIENTE = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'bun', color: CB.hair.blond }, glasses: true, top: { type: 'dress', color: '#ff7a59' }, key: 'cli', ...o });
const GERENTE = (o = {}) => ({ age: 'adult', skin: CB.skin.brown, hair: { style: 'short', color: CB.hair.black }, beard: CB.hair.black, top: { type: 'shirt', color: '#ff5f8f' }, pants: '#2f3e55', key: 'ger', ...o });
const PADRE = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'short', color: CB.hair.grey }, glasses: true, top: { type: 'gown', color: '#2e2a3a' }, key: 'padre', ...o });
const NOIVA = (o = {}) => ({ age: 'adult', skin: CB.skin.light, hair: { style: 'long', color: CB.hair.auburn, veil: true }, top: { type: 'dress', color: '#ffffff' }, key: 'noiva', ...o });
const MENINO = (o = {}) => ({ age: 'small', skin: CB.skin.light, hair: { style: 'messy', color: CB.hair.blond }, top: { type: 'shirt', color: '#5bc0ff' }, pants: '#3b5f9e', key: 'menino', ...o });
const GUESTS = [
  { skin: CB.skin.light, hair: { style: 'long', color: CB.hair.blond }, top: { type: 'dress', color: '#ff9fb5' } },
  { skin: CB.skin.dark, hair: { style: 'short', color: CB.hair.black }, top: { type: 'shirt', color: '#5f7dd8' }, beard: CB.hair.black },
  { skin: CB.skin.brown, hair: { style: 'curly', color: CB.hair.black }, top: { type: 'dress', color: '#ffd23f' } },
  { skin: CB.skin.tan, hair: { style: 'messy', color: CB.hair.brown }, top: { type: 'shirt', color: '#3fbfa6' } },
  { skin: CB.skin.light, hair: { style: 'grey-bun', color: CB.hair.grey }, glasses: true, top: { type: 'dress', color: '#b89cff' } },
  { skin: CB.skin.dark, hair: { style: 'bun', color: CB.hair.black }, top: { type: 'dress', color: '#ff7a59' } },
];
const GUEST = (i, o = {}) => ({ age: 'adult', pants: '#2f3e55', ...GUESTS[i % GUESTS.length], key: 'g' + i, ...o });
const PSCALE = 1.22;
function personAt(x, y, s, P) { const r = cbPerson(x, y, s * PSCALE, P); r.r = CB_BODY[P.age || 'adult'].head * s * PSCALE; return r; }

// ---- motion helpers
const wig = (lt, f = 6, a = 0.05) => Math.sin(lt * f) * a;
const bounceY = (lt, t0 = 0, a = 60) => (lt < t0 ? 0 : -a * Math.exp(-(lt - t0) * 5) * Math.abs(Math.cos((lt - t0) * 12)));
const inK = (lt, t0, d = 0.3) => EZ.back(clamp((lt - t0) / d));
const fadeK = (lt, t0, d = 0.3) => EZ.o3(clamp((lt - t0) / d));
const walkY = (lt, f = 3, a = 18) => -Math.abs(Math.sin(lt * f * Math.PI)) * a;

// ---- props
function cbPuppy(x, y, s = 1, lt = 0, o = {}) {   // a brown puppy, feet at (x, y), tail wagging
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); ctx.rotate(o.rot || 0);
  const wag = Math.sin(lt * 26) * 0.6, col = '#d89a5b', dk = '#9a6236';
  ctx.save(); ctx.translate(-92, -96); ctx.rotate(-0.6 + wag); cbShape(cbP.ell(0, -30, 13, 36), col, { bb: [-66, 6], shade: 4 }); ctx.restore();
  for (const lx of [-60, -24, 30, 64]) cbShape(cbP.rr(lx - 15, -60 + (o.jump ? Math.sin(lt * 20 + lx) * 6 : 0), 30, 62, 14), col, { bb: [-60, 2], shade: 4 });
  cbShape(cbP.ell(0, -92, 104, 62), col, { bb: [-154, -30], shade: 10 });
  cbShape(cbP.ell(16, -82, 46, 30), '#f6dcb4', { flat: true, shade: 0, line: false });
  ctx.save(); ctx.translate(78, -170 + Math.sin(lt * 6) * 4); ctx.rotate(o.tilt ?? Math.sin(lt * 3) * 0.12);
  for (const sx of [-1, 1]) cbShape(cbP.ell(sx * 52, 8 + Math.sin(lt * 13 + sx) * 4, 24, 44, sx * 0.35), dk, { bb: [-36, 52], shade: 5 });
  cbShape(cbP.ell(0, 0, 64, 58), col, { bb: [-58, 58], shade: 10 });
  cbShape(cbP.ell(8, 26, 36, 24), '#f6dcb4', { bb: [2, 50], shade: 3 });
  for (const sx of [-1, 1]) { cbShape(cbP.ell(sx * 22, -8, 9, 11), '#2e1f1c', { flat: true, shade: 0, line: false }); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sx * 22 - 3, -12, 3.5, 0, TAU); ctx.fill(); }
  cbShape(cbP.ell(8, 14, 12, 8), '#2e1f1c', { flat: true, shade: 0, line: false });
  if (o.tongue !== false) cbShape(cbP.rr(2, 30, 16, 24 + Math.sin(lt * 18) * 4, 8), '#ff7d9a', { flat: true, shade: 0, lw: 3 });
  ctx.restore();
  cbShape(cbP.rr(40, -150, 80, 16, 8), CB.red, { flat: true, shade: 0, lw: 3 });
  ctx.restore();
}
function cbGiftBox(x, y, s, open = 0, c = '#ff5f8f') {   // a present; open 0..1 lifts the lid
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-130, -200, 260, 200, 14), c, { bb: [-200, 0], shade: 10 });
  cbShape(cbP.rr(-20, -200, 40, 200, 4), CB.yellow, { flat: true, shade: 0, lw: 4 });
  ctx.save(); ctx.translate(-150 * open, -220 - 260 * open); ctx.rotate(-1.2 * open);
  cbShape(cbP.rr(-145, -40, 290, 60, 14), cbTone(c, 0.12), { bb: [-40, 20], shade: 6 }); cbShape(cbP.rr(-22, -40, 44, 60, 4), CB.yellow, { flat: true, shade: 0, lw: 4 }); cbBow(0, -48, 0.9, CB.yellow);
  ctx.restore(); ctx.restore();
}
function cbCamera(x, y, s = 1, o = {}) {   // a photographer's camera, lens to the viewer; o.flash 0..1
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  if (o.tripod) { for (const a of [-0.35, 0, 0.35]) cbLine([[0, 60], [Math.sin(a) * 300, 420]], { w: 12, c: '#3a3f48' }); }
  cbShape(cbP.rr(-150, -90, 300, 180, 28), '#3a3f48', { bb: [-90, 90], shade: 8 });
  cbShape(cbP.rr(-70, -128, 110, 50, 12), '#4a505a', { bb: [-128, -78], shade: 4 });
  cbShape(cbP.rr(70, -122, 60, 36, 8), '#f4f1e6', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, 0, 74, 74), '#2a2e35', { flat: true, shade: 0, lw: 5 }); cbShape(cbP.ell(0, 0, 50, 50), '#5bc0ff', { bb: [-50, 50], shade: 10 });
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-16, -16, 14, 10, -0.6, 0, TAU); ctx.fill();
  if (o.flash) { cbGlow(100, -104, 380 * o.flash, '#fffbe0', o.flash); }
  ctx.restore();
}
function cbIceCream(x, y, s = 1, c = '#ff9fb5', o = {}) {   // a cone; (x, y) = cone tip
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.poly([[-44, -120], [44, -120], [0, 0]]), '#e9b066', { bb: [-120, 0], shade: 6 });
  cbLine([[-28, -100], [10, -30]], { w: 3, c: '#b97c3a' }); cbLine([[28, -100], [-10, -30]], { w: 3, c: '#b97c3a' });
  if (!o.noScoop) { cbShape(cbP.ell(0, -150, 56, 48), c, { bb: [-198, -102], shade: 8 }); cbShape(cbP.ell(0, -205, 40, 34), o.c2 || '#9fe3cf', { bb: [-239, -171], shade: 6 }); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(-16, -220, 10, 6, -0.5, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function cbScoop(x, y, s, c) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.ell(0, 0, 56, 46), c, { bb: [-46, 46], shade: 8 }); ctx.restore(); }
function cbTumbleweed(x, y, r, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  cbShape(cbP.ell(0, 0, r, r), '#c9a26b', { flat: true, shade: 0, lw: 4 });
  ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(Math.cos(i) * r * 0.3, Math.sin(i * 2) * r * 0.3, r * 0.55, i, i + 2.2); ctx.stroke(); }
  ctx.restore();
}
function cbArch(x, y, s = 1) {   // a wedding arch with flowers
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineCap = 'round'; ctx.lineWidth = 50; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.moveTo(-330, 0); ctx.lineTo(-330, -560); ctx.arc(0, -560, 330, Math.PI, 0); ctx.lineTo(330, 0); ctx.stroke();
  ctx.lineWidth = 40; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  for (let i = 0; i <= 18; i++) { const a = Math.PI + i / 18 * Math.PI; const fx = Math.cos(a) * 330, fy = -560 + Math.sin(a) * 330; cbShape(cbP.ell(fx, fy, 30, 28), [CB.pink, '#ffffff', CB.yellow][i % 3], { flat: true, shade: 0, lw: 3.5 }); }
  for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) cbShape(cbP.ell(sx * 330, -80 - i * 90, 26, 24), [CB.pink, '#ffffff', CB.yellow][(i + (sx > 0)) % 3], { flat: true, shade: 0, lw: 3.5 });
  ctx.restore();
}
function cbVeil(head, r, lt) {   // a bride's veil and flower crown over a head from personAt
  const [hx, hy] = head;
  ctx.save(); ctx.globalAlpha = 0.85; cbShape(cbP.smooth([[hx - r * 0.9, hy - r * 0.8], [hx - r * 1.5, hy + r * 0.6], [hx - r * 1.3 + Math.sin(lt * 3) * 8, hy + r * 2.2], [hx + r * 1.3 + Math.sin(lt * 3 + 1) * 8, hy + r * 2.2], [hx + r * 1.5, hy + r * 0.6], [hx + r * 0.9, hy - r * 0.8]]), '#ffffff', { flat: true, shade: 0, lw: 3 }); ctx.restore();
}
function cbCrown(head, r) { const [hx, hy] = head; for (let i = 0; i < 7; i++) cbShape(cbP.ell(hx - r * 0.75 + i * r * 0.25, hy - r * 0.92 - Math.sin(i / 6 * Math.PI) * r * 0.12, r * 0.13, r * 0.12), [CB.pink, '#ffffff', CB.yellow][i % 3], { flat: true, shade: 0, lw: 3 }); }
function cbStopwatch(x, y, s, ang) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-26, -170, 52, 40, 8), '#b9c0c9', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(0, 0, 140, 140), '#ffffff', { bb: [-140, 140], shade: 8 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; cbLine([[Math.cos(a) * 110, Math.sin(a) * 110], [Math.cos(a) * 126, Math.sin(a) * 126]], { w: 5 }); }
  ctx.save(); ctx.fillStyle = 'rgba(224,64,58,0.3)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 104, -Math.PI / 2, -Math.PI / 2 + ang); ctx.fill(); ctx.restore();
  cbLine([[0, 0], [Math.sin(ang) * 100, -Math.cos(ang) * 100]], { w: 8, c: CB.red });
  cbShape(cbP.ell(0, 0, 12, 12), CB.line, { flat: true, shade: 0, line: false });
  ctx.restore();
}
// screen-space focus registry (tools/center_check.mjs): the camera keeps these heads centred and above the captions
globalThis.FOCUS = null;
// the baby can have the brava face too (o.rbf) and be the shot's subject (o.focus)
cbBaby = function (x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const blanket = o.blanket || CB.coral;
  cbShape(cbP.smooth([[-70, 20], [-80, -40], [-50, -95], [0, -112], [50, -95], [80, -40], [70, 20], [40, 95], [-40, 95]]), blanket, { bb: [-110, 95], shade: 10 });
  cbHead(0, -38, 58, { skin: o.skin || CB.skin.tan, hair: { style: 'tuft', color: HERO_HAIR }, eyes: o.eyes || 'happy', mouth: o.mouth || 'smile', key: 'baby', blush: 0.4, rbf: o.rbf, focus: o.focus });
  cbShape(cbP.smooth([[-62, 6], [0, 30], [62, 6], [55, 40], [0, 60], [-55, 40]]), cbTone(blanket, -0.06), { bb: [0, 60], shade: 5 });
  if (o.bow) cbBow(0, -100, 1, o.bow);
  ctx.restore();
};
// a shopping street (age 17): colourful shop fronts, awnings, a lamp post, the sidewalk
function setStreet() {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#d6f2ff'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, FLOOR + 200);
  cbClouds(-100, 120, W + 200, 300, 'st');
  const fronts = [['#ffb4c8', '#ff5f8f'], ['#ffe08a', '#3fbfa6'], ['#b89cff', '#ffd23f'], ['#9fe3cf', '#ff7a59']];
  fronts.forEach(([wall, aw], i) => {
    const x = -60 + i * 300;
    cbShape(cbP.rr(x, 300, 290, FLOOR - 290, 4), wall, { bb: [300, FLOOR], shade: 10 });
    for (let k = 0; k < 2; k++) cbWindow(x + 40 + k * 120, 360, 90, 110, (wx, wy, ww, wh) => { ctx.fillStyle = '#cfe9ff'; ctx.fillRect(wx, wy, ww, wh); }, { frame: '#fffaf2', cross: false });
    for (let k = 0; k < 6; k++) cbShape(cbP.rr(x + 10 + k * 46, 640, 46, 70, 0), k % 2 ? '#ffffff' : aw, { flat: true, shade: 0, lw: 3.5 });
    cbShape(cbP.rr(x + 30, 760, 230, FLOOR - 760, 6), '#cfe9ff', { bb: [760, FLOOR], shade: 6 });
  });
  cbLine([[540, FLOOR + 40], [540, 520]], { w: 12, c: '#3a3f48' }); cbShape(cbP.ell(540, 510, 34, 24), '#fff6c2', { flat: true, shade: 0, lw: 4 });
  const sg = ctx.createLinearGradient(0, FLOOR, 0, H); sg.addColorStop(0, '#cfc6b8'); sg.addColorStop(1, '#e8e1d4'); ctx.fillStyle = sg; ctx.fillRect(-200, FLOOR, W + 400, H);
  ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 3; for (let x = -200; x < W + 200; x += 120) { ctx.beginPath(); ctx.moveTo(x, FLOOR); ctx.lineTo(x - 80, H); ctx.stroke(); }
  cbLightWash(800, 300);
}
