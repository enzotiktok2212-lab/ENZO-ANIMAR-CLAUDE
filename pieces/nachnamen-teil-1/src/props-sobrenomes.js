// =====================================================================
//  PROPS for "O que o seu sobrenome queria dizer" (PT-BR): a medieval Portuguese village in the chibi look (volume,
//  cel shadow, rim light, warm outline) but with a NEW, taller cast: about five heads tall (human height, not the
//  big-headed kids of the earlier pieces), articulated arms (shoulder + elbow) and legs (hip + knee, a walk/run
//  cycle), layered medieval clothes (tunic with trim and belt, leather apron, hood, cloak, dress with apron,
//  Roman armour). Every surname has its carved wooden sign hanging from an iron bracket (svSign).
// =====================================================================
const SV = { ink: CB.line, white: '#f6f0e2', roof: '#c4553a', roofD: '#9a3d29', azul: '#2f6fb3', wood: '#8a5a36', woodL: '#b07a4a', stone: '#d9cdb8', grass: '#7fb64e', grassD: '#5f9a3a' };
const SV_GROUND = 1400;   // feet line of the main characters (world coords)

// ---------------------------------------------------------------- the taller human
// svHuman(x, y, s, P): feet centre (x, y), s = 1 → about 900 px tall. P = {
//   skin, hair {style,color}, beard, eyes, mouth, brows, look, blush, red, focus, key,
//   cloth: { type: 'tunic'|'dress'|'robe'|'armor', color, trim, belt, apron, hood, cape, sash },
//   pants, boots, hat: 'hood'|'straw'|'cap'|'crown'|'paper'|'helmet'|'wolf'|'bicorne'|'kerchief'|'ears'|'halo'|null, hatC,
//   arms: [L, R] — 'down'|'hip'|'up'|'cheer'|'wave'|'point'|'hold'|'cross'|'shrug'|'swing' or [shoulder, elbow] radians,
//   walk: phase speed (0 = standing), run: true, lean, jump, hold: (hx, hy, side) => draw in the right hand }
const SV_B = { head: 82, neck: 26, torso: 250, thigh: 170, shin: 165, upper: 125, fore: 118, sh: 74, hipW: 42, limb: 23 };
function svArmPose(p, side, lt) {
  if (Array.isArray(p)) return p;
  switch (p) {
    case 'hip': return [0.75, -2.35];
    case 'up': return [2.75, 0.15];
    case 'cheer': return [2.5, 0.35 + Math.sin(lt * 12 + side) * 0.15];
    case 'wave': return [2.2, 0.7 + Math.sin(lt * 14) * 0.45];
    case 'point': return [1.3, 0.25];
    case 'hold': return [0.35, -1.45];
    case 'cross': return [0.5, -2.2];
    case 'shrug': return [0.9, 1.4];
    case 'swing': return [0.25 + Math.sin(lt * 6 + (side > 0 ? 0 : Math.PI)) * 0.35, -0.25];
    default: return [0.14, -0.12];
  }
}
function svHuman(x, y, s, P) {
  const B = SV_B, lt = TT, key = P.key || 'h', cl = P.cloth || { type: 'tunic', color: '#4f7fc2' };
  const skin = P.skin || CB.skin.tan, pants = P.pants || '#6b5440', boots = P.boots || '#5a3a26';
  const ph = P.walk ? lt * P.walk * TAU : 0, run = P.run ? 1.6 : 1;
  const bob = P.walk ? -Math.abs(Math.sin(ph)) * 14 * run : Math.sin(lt * TAU * 0.7 + key.length) * 3;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!P.noShadow) cbFloorShadow(0, 0, 120, 24, 0.34);
  ctx.translate(0, (P.jump || 0) + bob);
  if (P.lean) ctx.rotate(P.lean);
  if (P.flip) ctx.scale(-1, 1);
  const hipY = -(B.thigh + B.shin) + 6, shY = hipY - B.torso, neckY = shY - 6, headY = neckY - B.head * 0.92;
  const long = cl.type === 'dress' || cl.type === 'robe';
  // ---- legs (hip → knee → ankle), boots
  for (const sd of [-1, 1]) {
    const a = P.walk ? Math.sin(ph + (sd > 0 ? 0 : Math.PI)) * 0.42 * run : sd * 0.04, kn = P.walk ? Math.max(0, -Math.cos(ph + (sd > 0 ? 0 : Math.PI))) * 0.75 * run : 0.02;
    const hx = sd * B.hipW, kx = hx + Math.sin(a) * B.thigh, ky = hipY + Math.cos(a) * B.thigh;
    const ax = kx + Math.sin(a - kn) * B.shin, ay = ky + Math.cos(a - kn) * B.shin;
    if (!long || P.walk) {
      cbShape(cbP.cap(hx, hipY, kx, ky, B.limb + 3), pants, { bb: [hipY, ky], shade: 6 });
      cbShape(cbP.cap(kx, ky, ax, ay - 10, B.limb), pants, { bb: [ky, ay], shade: 6 });
    }
    // boot: a rounded wedge pointing to the front-ish (toward the side)
    cbShape(cbP.smooth([[ax - 26, ay - 34], [ax + 18, ay - 36], [ax + 22, ay - 10], [ax + 46 * (sd > 0 ? 1 : 0.6), ay - 4], [ax + 40, ay + 6], [ax - 30, ay + 6]]), boots, { bb: [ay - 36, ay + 6], shade: 5, lw: 4.5 });
    cbLine([[ax - 24, ay - 22], [ax + 16, ay - 24]], { w: 3, c: cbTone(boots, 0.35) });
  }
  // ---- cape behind
  if (cl.cape) { const sw = Math.sin(lt * 3 + key.length) * 10 + (P.walk ? -30 : 0);
    cbShape(cbP.smooth([[-B.sh, shY + 10], [B.sh, shY + 10], [B.sh + 40 + sw, hipY + 120], [0 + sw, hipY + 160], [-B.sh - 40 + sw, hipY + 120]]), cl.cape, { bb: [shY, hipY + 160], shade: 10 }); }
  // ---- arms: back arm drawn behind when holding things in front
  const arms = P.arms || ['down', 'down'];
  const armPts = (sd) => {
    const [a, e] = svArmPose(arms[sd < 0 ? 0 : 1], sd, lt), sx = sd * (B.sh - 8), sy = shY + 26;
    const ex = sx + sd * Math.sin(a) * B.upper, ey = sy + Math.cos(a) * B.upper;
    const b = a + e, hx = ex + sd * Math.sin(b) * B.fore, hy = ey + Math.cos(b) * B.fore;
    return { sx, sy, ex, ey, hx, hy };
  };
  const sleeve = cl.type === 'armor' ? (cl.under || '#b8323a') : (cl.sleeve || cl.color);
  const drawArm = (sd) => {
    const A = armPts(sd);
    cbShape(cbP.cap(A.sx, A.sy, A.ex, A.ey, B.limb + 4), sleeve, { bb: [A.sy - 30, A.ey + 30], shade: 6 });
    cbShape(cbP.cap(A.ex, A.ey, A.hx, A.hy, B.limb + 1), cl.type === 'armor' ? skin : sleeve, { bb: [A.ey - 30, A.hy + 30], shade: 6 });
    if (cl.trim && cl.type !== 'armor') { const u = 0.86; cbLine([[A.ex + (A.hx - A.ex) * u - 16, A.ey + (A.hy - A.ey) * u], [A.ex + (A.hx - A.ex) * u + 16, A.ey + (A.hy - A.ey) * u]], { w: 7, c: cl.trim }); }
    cbShape(cbP.ell(A.hx, A.hy, 21, 21), skin, { bb: [A.hy - 21, A.hy + 21], shade: 4, lw: 4.5 });
    return A;
  };
  const front = (sd) => { const p = arms[sd < 0 ? 0 : 1]; return p === 'hold' || p === 'cross' || p === 'hip'; };
  const backSides = [-1, 1].filter((sd) => !front(sd)), frontSides = [-1, 1].filter((sd) => front(sd));
  const hands = {};
  for (const sd of backSides) hands[sd] = drawArm(sd);
  // ---- torso / clothes
  const hem = long ? -20 : hipY + 110, hw = long ? 132 : 104;
  const body = cbP.smooth([[-B.sh, shY + 14], [-B.sh + 16, shY], [B.sh - 16, shY], [B.sh, shY + 14], [B.sh - 6, hipY - 40], [hw, hem], [0, hem + 10], [-hw, hem], [-B.sh + 6, hipY - 40]]);
  if (cl.type === 'armor') {
    cbShape(cbP.poly([[-B.sh + 4, hipY - 10], [B.sh - 4, hipY - 10], [hw, hipY + 100], [-hw, hipY + 100]]), cl.under || '#b8323a', { bb: [hipY, hipY + 100], shade: 8 });
    for (let i = -3; i <= 3; i++) cbShape(cbP.rr(i * 30 - 13, hipY - 6, 26, 92, 6), '#8a5a36', { bb: [hipY, hipY + 86], shade: 3, lw: 3.5 });   // pteruges
    cbShape(cbP.rr(-B.sh, shY, B.sh * 2, hipY - shY + 4, [40, 40, 16, 16]), '#c9cdd3', { bb: [shY, hipY], shade: 12 });
    for (let k = 1; k < 6; k++) cbLine([[-B.sh + 6, shY + k * 44], [B.sh - 6, shY + k * 44]], { w: 3.5, c: '#7b828c' });
    for (const sd of [-1, 1]) cbShape(cbP.ell(sd * (B.sh - 6), shY + 22, 44, 30, sd * 0.4), '#d7dbe0', { bb: [shY - 8, shY + 52], shade: 6 });
  } else {
    cbShape(body, cl.color, { bb: [shY, hem], shade: 12 });
    if (cl.trim) { ctx.save(); ctx.beginPath(); body(); ctx.clip(); ctx.fillStyle = cl.trim; ctx.fillRect(-300, hem - 22, 600, 16); ctx.beginPath(); ctx.ellipse(0, shY, 44, 30, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    // neckline
    cbShape(cbP.poly([[-30, shY], [0, shY + 52], [30, shY]]), cbTone(skin, -0.04), { flat: true, shade: 0, lw: 4 });
    if (cl.lace) { cbLine([[-12, shY + 20], [12, shY + 30]], { w: 3, c: '#e8dcc0' }); cbLine([[12, shY + 20], [-12, shY + 30]], { w: 3, c: '#e8dcc0' }); }
    // folds
    ctx.save(); ctx.globalAlpha = 0.35; for (const fx of [-0.45, 0.1, 0.55]) cbLine([[fx * hw * 0.8, hipY - 10], [fx * hw, hem - 26]], { w: 3.5, c: cbTone(cl.color, -0.35) }); ctx.restore();
    if (cl.apron) {   // a work apron: waist to knee (trousers) or to mid-shin (dress), with ties and a pocket
      const top = hipY - 50, bot = long ? hipY + 170 : hipY + 105, aw = long ? 70 : 60;
      const ap = cbP.smooth([[-aw + 8, top], [aw - 8, top], [aw + 6, bot - 16], [aw - 4, bot], [-aw + 4, bot], [-aw - 6, bot - 16]]);
      cbShape(ap, cl.apron, { bb: [top, bot], shade: 7 });
      if (cl.apronBib) cbShape(cbP.smooth([[-44, shY + 46], [44, shY + 46], [50, top + 4], [-50, top + 4]]), cl.apron, { bb: [shY, top], shade: 6 });
      cbShape(cbP.rr(-28, top + 40, 56, 40, 8), cbTone(cl.apron, -0.08), { flat: true, shade: 0, lw: 3.5 });
      ctx.save(); ctx.globalAlpha = 0.45; cbLine([[-aw * 0.5, top + 20], [-aw * 0.55, bot - 10]], { w: 3, c: cbTone(cl.apron, -0.3) }); cbLine([[aw * 0.4, top + 20], [aw * 0.45, bot - 10]], { w: 3, c: cbTone(cl.apron, -0.3) }); ctx.restore();
    }
    if (cl.sash) cbShape(cbP.poly([[-B.sh + 4, shY + 14], [-B.sh + 40, shY + 4], [B.sh - 4, hipY - 40], [B.sh - 40, hipY - 30]]), cl.sash, { bb: [shY, hipY], shade: 4, lw: 4 });
  }
  if (cl.belt !== false) {
    const by = hipY - 34;
    cbShape(cbP.rr(-B.sh + 2, by, (B.sh - 2) * 2, 22, 8), cl.belt || '#5a3a26', { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(-14, by - 2, 28, 26, 4), '#d9b44a', { flat: true, shade: 0, lw: 3.5 });
    if (cl.pouch) cbShape(cbP.rr(B.sh - 44, by + 18, 34, 40, 10), '#7a4e2e', { bb: [by, by + 60], shade: 4, lw: 3.5 });
  }
  if (cl.hood) {   // the hood's cowl over the shoulders
    cbShape(cbP.smooth([[-B.sh - 6, shY + 34], [-B.sh + 10, shY - 10], [B.sh - 10, shY - 10], [B.sh + 6, shY + 34], [40, shY + 90], [0, shY + 104], [-40, shY + 90]]), cl.hood, { bb: [shY - 10, shY + 104], shade: 8 });
  }
  // neck
  cbShape(cbP.rr(-20, neckY - 40, 40, 52, 12), cbTone(skin, -0.08), { flat: true, shade: 0, lw: 4 });
  // the hood up (behind the head)
  if (P.hat === 'hood') cbShape(cbP.smooth([[-B.head * 1.25, headY + B.head * 0.9], [-B.head * 1.3, headY - B.head * 0.4], [-B.head * 0.7, headY - B.head * 1.3], [0, headY - B.head * 1.45], [B.head * 0.7, headY - B.head * 1.3], [B.head * 1.3, headY - B.head * 0.4], [B.head * 1.25, headY + B.head * 0.9]]), P.hatC || cl.hood || '#6b4b33', { bb: [headY - B.head * 1.4, headY + B.head], shade: 10 });
  if (P.hat === 'wolf') svWolfHood(0, headY, B.head, 'back');
  // ---- head
  const head = { ...P, skin, focus: P.focus };
  cbHead(0, headY, B.head, head);
  svHat(P.hat, 0, headY, B.head, P);
  for (const sd of frontSides) hands[sd] = drawArm(sd);
  if (P.hold) { const A = hands[1] || armPts(1); ctx.save(); P.hold(A.hx, A.hy, A); ctx.restore(); }
  if (P.holdL) { const A = hands[-1] || armPts(-1); ctx.save(); P.holdL(A.hx, A.hy, A); ctx.restore(); }
  const m = ctx.getTransform();
  ctx.restore();
  const r = B.head * s;
  return { head: [x + (P.flip ? 0 : 0), y + (headY + (P.jump || 0) + bob) * s], r, top: y + (headY - B.head * 1.2) * s, hand: (sd = 1) => { const A = hands[sd] || armPts(sd); return [m.a * A.hx + m.c * A.hy + m.e, m.b * A.hx + m.d * A.hy + m.f]; } };
}
// world-space wrapper (focus on by default)
const hum = (x, y, s, P) => svHuman(x, y, s, P);

// ---------------------------------------------------------------- hats
function svHat(kind, x, y, r, P) {
  const c = P.hatC;
  if (!kind) return;
  if (kind === 'hood') {   // front rim of the raised hood
    ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = cbTone(c || '#6b4b33', -0.15); ctx.beginPath(); ctx.ellipse(x, y + r * 0.05, r * 1.12, r * 1.18, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.restore();
  } else if (kind === 'straw') {
    cbShape(cbP.ell(x, y - r * 0.62, r * 1.55, r * 0.3), c || '#e6c46a', { bb: [y - r * 0.9, y - r * 0.3], shade: 5 });
    cbShape(cbP.smooth([[x - r * 0.8, y - r * 0.62], [x - r * 0.7, y - r * 1.25], [x + r * 0.7, y - r * 1.25], [x + r * 0.8, y - r * 0.62]]), c || '#e6c46a', { bb: [y - r * 1.25, y - r * 0.6], shade: 6 });
    cbShape(cbP.rr(x - r * 0.8, y - r * 0.82, r * 1.6, r * 0.16, 4), '#b8433a', { flat: true, shade: 0, lw: 3.5 });
  } else if (kind === 'cap') {   // a soft felt cap with a feather
    cbShape(cbP.smooth([[x - r * 1.05, y - r * 0.45], [x - r * 0.9, y - r * 1.15], [x + r * 0.2, y - r * 1.3], [x + r * 1.1, y - r * 0.9], [x + r * 1.05, y - r * 0.45]]), c || '#3e6b3a', { bb: [y - r * 1.3, y - r * 0.45], shade: 7 });
    cbShape(cbP.smooth([[x + r * 0.4, y - r * 1.05], [x + r * 0.9, y - r * 1.75], [x + r * 1.05, y - r * 1.65], [x + r * 0.62, y - r * 1.0]]), '#ff6b4a', { bb: [y - r * 1.7, y - r], shade: 3, lw: 3.5 });
  } else if (kind === 'crown' || kind === 'paper') {
    const col = kind === 'paper' ? '#ffd84a' : '#f2c230', P2 = [[x - r * 0.85, y - r * 0.6], [x - r * 0.9, y - r * 1.45], [x - r * 0.45, y - r * 1.05], [x, y - r * 1.6], [x + r * 0.45, y - r * 1.05], [x + r * 0.9, y - r * 1.45], [x + r * 0.85, y - r * 0.6]];
    ctx.save(); ctx.translate(x + r * 0.1, y - r); ctx.rotate(kind === 'paper' ? 0.12 : 0); ctx.translate(-x - r * 0.1, -y + r);
    cbShape(cbP.poly(P2), col, { bb: [y - r * 1.6, y - r * 0.6], shade: 6 });
    if (kind === 'crown') for (const [gx, gc] of [[-0.45, '#e0403a'], [0, '#3a7bd5'], [0.45, '#2fa35a']]) cbShape(cbP.ell(x + r * gx, y - r * 0.8, r * 0.1, r * 0.1), gc, { flat: true, shade: 0, lw: 3 });
    else { ctx.save(); ctx.globalAlpha = 0.5; cbLine([[x - r * 0.6, y - r * 0.85], [x + r * 0.6, y - r * 0.8]], { w: 3, c: '#c89a20' }); ctx.restore(); }
    ctx.restore();
  } else if (kind === 'helmet') {   // a Roman galea with a red crest
    cbShape(cbP.smooth([[x - r * 1.08, y - r * 0.1], [x - r * 1.0, y - r * 0.9], [x, y - r * 1.25], [x + r * 1.0, y - r * 0.9], [x + r * 1.08, y - r * 0.1], [x + r * 0.9, y - r * 0.4], [x - r * 0.9, y - r * 0.4]]), '#c9cdd3', { bb: [y - r * 1.25, y], shade: 8 });
    cbShape(cbP.smooth([[x - r * 0.75, y - r * 1.05], [x - r * 0.3, y - r * 1.75], [x + r * 0.3, y - r * 1.8], [x + r * 0.75, y - r * 1.05]]), '#d23a33', { bb: [y - r * 1.8, y - r], shade: 6 });
    for (const sd of [-1, 1]) cbShape(cbP.rr(x + sd * r * 0.92 - r * 0.12, y - r * 0.3, r * 0.24, r * 0.75, 6), '#b9bec5', { bb: [y - r * 0.3, y + r * 0.45], shade: 3, lw: 3.5 });
  } else if (kind === 'wolf') svWolfHood(x, y, r, 'front');
  else if (kind === 'bicorne') {   // Cabral's navigator hat
    cbShape(cbP.smooth([[x - r * 1.5, y - r * 0.55], [x - r * 0.6, y - r * 1.25], [x, y - r * 1.45], [x + r * 0.6, y - r * 1.25], [x + r * 1.5, y - r * 0.55], [x, y - r * 0.75]]), c || '#2b2b3a', { bb: [y - r * 1.45, y - r * 0.55], shade: 7 });
    cbShape(cbP.smooth([[x + r * 0.2, y - r * 1.2], [x + r * 0.9, y - r * 2.0], [x + r * 1.15, y - r * 1.9], [x + r * 0.55, y - r * 1.1]]), '#fffaf0', { bb: [y - r * 2, y - r], shade: 3, lw: 3.5 });
    cbStar(x, y - r * 1.0, r * 0.16, '#e8c14a');
  } else if (kind === 'kerchief') {
    cbShape(cbP.smooth([[x - r * 1.05, y - r * 0.1], [x - r * 0.95, y - r * 0.95], [x, y - r * 1.15], [x + r * 0.95, y - r * 0.95], [x + r * 1.05, y - r * 0.1], [x + r * 0.8, y - r * 0.5], [x - r * 0.8, y - r * 0.5]]), c || '#d84a5a', { bb: [y - r * 1.15, y], shade: 6 });
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.8)'; const R = RNG('ker'); for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(x + R.r(-0.7, 0.7) * r, y - R.r(0.55, 1.0) * r, 4, 0, TAU); ctx.fill(); } ctx.restore();
  } else if (kind === 'ears') {   // rabbit ears on a band
    for (const sd of [-1, 1]) { const w = Math.sin(TT * 6 + sd) * 0.08; ctx.save(); ctx.translate(x + sd * r * 0.45, y - r * 0.9); ctx.rotate(sd * 0.22 + w);
      cbShape(cbP.ell(0, -r * 0.75, r * 0.26, r * 0.8), '#f4ede2', { bb: [-r * 1.5, 0], shade: 5 }); cbShape(cbP.ell(0, -r * 0.72, r * 0.12, r * 0.6), '#ffb3c0', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  } else if (kind === 'horns') {   // the calf hat: two little horns and ears
    for (const sd of [-1, 1]) { cbShape(cbP.smooth([[x + sd * r * 0.45, y - r * 0.85], [x + sd * r * 0.75, y - r * 1.35], [x + sd * r * 0.62, y - r * 0.8]]), '#f2e6c8', { bb: [y - r * 1.35, y - r * 0.8], shade: 3, lw: 3.5 });
      cbShape(cbP.ell(x + sd * r * 1.2, y - r * 0.35, r * 0.32, r * 0.16, sd * 0.4), '#8a5a3a', { bb: [y - r * 0.5, y - r * 0.2], shade: 3, lw: 3.5 }); }
  } else if (kind === 'fox') {   // pointy orange fox ears with white insides
    for (const sd of [-1, 1]) { const w = Math.sin(TT * 5 + sd) * 0.06; ctx.save(); ctx.translate(x + sd * r * 0.55, y - r * 0.85); ctx.rotate(sd * 0.3 + w);
      cbShape(cbP.poly([[-r * 0.32, 0], [0, -r * 0.85], [r * 0.32, 0]]), '#e8782a', { bb: [-r * 0.85, 0], shade: 5 }); cbShape(cbP.poly([[-r * 0.16, -r * 0.05], [0, -r * 0.55], [r * 0.16, -r * 0.05]]), '#fff4e8', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  } else if (kind === 'comb') {   // a red rooster comb
    cbShape(cbP.smooth([[x - r * 0.5, y - r * 0.85], [x - r * 0.45, y - r * 1.35], [x - r * 0.2, y - r * 1.1], [x, y - r * 1.55], [x + r * 0.2, y - r * 1.12], [x + r * 0.45, y - r * 1.4], [x + r * 0.55, y - r * 0.85]]), '#e0303a', { bb: [y - r * 1.55, y - r * 0.85], shade: 6 });
  } else if (kind === 'nest') {   // a bird's nest with a bird in it
    cbShape(cbP.ell(x, y - r * 0.95, r * 0.85, r * 0.32), '#a8743f', { bb: [y - r * 1.3, y - r * 0.6], shade: 6 });
    ctx.save(); ctx.strokeStyle = '#7a4a2c'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(x - r * 0.6 + i * r * 0.24, y - r * 0.95, r * 0.2, 0.3, 2.6); ctx.stroke(); } ctx.restore();
    svBirdC(x + r * 0.1, y - r * 1.3, r / 120, TT, '#5bc0ff');
  } else if (kind === 'wig') {   // a white baroque wig with curls
    const c2 = '#f4f2ee';
    for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) cbShape(cbP.ell(x + sd * r * 1.02, y - r * 0.35 + k * r * 0.42, r * 0.3, r * 0.24), c2, { bb: [y - r * 0.6, y + r], shade: 5, lw: 3.5 });
    cbShape(cbP.smooth([[x - r * 1.1, y - r * 0.3], [x - r * 1.0, y - r * 1.05], [x, y - r * 1.3], [x + r * 1.0, y - r * 1.05], [x + r * 1.1, y - r * 0.3], [x + r * 0.7, y - r * 0.75], [x - r * 0.7, y - r * 0.75]]), c2, { bb: [y - r * 1.3, y - r * 0.3], shade: 6 });
  } else if (kind === 'wings') {   // a Germanic helmet with two wings (like the big Hermann statue)
    cbShape(cbP.smooth([[x - r * 1.05, y - r * 0.2], [x - r * 0.95, y - r * 1.0], [x, y - r * 1.3], [x + r * 0.95, y - r * 1.0], [x + r * 1.05, y - r * 0.2], [x + r * 0.8, y - r * 0.5], [x - r * 0.8, y - r * 0.5]]), '#b8bcc4', { bb: [y - r * 1.3, y], shade: 8 });
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(x + sd * r * 0.95, y - r * 0.85); ctx.scale(sd, 1); ctx.rotate(-0.4 + Math.sin(TT * 3) * 0.05);
      cbShape(cbP.smooth([[0, 0], [r * 0.4, -r * 0.6], [r * 0.9, -r * 0.9], [r * 0.75, -r * 0.4], [r * 0.6, -r * 0.05]]), '#fbfaf4', { bb: [-r * 0.9, 0], shade: 5, lw: 3.5 }); ctx.restore(); }
  } else if (kind === 'tricorn') {   // a dark baroque tricorn
    cbShape(cbP.smooth([[x - r * 1.25, y - r * 0.6], [x - r * 0.7, y - r * 1.35], [x, y - r * 1.2], [x + r * 0.7, y - r * 1.35], [x + r * 1.25, y - r * 0.6], [x, y - r * 0.8]]), c || '#2b2b3a', { bb: [y - r * 1.35, y - r * 0.6], shade: 7 });
    cbShape(cbP.rr(x - r * 0.9, y - r * 0.82, r * 1.8, r * 0.12, 4), '#e8c14a', { flat: true, shade: 0, lw: 3 });
  } else if (kind === 'halo') {
    ctx.save(); ctx.globalCompositeOperation = 'source-over'; cbGlow(x, y - r * 1.35, r * 0.9, '#fff2a8', 0.5);
    ctx.lineWidth = 12; ctx.strokeStyle = '#ffd84a'; ctx.beginPath(); ctx.ellipse(x, y - r * 1.35, r * 0.7, r * 0.2, 0, 0, TAU); ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
  }
}
function svWolfHood(x, y, r, part) {
  const c = '#7d7f86', cd = '#5d5f66';
  if (part === 'back') { cbShape(cbP.smooth([[x - r * 1.3, y + r * 1.0], [x - r * 1.35, y - r * 0.4], [x - r * 0.8, y - r * 1.3], [x + r * 0.8, y - r * 1.3], [x + r * 1.35, y - r * 0.4], [x + r * 1.3, y + r * 1.0]]), cd, { bb: [y - r * 1.3, y + r], shade: 10 }); return; }
  // the wolf's head on top: ears, snout above the forehead, teeth
  for (const sd of [-1, 1]) cbShape(cbP.poly([[x + sd * r * 0.35, y - r * 1.0], [x + sd * r * 0.95, y - r * 1.75], [x + sd * r * 0.95, y - r * 0.7]]), c, { bb: [y - r * 1.75, y - r * 0.7], shade: 5 });
  cbShape(cbP.smooth([[x - r * 1.0, y - r * 0.55], [x - r * 0.9, y - r * 1.2], [x, y - r * 1.38], [x + r * 0.9, y - r * 1.2], [x + r * 1.0, y - r * 0.55], [x + r * 0.45, y - r * 0.4], [x, y - r * 0.32], [x - r * 0.45, y - r * 0.4]]), c, { bb: [y - r * 1.38, y - r * 0.32], shade: 8 });
  for (const sd of [-1, 1]) { cbShape(cbP.ell(x + sd * r * 0.38, y - r * 0.92, r * 0.13, r * 0.09), '#ffd84a', { flat: true, shade: 0, lw: 3 }); ctx.fillStyle = CB.line; ctx.beginPath(); ctx.ellipse(x + sd * r * 0.38, y - r * 0.92, r * 0.04, r * 0.08, 0, 0, TAU); ctx.fill(); }
  for (let i = -3; i <= 3; i++) cbShape(cbP.poly([[x + i * r * 0.13 - r * 0.05, y - r * 0.4], [x + i * r * 0.13 + r * 0.05, y - r * 0.4], [x + i * r * 0.13, y - r * 0.24]]), '#fffaf0', { flat: true, shade: 0, lw: 2.5 });
}

// ---------------------------------------------------------------- the carved wooden sign on an iron bracket
// svSign(x, y, name, sub, k, o): (x, y) = the bracket's wall point (top-left); the board hangs to the right of it,
// swinging; k = pop-in (0..1); o.w width, o.side -1 hangs to the left, o.c text colour
function svSign(x, y, name, sub, k = 1, o = {}) {
  if (k <= 0) return;
  const side = o.side || 1, w = o.w || Math.max(360, cbTextW(name, 84) + 90), h = sub ? 190 : 140, arm = w * 0.5 + 70;
  const swing = Math.sin(TT * 2.4 + (o.seed || 0)) * 0.05 + (1 - k) * 0.6 * side;
  ctx.save(); ctx.translate(x, y);
  // bracket: a scroll of black iron
  cbShape(cbP.rr(side > 0 ? -14 : -arm - 6, -12, arm + 20, 18, 6), '#2e2a2a', { flat: true, shade: 0, lw: 3 });
  ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = '#2e2a2a'; ctx.beginPath(); ctx.moveTo(0, 60); ctx.quadraticCurveTo(side * arm * 0.4, 10, side * arm * 0.75, -2); ctx.stroke();
  ctx.beginPath(); ctx.arc(side * 26, 40, 14, 0, TAU); ctx.stroke(); ctx.restore();
  ctx.translate(side * arm * 0.55, 0); ctx.rotate(swing); ctx.scale(k, k);
  for (const sx of [-1, 1]) { ctx.save(); ctx.strokeStyle = '#3a3434'; ctx.lineWidth = 5; ctx.setLineDash([10, 6]); ctx.beginPath(); ctx.moveTo(sx * w * 0.36, 0); ctx.lineTo(sx * w * 0.36, 60); ctx.stroke(); ctx.restore(); }
  svBoard(name, sub, w, h, o);
  ctx.restore();
}
// the carved board itself, top-centre at (0, BY)
function svBoard(name, sub, w, h, o = {}, BY = 56) {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 12;
  cbShape(cbP.rr(-w / 2, BY, w, h, 18), o.board || '#7a4a2c', { bb: [56, BY + h], shade: 10 }); ctx.restore();
  // inner panel + grain
  cbShape(cbP.rr(-w / 2 + 14, BY + 14, w - 28, h - 28, 12), o.board ? cbTone(o.board, 0.12) : '#8f5a36', { bb: [BY + 14, BY + h], shade: 0, lw: 4 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2 + 14, BY + 14, w - 28, h - 28, 12); ctx.clip(); ctx.strokeStyle = 'rgba(60,30,15,0.28)'; ctx.lineWidth = 3;
  const R = RNG('grain' + name); for (let i = 0; i < 9; i++) { const yy = BY + 24 + i * (h - 40) / 9; ctx.beginPath(); ctx.moveTo(-w / 2, yy); ctx.bezierCurveTo(-w / 6, yy + R.n(8), w / 6, yy + R.n(8), w / 2, yy + R.n(4)); ctx.stroke(); } ctx.restore();
  for (const [nx, ny] of [[-w / 2 + 30, BY + 30], [w / 2 - 30, BY + 30], [-w / 2 + 30, BY + h - 16], [w / 2 - 30, BY + h - 16]]) { ctx.fillStyle = '#3a2a20'; ctx.beginPath(); ctx.arc(nx, ny, 5, 0, TAU); ctx.fill(); }
  const fs = Math.min(92, (w - 70) / Math.max(1, cbTextW(name, 92) / 92));
  ctx.save(); ctx.font = `${fs}px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  ctx.lineWidth = 12; ctx.strokeStyle = '#3a2214'; ctx.strokeText(name, 0, BY + (sub ? 98 : 102)); ctx.fillStyle = o.c || '#ffe7a8'; ctx.fillText(name, 0, BY + (sub ? 98 : 102)); ctx.restore();
  if (sub) { const sw = cbTextW(sub, 46) + 50; cbShape(cbP.rr(-sw / 2, BY + h - 20, sw, 66, 18), '#f6ead0', { flat: true, shade: 0, lw: 5 }); cbText(sub, 0, BY + h + 28, 46, { color: '#5a3a26', weight: 900 }); }
}
// a sign on its own wooden post (bottom of the post at x, y); the board hangs at the post's top
function svPostSign(x, y, name, sub, k = 1, o = {}) {
  if (k <= 0) return;
  const top = y - (o.post || 760);
  cbShape(cbP.rr(x - 18, top - 20, 36, y - top + 20, 6), '#6b4430', { bb: [top, y], shade: 5 });
  cbFloorShadow(x, y, 50, 12, 0.3);
  svSign(x, top + 20, name, sub, k, o);
}
// screen-space sign (the name card that pops near the top when the word is said)
const signS = (name, sub, lt, t0, o = {}) => cbDefer(() => { const k = inK(lt, t0, 0.35); if (k <= 0) return; ctx.save(); ctx.translate(0, o.dy || 0); svSign(o.x ?? 330, o.y ?? 330, name, sub, k, { ...o, seed: name.length }); ctx.restore(); });

// ---------------------------------------------------------------- the village
const SV_CACHE = {};
function svCached(key, x0, y0, w, h, fn) { return cbCached('sv-' + key, x0, y0, w, h, fn); }
function svSky(kind = 'day') {
  const C = { day: ['#5fb6ee', '#cdeefc'], warm: ['#6aa9e0', '#ffe3b8'], dusk: ['#3c3670', '#ff9a6a', '#ffd6a0'], night: ['#141a3a', '#2e2f63'], mist: ['#a9c3cf', '#e6eef0'] }[kind];
  const g = ctx.createLinearGradient(0, -400, 0, 1300); C.forEach((v, i) => g.addColorStop(i / (C.length - 1), v)); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, H + 1400);
  if (kind === 'night') { const R = RNG('st'); for (let i = 0; i < 80; i++) { ctx.save(); ctx.globalAlpha = 0.4 + 0.5 * Math.abs(Math.sin(TT * 2 + i)); cbSparkle(R.r(-300, W + 300), R.r(-400, 800), R.r(4, 10)); ctx.restore(); } }
  if (kind === 'day' || kind === 'warm') { cbGlow(860, 160, 420, '#fff6d0', 0.55); }
}
function svHills(y, o = {}) {   // far rolling hills with olive dots and a white chapel
  const c1 = o.c1 || '#9cc77a', c2 = o.c2 || '#7fb064';
  cbShape(cbP.smooth([[-600, y + 200], [-200, y - 60], [250, y - 140], [700, y - 40], [1100, y - 160], [1700, y + 200], [1700, y + 500], [-600, y + 500]]), c1, { bb: [y - 160, y + 200], shade: 0, lw: 4 });
  const R = RNG('olv' + y); for (let i = 0; i < 30; i++) { const ox = R.r(-400, W + 400), oy = y - 30 + R.r(0, 120); cbShape(cbP.poly([[ox - 16, oy + 12], [ox, oy - 34], [ox + 16, oy + 12]]), '#3f6f4a', { flat: true, shade: 0, lw: 2.5 }); }
  // chapel on the far hill
  ctx.save(); ctx.translate(250, y - 150); ctx.scale(0.55, 0.55);
  cbShape(cbP.rr(-60, -90, 120, 90, 4), '#fbf7ee', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[-70, -90], [0, -140], [70, -90]]), SV.roof, { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.rr(60, -200, 50, 200, 4), '#fbf7ee', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.poly([[54, -200], [85, -300], [116, -200]]), '#4f7a6a', { flat: true, shade: 0, lw: 4 });
  ctx.restore();
  cbShape(cbP.smooth([[-600, y + 260], [0, y + 60], [500, y + 20], [1000, y + 90], [1700, y + 260], [1700, y + 600], [-600, y + 600]]), c2, { bb: [y, y + 260], shade: 0, lw: 4 });
}
// one German village house (Fachwerk), bottom-left at (x, y): cream plaster between dark timber beams (posts, floor
// beams, diagonal braces), a steep tiled roof, small windows with white frames, red geraniums, a chimney with smoke
function svHouse(x, y, w, h, o = {}) {
  const R = RNG('h' + x + '_' + y), wall = o.wall || R.pick(['#f6efdc', '#fbf5e8', '#f3e4c8', '#efe0c4']), beam = o.beam || R.pick(['#5a3a26', '#6b3f28', '#4a3222', '#7a3a2a']);
  const roofH = h * 0.5;
  cbShape(cbP.rr(x, y - h, w, h, 4), wall, { bb: [y - h, y], shade: 12, lw: 5 });
  // stone plinth
  cbShape(cbP.rr(x, y - 50, w, 50, 2), '#b9ab94', { flat: true, shade: 0, lw: 4 });
  // the timber frame: sill, floor beams, posts, braces
  const bw = 16, floors = h > 470 ? 2 : 1, fy = (k) => y - 50 - (h - 50) * k / floors;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y - h, w, h - 48); ctx.clip();
  const B = (x1, y1, x2, y2) => cbLine([[x1, y1], [x2, y2]], { w: bw, c: beam });
  for (let k = 0; k <= floors; k++) B(x - 10, fy(k), x + w + 10, fy(k));
  const nb = Math.max(3, Math.round(w / 95));
  for (let k = 0; k < floors; k++) {
    const y0 = fy(k), y1 = fy(k + 1);
    for (let j = 0; j <= nb; j++) B(x + w * j / nb, y0, x + w * j / nb, y1);
    for (let j = 0; j < nb; j++) { const xa = x + w * j / nb, xb = x + w * (j + 1) / nb; if ((j + k) % 3 === 0) { B(xa, y0, xb, y1); } else if ((j + k) % 3 === 2) { B(xa, y1, xb, y0); } }
  }
  ctx.restore();
  // roof with tile rows (steep)
  const roof = cbP.poly([[x - 30, y - h + 6], [x + w * 0.5, y - h - roofH], [x + w + 30, y - h + 6]]);
  cbShape(roof, o.roof || SV.roof, { bb: [y - h - roofH, y - h], shade: 8, lw: 5 });
  ctx.save(); ctx.beginPath(); roof(); ctx.clip(); ctx.strokeStyle = 'rgba(110,35,20,0.5)'; ctx.lineWidth = 3;
  for (let yy = y - h - roofH + 18; yy < y - h + 6; yy += 18) { for (let xx = x - 30; xx < x + w + 30; xx += 22) { ctx.beginPath(); ctx.arc(xx, yy, 11, 0, Math.PI); ctx.stroke(); } } ctx.restore();
  // a little gable window in the roof
  cbShape(cbP.rr(x + w * 0.5 - 28, y - h - roofH * 0.55, 56, 64, [28, 28, 4, 4]), o.night ? '#ffd27a' : '#3d4f63', { flat: true, shade: 0, lw: 4 });
  if (o.chimney !== false) { const cx = x + w * 0.72; cbShape(cbP.rr(cx, y - h - roofH * 0.62, 34, roofH * 0.5, 3), '#a8594a', { bb: [y - h - roofH, y - h], shade: 4, lw: 4 });
    for (let i = 0; i < 4; i++) { const u = mod(TT * 0.35 + i / 4, 1); ctx.save(); ctx.globalAlpha = 0.5 * (1 - u); cbShape(cbP.ell(cx + 17 + Math.sin(u * 6 + i) * 14 + u * 40, y - h - roofH * 0.68 - u * 220, 18 + u * 30, 14 + u * 22), '#f0ece6', { flat: true, shade: 0, line: false }); ctx.restore(); } }
  // door
  if (o.door !== false) { const dw = Math.min(110, w * 0.3), dx = x + (o.doorX ?? w * 0.22);
    cbShape(cbP.rr(dx - 10, y - 238, dw + 20, 240, 4), beam, { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(dx, y - 228, dw, 228, 3), o.doorC || '#2f5a3a', { bb: [y - 228, y], shade: 6, lw: 4 });
    ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; ctx.strokeRect(dx + 14, y - 210, dw - 28, 80); ctx.strokeRect(dx + 14, y - 110, dw - 28, 90); ctx.restore();
    cbShape(cbP.ell(dx + dw * 0.8, y - 120, 7, 7), '#d9b44a', { flat: true, shade: 0, lw: 2.5 }); }
  // windows: white frame, cross bars, red geraniums
  const nwin = o.win ?? Math.max(1, Math.floor(w / 190));
  for (let f = 0; f < floors; f++) for (let k = 0; k < nwin; k++) {
    if (f === 0 && o.door !== false && nwin === 1) continue;
    const wx = x + w * (nwin === 1 ? 0.62 : 0.5 + (k - (nwin - 1) / 2) * 0.36) - 36, wy = fy(f + 1) + 34;
    cbShape(cbP.rr(wx - 8, wy - 8, 88, 112, 4), '#fbfaf4', { flat: true, shade: 0, lw: 3.5 });
    cbShape(cbP.rr(wx, wy, 72, 96, 3), o.night ? '#ffd27a' : '#3d4f63', { bb: [wy, wy + 96], shade: 0, lw: 3.5 });
    if (o.night) cbGlow(wx + 36, wy + 48, 110, '#ffc867', 0.35);
    cbLine([[wx + 36, wy], [wx + 36, wy + 96]], { w: 5, c: '#fbfaf4' }); cbLine([[wx, wy + 42], [wx + 72, wy + 42]], { w: 5, c: '#fbfaf4' });
    for (const sd of [-1, 1]) { const sx = sd < 0 ? wx - 44 : wx + 80; cbShape(cbP.rr(sx, wy - 6, 36, 108, 4), o.shutter || '#3f7f4f', { bb: [wy, wy + 108], shade: 4, lw: 3.5 }); for (let j = 1; j < 6; j++) cbLine([[sx + 6, wy - 6 + j * 18], [sx + 30, wy - 6 + j * 18]], { w: 2.5, c: 'rgba(0,0,0,0.3)' }); }
    cbShape(cbP.rr(wx - 12, wy + 98, 96, 22, 5), '#8a5a36', { bb: [wy + 98, wy + 120], shade: 3, lw: 3.5 });
    for (let j = 0; j < 6; j++) { const fx = wx - 4 + j * 16, fy2 = wy + 90 + Math.sin(j * 2.3) * 5; cbShape(cbP.ell(fx, fy2, 11, 10), '#4f9a3a', { flat: true, shade: 0, lw: 2.5 }); cbShape(cbP.ell(fx + 3, fy2 - 6, 7, 7), j % 3 === 2 ? '#ff8fa8' : '#e8303a', { flat: true, shade: 0, lw: 2 }); }
  }
}
function svCobbles(y, o = {}) {   // the calçada: a warm stone floor with rounded cobbles
  const g = ctx.createLinearGradient(0, y, 0, H + 200); g.addColorStop(0, o.c1 || '#cdbb9c'); g.addColorStop(1, o.c2 || '#b8a283'); ctx.fillStyle = g; ctx.fillRect(-700, y, W + 1400, H + 400);
  cbLine([[-700, y], [W + 700, y]], { w: 5 });
  const R = RNG('cob' + y);
  for (let row = 0, yy = y + 18; yy < H + 300; row++, yy += 18 + row * 4) {
    const sz = 16 + row * 5; for (let xx = -700 + (row % 2) * sz; xx < W + 700; xx += sz * 2.1) { ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = R.f() > 0.5 ? '#8c7658' : '#e8dcc4'; ctx.beginPath(); ctx.ellipse(xx + R.n(4), yy, sz * 0.9, sz * 0.42, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  }
}
function svOlive(x, y, s = 1, seed = 'o') {   // an old olive tree: twisted trunk, silvery leaves
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbFloorShadow(0, 0, 150, 26, 0.3);
  cbShape(cbP.smooth([[-34, 0], [-20, -120], [-60, -230], [-30, -250], [0, -170], [30, -260], [60, -240], [22, -120], [36, 0]]), '#7a5a40', { bb: [-260, 0], shade: 8 });
  const R = RNG('olive' + seed), blobs = []; for (let i = 0; i < 9; i++) blobs.push([R.r(-170, 170), R.r(-420, -230), R.r(70, 110)]);
  cbShape(cbP.multi(...blobs.map(([bx, by, br]) => cbP.ell(bx + Math.sin(TT * 1.3 + bx) * 3, by, br, br * 0.78))), '#7f9e5e', { bb: [-520, -200], shade: 16, outer: true });
  ctx.save(); ctx.fillStyle = 'rgba(220,235,200,0.55)'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.ellipse(R.r(-200, 200), R.r(-480, -220), 9, 4, R.r(0, 3), 0, TAU); ctx.fill(); } ctx.restore();
  ctx.restore();
}
function svTree(x, y, s = 1, seed = 't', c = '#4f9a3a') {   // a big round tree (oak-like)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbFloorShadow(0, 0, 160, 28, 0.3);
  cbShape(cbP.smooth([[-38, 0], [-28, -200], [-80, -300], [-50, -310], [0, -240], [50, -320], [80, -300], [28, -200], [40, 0]]), '#6b4430', { bb: [-320, 0], shade: 8 });
  const R = RNG('tree' + seed), blobs = []; for (let i = 0; i < 11; i++) blobs.push([R.r(-200, 200), R.r(-560, -280), R.r(90, 140)]);
  cbShape(cbP.multi(...blobs.map(([bx, by, br]) => cbP.ell(bx, by + Math.sin(TT * 1.5 + bx) * 3, br, br * 0.8))), c, { bb: [-700, -250], shade: 18, outer: true });
  ctx.save(); ctx.fillStyle = 'rgba(255,255,220,0.18)'; for (const [bx, by, br] of blobs) { ctx.beginPath(); ctx.ellipse(bx - br * 0.25, by - br * 0.3, br * 0.45, br * 0.3, 0, 0, TAU); ctx.fill(); } ctx.restore();
  ctx.restore();
}
function svBush(x, y, s = 1, c = '#5f9a3a', seed = 'b') { const R = RNG('bush' + seed); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const bl = []; for (let i = 0; i < 6; i++) bl.push([R.r(-90, 90), R.r(-90, -30), R.r(45, 70)]); cbShape(cbP.multi(...bl.map(([a, b, r]) => cbP.ell(a, b, r, r * 0.85))), c, { bb: [-160, 0], shade: 10, outer: true }); ctx.restore(); }
// the standard village set: sky, hills, a row of houses behind, the cobbled square; o.seed changes the row
function setVillage(lt, o = {}) {
  svSky(o.sky || 'day');
  if ((o.sky || 'day') === 'day') { cbClouds(-120 + mod(lt * 18, 220), 110, 520, 120, 'vc1'); cbClouds(620 - mod(lt * 12, 220), 250, 420, 100, 'vc2'); }
  svCached('hills-' + (o.sky || 'day'), -500, 300, W + 1000, 1000, () => svHills(700, o.sky === 'dusk' ? { c1: '#8a7a8a', c2: '#6f6478' } : {}));
  const seed = o.seed || 'a';
  svCached('row-' + seed + (o.night ? 'n' : ''), -500, 200, W + 1000, 1100, () => {
    const R = RNG('row' + seed); let x = -480;
    while (x < W + 480) { const w = R.r(300, 430), h = R.r(430, 560); svHouse(x, 1150, w, h, { night: o.night }); x += w + R.r(18, 60); }
    svTree(-60, 1160, 0.75, seed + '1', '#4f8a3a'); svTree(1150, 1160, 0.7, seed + '2', '#5a9a3f');
  });
  svCobbles(1150);
}
// a blurred foreground of grass and flowers for depth
function svForeground(seed = 'fg', y = H) { cbBlurred(5, () => { const R = RNG('fgg' + seed); for (let i = 0; i < 14; i++) { const x = R.r(-200, W + 200), h = R.r(90, 200); cbShape(cbP.poly([[x - 30, y + 60], [x - 6, y - h], [x + 4, y - h * 0.6], [x + 18, y - h * 1.05], [x + 34, y + 60]]), R.pick(['#5f9a3a', '#4f8a30', '#79b24a']), { flat: true, shade: 0, lw: 3 }); } }, 'fg-' + seed); }

// ---------------------------------------------------------------- the forest (Silva = selva)
function setForest(lt, o = {}) {
  svSky('day');
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, 'rgba(40,90,50,0.0)'); g.addColorStop(1, 'rgba(30,70,40,0.55)'); ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, 2100);
  svCached('forest-back', -500, -200, W + 1000, 1500, () => {
    for (let i = 0; i < 9; i++) svTree(-420 + i * 230, 1060 + (i % 2) * 40, 0.85, 'fb' + i, ['#3f7f3a', '#4a8a3f', '#357034'][i % 3]);
  });
  // the forest floor
  const fg = ctx.createLinearGradient(0, 1150, 0, H); fg.addColorStop(0, '#6a8f3a'); fg.addColorStop(1, '#4e6e2c'); ctx.fillStyle = fg; ctx.fillRect(-700, 1150, W + 1400, H + 400);
  cbLine([[-700, 1150], [W + 700, 1150]], { w: 5 });
  const R = RNG('ff'); for (let i = 0; i < 40; i++) { ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = R.pick(['#89b04a', '#3e5e22', '#a3c25a']); ctx.beginPath(); ctx.ellipse(R.r(-600, W + 600), R.r(1170, H + 200), R.r(20, 60), R.r(6, 14), 0, 0, TAU); ctx.fill(); ctx.restore(); }
  // sun rays through the leaves
  ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 5; i++) { const x0 = 200 + i * 180 + Math.sin(lt * 0.6 + i) * 20; const gg = ctx.createLinearGradient(x0, 0, x0 - 200, 1300); gg.addColorStop(0, 'rgba(255,245,200,0.28)'); gg.addColorStop(1, 'rgba(255,245,200,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(x0 - 30, -200); ctx.lineTo(x0 + 30, -200); ctx.lineTo(x0 - 160, 1300); ctx.lineTo(x0 - 260, 1300); ctx.closePath(); ctx.fill(); } ctx.restore();
  // butterflies / leaves falling
  for (let i = 0; i < 6; i++) { const u = mod(lt * 0.25 + i / 6, 1), lx = 100 + i * 170 + Math.sin(lt * 2 + i) * 50, ly = -100 + u * 1500; ctx.save(); ctx.translate(lx, ly); ctx.rotate(lt * 2 + i); cbShape(cbP.ell(0, 0, 16, 8), i % 2 ? '#9cc84a' : '#d8b13a', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); }
}
function svFern(x, y, s = 1, seed = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = -3; i <= 3; i++) { const a = i * 0.32 + Math.sin(TT * 2 + seed + i) * 0.05; ctx.save(); ctx.rotate(a); cbShape(cbP.ell(0, -110, 26, 120), i % 2 ? '#4f8f34' : '#3f7f2c', { bb: [-230, 0], shade: 6, lw: 3.5 }); ctx.restore(); } ctx.restore(); }

// ---------------------------------------------------------------- the forge (Ferreira)
function svForge(x, y, lt) {   // a stone forge with fire and bellows; (x, y) bottom centre
  cbShape(cbP.rr(x - 200, y - 330, 400, 330, 14), '#8f8a82', { bb: [y - 330, y], shade: 12 });
  const R = RNG('forge'); ctx.save(); ctx.strokeStyle = 'rgba(40,30,30,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.roundRect(x - 190 + (i % 4) * 96 + (Math.floor(i / 4) % 2) * 30, y - 320 + Math.floor(i / 4) * 105, 90, 98, 10); ctx.stroke(); } ctx.restore();
  cbShape(cbP.rr(x - 130, y - 250, 260, 120, [60, 60, 8, 8]), '#2a1a14', { flat: true, shade: 0, lw: 5 });
  for (let i = 0; i < 6; i++) cbFlame(x - 90 + i * 36, y - 140, 0.7 + 0.25 * Math.sin(lt * 9 + i), 1, Math.sin(lt * 5 + i) * 0.2, i);
  cbGlow(x, y - 190, 340, '#ff8a2a', 0.55);
  cbShape(cbP.poly([[x - 150, y - 330], [x + 150, y - 330], [x + 70, y - 620], [x - 70, y - 620]]), '#6f6a64', { bb: [y - 620, y - 330], shade: 10 });   // hood
}
function svAnvil(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.rr(-70, -150, 140, 150, 10), '#8a5a36', { bb: [-150, 0], shade: 8 });   // stump
  ctx.save(); ctx.strokeStyle = 'rgba(60,30,15,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, -150, 60, 12, 0, 0, TAU); ctx.stroke(); ctx.restore();
  cbShape(cbP.smooth([[-150, -230], [110, -230], [190, -215], [120, -190], [60, -185], [50, -160], [80, -150], [-80, -150], [-50, -160], [-60, -185], [-150, -195]]), '#4a4e57', { bb: [-230, -150], shade: 8 });
  cbLine([[-140, -224], [100, -224]], { w: 4, c: 'rgba(255,255,255,0.35)' });
  ctx.restore();
}
function svHammer(x, y, ang, s = 1) {   // handle end at (x, y), head pointing along ang
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  cbShape(cbP.rr(-10, -150, 20, 170, 8), '#a8743f', { bb: [-150, 20], shade: 4, lw: 4 });
  cbShape(cbP.rr(-48, -190, 96, 50, 10), '#5a5e67', { bb: [-190, -140], shade: 6, lw: 4.5 });
  ctx.restore();
}
function svSparks(x, y, lt, t0, n = 14, seed = 0) {
  const u = lt - t0; if (u < 0 || u > 0.7) return;
  const R = RNG('spk' + seed + Math.floor(t0 * 10));
  for (let i = 0; i < n; i++) { const a = -Math.PI * R.r(0.05, 0.95), v = R.r(300, 700), px = x + Math.cos(a) * v * u, py = y + Math.sin(a) * v * u + 600 * u * u;
    ctx.save(); ctx.globalAlpha = 1 - u / 0.7; cbLine([[px, py], [px - Math.cos(a) * 18, py - Math.sin(a) * 18]], { w: 6, c: i % 3 ? '#ffd23f' : '#ff7a2a' }); ctx.restore(); }
  cbGlow(x, y, 160 * (1 - u), '#ffd87a', 0.8);
}
function svHotIron(x, y, w = 220, glow = 1) { cbShape(cbP.rr(x - w / 2, y - 18, w, 30, 12), cbMix('#5a5e67', '#ff7a2a', glow), { bb: [y - 18, y + 12], shade: 4, lw: 4 }); if (glow > 0) cbGlow(x, y, w * 0.7, '#ff9a3a', 0.45 * glow); }
// cookware popping out (Tramontina): a pan, a pot, a knife set, a box
function svPan(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(70, -14, 150, 26, 12), '#2b2b30', { bb: [-14, 12], shade: 4, lw: 4 }); cbShape(cbP.ell(0, 0, 100, 70), '#c8ccd3', { bb: [-70, 70], shade: 10 }); cbShape(cbP.ell(0, -6, 78, 50), '#3a3d44', { bb: [-56, 44], shade: 0, lw: 4 }); ctx.restore(); }
function svPot(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (const sd of [-1, 1]) cbShape(cbP.rr(sd * 110 - 20, -70, 40, 22, 8), '#2b2b30', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.rr(-100, -90, 200, 150, [10, 10, 40, 40]), '#d0d4da', { bb: [-90, 60], shade: 12 }); cbShape(cbP.ell(0, -92, 104, 22), '#b8bcc4', { flat: true, shade: 0, lw: 4 }); cbShape(cbP.ell(0, -118, 22, 12), '#2b2b30', { flat: true, shade: 0, lw: 3.5 }); ctx.restore(); }
function svKnife(x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); cbShape(cbP.rr(-14, 0, 28, 90, 10), '#2b2b30', { bb: [0, 90], shade: 4, lw: 4 }); cbShape(cbP.smooth([[-16, 0], [-14, -170], [0, -210], [18, -150], [16, 0]]), '#dfe3e8', { bb: [-210, 0], shade: 6, lw: 4 }); ctx.restore(); }
function svBrandBox(x, y, k, lt) {   // the cookware box, a clean generic box with the brand name
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  cbShape(cbP.rr(-210, -260, 420, 260, 16), '#f4f4f2', { bb: [-260, 0], shade: 10 });
  cbShape(cbP.rr(-210, -260, 420, 70, [16, 16, 0, 0]), '#2b2d33', { flat: true, shade: 0, lw: 5 });
  cbText('WMF', 0, -207, 54, { color: '#fff', stroke: 0 });
  svPan(-70, -110, 0.55, -0.2); svPot(90, -70, 0.45);
  ctx.restore();
}

// ---------------------------------------------------------------- animals
function svBoar(x, y, s = 1, lt = 0, o = {}) {   // a dark bristly boar with tusks; o.run, o.angry, o.flip
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  cbFloorShadow(0, 0, 170, 24, 0.3);
  const ph = o.run ? lt * 14 : 0;
  for (const [lx, p] of [[-90, 0], [-50, Math.PI], [60, Math.PI * 0.5], [100, Math.PI * 1.5]]) { const sw = o.run ? Math.sin(ph + p) * 0.45 : 0; ctx.save(); ctx.translate(lx, -70); ctx.rotate(sw); cbShape(cbP.rr(-16, 0, 32, 74, 10), '#3a2e2a', { bb: [0, 74], shade: 4, lw: 4 }); ctx.restore(); }
  cbShape(cbP.smooth([[-170, -120], [-120, -200], [20, -215], [120, -190], [170, -140], [150, -80], [60, -60], [-120, -60], [-175, -80]]), '#5a4638', { bb: [-215, -60], shade: 12 });
  ctx.save(); ctx.strokeStyle = '#2e2420'; ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { const bx = -110 + i * 26; ctx.beginPath(); ctx.moveTo(bx, -200 - (i % 2) * 6); ctx.lineTo(bx + 6, -232 - (i % 2) * 10); ctx.stroke(); } ctx.restore();   // the mane
  // head + snout
  cbShape(cbP.smooth([[120, -190], [230, -165], [275, -120], [265, -80], [170, -75], [140, -110]]), '#5a4638', { bb: [-190, -75], shade: 8 });
  cbShape(cbP.ell(272, -105, 30, 36), '#c89a8a', { bb: [-140, -70], shade: 5, lw: 4.5 });
  for (const ny of [-115, -95]) { ctx.fillStyle = '#3a2420'; ctx.beginPath(); ctx.ellipse(282, ny, 5, 8, 0, 0, TAU); ctx.fill(); }
  cbShape(cbP.smooth([[236, -82], [262, -120], [250, -78]]), '#fffaf0', { flat: true, shade: 0, lw: 3.5 });   // tusk
  cbShape(cbP.poly([[150, -190], [175, -245], [195, -180]]), '#4a3a30', { flat: true, shade: 0, lw: 4 });   // ear
  cbShape(cbP.ell(205, -150, 13, 13), o.angry ? '#ff4a3a' : '#fff', { flat: true, shade: 0, lw: 3.5 }); ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(208, -150, 6, 0, TAU); ctx.fill();
  if (o.angry) cbLine([[188, -172], [222, -160]], { w: 6 });
  cbLine([[-170, -120], [-205, -140], [-200, -110]], { w: 5, c: '#3a2e2a', curve: true });
  if (o.run) dustPuff(-170, 0, mod(lt * 3, 1), 0, 4);
  ctx.restore();
}
function svRabbit(x, y, s = 1, lt = 0, hopA = 0) {
  ctx.save(); ctx.translate(x, y + hopA); ctx.scale(s, s);
  cbFloorShadow(0, -hopA / s, 70, 14, 0.3);
  cbShape(cbP.ell(0, -60, 70, 56), '#efe6da', { bb: [-116, -4], shade: 8 });
  cbShape(cbP.ell(-60, -40, 22, 22), '#ffffff', { flat: true, shade: 0, lw: 4 });
  cbShape(cbP.ell(52, -112, 44, 40), '#efe6da', { bb: [-152, -72], shade: 6 });
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(52 + sd * 16, -140); ctx.rotate(sd * 0.25 + Math.sin(lt * 5 + sd) * 0.1); cbShape(cbP.ell(0, -50, 14, 52), '#efe6da', { bb: [-100, 0], shade: 4, lw: 4 }); cbShape(cbP.ell(0, -48, 6, 36), '#ffb3c0', { flat: true, shade: 0, line: false }); ctx.restore(); }
  ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(70, -118, 7, 0, TAU); ctx.fill(); ctx.fillStyle = '#ff8fa0'; ctx.beginPath(); ctx.arc(94, -104, 6, 0, TAU); ctx.fill();
  ctx.restore();
}
function svCalf(x, y, s = 1, lt = 0, o = {}) {   // a brown-and-white calf; o.moo opens the mouth
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  cbFloorShadow(0, 0, 160, 24, 0.3);
  for (const lx of [-100, -60, 60, 100]) cbShape(cbP.rr(lx - 15, -130, 30, 130, 10), '#f4ede2', { bb: [-130, 0], shade: 4, lw: 4 });
  for (const lx of [-100, -60, 60, 100]) cbShape(cbP.rr(lx - 17, -20, 34, 22, 6), '#3a2e2a', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.rr(-150, -260, 290, 150, 70), '#f4ede2', { bb: [-260, -110], shade: 10 });
  ctx.save(); ctx.beginPath(); ctx.roundRect(-150, -260, 290, 150, 70); ctx.clip(); for (const [px, py, pr] of [[-80, -220, 50], [40, -150, 44], [110, -240, 34]]) cbShape(cbP.ell(px, py, pr, pr * 0.8), '#9a5a3a', { flat: true, shade: 0, line: false }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-150, -260, 290, 150, 70); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(150, -250); ctx.rotate(o.moo ? -0.25 : Math.sin(lt * 2) * 0.05);
  cbShape(cbP.rr(-40, -70, 120, 130, 50), '#9a5a3a', { bb: [-70, 60], shade: 8 });
  cbShape(cbP.rr(-10, 10, 110, 70, 32), '#f6c8b8', { bb: [10, 80], shade: 4, lw: 4.5 });
  for (const nx of [25, 65]) { ctx.fillStyle = '#7a3a2a'; ctx.beginPath(); ctx.ellipse(nx, 38, 7, 10, 0, 0, TAU); ctx.fill(); }
  if (o.moo) cbShape(cbP.ell(45, 74, 28, 18), '#7a2c2c', { flat: true, shade: 0, lw: 4 });
  for (const sd of [-1, 1]) cbShape(cbP.ell(20 + sd * 70, -50, 40, 16, sd * 0.5), '#9a5a3a', { bb: [-66, -34], shade: 3, lw: 4 });
  cbShape(cbP.ell(5, -20, 12, 14), '#fff', { flat: true, shade: 0, lw: 3.5 }); ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(8, -18, 6, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}
function svGoat(x, y, s = 1, lt = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  cbFloorShadow(0, 0, 120, 20, 0.28);
  const c = o.c || '#f2ece0';
  for (const lx of [-70, -40, 40, 70]) cbShape(cbP.rr(lx - 10, -110, 20, 110, 8), cbTone(c, -0.08), { bb: [-110, 0], shade: 3, lw: 3.5 });
  cbShape(cbP.rr(-110, -200, 210, 110, 50), c, { bb: [-200, -90], shade: 8 });
  const chew = Math.sin(lt * 10) * 3;
  ctx.save(); ctx.translate(100, -190); ctx.rotate(o.eat ? 0.6 : Math.sin(lt * 1.5 + x) * 0.1);
  cbShape(cbP.smooth([[-20, -40], [40, -50], [80, 10], [60, 40 + chew], [10, 30]]), c, { bb: [-50, 40], shade: 5 });
  for (const sd of [0, 1]) cbShape(cbP.smooth([[sd * 14, -42], [-30 + sd * 10, -100], [-14 + sd * 10, -96], [10 + sd * 14, -46]]), '#b8a890', { flat: true, shade: 0, lw: 3 });
  cbShape(cbP.smooth([[50, 30], [62, 74], [70, 30]]), '#d8ccb8', { flat: true, shade: 0, lw: 3 });   // beard
  cbShape(cbP.ell(28, -10, 9, 7), '#ffd84a', { flat: true, shade: 0, lw: 3 }); ctx.fillStyle = CB.line; ctx.fillRect(22, -12, 12, 4);
  ctx.restore();
  ctx.restore();
}
function svWolf(x, y, s = 1, lt = 0, o = {}) {   // a grey wolf; o.howl lifts the head
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s);
  cbFloorShadow(0, 0, 150, 22, 0.3);
  for (const lx of [-90, -60, 60, 90]) cbShape(cbP.rr(lx - 13, -120, 26, 120, 9), '#6d6f76', { bb: [-120, 0], shade: 4, lw: 4 });
  cbShape(cbP.smooth([[-150, -150], [-60, -210], [80, -210], [140, -170], [120, -110], [-120, -105]]), '#8a8c94', { bb: [-210, -105], shade: 10 });
  cbShape(cbP.smooth([[-150, -150], [-230, -190 + Math.sin(lt * 4) * 10], [-210, -140], [-150, -125]]), '#7d7f86', { bb: [-200, -120], shade: 5 });
  ctx.save(); ctx.translate(130, -190); ctx.rotate(o.howl ? -0.9 : 0);
  cbShape(cbP.smooth([[-40, 20], [-20, -40], [40, -50], [120, -10], [110, 20], [30, 40]]), '#8a8c94', { bb: [-50, 40], shade: 6 });
  for (const ex of [-10, 20]) cbShape(cbP.poly([[ex - 14, -34], [ex + 2, -90], [ex + 18, -36]]), '#6d6f76', { flat: true, shade: 0, lw: 3.5 });
  ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(118, -8, 9, 0, TAU); ctx.fill();
  cbShape(cbP.ell(40, -14, 9, 7), '#ffd84a', { flat: true, shade: 0, lw: 3 });
  if (o.howl) cbShape(cbP.ell(100, 22, 16, 10), '#7a2c2c', { flat: true, shade: 0, lw: 3 });
  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------- tools and things
function svAxe(x, y, ang, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); cbShape(cbP.rr(-10, -200, 20, 240, 8), '#a8743f', { bb: [-200, 40], shade: 4, lw: 4 }); cbShape(cbP.smooth([[8, -200], [90, -235], [105, -170], [90, -130], [8, -150]]), '#9aa1ab', { bb: [-235, -130], shade: 6, lw: 4.5 }); cbLine([[96, -225], [100, -140]], { w: 4, c: 'rgba(255,255,255,0.6)' }); ctx.restore(); }
function svSpear(x, y, ang, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); cbShape(cbP.rr(-7, -330, 14, 420, 6), '#9a6a3a', { bb: [-330, 90], shade: 3, lw: 3.5 }); cbShape(cbP.poly([[-18, -330], [0, -400], [18, -330]]), '#b9bec5', { flat: true, shade: 0, lw: 3.5 }); ctx.restore(); }
function svHorn(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cbShape(cbP.smooth([[0, 0], [60, -30], [120, -40], [150, -70], [160, -20], [110, 0], [40, 14]]), '#e8d6a8', { bb: [-70, 14], shade: 5, lw: 4 }); ctx.restore(); }
function svScroll(x, y, w, h, k, draw) {   // an unrolling parchment; draw(cx, cy) inside
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(1, k);
  cbShape(cbP.rr(-w / 2, -h / 2, w, h, 10), '#f2e3bd', { bb: [-h / 2, h / 2], shade: 10 });
  for (const sy of [-1, 1]) cbShape(cbP.rr(-w / 2 - 20, sy * h / 2 - 22, w + 40, 44, 22), '#e2cc98', { bb: [sy * h / 2 - 22, sy * h / 2 + 22], shade: 5 });
  ctx.restore(); if (k > 0.6 && draw) draw(x, y);
}
function svStamp(x, y, s, down) { ctx.save(); ctx.translate(x, y - (1 - down) * 60); ctx.scale(s, s); cbShape(cbP.ell(0, -150, 34, 34), '#7a4a2c', { bb: [-184, -116], shade: 4 }); cbShape(cbP.rr(-12, -130, 24, 80, 6), '#8a5a36', { flat: true, shade: 0, lw: 3.5 }); cbShape(cbP.rr(-60, -54, 120, 54, 8), '#c4553a', { bb: [-54, 0], shade: 5 }); ctx.restore(); }
function svInkMark(x, y, str, k, c = '#c4302a', rot = -0.12, size = 60) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1 + (1 - k) * 0.8, 1 + (1 - k) * 0.8); ctx.globalAlpha = k; const w = cbTextW(str, size) + 50; ctx.lineWidth = 7; ctx.strokeStyle = c; ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.75, w, size * 1.4, 12); ctx.stroke(); cbText(str, 0, size * 0.33, size, { color: c, stroke: 0 }); ctx.restore(); }
function svCaravel(x, y, s = 1, lt = 0) {   // a Portuguese caravel with the red cross sails
  ctx.save(); ctx.translate(x, y + Math.sin(lt * 2) * 8); ctx.rotate(Math.sin(lt * 1.6) * 0.03); ctx.scale(s, s);
  cbShape(cbP.smooth([[-260, -80], [260, -100], [220, 10], [-200, 20]]), '#8a5a36', { bb: [-100, 20], shade: 8 });
  ctx.save(); ctx.strokeStyle = 'rgba(50,25,10,0.45)'; ctx.lineWidth = 3; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-240, -80 + i * 24); ctx.lineTo(240, -96 + i * 24); ctx.stroke(); } ctx.restore();
  for (const [mx, mh] of [[-90, 380], [80, 440]]) { cbShape(cbP.rr(mx - 8, -80 - mh, 16, mh, 5), '#6b4430', { flat: true, shade: 0, lw: 3.5 });
    const sw = 1 + Math.sin(lt * 3 + mx) * 0.04; ctx.save(); ctx.translate(mx, -80 - mh * 0.55); ctx.scale(sw, 1);
    cbShape(cbP.smooth([[-110, -mh * 0.3], [110, -mh * 0.3], [125, mh * 0.2], [-125, mh * 0.2]]), '#fbf5e6', { bb: [-mh * 0.3, mh * 0.2], shade: 8 });
    cbShape(cbP.multi(cbP.rr(-14, -mh * 0.22, 28, mh * 0.36, 3), cbP.rr(-60, -mh * 0.1, 120, 28, 3)), '#d23a33', { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
  cbShape(cbP.poly([[80, -520], [80, -560], [140, -540]]), '#d23a33', { flat: true, shade: 0, lw: 3 });
  ctx.restore();
}
function svSea(y, kind = 'day') { const g = ctx.createLinearGradient(0, y, 0, y + 600); g.addColorStop(0, kind === 'dusk' ? '#3a6a9a' : '#2a8fd0'); g.addColorStop(1, '#6ccdf0'); ctx.fillStyle = g; ctx.fillRect(-700, y, W + 1400, 1200);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let r = 0; r < 6; r++) { ctx.beginPath(); for (let x = -400; x <= W + 400; x += 30) { const yy = y + 30 + r * 70 + Math.sin(x * 0.018 + TT * 2 + r) * 8; x === -400 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); } ctx.restore(); }
function svRiver(y, h, lt, fog = 0) {   // the river Lima: a wide green-blue river with mist
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#4f8fa8'); g.addColorStop(1, '#78b8c8'); ctx.fillStyle = g; ctx.fillRect(-700, y, W + 1400, h);
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let r = 0; r < 5; r++) { const yy = y + 30 + r * h / 5; for (let x = -400 + mod(lt * 60 + r * 90, 240); x < W + 400; x += 240) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.quadraticCurveTo(x + 40, yy - 8, x + 80, yy); ctx.stroke(); } } ctx.restore();
  if (fog > 0) for (let i = 0; i < 7; i++) { const fx = -300 + mod(i * 260 + lt * 40, W + 600), fy = y - 40 + (i % 3) * 60; ctx.save(); ctx.globalAlpha = 0.55 * fog; cbShape(cbP.ell(fx, fy, 260, 70), '#eef3f6', { flat: true, shade: 0, line: false }); ctx.restore(); }
}
function svLime(x, y, s = 1, cut = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (!cut) { cbShape(cbP.ell(0, 0, 110, 90), '#7cc44a', { bb: [-90, 90], shade: 12 }); cbShape(cbP.ell(-40, -40, 22, 12, -0.6), 'rgba(255,255,255,0.5)', { flat: true, shade: 0, line: false }); } else { cbShape(cbP.ell(0, 0, 110, 110), '#6fb43a', { flat: true, shade: 0, lw: 6 }); cbShape(cbP.ell(0, 0, 92, 92), '#e9f6c8', { flat: true, shade: 0, lw: 3 }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ctx.save(); ctx.rotate(a); cbShape(cbP.poly([[0, 0], [-26, -80], [26, -80]]), '#b8e070', { flat: true, shade: 0, lw: 2.5 }); ctx.restore(); } } ctx.restore(); }
function svBigX(x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.08); for (const a of [0.78, -0.78]) { ctx.save(); ctx.rotate(a); cbShape(cbP.rr(-r, -22, r * 2, 44, 22), '#e0403a', { flat: true, shade: 0, lw: 7 }); ctx.restore(); } ctx.restore(); }
function svBoloRei(x, y, s = 1) {   // the Portuguese king cake: a ring with candied fruit and a paper crown on top
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.ell(0, 0, 200, 70), '#f2f2f0', { bb: [-70, 70], shade: 0, lw: 5 });
  cbShape(() => { ctx.ellipse(0, -30, 170, 64, 0, 0, TAU); ctx.moveTo(70, -30); ctx.ellipse(0, -30, 70, 24, 0, 0, TAU, true); }, '#d99a4a', { bb: [-94, 34], shade: 10 });
  const R = RNG('bolo'); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, rr = R.r(95, 140); cbShape(cbP.ell(Math.cos(a) * rr, -40 + Math.sin(a) * rr * 0.36, 14, 10), R.pick(['#e0403a', '#3f9a3a', '#ffd23f', '#ff8a3a']), { flat: true, shade: 0, lw: 2.5 }); }
  ctx.restore();
}
function svCalendarPage(x, y, s, top, big, sub, o = {}) {   // a parchment calendar page
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
  cbShape(cbP.rr(-170, -200, 340, 400, 18), '#fbf3df', { bb: [-200, 200], shade: 10 });
  cbShape(cbP.rr(-170, -200, 340, 100, [18, 18, 0, 0]), o.c || '#c4302a', { flat: true, shade: 0, lw: 5 });
  for (const rx of [-100, 100]) cbShape(cbP.rr(rx - 10, -226, 20, 50, 8), '#6a6e76', { flat: true, shade: 0, lw: 3.5 });
  cbText(top, 0, -132, 48, { color: '#fff', stroke: 0 }); cbText(big, 0, 70, 190, { color: CB.line, stroke: 0 }); if (sub) cbText(sub, 0, 160, 36, { color: '#8a6a50', stroke: 0, weight: 800 });
  if (o.circle) { ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#e0403a'; ctx.beginPath(); ctx.ellipse(0, 10, 150, 120, 0, -1.6, -1.6 + TAU * o.circle); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
function svStarBig(x, y, r, lt) { cbGlow(x, y, r * 4, '#fff2a8', 0.6); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(lt) * 0.05); cbStar(0, 0, r, '#ffd84a'); ctx.restore(); for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(x, y); ctx.rotate(i * Math.PI / 2 + 0.785); ctx.globalAlpha = 0.6; cbShape(cbP.poly([[0, -r * 0.3], [r * 2.2, 0], [0, r * 0.3]]), '#fff6c8', { flat: true, shade: 0, line: false }); ctx.restore(); } }
function svManger(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd * 0.3); cbShape(cbP.rr(-12, -10, 24, 140, 6), '#8a5a36', { bb: [-10, 130], shade: 3, lw: 4 }); ctx.restore(); } cbShape(cbP.poly([[-170, -60], [170, -60], [130, 40], [-130, 40]]), '#a8743f', { bb: [-60, 40], shade: 8 }); for (let i = 0; i < 12; i++) cbLine([[-150 + i * 26, -60], [-140 + i * 26 + Math.sin(i) * 10, -95]], { w: 5, c: '#e8c14a' }); ctx.restore(); }
function svCrowdDot(x, y, s, i) {   // a small, simplified villager for the big crowd shots
  const C = ['#c4553a', '#2f6fb3', '#3f8f5a', '#e0a42a', '#8a5aa8', '#d84a5a'], S = [CB.skin.light, CB.skin.tan, CB.skin.brown, CB.skin.dark], Hh = [CB.hair.brown, CB.hair.black, CB.hair.auburn, CB.hair.blond];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cbShape(cbP.smooth([[-46, -150], [46, -150], [64, 0], [-64, 0]]), C[i % C.length], { bb: [-150, 0], shade: 6, lw: 4 });
  cbShape(cbP.ell(0, -190, 44, 42), S[i % 4], { bb: [-232, -148], shade: 5, lw: 4 });
  cbShape(cbP.smooth([[-44, -192], [-40, -230], [0, -240], [40, -230], [44, -192], [20, -214], [-20, -214]]), Hh[(i * 3) % 4], { flat: true, shade: 0, lw: 3.5 });
  for (const sd of [-1, 1]) { ctx.fillStyle = CB.line; ctx.beginPath(); ctx.arc(sd * 14, -188, 4.5, 0, TAU); ctx.fill(); }
  cbLine([[-10, -170], [0, -164], [10, -170]], { w: 3.5, curve: true });
  ctx.restore();
}
// the -ES = FILHO DE stamp graphic
function svBigSuffix(x, y, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.05);
  cbShape(cbP.rr(-330, -120, 660, 240, 40), '#fffaf0', { bb: [-120, 120], shade: 10, lw: 8 });
  ctx.font = `150px Lilita, ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = CB.line; ctx.strokeText('-ES', -150, 55); ctx.fillStyle = '#ff9f2e'; ctx.fillText('-ES', -150, 55);
  cbText('=', 20, 40, 110, { color: CB.line, stroke: 0 }); cbText('FILHO', 190, 10, 70, { color: '#2f6fb3', stroke: 0 }); cbText('DE', 190, 80, 70, { color: '#2f6fb3', stroke: 0 });
  ctx.restore(); }

function svHangSign(cx, y, name, sub, k = 1, o = {}) {
  if (k <= 0) return;
  const w = Math.max(o.w || 0, 420, cbTextW(name, 84) + 110, sub ? cbTextW(sub, 46) + 120 : 0), h = sub ? 190 : 150;
  const sw = Math.sin(TT * 2.2 + (o.seed || 0)) * 0.035 + (1 - k) * 0.5;
  ctx.save(); ctx.translate(cx, -60); ctx.rotate(sw);
  for (const sx of [-1, 1]) { ctx.save(); ctx.strokeStyle = '#2e2a2a'; ctx.lineWidth = 7; ctx.setLineDash([16, 8]); ctx.beginPath(); ctx.moveTo(sx * w * 0.34, -200); ctx.lineTo(sx * w * 0.34, y + 60 - (1 - k) * 400 + 6); ctx.stroke(); ctx.restore(); }
  ctx.translate(0, y + 60 - (1 - k) * 400); svBoard(name, sub, w, h, o, 0);
  ctx.restore();
}
