// =====================================================================
//  BODY of «Sobrenomes 5» — the same height as before, better made: every arm and leg is ONE continuous shape
//  (shoulder → bicep → soft elbow → forearm → slim wrist; hip → thigh → knee → calf → ankle), never two sticks
//  joined by a ball. Sleeves follow the arm with a cuff band and an elbow crease; hands have a palm, a thumb and
//  fingers (open, waving or a closed fist when they hold something). This svHuman replaces props-sobrenomes.js's.
// =====================================================================
// a tapered limb along the joints J ([[x,y],...]) with half-widths Wd at each joint; Chaikin-smoothed so the bends
// are round; returns a closed path (cbP style)
function s5Limb(J, Wd, o = {}) {   // samples (x, y, half-width) every few px, Chaikin-smoothed: a union of discs has no spikes at sharp elbows
  let P = [], Wp = [];
  for (let i = 0; i < J.length - 1; i++) { const n = Math.max(4, Math.ceil(Math.hypot(J[i + 1][0] - J[i][0], J[i + 1][1] - J[i][1]) / 4)); for (let k = 0; k < n; k++) { const u = k / n; P.push([lerp(J[i][0], J[i + 1][0], u), lerp(J[i][1], J[i + 1][1], u)]); Wp.push(lerp(Wd[i], Wd[i + 1], u) + (o.bulge && o.bulge[i] ? o.bulge[i] * Math.sin(u * Math.PI) : 0)); } }
  P.push(J[J.length - 1]); Wp.push(Wd[Wd.length - 1]);
  for (let it = 0; it < 3; it++) { const Q = [P[0]], V = [Wp[0]]; for (let i = 0; i < P.length - 1; i++) { Q.push([P[i][0] * 0.75 + P[i + 1][0] * 0.25, P[i][1] * 0.75 + P[i + 1][1] * 0.25]); V.push(Wp[i] * 0.75 + Wp[i + 1] * 0.25); } Q.push(P[P.length - 1]); V.push(Wp[Wp.length - 1]); P = Q; Wp = V; }
  const path = (dr = 0) => () => { for (let i = 0; i < P.length; i++) { ctx.moveTo(P[i][0] + Wp[i] + dr, P[i][1]); ctx.arc(P[i][0], P[i][1], Math.max(1, Wp[i] + dr), 0, TAU); } };
  return { P, Wp, path };
}
// draw a limb: the ink outline as a fatter union underneath, then the body (gradient + cel shadow + rim) without a line
function s5Shape(L, fill, o = {}) {
  const lw = o.lw ?? CB.lw, sh = o.shade ?? 8;
  ctx.save(); ctx.beginPath(); L.path(lw / 2)(); ctx.fillStyle = o.line || CB.line; ctx.fill(); ctx.restore();   // ink outline
  ctx.save(); ctx.beginPath(); L.path(0)(); ctx.clip();
  ctx.fillStyle = cbTone(fill, -0.2); ctx.fillRect(-5e3, -5e3, 1e4, 1e4);   // cel shadow everywhere…
  let g = fill; if (o.bb) { g = ctx.createLinearGradient(0, o.bb[0], 0, o.bb[1]); g.addColorStop(0, cbTone(fill, 0.1)); g.addColorStop(1, cbTone(fill, -0.08)); }
  ctx.save(); ctx.translate(-sh, -sh * 0.9); ctx.beginPath(); L.path(0)(); ctx.fillStyle = g; ctx.fill(); ctx.restore();   // …except where the shifted body covers it
  if (sh) { ctx.save(); ctx.globalAlpha = 0.45; ctx.translate(-L.Wp[0] * 0.45, -L.Wp[0] * 0.4); ctx.beginPath(); for (let i = 0; i < L.P.length; i += 2) { const r = L.Wp[i] * 0.28; ctx.moveTo(L.P[i][0] + r, L.P[i][1]); ctx.arc(L.P[i][0], L.P[i][1], r, 0, TAU); } ctx.fillStyle = cbTone(fill, 0.32); ctx.fill(); ctx.restore(); }   // rim light streak
  ctx.restore();
}
// a point at fraction u (0..1, by length) along the joints, with the direction there
function s5At(J, u) { const seg = []; let tot = 0; for (let i = 0; i < J.length - 1; i++) { const l = Math.hypot(J[i + 1][0] - J[i][0], J[i + 1][1] - J[i][1]); seg.push(l); tot += l; }
  let d = u * tot; for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const k = Math.min(1, d / seg[i]); return { x: lerp(J[i][0], J[i + 1][0], k), y: lerp(J[i][1], J[i + 1][1], k), a: Math.atan2(J[i + 1][1] - J[i][1], J[i + 1][0] - J[i][0]), seg: i }; } d -= seg[i]; } }
// the joints cut at fraction u (the part of the limb a sleeve covers)
function s5Cut(J, u) { const p = s5At(J, u), out = J.slice(0, p.seg + 1); out.push([p.x, p.y]); return out; }
// a hand at the wrist (x, y), pointing along ang; kind 'open' | 'fist' | 'wave'; sd = which side the thumb is on
function s5Hand(x, y, ang, skin, kind, sd, lt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang - Math.PI / 2);   // local +y = out of the wrist
  const lw = 4, dk = cbTone(skin, -0.25);
  if (kind === 'fist') {
    cbShape(cbP.smooth([[-19, -4], [19, -4], [24, 14], [22, 36], [10, 44], [-10, 44], [-22, 36], [-24, 14]]), skin, { bb: [-4, 44], shade: 4, lw });
    for (let k = 0; k < 3; k++) cbLine([[-14 + k * 12, 30], [-12 + k * 12, 42]], { w: 2.5, c: dk });
    cbShape(cbP.smooth([[sd * 18, 4], [sd * 28, 14], [sd * 20, 30], [sd * 6, 30], [sd * 10, 16]]), skin, { flat: true, shade: 0, lw: 3.5 });
  } else {
    const spread = kind === 'wave' ? 0.18 + 0.06 * Math.sin(lt * 14) : 0.07;
    // fingers first (behind the palm's edge), then the palm and the thumb
    for (let k = 0; k < 4; k++) { const a = (k - 1.5) * spread, len = [26, 31, 30, 24][k], bx = (k - 1.5) * 9.5; ctx.save(); ctx.translate(bx, 26); ctx.rotate(-a); cbShape(cbP.rr(-5.2, -4, 10.4, len, 5.2), skin, { flat: true, shade: 0, lw: 3.2 }); ctx.restore(); }
    cbShape(cbP.smooth([[-18, -6], [18, -6], [22, 12], [19, 30], [0, 34], [-19, 30], [-22, 12]]), skin, { bb: [-6, 34], shade: 3, lw });
    ctx.save(); ctx.translate(sd * 17, 6); ctx.rotate(sd * (0.75 + spread)); cbShape(cbP.rr(-6, -2, 12, 26, 6), skin, { flat: true, shade: 0, lw: 3.2 }); ctx.restore();
    cbLine([[-8, 16], [6, 20]], { w: 2, c: dk });
  }
  ctx.restore();
}
function svHumanCore(x, y, s, P) {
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
    if (!long || P.walk) {   // one continuous trouser leg: hip → thigh → round knee → calf → ankle
      const J = [[hx - sd * 4, hipY - 18], [kx, ky], [ax, ay - 14]];
      s5Shape(s5Limb(J, [B.limb + 9, B.limb + 3, B.limb - 1], { bulge: [3, 3] }), pants, { bb: [hipY, ay], shade: 7 });
      const kp = s5At(J, 0.5); ctx.save(); ctx.globalAlpha = 0.35; cbLine([[kp.x - 10, kp.y - 4], [kp.x + 8, kp.y + 4]], { w: 3, c: cbTone(pants, -0.4) }); ctx.restore();
      s5Shape(s5Limb([[ax, ay - 46], [ax, ay - 20]], [B.limb + 1, B.limb + 2]), cbTone(pants, -0.12), { flat: true, shade: 0, lw: 3.5 });
    }
    // boot: a rounded wedge pointing to the front-ish (toward the side)
    cbShape(cbP.smooth([[ax - 26, ay - 34], [ax + 18, ay - 36], [ax + 22, ay - 10], [ax + 46 * (sd > 0 ? 1 : 0.6), ay - 4], [ax + 40, ay + 6], [ax - 30, ay + 6]]), boots, { bb: [ay - 36, ay + 6], shade: 5, lw: 4.5 });
    cbLine([[ax - 24, ay - 22], [ax + 16, ay - 24]], { w: 3, c: cbTone(boots, 0.35) });
  }
  // ---- cape behind
  if (cl.cape) { const sw = Math.sin(lt * 3 + key.length) * 10 + (P.walk ? -30 : 0) + (P._sw || 0) * 70 - (P._lift || 0) * 20;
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
  const shortSl = cl.sleeve && cl.sleeve === skin;
  const drawArm = (sd) => {
    const A = armPts(sd), J = [[A.sx - sd * 6, A.sy - 10], [A.ex, A.ey], [A.hx, A.hy]];
    const pose = arms[sd < 0 ? 0 : 1], fist = pose === 'hold' || pose === 'cross' || (sd > 0 ? !!P.hold : !!P.holdL) || P.fist || (P._fist && P._fist[sd < 0 ? 0 : 1]);
    // the bare arm: a deltoid at the top, a bicep, a soft elbow, the forearm that thins to the wrist
    s5Shape(s5Limb(J, [B.limb + 6, B.limb - 3, B.limb - 8], { bulge: [3, 4] }), skin, { bb: [A.sy - 30, A.hy + 30], shade: 6 });
    if (cl.type === 'armor') {   // a mail sleeve to the elbow + a leather bracer
      s5Shape(s5Limb(s5Cut(J, 0.5), [B.limb + 10, B.limb + 4]), '#c9cdd3', { bb: [A.sy - 30, A.ey + 30], shade: 7 });
      const w = s5At(J, 0.86); ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(w.a); cbShape(cbP.rr(-26, -B.limb + 4, 46, (B.limb - 4) * 2, 6), '#7a4a2c', { flat: true, shade: 0, lw: 3.5 }); ctx.restore();
    } else {
      const reach = shortSl ? 0.34 : 0.86, SJ = s5Cut(J, reach);
      s5Shape(s5Limb(SJ, shortSl ? [B.limb + 11, B.limb + 8] : [B.limb + 11, B.limb + 3, B.limb + 1], { bulge: [5, 3] }), sleeve, { bb: [A.sy - 30, A.hy + 30], shade: 8 });
      const c = s5At(J, reach);   // the cuff: a band a little wider than the sleeve, in the trim colour
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.a); cbShape(cbP.rr(-16, -(B.limb + 5), 22, (B.limb + 5) * 2, 7), cl.trim || cbTone(sleeve, -0.15), { flat: true, shade: 0, lw: 4 }); ctx.restore();
      if (!shortSl) { const e = s5At(J, 0.5); ctx.save(); ctx.globalAlpha = 0.45; ctx.translate(e.x, e.y); ctx.rotate(e.a); cbLine([[-14, -8], [0, -2], [12, -9]], { w: 3, c: cbTone(sleeve, -0.45), curve: true }); cbLine([[-30, 10], [-14, 14]], { w: 2.5, c: cbTone(sleeve, -0.35) }); ctx.restore(); }
    }
    const wr = s5At(J, 0.995);
    s5Hand(A.hx, A.hy, wr.a, skin, fist ? 'fist' : (P._wave ? (P._wave[sd < 0 ? 0 : 1] ? 'wave' : 'open') : (pose === 'wave' || pose === 'cheer' || pose === 'up' ? 'wave' : 'open')), sd > 0 ? -1 : 1, lt);
    A.hx += Math.cos(wr.a) * 20; A.hy += Math.sin(wr.a) * 20;   // holds sit in the palm
    return A;
  };
  const front = (sd) => { if (P._front) return P._front[sd < 0 ? 0 : 1]; const p = arms[sd < 0 ? 0 : 1]; return p === 'hold' || p === 'cross' || p === 'hip'; };
  const backSides = [-1, 1].filter((sd) => !front(sd)), frontSides = [-1, 1].filter((sd) => front(sd));
  const hands = {};
  for (const sd of backSides) hands[sd] = drawArm(sd);
  // ---- torso / clothes
  const hem = long ? -20 : hipY + 110, hw = long ? 132 : 104;
  const HEM_SW = (P._sw || 0) * (long ? 34 : 14) + Math.sin(lt * 2.3 + key.length) * (long ? 6 : 2), HEM_LIFT = (P._lift || 0) * (long ? 22 : 8);
  const body = cbP.smooth([[-B.sh, shY + 14], [-B.sh + 16, shY], [B.sh - 16, shY], [B.sh, shY + 14], [B.sh - 6, hipY - 40], [hw + HEM_SW, hem - HEM_LIFT], [HEM_SW * 0.7, hem + 10 - HEM_LIFT * 0.5], [-hw + HEM_SW, hem - HEM_LIFT], [-B.sh + 6, hipY - 40]]);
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
    if (cl.vest) {   // a work vest / waistcoat: two front panels open at the middle, a reflective stripe, a name badge
      for (const sd of [-1, 1]) cbShape(cbP.smooth([[sd * 26, shY + 6], [sd * (B.sh - 8), shY + 8], [sd * (B.sh + 4), shY + 60], [sd * (B.sh - 2), hipY + 70], [sd * 22, hipY + 78], [sd * 18, shY + 70]]), cl.vest, { bb: [shY, hipY + 78], shade: 8 });
      if (cl.stripe) for (const sd of [-1, 1]) { ctx.save(); ctx.globalAlpha = 0.95; cbShape(cbP.rr(sd > 0 ? 26 : -B.sh + 2, hipY - 10, B.sh - 28, 18, 4), cl.stripe, { flat: true, shade: 0, lw: 3 }); ctx.restore(); }
    }
    if (cl.pocket) {   // a hoodie's kangaroo pocket and drawstrings
      cbShape(cbP.smooth([[-62, hipY + 8], [62, hipY + 8], [74, hipY + 82], [-74, hipY + 82]]), cbTone(cl.color, -0.07), { bb: [hipY, hipY + 82], shade: 4, lw: 4 });
      for (const sd of [-1, 1]) { cbLine([[sd * 16, shY + 46], [sd * 20 + Math.sin(lt * 3 + sd) * 3, shY + 128]], { w: 5, c: cl.strings || '#ffffff' }); cbShape(cbP.ell(sd * 20 + Math.sin(lt * 3 + sd) * 3, shY + 134, 6, 9), cl.strings || '#ffffff', { flat: true, shade: 0, lw: 2.5 }); }
    }
    if (cl.print) { ctx.save(); ctx.globalAlpha = 0.9; cbText(cl.print, 0, shY + 118, 34, { color: cl.printC || '#ffffff', stroke: 6 }); ctx.restore(); }
    if (cl.badge) {   // a name badge on the chest
      const bx = -B.sh + 40, by2 = shY + 70;
      cbShape(cbP.rr(bx - 4, by2 - 4, 92, 54, 8), '#ffffff', { flat: true, shade: 0, lw: 3.5 });
      cbShape(cbP.rr(bx - 4, by2 - 4, 92, 16, [8, 8, 0, 0]), cl.badgeC || '#e0403a', { flat: true, shade: 0, lw: 0, line: false });
      cbText(cl.badge, bx + 42, by2 + 40, 20, { color: CB.line, stroke: 0, weight: 900 });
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
  HAIR_SW = P._sw || 0; HAIR_LIFT = P._lift || 0;
  ctx.save(); ctx.translate(0, neckY); ctx.rotate(P._tilt || 0); ctx.translate(0, -neckY);
  cbHead(0, headY, B.head, head);
  svHat(P.hat, 0, headY, B.head, P);
  if (P.headset) kjHeadset(0, headY, B.head, P.headset);
  if (P.sweat) kjSweat(0, headY, B.head, P.sweat, lt);
  ctx.restore(); HAIR_SW = 0; HAIR_LIFT = 0;
  for (const sd of frontSides) hands[sd] = drawArm(sd);
  if (P.hold) { const A = hands[1] || armPts(1); ctx.save(); P.hold(A.hx, A.hy, A); ctx.restore(); }
  if (P.holdL) { const A = hands[-1] || armPts(-1); ctx.save(); P.holdL(A.hx, A.hy, A); ctx.restore(); }
  const m = ctx.getTransform();
  ctx.restore();
  const r = B.head * s;
  return { head: [x + (P.flip ? 0 : 0), y + (headY + (P.jump || 0) + bob) * s], r, top: y + (headY - B.head * 1.2) * s, hand: (sd = 1) => { const A = hands[sd] || armPts(sd); return [m.a * A.hx + m.c * A.hy + m.e, m.b * A.hx + m.d * A.hy + m.f]; } };
}
