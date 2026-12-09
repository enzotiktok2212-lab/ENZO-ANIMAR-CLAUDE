// =====================================================================
//  SCENES — world coords 1080x1920; time from TT, cues from CUE (the voice's words).
//  Every scene: the label at the top, one idea drawn literally from its sentence, something always moving.
// =====================================================================
function capsAndLabel(label) { snLabel(label); const c = captionNow(); if (c) snCaption(c.words, c.t); }
function stars(key, n, y1) {
  const R = RNG(key); ctx.save(); ctx.fillStyle = '#cfd8e6';
  for (let i = 0; i < n; i++) { const x = R.r(-60, W + 60), y = R.r(0, y1), s = R.r(1, 3.2), tw = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(TT * R.r(1, 4) + i)); ctx.globalAlpha = tw * 0.8; ctx.fillRect(x, y, s, s); }
  ctx.restore();
}
function volcanoPts(cx, base, peak, half, crater) {
  return [[cx - half * 1.4, base], [cx - half * 0.7, base - (base - peak) * 0.45], [cx - crater * 1.2, peak + 18], [cx - crater, peak], [cx - crater * 0.3, peak + 22], [cx + crater * 0.4, peak + 10], [cx + crater, peak + 4], [cx + crater * 1.3, peak + 26], [cx + half * 0.8, base - (base - peak) * 0.4], [cx + half * 1.5, base]];
}
function smokePuffs(cx, top, key, n, spread, rise, col, a, t0 = -99) {
  const R = RNG(key);
  for (let i = 0; i < n; i++) {
    const ph = (TT * 0.25 + i / n) % 1, life = clamp((TT - t0) * 1.5);
    const x = cx + Math.sin(i * 1.7 + TT * 0.4) * spread * ph + R.n(spread * 0.2), y = top - rise * ph, r = 40 + ph * 140 * R.r(0.7, 1.2);
    ctx.save(); ctx.globalAlpha = a * (1 - ph) * (t0 > -99 ? life : 1); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  }
}
function sea(y0, key) {
  const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, '#0b1422'); g.addColorStop(1, '#03050a');
  ctx.fillStyle = g; ctx.fillRect(-W, y0, W * 3, H * 2);
  const R = RNG(key); ctx.save();
  for (let i = 0; i < 60; i++) { const y = y0 + 6 + (i / 60) ** 1.6 * (H - y0), w = R.r(30, 160) * (1 + (y - y0) / 600), x = R.r(-50, W) + Math.sin(TT * 0.8 + i) * 12; ctx.globalAlpha = 0.18 * R.r(0.4, 1); ctx.fillStyle = '#7f93b3'; ctx.fillRect(x, y, w, 2); }
  ctx.restore();
}
function moonPath(x, y0, c) {   // the moon's reflection on the water
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) { const y = y0 + 10 + i * 18, w = 30 + i * 5 + Math.sin(TT * 3 + i) * 12; ctx.globalAlpha = 0.5 * (1 - i / 26); ctx.fillStyle = c; ctx.fillRect(x - w / 2 + Math.sin(TT * 2 + i * 1.3) * 10, y, w, 3); }
  ctx.restore();
}
function boat(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  snFill([[-260, -10], [250, -10], [200, 60], [-210, 60]], SN.sil);
  ctx.fillStyle = SN.sil; ctx.fillRect(-12, -430, 10, 420);                 // mast
  snFill([[-2, -420], [-2, -80], [-200, -80]], '#0b0f17');                   // the furled sail
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = SN.amber; ctx.globalAlpha = 0.85; ctx.fillRect(-258, -12, 400, 3); ctx.restore();   // rim on the gunwale
  // a lantern on the mast
  ctx.fillStyle = SN.amberHot; ctx.fillRect(-20, -300, 16, 22); ctx.restore();
  snGlow(x - 12 * s, y - 289 * s, 120 * s, 'rgba(237,180,74,0.55)', 0.6 + 0.2 * Math.sin(TT * 9));
}

// 1. the hook: a calm night, the volcano on the horizon, a sailor watching. The title, the label.
function sceneIsla() {
  snSky('#03050b', '#16233a', 0, 1150);
  stars('st1', 140, 1000);
  snGlow(870, 720, 220, 'rgba(190,210,255,0.35)'); ctx.fillStyle = '#eef2f7'; ctx.beginPath(); ctx.arc(870, 720, 44, 0, TAU); ctx.fill();
  // the island, far: a faint red glow at the crater that breathes
  snGlow(560, 840, 160 + 30 * Math.sin(TT * 5), 'rgba(255,106,31,0.55)', 0.7 + 0.3 * Math.sin(TT * 7));
  smokePuffs(560, 820, 'smoke0', 9, 60, 300, '#1c2433', 0.55);
  snFill(volcanoPts(560, 1150, 830, 300, 46), '#080b12');
  snFill([[100, 1150], [260, 1105], [400, 1150]], '#080b12');
  sea(1150, 'sea1');
  moonPath(870, 1150, '#b9c6dc');
  boat(250, 1700, 1.0);
  snFigure(330, 1688, 230, { rim: true });                                     // the sailor: the only rim-lit figure
  if (!DEFER) return;
  DEFER.push(() => {   // the title, like a broadcast's cold open
    const k = EZ.o3(clamp(TT / 0.35));
    ctx.save(); ctx.globalAlpha = k;
    snText('EL SONIDO MÁS FUERTE', W / 2 - 50, 470, 76, SN.white, { sx: 0.86, stroke: 10 });
    snText('DE LA HISTORIA', W / 2 - 50, 552, 70, SN.yellow, { sx: 0.86, stroke: 10 });
    ctx.fillStyle = SN.red; ctx.fillRect(W / 2 - 50 - 200 * k, 582, 400 * k, 6);
    ctx.restore();
  });
  capsAndLabel('EN VIVO · 27 AGO 1883 · ESTRECHO DE SUNDA');
}

// 2. "un volcán explotó tan fuerte": close on the volcano; the boom on "explotó": flash, column, lightning, the shock ring.
function sceneErupcion() {
  const b = CUE.boom, after = TT - b;
  snSky('#05070c', after > 0 ? '#3a1a10' : '#1a1f2c', 0, 1250);
  stars('st2', 60, 700);
  const pre = seg(TT, SHOT_LIST[1][0], b);
  snGlow(540, 720, 200 + 260 * pre + (after > 0 ? 500 : 0), 'rgba(255,106,31,0.8)', 0.6 + 0.4 * pre);
  if (after > 0) {
    // the column of ash, lit orange from below, climbing
    const up = EZ.o3(clamp(after / 1.1));
    const R = RNG('ash');
    for (let i = 0; i < 26; i++) {
      const f = i / 26, y = 700 - up * 900 * f, x = 540 + R.n(160) * f + Math.sin(TT * 1.5 + i) * 20, r = (90 + 260 * f) * (0.4 + 0.6 * up);
      ctx.save(); ctx.globalAlpha = 0.95; ctx.fillStyle = i % 3 ? '#1a1418' : '#241a1a'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
      if (i % 4 === 0) snGlow(x, y + r * 0.6, r * 0.9, 'rgba(255,110,40,0.5)', 0.5 * (1 - f));
    }
    // lava fountain
    for (let i = 0; i < 40; i++) { const R2 = RNG('lava', i), a = -Math.PI / 2 + R2.n(0.7), v = R2.r(500, 1100), tt = (after * 1.4 + R2.f()) % 1.2;
      const x = 540 + Math.cos(a) * v * tt, y = 700 + Math.sin(a) * v * tt + 900 * tt * tt; ctx.fillStyle = i % 2 ? SN.lava : SN.lavaHot; ctx.globalAlpha = 1 - tt / 1.2; ctx.fillRect(x, y, 7, 7); ctx.globalAlpha = 1; }
    // lightning inside the ash cloud: the style's signature
    if (after > 0.1) { snBolt(420, 420 - up * 200, 500, 640, 'b1', { every: 3, jag: 50, w: 3 }); if (Math.floor(F / 4) % 2) snBolt(680, 300 - up * 150, 600, 560, 'b2', { every: 4, jag: 45, w: 2.5 }); }
  } else smokePuffs(540, 700, 'smoke1', 10, 80, 420, '#2a2f3a', 0.6);
  snFill(volcanoPts(540, 1250, 700, 520, 80), '#06080d');
  // the shock ring racing out across the water
  if (after > 0) {
    for (let k = 0; k < 2; k++) { const u = (after - k * 0.18) / 1.1; if (u <= 0 || u > 1) continue;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = SN.cyanHot; ctx.globalAlpha = (1 - u) * 0.9; ctx.lineWidth = 10 * (1 - u) + 2;
      ctx.beginPath(); ctx.ellipse(540, 1250, 80 + u * 1400, 20 + u * 260, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  }
  sea(1250, 'sea2');
  snGlow(540, 1250, 600, 'rgba(255,120,40,0.35)', after > 0 ? 1 : 0.3);
  // the flash on the word
  if (after >= 0 && after < 0.35) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff6e6'; ctx.globalAlpha = 1 - after / 0.35; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  SPARK_AT = toScreen(540, 700);
  capsAndLabel(after > 0 ? 'EN VIVO · 10:02 AM · KRAKATOA' : 'EN VIVO · 27 AGO 1883 · KRAKATOA');
}

// 3. "que lo escucharon a casi 5.000 km": a tactical map; the sound's line runs to Rodrigues and the counter climbs.
const MAP = { k: [800, 610], r: [250, 1130] };
function sceneMapa() {
  fillAll('#050c18');
  ctx.save(); ctx.strokeStyle = 'rgba(95,227,255,0.07)'; ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
  // abstract land masses (not a real map: shapes that read as islands and coast)
  const land = [[[700, 420], [900, 380], [1100, 470], [1100, 560], [930, 590], [820, 560]], [[860, 660], [1100, 640], [1100, 720], [940, 730]], [[220, 1140], [262, 1118], [282, 1142], [248, 1160]]];
  for (const P of land) { snFill(P, '#0d1b30'); ctx.save(); snPoly(P); ctx.strokeStyle = 'rgba(95,227,255,0.45)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  // the sound: rings out of Krakatoa, all the time
  for (let i = 0; i < 4; i++) { const u = (TT * 0.9 + i / 4) % 1; ctx.save(); ctx.strokeStyle = SN.amber; ctx.globalAlpha = (1 - u) * 0.7; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(MAP.k[0], MAP.k[1], 20 + u * 260, 0, TAU); ctx.stroke(); ctx.restore(); }
  snGlow(MAP.k[0], MAP.k[1], 90, 'rgba(255,140,40,0.9)'); ctx.fillStyle = SN.amberHot; ctx.beginPath(); ctx.arc(MAP.k[0], MAP.k[1], 12, 0, TAU); ctx.fill();
  // the line to Rodrigues, drawn from "escucharon" to the end of "kilómetros"
  const u = EZ.io(seg(TT, CUE.heard, CUE.km + 0.7));
  const ctrl = [700, 1150], pt = (s) => [lerp(lerp(MAP.k[0], ctrl[0], s), lerp(ctrl[0], MAP.r[0], s), s), lerp(lerp(MAP.k[1], ctrl[1], s), lerp(ctrl[1], MAP.r[1], s), s)];
  if (u > 0) {
    ctx.save(); ctx.setLineDash([18, 14]); ctx.lineDashOffset = -TT * 60; ctx.strokeStyle = SN.amber; ctx.lineWidth = 5; ctx.beginPath();
    for (let i = 0; i <= 60; i++) { const p = pt(u * i / 60); i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke(); ctx.restore();
    const p = pt(u); snGlow(p[0], p[1], 70, 'rgba(255,200,120,0.9)');
  }
  // Rodrigues hears it: a burst when the line arrives
  const hit = TT - (CUE.km + 0.7);
  ctx.fillStyle = '#9fb2cc'; ctx.beginPath(); ctx.arc(MAP.r[0], MAP.r[1], 9, 0, TAU); ctx.fill();
  if (hit > 0) for (let k = 0; k < 3; k++) { const v = (hit * 1.3 - k * 0.2); if (v > 0 && v < 1) { ctx.save(); ctx.strokeStyle = SN.yellow; ctx.globalAlpha = 1 - v; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(MAP.r[0], MAP.r[1], 10 + v * 120, 0, TAU); ctx.stroke(); ctx.restore(); } }
  SPARK_AT = toScreen(...MAP.k);
  if (!DEFER) return;
  DEFER.push(() => {
    tag('KRAKATOA', MAP.k[0] - 40, MAP.k[1] - 50, SN.amber, 1);
    tag('ISLA RODRIGUES', MAP.r[0] + 10, MAP.r[1] + 70, '#c9d6e8', ev(CUE.km + 0.5, 0.2));
    // the counter: 0 -> 4.800 km on "cinco mil kilómetros"
    const c = Math.round(4800 * EZ.o3(seg(TT, CUE.km - 0.1, CUE.km + 0.9)) / 10) * 10;
    if (TT > CUE.heard) {
      snText('DISTANCIA', 330, 790, 30, '#8ea2bf', { font: SN_MONO, weight: 700, ls: 4, shadow: false });
      snText(`${c.toLocaleString('de-DE')} KM`, 330, 900, 120, SN.amber, { sx: 0.86, stroke: 8 });
    }
  });
  capsAndLabel('MAPA · OCÉANO ÍNDICO');
}
function tag(str, x, y, c, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `700 30px ${SN_MONO}`; const w = ctx.measureText(str).width + 28;
  ctx.fillStyle = 'rgba(5,12,24,0.85)'; ctx.fillRect(x - w / 2, y - 34, w, 46); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - 34, w, 46);
  ctx.fillStyle = c; ctx.textAlign = 'center'; ctx.fillText(str, x, y); ctx.restore();
}

// 4–5. the globe: the pressure wave as a circle on the sphere, travelling from Krakatoa to the far side and back.
function globe(cx, cy, r, laps, lapLen, t0, o = {}) {
  const rot = TT * 0.25;
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#16263f'); g.addColorStop(1, '#060b15');
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fillStyle = g; ctx.fill(); ctx.clip();
  // graticule
  ctx.strokeStyle = 'rgba(95,227,255,0.12)'; ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(cx, cy + Math.sin(i * 0.5) * r, Math.cos(i * 0.5) * r, Math.cos(i * 0.5) * r * 0.18, 0, 0, TAU); ctx.stroke(); }
  for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 6; ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(Math.cos(a)) * r, r, 0, 0, TAU); ctx.stroke(); }
  // land blobs, rotating with the globe (abstract)
  const R = RNG('land');
  for (let i = 0; i < 9; i++) { const lon = R.r(0, TAU) + rot, lat = R.n(1.0), z = Math.cos(lat) * Math.cos(lon); if (z < 0) continue;
    const x = cx + r * Math.cos(lat) * Math.sin(lon), y = cy - r * Math.sin(lat); ctx.fillStyle = '#12233a'; ctx.globalAlpha = 0.5 + 0.5 * z; ctx.beginPath(); ctx.ellipse(x, y, R.r(30, 90) * (0.4 + 0.6 * z), R.r(20, 60), R.n(1), 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
  // the wave: points at angular distance th from the source s, drawn bright where they face us
  const s = [Math.cos(0.1) * Math.sin(1.0 + rot), Math.sin(0.1), Math.cos(0.1) * Math.cos(1.0 + rot)];
  const sx = cx + r * s[0], sy = cy - r * s[1];
  const e1 = norm3(cross3(s, [0, 1, 0])), e2 = cross3(s, e1);
  const el = Math.max(0, TT - t0), done = Math.min(laps, el / lapLen);
  const n = Math.min(laps, Math.floor(done)), u = done - n;
  if (TT > t0 && n < laps) {
    const th = u * TAU;   // one lap: out to the far side (th = π) and back to the source
    ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = 7;
    for (let i = 0; i < 120; i++) {
      const a0 = i / 120 * TAU, a1 = (i + 1) / 120 * TAU;
      const P = (a) => [0, 1, 2].map((k) => Math.cos(th) * s[k] + Math.sin(th) * (Math.cos(a) * e1[k] + Math.sin(a) * e2[k]));
      const p = P(a0), q = P(a1), z = (p[2] + q[2]) / 2;
      ctx.strokeStyle = z > 0 ? SN.cyanHot : SN.cyan; ctx.globalAlpha = z > 0 ? 0.95 : 0.5;
      ctx.beginPath(); ctx.moveTo(cx + r * p[0], cy - r * p[1]); ctx.lineTo(cx + r * q[0], cy - r * q[1]); ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  }
  ctx.restore();
  // rim light
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = SN.cyan; ctx.globalAlpha = 0.5; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke(); ctx.restore();
  snGlow(cx, cy, r * 1.35, 'rgba(95,227,255,0.10)');
  if (s[2] > 0) { snGlow(sx, sy, 50, 'rgba(255,150,50,0.95)'); ctx.fillStyle = SN.amberHot; ctx.beginPath(); ctx.arc(sx, sy, 9, 0, TAU); ctx.fill(); }
  return TT > t0 ? Math.min(laps, n + (u > 0.98 ? 1 : 0)) : 0;
}
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm3 = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
function sceneGlobo() {
  fillAll('#03050a'); stars('st3', 120, H);
  const laps = globe(540, 955, 345, 4, 1.25, CUE.wave);
  SPARK_AT = [540, 955];
  if (DEFER && TT > CUE.wave) DEFER.push(() => {
    snText('VUELTAS', W / 2, 430, 30, '#8ea2bf', { font: SN_MONO, weight: 700, ls: 6, shadow: false });
    snText(String(laps), W / 2, 540, 110, SN.cyanHot, { sx: 0.86, stroke: 8 });
  });
  capsAndLabel('ONDA DE PRESIÓN · 1883');
}
// the payoff on "cuatro": the four laps whip round, a big 4 slams in.
function sceneCuatro() {
  fillAll('#03050a'); stars('st4', 120, H);
  const k = springMove(CUE.four, 0, 1, SPRING.heavy);
  ctx.save(); ctx.globalAlpha = 0.55; globe(540, 1070, 240, 4, 0.32, SHOT_LIST[4][0]); ctx.restore();
  // four orbit rings
  for (let i = 0; i < 4; i++) { const a = TT * (1.5 + i * 0.4) + i; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = i === 3 ? SN.yellow : SN.cyan; ctx.globalAlpha = 0.5 * clamp(k); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(540, 1070, 300 + i * 22, 70 + i * 18, -0.35 + i * 0.22, 0, TAU); ctx.stroke(); ctx.fillStyle = SN.cyanHot; ctx.beginPath(); ctx.arc(540 + Math.cos(a) * (300 + i * 22), 1070 + Math.sin(a) * (70 + i * 18), 8, 0, TAU); ctx.fill(); ctx.restore(); }
  SPARK_AT = [540, 640];
  if (!DEFER) return;
  DEFER.push(() => {
    ctx.save(); ctx.translate(W / 2, 690); ctx.scale(k, k);
    snGlow(0, -150, 420, 'rgba(245,197,66,0.35)', clamp(k));
    snText('4', 0, 0, 400, SN.yellow, { sx: 0.9, stroke: 14, blur: 30 });
    ctx.restore();
    snText('VUELTAS AL MUNDO', W / 2, 780, 38, '#c9d6e8', { font: SN_MONO, weight: 700, ls: 6, shadow: false });
    const fl = TT - CUE.four; if (fl >= 0 && fl < 0.2) { ctx.fillStyle = '#fffbe8'; ctx.globalAlpha = 0.6 * (1 - fl / 0.2); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  });
  capsAndLabel('ONDA DE PRESIÓN · 1883');
}
