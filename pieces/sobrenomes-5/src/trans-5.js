// =====================================================================
//  TRANSITIONS of «Sobrenomes 5» — a NEW set of 12 (none of parts 1–4: no curtains, doors, roll90, stamp, polaroid,
//  drip, checker, swing, fold, cloud, tvOff…). Cuts come every ~1.6 s, so each one is short and punchy:
//  ribbon (a striped ribbon sweeps diagonally and leaves the new shot behind), lens (a magnifying lens grows from the
//  centre with the new shot inside), scroll5 (vertical push with speed lines), brush (three fat paint strokes zigzag the
//  new shot in), smoke (cartoon smoke puffs rise and clear), clapper (striped film-clapper bars snap shut and open),
//  spiral (a clock-wipe that spins), bars (horizontal bars slide in from alternating sides), shutter5 (a camera aperture
//  closes and opens), tiles5 (diamond tiles pop from the centre out), rain5 (coloured streaks rain down), peel (the old
//  shot peels off like a sticker from the corner). Later declarations replace render.js's transOut / transIn.
// =====================================================================
function t5Stripes(x0, y0, w, h, c1, c2, sw) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); ctx.fillStyle = c1; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = c2;
  for (let x = x0 - h; x < x0 + w + h; x += sw * 2) { ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + sw, y0); ctx.lineTo(x + sw + h, y0 + h); ctx.lineTo(x + h, y0 + h); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function t5Puffs(k, seed, col) { const R = RNG('sm' + seed); ctx.save();
  for (let pass = 0; pass < 2; pass++) { const R2 = RNG('sm' + seed); for (let i = 0; i < 22; i++) { const x = R2.r(-80, W + 80), y0 = H + 300, y = lerp(y0, R2.r(-200, H + 100), k), r = R2.r(170, 300) * (0.6 + 0.5 * k);
    ctx.beginPath(); ctx.arc(x, y, pass ? r - 5 : r, 0, TAU); if (pass) { ctx.fillStyle = i % 3 ? col : '#ffffff'; ctx.fill(); } else { ctx.lineWidth = 9; ctx.strokeStyle = CB.line; ctx.stroke(); } } }
  ctx.restore(); }
function transOut(type, A, u) {
  const e = EZ.i2(u);
  switch (type) {
    case 'lens': case 'tiles5': return blit(A, { s: 1 + 0.06 * e });
    case 'scroll5': return blit(A, { dy: -90 * e });
    case 'spiral': return blit(A, { rot: 0.06 * e, s: 1 + 0.05 * e });
    case 'peel': return blit(A, { rot: -0.015 * e });
    case 'clapper': case 'shutter5': { blit(A); ctx.save(); ctx.fillStyle = `rgba(0,0,0,${0.25 * e})`; ctx.fillRect(0, 0, W, H); ctx.restore(); return; }
    case 'smoke': blit(A); return t5Puffs(0.25 * e, 'o', '#e8e2f0');
    default: return blit(A, { s: 1 + 0.03 * e });
  }
}
function transIn(type, A, B, u, k) {
  const e = EZ.o3(u), acc = ACCENTS[k % ACCENTS.length], acc2 = ACCENTS[(k + 2) % ACCENTS.length];
  switch (type) {
    case 'ribbon': {   // a wide striped ribbon sweeps from bottom-left to top-right; behind it the new shot
      const d = lerp(-500, W + H + 500, EZ.io(u)), bw = 260;
      blit(A); ctx.save(); ctx.beginPath(); ctx.moveTo(-10, H + 10); ctx.lineTo(-10, H - d); ctx.lineTo(d, H + 10); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.translate(0, H); ctx.rotate(-Math.PI / 4); const off = d / Math.SQRT2; ctx.translate(off, 0);
      t5Stripes(-bw / 2, -H * 1.6, bw, H * 3.2, acc, '#ffffff', 34); ctx.lineWidth = 9; ctx.strokeStyle = CB.line; ctx.strokeRect(-bw / 2, -H * 1.6, bw, H * 3.2); ctx.restore(); return;
    }
    case 'lens': {   // a magnifying lens grows: inside it the new shot (slightly magnified), thick rim + glint
      blit(A, { s: 1.06 + 0.04 * e }); const r = lerp(20, Math.hypot(W, H) * 0.62, EZ.i2(u)), s = lerp(1.35, 1, e);
      ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, TAU); ctx.clip(); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.lineWidth = 46; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(W / 2, H / 2, r + 20, 0, TAU); ctx.stroke(); ctx.lineWidth = 30; ctx.strokeStyle = acc; ctx.stroke();
      ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(W / 2, H / 2, r * 0.82, -2.6, -1.9); ctx.stroke(); ctx.restore(); return;
    }
    case 'scroll5': {   // vertical push: the old shot leaves upwards, the new one rises from below, with speed lines
      const y = H * (1 - EZ.io(u)); ctx.drawImage(A, 0, y - H - 90 * (1 - u)); ctx.drawImage(B, 0, y);
      ctx.save(); ctx.fillStyle = CB.line; ctx.fillRect(0, y - 8, W, 16); ctx.globalAlpha = 0.5 * Math.sin(u * Math.PI); ctx.fillStyle = '#ffffff'; const R = RNG('sc' + k);
      for (let i = 0; i < 14; i++) ctx.fillRect(R.r(0, W), R.r(0, H), R.r(6, 14), R.r(160, 420)); ctx.restore(); return;
    }
    case 'brush': {   // three fat paint strokes in a zigzag paint the new shot in (an accent edge on each stroke)
      blit(A); const paths = [[[-120, 380], [W + 120, 260]], [[W + 120, 900], [-120, 1040]], [[-120, 1560], [W + 120, 1680]]], bw = 560;
      ctx.save(); ctx.lineCap = 'butt';
      paths.forEach(([p0, p1], i) => { const q = EZ.o3(clamp(u * 1.9 - i * 0.42)); if (q <= 0) return; const x = lerp(p0[0], p1[0], q), y = lerp(p0[1], p1[1], q);
        ctx.lineWidth = bw + 24; ctx.strokeStyle = acc; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(x, y, bw / 2 + 12, 0, TAU); ctx.fill(); });
      ctx.restore(); paths.forEach(([p0, p1], i) => { const q = EZ.o3(clamp(u * 1.9 - i * 0.42)); if (q <= 0) return; const x = lerp(p0[0], p1[0], q), y = lerp(p0[1], p1[1], q), dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy), nx = -dy / L * bw / 2, ny = dx / L * bw / 2;
        clipDraw(B, () => { ctx.moveTo(p0[0] + nx, p0[1] + ny); ctx.lineTo(x + nx, y + ny); ctx.lineTo(x - nx, y - ny); ctx.lineTo(p0[0] - nx, p0[1] - ny); ctx.closePath(); });
        clipDraw(B, () => ctx.arc(x, y, bw / 2, 0, TAU)); });
      return;
    }
    case 'smoke': blit(A); return t5Puffs(0.25 * e, 'o', '#e8e2f0');
    default: return blit(A, { s: 1 + 0.03 * e });
  }
}
function transIn(type, A, B, u, k) {
  const e = EZ.o3(u), acc = ACCENTS[k % ACCENTS.length], acc2 = ACCENTS[(k + 2) % ACCENTS.length];
  switch (type) {
    case 'ribbon': {   // a wide striped ribbon sweeps from bottom-left to top-right; behind it the new shot
      const d = lerp(-500, W + H + 500, EZ.io(u)), bw = 260;
      blit(A); ctx.save(); ctx.beginPath(); ctx.moveTo(-10, H + 10); ctx.lineTo(-10, H - d); ctx.lineTo(d, H + 10); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.translate(0, H); ctx.rotate(-Math.PI / 4); const off = d / Math.SQRT2; ctx.translate(off, 0);
      t5Stripes(-bw / 2, -H * 1.6, bw, H * 3.2, acc, '#ffffff', 34); ctx.lineWidth = 9; ctx.strokeStyle = CB.line; ctx.strokeRect(-bw / 2, -H * 1.6, bw, H * 3.2); ctx.restore(); return;
    }
    case 'lens': {   // a magnifying lens grows: inside it the new shot (slightly magnified), thick rim + glint
      blit(A, { s: 1.06 + 0.04 * e }); const r = lerp(20, Math.hypot(W, H) * 0.62, EZ.i2(u)), s = lerp(1.35, 1, e);
      ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H / 2, r, 0, TAU); ctx.clip(); ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.lineWidth = 46; ctx.strokeStyle = CB.line; ctx.beginPath(); ctx.arc(W / 2, H / 2, r + 20, 0, TAU); ctx.stroke(); ctx.lineWidth = 30; ctx.strokeStyle = acc; ctx.stroke();
      ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(W / 2, H / 2, r * 0.82, -2.6, -1.9); ctx.stroke(); ctx.restore(); return;
    }
    case 'scroll5': {   // vertical push: the old shot leaves upwards, the new one rises from below, with speed lines
      const y = H * (1 - EZ.io(u)); ctx.drawImage(A, 0, y - H - 90 * (1 - u)); ctx.drawImage(B, 0, y);
      ctx.save(); ctx.fillStyle = CB.line; ctx.fillRect(0, y - 8, W, 16); ctx.globalAlpha = 0.5 * Math.sin(u * Math.PI); ctx.fillStyle = '#ffffff'; const R = RNG('sc' + k);
      for (let i = 0; i < 14; i++) ctx.fillRect(R.r(0, W), R.r(0, H), R.r(6, 14), R.r(160, 420)); ctx.restore(); return;
    }
    case 'brush': {   // three fat paint strokes in a zigzag paint the new shot in (an accent edge on each stroke)
      blit(A); const paths = [[[-120, 380], [W + 120, 260]], [[W + 120, 900], [-120, 1040]], [[-120, 1560], [W + 120, 1680]]], bw = 560;
      ctx.save(); ctx.lineCap = 'butt';
      paths.forEach(([p0, p1], i) => { const q = EZ.o3(clamp(u * 1.9 - i * 0.42)); if (q <= 0) return; const x = lerp(p0[0], p1[0], q), y = lerp(p0[1], p1[1], q);
        ctx.lineWidth = bw + 24; ctx.strokeStyle = acc; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = acc; ctx.beginPath(); ctx.arc(x, y, bw / 2 + 12, 0, TAU); ctx.fill(); });
      ctx.beginPath(); paths.forEach(([p0, p1], i) => { const q = EZ.o3(clamp(u * 1.9 - i * 0.42)); if (q <= 0) return; const x = lerp(p0[0], p1[0], q), y = lerp(p0[1], p1[1], q), dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy), nx = -dy / L * bw / 2, ny = dx / L * bw / 2;
        ctx.moveTo(p0[0] + nx, p0[1] + ny); ctx.lineTo(x + nx, y + ny); ctx.arc(x, y, bw / 2, Math.atan2(ny, nx), Math.atan2(-ny, -nx), dx < 0); ctx.lineTo(p0[0] - nx, p0[1] - ny); ctx.closePath(); });
      ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); return;
    }
    case 'smoke': {   // puffs rise and cover, then thin out over the new shot
      if (u < 0.45) { blit(A); return t5Puffs(0.25 + 0.75 * EZ.o3(u / 0.45), 'o', '#e8e2f0'); }
      blit(B); ctx.save(); ctx.globalAlpha = 1 - EZ.i2((u - 0.45) / 0.55); t5Puffs(1 + 0.4 * (u - 0.45), 'o', '#e8e2f0'); ctx.restore(); return;
    }
    case 'clapper': {   // a film clapper: striped bars snap shut from top and bottom, then fly open on the new shot
      const shut = u < 0.4 ? EZ.i2(u / 0.4) : 1 - EZ.o3((u - 0.4) / 0.6), h = (H / 2 + 20) * shut;
      blit(u < 0.4 ? A : B); ctx.save();
      t5Stripes(0, -10, W, h + 10, '#1c1c22', '#ffffff', 70); t5Stripes(0, H - h, W, h + 10, '#1c1c22', acc, 70);
      ctx.fillStyle = CB.line; ctx.fillRect(0, h - 10, W, 14); ctx.fillRect(0, H - h - 4, W, 14); ctx.restore(); return;
    }
    case 'spiral': {   // a clock wipe that spins: the new shot sweeps round from 12 o'clock, slightly rotating into place
      blit(A); const a = -Math.PI / 2, sweep = TAU * EZ.io(u), R = Math.hypot(W, H);
      ctx.save(); ctx.beginPath(); ctx.moveTo(W / 2, H / 2); ctx.arc(W / 2, H / 2, R, a, a + sweep); ctx.closePath(); ctx.clip();
      ctx.translate(W / 2, H / 2); ctx.rotate(-0.25 * (1 - e)); ctx.scale(1 + 0.15 * (1 - e), 1 + 0.15 * (1 - e)); ctx.translate(-W / 2, -H / 2); ctx.drawImage(B, 0, 0); ctx.restore();
      if (u < 0.98) { ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(a + sweep); ctx.fillStyle = acc; ctx.fillRect(0, -10, R, 20); ctx.strokeStyle = CB.line; ctx.lineWidth = 6; ctx.strokeRect(0, -10, R, 20);
        ctx.beginPath(); ctx.arc(0, 0, 34, 0, TAU); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.stroke(); ctx.restore(); } return;
    }
    case 'bars': {   // 8 horizontal bars of the new shot slide in from alternating sides, staggered
      blit(A); const n = 8, bh = H / n;
      for (let i = 0; i < n; i++) { const q = EZ.o3(clamp(u * 1.7 - i * 0.07)), sd = i % 2 ? 1 : -1, x = sd * W * (1 - q);
        ctx.save(); ctx.beginPath(); ctx.rect(x, i * bh, W, bh + 1); ctx.clip(); ctx.drawImage(B, x, 0); ctx.restore();
        if (q < 1) { ctx.save(); ctx.fillStyle = i % 2 ? acc : acc2; ctx.fillRect(sd < 0 ? x + W - 4 : x - 22, i * bh, 26, bh); ctx.restore(); } }
      return;
    }
    case 'shutter5': {   // a camera aperture: six blades close to the centre, then open on the new shot
      const close = u < 0.45 ? EZ.i2(u / 0.45) : 1 - EZ.o3((u - 0.45) / 0.55), r = lerp(Math.hypot(W, H) * 0.6, 0, close), rot = close * 1.2;
      blit(u < 0.45 ? A : B); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H);
      for (let i = 0; i <= 6; i++) { const a = rot + i * TAU / 6, x = W / 2 + Math.cos(a) * r, y = H / 2 + Math.sin(a) * r; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.fillStyle = '#26262e'; ctx.fill('evenodd'); ctx.strokeStyle = acc; ctx.lineWidth = 8;
      for (let i = 0; i < 6; i++) { const a = rot + i * TAU / 6, x = W / 2 + Math.cos(a) * r, y = H / 2 + Math.sin(a) * r; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 1.2) * 1600, y + Math.sin(a + 1.2) * 1600); ctx.stroke(); }
      ctx.restore(); return;
    }
    case 'tiles5': {   // diamond tiles pop (scale up) from the centre outwards, each carrying its piece of the new shot
      blit(A); const s = 170;
      for (let r = -1; r < H / (s / 2) + 1; r++) for (let c = -1; c < W / s + 1; c++) { const cx = c * s + (r % 2 ? s / 2 : 0), cy = r * s / 2, dist = Math.hypot(cx - W / 2, cy - H / 2) / Math.hypot(W / 2, H / 2);
        const q = EZ.back(clamp(u * 2 - dist * 0.95)); if (q <= 0) continue;
        ctx.save(); ctx.translate(cx, cy); ctx.scale(q, q); ctx.beginPath(); ctx.moveTo(0, -s / 2 - 1); ctx.lineTo(s / 2 + 1, 0); ctx.lineTo(0, s / 2 + 1); ctx.lineTo(-s / 2 - 1, 0); ctx.closePath();
        ctx.save(); ctx.clip(); ctx.scale(1 / q, 1 / q); ctx.drawImage(B, -cx, -cy); ctx.restore(); if (q < 0.98) { ctx.lineWidth = 6; ctx.strokeStyle = acc; ctx.stroke(); } ctx.restore(); }
      return;
    }
    case 'rain5': {   // coloured streaks pour down in columns; behind each column the new shot is already there
      blit(A); const n = 14, cw = W / n, R = RNG('rn' + k);
      for (let i = 0; i < n; i++) { const q = EZ.i2(clamp(u * 1.6 - R.r(0, 0.5))), y = (H + 300) * q;
        ctx.save(); ctx.beginPath(); ctx.rect(i * cw, 0, cw + 1, y - 120); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
        if (q > 0 && q < 1) { ctx.save(); ctx.fillStyle = i % 2 ? acc : acc2; ctx.beginPath(); ctx.rect(i * cw + 6, y - 300, cw - 12, 180); ctx.arc(i * cw + cw / 2, y - 120, cw / 2 - 6, 0, Math.PI); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore(); } }
      return;
    }
    case 'peel': {   // the old shot peels off like a sticker from the bottom-right corner, its back shows as a curled flap
      blit(B); const d = lerp(0, W + H + 200, EZ.i2(u)), L = W + H - d;   // the fold line: x + y = L
      ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.min(W, L), 0); ctx.lineTo(Math.min(W, L), Math.max(0, L - W)); ctx.lineTo(Math.max(0, L - H), Math.min(H, L)); ctx.lineTo(0, Math.min(H, L)); ctx.closePath(); ctx.clip(); ctx.drawImage(A, 0, 0); ctx.restore();
      if (u > 0 && u < 1) {   // the peeled part (x + y > L) reflected over the fold line: (x, y) → (L − y, L − x)
        const poly = [], C = [[0, 0], [W, 0], [W, H], [0, H]];
        for (let n = 0; n < 4; n++) { const a = C[n], b2 = C[(n + 1) % 4], fa = a[0] + a[1] - L, fb = b2[0] + b2[1] - L;
          if (fa > 0) poly.push(a); if ((fa > 0) !== (fb > 0)) { const t = fa / (fa - fb); poly.push([a[0] + (b2[0] - a[0]) * t, a[1] + (b2[1] - a[1]) * t]); } }
        if (poly.length > 2) { ctx.save(); ctx.beginPath(); poly.forEach(([x, y], n) => { const X = L - y, Y = L - x; n ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath();
          ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; const gr = ctx.createLinearGradient(L / 2, L / 2, L / 2 - 400, L / 2 - 400); gr.addColorStop(0, '#c9c2b4'); gr.addColorStop(1, '#fbf8f2'); ctx.fillStyle = gr; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore(); } }
      return;
    }
    default: blit(A); ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore();
  }
}
