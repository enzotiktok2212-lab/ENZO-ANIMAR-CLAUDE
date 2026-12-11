// =====================================================================
//  CAMERA of «Nomes 1» — the camera TRAVELS THROUGH every scene instead of sitting on a flat shot.
//  Sets and scenes draw in depth layers with pl(k, fn): k = 1 is the plane of the characters, k < 1 is farther away
//  (sky 0.1, mountains 0.3, houses 0.6), k > 1 is in front of the camera (leaves, posts, a table edge: 1.4–2.2).
//  Each scene names a move (SCENE_CAM[sc].mv); while it runs, every layer shifts/scales by its own amount, so the
//  near things sweep past, the far ones barely move: real parallax, a change of perspective inside the shot.
//    trackR / trackL  — a dolly travelling along the place (everything slides, the depths at different speeds)
//    orbitR / orbitL  — an arc around the subject: the subject holds, the background and the foreground go opposite ways
//    craneDown / craneUp — the camera rises or descends through the layers
//    dollyIn / dollyOut — a push in (out) where the near layers grow faster than the far ones
//    pushThru         — a strong push THROUGH the foreground (posts, leaves, a doorway) into the place
// =====================================================================
const PLX0 = { px: 0, py: 0, r: 1, fx: 540, fy: 960 };
let PLX = PLX0;
function pl(k, fn) {   // draw fn as a layer at depth k
  if (PLX === PLX0 || (PLX.px === 0 && PLX.py === 0 && PLX.r === 1)) { fn(); return; }
  ctx.save();
  const s = Math.pow(PLX.r, k - 1);
  ctx.translate(PLX.fx, PLX.fy); ctx.scale(s, s); ctx.translate(-PLX.fx, -PLX.fy);
  ctx.translate(PLX.px * (1 - k), PLX.py * (1 - k));
  fn(); ctx.restore();
}
const N1_MOVES = ['orbitR', 'trackL', 'dollyIn', 'craneDown', 'orbitL', 'trackR', 'pushThru', 'craneUp', 'dollyOut'];
// shotCam replaces the one in timeline.js: auto-framing on the focus heads + the travelling move
function shotCam(i, t) {
  const [t0, sc, p] = SHOT_LIST[i], t1 = ERA_LIST[i][1], c = SCENE_CAM[sc] || {};
  if (c.fixed) { PLX = PLX0; return { z: 1, p: [540, 960], to: [540, 960], rot: 0 }; }
  const u = EZ.io(clamp((t - t0) / Math.max(0.1, t1 - t0)));
  let z = (c.z1 ?? 1.0) * 1.22, rot = 0, dx = 0, dy = 0;
  const A = aimShot(i);
  let f = [540, 960], to = [540, 960];
  if (A) {
    const lim = (BOT_Y - TOP_Y) / (2.6 * A.r * MOVE_K); if (z > lim) z = Math.max(0.55, lim);
    const R = A.r * z * MOVE_K;
    let ty = Math.max(c.ty ?? 900, TOP_Y + 1.35 * R);
    if (ty + 1.25 * R > BOT_Y) ty = BOT_Y - 1.25 * R;
    f = [A.x, A.y]; to = [540, ty];
  }
  const mv = c.mv || N1_MOVES[i % N1_MOVES.length], amt = c.amt ?? 1;
  let px = 0, py = 0, r = 1;
  switch (mv) {
    case 'trackR': dx = (110 - 220 * u) * amt; px = -dx / z * 1.6; break;
    case 'trackL': dx = (-110 + 220 * u) * amt; px = -dx / z * 1.6; break;
    case 'orbitR': dx = (24 - 48 * u) * amt; px = (-260 + 520 * u) * amt; rot = (0.015 - 0.03 * u) * amt; break;
    case 'orbitL': dx = (-24 + 48 * u) * amt; px = (260 - 520 * u) * amt; rot = (-0.015 + 0.03 * u) * amt; break;
    case 'craneDown': dy = (70 - 140 * u) * amt; py = (-260 + 520 * u) * amt; break;
    case 'craneUp': dy = (-70 + 140 * u) * amt; py = (260 - 520 * u) * amt; break;
    case 'dollyIn': r = 1 + 0.2 * u * amt; z *= r; break;
    case 'dollyOut': r = 1.2 - 0.2 * u * amt; z *= r; break;
    case 'pushThru': r = 1 + 0.42 * EZ.i2(clamp((t - t0) / Math.max(0.1, t1 - t0))) * amt; z *= r; break;
  }
  if (i === 0) { const k = EZ.o3(clamp(t / 0.3)); z *= 0.45 + 0.55 * k; rot += 0.12 * (1 - k); }   // the very first frame: a fast punch-in zoom
  PLX = { px, py, r, fx: f[0], fy: f[1] };
  return { z, p: f, to: [to[0] + dx, to[1] + dy], rot };
}
// drawShot replaces render.js's: the same, plus the parallax state set for the shot being drawn
function drawShot(i, target, t) {
  const saved = ctx, keepT = TT, keepE = E0; ctx = target.getContext('2d');
  TT = Math.max(t, SHOT_LIST[i][0]); E0 = SHOT_LIST[i][0];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#fff7ea'; ctx.fillRect(0, 0, W, H);
  const c = shotCam(i, TT);
  ctx.translate(c.to[0], c.to[1]); ctx.rotate(c.rot); ctx.scale(c.z, c.z); ctx.translate(-c.p[0], -c.p[1]);
  DEFER = []; ERA_LIST[i][2](); const q = DEFER; DEFER = null; PLX = PLX0;
  ctx.setTransform(1, 0, 0, 1, 0, 0); q.forEach((f) => f());
  ctx.restore(); ctx = saved; TT = keepT; E0 = keepE;
}
// a scene not written yet shows a placeholder card instead of breaking the build
for (const [, sc] of BEAT_WORDS) if (!SCENES[sc]) scene(sc, { fixed: true }, (p, lt) => { s5Grad(['#444', '#666', '#888']); cbText(sc, 540, 960, 80, { color: '#fff' }); });
// the series tag: «NOME #n»
function drawTag() {
  const sc = SHOT_LIST[shotIdx(TT)][1], n = BADGE[sc]; if (!n) return;
  const str = 'NOME #' + n, size = 40, w = cbTextW(str, size) + 70, x = (W - w) / 2, y = 250;
  ctx.save(); cbShape(cbP.rr(x, y, w, 66, 33), '#2b2b30', { flat: true, shade: 0, lw: 6 }); cbText(str, W / 2, y + 47, size, { color: '#ffd23f', stroke: 0 }); ctx.restore();
}
