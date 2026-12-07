// =====================================================================
//  TRANSITIONS of «Sobrenomes 3» — a NEW set (none of the earlier pieces' whips, irises, stars, blinds…):
//  curtain (theatre curtains close and open), doors (the old shot splits into two doors), shatter (the old shot breaks
//  into tiles that fall), pixel (pixelate out / in), dots (a halftone of growing circles), diamond (a grid of
//  diamonds), ink (blobs of ink spread), diag (diagonal stripes slide in), pushL / pushUp (the new shot pushes the old
//  one away), cube (a rotating cube face), paper (a torn-paper edge sweeps across), card (the new shot flies in as a
//  tilted card with a shadow).  Later declarations replace render.js's transOut / transIn.
// =====================================================================
const TRANS3 = ['curtain', 'doors', 'shatter', 'pixel', 'dots', 'diamond', 'ink', 'diag', 'pushL', 'cube', 'paper', 'card', 'pushUp'];
let pixCv = null;
function pixelate(src, n) { if (!pixCv) { pixCv = document.createElement('canvas'); } const w = Math.max(4, Math.round(W / n)), h = Math.max(6, Math.round(H / n)); pixCv.width = w; pixCv.height = h; const c = pixCv.getContext('2d'); c.imageSmoothingEnabled = true; c.drawImage(src, 0, 0, w, h); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(pixCv, 0, 0, w, h, 0, 0, W, H); ctx.restore(); }
function curtainPair(k, c = '#b01e2e') {   // k = 0 open … 1 closed
  for (const sd of [-1, 1]) { const w = W / 2 * k + 40; ctx.save(); const x0 = sd < 0 ? 0 : W - w;
    const g = ctx.createLinearGradient(x0, 0, x0 + w, 0); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, i % 2 ? c : '#7a1220'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x0, -10); ctx.lineTo(x0 + w, -10); for (let y = 0; y <= H + 20; y += 80) ctx.lineTo((sd < 0 ? x0 + w : x0) + Math.sin(y * 0.02) * 14 * sd, y); ctx.lineTo(sd < 0 ? x0 : x0 + w, H + 20); ctx.closePath(); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.fillStyle = '#e8b84a'; ctx.fillRect(0, 0, W, 70 * Math.min(1, k * 3)); ctx.restore();
}
function blobPath(x, y, r, seed) { const R = RNG('blob' + seed); ctx.moveTo(x + r, y); for (let i = 1; i <= 14; i++) { const a = i / 14 * TAU, rr = r * (0.82 + R.r(0, 0.36)); ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); }
function tornEdge(x, seed) { const R = RNG('torn' + seed); ctx.moveTo(-50, -50); ctx.lineTo(x, -50); for (let y = 0; y <= H + 60; y += 60) ctx.lineTo(x + R.r(-40, 40) + y * 0.12, y); ctx.lineTo(-50, H + 60); ctx.closePath(); }

function transOut(type, A, u) {
  const e = EZ.i2(u);
  switch (type) {
    case 'curtain': blit(A); return curtainPair(e * 0.95);
    case 'pixel': return pixelate(A, 1 + e * 40);
    case 'pushL': return blit(A, { dx: -W * 0.08 * e });
    case 'pushUp': return blit(A, { dy: -H * 0.05 * e });
    case 'cube': return blit(A, { s: 1 - 0.04 * e });
    case 'card': return blit(A, { s: 1 - 0.06 * e, rot: -0.02 * e });
    default: return blit(A, { s: 1 + 0.03 * e });
  }
}
function transIn(type, A, B, u, k) {
  const e = EZ.o3(u), acc = ACCENTS[k % ACCENTS.length];
  switch (type) {
    case 'curtain': blit(B); return curtainPair((1 - e) * 0.95);
    case 'doors': {   // the old shot splits into two doors that swing open
      blit(B); for (const sd of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.rect(sd < 0 ? 0 : W / 2, 0, W / 2, H); ctx.clip(); ctx.translate(sd < 0 ? 0 : W, H / 2); ctx.scale(1 - e * 0.98, 1 + 0.05 * e); ctx.translate(sd < 0 ? 0 : -W, -H / 2); ctx.globalAlpha = 1 - e * 0.3; ctx.drawImage(A, 0, 0); ctx.restore(); }
      ctx.save(); ctx.fillStyle = `rgba(0,0,0,${0.25 * (1 - e)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); return;
    }
    case 'shatter': {   // tiles of the old shot fall and spin away
      blit(B); const cols = 5, rows = 8, tw = W / cols, th = H / rows, R = RNG('sh' + k);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const d = R.r(0, 0.35), q = clamp((u - d) / (1 - d)); if (q >= 1) continue; const ee = EZ.i2(q);
        ctx.save(); ctx.translate(c * tw + tw / 2 + R.n(1) * 80 * ee, r * th + th / 2 + ee * H * 0.9); ctx.rotate(R.n(1) * 1.4 * ee); ctx.scale(1 - 0.3 * ee, 1 - 0.3 * ee); ctx.drawImage(A, c * tw, r * th, tw, th, -tw / 2, -th / 2, tw, th); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.strokeRect(-tw / 2, -th / 2, tw, th); ctx.restore(); }
      return;
    }
    case 'pixel': return pixelate(B, 1 + (1 - e) * 40);
    case 'dots': {   // halftone circles grow and reveal the new shot
      blit(A); ctx.save(); ctx.beginPath(); const n = 7, s = W / n; for (let r = -1; r < H / s + 1; r++) for (let c = -1; c <= n; c++) { const d = (c + r * 0.4) / (n + H / s * 0.4), rr = s * 0.75 * clamp(u * 2.2 - d * 1.2); if (rr <= 0) continue; ctx.moveTo(c * s + s / 2 + rr, r * s + s / 2); ctx.arc(c * s + s / 2, r * s + s / 2, rr, 0, TAU); } ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); return;
    }
    case 'diamond': {
      blit(A); ctx.save(); ctx.beginPath(); const s = 180; for (let r = -1; r < H / s + 1; r++) for (let c = -1; c < W / s + 1; c++) { const d = Math.hypot(c * s - W / 2, r * s - H / 2) / 1100, rr = s * clamp(u * 2 - d); if (rr <= 0) continue; const x = c * s + s / 2, y = r * s + s / 2; ctx.moveTo(x, y - rr); ctx.lineTo(x + rr, y); ctx.lineTo(x, y + rr); ctx.lineTo(x - rr, y); ctx.closePath(); } ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); return;
    }
    case 'ink': {   // ink blobs spread from three points
      blit(A); const pts = [[W * 0.25, H * 0.3], [W * 0.75, H * 0.55], [W * 0.4, H * 0.82]], r = 1500 * EZ.i2(u) + 1;
      ctx.save(); ctx.beginPath(); pts.forEach(([x, y], i) => blobPath(x, y, r * (0.7 + i * 0.15), k + i)); ctx.fillStyle = acc; ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); pts.forEach(([x, y], i) => blobPath(x, y, Math.max(1, r * (0.7 + i * 0.15) - 60), k + i)); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); return;
    }
    case 'diag': {   // diagonal stripes slide in from alternate sides
      blit(A); const n = 9, hh = (H + W) / n; for (let i = 0; i < n; i++) { const q = EZ.o3(clamp(u * 1.8 - i * 0.07)); if (q <= 0) continue; const dir = i % 2 ? 1 : -1;
        const y = -((H + W) / 2) + i * hh; ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.5); ctx.beginPath(); ctx.rect(-1400 + dir * (1 - q) * 2800, y, 2800, hh + 2); ctx.rotate(0.5); ctx.translate(-W / 2, -H / 2); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); }
      return;
    }
    case 'pushL': blit(A, { dx: -W * (0.08 + 0.92 * e) }); blit(B, { dx: W * (1 - e) }); ctx.save(); ctx.fillStyle = acc; ctx.fillRect(W * (1 - e) - 24, 0, 24, H); ctx.restore(); return;
    case 'pushUp': blit(A, { dy: -H * (0.05 + 0.95 * e) }); blit(B, { dy: H * (1 - e) }); ctx.save(); ctx.fillStyle = acc; ctx.fillRect(0, H * (1 - e) - 24, W, 24); ctx.restore(); return;
    case 'cube': {   // the old face turns away to the left, the new one comes from the right
      fillAll('#1b1714'); const a = e * Math.PI / 2, wa = Math.cos(a) * W, wb = Math.sin(a) * W;
      ctx.save(); ctx.globalAlpha = 1 - e * 0.5; ctx.drawImage(A, 0, 0, W, H, 0, H * 0.04 * e, wa, H * (1 - 0.08 * e)); ctx.restore();
      ctx.save(); ctx.drawImage(B, 0, 0, W, H, wa, H * 0.04 * (1 - e), wb, H * (1 - 0.08 * (1 - e))); ctx.restore(); return;
    }
    case 'paper': {   // a torn paper edge sweeps across: the new shot under, a strip of paper colour on the edge
      blit(A); const x = lerp(-200, W + 300, EZ.io(u));
      ctx.save(); ctx.beginPath(); tornEdge(x + 30, k); ctx.fillStyle = '#fbf3df'; ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); tornEdge(x, k); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); return;
    }
    case 'card': {   // the new shot flies in as a tilted card with a drop shadow
      blit(A, { s: 0.94, blur: 6 }); ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      const s = 0.55 + 0.45 * EZ.back(u), rot = 0.35 * (1 - e), dy = H * 0.6 * (1 - e);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 40 * (1 - e); ctx.shadowOffsetY = 30 * (1 - e); ctx.translate(W / 2, H / 2 + dy); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(-W / 2, -H / 2); ctx.drawImage(B, 0, 0); ctx.restore(); return;
    }
    default: return blit(B);
  }
}
