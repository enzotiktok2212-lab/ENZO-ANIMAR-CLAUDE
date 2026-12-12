// =====================================================================
//  SCENES — Wiress, the mirror arena. 62 shots, each SC.name(lt, dur).
//  Look: big flat crystal facets in cool grey-blue, a lavender-to-cream sky, a pale sun, a still mirror lake
//  under everything. 2.5D: every scene is layered (far / mid / near) and the camera drifts and zooms slowly,
//  so the layers slide against each other (parallax); haze between the layers gives depth.
// =====================================================================
const SC = {};
const WP = {
  sky: ['#4f4a66', '#8c809a', '#cdb9b8', '#f1e2c8', '#f6ecdb'], skyCool: ['#5e7290', '#9fb3c8', '#d6e2ea', '#eef3f4'],
  skyDusk: ['#2f2a45', '#6d5476', '#c58f8c', '#eebf95'], skyNight: ['#05070f', '#0c1426', '#1a2740', '#2a3a55'],
  rock: '#8f9bb0', rockD: '#5d687e', rockL: '#c3cbd8', ledge: '#191d28', ink: '#11141b', trib: '#161a23',
};
let PX = 0;   // the camera's sideways drift this frame (parallax)
// ---------- camera: a slow zoom (z0 -> z1) about (fx, fy) plus a drift; sets PX for the layers
function wcam(lt, d, z0, z1, fx = 540, fy = 960, dx = 0, dy = 0) {
  const u = EZ.io(clamp(lt / d)), z = lerp(z0, z1, u); PX = dx * u;
  ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx - PX * 0.15, -fy - dy * u);
}
function depth(k, fn) { ctx.save(); ctx.translate(PX * (k - 0.15), 0); fn(); ctx.restore(); }   // k: 0 = far (moves with the camera), 1 = near
function wshake(t0, amp, dec = 5) { const a = TT - t0; if (a < 0 || a > 1.5) return; const k = amp * Math.exp(-a * dec), R = RNG('wsh', F); ctx.translate(R.n(k), R.n(k)); }
const E = () => ERA_LIST[eraAt(TT)][0];
// ---------- world pieces
function wSky(stops = WP.sky, y0 = -300, y1 = 1250) { krSky(stops, y0, y1); }
function wSun(x, y, r, a = 1) { krLight(x, y, 'rgba(255,238,212,0.8)'); krGlow(x, y, r * 7, 'rgba(255,236,210,0.5)', a); ctx.save(); ctx.globalAlpha = 0.95 * a; ctx.fillStyle = '#fbf1df'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); }
function wFacet(P, base, key, o = {}) { krFacets(P, base, key, { cell: 150, edges: false, lit: 0.34, dark: 0.42, ...o }); }
function haze(y, h, c = 'rgba(244,232,214,', a = 0.55) { const g = ctx.createLinearGradient(0, y - h, 0, y + h * 0.3); g.addColorStop(0, c + '0)'); g.addColorStop(0.7, c + a + ')'); g.addColorStop(1, c + '0)'); ctx.fillStyle = g; ctx.fillRect(-1500, y - h, 4000, h * 1.3); }
function glints(key, n, x0, x1, y0, y1) { const R = RNG('gl', key); for (let i = 0; i < n; i++) { const x = R.r(x0, x1), y = R.r(y0, y1), ph = mod(TT * 0.5 + R.f(), 1); if (ph < 0.12) krStar(x, y, 30 * Math.sin(ph / 0.12 * Math.PI), 'rgba(255,255,255,0.95)'); } }
// the left and right crystal walls of the hook (the reference framing)
function wallL(key = 'wl', base = WP.rock) { wFacet([[-300, -400], [360, -400], [300, 150], [380, 420], [250, 760], [320, 980], [180, 1180], [-300, 1180]], base, key, { glint: 2, vgrad: 0.15 }); }
function wallR(key = 'wr', base = WP.rock) { wFacet([[1400, -400], [760, -400], [820, 260], [740, 560], [860, 820], [780, 1000], [900, 1180], [1400, 1180]], krShade(base, -0.05), key, { glint: 2, vgrad: 0.2 }); }
function midCrystals(key = 'mc', y = 1170, tint = WP.rockL) {
  wFacet([[560, y], [600, 980], [650, 940], [700, 870], [740, 930], [800, 1010], [860, y]], tint, key + 'a', { cell: 70, lit: 0.25 });
  wFacet([[380, y], [430, 1060], [480, 1020], [540, y]], krShade(tint, 0.05), key + 'b', { cell: 60, lit: 0.2 });
}
function ledge(x0, x1, y, key = 'lg', th = 26) {   // the dark rock slab jutting over the lake
  ctx.fillStyle = WP.ledge; ctx.beginPath(); ctx.moveTo(x0, y + 4); ctx.lineTo(x1 - 30, y - 2); ctx.lineTo(x1, y + 6); ctx.lineTo(x1 - 40, y + th);
  ctx.quadraticCurveTo(lerp(x0, x1, 0.45), y + th + 10, lerp(x0, x1, 0.3), y + th + 110); ctx.lineTo(x0, y + th + 160); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,220,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y + 3); ctx.lineTo(x1 - 30, y - 2); ctx.lineTo(x1, y + 6); ctx.stroke();
}
// the mirror lake: reflect fn below y, then a cool tint and the still-water lines
function lake(y, fn, a = 0.62) {
  ctx.save(); ctx.beginPath(); ctx.rect(-2000, y, 5000, 4000); ctx.clip();
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, 2 * y); ctx.scale(1, -1); fn(); ctx.restore();
  const g = ctx.createLinearGradient(0, y, 0, y + 900); g.addColorStop(0, 'rgba(40,46,66,0.18)'); g.addColorStop(1, 'rgba(18,22,34,0.55)'); ctx.fillStyle = g; ctx.fillRect(-2000, y, 5000, 4000);
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#ffffff'; const R = RNG('lk'); for (let i = 0; i < 26; i++) ctx.fillRect(R.r(-300, 1300) + Math.sin(TT * 0.6 + i) * 12, y + R.r(6, 700), R.r(60, 260), 2);
  ctx.restore();
  ctx.fillStyle = 'rgba(255,248,235,0.55)'; ctx.fillRect(-2000, y - 1, 5000, 2);
}
function ripples(x, y, t0, n = 4, R0 = 300) { const a = TT - t0; if (a < 0) return; ctx.save(); for (let k = 0; k < n; k++) { const u = a * 0.8 - k * 0.25; if (u <= 0 || u > 1.6) continue; ctx.strokeStyle = `rgba(255,255,255,${0.6 * (1 - u / 1.6)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, R0 * u, R0 * u * 0.16, 0, 0, TAU); ctx.stroke(); } ctx.restore(); }
// ---------- people
const WIRESS = { hair: 'long', rim: 'rgba(255,236,210,0.8)' };
function wiress(x, y, h, pose, o = {}) { krFigure(x, y, h, { ...WIRESS, pose, ...o }); }
function trib(x, y, h, pose, o = {}) { krFigure(x, y, h, { color: o.color || WP.trib, rim: o.rim || 'rgba(220,230,245,0.45)', hair: o.hair, pose, ...o }); }
function boy(x, y, h, pose, o = {}) { krFigure(x, y, h, { rim: 'rgba(255,150,110,0.6)', hair: 'messy', pose, ...o }); }
function curled(x, y, s) {   // asleep, curled into a ball (on the rock)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(255,236,210,0.5)'; ctx.beginPath(); ctx.ellipse(1.5, -13, 24, 13, -0.08, 0, TAU); ctx.fill();
  ctx.fillStyle = WP.ink; ctx.beginPath(); ctx.ellipse(0, -12, 23, 12.5, -0.08, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(19, -17, 8, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(24, -10, 9, 6, 0.4, 0, TAU); ctx.fill();
  const b = 1 + Math.sin(TT * 1.4) * 0.03; ctx.restore(); return b;
}
// ---------- glass: a tall mirror panel; inner() is drawn mirrored inside it (what the panel reflects)
function panel(x, yb, w, h, inner, o = {}) {
  ctx.save(); const P = [[x, yb], [x + w, yb - (o.skew ?? 10)], [x + w, yb - h - (o.skew ?? 10)], [x, yb - h]];
  krPoly(P); ctx.clip();
  const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, 'rgba(225,236,248,0.42)'); g.addColorStop(0.5, 'rgba(200,214,232,0.22)'); g.addColorStop(1, 'rgba(235,242,250,0.38)');
  ctx.fillStyle = g; ctx.fillRect(x, yb - h - 40, w, h + 60);
  if (inner) { ctx.save(); ctx.globalAlpha = 0.85; ctx.translate(2 * x + w, 0); ctx.scale(-1, 1); inner(); ctx.restore(); }
  const sh = mod(TT * 0.25 + x * 0.001, 1.6) - 0.3; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.moveTo(x + w * sh, yb - h - 20); ctx.lineTo(x + w * (sh + 0.18), yb - h - 20); ctx.lineTo(x + w * (sh - 0.25), yb + 10); ctx.lineTo(x + w * (sh - 0.43), yb + 10); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2.5; krPoly(P); ctx.stroke();
  if (o.crack) { const R = RNG('pc', x); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 2; const cx = x + w * 0.5, cy = yb - h * 0.55, u = clamp(o.crack); for (let i = 0; i < 10; i++) { let px = cx, py = cy; ctx.beginPath(); ctx.moveTo(px, py); const a = R.r(0, TAU); for (let s = 0; s < 4; s++) { px += Math.cos(a + R.n(0.6)) * w * 0.18 * u; py += Math.sin(a + R.n(0.6)) * w * 0.18 * u; ctx.lineTo(px, py); } ctx.stroke(); } ctx.restore(); krGlow(cx, cy, 120 * u, 'rgba(255,255,255,0.7)', 1 - u); }
}
// the silver beetles: a swarm around (cx, cy); blend = how much they take the colour of the rock behind
function beetles(cx, cy, n, spread, key, blend = 0, vx = 0) {
  const R = RNG('bt', key);
  for (let i = 0; i < n; i++) {
    const a = R.r(0, TAU), r = spread * Math.sqrt(R.f()), w = TT * R.r(1.5, 3.5) + R.f() * 9;
    const x = cx + Math.cos(a) * r + Math.sin(w) * 22 + vx * TT, y = cy + Math.sin(a) * r * 0.7 + Math.cos(w * 1.3) * 16, s = R.r(5, 9);
    ctx.save(); ctx.translate(x, y); ctx.rotate(w); ctx.fillStyle = krMix('#2a2f3a', WP.rock, blend); ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.65, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = `rgba(235,240,250,${0.9 - blend * 0.6})`; ctx.beginPath(); ctx.ellipse(-s * 0.2, -s * 0.2, s * 0.45, s * 0.22, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
}
// ---------- the hook world (the reference frame): walls, crystals, the sun, the ledge, the lake
function hookWorld(o = {}) {
  const sunY = o.sunY ?? 990;
  const above = () => {
    wSky(o.sky || WP.sky); depth(0, () => { wSun(o.sunX ?? 590, sunY, o.sunR ?? 62); krFacets(krRidge(-200, 1300, 1175, 170, 'far', 9), '#c9c5cc', 'far', { cell: 110, edges: false, lit: 0.18, dark: 0.15 }); });
    depth(0.3, () => { haze(1160, 260); midCrystals('mc'); wFacet([[840, 1120], [1300, 1110], [1300, 1170], [860, 1170]], '#262b38', 'rr', { cell: 60, lit: 0.1, dark: 0.1 }); });
    depth(0.75, () => { wallL(); wallR(); glints('hk', 6, 0, 1080, 100, 1100); });
    depth(0.55, () => { ledge(-500, o.tipX ?? 640, 1035, 'lg'); if (o.onLedge) o.onLedge(); });
  };
  above(); lake(1165, above);
}
// ---------- HUD (the broadcast overlay of the reference), screen space
function hudTop(sub, o = {}) {
  DEFER.push(() => {
    const x = 70, y = 262;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const bg = ctx.createLinearGradient(0, 0, 0, 600); bg.addColorStop(0, 'rgba(6,8,14,0.5)'); bg.addColorStop(0.55, 'rgba(6,8,14,0.3)'); bg.addColorStop(1, 'rgba(6,8,14,0)'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, 600); ctx.restore();
    ctx.save(); ctx.fillStyle = KR.red; ctx.globalAlpha = 0.6 + 0.4 * (Math.floor(TT * 1.5) % 2); ctx.beginPath(); ctx.arc(x + 8, y - 10, 8, 0, TAU); ctx.fill(); ctx.restore();
    krText('LIVE', x + 26, y, 30, '#ffffff', { align: 'left', weight: 800, ls: 3, shadow: false });
    krText(o.title || 'DIE 49. HUNGERSPIELE', x + 120, y, 28, '#ffffff', { align: 'left', weight: 700, ls: 5, shadow: true, blur: 8 });
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x, y + 22, 940, 2);
    if (sub) krText(sub, x, y + 64, 24, '#ffffff', { align: 'left', weight: 700, ls: 4, shadow: true, blur: 8 });
    if (o.track) krText(o.track, x, y + 100, 24, '#f5c542', { align: 'left', weight: 800, ls: 4, shadow: true, blur: 8 });
    if (o.count != null) { krText('TRIBUTE ÜBRIG', 930, y + 64, 22, '#ffffff', { align: 'right', weight: 700, ls: 3, shadow: true, blur: 8 }); krText(String(o.count), 930, y + 140, 70, o.countC || '#ffffff', { align: 'right', weight: 900, stroke: 6 }); }
    if (o.kills) { const k = EZ.o3(clamp((TT - o.kills) / 0.3)); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#e8b54a'; ctx.fillRect(x, y + 120, 6, 96); krText('KILLS: 0', x + 26, y + 182, 62, '#ffffff', { align: 'left', weight: 900, stroke: 6 }); krText('WIRESS · DISTRIKT 3', x + 28, y + 214, 22, '#ffffff', { align: 'left', weight: 700, ls: 4, shadow: true, blur: 8 }); ctx.restore(); }
  });
}
function caption() {
  const c = captionNow(); if (!c) return;
  DEFER.push(() => {
    const size = 86, y = 1395, k = 0.9 + 0.1 * EZ.back(clamp((TT - c.t) / 0.12));
    ctx.save(); ctx.font = `900 ${size}px ${KR_FONT}`; const sp = size * 0.26, ws = c.words.map((w) => ctx.measureText(w.s).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (c.words.length - 1); ctx.restore();
    const fit = Math.min(1, 820 / tot); ctx.save(); ctx.translate(KR_CX, y); ctx.scale(k * fit, k * fit); let x = -tot / 2;
    c.words.forEach((w, i) => { const on = TT >= w.t0 - 0.04 && (TT < w.t1 + 0.02 || i === c.words.length - 1 && TT >= w.t0); krText(w.s, x + ws[i] / 2, 0, size, on ? KR.yellow : '#ffffff', { stroke: 13, blur: 18 }); x += ws[i] + sp; });
    ctx.restore();
  });
}
function day() { const t = TT; return t < SHOT_T.schlaeft ? 'TAG 1' : t < SHOT_T.vorbei ? 'TAG 2' : t < SHOT_T.zwei ? 'TAG 6' : 'LETZTER TAG'; }
function hud(sub, o = {}) { hudTop(sub ?? day(), { count: o.noCount ? null : tribs(), ...o }); caption(); }
function label(str, x, y, c = '#ffffff', a = 1, size = 26) {   // a small name tag with a line to the figure
  if (a <= 0) return; DEFER.push(() => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = c; ctx.fillRect(x - 3, y - 30, 4, 62); krText(str, x + 12, y - 4, size, c, { align: 'left', weight: 800, ls: 3, shadow: true, blur: 8 }); ctx.restore(); });
}
function sub2(str, x, y, c = '#d6d8e2', a = 1) { if (a <= 0) return; DEFER.push(() => { ctx.save(); ctx.globalAlpha = a; krText(str, x + 12, y, 20, c, { align: 'left', weight: 600, ls: 3, shadow: true, blur: 6 }); ctx.restore(); }); }
function tag(str, x, y, c = KR.yellow, a = 1, size = 28) { if (a <= 0) return; DEFER.push(() => { ctx.save(); ctx.globalAlpha = a; ctx.font = `700 ${size}px ${KR_MONO}`; if ('letterSpacing' in ctx) ctx.letterSpacing = '3px'; const w = ctx.measureText(str).width + 30; ctx.fillStyle = 'rgba(8,10,18,0.72)'; ctx.fillRect(x - w / 2, y - size - 8, w, size + 22); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - size - 8, w, size + 22); ctx.fillStyle = c; ctx.textAlign = 'center'; ctx.fillText(str, x, y + 2); ctx.restore(); }); }
function brackets(x, y, w, h, c = '#e8b54a', a = 1, txt) { DEFER.push(() => { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = 3; const L = 22; for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const px = x + sx * w, py = y + sy * h; ctx.beginPath(); ctx.moveTo(px + (sx ? -L : L), py); ctx.lineTo(px, py); ctx.lineTo(px, py + (sy ? -L : L)); ctx.stroke(); } if (txt) krText(txt, x + w / 2, y - 12, 18, c, { weight: 700, ls: 3, shadow: false }); ctx.restore(); }); }
function vign(a = 0.5) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 900, 250, 540, 960, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
// ---------- cards and maps
function crystalCard(key, base = '#161b28') { wFacet([[-200, -200], [1280, -200], [1280, 2120], [-200, 2120]], base, key, { cell: 170, lit: 0.22, dark: 0.3, glint: 5 }); vign(0.55); }
function cardText(lines) { DEFER.push(() => lines.forEach(([t, s, c, f, y, ls], i) => { const k = EZ.o3(clamp((TT - E() - i * 0.1) / 0.35)); ctx.save(); ctx.globalAlpha = k; krText(t, KR_CX, y + (1 - k) * 26, s, c, { font: f || KR_FONT, weight: f === KR_SERIF ? 700 : f === KR_MONO ? 700 : 900, ls: ls ?? 0, stroke: f ? 0 : 8, blur: 20 }); ctx.restore(); })); }
function mapBg(key) {
  fillAll('#06101f'); const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 1100); g.addColorStop(0, 'rgba(30,70,120,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2200, 3000);
  ctx.save(); ctx.strokeStyle = 'rgba(120,170,230,0.08)'; ctx.lineWidth = 2; for (let x = -540; x <= 1620; x += 90) { ctx.beginPath(); ctx.moveTo(x, -500); ctx.lineTo(x, 2500); ctx.stroke(); } for (let y = -500; y <= 2500; y += 90) { ctx.beginPath(); ctx.moveTo(-540, y); ctx.lineTo(1620, y); ctx.stroke(); } ctx.restore();
}
const MIRRORS = (() => { const R = RNG('mirrors'), M = []; for (let i = 0; i < 26; i++) { const a = R.r(0, TAU), r = R.r(250, 640), x = 540 + Math.cos(a) * r, y = 960 + Math.sin(a) * r * 1.2, an = R.r(0, Math.PI); M.push([x, y, an, R.r(50, 90)]); } return M; })();
const ROCK = [560, 900];
function mapLake(a = 1) { ctx.save(); ctx.globalAlpha = a; krFill(ellipsePts(540, 960, 260, 190, 0.2, 48).map(([x, y], i) => [x + Math.sin(i * 1.7) * 14, y + Math.cos(i * 2.3) * 12]), 'rgba(60,120,190,0.28)'); ctx.strokeStyle = 'rgba(120,180,240,0.6)'; ctx.lineWidth = 2; ctx.stroke(); krText('SEE', 540, 1080, 22, 'rgba(150,200,250,0.7)', { font: KR_MONO, weight: 700, ls: 6, shadow: false }); ctx.restore(); }
function mapMirrors(a = 1, hi = -1) { ctx.save(); ctx.lineCap = 'round'; MIRRORS.forEach(([x, y, an, L], i) => { ctx.strokeStyle = i === hi ? KR.yellow : `rgba(235,242,255,${0.8 * a})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - Math.cos(an) * L / 2, y - Math.sin(an) * L / 2); ctx.lineTo(x + Math.cos(an) * L / 2, y + Math.sin(an) * L / 2); ctx.stroke(); }); ctx.restore(); }
function mapRays(u, from, n = 9, key = 'ry') {   // light rays bouncing between mirrors, drawn up to progress u
  const R = RNG('rays', key); ctx.save(); ctx.strokeStyle = 'rgba(232,181,74,0.75)'; ctx.lineWidth = 2.5; ctx.setLineDash([12, 8]);
  for (let i = 0; i < n; i++) { let [x, y] = from; const pts = [[x, y]]; for (let b = 0; b < 3; b++) { const m = MIRRORS[R.i(0, MIRRORS.length - 1)]; pts.push([m[0], m[1]]); }
    let L = 0; const segs = []; for (let k = 1; k < pts.length; k++) { const d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); segs.push(d); L += d; }
    let rem = L * clamp(u * 1.2 - i * 0.03); ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let k = 1; k < pts.length && rem > 0; k++) { const f = Math.min(1, rem / segs[k - 1]); ctx.lineTo(lerp(pts[k - 1][0], pts[k][0], f), lerp(pts[k - 1][1], pts[k][1], f)); rem -= segs[k - 1]; }
    ctx.stroke(); }
  ctx.restore();
}
function rockIcon(x, y, a = 1, glow = 0) { ctx.save(); ctx.globalAlpha = a; krGlow(x, y, 120, 'rgba(232,181,74,0.7)', glow); ctx.fillStyle = KR.gold; krPoly([[x - 40, y + 20], [x - 30, y - 18], [x + 10, y - 26], [x + 40, y - 6], [x + 34, y + 20]]); ctx.fill(); ctx.fillStyle = '#1a1406'; ctx.beginPath(); ctx.arc(x, y - 2, 7, 0, TAU); ctx.fill(); ctx.restore(); }
function cornu(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); krFacets([[-120, -30], [60, -70], [130, -10], [150, 30], [110, 10], [-120, 50]], KR.gold, 'cornu', { cell: 26, lit: 0.4, glint: 2 }); krFill(ellipsePts(-120, 10, 22, 42, 0, 20), '#2a1c08'); ctx.restore(); }
function hovercraft(x, y, s, beam = 0, beamAng = 0) {
  if (beam > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y + 20 * s); ctx.rotate(beamAng); const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, `rgba(255,250,225,${0.5 * beam})`); g.addColorStop(1, 'rgba(255,250,225,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.lineTo(260, 1400); ctx.lineTo(-260, 1400); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); krFacets([[-170, 0], [-110, -38], [110, -38], [170, 0], [120, 22], [-120, 22]], '#2b3140', 'hov', { cell: 40, lit: 0.3, edges: false });
  for (let i = -2; i <= 2; i++) { ctx.fillStyle = Math.floor(TT * 3 + i) % 2 ? '#ff5a5a' : '#ffe8b0'; ctx.beginPath(); ctx.arc(i * 50, 10, 4, 0, TAU); ctx.fill(); } ctx.restore();
  krGlow(x, y + 20 * s, 60 * s, 'rgba(255,240,200,0.6)', beam);
}
// mirror forest: tall panels on the lake with reflected figures
function panelsWorld(key, figs, o = {}) {
  const hz = o.horizon ?? 1250;
  const above = () => {
    wSky(o.sky || WP.skyCool, -300, hz); depth(0, () => { if (o.sun !== false) wSun(o.sunX ?? 700, o.sunY ?? 560, 46); krFacets(krRidge(-200, 1300, hz - 10, 260, key + 'f', 8), '#b8c3d2', key + 'f', { cell: 120, edges: false, lit: 0.2, dark: 0.18 }); haze(hz, 300, 'rgba(235,242,248,', 0.7); });
    depth(0.4, () => { const R = RNG('pw', key); for (let i = 0; i < (o.n ?? 7); i++) { const x = -80 + i * 180 + R.n(40), w = R.r(110, 190), h = R.r(520, 900); panel(x, hz, w, h, () => figs && figs(true), { crack: o.crackAt != null && i === 3 ? clamp((TT - o.crackAt) / 0.4) : null }); } });
    if (figs) depth(0.8, () => figs(false));
  };
  above(); lake(hz, above, 0.55);
}

// =====================================================================
//  1. THE HOOK — the reference's first shot: a slow push on Wiress sitting on the ledge
// =====================================================================
function hookHud() {
  const tr = TT > CUE.track;
  hudTop('SIEGERIN · DISTRIKT 3', { kills: CUE.kills, track: tr ? (Math.floor(TT * 2) % 2 ? 'TRIBUT WIRD GESUCHT…  KEIN SIGNAL' : 'TRIBUT WIRD GESUCHT…') : null });
  caption();
}
const hookSit = () => wiress(588, 1035, 190, krSit(TT), { anchor: 'hip' });
SC.hook = (lt, d) => {   // the reference frame: wide, a steady push in
  ctx.save(); wcam(lt, d, 1.0, 1.22, 590, 1030); hookWorld({ onLedge: hookSit }); ctx.restore(); hookHud();
};
SC.hookSeite = (lt, d) => {   // a new angle: closer, the camera orbits sideways (the layers slide against each other)
  ctx.save(); wcam(lt, d, 1.75, 1.9, 560, 1010, -140, 0); hookWorld({ sunX: 650, onLedge: hookSit }); ctx.restore(); hookHud();
};
SC.hookSpiegel = (lt, d) => {   // starting on her reflection in the lake, tilting up to the real her
  ctx.save(); wcam(lt, d, 2.0, 1.6, 588, 1330, 0, -150); hookWorld({ onLedge: hookSit }); ctx.restore(); hookHud();
};
SC.hookTotale = (lt, d) => {   // high and wide: the whole canyon, she is a speck on the rock; pulling away
  ctx.save(); wcam(lt, d, 0.95, 0.82, 590, 1000, 60, 60); hookWorld({ onLedge: hookSit }); ctx.restore(); hookHud();
};
SC.hookKills = (lt, d) => {   // tight on her, the kill count lands
  ctx.save(); wcam(lt, d, 2.6, 2.85, 600, 985, 50, 0); hookWorld({ onLedge: hookSit }); ctx.restore(); hookHud();
};
SC.hookNah = (lt, d) => {   // closer: Wiress from the side, the camera's search box fails to lock
  ctx.save(); wcam(lt, d, 1.35, 1.5, 700, 980, 60, 0); hookWorld({ onLedge: () => wiress(588, 1035, 190, krSit(TT), { anchor: 'hip' }) }); ctx.restore();
  const j = RNG('lock', Math.floor(TT * 6)); brackets(560 + j.n(90), 700 + j.n(70), 260, 300, KR.red, 0.85, 'KEIN SIGNAL');
  hudTop('SIEGERIN · DISTRIKT 3', { kills: -9, track: 'TRIBUT WIRD GESUCHT…  KEIN SIGNAL' }); caption();
};
SC.kapitolKamera = (lt, d) => {   // the Capitol's control room: every screen shows the empty rock
  ctx.save(); wcam(lt, d, 1.05, 1.0, 540, 900); fillAll('#070a12');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = 90 + c * 310, y = 470 + r * 330, R = RNG('tv', r * 3 + c); ctx.fillStyle = '#0d1220'; ctx.fillRect(x - 10, y - 10, 290, 230);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, 270, 210); ctx.clip(); ctx.translate(x, y); ctx.scale(0.25, 0.25); ctx.translate(-250 - c * 40, -600 - r * 30); hookWorld({ onLedge: () => {} }); ctx.restore();
    ctx.globalAlpha = 0.25; for (let k = 0; k < 40; k++) { ctx.fillStyle = R.f() < 0.5 ? '#fff' : '#000'; ctx.fillRect(x + R.r(0, 270), y + R.r(0, 210), R.r(4, 40), 2); } ctx.globalAlpha = 1;
    krText('KEIN SIGNAL', x + 135, y + 195, 18, KR.red, { font: KR_MONO, weight: 700, ls: 2, shadow: false });
  }
  ctx.restore();
  for (let i = 0; i < 3; i++) krFigure(250 + i * 300, 2150, 1100, { color: '#05070c', rim: 'rgba(120,160,230,0.5)', hair: i === 1 ? 'long' : 'messy' });
  vign(0.5); hudTop('KAPITOL · ÜBERWACHUNG', { title: 'DIE 49. HUNGERSPIELE' }); caption();
};

// =====================================================================
//  2. THE MIRROR ARENA
// =====================================================================
SC.titel49 = (lt, d) => {
  ctx.save(); wcam(lt, d, 1.0, 1.08); crystalCard('t49'); ctx.restore();
  cardText([['PANEM-ÜBERTRAGUNG', 26, '#aab4c4', KR_MONO, 640, 6], ['DIE 49.', 150, '#f4f2ea', KR_SERIF, 840], ['HUNGERSPIELE', 92, '#f4f2ea', KR_SERIF, 960]]);
  DEFER.push(() => { const k = EZ.o3(clamp((TT - E() - 0.3) / 0.5)); ctx.fillStyle = KR.gold; ctx.fillRect(KR_CX - 180 * k, 1005, 360 * k, 3); }); caption();
};
SC.zeitleiste = (lt, d) => {
  ctx.save(); wcam(lt, d, 1.08, 1.0); crystalCard('t49'); ctx.restore();
  cardText([['PANEM-ÜBERTRAGUNG', 26, '#aab4c4', KR_MONO, 640, 6], ['DIE 49.', 150, '#f4f2ea', KR_SERIF, 840], ['HUNGERSPIELE', 92, '#f4f2ea', KR_SERIF, 960]].map((l) => { l[4] -= 0; return l; }));
  DEFER.push(() => {
    const y = 1130, x0 = 300, x1 = 780, u = EZ.io(clamp((TT - E() - 0.2) / 1.2));
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x0, y - 1, x1 - x0, 2);
    for (const [x, n, who, on] of [[x0, '49.', 'WIRESS', 1], [x1, '50.', 'HAYMITCH', u > 0.95]]) { ctx.fillStyle = on ? KR.gold : 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(x, y, 10, 0, TAU); ctx.fill(); krText(n, x, y - 26, 30, KR.gold, { weight: 800, shadow: false }); krText(who, x, y + 46, 24, '#d6d8e2', { font: KR_MONO, weight: 700, ls: 3, shadow: false }); }
    const px = lerp(x0, x1, u); krGlow(px, y, 50, 'rgba(232,181,74,0.9)'); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px, y, 6, 0, TAU); ctx.fill();
    krText('1 JAHR', (x0 + x1) / 2, y + 100, 28, KR.yellow, { weight: 800, shadow: false });
  });
  caption();
};
SC.spiegelArena = (lt, d) => {   // the wide arena: mirror cliffs around a lake
  ctx.save(); wcam(lt, d, 1.12, 1.0, 540, 1000, -60, 0);
  const above = () => { wSky(WP.skyCool); depth(0, () => { wSun(760, 640, 50); krFacets(krRidge(-300, 1400, 1150, 330, 'sa1', 8), '#cdd5e0', 'sa1', { cell: 140, edges: false, lit: 0.25, dark: 0.2 }); haze(1140, 260, 'rgba(235,242,248,', 0.6); });
    depth(0.4, () => { for (let i = 0; i < 6; i++) wFacet(krSpire(-60 + i * 230, 1160, 160 + (i % 2) * 60, 380 + (i % 3) * 160, (i % 2 ? 1 : -1) * 20), ['#9fb0c6', '#b8c6d6', '#8fa1b8'][i % 3], 'sas' + i, { cell: 70, glint: 2, lit: 0.4 }); });
    depth(0.9, () => { wallL('saL', '#8796ad'); }); };
  above(); lake(1170, above, 0.66); ctx.restore(); hud();
};
SC.klippen = (lt, d) => {   // cliffs and boulders: everything reflects; a tribute walks between boulders
  ctx.save(); wcam(lt, d, 1.0, 1.1, 540, 1050, 80, 0);
  const above = () => { wSky(WP.skyCool); depth(0, () => { wSun(300, 700, 44); krFacets(krRidge(-300, 1400, 1100, 420, 'kl1', 6), '#a9b6c8', 'kl1', { cell: 150, edges: false, lit: 0.4, dark: 0.3, glint: 4 }); haze(1120, 220, 'rgba(235,242,248,', 0.5); });
    depth(0.5, () => { for (let i = 0; i < 4; i++) { const x = 80 + i * 300; wFacet([[x - 120, 1180], [x - 90, 1060], [x, 1010], [x + 110, 1050], [x + 130, 1180]], '#9aa9bd', 'bo' + i, { cell: 50, lit: 0.5, glint: 1 }); } trib(470 + lt * 70, 1180, 230, krWalk(TT, 0.9, 0.4)); }); };
  above(); lake(1185, above, 0.6); ctx.restore(); hud();
};
SC.hoehle = (lt, d) => {   // inside a mirrored cave: a silhouette in the opening
  ctx.save(); wcam(lt, d, 1.18, 1.0, 540, 900);
  wSky(WP.skyCool); wSun(560, 760, 40); haze(1000, 300, 'rgba(235,242,248,', 0.6);
  trib(540, 1080, 260, krWalk(TT, 0.6, 0.25));
  ctx.save(); const R = RNG('cave'); ctx.beginPath(); ctx.rect(-500, -500, 2200, 3000); const hole = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, r = 250 + R.n(60); hole.push([540 + Math.cos(a) * r * 0.9, 900 + Math.sin(a) * r * 1.25]); } hole.reverse(); krPoly(hole); ctx.closePath();
  ctx.moveTo(-500, -500); ctx.rect(-500, -500, 2200, 3000); ctx.clip('evenodd');
  wFacet([[-500, -500], [1700, -500], [1700, 2500], [-500, 2500]], '#3b4456', 'cav', { cell: 130, lit: 0.45, dark: 0.45, glint: 5 }); ctx.restore();
  ctx.restore(); vign(0.4); hud();
};
SC.seen = (lt, d) => {   // lakes everywhere: a wide, perfectly still view
  ctx.save(); wcam(lt, d, 1.0, 1.12, 540, 1000, 0, 40);
  const above = () => { wSky(WP.sky); depth(0, () => { wSun(540, 900, 56); krFacets(krRidge(-300, 1400, 1020, 230, 'se1', 9), '#c9c3cc', 'se1', { cell: 120, edges: false, lit: 0.2, dark: 0.15 }); haze(1010, 200); });
    depth(0.5, () => { for (let i = 0; i < 5; i++) wFacet(krSpire(i * 250 - 40, 1030, 120, 220 + (i % 2) * 120, 0), '#a9aebf', 'ses' + i, { cell: 50 }); }); };
  above(); lake(1030, above, 0.8);
  ripples(300, 1300, E() + 0.4, 3, 160); ctx.restore(); hud();
};
SC.seenNah = (lt, d) => {   // a still lake surface, a drop falls, the mirror shivers
  ctx.save(); wcam(lt, d, 1.1, 1.0, 540, 1100);
  const above = () => { wSky(WP.sky, -300, 900); wSun(620, 640, 50); wFacet(krRidge(-300, 1400, 900, 300, 'sn1', 6), '#9aa6b8', 'sn1', { cell: 140 }); wallR('snR', '#8c98ab'); };
  above(); lake(900, above, 0.85); ripples(520, 1250, E() + 0.5, 4, 340);
  const dt = TT - (E() + 0.2); if (dt > 0 && dt < 0.3) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(520, 900 + dt / 0.3 * 350, 6, 12, 0, 0, TAU); ctx.fill(); }
  ctx.restore(); hud();
};
SC.spiegelwald = (lt, d) => {   // the plan: a forest of mirror panels on the lake, tributes walking through it
  ctx.save(); wcam(lt, d, 1.0, 1.1, 540, 1100, -80, 0);
  panelsWorld('sw', (refl) => { trib(300 + lt * 60, 1250, 220, krWalk(TT, 0.8, 0.4)); trib(620 - lt * 50, 1250, 200, krWalk(TT + 0.4, 0.8, 0.4), { flip: true }); trib(860, 1250, 180, krWalk(TT + 0.2, 0.7, 0.3)); });
  ctx.restore(); hud();
};
SC.echt = (lt, d) => {   // what is real? one tribute, many reflections around
  ctx.save(); wcam(lt, d, 1.15, 1.0, 540, 1050);
  const f = () => trib(540, 1250, 300, { ...krIdle(TT), head: Math.sin(TT * 2.5) * 0.35 });
  panelsWorld('ec', (refl) => { if (refl) { trib(300, 1250, 300, krIdle(TT)); trib(760, 1250, 300, krIdle(TT + 1)); } else f(); }, { n: 6 });
  ctx.restore(); tag('WAS IST ECHT?', KR_CX, 560, KR.yellow, ev(E() + 0.4, 0.2), 34); hud();
};
SC.rennt = (lt, d) => {   // someone runs at you
  ctx.save(); wcam(lt, d, 1.0, 1.25, 540, 1150);
  const k = clamp(lt / d); panelsWorld('rn', () => trib(540 + Math.sin(TT * 2) * 20, 1250, 160 + 420 * k * k, krRun(TT, 1.9), { hair: 'messy' }), { n: 6 });
  ctx.restore(); vign(0.4 + 0.3 * k); hud();
};
SC.meter = (lt, d) => {   // ...but he is 15 metres behind you (a measured line between the reflection and the real one)
  ctx.save(); wcam(lt, d, 1.05, 1.0, 540, 1050, 60, 0);
  panelsWorld('mt', (refl) => { if (!refl) { trib(260, 1250, 230, krIdle(TT), { hair: 'long' }); trib(900, 1250, 150, krRun(TT, 1.8)); } }, { n: 5 });
  ctx.restore();
  const u = EZ.io(clamp((TT - E() - 0.3) / 0.8)); DEFER.push(() => { ctx.save(); ctx.strokeStyle = KR.yellow; ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.beginPath(); ctx.moveTo(300, 1290); ctx.lineTo(lerp(300, 880, u), 1290); ctx.stroke(); ctx.restore(); if (u > 0.9) krText('15 M', 590, 1270, 40, KR.yellow, { weight: 900, stroke: 6 }); });
  label('ECHT', 880, 1000, KR.yellow, ev(E() + 0.9, 0.2)); hud();
};
SC.selbst = (lt, d) => {   // ...or it is just you: a tribute facing its own reflection
  ctx.save(); wcam(lt, d, 1.0, 1.2, 600, 1050);
  const hz = 1250, pose = { ...krIdle(TT), armR: lerp(-0.1, -1.4, EZ.io(clamp(lt / 1.2))), elR: 0.3 };
  const above = () => { wSky(WP.skyCool, -300, hz); wSun(820, 600, 46); haze(hz, 300, 'rgba(235,242,248,', 0.7);
    panel(560, hz, 360, 1000, () => trib(740, hz, 420, pose)); trib(460, hz, 420, pose); };
  above(); lake(hz, above, 0.55); ctx.restore(); hud();
};
SC.angriff = (lt, d) => {   // it works: a tribute attacks a reflection, the mirror cracks
  const hit = E() + 0.7; ctx.save(); wshake(hit, 22); wcam(lt, d, 1.0, 1.1, 540, 1050);
  const k = clamp((TT - E()) / 0.7), pose = TT < hit ? krRun(TT, 1.8) : { ...krIdle(TT), armR: -1.6, elR: 0.1, lean: 0.35, legL: 0.3, legR: -0.4 };
  const hz = 1250, x = lerp(200, 470, k);
  const above = () => { wSky(WP.skyCool, -300, hz); wSun(800, 560, 44); haze(hz, 300, 'rgba(235,242,248,', 0.7);
    panel(520, hz, 380, 1000, () => trib(x + 320, hz, 360, pose, { flip: true }), { crack: TT > hit ? clamp((TT - hit) / 0.35) : null }); trib(x, hz, 360, pose, { hair: 'messy' }); };
  above(); lake(hz, above, 0.55); ctx.restore(); krFlash((TT - hit) / 0.25, '#ffffff', 0.5); hud();
};
SC.angriff2 = (lt, d) => {   // tributes fighting their reflections (wide)
  ctx.save(); wcam(lt, d, 1.1, 1.0, 540, 1100, 60, 0);
  panelsWorld('a2', (refl) => { trib(220, 1250, 200, { ...krRun(TT, 1.6), armR: -1.8 }); trib(560, 1250, 210, { ...krIdle(TT), armR: -1.6 + Math.sin(TT * 9) * 0.6, armL: -0.9, lean: 0.3 }); trib(880, 1250, 190, krRun(TT + 0.3, 2), { flip: true }); }, { n: 6, crackAt: E() + 0.3 });
  ctx.restore(); hud();
};
SC.flucht = (lt, d) => {   // ...and run from themselves: a tribute flees its own reflection
  ctx.save(); wcam(lt, d, 1.0, 1.06, 540, 1100, -120, 0);
  panelsWorld('fl', (refl) => { const x = 700 - lt * 260; trib(x, 1250, 260, krRun(TT, 2.1), { flip: true }); if (refl) trib(x + 200, 1250, 260, krRun(TT, 2.1), { flip: true }); }, { n: 7 });
  ctx.restore(); vign(0.4); hud();
};
SC.spielmacher = (lt, d) => {   // the Gamemakers at their consoles: the beetle release
  ctx.save(); wcam(lt, d, 1.0, 1.08, 540, 900); fillAll('#07090f'); krGlow(540, 700, 900, 'rgba(90,140,220,0.25)');
  ctx.fillStyle = '#0d1424'; ctx.fillRect(140, 420, 800, 560); ctx.save(); ctx.beginPath(); ctx.rect(150, 430, 780, 540); ctx.clip(); ctx.translate(150, 430); ctx.scale(0.72, 0.5); ctx.translate(0, -500); SC.klippenWide(); ctx.restore();
  krText('FREIGABE: SCHWARM', 540, 405, 30, KR.red, { font: KR_MONO, weight: 700, ls: 4, shadow: false });
  for (let i = 0; i < 4; i++) krFigure(150 + i * 260, 1800, 760, { color: '#04060b', rim: 'rgba(120,170,240,0.55)', hair: i % 2 ? 'long' : 'messy', pose: { ...krIdle(TT + i), armL: -0.9, armR: -1.0 + (i === 1 ? Math.sin(TT * 6) * 0.2 : 0) } });
  ctx.restore(); vign(0.5); hudTop('SPIELMACHER · KONTROLLRAUM'); caption();
};
SC.klippenWide = () => { wSky(WP.skyCool); wSun(300, 700, 44); krFacets(krRidge(-300, 1400, 1100, 420, 'kl1', 6), '#a9b6c8', 'kl1', { cell: 150, edges: false, lit: 0.4, dark: 0.3 }); krFill([[-300, 1100], [1400, 1100], [1400, 1600], [-300, 1600]], '#5d687e'); };
SC.kaefer = (lt, d) => {   // a swarm of silver beetles pours over the cliff
  ctx.save(); wcam(lt, d, 1.0, 1.12, 540, 1000, 40, 0);
  const above = () => { wSky(WP.sky); depth(0, () => { wSun(700, 700, 44); haze(1100, 300); }); depth(0.5, () => { wFacet([[-200, 1200], [-200, 300], [200, 200], [520, 420], [700, 700], [900, 1200]], '#8f9bb0', 'kc', { glint: 4 }); }); };
  above(); lake(1200, above, 0.6);
  beetles(380 + lt * 120, 700 + lt * 160, 180, 260, 'b1', 0.1); ctx.restore(); hud();
};
SC.kaeferJagd = (lt, d) => {   // they blend into the rock — and a tribute runs from them
  ctx.save(); wcam(lt, d, 1.1, 1.0, 540, 1050, -60, 0);
  const above = () => { wSky(WP.skyDusk); depth(0, () => { wSun(800, 760, 46); haze(1150, 260, 'rgba(240,200,170,', 0.5); }); depth(0.5, () => { wFacet([[-200, 1200], [-200, 200], [400, 120], [780, 500], [1300, 600], [1300, 1200]], '#8f9bb0', 'kj', { cell: 120, glint: 3 }); }); };
  above(); lake(1200, above, 0.6);
  const x = 300 + lt * 330; beetles(x - 260, 1050, 140, 200, 'b2', clamp(0.8 - lt * 0.2)); beetles(600, 600, 120, 280, 'b3', 0.85);
  trib(x, 1200, 230, krRun(TT, 2.2), { hair: 'messy' }); ctx.restore(); vign(0.45); hud();
};

// =====================================================================
//  3. THE PUZZLE
// =====================================================================
SC.wiressPortrait = (lt, d) => {   // Wiress among the mirrors, still, while the others run
  ctx.save(); wcam(lt, d, 1.0, 1.1, 540, 1000);
  panelsWorld('wp', (refl) => { if (!refl) wiress(540, 1250, 470, { ...krIdle(TT), head: 0.2 + Math.sin(TT * 0.8) * 0.15 }); trib(180 + lt * 200, 1250, 170, krRun(TT, 2)); trib(980 - lt * 230, 1250, 160, krRun(TT + 0.5, 2.1), { flip: true }); }, { sky: WP.sky, sunX: 560, sunY: 700, n: 6 });
  ctx.restore(); label('WIRESS', 640, 640, '#ffffff', ev(E() + 0.2, 0.2), 40); sub2('DISTRIKT 3 · TECHNIK', 640, 690, '#d6d8e2', ev(E() + 0.35, 0.2)); hud();
};
SC.distrikt3 = (lt, d) => {   // District 3: circuits and wires
  ctx.save(); wcam(lt, d, 1.12, 1.0); fillAll('#060a14');
  const R = RNG('circ'); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 46; i++) { let x = R.r(0, 1080), y = R.r(300, 1600); const L = R.r(4, 9), u = clamp((TT - E()) * 1.5 - i * 0.015); ctx.strokeStyle = `rgba(95,227,255,${0.25 + 0.5 * R.f()})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); for (let s = 0; s < L * u; s++) { if (R.f() < 0.5) x += R.r(-90, 90); else y += R.r(-90, 90); ctx.lineTo(x, y); } ctx.stroke(); ctx.fillStyle = KR.cyan; ctx.beginPath(); ctx.arc(x, y, 5, 0, TAU); ctx.fill(); } ctx.restore();
  ctx.restore(); cardText([['DISTRIKT', 60, '#d6e8ff', KR_SERIF, 860, 8], ['3', 260, '#5fe3ff', null, 1100], ['TECHNIK', 34, '#aab4c4', KR_MONO, 1180, 10]]); caption();
};
SC.raetsel = (lt, d) => {   // chaos around her; she only watches the light
  ctx.save(); wcam(lt, d, 1.0, 1.15, 540, 1000);
  panelsWorld('rt', (refl) => { if (!refl) wiress(540, 1250, 380, { ...krIdle(TT), head: -0.25, armR: -0.6, elR: 1.6 }); for (let i = 0; i < 3; i++) trib(lerp(-100, 1180, mod(TT * 0.45 + i * 0.35, 1)), 1250, 150, krRun(TT + i, 2.1)); }, { sky: WP.sky, sunX: 540, sunY: 620, n: 6 });
  ctx.restore(); hud();
};
SC.puzzle = (lt, d) => {   // ...a puzzle: angle lines from her eyes
  ctx.save(); wcam(lt, d, 1.0, 1.08, 540, 960); fillAll('#0a1222');
  ctx.globalAlpha = 0.5; panel(140, 1300, 180, 820, null); panel(760, 1300, 180, 820, null); ctx.globalAlpha = 1;
  wiress(540, 1300, 420, { ...krIdle(TT), head: -0.15 });
  const u = EZ.io(clamp((TT - E()) / 0.8)); ctx.save(); ctx.strokeStyle = 'rgba(232,181,74,0.85)'; ctx.lineWidth = 2.5; ctx.setLineDash([10, 8]);
  for (const [x, y] of [[230, 700], [850, 760], [230, 1100], [850, 1050]]) { ctx.beginPath(); ctx.moveTo(548, 925); ctx.lineTo(lerp(548, x, u), lerp(925, y, u)); ctx.stroke(); }
  ctx.restore(); ctx.restore();
  if (u > 0.8) { tag('41,2°', 330, 760, KR.yellow, 1, 26); tag('63,7°', 760, 820, KR.yellow, 1, 26); }
  hudTop('ANALYSE · WIRESS'); caption();
};
SC.winkel = (lt, d) => {   // the tactical map: the mirrors around the lake
  ctx.save(); wcam(lt, d, 1.1, 1.0); mapBg('w1'); mapLake(); mapMirrors(EZ.o3(clamp((TT - E()) / 0.6))); ctx.restore();
  hudTop('ARENA-KARTE · SPIEGEL'); caption();
};
SC.licht = (lt, d) => {   // where the light goes: rays bouncing from mirror to mirror
  ctx.save(); wcam(lt, d, 1.0, 1.1); mapBg('w1'); mapLake(); mapMirrors(); mapRays(clamp((TT - E()) / 1.0), [540, 300], 10, 'l1'); ctx.restore();
  hudTop('ARENA-KARTE · LICHT'); caption();
};
SC.sicht = (lt, d) => {   // what can be seen from where: view cones of the tributes
  ctx.save(); wcam(lt, d, 1.1, 1.0); mapBg('w1'); mapLake(); mapMirrors(); mapRays(1, [540, 300], 10, 'l1');
  const R = RNG('cones'); for (let i = 0; i < 6; i++) { const a = R.r(0, TAU), x = 540 + Math.cos(a) * 520, y = 960 + Math.sin(a) * 620, an = Math.atan2(960 - y, 540 - x) + R.n(0.3) + Math.sin(TT + i) * 0.1;
    ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.fillStyle = 'rgba(255,90,90,0.13)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 520, -0.3, 0.3); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.fillStyle = KR.red; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); }
  ctx.restore(); hudTop('ARENA-KARTE · SICHTLINIEN'); caption();
};
SC.entdeckt = (lt, d) => {   // ...and she finds it: every line misses one point
  ctx.save(); wcam(lt, d, 1.0, 1.25, ROCK[0], ROCK[1]); mapBg('w1'); mapLake(); mapMirrors(); mapRays(1, [540, 300], 10, 'l1');
  const u = clamp((TT - E() - 0.6) / 0.4); rockIcon(...ROCK, u, u); ctx.restore(); hudTop('ARENA-KARTE · ANALYSE'); caption();
};
SC.blindspot = (lt, d) => {   // "TOTER WINKEL": the one rock nobody can see
  ctx.save(); wcam(lt, d, 1.3, 1.45, ROCK[0], ROCK[1]); mapBg('w1'); mapLake(); mapMirrors(); mapRays(1, [540, 300], 10, 'l1'); rockIcon(...ROCK, 1, 0.6 + 0.4 * Math.sin(TT * 6));
  ctx.restore(); tag('TOTER WINKEL', KR_CX, 760, KR.yellow, popS(E() + 0.1), 40); hudTop('ARENA-KARTE · ANALYSE'); caption();
};
SC.felsSee = (lt, d) => {   // the rock over the lake, in daylight, with the label
  ctx.save(); wcam(lt, d, 1.0, 1.12, 600, 1050, -40, 0); hookWorld({ sky: WP.skyCool, sunX: 760, sunY: 820, tipX: 680 }); ctx.restore();
  tag('TOTER WINKEL', 600, 1260, KR.yellow, 1, 36); brackets(450, 880, 300, 200, KR.yellow, 0.7 + 0.3 * Math.sin(TT * 5)); hud();
};
SC.niemand = (lt, d) => {   // tributes on the far shore: their view cones slide past the rock
  ctx.save(); wcam(lt, d, 1.05, 1.0, 540, 1050, 80, 0);
  hookWorld({ sky: WP.skyCool, sunX: 800, sunY: 760, tipX: 640, onLedge: () => wiress(588, 1035, 190, krSit(TT), { anchor: 'hip' }) });
  for (let i = 0; i < 2; i++) { const x = 820 + i * 120 - lt * 60; trib(x, 1168, 110, krWalk(TT + i, 0.8, 0.35), { flip: true }); }
  ctx.restore(); hud();
};
SC.niemandSieht = (lt, d) => {   // what the tribute sees: an empty rock (point of view)
  ctx.save(); wcam(lt, d, 1.6, 1.75, 590, 1010); hookWorld({ sky: WP.skyCool, sunX: 800, sunY: 760, tipX: 640 }); ctx.restore();
  brackets(300, 650, 480, 420, KR.yellow, 1); tag('NIEMAND', KR_CX, 620, KR.yellow, 1, 34); vign(0.6); hud();
};
SC.imFreien = (lt, d) => {   // ...though she sits right out in the open
  ctx.save(); wcam(lt, d, 1.0, 1.25, 590, 1040);
  hookWorld({ sky: WP.skyCool, sunX: 760, sunY: 820, tipX: 640, onLedge: () => wiress(588, 1035, 190, krSit(TT), { anchor: 'hip' }) });
  trib(820 - lt * 90, 1168, 120, krWalk(TT, 0.9, 0.35), { flip: true }); ctx.restore(); hud();
};
SC.klettert = (lt, d) => {   // she climbs up onto the rock
  ctx.save(); wcam(lt, d, 1.6, 1.5, 560, 1080);
  hookWorld({ tipX: 640, onLedge: () => { const u = clamp(lt / d); if (u < 0.75) wiress(540, 1035 + 120 * (1 - u / 0.75), 200, krClimb(TT, 1.2)); else wiress(560, 1035, 200, { ...krIdle(TT), crouch: 0.5 * (1 - (u - 0.75) / 0.25) }); } });
  ctx.restore(); hud();
};
SC.bleibt = (lt, d) => {   // and stays: the sun races across the sky (time-lapse)
  ctx.save(); wcam(lt, d, 1.0, 1.1, 590, 1030);
  const u = clamp(lt / d); hookWorld({ sunX: lerp(300, 820, u), sunY: 900 - Math.sin(u * Math.PI) * 300, onLedge: () => wiress(588, 1035, 190, krSit(TT), { anchor: 'hip' }) });
  ctx.restore(); tag('TAG 1 → TAG 2', 760, 560, '#ffffff', ev(E() + 0.2, 0.2), 26); hud();
};
SC.trinkt = (lt, d) => {   // she eats, she drinks from the lake
  ctx.save(); wcam(lt, d, 1.7, 1.85, 620, 1090);
  const sip = Math.sin(TT * 1.5); hookWorld({ tipX: 660, onLedge: () => wiress(600, 1035, 200, { ...krIdle(TT), crouch: 0.85, lean: 0.55 + sip * 0.08, armL: -0.5, armR: -0.9 - sip * 0.4, elL: 0.4, elR: 1.2 + sip * 0.3, head: 0.35 }) });
  ripples(650, 1250, E() + 0.4, 3, 140); ctx.restore(); hud();
};
SC.schlaeft = (lt, d) => {   // night: asleep, curled into a little ball
  ctx.save(); wcam(lt, d, 1.3, 1.45, 600, 1040);
  const above = () => { wSky(WP.skyNight, -300, 1200); krStars('ns', 120, 1100); depth(0, () => { ctx.fillStyle = '#e8eef8'; ctx.beginPath(); ctx.arc(640, 760, 40, 0, TAU); ctx.fill(); krGlow(640, 760, 300, 'rgba(200,220,255,0.35)'); krLight(640, 760); });
    depth(0.75, () => { wallL('nl', '#3a4458'); wallR('nr', '#3a4458'); }); depth(0.55, () => { ledge(-100, 640, 1035, 'lg'); curled(560, 1035, 1.6); }); };
  above(); lake(1165, above, 0.6); ctx.restore(); hud();
};
SC.vorbei = (lt, d) => {   // for days, everyone walks right past her
  ctx.save(); wcam(lt, d, 1.0, 1.1, 560, 1060, -50, 0);
  hookWorld({ sky: WP.skyDusk, sunX: 760, sunY: 900, onLedge: () => wiress(588, 1035, 190, krSit(TT), { anchor: 'hip' }) });
  for (let i = 0; i < 3; i++) trib(lerp(1100, -100, mod(lt * 0.35 + i * 0.3, 1)), 1168, 120 - i * 10, krWalk(TT + i, 0.9, 0.4), { flip: true });
  ctx.restore(); hud();
};
SC.vorbeiNah = (lt, d) => {   // a tribute passes a metre from her rock; she holds still
  ctx.save(); wcam(lt, d, 1.8, 1.9, 600, 1030);
  hookWorld({ sky: WP.skyDusk, sunX: 760, sunY: 900, onLedge: () => wiress(588, 1035, 190, { ...krSit(TT, 0), head: 0.3 }) });
  trib(lerp(900, 300, clamp(lt / d)), 1168, 170, krWalk(TT, 1, 0.45), { flip: true, hair: 'messy' });
  ctx.restore(); vign(0.5); hud();
};

// =====================================================================
//  4. THE FINAL
// =====================================================================
SC.zwei = (lt, d) => {
  ctx.save(); wcam(lt, d, 1.0, 1.08); crystalCard('zw', '#1a1424'); ctx.restore();
  DEFER.push(() => { const k = springMove(E(), 0.5, 1, SPRING.heavy); ctx.save(); ctx.translate(KR_CX, 1000); ctx.scale(k, k); krGlow(0, -130, 380, 'rgba(255,59,59,0.35)'); krText('2', 0, 0, 420, KR.red, { stroke: 14 }); ctx.restore(); krText('TRIBUTE ÜBRIG', KR_CX, 1090, 34, '#e8c4c4', { font: KR_MONO, weight: 700, ls: 6, shadow: false }); });
  hudTop('LETZTER TAG'); caption();
};
SC.duell = (lt, d) => {   // Wiress on her rock — and the boy from District 6 on the shore
  ctx.save(); wcam(lt, d, 1.0, 1.06, 560, 1060, 40, 0);
  hookWorld({ sky: WP.skyDusk, sunX: 700, sunY: 980, onLedge: () => wiress(588, 1035, 190, krSit(TT), { anchor: 'hip' }) });
  boy(880, 1168, 150, krWalk(TT, 0.6, 0.3), { flip: true }); ctx.restore();
  label('WIRESS', 470, 760, '#ffffff', 1, 26); sub2('DISTRIKT 3', 470, 800); label('DISTRIKT 6', 820, 860, '#ffb27a', ev(E() + 0.3, 0.2), 26); hud();
};
SC.junge = (lt, d) => {   // the boy hunts along the shore with a spear
  ctx.save(); wcam(lt, d, 1.1, 1.2, 540, 1150, -60, 0);
  panelsWorld('jg', (refl) => { const x = 300 + lt * 120; boy(x, 1250, 380, { ...krWalk(TT, 0.7, 0.35), armR: -1.2, elR: 0.6, head: Math.sin(TT * 1.5) * 0.3 }); if (!refl) { ctx.strokeStyle = '#11141b'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x + 40, 1250 - 360); ctx.lineTo(x + 160, 1250 - 200); ctx.stroke(); } }, { sky: WP.skyDusk, sunX: 760, sunY: 900, n: 6 });
  ctx.restore(); label('DISTRIKT 6', 640, 700, '#ffb27a', 1, 26); hud();
};
SC.zug = (lt, d) => {   // tension: close on Wiress, the boy's shape behind
  ctx.save(); wcam(lt, d, 2.2, 2.35, 590, 1000);
  hookWorld({ sky: WP.skyDusk, sunX: 700, sunY: 980, onLedge: () => wiress(588, 1035, 190, { ...krSit(TT, 0), head: 0.35 }) });
  ctx.restore(); vign(0.65); hud();
};
SC.zugNah = (lt, d) => {   // her hands press on the rock, she breathes — the long pause
  ctx.save(); wcam(lt, d, 3.0, 3.3, 575, 1010);
  hookWorld({ sky: WP.skyDusk, sunX: 700, sunY: 980, onLedge: () => wiress(588, 1035, 190, { ...krSit(TT, 0), armL: -0.1, armR: -0.2, lean: -0.08 + Math.sin(TT * 3) * 0.02, head: 0.05 }) });
  ctx.restore(); vign(0.7); hud();
};
SC.stehtAuf = (lt, d) => {   // she stands up, against the sun
  ctx.save(); wcam(lt, d, 1.6, 1.45, 590, 1000);
  const u = EZ.io(clamp(lt / 0.8));
  hookWorld({ sky: WP.skyDusk, sunX: 600, sunY: 960, onLedge: () => wiress(590, 1035, 200, u < 1 ? { crouch: 1 - u, lean: 0.3 * (1 - u), armL: 0.3, armR: -0.3 } : krIdle(TT)) });
  ctx.restore(); hud();
};
SC.siehtSie = (lt, d) => {   // the boy turns: he sees her
  ctx.save(); wcam(lt, d, 1.2, 1.35, 400, 1100);
  panelsWorld('ss', (refl) => { boy(400, 1250, 520, { ...krIdle(TT), head: lerp(0.4, -0.1, EZ.o3(clamp(lt / 0.4))), armR: -0.5, elR: 0.8 }); }, { sky: WP.skyDusk, sunX: 760, sunY: 900, n: 5 });
  ctx.restore(); hud();
};
SC.zehn = (lt, d) => {   // ...in ten places at once
  ctx.save(); wcam(lt, d, 1.0, 1.12, 540, 1050);
  const hz = 1250; const above = () => { wSky(WP.skyDusk, -300, hz); wSun(540, 880, 50); haze(hz, 300, 'rgba(240,200,170,', 0.6);
    for (let i = 0; i < 5; i++) { const x = -40 + i * 230; panel(x, hz, 180, 900, () => wiress(x + 90, hz, 300, krIdle(TT + i * 0.2))); } };
  above(); lake(hz, above, 0.6); ctx.restore();
  const n = Math.min(10, 1 + Math.floor((TT - E()) * 8)); DEFER.push(() => krText('×' + n, 860, 600, 90, KR.yellow, { weight: 900, stroke: 8 })); hud();
};
SC.sprung = (lt, d) => {   // he runs and jumps at the wrong one
  ctx.save(); wcam(lt, d, 1.0, 1.1, 540, 1100, 80, 0);
  const tj = CUE.jump - E(), k = lt - tj, hz = 1250;
  const pose = k < 0 ? krRun(TT, 2.2) : krLeap(clamp(k / 0.4)), x = k < 0 ? 160 + lt * 230 : 160 + tj * 230 + k * 520, y = k < 0 ? hz : hz - Math.sin(clamp(k / 0.9) * Math.PI) * 220;
  const above = () => { wSky(WP.skyDusk, -300, hz); wSun(700, 880, 50); haze(hz, 300, 'rgba(240,200,170,', 0.6); for (let i = 0; i < 4; i++) { const px = 380 + i * 200; panel(px, hz, 160, 900, () => wiress(px + 80, hz, 280, krIdle(TT))); } boy(x, y, 300, pose); };
  above(); lake(hz, above, 0.6); ctx.restore(); hud();
};
SC.kopf = (lt, d) => {   // he hits his head on the mirror rock
  const hit = CUE.head; ctx.save(); wshake(hit, 34, 4); wcam(lt, d, 1.4, 1.3, 600, 1100);
  const hz = 1250, k = clamp((TT - E()) / Math.max(0.1, hit - E())), a = TT - hit;
  const above = () => { wSky(WP.skyDusk, -300, hz); haze(hz, 300, 'rgba(240,200,170,', 0.6); panel(560, hz, 300, 1000, () => wiress(710, hz, 380, krIdle(TT)), { crack: a > 0 ? clamp(a / 0.3) : null });
    boy(a < 0 ? lerp(200, 520, k) : 520 - a * 60, a < 0 ? hz - 180 : hz - 180 + a * 200, 380, a < 0 ? krLeap(1) : { ...krLeap(0.3), lean: -0.6 - a }); };
  above(); lake(hz, above, 0.6); ctx.restore(); krFlash(a / 0.2, '#ffffff', 0.8); hud();
};
SC.see = (lt, d) => {   // he falls into the lake: the splash
  ctx.save(); wcam(lt, d, 1.0, 1.08, 540, 1150); const hz = 1250, a = TT - CUE.splash + 0.1;
  const above = () => { wSky(WP.skyDusk, -300, hz); wSun(700, 880, 50); haze(hz, 300, 'rgba(240,200,170,', 0.6); for (let i = 0; i < 4; i++) panel(-20 + i * 290, hz, 170, 880, null); if (a < 0.1) boy(540, hz - 120 + Math.max(0, a + 0.4) * 400, 320, { ...krLeap(0.2), lean: -1.4 }); };
  above(); lake(hz, above, 0.6);
  if (a > 0) { const R = RNG('spl'); const col = Math.max(0, 1 - a / 0.6); if (col > 0) { ctx.fillStyle = `rgba(240,248,255,${0.85 * col})`; ctx.beginPath(); ctx.moveTo(470, hz + 10); ctx.quadraticCurveTo(540, hz - 520 * Math.sin(Math.min(1, a / 0.3) * Math.PI / 2) * col, 610, hz + 10); ctx.fill(); krGlow(540, hz - 100, 300, 'rgba(255,255,255,0.6)', col); }
    for (let i = 0; i < 90; i++) { const vx = R.n(420), vy = R.r(-1300, -400), t = a; const x = 540 + vx * t, y = hz + vy * t + 1600 * t * t; if (y < hz + 5) { ctx.fillStyle = 'rgba(240,248,255,0.95)'; ctx.beginPath(); ctx.ellipse(x, y, 8, 14, 0, 0, TAU); ctx.fill(); } } ripples(540, hz + 30, CUE.splash - 0.1, 4, 420); }
  ctx.restore(); hud();
};
SC.ringe = (lt, d) => {   // the rings calm down; he does not come up — the cannon
  const c = CUE.cannon; ctx.save(); wshake(c, 16); wcam(lt, d, 1.1, 1.0, 540, 1150);
  const hz = 1250; const above = () => { wSky(WP.skyDusk, -300, hz); wSun(700, 880, 50); haze(hz, 300, 'rgba(240,200,170,', 0.6); for (let i = 0; i < 4; i++) panel(-20 + i * 290, hz, 170, 880, null); };
  above(); lake(hz, above, 0.6); ripples(540, hz + 30, E() - 0.4, 4, 520); ctx.restore(); krFlash((TT - c) / 0.25, '#ffffff', 0.3); hud();
};
SC.lieblingsteil = (lt, d) => {   // "my favourite part": Wiress alone on the rock, a distant hum
  ctx.save(); wcam(lt, d, 1.0, 1.15, 590, 1030);
  hookWorld({ sky: WP.sky, onLedge: () => wiress(590, 1035, 200, { ...krIdle(TT), head: -0.25 }) }); ctx.restore(); hud(null, { countC: KR.yellow });
};
SC.hovercraft = (lt, d) => {   // the hovercraft arrives to collect her
  ctx.save(); wcam(lt, d, 1.0, 1.1, 540, 900, 0, -30);
  const u = EZ.o3(clamp(lt / d)); hookWorld({ sky: WP.sky, onLedge: () => wiress(590, 1035, 200, { ...krIdle(TT), head: -0.4 }) });
  hovercraft(lerp(1300, 620, u), lerp(250, 480, u), 1.3, 0.6); ctx.restore(); hud();
};
SC.sucht = (lt, d) => {   // its searchlight sweeps — and slides right past her
  ctx.save(); wcam(lt, d, 1.1, 1.0, 560, 1000);
  hookWorld({ sky: WP.skyDusk, sunX: 760, sunY: 980, onLedge: () => wiress(590, 1035, 200, { ...krIdle(TT), head: -0.4 }) });
  hovercraft(560, 420, 1.2, 1, Math.sin(TT * 1.4) * 0.6 + 0.3); ctx.restore(); tag('KEIN ZIEL', 760, 640, KR.red, 0.6 + 0.4 * Math.sin(TT * 8), 28); hud();
};
SC.laeuft = (lt, d) => {   // so she walks back alone, the hovercraft hanging behind
  ctx.save(); wcam(lt, d, 1.0, 1.06, 540, 1100, 140, 0);
  const hz = 1250; const above = () => { wSky(WP.skyDusk, -300, hz); depth(0, () => { wSun(860, 900, 50); haze(hz, 300, 'rgba(240,200,170,', 0.6); }); depth(0.4, () => { for (let i = 0; i < 6; i++) panel(-60 + i * 230, hz, 150, 700 + (i % 2) * 200, null); }); depth(0.8, () => wiress(240 + lt * 160, hz, 330, krWalk(TT, 0.8, 0.4))); };
  above(); lake(hz, above, 0.6); hovercraft(200 + lt * 120, 380, 0.8, 0.3); ctx.restore(); hud();
};
SC.fuellhorn = (lt, d) => {   // at the Cornucopia
  ctx.save(); wcam(lt, d, 1.1, 1.0, 540, 1100);
  const hz = 1250; const above = () => { wSky(WP.skyDusk, -300, hz); wSun(540, 880, 56); haze(hz, 300, 'rgba(240,200,170,', 0.6); cornu(560, hz - 80, 1.4); wiress(320, hz, 300, krWalk(TT, 0.8, 0.4)); };
  above(); lake(hz, above, 0.6); ctx.restore(); hud();
};

// =====================================================================
//  5. THE PAY-OFF
// =====================================================================
SC.nullKills = (lt, d) => {
  ctx.save(); wcam(lt, d, 1.0, 1.08); crystalCard('nk', '#14181f'); ctx.restore();
  DEFER.push(() => { const k = springMove(E(), 0.6, 1, SPRING.heavy); ctx.save(); ctx.translate(KR_CX, 960); ctx.scale(k, k); krText('KILLS: 0', 0, 0, 160, '#ffffff', { stroke: 12 }); ctx.restore(); krText('SIEGERIN · DIE 49. HUNGERSPIELE', KR_CX, 1050, 28, KR.gold, { font: KR_MONO, weight: 700, ls: 4, shadow: false }); });
  hudTop('ERGEBNIS'); caption();
};
SC.gefLiebe = (lt, d) => {
  ctx.save(); wcam(lt, d, 1.0, 1.1); crystalCard('gl', '#200f12'); krGlow(540, 900, 600, 'rgba(255,90,40,0.25)'); ctx.restore();
  cardText([['DIE TRIBUTE VON PANEM', 26, '#e8c4b0', KR_MONO, 760, 6], ['GEFÄHRLICHE', 96, '#ffd2a0', KR_SERIF, 900], ['LIEBE', 120, '#ffd2a0', KR_SERIF, 1030]]); caption();
};
function clockArena(lt, hl) {
  mapBg('ck'); const cx = 540, cy = 960, R0 = 420;
  for (let i = 0; i < 12; i++) { const a0 = -Math.PI / 2 + (i - 0.5) / 12 * TAU, a1 = a0 + TAU / 12, on = i === hl;
    ctx.fillStyle = on ? 'rgba(232,181,74,0.35)' : i % 2 ? 'rgba(60,120,190,0.18)' : 'rgba(60,120,190,0.1)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R0, a0, a1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(150,200,250,0.5)'; ctx.lineWidth = 2; ctx.stroke();
    krText(String(i === 0 ? 12 : i), cx + Math.cos(a0 + TAU / 24) * (R0 + 50), cy + Math.sin(a0 + TAU / 24) * (R0 + 50) + 12, 34, on ? KR.yellow : '#cfe0f5', { weight: 800, shadow: false }); }
  krFill(ellipsePts(cx, cy, 110, 110, 0, 40), 'rgba(60,140,200,0.5)'); cornu(cx, cy, 0.35);
  const ha = -Math.PI / 2 + TT * 0.8; ctx.strokeStyle = KR.yellow; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ha) * 300, cy + Math.sin(ha) * 300); ctx.stroke();
}
SC.uhr = (lt, d) => {   // the same Wiress, 25 years later: "tick, tock"
  ctx.save(); wcam(lt, d, 1.0, 1.12, 540, 1000); fillAll('#0a0c14'); krGlow(540, 800, 700, 'rgba(90,140,220,0.25)');
  for (let i = 0; i < 9; i++) krFacets(krSpire(-40 + i * 140, 1500, 120, 500 + (i % 3) * 200, 0), '#16302a', 'jg' + i, { cell: 50 }); krFacets([[-300, 1490], [1400, 1490], [1400, 2400], [-300, 2400]], '#0f1f1b', 'jgf', { cell: 120, lit: 0.15, dark: 0.2 });
  wiress(540, 1500, 620, { ...krIdle(TT), head: 0.2 + Math.sin(TT * 3) * 0.1, armR: -1.2 + Math.sin(TT * 4) * 0.15, elR: 1.4 }); ctx.restore();
  tag('TICK, TACK', 780, 700, KR.yellow, 0.6 + 0.4 * (Math.floor(TT * 2) % 2), 34); hudTop('75. HUNGERSPIELE', { title: 'JUBEL-JUBILÄUM' }); caption();
};
SC.uhrArena = (lt, d) => {   // ...the arena is a clock
  ctx.save(); wcam(lt, d, 1.12, 1.0); clockArena(lt, Math.floor((TT - E()) * 4) % 12); ctx.restore();
  tag('DIE ARENA IST EINE UHR', KR_CX, 1560, KR.yellow, ev(E() + 0.3, 0.2), 30); hudTop('ARENA-KARTE · 75. SPIELE', { title: 'JUBEL-JUBILÄUM' }); caption();
};
SC.ende = (lt, d) => {   // bookend: back on the rock, pulling away
  ctx.save(); wcam(lt, d, 1.5, 1.0, 590, 1030); hookWorld({ onLedge: () => wiress(588, 1035, 190, krSit(TT), { anchor: 'hip' }) }); ctx.restore();
  hudTop('SIEGERIN · DISTRIKT 3', { kills: -9 }); caption();
};
