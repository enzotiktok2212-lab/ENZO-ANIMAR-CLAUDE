// =====================================================================
//  RENDERER (replaces kit/morph.js's renderFrame): shots with their own camera (zoom, pan, roll), a different
//  transition on every cut, and the screen-space layer on top (series tag, word captions).
//  A transition runs OUT before the cut (the old shot leaves) and IN after it (the new shot arrives).
// =====================================================================
const T_OUT = 0.12, T_IN = 0.24;
const shotIdx = (t) => { let lo = 0; for (let i = 0; i < SHOT_LIST.length; i++) if (t >= SHOT_LIST[i][0] - 1e-6) lo = i; return lo; };
function drawShot(i, target, t) {   // shot i at time t into a layer canvas (its cards/bubbles included)
  const saved = ctx, keepT = TT, keepE = E0; ctx = target.getContext('2d');
  TT = Math.max(t, SHOT_LIST[i][0]); E0 = SHOT_LIST[i][0];
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#fff7ea'; ctx.fillRect(0, 0, W, H);
  const c = shotCam(i, TT);
  CAM25 = { dx: c.to[0] - 540, dy: 0, z: c.z };
  ctx.translate(c.to[0], c.to[1]); ctx.rotate(c.rot); ctx.scale(c.z, c.z); ctx.translate(-c.p[0], -c.p[1]);
  DEFER = []; ERA_LIST[i][2](); const q = DEFER; DEFER = null;
  ctx.setTransform(1, 0, 0, 1, 0, 0); q.forEach((f) => f());
  ctx.restore(); ctx = saved; TT = keepT; E0 = keepE;
}
// draw a layer with a transform about the frame centre
function blit(src, o = {}) {
  ctx.save(); ctx.globalAlpha = o.a ?? 1; if (o.blur) ctx.filter = `blur(${o.blur.toFixed(1)}px)`;
  ctx.translate(W / 2 + (o.dx || 0), H / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0); ctx.scale(o.s ?? 1, o.sy ?? o.s ?? 1); ctx.translate(-W / 2, -H / 2);
  ctx.drawImage(src, 0, 0); ctx.restore();
}
function clipDraw(src, path) { ctx.save(); ctx.beginPath(); path(); ctx.clip(); ctx.drawImage(src, 0, 0); ctx.restore(); }
function starPath(x, y, r, n = 5) { for (let i = 0; i <= n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r * 0.48 : r; i ? ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); }
function heartPath(x, y, s) { ctx.moveTo(x, y + s * 0.9); ctx.bezierCurveTo(x - s * 1.4, y - s * 0.1, x - s * 0.6, y - s * 1.1, x, y - s * 0.35); ctx.bezierCurveTo(x + s * 0.6, y - s * 1.1, x + s * 1.4, y - s * 0.1, x, y + s * 0.9); ctx.closePath(); }
const ACCENTS = [CB.yellow, CB.coral, '#5bc0ff', CB.purple, '#9be37a', CB.pink];

// phase 'out': u 0..1 over [tc - T_OUT, tc) with only the old shot; phase 'in': u 0..1 over [tc, tc + T_IN) with both
function transOut(type, A, u) {
  const e = EZ.i2(u);
  switch (type) {
    case 'whipL': return blit(A, { dx: -W * 0.45 * e, blur: 24 * e });
    case 'whipR': return blit(A, { dx: W * 0.45 * e, blur: 24 * e });
    case 'slideUp': return blit(A, { dy: -H * 0.3 * e, blur: 16 * e });
    case 'slideDown': return blit(A, { dy: H * 0.3 * e, blur: 16 * e });
    case 'zoom': return blit(A, { s: 1 + 0.9 * e, blur: 18 * e });
    case 'zoomOut': fillAll(CB.purple); return blit(A, { s: 1 - 0.35 * e, rot: 0.1 * e });
    case 'spin': return blit(A, { s: 1 + 0.4 * e, rot: 0.6 * e, blur: 12 * e });
    case 'flash': blit(A); ctx.fillStyle = `rgba(255,255,255,${e})`; return ctx.fillRect(0, 0, W, H);
    case 'glitch': return glitch(A, u, 'gA');
    case 'flip': fillAll('#ff9f43'); return blitFlip(A, 1 - e);
    case 'drop': return blit(A, { s: 1 - 0.08 * e, blur: 6 * e });
    default: return blit(A, { s: 1 + 0.06 * e });
  }
}
function transIn(type, A, B, u, k) {
  const e = EZ.o3(u), acc = ACCENTS[k % ACCENTS.length];
  switch (type) {
    case 'whipL': return blit(B, { dx: W * 0.45 * (1 - e), blur: 24 * (1 - e) });
    case 'whipR': return blit(B, { dx: -W * 0.45 * (1 - e), blur: 24 * (1 - e) });
    case 'slideUp': return blit(B, { dy: H * 0.35 * (1 - e), blur: 16 * (1 - e) });
    case 'slideDown': return blit(B, { dy: -H * 0.35 * (1 - e), blur: 16 * (1 - e) });
    case 'zoom': blit(B, { s: 1.6 - 0.6 * e, blur: 18 * (1 - e) }); ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - e)})`; return ctx.fillRect(0, 0, W, H);
    case 'zoomOut': fillAll(CB.purple); return blit(B, { s: 0.65 + 0.35 * EZ.back(u), rot: -0.1 * (1 - e) });
    case 'spin': return blit(B, { s: 1.4 - 0.4 * e, rot: -0.6 * (1 - e), blur: 12 * (1 - e) });
    case 'flash': blit(B); ctx.fillStyle = `rgba(255,255,255,${1 - e})`; return ctx.fillRect(0, 0, W, H);
    case 'glitch': return glitch(B, 1 - u, 'gB');
    case 'radial': {   // a clock-hand wipe from 12 o'clock
      blit(A); const a0 = -Math.PI / 2, a1 = a0 + TAU * EZ.io(u);
      clipDraw(B, () => { ctx.moveTo(W / 2, H * 0.47); ctx.arc(W / 2, H * 0.47, 2400, a0, a1); ctx.closePath(); });
      ctx.save(); ctx.lineWidth = 18; ctx.strokeStyle = acc; ctx.beginPath(); ctx.moveTo(W / 2, H * 0.47); ctx.lineTo(W / 2 + Math.cos(a1) * 2400, H * 0.47 + Math.sin(a1) * 2400); ctx.stroke(); ctx.restore();
      return;
    }
    case 'flip': fillAll(acc); return blitFlip(B, e);
    case 'drop': blit(A); return blit(B, { dy: -H * (1 - EZ.back(u)) * 0.9, rot: 0.08 * (1 - u) });
    case 'blinds': { blit(A); const n = 8, hh = H / n; for (let k2 = 0; k2 < n; k2++) { const uu = clamp(u * 1.6 - k2 * 0.08); if (uu <= 0) continue; clipDraw(B, () => ctx.rect(0, k2 * hh, W * EZ.o3(uu) * (k2 % 2 ? 1 : 1), hh + 1)); } return; }
    case 'bounce': fillAll(acc); return blit(B, { s: 0.8 + 0.2 * EZ.back(u), sy: (0.8 + 0.2 * EZ.back(u)) * (1 + 0.06 * Math.sin(u * 9) * (1 - u)) });
    case 'iris': case 'star': case 'heart': {
      blit(A); const R = 1350 * EZ.i2(u) + 1;
      const path = type === 'iris' ? () => ctx.arc(W / 2, H * 0.47, R, 0, TAU) : type === 'star' ? () => starPath(W / 2, H * 0.47, R * 1.25) : () => heartPath(W / 2, H * 0.47, R * 1.1);
      clipDraw(B, path);
      ctx.save(); ctx.beginPath(); path(); ctx.lineWidth = 26; ctx.strokeStyle = acc; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
      return;
    }
    case 'wipe': {   // a coloured diagonal band sweeps across, the new shot behind it
      const x = lerp(-700, W + 700, EZ.io(u)), sk = 500;
      blit(A); clipDraw(B, () => { ctx.moveTo(-800, -100); ctx.lineTo(x - sk, -100); ctx.lineTo(x + sk, H + 100); ctx.lineTo(-800, H + 100); });
      ctx.save(); ctx.fillStyle = acc; ctx.beginPath(); ctx.moveTo(x - sk, -100); ctx.lineTo(x - sk + 160, -100); ctx.lineTo(x + sk + 160, H + 100); ctx.lineTo(x + sk, H + 100); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
      return;
    }
    case 'bloom': {   // a crocus-flower iris: six round petals open from the centre
      blit(A); const R = 1100 * EZ.i2(u) + 1, cx = W / 2, cy = H * 0.47, rot = u * 1.2;
      const path = () => { for (let k2 = 0; k2 < 6; k2++) { const a = rot + k2 / 6 * TAU; ctx.moveTo(cx + Math.cos(a) * R * 0.55 + R * 0.62, cy + Math.sin(a) * R * 0.55); ctx.arc(cx + Math.cos(a) * R * 0.55, cy + Math.sin(a) * R * 0.55, R * 0.62, 0, TAU); } ctx.moveTo(cx + R * 0.7, cy); ctx.arc(cx, cy, R * 0.7, 0, TAU); };
      clipDraw(B, path);
      ctx.save(); ctx.beginPath(); path(); ctx.lineWidth = 22; ctx.strokeStyle = '#b48cf0'; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
      return;
    }
    case 'doors': {   // the old shot splits down the middle and both halves slide away
      blit(B, { s: 1.12 - 0.12 * e }); const d = W * 0.55 * EZ.i2(u);
      for (const sx of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.rect(sx < 0 ? -d : W / 2 + d, 0, W / 2, H); ctx.clip(); ctx.translate(sx * d, 0); ctx.drawImage(A, 0, 0); ctx.restore();
        ctx.save(); ctx.fillStyle = acc; ctx.fillRect(sx < 0 ? W / 2 - d - 14 : W / 2 + d, 0, 14, H); ctx.restore(); }
      return;
    }
    case 'dots': {   // a grid of circles grows over the old shot, each showing the new one
      blit(A); const n = 6, cw = W / n;
      clipDraw(B, () => { for (let r = 0; r < 11; r++) for (let c = 0; c < n; c++) { const d = Math.hypot(c - n / 2 + 0.5, (r - 5) * 0.6) / 5, rr = cw * 0.8 * clamp(u * 1.8 - d * 0.6); if (rr <= 0) continue; const x = c * cw + cw / 2, y = r * H / 10; ctx.moveTo(x + rr, y); ctx.arc(x, y, rr, 0, TAU); } });
      return;
    }
    default: return blit(B);
  }
}
function blitFlip(src, k) { const sx = Math.max(0.02, Math.abs(k)); ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(sx, 1); ctx.translate(-W / 2, -H / 2); ctx.drawImage(src, 0, 0); ctx.restore(); }
function glitch(src, amt, key) {   // RGB split + shifted slices
  const R = RNG(key, Math.floor(TT * 30));
  ctx.save(); ctx.globalAlpha = 1; ctx.drawImage(src, 0, 0);
  ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.5 * amt;
  ctx.filter = 'hue-rotate(120deg)'; ctx.drawImage(src, 18 * amt, 0); ctx.filter = 'hue-rotate(240deg)'; ctx.drawImage(src, -18 * amt, 6 * amt);
  ctx.restore();
  for (let i = 0; i < 7; i++) { const y = R.r(0, H), h = R.r(30, 140), dx = R.n(120) * amt; ctx.drawImage(src, 0, y, W, h, dx, y, W, h); }
  ctx.save(); ctx.globalAlpha = 0.25 * amt; ctx.fillStyle = ACCENTS[Math.floor(R.r(0, 6))]; ctx.fillRect(0, R.r(0, H), W, R.r(10, 40)); ctx.restore();
}

// ---- the screen-space layer
const TAG = 'AM 15. MAI GEBOREN';
function drawTag() {
  const size = 34, w = cbTextW(TAG, size) + 60, x = (W - w) / 2, y = 228;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; ctx.fillStyle = '#3d9be9'; ctx.beginPath(); ctx.roundRect(x, y, w, 60, 30); ctx.fill(); ctx.restore();
  ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.roundRect(x, y, w, 60, 30); ctx.stroke(); ctx.restore();
  cbText(TAG, W / 2, y + 42, size, { color: '#fff' });
}
// the year ruler on the right: ticks slide so the current year sits in the middle, its badge pops on a change
function drawRuler(t) {
  const i = shotIdx(t), yr = SHOT_LIST[i][2].yr;
  let since = 0; for (let k = i; k >= 0; k--) { if (SHOT_LIST[k][2].yr !== yr) break; since = SHOT_LIST[k][0]; }
  let prev = yr; for (let k = i; k >= 0; k--) if (SHOT_LIST[k][2].yr !== yr) { prev = SHOT_LIST[k][2].yr; break; }
  const v = lerp(prev, yr, EZ.io(clamp((t - since) / 0.5))), x = 1000, cy = 560, step = 70;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 70, cy - 260, 140, 520); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.moveTo(x, cy - 260); ctx.lineTo(x, cy + 260); ctx.stroke(); ctx.setLineDash([]);
  for (let y = Math.floor(v) - 4; y <= Math.ceil(v) + 4; y++) {
    const yy = cy + (y - v) * step, far = Math.abs(y - v);
    if (far < 0.5) continue;
    ctx.save(); ctx.globalAlpha = clamp(1 - far / 4.2); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(x - 50, yy - 20, 100, 40, 20); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(46,31,28,0.5)'; ctx.stroke();
    cbText(String(y), x, yy + 11, 28, { color: 'rgba(46,31,28,0.7)', weight: 800 }); ctx.restore();
  }
  ctx.restore();
  const pop = EZ.back(clamp((t - since) / 0.3)), s = 0.8 + 0.2 * pop;
  ctx.save(); ctx.translate(x, cy); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
  ctx.fillStyle = YEAR_COL; ctx.beginPath(); ctx.roundRect(-66, -32, 132, 64, 32); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText(String(yr), 0, 16, 42, { color: '#fff' }); ctx.restore();
}
function drawCaption(t) {   // karaoke captions: white words with a deep plum outline; the spoken word sits on a red chip that slides
  const words = WORDS; let i = words.findIndex((w) => t >= w.t0 - 0.05 && t < w.t1 + 0.25);
  if (i < 0) { const nx = words.findIndex((w) => w.t0 > t); i = nx > 0 && words[nx].t0 - t < 0.35 ? nx - 1 : -1; }
  if (i < 0) return;
  const G = words[i].g, grp = words.filter((w) => w.g === G), size = 86;
  const parts = grp.map((w) => w.w.toUpperCase()), gap = 30, ws = parts.map((p) => cbTextW(p, size));
  const total = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  const fit = Math.min(1, 880 / total), pop = EZ.back(clamp((t - grp[0].t0 + 0.05) / 0.16)), k = fit * (0.85 + 0.15 * pop);
  const xs = []; let x = (W - total) / 2; ws.forEach((w) => { xs.push(x); x += w + gap; });
  let cur = -1; grp.forEach((w, n) => { if (t >= w.t0 - 0.05) cur = n; });
  ctx.save(); ctx.translate(W / 2, CAP_Y); ctx.scale(k, k); ctx.translate(-W / 2, -CAP_Y);
  if (cur >= 0) {   // the chip glides from the previous word to the current one
    const w0 = grp[cur], u = EZ.o3(clamp((t - w0.t0 + 0.05) / 0.12)), pv = Math.max(0, cur - 1);
    const cx = lerp(xs[pv] + ws[pv] / 2, xs[cur] + ws[cur] / 2, cur ? u : 1), cw = lerp(ws[pv], ws[cur], cur ? u : 1) + 40;
    ctx.save(); ctx.translate(cx, CAP_Y - size * 0.34); ctx.rotate(-0.03);
    ctx.shadowColor = 'rgba(20,20,50,0.45)'; ctx.shadowOffsetY = 10; ctx.shadowBlur = 6;
    ctx.fillStyle = '#ff6b5a'; ctx.beginPath(); ctx.roundRect(-cw / 2, -size * 0.66, cw, size * 1.22, 26); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = '#23243f'; ctx.stroke(); ctx.restore();
  }
  grp.forEach((w, n) => {
    const on = n <= cur, bump = n === cur ? 1 + 0.1 * Math.exp(-(t - w.t0) * 10) : 1;
    ctx.save(); ctx.translate(xs[n] + ws[n] / 2, CAP_Y); ctx.scale(bump, bump); ctx.globalAlpha = on ? 1 : 0.92;
    cbText(parts[n], 0, 0, size, { color: n === cur ? '#ffffff' : (on ? '#fff4e0' : '#ffe7c2'), stroke: 18, strokeColor: '#23243f' }); ctx.restore();
  });
  ctx.restore();
}

function renderFrame2(t, canvas, sub) {
  const cv = canvas || document.getElementById('c');
  ctx = cv.getContext('2d');
  F = ((Math.floor(sub ? t * FPS + 1e-6 : Math.round(t * FPS)) % NFRAMES) + NFRAMES) % NFRAMES;
  B = Math.floor(F / 2);
  TT = sub ? t : F / FPS;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  const i = shotIdx(TT);
  const next = CUTS.findIndex((c) => TT >= c.tc - T_OUT - 1e-6 && TT < c.tc + T_IN - 1e-6);
  if (next < 0) { drawShot(i, layer(0), TT); ctx.drawImage(layer(0), 0, 0); }
  else {
    const c = CUTS[next], ia = next, ib = next + 1;   // CUTS[k] is the cut into shot k+1
    if (TT < c.tc) { drawShot(ia, layer(0), TT); transOut(c.type, layer(0), clamp((TT - (c.tc - T_OUT)) / T_OUT)); }
    else { drawShot(ia, layer(0), TT); drawShot(ib, layer(1), TT); transIn(c.type, layer(0), layer(1), clamp((TT - c.tc) / T_IN), next); }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  E0 = SHOT_LIST[i][0];
  drawTag(); drawCaption(TT);
  if (STYLE.post) STYLE.post();
  ctx.restore();
  return i + 1;
}
window.renderFrame = renderFrame2;
renderFrame = renderFrame2;
