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
const SPLIT_MAX = 1.75;    // a shot longer than this is split into several framings (new angle on a word)
function splitShots() {
  const out = [];
  SHOTS.forEach((sh, i) => {
    const end = SHOTS[i + 1] ? SHOTS[i + 1].t : DURATION, dur = end - sh.t;
    if (dur <= SPLIT_MAX || sh.noSplit) { out.push(sh); return; }
    const n = Math.min(3, Math.ceil(dur / 1.45)), cuts = [];
    for (let k = 1; k < n; k++) {
      const want = sh.t + (dur * k) / n; let best = null;
      for (const w of WORDS) { if (w.t0 < sh.t + 0.6 || w.t0 > end - 0.6) continue; if (!best || Math.abs(w.t0 - want) < Math.abs(best - want)) best = w.t0; }
      if (best && !cuts.includes(best) && (!cuts.length || best - cuts[cuts.length - 1] > 0.6)) cuts.push(best);
    }
    out.push(sh);
    cuts.forEach((c, k) => { const v = Object.assign({}, sh, { t: c - 0.04, baseT: sh.baseT ?? sh.t, variant: k + 1, tag: null, tr: (k % 2 ? 'whip' : 'cut'), punch: null, shake: sh.shake && sh.shakeAt > c - sh.t ? sh.shake : null }); out.push(v); });
  });
  SHOTS.length = 0; out.forEach((s) => SHOTS.push(s));
}
function initShots() {
  if (SHOTS._init) return; SHOTS._init = true;
  SHOTS.sort((a, b) => a.t - b.t); SHOTS[0].t = 0;
  splitShots(); SHOTS.sort((a, b) => a.t - b.t);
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
const MOVES = ['in', 'right', 'in', 'left', 'out', 'up', 'in', 'left', 'roll'];
function camOf(sh) {
  let c;
  if (sh.cam) c = Object.assign({ ay: 960 }, sh.cam);
  else {
    const cs = (sh.focus || (sh.cast || []).map((_, i) => i)).map((i) => sh.cast[i]);
    if (!cs.length) c = { x: 540, y: 960, z: 1, ay: 960 };
    else {
      let x0 = 1e9, x1 = -1e9, top = 1e9, bot = -1e9;
      for (const ch of cs) { const L = ch._life || (ch.poseFn ? null : planLife(ch)); const xx = L && L.walkEnd > 0 && !L.walkIn ? charX(ch) : ch.x; x0 = Math.min(x0, xx - ch.s * 0.22); x1 = Math.max(x1, xx + ch.s * 0.22); top = Math.min(top, ch.y - ch.s * (ch.sp === 'doom' ? 1.08 : 1.02)); bot = Math.max(bot, ch.y); }
      const hgt = bot - top, wid = x1 - x0;
      const z = Math.min(840 / hgt, 920 / wid) * (sh.zoom || 1);
      const fy = (sh.zoom || 1) > 1.25 ? top + hgt * 0.3 : (top + bot) / 2;
      c = { x: (x0 + x1) / 2, y: fy, z, ay: 870 };
    }
  }
  // split variants: a different framing of the same moment (close-up ↔ wide ↔ side)
  const v = sh.variant || 0;
  if (v) {
    const close = (sh.zoom || 1) < 1.3;
    if (v === 1) { if (close) { const cs = sh.cast && sh.cast[(sh.focus || [0])[0]]; c.z *= 1.55; if (cs) { c.y = cs.y - cs.s * 0.8; c.x = charX(cs); } else c.y -= 120 / c.z; } else { c.z *= 0.72; } }
    else { c.z *= 1.15; c.x += (v % 2 ? 1 : -1) * 70 / c.z; }
  }
  const mv = sh.move && !v ? sh.move : MOVES[(sh.i + v * 3) % MOVES.length], k = (sh.moveK ?? 1) * 2.0;
  let c2 = Object.assign({}, c);
  if (sh.cam2 && !v) c2 = Object.assign({}, c, sh.cam2);
  else if (mv === 'in') c2.z = c.z * (1 + 0.08 * k);
  else if (mv === 'out') { c.z = c.z * (1 + 0.08 * k); }
  else if (mv === 'left') { c.x += 45 * k / c.z; c2.x -= 45 * k / c.z; c2.z *= 1.05; }
  else if (mv === 'right') { c.x -= 45 * k / c.z; c2.x += 45 * k / c.z; c2.z *= 1.05; }
  else if (mv === 'up') { c.y += 40 * k / c.z; c2.y -= 30 * k / c.z; c2.z *= 1.05; }
  else if (mv === 'roll') { c.rot = -0.035; c2.rot = 0.02; c2.z = c.z * 1.1; }
  return [c, c2];
}
let CAMNOW = null;
function drawShotInto(i, target, t) {
  const keep = ctx; ctx = target; const sh = SHOTS[i]; SHOT = sh; T = t; const lt = t - sh.t; ST = t - (sh.baseT ?? sh.t);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const [c1, c2] = camOf(sh), u = EZ.io(clamp(lt / Math.max(0.5, sh.dur)));
  const sa = sh.shakeAt != null ? sh.t + sh.shakeAt - (sh.baseT ?? sh.t) - (sh.t - (sh.baseT ?? sh.t)) : 0;
  const sk = sh.shake ? sh.shake * Math.exp(-Math.max(0, ST - (sh.shakeAt || 0)) * 5) * (ST >= (sh.shakeAt || 0) ? 1 : 0) : 0;
  // every cut lands with a small zoom punch; explicit punches are bigger
  const cutPunch = 0.045 * Math.exp(-lt * 9), pk = sh.punch != null && ST >= sh.punch ? 0.08 * Math.exp(-(ST - sh.punch) * 6) : 0;
  const cz = lerp(c1.z, c2.z, u) * (1 + cutPunch + pk);
  const cx = lerp(c1.x, c2.x, u) + noise1(T * 0.9, 3) * 7 / cz + sk * noise1(T * 40, 1) * 34, cy = lerp(c1.y, c2.y, u) + noise1(T * 0.8, 4) * 7 / cz + sk * noise1(T * 40, 2) * 34;
  const rot = (sh.roll || 0) + lerp(c1.rot || 0, c2.rot || 0, u) + sk * noise1(T * 30, 5) * 0.02;
  CAMNOW = { x: cx, y: cy, z: cz, x0: c1.x, y0: c1.y, z0: c1.z };
  ctx.translate(W / 2, c1.ay); ctx.rotate(rot); ctx.scale(cz, cz); ctx.translate(-cx, -cy);
  SETS[sh.set](sh.so || {});
  if (sh.pre) sh.pre();
  const Js = (sh.cast || []).map((ch) => (ch.hide && ch.hide() ? null : drawChar(ch)));
  if (sh.fx) sh.fx(Js);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // foreground layer with parallax: it moves and scales more than the world (depth)
  ctx.save();
  const pz = 1 + (cz / c1.z - 1) * 1.8, px = (c1.x - cx) * cz * 1.6, py = (c1.y - cy) * cz * 1.6;
  ctx.translate(W / 2 + px, H / 2 + py); ctx.rotate(rot * 1.5); ctx.scale(pz, pz); ctx.translate(-W / 2, -H / 2);
  if (sh.fg !== false && FG[sh.set]) FG[sh.set]();
  lensMotes(sh.set, px, py);
  ctx.restore();
  if (sh.over) sh.over(Js);
  postFX(Object.assign({ spot: sh.spot === false ? null : [W / 2, 820, 760], spotK: 120 }, sh.post || {}));
  if (sh.ui) sh.ui(Js);
  ctx.restore(); ctx = keep;
}
// big soft motes close to the lens, drifting fast: sells the depth
const MOTE_C = { hell: '#ff8a3a', forge: '#ffb347', ruins: '#ff9a4a', snowNight: '#ffffff', snowDawn: '#fff0e0', tibet: '#ffffff', lab: '#9affc0', cosmic: '#d0b0ff', battleworld: '#ffd27a', vampire: '#ff6a6a', castleNight: '#c0d0ff', throne: '#ffe0b0', camp: '#ffcf8a', campNight: '#ffd27a', wagon: '#ffcf8a' };
function lensMotes(set, px, py) {
  const c = MOTE_C[set]; if (!c) return; const r = RNG(91);
  for (let i = 0; i < 9; i++) {
    const z = 0.5 + r() * 0.5, sp = 40 + r() * 80;
    const x = ((r() * W * 1.4 + T * sp + px * z * 0.8) % (W * 1.4)) - W * 0.2, y = ((r() * H + Math.sin(T * 0.7 + i) * 60 + py * z * 0.8) % H + H) % H;
    const rad = 10 + z * 26, a = 0.12 + 0.12 * Math.sin(T * 1.3 + i);
    ctx.fillStyle = rg(x, y, 0, rad, [[0, rgba(c, a)], [0.6, rgba(c, a * 0.4)], [1, rgba(c, 0)]]); ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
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
  T = t; ST = t - (sh.baseT ?? sh.t); SHOT = sh;
  if (tr === 'flash' && u < 0.25) { ctx.fillStyle = `rgba(255,255,255,${0.85 * (1 - u / 0.25)})`; ctx.fillRect(0, 0, W, H); }
  if (tr === 'dark' && u < 0.3) { ctx.fillStyle = `rgba(0,0,0,${1 - u / 0.3})`; ctx.fillRect(0, 0, W, H); }
  drawTag(t);
  drawCaptions(t);
}
