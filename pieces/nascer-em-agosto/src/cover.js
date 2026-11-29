// ---------------------------------------------------------------- the cover (not part of the timeline)
// A stormy-orange set, the series title, the August page with the DESGOSTO stamp, grandma sighing and the hero
// (with her party hat flying off in the wind). Everything sits between y = 330 and y = 1480 (the app's UI is outside).
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  setDark('#ff9f43', '#e8742b');
  ctx.save(); ctx.globalAlpha = 0.22; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.fillStyle = i % 2 ? '#ffd23f' : '#fff4c2'; ctx.beginPath(); ctx.moveTo(540, 1100); ctx.arc(540, 1100, 1700, a, a + TAU / 32); ctx.fill(); } ctx.restore();
  cbWindLines(0.4, 0.8, 'cv'); cbLeaves(0.3, 12, 0.8, 'cv');
  cbText('POR QUE É CHATO', 540, 420, 92, { color: '#fff', stroke: 20 });
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText('NASCER EM', 540, 560, 130, { color: '#fff', stroke: 24 }); cbText('AGOSTO?', 540, 720, 160, { color: CB.yellow, stroke: 28 }); ctx.restore();
  cbAgosto(800, 1130, 0.62, { stamp: 1, rot: 0.1 });
  const b = personAt(380, 1640, 1.15, BIA(10, { eyes: 'wide', mouth: 'o', arms: ['high', 'cheek'], lean: 0.08 }));
  cbPartyHat(b.head[0] + 230, b.top - 150, 0.9, 0.8, '#ff5f8f');
  cbRainCloud(b.head[0], b.top - 90, 0.55, 1, 0.3);
  for (const [x, y, s] of [[150, 900, 24], [960, 840, 22], [960, 1450, 18]]) cbSparkle(x, y, s);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
