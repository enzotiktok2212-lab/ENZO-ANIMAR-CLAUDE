// ===================== shots, camera, transitions, frame =====================
const DURATION = 213.7;
const SHOTS = [];
let WCUR = 0;
const normW = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
// time of the first word of `phrase`, searching forward from the last match
function at(phrase) {
  const p = phrase.split(/\s+/).map(normW).filter(Boolean);
  for (let i = WCUR; i < WORDS.length; i++) {
    let ok = true; for (let k = 0; k < p.length; k++) if (!WORDS[i + k] || normW(WORDS[i + k].w) !== p[k]) { ok = false; break; }
    if (ok) { WCUR = i + 1; return WORDS[i].t0; }
  }
  throw new Error('phrase not found: ' + phrase);
}
// S(phrase|time, set, options): a shot starting on that word (cut a hair before it)
function S(t, set, o = {}) { o.t = typeof t === 'number' ? t : at(t) - 0.06 + (o.dt || 0); o.set = set; SHOTS.push(o); return o; }
const FLOOR = {};
let LAYER = null, LCTX = null;
function initShots() {
  if (SHOTS._init) return; SHOTS._init = true;
  SHOTS.sort((a, b) => a.t - b.t); SHOTS[0].t = 0;
  const sc = document.createElement('canvas'); sc.width = 64; sc.height = 64; const keep = ctx; ctx = sc.getContext('2d');
  for (const k in SETS) { try { FLOOR[k] = SETS[k]({}); } catch (e) { FLOOR[k] = 1700; } }
  ctx = keep;
  SHOTS.forEach((sh, i) => {
    sh.dur = (SHOTS[i + 1] ? SHOTS[i + 1].t : DURATION) - sh.t; sh.i = i;
    (sh.cast || []).forEach((ch) => { if (ch.y == null) ch.y = FLOOR[sh.set] + (ch.dy || 0); });
  });
  TAGS = SHOTS.filter((s) => s.tag).map((s) => [s.t, s.tag]);
  LAYER = document.createElement('canvas'); LAYER.width = W; LAYER.height = H; LCTX = LAYER.getContext('2d');
}
const MOVES = ['in', 'right', 'in', 'left', 'out', 'up', 'in', 'left'];
function camOf(sh) {
  let c;
  if (sh.cam) c = Object.assign({ ay: 960 }, sh.cam);
  else {
    const cs = (sh.focus || (sh.cast || []).map((_, i) => i)).map((i) => sh.cast[i]);
    if (!cs.length) c = { x: 540, y: 960, z: 1, ay: 960 };
    else {
      let x0 = 1e9, x1 = -1e9, top = 1e9, bot = -1e9;
      for (const ch of cs) { x0 = Math.min(x0, ch.x - ch.s * 0.22); x1 = Math.max(x1, ch.x + ch.s * 0.22); top = Math.min(top, ch.y - ch.s * (ch.sp === 'doom' ? 1.08 : 1.02)); bot = Math.max(bot, ch.y); }
      const hgt = bot - top, wid = x1 - x0;
      const z = Math.min(840 / hgt, 920 / wid) * (sh.zoom || 1);
      // frame: the body centred around y≈870; with zoom > 1 aim at the upper body (face & hands)
      const fy = sh.zoom > 1.25 ? top + hgt * 0.3 : (top + bot) / 2;
      c = { x: (x0 + x1) / 2, y: fy, z, ay: 870 };
    }
  }
  const mv = sh.move || MOVES[sh.i % MOVES.length], k = sh.moveK ?? 1, e = c;
  let c2 = Object.assign({}, c);
  if (sh.cam2) c2 = Object.assign({}, c, sh.cam2);
  else if (mv === 'in') c2.z = c.z * (1 + 0.08 * k);
  else if (mv === 'out') { c.z = c.z * (1 + 0.08 * k); }
  else if (mv === 'left') { c.x += 40 * k / c.z; c2.x -= 40 * k / c.z; c2.z *= 1.03; }
  else if (mv === 'right') { c.x -= 40 * k / c.z; c2.x += 40 * k / c.z; c2.z *= 1.03; }
  else if (mv === 'up') { c.y += 40 * k / c.z; c2.y -= 30 * k / c.z; c2.z *= 1.03; }
  return [e, c2];
}
function drawShotInto(i, target, t) {
  const keep = ctx; ctx = target; const sh = SHOTS[i]; SHOT = sh; T = t; ST = t - sh.t;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const [c1, c2] = camOf(sh), u = EZ.io(clamp(ST / Math.max(0.5, sh.dur))), sk = sh.shake ? sh.shake * Math.exp(-Math.max(0, ST - (sh.shakeAt || 0)) * 5) * (ST >= (sh.shakeAt || 0) ? 1 : 0) : 0;
  const cz = lerp(c1.z, c2.z, u) * (1 + (sh.punch ? 0.07 * Math.exp(-Math.max(0, ST - sh.punch) * 6) * (ST >= sh.punch ? 1 : 0) : 0));
  const cx = lerp(c1.x, c2.x, u) + noise1(T * 0.7, 3) * 5 / cz + sk * noise1(T * 40, 1) * 30, cy = lerp(c1.y, c2.y, u) + noise1(T * 0.6, 4) * 5 / cz + sk * noise1(T * 40, 2) * 30;
  ctx.translate(W / 2, c1.ay); ctx.rotate(sh.roll || 0); ctx.scale(cz, cz); ctx.translate(-cx, -cy);
  SETS[sh.set](sh.so || {});
  if (sh.pre) sh.pre();
  const Js = (sh.cast || []).map((ch) => (ch.hide && ch.hide() ? null : drawChar(ch)));
  if (sh.fx) sh.fx(Js);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (sh.fg !== false && FG[sh.set]) FG[sh.set]();
  if (sh.over) sh.over(Js);
  postFX(Object.assign({ spot: sh.spot === false ? null : [W / 2, 820, 760], spotK: 120 }, sh.post || {}));
  if (sh.ui) sh.ui(Js);
  ctx.restore(); ctx = keep;
}
function drawFrame(t) {
  initShots(); T = t;
  let i = 0; for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k].t - 1e-6) i = k;
  const sh = SHOTS[i], u = t - sh.t, tr = sh.tr || 'cut';
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (tr === 'whip' && u < 0.16 && i > 0) {
    drawShotInto(i, LCTX, t); const e = EZ.o3(u / 0.16);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.filter = `blur(${(18 * (1 - e)).toFixed(1)}px)`; ctx.drawImage(LAYER, (1 - e) * W * 0.35 * (sh.i % 2 ? 1 : -1), 0); ctx.restore();
  } else if (tr === 'zoom' && u < 0.2) {
    drawShotInto(i, LCTX, t); const e = EZ.o3(u / 0.2), s = 1.35 - 0.35 * e;
    ctx.save(); ctx.filter = `blur(${(12 * (1 - e)).toFixed(1)}px)`; ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.drawImage(LAYER, -W / 2, -H / 2); ctx.restore();
  } else drawShotInto(i, ctx, t);
  T = t; ST = u; SHOT = sh;
  if (tr === 'flash' && u < 0.25) { ctx.fillStyle = `rgba(255,255,255,${0.85 * (1 - u / 0.25)})`; ctx.fillRect(0, 0, W, H); }
  if (tr === 'dark' && u < 0.3) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.3})`; ctx.fillRect(0, 0, W, H); }
  drawTag(t);
  drawCaptions(t);
}
