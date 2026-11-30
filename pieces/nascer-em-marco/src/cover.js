// ---------------------------------------------------------------- the cover (not part of the timeline)
// A lilac sunburst, the title, two jacarandas raining petals, the hero in her flower costume, the 21 MARÇO calendar.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  setDark('#c4a5f5', '#7a4fc4');
  ctx.save(); ctx.globalAlpha = 0.2; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(540, 1100); ctx.arc(540, 1100, 1700, a, a + TAU / 32); ctx.fill(); } ctx.restore();
  for (const [x, s, k] of [[30, 1.05, 'c1'], [1050, 1.0, 'c2']]) cbJacaranda(x, 1560, s, { key: k });
  cbPetals(1.3, 60, 'cv');
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10;
  cbText('NASCER EM', 540, 450, 120, { color: '#fff', stroke: 24 }); cbText('MARÇO', 540, 615, 170, { color: CB.yellow, stroke: 28 }); cbText('NÃO É TÃO RUIM?', 540, 745, 92, { color: '#fff', stroke: 20 }); ctx.restore();
  cbCalendar(840, 1000, 0.55, 21, { month: 'MARÇO', head: JAC3, circle: 1, rot: 0.1 });
  cbFlowerBed(1530, 1, 'cvb', 9, 0.8);
  const b = personAt(500, 1520, 1.05, LU(6, { top: { type: 'dress', color: '#58b96c' }, eyes: 'happy', mouth: 'grin', arms: ['high', 'wave'], focus: null }));
  cbFlowerCostume(b.head, b.r, 0.4);
  cbBee(250, 980, 0.9, 0.3, 1);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
