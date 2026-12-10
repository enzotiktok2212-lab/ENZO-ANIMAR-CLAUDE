// =====================================================================
//  TRANSITIONS of «Nomes 1» — FEWER and SOFTER: a cut comes only when the place changes (every ~2.7 s), and the
//  camera keeps moving through it, so each transition continues the travel instead of a flashy effect:
//  glide (the camera keeps travelling sideways: the old place slides out, the new one slides in, motion blur),
//  rise (the same, vertically), zoomThru (we fly into the old shot and come out in the new one),
//  dissolve (a short cross-fade with a slow drift), glow (a warm light leak washes over the cut),
//  tiltSwap (a gentle roll + slide, like turning the head), iris (a soft circle opens on the subject).
//  Later declarations replace render.js's transOut / transIn.
// =====================================================================
function transOut(type, A, u) {
  const e = EZ.i2(u);
  switch (type) {
    case 'glide': return blit(A, { dx: -W * 0.22 * e, blur: 10 * e });
    case 'glideR': return blit(A, { dx: W * 0.22 * e, blur: 10 * e });
    case 'rise': return blit(A, { dy: -H * 0.12 * e, blur: 8 * e });
    case 'zoomThru': return blit(A, { s: 1 + 0.35 * e, blur: 8 * e });
    case 'tiltSwap': return blit(A, { rot: 0.04 * e, dx: -60 * e });
    case 'glow': { blit(A); ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(W * 0.8, H * 0.2, 50, W * 0.8, H * 0.2, 1500); g.addColorStop(0, `rgba(255,220,150,${0.8 * e})`); g.addColorStop(1, 'rgba(255,160,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); return; }
    default: return blit(A, { s: 1 + 0.02 * e });
  }
}
function transIn(type, A, B, u, k) {
  const e = EZ.o3(u);
  switch (type) {
    case 'glide': blit(A, { dx: -W * (0.22 + 0.78 * e), blur: 10 }); return blit(B, { dx: W * (1 - e), blur: 12 * (1 - e) });
    case 'glideR': blit(A, { dx: W * (0.22 + 0.78 * e), blur: 10 }); return blit(B, { dx: -W * (1 - e), blur: 12 * (1 - e) });
    case 'rise': blit(A, { dy: -H * (0.12 + 0.88 * e), blur: 8 }); return blit(B, { dy: H * (1 - e), blur: 10 * (1 - e) });
    case 'zoomThru': blit(A, { s: 1.35 + 0.6 * e, a: 1 - e, blur: 10 }); return blit(B, { s: 0.86 + 0.14 * e, a: e, blur: 8 * (1 - e) });
    case 'dissolve': blit(A, { s: 1 + 0.03 * e }); return blit(B, { a: EZ.io(u), s: 1.03 - 0.03 * e });
    case 'glow': { blit(A); blit(B, { a: EZ.io(u) }); ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(W * 0.8, H * 0.2, 50, W * 0.8, H * 0.2, 1500); g.addColorStop(0, `rgba(255,220,150,${0.8 * (1 - e)})`); g.addColorStop(1, 'rgba(255,160,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); return; }
    case 'tiltSwap': blit(A, { rot: 0.04, dx: -60, a: 1 - e }); return blit(B, { rot: -0.04 * (1 - e), dx: 80 * (1 - e), a: Math.min(1, e * 1.6) });
    case 'iris': { blit(A); const R = 60 + 1300 * EZ.i2(u); clipDraw(B, () => ctx.arc(W / 2, H * 0.47, R, 0, TAU)); ctx.save(); ctx.globalAlpha = 0.5 * (1 - u); ctx.lineWidth = 30; ctx.strokeStyle = '#fff3d6'; ctx.beginPath(); ctx.arc(W / 2, H * 0.47, R, 0, TAU); ctx.stroke(); ctx.restore(); return; }
    default: return blit(B);
  }
}
