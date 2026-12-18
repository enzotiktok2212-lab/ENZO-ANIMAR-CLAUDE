// Cover (v2, centred): Bia facing the camera, eyes closed and smiling, glowing headphones; above her head a big dream
// bubble with the imagined dance; night city behind; title centred in the lower-middle band. Safe area y 280–1480.
function drawCover() {
  if (!SHOTS.length) buildShots();
  const t = 1.2, cx = W / 2;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // sky + stars + soft purple halo behind everything
  ctx.fillStyle = lg(0, 0, 0, H, [[0, '#0d0920'], [0.45, '#2a1c52'], [0.8, '#4a2f72'], [1, '#1a1230']]); ctx.fillRect(0, 0, W, H);
  stars(0, 0, W, 1100, 90, 31, t);
  glowAt(cx, 640, 760, '#7a4dff', 0.35);
  // symmetrical skyline (left half mirrored)
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, cx, H); ctx.clip(); skyline(-40, cx + 40, 1560, 61, '#1c1434', PAL.city, 0.32, t, 220, 620, 70, 140); ctx.restore();
  ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); ctx.beginPath(); ctx.rect(0, 0, cx, H); ctx.clip(); skyline(-40, cx + 40, 1560, 61, '#1c1434', PAL.city, 0.32, t, 220, 620, 70, 140); ctx.restore();
  ctx.fillStyle = lg(0, 1000, 0, 1600, [[0, 'rgba(13,9,32,0)'], [1, 'rgba(13,9,32,0.75)']]); ctx.fillRect(0, 1000, W, 600);
  // big dream bubble, centred above her head
  const by = 600, br = 270;
  ctx.save(); ctx.beginPath(); ctx.arc(cx, by, br, 0, TAU); ctx.clip();
  ctx.fillStyle = rg(cx, by, 20, br, [[0, '#5b3a9e'], [1, '#2a1a55']]); ctx.fillRect(cx - br, by - br, 2 * br, 2 * br);
  dreamBeach(cx - br, by - br, 2 * br, 2 * br, t, 1);
  dreamStage(cx, by + 150, 230, 1, t);
  person(B, { x: cx - 85, y: by + 150, scale: 260, f: 1, pose: PS.dance1, t, ghost: 1, mouth: 'smile' });
  person(CAST.leo, { x: cx + 90, y: by + 150, scale: 275, f: -1, pose: P({ sN: 1.35, eN: 0.35, sF: 0.5, eF: 1.0, head: -0.1 }), t, ghost: 1 });
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(225,210,255,0.95)'; ctx.lineWidth = 9; ctx.shadowColor = '#b48cff'; ctx.shadowBlur = 50;
  ctx.beginPath(); ctx.arc(cx, by, br, 0, TAU); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, by, br + 22, 0, TAU); ctx.strokeStyle = 'rgba(200,170,255,0.35)'; ctx.stroke(); ctx.restore();
  heart(cx - 170, by - 170, 1.2, 'rgba(240,200,255,0.9)'); heart(cx + 185, by - 120, 0.9, 'rgba(240,200,255,0.75)'); sparkle(cx + 150, by - 215, 22, 0.95); sparkle(cx - 205, by - 40, 16, 0.8);
  // thought dots from her head up to the bubble
  for (const [y, r] of [[925, 16], [890, 24]]) { glowAt(cx, y, r * 3, '#b48cff', 0.4); circ(cx, y, r, '#efe6ff'); }
  // Bia facing the camera
  glowAt(cx, 1080, 360, '#9a6cff', 0.3);
  const sc = 1.05; drawFront(B, { x: cx, y: 1186, scale: 1050, t, eyes: 'closed', smile: 1, arms: 1 });
  rect(cx - 128 * sc, 1186 + 440 * sc, 256 * sc, 600, B.top); for (const sx of [-1, 1]) limb(cx + sx * 176 * sc, 1186 + 440 * sc, cx + sx * 180 * sc, 1960, 50 * sc, 50 * sc, shade(B.top2, 0.05));
  for (const sx of [-1, 1]) { glowAt(cx + sx * 92, 1050, 140, '#b48cff', 0.55); }
  motes(t, 80, 300, W - 160, 1000, 60, 7, '#e2d2ff', 0.9, 40);
  vignette(0.5);
  // title band
  ctx.fillStyle = lg(0, 1150, 0, 1600, [[0, 'rgba(11,7,22,0)'], [0.3, 'rgba(11,7,22,0.78)'], [0.8, 'rgba(11,7,22,0.95)'], [1, 'rgba(11,7,22,1)']]); ctx.fillRect(0, 1150, W, 450); rect(0, 1600, W, H - 1600, '#0b0716');
  ctx.save(); ctx.translate(cx, 1262); stickerTag('VOCÊ FAZ ISSO?', '#ffc27a'); ctx.restore();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '114px Arch';
  for (const [txt, y] of [['DEVANEIO', 1350], ['EXCESSIVO', 1446]]) {
    ctx.save(); ctx.shadowColor = '#9a6cff'; ctx.shadowBlur = 45; ctx.fillStyle = '#f3ecff'; ctx.fillText(txt, cx, y); ctx.restore();
    ctx.save(); ctx.fillStyle = lg(0, y - 50, 0, y + 50, [[0, '#ffffff'], [1, '#d4bfff']]); ctx.fillText(txt, cx, y); ctx.restore();
  }
  grain(1);
}
