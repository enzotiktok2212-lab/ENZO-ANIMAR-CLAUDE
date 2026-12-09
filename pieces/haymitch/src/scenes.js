// =====================================================================
//  SCENES — 55 shots, each SC.name(lt, dur): lt = time inside the shot, dur = its length.
//  World coords 1080x1920; captions/labels go through DEFER (screen space, safe area).
// =====================================================================
const SC = {};
const EDGE_GY = 1180;                  // the meadow's level in edge shots
// ---------- shared helpers
function cam(lt, dur, z0, z1, fx = 540, fy = 960, dx = 0, dy = 0) {
  const u = EZ.io(clamp(lt / dur)), z = lerp(z0, z1, u);
  ctx.translate(fx + dx * u, fy + dy * u); ctx.scale(z, z); ctx.translate(-fx, -fy);
}
function shake(t0, amp, dec = 5) { const a = TT - t0; if (a < 0) return; const k = amp * Math.exp(-a * dec), R = RNG('shake', F); ctx.translate(R.n(k), R.n(k)); }
function tribs() { return TT < WD('am') ? 48 : TT < CUE.win ? 2 : 1; }
function hud(label, count) { if (label) krLabel(label); const c = captionNow(); if (c) krCaption(c.words, c.t); if (count) krCounter(tribs(), count === 'flash' ? 1 : 0); }
const L_ARENA = '50. HUNGERSPIELE · DIE ARENA';
function skyDusk() { krSky(['#2b2a3d', '#6d5d73', '#c79f9b', '#ecc9ae'], -300, 1200); krSun(760, 760, 40); }
function skyDay(p = 0) { krSky([krMix('#8fc9ea', '#2f3a1a', p), krMix('#bfe3f5', '#6a7a2a', p), krMix('#f3e2ea', '#c6ff6b', p)], -300, 1200); krSun(820, 520, 46, p > 0.5 ? '#e9ffc0' : '#fff8ec'); }
function skyNight() { krSky(['#010309', '#07101f', '#16223a'], -300, 1250); krStars('sn', 160, 1150); }
function skyPink() { krSky(['#3b1f3a', '#a2577e', '#f2a7c3'], -300, 1200); }
function farRidges(gy, c1 = '#8d97ad', c2 = '#b9c2d2', key = 'fr') {
  krFacets(krRidge(-100, 1180, gy - 40, 260, key + 'b', 6), c2, key + 'b', { cell: 120, edgeA: 0.1, lit: 0.12, dark: 0.15 });
  krFacets(krRidge(-150, 1230, gy, 170, key + 'a', 8), c1, key + 'a', { cell: 100, edgeA: 0.1, lit: 0.15, dark: 0.2 });
}
// framing cliffs left and right, like crystal walls (the Wiress look)
function framingCliffs(key = 'fc', base = '#6f7d8d') {
  krFacets([[-200, -200], [300, -200], [330, 300], [220, 620], [360, 900], [300, 1200], [-200, 1200]], base, key + 'L', { cell: 110, glint: 3, vgrad: 0.25 });
  krFacets([[1280, -200], [820, -200], [780, 260], [900, 560], [760, 880], [840, 1200], [1280, 1200]], krShade(base, -0.1), key + 'R', { cell: 110, glint: 3, vgrad: 0.25 });
}
function flowerField(x0, x1, y0, y1, n, key, p = 0, sway = 1) {
  const R = RNG('ff', key), cols = ['#f2a7c3', '#9fe3c1', '#f5c542', '#b8a6ff', '#ffffff'];
  const items = []; for (let i = 0; i < n; i++) items.push([R.r(x0, x1), R.r(y0, y1), R.pick(cols), R.r(0.6, 1.3), R.f()]);
  items.sort((a, b) => a[1] - b[1]);
  for (const [x, y, c, s0, ph] of items) {
    const s = s0 * (0.5 + 0.5 * (y - y0) / (y1 - y0 + 1)) * 22, b = Math.sin(TT * 2 * sway + ph * 6) * s * 0.15, col = krMix(c, KR.acid, p);
    ctx.fillStyle = krShade('#2c5a46', -0.2 - p * 0.2); ctx.fillRect(x - 1, y - s * 1.2, 2, s * 1.2);
    krFill([[x + b, y - s * 2.2], [x + b + s * 0.7, y - s * 1.2], [x + b, y - s * 0.9]], krShade(col, 0.15));
    krFill([[x + b, y - s * 2.2], [x + b - s * 0.7, y - s * 1.2], [x + b, y - s * 0.9]], krShade(col, -0.15));
    if (p > 0.3 && ph < 0.3) krGlow(x + b, y - s * 1.5, s * 2, 'rgba(182,255,59,0.6)', p);
  }
}
function meadow(gy, p = 0, key = 'md') {
  const g = ctx.createLinearGradient(0, gy, 0, gy + 800); g.addColorStop(0, krMix('#7fcfa2', '#86b81e', p)); g.addColorStop(1, krMix('#2f6d55', '#2c3d08', p));
  ctx.fillStyle = g; ctx.fillRect(-1000, gy, 3200, 2000);
  flowerField(-100, 1180, gy + 10, gy + 700, 150, key, p);
}
function voidFog(gy, c = '#9bacba') {
  const g = ctx.createLinearGradient(0, gy - 100, 0, gy + 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.35, c); g.addColorStop(1, krShade(c, -0.5));
  ctx.fillStyle = g; ctx.fillRect(-1000, gy - 100, 3200, 3000);
  const R = RNG('fogbands'); ctx.save(); for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(mod(R.r(0, 1400) + TT * R.r(15, 40), 1600) - 300, gy + 150 + i * 90, R.r(300, 500), 40, 0, 0, TAU); ctx.fill(); } ctx.restore();
}
// the edge of the arena: a faceted rock platform ending at edgeX, the void beyond
function platform(edgeX, gy, key = 'pl', mood = 'day', p = 0) {
  const top = mood === 'night' ? '#1a2a26' : krMix('#6fbf93', '#86b81e', p);
  krFacets([[-400, gy], [edgeX - 30, gy - 6], [edgeX, gy + 10], [edgeX - 40, gy + 260], [edgeX + 10, gy + 600], [edgeX - 60, gy + 1400], [-400, gy + 1400]], mood === 'night' ? '#18202c' : '#4d5868', key, { cell: 80, vgrad: 0.4, glint: mood === 'night' ? 0 : 2 });
  krFill([[-400, gy - 4], [edgeX - 30, gy - 10], [edgeX, gy + 6], [-400, gy + 26]], top);
  if (mood !== 'night') flowerField(-300, edgeX - 60, gy - 2, gy + 14, 40, key + 'f', p);
}
function edgeWorld(edgeX, gy, mood = 'day', key = 'ew', p = 0) {
  if (mood === 'night') skyNight(); else if (mood === 'dusk') skyDusk(); else if (mood === 'pink') skyPink(); else skyDay(p);
  farRidges(gy + 120, mood === 'night' ? '#1c2638' : '#8d97ad', mood === 'night' ? '#253048' : '#b9c2d2', key);
  voidFog(gy + 80, mood === 'night' ? '#1b2740' : mood === 'pink' ? '#c98aa8' : '#a9b8c8');
  platform(edgeX, gy, key, mood, p);
}
function hay(x, y, h, o = {}) { krFigure(x, y, h, { rim: KR.amber, hair: 'messy', hero: true, ...o }); }
function may(x, y, h, o = {}) { krFigure(x, y, h, { hair: 'pigtails', brooch: 1, rim: 'rgba(232,181,74,0.6)', ...o }); }
function silka(x, y, h, o = {}) { krFigure(x, y, h, { rim: KR.red, hair: 'long', axe: true, axeGlint: true, ...o }); }
function axeShape(x, y, s, rot, glint = KR.red) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const hg = ctx.createLinearGradient(-4, 0, 4, 0); hg.addColorStop(0, '#1a110a'); hg.addColorStop(0.4, '#6b4a2e'); hg.addColorStop(1, '#22160c'); ctx.fillStyle = hg; ctx.beginPath(); ctx.roundRect(-4, -70, 8, 140, 4); ctx.fill();
  krFacets([[2, -70], [52, -92], [64, -40], [2, -34]], '#7d8a9c', 'axeblade', { cell: 18, edges: false, lit: 0.45 });
  ctx.strokeStyle = glint; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(52, -92); ctx.lineTo(64, -40); ctx.stroke();
  ctx.restore(); krGlow(x, y, 90 * s, 'rgba(255,60,60,0.35)');
}
function stone(x, y, r, rot, key = 'st') { r *= r < 30 ? 1.8 : 1.3; krGlow(x, y, r * 3, 'rgba(255,240,220,0.45)'); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); krFacets([[-r, -r * 0.3], [-r * 0.4, -r], [r * 0.6, -r * 0.8], [r, 0], [r * 0.5, r * 0.8], [-r * 0.6, r * 0.7]], '#8c9aad', key, { cell: Math.max(8, r * 0.6), lit: 0.4 }); ctx.restore(); }
function fieldMeshFlash(a) { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(150,240,255,${0.35 * a})`; ctx.lineWidth = 2; for (let y = -200; y < 2200; y += 80) for (let x = -200; x < 1300; x += 92) { const o = (Math.round(y / 80) % 2) * 46; krPoly([[x + o, y], [x + o + 46, y + 80], [x + o - 46, y + 80]]); ctx.stroke(); } ctx.restore(); }
function vignetteDark(a) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 900, 200, 540, 960, 1100); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function card(lines, key) {   // a full-screen crystal card (dark facets), lines = [[text, size, colour, font, y]]
  krFacets([[-100, -100], [1180, -100], [1180, 2020], [-100, 2020]], '#141b2a', key, { cell: 140, glint: 6, lit: 0.18, dark: 0.3 });
  vignetteDark(0.6);
  DEFER && DEFER.push(() => lines.forEach(([t, s, c, f, y, ls], i) => { const k = EZ.o3(clamp((TT - ERA_LIST[eraAt(TT)][0] - i * 0.12) / 0.35)); ctx.save(); ctx.globalAlpha = k; krText(t, KR_CX, y + (1 - k) * 30, s, c, { font: f || KR_FONT, weight: f === KR_MONO ? 700 : f === KR_SERIF ? 700 : 900, ls: ls ?? 0, stroke: f === KR_MONO ? 0 : 8 }); ctx.restore(); }));
}
function mapBase(key) {
  fillAll('#050c18');
  ctx.save(); ctx.strokeStyle = 'rgba(95,227,255,0.07)'; ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(95,227,255,0.55)'; ctx.lineWidth = 3; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.arc(500, 860, 400, 0, TAU); ctx.stroke(); ctx.restore();
  krFill(ellipsePts(500, 860, 396, 396, 0, 64), 'rgba(40,90,70,0.25)');
  const R = RNG('mapblobs', key); for (let i = 0; i < 7; i++) krFill(ellipsePts(500 + R.n(260), 860 + R.n(260), R.r(40, 110), R.r(30, 70), R.n(1), 12), 'rgba(95,227,255,0.06)');
}
function cornucopia(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); krFacets([[-120, -30], [60, -70], [130, -10], [150, 30], [110, 10], [-120, 50]], KR.gold, 'corn', { cell: 26, lit: 0.4, glint: 2 }); krFill(ellipsePts(-120, 10, 22, 42, 0, 20), '#2a1c08'); ctx.restore(); }
function bird(x, y, s, ang, ph, c = '#f2a7c3') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); const f = Math.sin(ph) * 0.9;
  krFill([[-30, 0], [30, -4], [40, 0], [30, 4]], krShade(c, -0.2)); krFill([[-6, 0], [12, -40 * f - 6], [20, 0]], c); krFill([[-6, 0], [12, 40 * f + 6], [20, 0]], krShade(c, 0.2)); krFill([[40, -2], [58, 0], [40, 3]], '#1a0a10');
  ctx.restore();
}
function rose(x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#1d3a2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(4, 220); ctx.stroke();
  krFill([[4, 120], [50, 96], [20, 140]], '#24503a');
  for (let i = 0; i < 9; i++) { const a = i * 2.4 + TT * 0.2, r = 18 + i * 6; krFill([[Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3 - 10], [Math.cos(a + 0.9) * r, Math.sin(a + 0.9) * r - 10], [Math.cos(a + 1.8) * r * 0.5, Math.sin(a + 1.8) * r * 0.5 - 10]], krShade(col, (i % 3) * 0.08 - 0.1)); }
  ctx.restore();
}
function glassPerson(x, y, h, crackT, key, o = {}) {   // a glass silhouette that cracks at crackT and shatters at crackT + 0.5 (if o.shatter)
  const a = TT - crackT;
  ctx.save(); ctx.globalAlpha = o.shatter && a > 0.45 ? clamp(1 - (a - 0.45) * 3) : 1;
  krFigure(x, y, h, { color: 'rgba(200,225,245,0.35)', rim: 'rgba(230,253,255,0.8)', hair: o.hair });
  ctx.restore();
  if (a > 0) {   // the cracks spread from the chest
    const R = RNG('crack', key); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 2.5;
    for (let i = 0; i < 9; i++) { let px = x, py = y - h * 0.62; ctx.beginPath(); ctx.moveTo(px, py); const ang = R.r(0, TAU), L = h * 0.5 * clamp(a * 4); for (let s = 0; s < 5; s++) { px += Math.cos(ang + R.n(0.6)) * L / 5; py += Math.sin(ang + R.n(0.6)) * L / 5; ctx.lineTo(px, py); } ctx.stroke(); }
    ctx.restore(); krGlow(x, y - h * 0.62, 120, 'rgba(255,255,255,0.8)', clamp(1 - a * 2));
    if (o.shatter && a > 0.45) { const R2 = RNG('shards', key); for (let i = 0; i < 40; i++) { const vx = R2.n(300), vy = R2.r(-500, 100), t = a - 0.45; krFill([[0, -8], [7, 6], [-6, 5]].map(([u, v]) => [x + R2.n(h * 0.15) + vx * t + u, y - h * R2.r(0.2, 0.9) + vy * t + 600 * t * t + v]), 'rgba(220,240,255,0.85)'); } }
  }
}
function tvSet(x, y, w, h, inner) {
  krFill([[x - 30, y - 30], [x + w + 30, y - 30], [x + w + 30, y + h + 60], [x - 30, y + h + 60]], '#1a1512');
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 40); ctx.clip(); ctx.fillStyle = '#000'; ctx.fillRect(x, y, w, h);
  ctx.translate(x, y); ctx.scale(w / 1080, h / 1080); inner(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 40); ctx.clip(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#000'; for (let yy = y; yy < y + h; yy += 6) ctx.fillRect(x, yy, w, 3); ctx.restore();
  krGlow(x + w / 2, y + h / 2, w * 0.8, 'rgba(140,200,255,0.25)');
}
function replayStone(t) {   // the stone bouncing off the field, in a loop (for TV screens), in a 1080x1080 box
  skyDusk(); voidFog(700, '#a9b8c8'); platform(520, 640, 'tvpl', 'dusk');
  const u = mod(t, 2.2) / 2.2;
  let sx, sy; if (u < 0.45) { const k = u / 0.45; sx = 520 + k * 260; sy = 600 + k * k * 260; } else { const k = (u - 0.45) / 0.55; sx = 780 - k * 300; sy = 860 - Math.sin(k * Math.PI) * 220 - k * 240; }
  stone(sx, sy, 22, t * 5, 'tvst'); if (u > 0.43 && u < 0.7) krFieldHit(790, 860, (u - 0.43) / 0.27, 260, 'tvhit');
  hay(470, 640, 200, { pose: { armL: 0.5, armR: -0.5 } });
}

// ---------- 1. the hook
SC.titel = (lt, d) => {
  ctx.save(); cam(lt, d, 1, 1.07, 540, 1100);
  const scene = () => { skyDusk(); framingCliffs('t1'); krFacets([[-200, 1150], [640, 1130], [690, 1150], [600, 1175], [-200, 1190]], '#1a2230', 'tip', { cell: 40 }); hay(560, 1132, 230); };
  scene(); krMirror(1160, scene, 0.4); krMotes('t1', 40, 'rgba(255,240,220,0.8)');
  ctx.restore();
  DEFER && DEFER.push(() => { const k = EZ.o3(clamp(lt / 0.3)); ctx.save(); ctx.globalAlpha = k; krText('WIE HAYMITCH', KR_CX, 470, 104, KR.white, { stroke: 12 }); krText('DIE 50. HUNGERSPIELE GEWANN', KR_CX, 552, 56, KR.yellow, { stroke: 10 }); ctx.fillStyle = KR.red; ctx.fillRect(KR_CX - 260 * k, 584, 520 * k, 6); ctx.restore(); });
  hud('LIVE · 50. HUNGERSPIELE');
};
SC.kills = (lt, d) => {
  ctx.save(); cam(lt, d, 1.05, 1.0, 540, 1100); skyDusk(); framingCliffs('t1'); hay(560, 2300, 1500); ctx.restore();
  krTag('KILLS: 0', 760, 760, KR.amber, ev(ERA_LIST[1][0] + 0.25, 0.2), 40);
  hud('LIVE · 50. HUNGERSPIELE · VICTOR');
};
SC.axtDreht = (lt, d) => {
  fillAll('#0b0608'); krGlow(540, 900, 900, 'rgba(200,40,50,0.55)'); krGlow(300, 500, 600, 'rgba(255,200,170,0.25)'); krMotes('ax', 60, 'rgba(255,120,120,0.6)', { size: 3 });
  for (let k = 4; k >= 0; k--) { ctx.save(); ctx.globalAlpha = k ? 0.12 : 1; axeShape(540, 900, 3.2, lt * 2.2 - k * 0.12 + 0.4); ctx.restore(); }
  hud('LIVE · 50. HUNGERSPIELE');
};
SC.nebelRand = (lt, d) => {
  ctx.save(); cam(lt, d, 1.15, 1.25, 540, 1000, -80, 0); edgeWorld(760, 1150, 'dusk', 'nr'); hay(700, 1150, 150); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.5; voidFog(700, '#3b4a66'); ctx.restore();
  hud('LIVE · 50. HUNGERSPIELE');
};
SC.kuppelBlitz = (lt, d) => {
  ctx.save(); cam(lt, d, 0.92, 0.98, 540, 1000);
  skyNight(); krFacets([[-200, 1100], [1280, 1100], [1280, 2200], [-200, 2200]], '#1a2434', 'kbw', { cell: 120, vgrad: 0.5 });
  krFill([[-200, 1090], [1280, 1090], [1280, 1110], [-200, 1110]], '#28503e'); flowerField(-100, 1180, 1060, 1100, 60, 'kbf', 0);
  const u = (TT - CUE.fieldFlash) / 0.9; krDome(540, 1100, 620, 330, u > 0 ? Math.max(0, 1 - u) : 0); krFieldHit(840, 900, u, 700, 'kb');
  ctx.restore(); hud('LIVE · 50. HUNGERSPIELE · DIE ARENA');
};
// ---------- 2. the world
SC.karte50 = (lt) => { card([['PANEM · OFFIZIELLE ÜBERTRAGUNG', 26, '#aab4c4', KR_MONO, 640, 5], ['DIE 50.', 150, KR.white, KR_SERIF, 860], ['HUNGERSPIELE', 92, KR.white, KR_SERIF, 980]], 'c50'); hud(null); };
SC.jubilaeum = (lt) => {
  card([['50. HUNGERSPIELE', 34, '#aab4c4', KR_MONO, 640, 6], ['ZWEITES', 80, KR.white, KR_SERIF, 820], ['JUBEL-JUBILÄUM', 84, KR.gold, KR_SERIF, 930]], 'cjb');
  const R = RNG('shards'); for (let i = 0; i < 20; i++) { const a = R.r(0, TAU), r = 200 + lt * R.r(150, 400); krFill(krSpire(540 + Math.cos(a) * r, 880 + Math.sin(a) * r, 18, 50, R.n(10)), 'rgba(210,230,255,0.5)'); }
  hud(null);
};
function tributeGrid(n, cols, x0, y0, dx, dy, h, popT, key) {
  for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols), k = popS(popT + (i % 24) * 0.012); if (k <= 0) continue;
    krFigure(x0 + c * dx, y0 + r * dy, h * k, { color: i % 2 ? '#3a4458' : '#2e3748', rim: 'rgba(200,210,230,0.25)', pose: krWalk(TT + i * 0.13, 0.15, 0.08) }); }
}
SC.reihe24 = (lt) => {
  const t0 = ERA_LIST[eraAt(TT)][0]; skyNight();
  const dbl = TT > t0 + 0.75;
  tributeGrid(dbl ? 48 : 24, 12, 90, dbl ? 820 : 1000, 72, 150, 120, t0, 'r24');
  if (dbl) krTag('×2', 860, 560, KR.yellow, popS(t0 + 0.75), 60);
  krTag(dbl ? '4 PRO DISTRIKT' : '2 PRO DISTRIKT', KR_CX, 1180, '#c9d6e8', 1, 30);
  hud('50. HUNGERSPIELE · DIE ERNTE');
};
SC.raster48 = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 0.92, 540, 900); skyNight(); tributeGrid(48, 12, 90, 820, 72, 150, 120, -9, 'r48'); ctx.restore();
  DEFER && DEFER.push(() => { const k = springMove(ERA_LIST[eraAt(TT)][0], 0.6, 1, SPRING.heavy); ctx.save(); ctx.translate(KR_CX, 560); ctx.scale(k, k); krText('48', 0, 0, 220, KR.yellow, { stroke: 14 }); ctx.restore(); krText('TRIBUTE · EINE ARENA', KR_CX, 640, 32, '#c9d6e8', { font: KR_MONO, weight: 700, ls: 5, shadow: false }); });
  hud('50. HUNGERSPIELE · DIE ERNTE');
};
function district12(lt) {
  krSky(['#3b2f3f', '#9e878d', '#e7b9a1'], -300, 1200); krSun(300, 900, 36, '#ffe4c8');
  krFacets([[700, 1100], [760, 600], [800, 600], [860, 1100]], '#2a2224', 'mine', { cell: 40 }); ctx.fillStyle = '#1c1618'; ctx.fillRect(720, 640, 120, 14);
  const R = RNG('houses'); for (let i = 0; i < 9; i++) { const x = -60 + i * 140, h = R.r(120, 220); krFacets([[x, 1150], [x, 1150 - h], [x + 60, 1150 - h - 60], [x + 120, 1150 - h], [x + 120, 1150]], '#3b3035', 'hs' + i, { cell: 50 }); }
  krFill([[-200, 1150], [1280, 1150], [1280, 2200], [-200, 2200]], '#2a2226');
  for (let i = 0; i < 12; i++) krFigure(60 + i * 90, 1400 + (i % 2) * 40, 160, { color: '#151012', pose: krWalk(TT + i, 0.1, 0.05) });
}
SC.urne = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.12, 540, 1000); district12(lt);
  krFacets([[380, 1000], [700, 1000], [720, 1200], [360, 1200]], '#4a3a36', 'stage', { cell: 50 });
  krFacets([[440, 860], [640, 860], [620, 1000], [460, 1000]], '#cfe6f5', 'urn', { cell: 30, lit: 0.4, glint: 2 }); krGlow(540, 930, 200, 'rgba(220,240,255,0.35)');
  const up = EZ.io(seg(lt, 0.4, 1.4)); ctx.save(); ctx.translate(560, 900 - up * 160); ctx.fillStyle = '#f4f2ea'; ctx.beginPath(); ctx.roundRect(-40, 0, 80, 70, 20); ctx.fill(); ctx.fillRect(-14, 60, 28, 260); ctx.fillStyle = '#fffbea'; ctx.fillRect(-26, -24, 52, 30); ctx.restore();
  ctx.restore(); hud('DISTRIKT 12 · DIE ERNTE');
};
SC.haymitchTag = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.06, 540, 1100); district12(lt); hay(540, 1700, 760); ctx.restore();
  krTag('HAYMITCH ABERNATHY', KR_CX, 520, KR.amber, ev(ERA_LIST[eraAt(TT)][0] + 0.1, 0.2), 32);
  krTag('DISTRIKT 12 · 16 JAHRE', KR_CX, 590, '#e7d3c4', ev(ERA_LIST[eraAt(TT)][0] + 0.3, 0.2), 26);
  const b = TT - WD('geburtstag'); if (b > 0) { const fl = 0.7 + 0.3 * Math.sin(TT * 30); DEFER && DEFER.push(() => { ctx.fillStyle = '#f4f2ea'; ctx.fillRect(800, 680, 16, 70); krGlow(808, 668, 60 * fl, 'rgba(255,200,90,0.95)'); ctx.fillStyle = KR.amberHot; ctx.beginPath(); ctx.ellipse(808, 668, 7, 14 * fl, 0, 0, TAU); ctx.fill(); }); }
  hud('DISTRIKT 12 · DIE ERNTE');
};
// the arena: the paradise
function paradise(p, key = 'pd') {
  skyDay(p); farRidges(1050, '#9aa9c6', '#c6d2e6', key + 'r');
  krFacets([[560, 1080], [760, 520], [860, 470], [980, 600], [1180, 1080]], krMix('#b9c8e0', '#7d8f3a', p), key + 'mt', { cell: 70, glint: 4 });
  for (let i = 0; i < 9; i++) krFacets(krSpire(-40 + i * 70, 1100, 70, 260 + (i % 3) * 80, (i % 2 ? 1 : -1) * 8), krMix(['#5fae8c', '#79c6a3', '#4c967a'][i % 3], '#5c7a10', p), key + 'sp' + i, { cell: 30 });
  meadow(1080, p, key + 'm');
  krMotes(key, 60, p > 0.5 ? 'rgba(200,255,90,0.8)' : 'rgba(255,240,180,0.9)', { wind: 1 });
}
SC.paradies = (lt, d) => { ctx.save(); cam(lt, d, 1.05, 1.05, 540, 960, -90, 0); paradise(0); ctx.restore(); hud(L_ARENA, 1); };
function bigFlower(x, y, s, col, ph = 0) {
  const b = Math.sin(TT * 1.6 + ph) * 0.06;
  ctx.save(); ctx.translate(x, y); ctx.rotate(b); ctx.scale(s, s);
  ctx.strokeStyle = '#24503a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, 120, 0, 300); ctx.stroke();
  krFill([[0, 150], [70, 110], [20, 180]], '#2f6d55'); krFill([[0, 210], [-70, 170], [-20, 240]], '#24503a');
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + ph; krFill([[0, 0], [Math.cos(a - 0.35) * 70, Math.sin(a - 0.35) * 70], [Math.cos(a) * 110, Math.sin(a) * 110], [Math.cos(a + 0.35) * 70, Math.sin(a + 0.35) * 70]], krShade(col, (i % 2) * 0.18 - 0.08)); }
  krFill(ellipsePts(0, 0, 26, 26, 0, 16), '#f5c542'); ctx.restore();
}
SC.blumen = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.1, 540, 1100); skyDay(0); krFill([[-200, 1150], [1280, 1150], [1280, 2200], [-200, 2200]], '#5fae8c'); flowerField(-100, 1180, 1150, 1700, 90, 'blf', 0);
  [[200, 900, 1.3, '#f2a7c3'], [520, 760, 1.6, '#b8a6ff'], [860, 940, 1.2, '#9fe3c1'], [380, 1180, 1.0, '#f5c542'], [760, 1220, 1.1, '#f2a7c3']].forEach(([x, y, s, c], i) => bigFlower(x, y, s, c, i));
  krMotes('bl', 80, 'rgba(255,240,180,0.9)', { size: 6 }); ctx.restore(); hud(L_ARENA, 1);
};
SC.waldBerg = (lt, d) => { ctx.save(); cam(lt, d, 1.2, 1.12, 540, 900, 140, 0); paradise(0, 'wb'); ctx.restore(); hud(L_ARENA, 1); };
SC.giftWiese = (lt, d) => { const p = EZ.io(clamp(lt / 0.9)); ctx.save(); cam(lt, d, 1.05, 1.12, 540, 1100); paradise(p); ctx.restore(); vignetteDark(0.4 + 0.4 * p); hud(L_ARENA, 1); };
SC.giftBlume = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.08, 540, 900); skyDay(1); krFill([[-200, 1250], [1280, 1250], [1280, 2200], [-200, 2200]], '#3a4a0c');
  krGlow(540, 820, 500, 'rgba(182,255,59,0.35)'); bigFlower(540, 820, 3.0, '#b6ff3b');
  for (let i = 0; i < 4; i++) { const ph = mod(lt * 0.9 + i * 0.27, 1); ctx.fillStyle = KR.acid; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.ellipse(500 + i * 30, 900 + ph * 300, 12, 18, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore(); vignetteDark(0.7);
  krTag('GIFT', 800, 560, KR.red, popS(ERA_LIST[eraAt(TT)][0] + 0.2), 44); hud(L_ARENA, 1);
};
SC.duo = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.08, 540, 1100); paradise(0.15, 'du'); hay(420, 1250, 320, { pose: krWalk(TT, 0.6, 0.25) }); may(600, 1250, 290, { pose: krWalk(TT + 0.3, 0.6, 0.25) }); ctx.restore();
  const t0 = ERA_LIST[eraAt(TT)][0]; krTag('HAYMITCH', 330, 800, KR.amber, ev(t0 + 0.1, 0.2)); krTag('MAYSILEE DONNER', 660, 860, KR.gold, ev(t0 + 0.5, 0.2)); hud(L_ARENA, 1);
};
SC.fuellhorn = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.05, 540, 1000); paradise(0.15, 'fh');
  cornucopia(300, 1110, 0.9); const R = RNG('fight'); for (let i = 0; i < 10; i++) krFigure(180 + i * 30 + R.n(10), 1150, 70, { color: '#2a2f3a', pose: krRun(TT + i * 0.3, 2.5) });
  if (Math.floor(TT * 6) % 3 === 0) krGlow(300, 1110, 200, 'rgba(255,60,60,0.5)');
  hay(700, 1250, 330, { flip: false, pose: krWalk(TT, 0.7, 0.3) }); may(860, 1245, 300, { pose: krWalk(TT + 0.4, 0.7, 0.3) });
  ctx.restore(); krTag('FÜLLHORN', 300, 900, KR.red, 1, 26); hud(L_ARENA, 1);
};
SC.karteRand = (lt, d) => {
  mapBase('kr'); const u = EZ.io(seg(lt, 0.2, d - 0.3));
  cornucopia(500, 860, 0.35); const R = RNG('reddots'); for (let i = 0; i < 20; i++) { ctx.fillStyle = KR.red; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(TT * 8 + i); ctx.beginPath(); ctx.arc(500 + R.n(80), 860 + R.n(80), 6, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
  const A = [500, 860], B = [860, 680], P = [lerp(A[0], B[0], u), lerp(A[1], B[1], u)];
  ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = KR.amber; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...P); ctx.stroke(); ctx.restore();
  krGlow(P[0], P[1], 60, 'rgba(255,200,100,0.9)'); ctx.fillStyle = KR.amberHot; ctx.beginPath(); ctx.arc(P[0] - 10, P[1], 9, 0, TAU); ctx.arc(P[0] + 12, P[1] + 6, 9, 0, TAU); ctx.fill();
  krTag('HAYMITCH + MAYSILEE', 560, 560, KR.amber, 1, 24); krTag('RAND', 870, 760, '#9fe8ff', ev(TT - lt + d - 0.6, 0.2), 30);
  hud('ARENA-KARTE · TAG 1', 1);
};
SC.wiesenEnde = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.0, 540, 1000, -140, 0); edgeWorld(780, EDGE_GY, 'day', 'we', 0.1);
  hay(380 + lt * 120, EDGE_GY, 280, { pose: krWalk(TT, 0.7, 0.3) }); may(240 + lt * 120, EDGE_GY, 260, { pose: krWalk(TT + 0.3, 0.7, 0.3) }); ctx.restore(); hud(L_ARENA, 1);
};
SC.klippeTief = (lt, d) => {
  ctx.save(); ctx.translate(0, -EZ.io(clamp(lt / d)) * 700); edgeWorld(620, 900, 'day', 'kt', 0.1);
  krFacets([[200, 900], [620, 905], [600, 1600], [660, 2400], [200, 2600]], '#4d5868', 'ktwall', { cell: 70, vgrad: 0.6, glint: 3 }); ctx.restore();
  krMotes('kt', 40, 'rgba(230,240,255,0.7)'); hud(L_ARENA, 1);
};
SC.maysileeGeht = (lt, d) => {
  ctx.save(); cam(lt, d, 1.05, 1.0, 540, 1100); edgeWorld(760, EDGE_GY, 'dusk', 'mg');
  hay(640, EDGE_GY, 280, { pose: { crouch: 0.6, legL: -1.2, legR: -1.0, armL: 0.3, armR: -0.3 } }); may(360 - lt * 160, EDGE_GY, 260, { flip: true, pose: krWalk(TT, 0.7, 0.3) });
  ctx.restore(); hud(L_ARENA, 1);
};
SC.kick = (lt, d) => {
  ctx.save(); cam(lt, d, 1.15, 1.25, 640, 1150); edgeWorld(760, EDGE_GY, 'dusk', 'mg');
  const k = seg(lt, 1.0, 1.25), kickA = Math.sin(k * Math.PI) * -1.2;
  hay(660, EDGE_GY, 300, { pose: { legL: 0.04, legR: kickA, armL: 0.5, armR: -0.2 - k * 0.3 } });
  const f = lt - 1.15; if (f < 0) stone(705, EDGE_GY - 12, 12, 0, 'kst'); else stone(705 + f * 420, EDGE_GY - 12 - f * 260 + f * f * 500, 12, f * 9, 'kst');
  ctx.restore(); hud(L_ARENA, 1);
};
SC.steinFaellt = (lt, d) => {
  ctx.save(); cam(lt, d, 1.6, 1.8, 760, 1250); edgeWorld(700, 1150, 'dusk', 'sf');
  stone(800 + lt * 90, 1240 + lt * 120, 16, lt * 3, 'kst'); krStar(800 + lt * 90 + 8, 1230 + lt * 120, 14, '#ffffff');
  ctx.restore(); hud(L_ARENA, 1);
};
SC.steinStill = (lt, d) => {
  ctx.save(); cam(lt, d, 1.8, 1.9, 900, 1400); edgeWorld(700, 1150, 'dusk', 'sf'); stone(920, 1400, 16, 0.6, 'kst'); ctx.restore();
  vignetteDark(0.75); hud(L_ARENA, 1);
};
SC.steinZurueck = (lt, d) => {
  const hit = CUE.stoneBack + 0.06, a = TT - hit;
  ctx.save(); shake(hit, 18); cam(lt, d, 1.5, 1.3, 800, 1300); edgeWorld(700, 1150, 'dusk', 'sf');
  if (a < 0) stone(920, 1400, 16, 0.6, 'kst'); else stone(920 - a * 520, 1400 - Math.sin(clamp(a / 0.6) * Math.PI) * 220 - a * 120, 16, -a * 12, 'kst');
  krFieldHit(935, 1410, a / 0.9, 600, 'zr'); ctx.restore(); krFlash(a / 0.25, '#e6fdff', 0.6); hud(L_ARENA, 1);
};
SC.grosserStein = (lt, d) => {
  ctx.save(); cam(lt, d, 1.1, 1.15, 600, 1150); edgeWorld(760, EDGE_GY, 'dusk', 'mg');
  const lift = EZ.io(seg(lt, 0, 0.6)), thr = seg(lt, 0.8, 1.05);
  hay(600, EDGE_GY, 300, { pose: { armL: lerp(0.2, 2.9, lift) - thr * 1.4, armR: -lerp(0.2, 2.9, lift) + thr * 1.4, lean: -0.1 + thr * 0.3 } });
  const f = lt - 1.0; if (f < 0) stone(600, EDGE_GY - 300 * (0.3 + 0.7 * lift) - 10, 40, 0, 'big'); else stone(620 + f * 700, EDGE_GY - 310 - f * 200 + f * f * 600, 40, f * 4, 'big');
  ctx.restore(); hud(L_ARENA, 1);
};
SC.wiederZurueck = (lt, d) => {
  const hit = CUE.bigBack + 0.05, a = TT - hit;
  ctx.save(); shake(hit, 30); cam(lt, d, 1.0, 1.0, 540, 1150); edgeWorld(700, EDGE_GY, 'dusk', 'mg');
  if (a < 0) stone(820, 1160, 40, lt * 4, 'big'); else stone(820 - a * 480, 1160 - Math.sin(clamp(a / 0.7) * Math.PI) * 300, 40, -a * 6, 'big');
  krFieldHit(840, 1170, a / 1.0, 800, 'wz'); hay(400, EDGE_GY, 280, { pose: { lean: a > 0 ? -0.15 : 0, armL: 0.6, armR: -0.6 } });
  ctx.restore(); krFlash(a / 0.25, '#e6fdff', 0.7); krTag('×2', 860, 720, KR.cyan, popS(hit), 60); hud(L_ARENA, 1);
};
SC.gesicht = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.08, 540, 900); skyDusk(); fieldMeshFlash(0.4 + 0.4 * Math.sin(TT * 5));
  hay(360, 2900, 2200); ctx.restore(); krGlow(640, 700, 300, 'rgba(95,227,255,0.25)'); hud(L_ARENA, 1);
};
SC.kuppel = (lt, d) => {
  ctx.save(); cam(lt, d, 0.95, 1.05, 540, 1000); skyNight();
  krFill(ellipsePts(540, 1120, 520, 150, 0, 48), '#2c5a46'); flowerField(120, 960, 1050, 1200, 50, 'kpf', 0); cornucopia(540, 1110, 0.4);
  krFacets([[20, 1120], [1060, 1120], [980, 1600], [100, 1600]], '#1a2434', 'kpw', { cell: 80, vgrad: 0.5 });
  krDome(540, 1120, 540, 300, EZ.o3(clamp(lt / 0.4))); ctx.restore();
  krTag('KRAFTFELD', KR_CX, 520, KR.cyan, ev(ERA_LIST[eraAt(TT)][0] + 0.2, 0.2), 40); hud(L_ARENA, 1);
};
SC.diagramm = (lt, d) => {
  mapBase('dg'); ctx.fillStyle = 'rgba(10,25,45,1)'; ctx.fillRect(0, 0, W, H); mapBase('dg2');
  krFill([[0, 1000], [560, 1000], [560, 1700], [0, 1700]], 'rgba(95,227,255,0.12)'); ctx.strokeStyle = 'rgba(95,227,255,0.7)'; ctx.lineWidth = 3; ctx.strokeRect(-10, 1000, 570, 700);
  ctx.save(); ctx.setLineDash([20, 14]); ctx.strokeStyle = KR.cyan; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(800, 500); ctx.lineTo(800, 1500); ctx.stroke(); ctx.restore();
  const u = mod(lt, 1.2) / 1.2, x = u < 0.5 ? lerp(560, 790, u / 0.5) : lerp(790, 560, (u - 0.5) / 0.5), y = 960 - Math.sin(u * Math.PI) * 160;
  stone(x, y, 24, lt * 6, 'dgst'); if (u > 0.45 && u < 0.75) krFieldHit(800, y, (u - 0.45) / 0.3, 220, 'dg');
  krTag('REIN', 680, 720, '#c9d6e8', 1, 28); krTag('ZURÜCK', 650, 1150, KR.cyan, 1, 28); krTag('KRAFTFELD', 820, 460, KR.cyan, 1, 30);
  hud('ANALYSE · DAS KRAFTFELD');
};
SC.allein = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 0.9, 540, 1100); edgeWorld(820, 1250, 'dusk', 'al'); krDome(540, 1250, 640, 340, clamp(1 - lt / 0.8) * 0.8);
  hay(760, 1250, 120); cornucopia(160, 1270, 0.25); for (let i = 0; i < 6; i++) krFigure(90 + i * 26, 1290, 40, { color: '#3a3f4a' });
  ctx.restore(); krTag('NUR ER WEISS ES', 700, 1050, KR.amber, ev(ERA_LIST[eraAt(TT)][0] + 0.6, 0.2), 26); hud(L_ARENA, 1);
};
// ---------- 3. the loss
SC.schrei = (lt, d) => {
  ctx.save(); cam(lt, d, 1.1, 1.18, 540, 1100); edgeWorld(860, EDGE_GY, 'pink', 'sc'); hay(620, EDGE_GY, 320, { flip: true });
  for (let k = 0; k < 4; k++) { const u = mod(lt * 1.4 + k / 4, 1); ctx.strokeStyle = `rgba(255,220,240,${1 - u})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(120, 1000, 40 + u * 400, -0.6, 0.6); ctx.stroke(); }
  ctx.restore(); hud(L_ARENA, 1);
};
SC.voegel = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.15, 540, 1000); skyPink(); farRidges(1100, '#8a5a78', '#b07c98', 'vg');
  for (let i = 0; i < 7; i++) krFacets(krSpire(-40 + i * 170, 1200, 140, 420 + (i % 3) * 120, 0), '#4c7a6a', 'vsp' + i, { cell: 40 });
  krFill([[-200, 1200], [1280, 1200], [1280, 2200], [-200, 2200]], '#3e5f4c');
  const R = RNG('flock'); for (let i = 0; i < 26; i++) { const a = lt * R.r(1.2, 2.2) + R.r(0, TAU), r = R.r(120, 420) * (1 - clamp(lt / d) * 0.5); bird(540 + Math.cos(a) * r, 760 + Math.sin(a) * r * 0.5 + lt * 80, R.r(0.8, 1.6), a + Math.PI / 2, TT * 18 + i, i % 5 ? '#f2a7c3' : '#ff6fa8'); }
  ctx.restore(); krTag('MUTATIONEN DES KAPITOLS', KR_CX, 520, '#ffb3d1', ev(ERA_LIST[eraAt(TT)][0] + 0.3, 0.2), 26); hud(L_ARENA, 1);
};
SC.brosche = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.12, 540, 1150); skyNight(); krFill([[-200, 1050], [1280, 1050], [1280, 2200], [-200, 2200]], '#1e3a2e');
  const R = RNG('flat'); for (let i = 0; i < 30; i++) { const x = R.r(0, 1080), y = R.r(1080, 1500); krFill([[x, y], [x + 30, y - 6], [x + 50, y + 4]], krShade(R.pick(['#f2a7c3', '#9fe3c1', '#b8a6ff']), -0.5)); }
  const fade = clamp(1 - lt / d); krGlow(540, 1250, 160, 'rgba(255,215,100,0.9)', fade); krFill(ellipsePts(540, 1250, 26, 26, 0, 16), krMix(KR.gold, '#3a3020', 1 - fade));
  ctx.restore(); const c = TT - CUE.cannon1; krFlash(c / 0.3, '#ffffff', 0.35); hud(L_ARENA, c > 0 ? 'flash' : 1);
};
// ---------- 4. the final
SC.zwei = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.08); skyNight(); farRidges(1150, '#1c2638', '#253048', 'zw'); krFill([[-200, 1150], [1280, 1150], [1280, 2200], [-200, 2200]], '#101a18'); ctx.restore();
  DEFER && DEFER.push(() => { const k = springMove(ERA_LIST[eraAt(TT)][0], 0.5, 1, SPRING.heavy); ctx.save(); ctx.translate(KR_CX, 900); ctx.scale(k, k); krGlow(0, -120, 380, 'rgba(255,59,59,0.35)'); krText('2', 0, 0, 420, KR.red, { stroke: 14 }); ctx.restore(); krText('TRIBUTE ÜBRIG', KR_CX, 990, 34, '#e8c4c4', { font: KR_MONO, weight: 700, ls: 6, shadow: false }); });
  hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.verletzt = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.08, 540, 1200); skyNight(); farRidges(1150, '#1c2638', '#253048', 'zw'); krFill([[-200, 1150], [1280, 1150], [1280, 2200], [-200, 2200]], '#101a18');
  const fl = 0.55 + 0.45 * Math.abs(Math.sin(TT * 7)); hay(540, 1400, 760, { rim: `rgba(237,180,74,${fl})`, pose: { crouch: 0.3, lean: 0.25, armL: -0.9, armR: -0.4, legL: 0.2, legR: -0.1 } });
  ctx.restore(); krTag('SCHWER VERLETZT', 760, 700, KR.amber, ev(ERA_LIST[eraAt(TT)][0] + 0.3, 0.2), 26); hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.silka = (lt, d) => {
  const t0 = ERA_LIST[eraAt(TT)][0];
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, H); ctx.clip(); krSky(['#05070c', '#2a1a10', '#4a2a14'], 0, 1400); hay(300, 1500, 700, { pose: { crouch: 0.3, lean: 0.2, armL: -0.9 } }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, H); ctx.clip(); krSky(['#0a0206', '#3a0a14', '#6a1020'], 0, 1400); silka(800, 1500, 820 + lt * 20, { pose: { armR: -2.6 } }); ctx.restore();
  ctx.fillStyle = '#000'; ctx.fillRect(536, 0, 8, H);
  krTag('HAYMITCH · D12', 290, 620, KR.amber, 1, 26); krTag('SILKA SHARP · D1', 760, 620, KR.red, ev(t0 + 0.3, 0.2), 26); krTag('KARRIERO', 760, 690, '#ffb0b0', ev(TT - WD('karriero') + t0, 0.01) * 0 + ev(WD('karriero'), 0.2), 22);
  hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.axtKlinge = (lt, d) => { fillAll('#08060a'); axeShape(520, 980, 6 + lt * 0.6, -0.5); const sw = mod(lt * 1.5, 1); krGlow(380 + sw * 500, 700 + sw * 200, 160, 'rgba(255,90,90,0.6)'); hud('50. HUNGERSPIELE · FINALE', 1); };
SC.flucht = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.0); krSky(['#05070c', '#2a1410', '#7a3a1c'], -200, 1200); farRidges(1150, '#2a1a1c', '#3a2426', 'fl');
  ctx.save(); ctx.translate(-lt * 500 % 400, 0); krFill([[-200, 1150], [2400, 1150], [2400, 2200], [-200, 2200]], '#1a1410'); for (let i = 0; i < 12; i++) krFill(krSpire(i * 200, 1160, 40, 60, 0), '#2a201c'); ctx.restore();
  hay(640, 1250, 330, { pose: krRun(TT, 1.8) }); silka(260, 1250, 380, { pose: { ...krRun(TT + 0.2, 1.6), armR: -2.4 } });
  ctx.restore(); hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.klippeNah = (lt, d) => { ctx.save(); cam(lt, d, 1.0, 1.5, 700, 1150); edgeWorld(760, 1150, 'night', 'kn'); ctx.restore(); krMotes('kn', 50, 'rgba(200,220,255,0.6)', { wind: 4 }); hud('50. HUNGERSPIELE · FINALE', 1); };
SC.wurf = (lt, d) => {
  ctx.save(); cam(lt, d, 1.1, 1.15, 500, 1150); edgeWorld(860, EDGE_GY, 'night', 'wf');
  const th = seg(lt, 0.15, 0.45); silka(360, EDGE_GY, 380, { axe: th < 0.5, pose: { armR: lerp(-2.8, -0.6, th), lean: th * 0.3, legL: 0.4, legR: -0.3 } });
  if (th >= 0.5) axeShape(420 + (lt - 0.3) * 900, EDGE_GY - 300 - (lt - 0.3) * 120, 0.9, lt * 14);
  ctx.restore(); hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.ueberRand = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.1, 640, 1150); edgeWorld(720, EDGE_GY, 'night', 'ur');
  hay(640, EDGE_GY, 240, { pose: { crouch: 1, lean: 1.3, armL: 2.4, armR: -2.4 } });
  const u = clamp(lt / 1.8), ax = lerp(300, 980, u), ay = EDGE_GY - 260 - Math.sin(u * Math.PI) * 80 + u * 80;
  ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = 'rgba(255,59,59,0.9)'; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const uu = u * i / 40; const x = lerp(300, 980, uu), y = EDGE_GY - 260 - Math.sin(uu * Math.PI) * 80 + uu * 80; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  axeShape(ax, ay, 0.9, lt * 7); ctx.restore(); krTag('DANEBEN!', 400, 700, KR.red, popS(ERA_LIST[eraAt(TT)][0] + 0.05), 40); hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.treffer = (lt, d) => {
  const hit = CUE.axeHit, a = TT - hit;
  ctx.save(); shake(hit, 40, 4); cam(lt, d, 1.3, 1.2, 900, 1150); edgeWorld(620, EDGE_GY, 'night', 'tr');
  krFieldHit(960, 980, a / 1.4, 1200, 'tr1'); fieldMeshFlash(a > 0 ? Math.exp(-a * 2.5) : 0);
  const x = a < 0 ? 940 + lt * 10 : 960 - a * 120; axeShape(x, 980, 1.2, a < 0 ? 0.4 + lt * 0.5 : 0.6 - a * 10); ctx.restore();
  if (a < 0) vignetteDark(0.8); krFlash(a / 0.35, '#e6fdff', 0.85); hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.zurueckZuIhr = (lt, d) => {
  const end = WD('ihr');
  if (TT >= end + 0.08) { fillAll('#000'); hud('50. HUNGERSPIELE · FINALE', 1); return; }
  ctx.save(); cam(lt, d, 1.0, 1.1, 400, 1150); edgeWorld(860, EDGE_GY, 'night', 'zi');
  const u = clamp(lt / (end - (TT - lt) + 0.08)), ax = lerp(1000, 330, u), ay = EDGE_GY - 300 - Math.sin(u * Math.PI) * 100;
  ctx.save(); ctx.setLineDash([16, 12]); ctx.strokeStyle = KR.cyan; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(1000, EDGE_GY - 300); for (let i = 1; i <= 30; i++) { const uu = u * i / 30; ctx.lineTo(lerp(1000, 330, uu), EDGE_GY - 300 - Math.sin(uu * Math.PI) * 100); } ctx.stroke(); ctx.restore();
  silka(300, EDGE_GY, 380, { axe: false, pose: { armR: -0.6, armL: 0.2 } }); hay(820, EDGE_GY, 200, { pose: { crouch: 1, lean: 1.3, armL: 2.4, armR: -2.4 } });
  axeShape(ax, ay, 0.9, -lt * 12, KR.cyan); ctx.restore(); hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.kanone = (lt) => { fillAll('#000'); const a = TT - CUE.cannon2; if (a > 0) { krGlow(540, 900, 900 * EZ.o3(clamp(a / 0.4)), 'rgba(255,230,200,0.9)', 1 - a); for (let k = 0; k < 2; k++) { const u = a * 1.2 - k * 0.2; if (u > 0 && u < 1) { ctx.strokeStyle = `rgba(255,255,255,${1 - u})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(540, 900, 60 + u * 700, 0, TAU); ctx.stroke(); } } } krFlash(a / 0.2, '#fff6e6', 0.9); hud('50. HUNGERSPIELE · FINALE', a > 0 ? 'flash' : 1); };
SC.sieger = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.06, 540, 1150); edgeWorld(760, EDGE_GY, 'dusk', 'sg'); krDome(540, EDGE_GY, 700, 360, 0.25); hay(680, EDGE_GY, 300); ctx.restore();
  DEFER && DEFER.push(() => { const k = springMove(ERA_LIST[eraAt(TT)][0], 0.6, 1, SPRING.heavy); ctx.save(); ctx.translate(KR_CX, 640); ctx.scale(k, k); krText('SIEGER', 0, 0, 170, KR.yellow, { stroke: 14 }); ctx.restore(); krText('50. HUNGERSPIELE · DISTRIKT 12', KR_CX, 720, 28, '#e8dcc8', { font: KR_MONO, weight: 700, ls: 4, shadow: false }); });
  hud('50. HUNGERSPIELE · SIEGER', 1);
};
// ---------- 5. the price
function capitolHall(lt) {
  krSky(['#e9e6ea', '#d7d0d6', '#b9b0b8'], -300, 1900);
  for (let i = 0; i < 6; i++) krFacets([[i * 200 - 20, 1500], [i * 200 - 20, 300], [i * 200 + 60, 300], [i * 200 + 60, 1500]], '#f4f2f4', 'col' + i, { cell: 50, lit: 0.1, dark: 0.12, edgeA: 0.08 });
  krFill([[-200, 1450], [1280, 1450], [1280, 2200], [-200, 2200]], '#cfc6cc');
}
function screenReplay(x, y, w, h, t) { ctx.save(); ctx.fillStyle = '#0a0c12'; ctx.fillRect(x, y, w, h); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y); ctx.scale(w / 1080, h / 1080); replayStone(t); ctx.restore(); ctx.strokeStyle = '#8a8288'; ctx.lineWidth = 6; ctx.strokeRect(x, y, w, h); }
SC.snow = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.06, 540, 1000); capitolHall(lt);
  screenReplay(120, 420, 380, 300, TT); screenReplay(580, 420, 380, 300, TT + 1.1);
  krFigure(540, 1700, 820, { color: '#15121a', hair: 'long' }); rose(660, 1180, 0.8, '#f4f2ea');
  ctx.restore(); hud('KAPITOL · PRÄSIDENT SNOW');
};
SC.rose = (lt, d) => { ctx.save(); cam(lt, d, 1.0, 1.1, 540, 900); fillAll('#d9d2d8'); krGlow(540, 800, 700, 'rgba(255,255,255,0.6)'); rose(540, 760, 3.2, '#f4f2ea'); ctx.restore(); vignetteDark(0.5); hud('KAPITOL · PRÄSIDENT SNOW'); };
SC.familie = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.05, 540, 1100); krSky(['#06070c', '#151a26', '#232a38'], -200, 1600);
  glassPerson(330, 1400, 560, CUE.crack1, 'mut', { hair: 'long' }); glassPerson(700, 1400, 440, CUE.crack2, 'bru', { hair: 'messy' });
  ctx.restore(); krTag('MUTTER', 330, 760, '#d0e4f5', ev(CUE.crack1, 0.15), 26); krTag('BRUDER', 700, 880, '#d0e4f5', ev(CUE.crack2, 0.15), 26); hud('DISTRIKT 12 · DANACH');
};
SC.lenore = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.08, 540, 1100); krSky(['#06070c', '#151a26', '#232a38'], -200, 1600);
  glassPerson(500, 1450, 640, CUE.crack3, 'len', { hair: 'long', shatter: true });
  const r = clamp((TT - CUE.crack3) / 0.6); rose(860, 1180, 0.9, krMix('#f4f2ea', KR.blood, r));
  ctx.restore(); krTag('LENORE DOVE', 500, 700, '#d0e4f5', ev(ERA_LIST[eraAt(TT)][0] + 0.3, 0.2), 30); hud('DISTRIKT 12 · DANACH');
};
// ---------- 6. the callback
SC.tv = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.1, 540, 900); fillAll('#07080c'); krGlow(540, 900, 900, 'rgba(80,120,180,0.25)');
  tvSet(170, 560, 740, 600, () => replayStone(TT)); ctx.restore();
  krTag('„GEFÄHRLICHE LIEBE"', KR_CX, 480, KR.yellow, ev(WD('gefährliche') - 0.05, 0.2), 30); hud('ARCHIV · 50. HUNGERSPIELE');
};
SC.katniss = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.15, 540, 900); fillAll('#07080c'); tvSet(230, 520, 620, 500, () => replayStone(TT)); krGlow(540, 770, 900, 'rgba(80,140,200,0.3)');
  krFigure(560, 2050, 1100, { color: '#020306', rim: 'rgba(140,200,255,0.55)', hair: 'braid', bow: true, flip: true }); ctx.restore();
  krTag('KATNISS EVERDEEN', KR_CX, 440, '#ffb27a', ev(ERA_LIST[eraAt(TT)][0] + 0.2, 0.2), 28); hud('DISTRIKT 12 · 25 JAHRE SPÄTER');
};
function nightDome(lt, key) {
  krSky(['#010208', '#060c1c', '#0f1a33'], -300, 1500); krStars(key, 120, 1100);
  if (Math.floor(F / 5) % 4 === 0) krBolt(200 + (F % 7) * 80, 200, 300 + (F % 5) * 90, 700, key + 'b', { every: 5 });
  krFill([[-200, 1250], [1280, 1250], [1280, 2200], [-200, 2200]], '#0a1410');
  for (let i = 0; i < 8; i++) krFacets(krSpire(-40 + i * 160, 1260, 120, 300 + (i % 3) * 90, 0), '#10201c', key + i, { cell: 40 });
  krDome(540, 1250, 720, 420, 0.18 + 0.1 * Math.sin(TT * 2));
}
SC.nachtKuppel = (lt, d) => { ctx.save(); cam(lt, d, 1.1, 1.0, 540, 1000); nightDome(lt, 'nk'); ctx.restore(); krTag('25 JAHRE SPÄTER · 75. SPIELE', KR_CX, 520, KR.yellow, ev(ERA_LIST[eraAt(TT)][0] + 0.1, 0.2), 28); hud('75. HUNGERSPIELE · DIE ARENA'); };
SC.pfeil = (lt, d) => {
  const shot = CUE.arrow + 0.15, hit = shot + 0.45, a = TT - hit;
  ctx.save(); shake(hit, 30, 3); cam(lt, d, 1.0, 1.12, 540, 1100); nightDome(lt, 'pf');
  const draw = seg(TT, shot - 1.0, shot - 0.1);
  krFigure(420, 1450, 420, { rim: 'rgba(255,178,122,0.8)', hair: 'braid', bow: true, pose: { armL: 2.6, armR: lerp(-2.6, -1.8, draw), lean: -0.15 } });
  if (TT > shot && a < 0) { const u = (TT - shot) / 0.45; const x = lerp(470, 640, u), y = lerp(1100, 860, u); ctx.strokeStyle = '#e8d0b0'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 50, y + 70); ctx.stroke(); krGlow(x, y, 60, 'rgba(255,240,200,0.8)'); }
  if (a > 0) {
    krDome(540, 1250, 720, 420, Math.min(1, 0.4 + a)); krFieldHit(640, 860, Math.min(0.85, a / 1.6), 1300, 'pf');
    const R = RNG('domecrack'); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 3; ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 14; i++) { let px = 640, py = 860; ctx.beginPath(); ctx.moveTo(px, py); const ang = R.r(0, TAU), L = 700 * EZ.o3(clamp(a / 1.2)); for (let s = 0; s < 6; s++) { px += Math.cos(ang + R.n(0.5)) * L / 6; py += Math.sin(ang + R.n(0.5)) * L / 6; ctx.lineTo(px, py); } ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore(); krFlash(a / 0.4, '#e6fdff', 0.9); hud('75. HUNGERSPIELE · DIE ARENA');
};

// ---------- split shots (keep every shot near 2 s)
SC.arena48 = (lt, d) => {
  mapBase('a48'); cornucopia(500, 860, 0.35);
  const R = RNG('a48dots'); for (let i = 0; i < 48; i++) { const a = i / 48 * TAU, u = EZ.o3(clamp(lt / 1.2)), r = lerp(390, 120 + R.r(0, 60), u * 0.35);
    ctx.fillStyle = i < 2 ? KR.amber : KR.red; ctx.beginPath(); ctx.arc(500 + Math.cos(a) * r, 860 + Math.sin(a) * r, 9, 0, TAU); ctx.fill(); }
  krTag('48 TRIBUTE · 1 SIEGER', KR_CX, 1360 - 120, KR.yellow, ev(ERA_LIST[eraAt(TT)][0] + 0.2, 0.2), 30);
  hud('ARENA-KARTE · TAG 1');
};
SC.vogelNah = (lt, d) => {
  ctx.save(); shake(ERA_LIST[eraAt(TT)][0], 14); skyPink(); krGlow(540, 900, 700, 'rgba(255,80,140,0.35)');
  bird(540 + Math.sin(lt * 3) * 40, 900, 9 + lt * 2, -0.3, TT * 14, '#ff6fa8');
  for (let i = 0; i < 6; i++) bird(100 + i * 180, 400 + (i % 2) * 200 + lt * 200, 1.4, 0.6, TT * 18 + i, '#f2a7c3');
  ctx.restore(); vignetteDark(0.6); hud(L_ARENA, 1);
};
SC.silkaNah = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.1, 540, 900); krSky(['#0a0206', '#3a0a14', '#6a1020'], -200, 1600); krGlow(540, 800, 600, 'rgba(255,40,40,0.3)');
  silka(540, 2400, 1700, { pose: { armR: -2.6 } }); ctx.restore();
  krTag('KARRIERO · DISTRIKT 1', KR_CX, 520, KR.red, ev(ERA_LIST[eraAt(TT)][0] + 0.15, 0.2), 30); hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.axtFlug = (lt, d) => {
  ctx.save(); cam(lt, d, 1.2, 1.3, 760, 1100); edgeWorld(500, EDGE_GY, 'night', 'af'); krMotes('af', 60, 'rgba(200,220,255,0.6)', { wind: 6 });
  const u = clamp(lt / d); axeShape(lerp(560, 1020, u), EDGE_GY - 180 + u * 60, 1.4, lt * 9);
  for (let k = 1; k < 6; k++) { ctx.globalAlpha = 0.15; axeShape(lerp(560, 1020, u) - k * 30, EDGE_GY - 180 + u * 60, 1.4, lt * 9 - k * 0.2); ctx.globalAlpha = 1; }
  ctx.restore(); vignetteDark(0.7); hud('50. HUNGERSPIELE · FINALE', 1);
};
SC.tvNah = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.15, 540, 900); fillAll('#000'); tvSet(-60, 380, 1200, 1100, () => replayStone(TT)); ctx.restore();
  krTag('DER STEIN KOMMT ZURÜCK', KR_CX, 480, KR.cyan, ev(ERA_LIST[eraAt(TT)][0] + 0.2, 0.2), 30); hud('ARCHIV · 50. HUNGERSPIELE');
};
SC.ende = (lt, d) => {
  ctx.save(); cam(lt, d, 1.0, 1.1, 640, 900); nightDome(lt, 'en'); krDome(540, 1250, 720, 420, 0.9);
  const R = RNG('domecrack'); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 3; ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) { let px = 640, py = 860; ctx.beginPath(); ctx.moveTo(px, py); const ang = R.r(0, TAU), L = 700; for (let s = 0; s < 6; s++) { px += Math.cos(ang + R.n(0.5)) * L / 6; py += Math.sin(ang + R.n(0.5)) * L / 6; ctx.lineTo(px, py); } ctx.stroke(); }
  ctx.restore(); krGlow(640, 860, 260, 'rgba(230,253,255,0.8)'); ctx.restore();
  const k = ev(WORDS[WORDS.length - 1].t1 + 0.2, 0.4);
  DEFER && DEFER.push(() => { ctx.save(); ctx.globalAlpha = k; krText('DER RAND DER ARENA', KR_CX, 700, 70, KR.white, { stroke: 10 }); krText('WAR IMMER DIE WAFFE.', KR_CX, 780, 54, KR.cyan, { stroke: 10 }); ctx.restore(); });
  hud('75. HUNGERSPIELE · DIE ARENA');
};
