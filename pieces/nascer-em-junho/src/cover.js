// ---------------------------------------------------------------- the cover (not part of the timeline)
// A painted golden-hour street under jacarandas (depth: far trees pale, near trees framing), sun rays, petals in the
// light; a clean white title card; the hero with a flower crown catching a petal. Calm sky on top, calm ground below.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  const HOR = 1180;
  // sky: a soft golden-hour gradient (no pattern)
  const g = ctx.createLinearGradient(0, 0, 0, HOR); g.addColorStop(0, '#f6d9c7'); g.addColorStop(0.55, '#ffe6c4'); g.addColorStop(1, '#fff1d8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(820, 760, 720, '#fff4c0', 0.7); ctx.restore();
  // far trees: pale lilac, small, slightly hazy
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 7; i++) cbJacaranda(-20 + i * 185, HOR + 10, 0.5, { key: 'far' + i, c: '#cdb6ee' }); ctx.restore();
  
  ctx.save(); ctx.fillStyle = 'rgba(255,236,210,0.35)'; ctx.fillRect(0, 700, W, HOR - 700); ctx.restore();
  // the ground: a path covered in petals, receding to the horizon
  const gg = ctx.createLinearGradient(0, HOR, 0, H); gg.addColorStop(0, '#d9c6f0'); gg.addColorStop(1, '#b89be6'); ctx.fillStyle = gg; ctx.fillRect(0, HOR, W, H - HOR);
  cbShape(cbP.poly([[500, HOR], [580, HOR], [900, H], [180, H]]), '#efe4d2', { flat: true, shade: 0, line: false });
  cbPurpleCarpet(HOR + 10, H, 0.55, 'cvc');
  // near trees framing both sides
  // an avenue of jacarandas in perspective: far ones small and paler, near ones big at the edges
  [[0.42, 1215, 400, 0.75], [0.6, 1270, 300, 0.85], [0.85, 1360, 170, 0.95], [1.2, 1500, 10, 1]].forEach(([sc, y, dx, a], k) => {
    ctx.save(); ctx.globalAlpha = a; cbJacaranda(dx, y, sc, { key: 'L' + k }); cbJacaranda(W - dx, y + 8, sc, { key: 'R' + k }); ctx.restore(); });
  // light rays through the crowns
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.5; cbRays(560, 300, 700, 1500, -0.35, 0.22); ctx.restore();
  // the hero, centred, with a flower crown, one hand catching a petal
  const b = personAt(540, 1580, 0.72, LU(15, { top: { type: 'dress', color: LU_C }, eyes: 'happy', mouth: 'grin', arms: ['reach', 'hip'], look: 0.3, focus: null }));
  cbCrown(b.head, b.r);
  ctx.save(); ctx.translate(b.head[0] - b.r * 1.9, b.head[1] - b.r * 1.4); ctx.rotate(0.6); cbShape(cbP.ell(0, 0, 18, 11), JAC, { flat: true, shade: 0, lw: 3 }); ctx.restore();
  sparkRing(b.head[0], b.head[1], b.r * 1.9, 6, 14);
  cbPetals(1.3, 46, 'cvp', { y1: 1700 });
  // the title card (white, shadowed), the month in purple, a yellow ribbon
  ctx.save(); ctx.translate(540, 520); ctx.rotate(-0.025);
  ctx.shadowColor = 'rgba(70,40,110,0.28)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-420, -190, 840, 380, 46); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 7; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('NASCER EM', 0, -90, 82, { color: CB.line });
  cbText('MARÇO', 0, 70, 190, { color: JAC3 });
  ctx.restore();
  ctx.save(); ctx.translate(540, 735); ctx.rotate(0.02);
  ctx.shadowColor = 'rgba(0,0,0,0.2)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = CB.yellow; ctx.beginPath(); ctx.roundRect(-330, -52, 660, 104, 52); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('NÃO É TÃO RUIM?', 0, 22, 64, { color: CB.line });
  ctx.restore();
  // a soft vignette
  const v = ctx.createRadialGradient(540, 1000, 500, 540, 1000, 1250); v.addColorStop(0, 'rgba(60,30,90,0)'); v.addColorStop(1, 'rgba(60,30,90,0.28)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
