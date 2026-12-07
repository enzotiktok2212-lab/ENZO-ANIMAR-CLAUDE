// =====================================================================
//  TRANSITIONS of «Sobrenomes 4» — a NEW set (none of the earlier pieces' curtains, doors, shatter, pixel, whips, irises…):
//  roll90 (the frame rolls a quarter turn and the new one rolls in), stamp (the new shot is slammed down like a rubber
//  stamp with a little shake), split3 (three vertical panels drop in one after the other), polaroid (the new shot arrives
//  as an instant photo with a white frame that grows to full screen), drip (paint drips down and the new shot is under it),
//  checker (a chequerboard flips square by square), swing (the new shot swings in from a top hinge like a sign),
//  fold (the old shot folds in half like paper), cloud (puffy cartoon clouds cover and part), tvOff (old TV switch-off line
//  then the new shot switches on). Later declarations replace render.js's transOut / transIn.
// =====================================================================
const TRANS4 = ['roll90', 'stamp', 'split3', 'polaroid', 'drip', 'checker', 'swing', 'fold', 'cloud', 'tvOff'];
function cloudPuffs(k, seed) {   // k 0..1: puffy clouds from the edges to the middle
  const R = RNG('cl' + seed); ctx.save(); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = CB.line; ctx.lineWidth = 8;
  for (let i = 0; i < 16; i++) { const sd = i % 2 ? 1 : -1, y = (i / 16) * (H + 300) - 150 + R.r(-40, 40), r = R.r(180, 300);
    const x = sd < 0 ? lerp(-r - 40, W * 0.5 + R.r(-60, 60), k) : lerp(W + r + 40, W * 0.5 + R.r(-60, 60), k);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); }
  const R3 = RNG('cl' + seed);
  for (let i = 0; i < 16; i++) { const sd = i % 2 ? 1 : -1, y = (i / 16) * (H + 300) - 150 + R3.r(-40, 40), r = R3.r(180, 300);
    const x = sd < 0 ? lerp(-r - 40, W * 0.5 + R3.r(-60, 60), k) : lerp(W + r + 40, W * 0.5 + R3.r(-60, 60), k);
    ctx.beginPath(); ctx.arc(x, y, r - 4, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function transOut(type, A, u) {
  const e = EZ.i2(u);
  switch (type) {
    case 'roll90': return blit(A, { rot: -0.25 * e, s: 1 + 0.1 * e });
    case 'stamp': return blit(A, { s: 1 - 0.04 * e });
    case 'fold': return blit(A, { sy: 1 - 0.08 * e, s: 1 });
    case 'tvOff': { blit(A, { sy: 1 - 0.85 * e, s: 1 + 0.05 * e }); ctx.save(); ctx.fillStyle = `rgba(255,255,255,${0.6 * e})`; ctx.fillRect(0, 0, W, H); ctx.restore(); return; }
    case 'cloud': blit(A); return cloudPuffs(e * 0.6, 'o');
    case 'swing': return blit(A, { dy: 30 * e });
    default: return blit(A, { s: 1 + 0.03 * e });
  }
}
function transIn(type, A, B, u, k) {
  const e = EZ.o3(u), acc = ACCENTS[k % ACCENTS.length];
  switch (type) {
    case 'roll90': {   // the old frame keeps rolling out to the left, the new one rolls in from the right around the bottom corner
      ctx.save(); ctx.fillStyle = acc; ctx.fillRect(0, 0, W, H); ctx.restore();
      ctx.save(); ctx.translate(0, H); ctx.rotate(-Math.PI / 2 * EZ.i2(u)); ctx.translate(0, -H); blit(A, { rot: -0.25 }); ctx.restore();
      ctx.save(); ctx.translate(W, H); ctx.rotate(Math.PI / 2 * (1 - e)); ctx.translate(-W, -H); ctx.drawImage(B, 0, 0); ctx.restore(); return;
    }
    case 'stamp': {   // slammed down from big to normal with a shake and a coloured flash rim
      blit(A); const s = 1 + 0.5 * (1 - e), sh = u > 0.5 ? Math.sin(u * 60) * 14 * (1 - u) : 0;
      ctx.save(); ctx.globalAlpha = Math.min(1, u * 3); ctx.translate(W / 2 + sh, H / 2); ctx.scale(s, s); ctx.rotate(-0.06 * (1 - e)); ctx.translate(-W / 2, -H / 2); ctx.drawImage(B, 0, 0); ctx.lineWidth = 30; ctx.strokeStyle = acc; ctx.globalAlpha *= 1 - e; ctx.strokeRect(0, 0, W, H); ctx.restore(); return;
    }
    case 'split3': {   // three vertical panels of the new shot fall in one after another, with a bounce
      blit(A); const w = W / 3;
      for (let i = 0; i < 3; i++) { const q = clamp(u * 1.6 - i * 0.25), y = -H * (1 - EZ.back(q)); if (q <= 0) continue;
        ctx.save(); ctx.beginPath(); ctx.rect(i * w, y, w + 1, H); ctx.clip(); ctx.drawImage(B, 0, y); ctx.restore(); ctx.save(); ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.strokeRect(i * w, y, w, H); ctx.restore(); }
      return;
    }
    case 'polaroid': {   // an instant photo of the new shot flies in tilted and grows until its white frame leaves the screen
      blit(A, { s: 1 - 0.05 * e }); ctx.save(); ctx.fillStyle = `rgba(0,0,0,${0.35 * Math.min(1, u * 2)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
      const s = lerp(0.5, 1.12, EZ.io(u)), rot = lerp(0.18, 0, e), m = 40, mb = 160;
      ctx.save(); ctx.translate(W / 2, H / 2 + (1 - e) * 300); ctx.rotate(rot); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 40; ctx.fillStyle = '#ffffff'; ctx.fillRect(-W / 2 - m, -H / 2 - m, W + 2 * m, H + m + mb); ctx.shadowBlur = 0; ctx.drawImage(B, -W / 2, -H / 2); ctx.restore(); return;
    }
    case 'drip': {   // paint drips from the top and the new shot shows beneath the paint
      blit(A); const R = RNG('drip' + k), n = 12, cw = W / n;
      ctx.save(); ctx.beginPath(); ctx.moveTo(-10, -10); for (let i = 0; i <= n; i++) { const len = (H + 400) * EZ.i2(clamp(u * 1.4 - R.r(0, 0.35))) ; ctx.lineTo(i * cw - cw / 2, len - 60); ctx.quadraticCurveTo(i * cw, len + 80, i * cw + cw / 2, len - 60); } ctx.lineTo(W + 10, -10); ctx.closePath();
      ctx.fillStyle = acc; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.clip(); ctx.globalAlpha = clamp(u * 2 - 0.4); ctx.drawImage(B, 0, 0); ctx.restore(); return;
    }
    case 'checker': {   // a chequerboard: each square flips (squash) from the old shot to the new, in a diagonal wave
      const s = 180, cols = Math.ceil(W / s), rows = Math.ceil(H / s);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const q = clamp(u * 2.2 - (c + r) / (cols + rows) * 1.2 - ((c + r) % 2) * 0.1), sx = Math.abs(Math.cos(q * Math.PI)), src = q < 0.5 ? A : B;
        ctx.save(); ctx.translate(c * s + s / 2, r * s + s / 2); ctx.scale(Math.max(0.02, sx), 1); ctx.drawImage(src, c * s, r * s, s, s, -s / 2, -s / 2, s, s); ctx.restore(); }
      return;
    }
    case 'swing': {   // the new shot drops on a top hinge and swings like a hanging sign, settling
      blit(A); const ang = Math.sin(u * 9) * 0.35 * Math.exp(-u * 3.5) + (1 - EZ.o3(Math.min(1, u * 2.2))) * -0.9;
      ctx.save(); ctx.translate(W / 2, -40); ctx.rotate(ang); ctx.translate(-W / 2, 40 - (1 - EZ.o3(Math.min(1, u * 3))) * H * 0.4); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 40; ctx.drawImage(B, 0, 0); ctx.restore(); return;
    }
    case 'fold': {   // the old shot folds along the middle (top half flips down), the new shot is behind
      blit(B); const q = EZ.i2(u);
      ctx.save(); ctx.beginPath(); ctx.rect(0, H / 2, W, H / 2); ctx.clip(); ctx.translate(0, H / 2); ctx.scale(1, 1 - q); ctx.translate(0, -H / 2); ctx.drawImage(A, 0, 0); ctx.restore();
      const top = Math.cos(q * Math.PI); ctx.save(); ctx.translate(0, H / 2); ctx.scale(1, top); ctx.translate(0, -H / 2);
      if (top > 0) { ctx.beginPath(); ctx.rect(0, 0, W, H / 2); ctx.clip(); ctx.drawImage(A, 0, 0); } else { ctx.fillStyle = '#f6ecd0'; ctx.fillRect(0, 0, W, H / 2); }
      ctx.restore(); ctx.save(); ctx.fillStyle = `rgba(0,0,0,${0.3 * Math.sin(q * Math.PI)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); return;
    }
    case 'cloud': {   // the clouds close in and then part again over the new shot
      if (u < 0.45) { blit(A); return cloudPuffs(0.6 + 0.4 * (u / 0.45), 'o'); }
      blit(B); return cloudPuffs(1 - EZ.o3((u - 0.45) / 0.55), 'i' + k);
    }
    case 'tvOff': {   // the old TV squeezed to a line → dot; the new shot switches on (a line that opens)
      ctx.save(); ctx.fillStyle = '#0a0a0e'; ctx.fillRect(0, 0, W, H); ctx.restore();
      if (u < 0.35) { const q = u / 0.35; ctx.save(); ctx.fillStyle = '#ffffff'; const w = W * (1 - q * 0.95); ctx.fillRect((W - w) / 2, H / 2 - 6, w, 12); ctx.restore(); return; }
      const q = EZ.o3((u - 0.35) / 0.65); blit(B, { sy: Math.max(0.01, q), s: 1 }); ctx.save(); ctx.globalAlpha = 0.5 * (1 - q); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H); ctx.restore(); return;
    }
    default: blit(A); ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore();
  }
}
