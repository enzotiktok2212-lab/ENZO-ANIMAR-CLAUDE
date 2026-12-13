// =====================================================================
//  the clock (words), the shot list, the camera, the hanging age tag and the captions
// =====================================================================
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const WN = WORDS.map((w) => norm(w.w));
// wt('aos 18') -> start time of the first word of that phrase (n-th occurrence); wt('aos 18', 1, true) -> end time of its last word
function wt(phrase, n = 1, end = false) {
  const q = phrase.split(/\s+/).map(norm).filter(Boolean);
  let seen = 0;
  for (let i = 0; i + q.length <= WN.length; i++) {
    if (q.every((x, k) => WN[i + k] === x) && ++seen === n) return end ? WORDS[i + q.length - 1].t1 : WORDS[i].t0;
  }
  throw new Error('phrase not found: ' + phrase + ' #' + n);
}
// SHOTS: [{ t, age, draw(u), cam }] — a shot starts a hair before its word and runs to the next shot
const SHOTS = [];
let SCENE_AGE = null;
function age(n) { SCENE_AGE = n; }
function shot(when, draw, cam = {}) {
  const t = typeof when === 'number' ? when : Math.max(0, wt(...[].concat(when)) - 0.1);
  SHOTS.push({ t, age: SCENE_AGE, draw, cam });
}
function shotAt(t) { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k].t - 1e-6) i = k; return i; }

function camFor(s, u, dur) {   // a slow push (or pull) on every shot, with an optional pan
  const c = s.cam, k = EZ.io(clamp(u / Math.max(1, dur)));
  const z = lerp(c.z0 ?? 1.0, c.z1 ?? 1.06, k), x = lerp(c.x0 ?? c.x ?? W / 2, c.x1 ?? c.x ?? W / 2, k), y = lerp(c.y0 ?? c.y ?? H / 2, c.y1 ?? c.y ?? H / 2, k);
  return { z, x, y, r: c.r || 0 };
}
function drawShot(i, t) {
  const s = SHOTS[i], dur = (SHOTS[i + 1] ? SHOTS[i + 1].t : DURATION) - s.t, u = t - s.t;
  const c = camFor(s, u, dur), kick = 1 + 0.05 * Math.exp(-u * 14);   // every cut lands with a small punch-in
  ctx.save(); ctx.fillStyle = P.wall; ctx.fillRect(0, 0, W, H);
  ctx.translate(W / 2, H / 2); ctx.scale(c.z * kick, c.z * kick); ctx.rotate(c.r); ctx.translate(-c.x, -c.y);
  E0 = s.t; s.draw(u, dur);
  ctx.restore();
}
// ---- the hanging age tag (top left); swings in when the age changes
function drawAge(i) {
  const a = SHOTS[i].age; if (a == null) return;
  let since = SHOTS[i].t; for (let k = i; k >= 0 && SHOTS[k].age === a; k--) since = SHOTS[k].t;
  const u = TT - since, sw = Math.exp(-u * 3.2) * Math.sin(u * 9) * 0.35, drop = EZ.back(clamp(u / 0.35));
  const ax = 150, ay = -10, len = 250 * drop;
  ctx.save(); ctx.translate(ax, ay); ctx.rotate(-0.12 + sw);
  line(0, 0, 0, len, 5, '#5b4636');
  ctx.translate(0, len); ctx.rotate(0.22);
  const w = 340, h = 160;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowOffsetY = 10; ctx.shadowBlur = 10;
  poly([[-40, 0], [0, -h / 2], [w, -h / 2], [w, h / 2], [0, h / 2]], '#f3e6c8', 6, '#6b5440'); ctx.restore();
  poly([[-40, 0], [0, -h / 2], [w, -h / 2], [w, h / 2], [0, h / 2]], null, 6, '#6b5440');
  circ(4, 0, 15, '#7a5c43', 5, '#6b5440');
  const big = String(a); txt(big, 130 - (big.length - 1) * 24, 52, 132, { color: '#d9532f' });
  txt('ANOS', 250, 30, 40, { color: LINE });
  ctx.restore();
}
// ---- captions: the group of the current word, the spoken word in yellow
const CAP_Y = 1335;
function drawCaption(t) {
  let i = WORDS.findIndex((w) => t >= w.t0 - 0.04 && t < w.t1 + 0.2);
  if (i < 0) { const nx = WORDS.findIndex((w) => w.t0 > t); i = nx > 0 && WORDS[nx].t0 - t < 0.4 ? nx - 1 : -1; }
  if (i < 0) return;
  const G = WORDS[i].g, grp = WORDS.filter((w) => w.g === G), size = 84, gap = 26;
  const parts = grp.map((w) => w.w.replace(/[…:,.;!?]+$/g, '').toUpperCase()), ws = parts.map((p) => txtW(p, size));
  const total = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1), fit = Math.min(1, 940 / total);
  const pop = EZ.back(clamp((t - grp[0].t0 + 0.04) / 0.14)), k = fit * (0.86 + 0.14 * pop);
  let x = (W - total) / 2;
  ctx.save(); ctx.translate(W / 2, CAP_Y); ctx.scale(k, k); ctx.translate(-W / 2, -CAP_Y);
  grp.forEach((w, n) => {
    const cur = t >= w.t0 - 0.04 && (n === grp.length - 1 || t < grp[n + 1].t0 - 0.04);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowOffsetY = 6; ctx.shadowBlur = 4;
    txt(parts[n], x + ws[n] / 2, CAP_Y, size, { color: cur ? P.yellow : '#ffffff', stroke: 18, strokeCol: '#141414' }); ctx.restore();
    x += ws[n] + gap;
  });
  ctx.restore();
}
function renderFrame(t, canvas) {
  const cv = canvas || document.getElementById('c'); ctx = cv.getContext('2d');
  F = Math.round(t * FPS); B = Math.floor(F / 2); TT = F / FPS;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const i = shotAt(TT); drawShot(i, TT);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  drawAge(i); drawCaption(TT);
  ctx.restore();
  return i;
}
const TIMELINE = { fps: FPS, frames: NFRAMES, width: W, height: H, duration: DURATION };
window.TIMELINE = TIMELINE;
// hold renderFrame until the font is in
window.FONT_READY.then(() => { window.renderFrame = renderFrame; });
