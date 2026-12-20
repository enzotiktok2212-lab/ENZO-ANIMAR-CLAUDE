// =====================================================================
//  ENGINE of «Nomes 2» — the sobrenomes style (a cut every 1.5–3 s, each shot with its own framing and camera move,
//  a transition on every cut) plus CHARACTER PHYSICS, deterministic for any frame:
//   • before a shot's frame is drawn, the same shot is "recorded" at 5 earlier instants (pose only, nothing drawn):
//     every character's arm angles, lean and position; the frame then draws each character with the
//     low-pass-filtered pose (a weighted kernel over ~0.27 s) — poses EASE into each other instead of snapping;
//   • the character's velocity (from those samples) drives the secondary motion: hair, skirts/robes and capes swing
//     back against the movement and lift on a jump, the head tilts a little behind the body.
//  Characters are matched between samples by their drawing order inside the shot (stable) and their key.
// =====================================================================
function pl(k, fn) { fn(); }   // the scenes were written in depth layers; in this style the camera frames the whole shot
const PLX0 = {}; let PLX = PLX0;
let HAIR_SW = 0, HAIR_LIFT = 0;
let PH_MODE = 0, PH_ORD = 0, PH_REC = null, PH_HIST = null;
const PH_D = [0.04, 0.08, 0.13, 0.19, 0.27], PH_W = [0.27, 0.23, 0.19, 0.14, 0.1, 0.07];
const phFront = (p) => p === 'hold' || p === 'cross' || p === 'hip';
const phWave = (p) => p === 'wave' || p === 'cheer' || p === 'up';
function svHuman(x, y, s, P) {
  const ord = PH_ORD++, arms = P.arms || ['down', 'down'];
  const cur = { a: svArmPose(arms[0], -1, TT), b: svArmPose(arms[1], 1, TT), lean: P.lean || 0, x, y: y + (P.jump || 0) * s, k: P.key || 'h' };
  if (PH_MODE === 1) { PH_REC[ord] = cur; const r = SV_B.head * s; return { head: [x, y - 640 * s], r, top: y - 740 * s, hand: () => [x, y - 420 * s] }; }
  let Q = P;
  if (PH_HIST) {
    let wsum = PH_W[0], a0 = cur.a[0] * PH_W[0], a1 = cur.a[1] * PH_W[0], b0 = cur.b[0] * PH_W[0], b1 = cur.b[1] * PH_W[0], ln = cur.lean * PH_W[0];
    const H = PH_HIST.map((h) => (h && h[ord] && h[ord].k === cur.k ? h[ord] : null));
    H.forEach((h, i) => { if (!h) return; const w = PH_W[i + 1]; wsum += w; a0 += h.a[0] * w; a1 += h.a[1] * w; b0 += h.b[0] * w; b1 += h.b[1] * w; ln += h.lean * w; });
    // velocity over the last ~0.1 s and the 0.1 s before (screen units / s)
    const h1 = H[1], h3 = H[3];
    const vx = h1 ? (cur.x - h1.x) / PH_D[1] : 0, vy = h1 ? (cur.y - h1.y) / PH_D[1] : 0;
    const vx2 = h1 && h3 ? (h1.x - h3.x) / (PH_D[3] - PH_D[1]) : vx;
    const lag = 0.6 * vx + 0.4 * vx2;
    const sw = clamp(-lag / 520, -1, 1) * 0.9 + Math.sin(TT * 1.9 + cur.k.length * 1.7) * 0.06 - (ln / wsum) * 1.2;
    const lift = clamp(vy / 700, -1, 1);
    Q = { ...P, arms: [[a0 / wsum, a1 / wsum], [b0 / wsum, b1 / wsum]], lean: ln / wsum,
      _front: [phFront(arms[0]), phFront(arms[1])], _fist: [arms[0] === 'hold' || arms[0] === 'cross', arms[1] === 'hold' || arms[1] === 'cross'], _wave: [phWave(arms[0]), phWave(arms[1])],
      _sw: sw, _lift: lift, _tilt: Math.sin(TT * 1.3 + cur.k.length) * 0.025 - sw * 0.06 + (P.tilt || 0) };
  }
  return svHumanCore(x, y, s, Q);
}
// long hair falls past the shoulders and SWINGS (HAIR_SW) / lifts (HAIR_LIFT); buns bounce; curls squash
function cbHairBack(x, y, r, h) {
  const c = h.color, sw = HAIR_SW, lf = HAIR_LIFT;
  if (h.style === 'curly') { const pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; pts.push([x + Math.cos(a) * r * 1.38 + sw * r * 0.06 * (Math.sin(a) + 1), y + Math.sin(a) * r * 1.22 * (1 - lf * 0.05) - r * 0.05]); } cbShape(cbP.multi(cbP.ell(x, y - r * 0.05, r * 1.3, r * 1.18), ...pts.map(([px, py]) => cbP.ell(px, py, r * 0.36, r * 0.34))), c, { bb: [y - r * 1.5, y + r], shade: 12, outer: true }); }
  else if (h.style === 'long') {
    const dx = sw * r * 0.5, dy = -lf * r * 0.3, L = r * 1.45;
    cbShape(cbP.smooth([[x - r * 1.0, y - r * 0.6], [x - r * 0.4, y - r * 1.12], [x + r * 0.4, y - r * 1.12], [x + r * 1.0, y - r * 0.6], [x + r * 1.12 + dx * 0.4, y + r * 0.3], [x + r * 1.05 + dx, y + L + dy], [x + r * 0.55 + dx * 1.1, y + L + r * 0.12 + dy], [x + dx * 1.1, y + L + dy - r * 0.02], [x - r * 0.55 + dx * 1.1, y + L + r * 0.12 + dy], [x - r * 1.05 + dx, y + L + dy], [x - r * 1.12 + dx * 0.4, y + r * 0.3]]), c, { bb: [y - r, y + L], shade: 10 });
    // Mia: open the hair in the middle so the dark mass under the chin does not read as a beard
    if (h.neck) { const nw = r * 0.62, ny = y + r * 0.55; cbShape(cbP.smooth([[x - r * 0.42, ny], [x + r * 0.42, ny], [x + nw * 0.95 + dx * 0.6, y + L + dy - r * 0.05], [x - nw * 0.95 + dx * 0.6, y + L + dy - r * 0.05]]), cbTone(h.neck, -0.1), { bb: [ny, y + L], shade: 6 }); }
    ctx.save(); ctx.globalAlpha = 0.35; for (const k of [-0.6, 0, 0.6]) cbLine([[x + k * r, y + r * 0.4], [x + k * r * 1.05 + dx * 0.9, y + L - r * 0.1 + dy]], { w: 3, c: cbTone(c, -0.35), curve: true }); ctx.restore();
  }
  else if (h.style === 'bun') cbShape(cbP.rr(x - r * 1.08, y - r * 0.7, r * 2.16, r * 1.3, r * 0.7), c, { bb: [y - r, y + r], shade: 10 });
  if (h.style === 'bun') cbShape(cbP.ell(x + sw * r * 0.08, y - r * 1.12 + lf * r * 0.1, r * 0.42, r * 0.36 * (1 + lf * 0.08)), c, { bb: [y - r * 1.5, y - r * 0.8], shade: 8 });
  if (h.style === 'grey-bun') cbShape(cbP.ell(x, y - r * 1.1, r * 0.4, r * 0.34), c, { bb: [y - r * 1.5, y - r * 0.8], shade: 8 });
}
// record the poses of shot i at time tt (nothing is drawn: a 2×2 canvas, characters return early)
let phCv = null;
function phRecord(i, tt) {
  if (!phCv) { phCv = document.createElement('canvas'); phCv.width = 2; phCv.height = 2; }
  const saved = ctx, kT = TT, kE = E0, kD = DEFER, kF = globalThis.FOCUS, kO = PH_ORD;
  ctx = phCv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = tt; E0 = SHOT_LIST[i][0]; DEFER = []; globalThis.FOCUS = null;
  PH_MODE = 1; PH_REC = []; PH_ORD = 0;
  try { ERA_LIST[i][2](); } catch (e) { /* the real frame shows errors */ }
  const R = PH_REC; PH_MODE = 0; PH_REC = null; PH_ORD = kO;
  ctx = saved; TT = kT; E0 = kE; DEFER = kD; globalThis.FOCUS = kF; return R;
}
// drawShot replaces render.js's: the same, plus the pose history of the shot for the physics
function drawShot(i, target, t) {
  const T0 = SHOT_LIST[i][0], tc = Math.max(t, T0);
  const hist = PH_D.map((d) => phRecord(i, Math.max(T0, tc - d)));
  const saved = ctx, keepT = TT, keepE = E0; ctx = target.getContext('2d');
  TT = tc; E0 = T0;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#fff7ea'; ctx.fillRect(0, 0, W, H);
  const c = shotCam(i, TT);
  ctx.translate(c.to[0], c.to[1]); ctx.rotate(c.rot); ctx.scale(c.z, c.z); ctx.translate(-c.p[0], -c.p[1]);
  DEFER = []; PH_HIST = hist; PH_ORD = 0; ERA_LIST[i][2](); PH_HIST = null; const q = DEFER; DEFER = null;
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
