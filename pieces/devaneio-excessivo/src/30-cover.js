// Cover: Bia in bed, eyes closed, smiling; the imagined dance glowing above; title in the lower-middle band (safe area y 280–1480)
function drawCover() {
  if (!SHOTS.length) buildShots();
  ctx.setTransform(1, 0, 0, 1, 0, 0); rect(0, 0, W, H, '#0b0716');
  ctx.translate(W / 2, H / 2); ctx.scale(1.45, 1.45); ctx.translate(-600, -1167);
  setBedroom(2, { duvetLater: 1, lampOn: 0 }); rect(-400, -400, 2000, 2600, 'rgba(8,4,20,0.3)');
  dreamStage(650, 1085, 360, 1, 1.3);
  person(B, { x: 575, y: 1085, scale: 310, f: 1, pose: PS.dance1, t: 0.4, ghost: 1, mouth: 'smile' });
  person(CAST.leo, { x: 735, y: 1085, scale: 330, f: -1, pose: P({ sN: 1.35, eN: 0.35, sF: 0.5, eF: 1.0, head: -0.1 }), t: 0.4, ghost: 1 });
  hearts(1.1, 655, 860, 4, 3); motes(1.0, 250, 640, 800, 560, 50, 7, '#e2d2ff', 1, 40);
  lying(1.0, { eyes: 'closed', mouth: 'smile' }); bedDuvet(1);
  ctx.setTransform(1, 0, 0, 1, 0, 0); vignette(0.55);
  // band behind the title
  ctx.fillStyle = lg(0, 1180, 0, 1520, [[0, 'rgba(11,7,22,0)'], [0.35, 'rgba(11,7,22,0.72)'], [1, 'rgba(11,7,22,0.85)']]); ctx.fillRect(0, 1180, W, 340);
  ctx.save(); ctx.translate(W / 2, 1238); ctx.rotate(-0.03); stickerTag('VOCÊ FAZ ISSO?', '#ffc27a'); ctx.restore();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '118px Arch';
  for (const [txt, y] of [['DEVANEIO', 1342], ['EXCESSIVO', 1446]]) { ctx.save(); ctx.shadowColor = '#9a6cff'; ctx.shadowBlur = 40; ctx.fillStyle = '#f1e9ff'; ctx.fillText(txt, W / 2, y); ctx.restore(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(180,140,255,0.6)'; ctx.strokeText(txt, W / 2, y); }
  grain(1);
}
