// ---------------------------------------------------------------- the cover (not part of the timeline)
// A pink sunburst, the series title, the hero in close-up with the brava face, the gag bubble and the twist sticker.
// Everything sits between y = 330 and y = 1480 so the top and bottom stay free for the app's interface.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  fillAll('#ff7a59'); ctx.save(); ctx.translate(540, 1080); ctx.fillStyle = '#ff9a7e';
  for (let i = 0; i < 20; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2600, i / 20 * TAU, (i + 0.5) / 20 * TAU); ctx.fill(); } ctx.restore();
  cbGlow(540, 1150, 520, '#fff3d0', 0.6);
  cbText('POR QUE É CHATO', 540, 420, 92, { color: '#fff', stroke: 20 });
  cbText('TER CARA', 540, 560, 130, { color: '#fff', stroke: 24 });
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowOffsetY = 10; cbText('DE BRAVA?', 540, 720, 150, { color: CB.yellow, stroke: 28 }); ctx.restore();
  const b = personAt(540, 1700, 1.35, BIA(26, { eyes: 'open', mouth: 'smile', arms: ['down', 'down'] }));
  cbBubble('TÁ BRAVA COMIGO?', 300, 900, 420, 1040, { size: 46, t: -1 });
  ctx.save(); ctx.translate(820, 1240); ctx.rotate(0.08); cbShape(cbP.rr(-190, -80, 380, 160, 26), CB.yellow, { flat: true, shade: 0, lw: 7 }); cbText('É A CARA', 0, -12, 46, { color: CB.line }); cbText('FELIZ DELA', 0, 48, 54, { color: CB.red }); ctx.restore();
  for (const [x, y, s] of [[150, 1180, 26], [930, 900, 22], [180, 1400, 18], [880, 1430, 18]]) cbSparkle(x, y, s);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
