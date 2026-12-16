// ===================== cover (thumbnail): Doom on his throne, title in the safe band =====================
function drawCover() {
  initShots(); T = 3.3; ST = 1.5; SHOT = SHOTS[0];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save();
  ctx.translate(540, 1050); ctx.scale(1.0, 1.0); ctx.translate(-540, -1060);
  SETS.throne({ throne: true });
  const ch = C('doom', 540, 1560, 1150, 1, K([0, 'proud']), { o: { eyes: 1 } });
  const J = drawChar(ch); aura(J, '#7affb0', 0.8); handGlow(J, '#7affb0', 0.9);
  ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  FG.throne();
  postFX({ spot: [540, 900, 700], spotK: 90, vig: 0.6, grain: 0.04 });
  // bottom gradient for the title
  ctx.fillStyle = lg(0, 1080, 0, 1560, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.85)']]); ctx.fillRect(0, 1080, W, 480); ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillRect(0, 1559, W, 400);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.font = '900 64px SubX'; ctx.lineWidth = 12; ctx.strokeStyle = '#000'; ctx.strokeText('A SUA VIDA SE VOCÊ FOSSE', 540, 1265); ctx.fillStyle = '#ffffff'; ctx.fillText('A SUA VIDA SE VOCÊ FOSSE', 540, 1265);
  ctx.font = '900 132px Sub'; ctx.lineWidth = 18; ctx.strokeText('DOUTOR', 540, 1365); ctx.strokeText('DESTINO', 540, 1478);
  ctx.fillStyle = lg(0, 1310, 0, 1530, [[0, '#b8ffc8'], [0.5, '#4fe07a'], [1, '#1f9a44']]); ctx.fillText('DOUTOR', 540, 1365); ctx.fillText('DESTINO', 540, 1478);
}
