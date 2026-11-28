// ---------------------------------------------------------------- the cover (not part of the timeline)
// A sunburst, the title in two sizes, the hero in close-up between an iPad and a muted mic, a bubble.
// Everything sits between y = 330 and y = 1480 so the top and bottom stay free for the app's interface.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  fillAll('#7b5cff'); ctx.save(); ctx.translate(540, 1050); ctx.fillStyle = '#9b82ff';
  for (let i = 0; i < 20; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2600, i / 20 * TAU, (i + 0.5) / 20 * TAU); ctx.fill(); } ctx.restore();
  cbGlow(540, 1150, 520, '#fff3d0', 0.6);
  cbText('POR QUE É CHATO', 540, 420, 92, { color: '#fff', stroke: 20 });
  cbText('NASCER EM', 540, 520, 92, { color: '#fff', stroke: 20 });
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText('2010?', 540, 700, 200, { color: CB.yellow, stroke: 28 }); ctx.restore();
  cbIpad(200, 1080, 0.85, { rot: -0.25, face: 'wink', glow: 0.8 });
  ctx.save(); ctx.translate(880, 1000); ctx.rotate(0.2); cbMute(0, 0, 1.6); ctx.restore();
  const b = personAt(540, 1640, 1.3, BIA(13, { eyes: 'wide', mouth: 'o', brows: 0.8, arms: ['cheek', 'cheek'] }));
  cbMask([b.head[0], b.head[1] + 10], b.r);
  cbBubble('VOCÊ TÁ NO MUDO!', 760, 860, 640, 1000, { size: 44, t: -1 });
  for (const [x, y, s] of [[150, 860, 26], [930, 1300, 22], [180, 1360, 18], [880, 760, 18]]) cbSparkle(x, y, s);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
