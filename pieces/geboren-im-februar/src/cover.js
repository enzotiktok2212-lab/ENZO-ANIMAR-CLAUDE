// ---------------------------------------------------------------- the cover (not part of the timeline)
// Carnival by day: Lotta (24) with a pirate hat and a Berliner with a candle, confetti cannons. The title is
// extruded 3D lettering on a tilted magenta banner. The top 300 px and the bottom ~420 px stay calm for TikTok's UI.
function cv3D(str, x, y, size, o = {}) {   // extruded lettering: side layers, dark outline, gradient face, shine
  ctx.save(); ctx.font = `900 ${size}px ${CB.font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const w = ctx.measureText(str).width, sc = Math.min(1, (o.maxW || 960) / w); ctx.translate(x, y); ctx.scale(sc, sc);
  const d = o.depth ?? Math.round(size * 0.09);
  ctx.save(); ctx.shadowColor = o.glow || 'rgba(0,0,0,0)'; ctx.shadowBlur = 60; ctx.fillStyle = o.side || '#3a1a6e'; ctx.fillText(str, d * 0.5, d); ctx.restore();
  for (let i = d; i >= 1; i--) { ctx.lineWidth = size * 0.11; ctx.strokeStyle = CB.line; ctx.strokeText(str, i * 0.5, i); ctx.fillStyle = o.side || '#3a1a6e'; ctx.fillText(str, i * 0.5, i); }
  ctx.lineWidth = size * 0.11; ctx.strokeStyle = CB.line; ctx.strokeText(str, 0, 0);
  const g = ctx.createLinearGradient(0, -size * 0.8, 0, 0); (o.face || [['0', '#fff6c8'], ['0.55', '#ffd23f'], ['1', '#ff9f43']]).forEach(([k, c]) => g.addColorStop(+k, c));
  ctx.fillStyle = g; ctx.fillText(str, 0, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(-w, -size, w * 2, size * 0.42); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillText(str, 0, 0); ctx.restore();
  ctx.restore();
}
function drawCover(cv) {
  // Carnival in the street by day: Lotta (24) bursts out in front in her teal jacket and a little pirate hat, a Berliner
  // with a candle in one hand; confetti cannon bursts, streamers, the parade float soft behind; a gold "29 / 28 TAGE" badge.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.55; F = 16; B = 8; DEFER = null; E0 = -1; CAM25 = { dx: 0, dy: 0, z: 1 };
  const lt = 0.55;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0f6f6a'); g.addColorStop(0.5, '#14a89a'); g.addColorStop(1, '#0b4f4c'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  L25(0.2, () => { paradeView(-60, 640, W + 120, 760, 2.2, false); }, 7, 'cvpar');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(540, 1150); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; ctx.fillStyle = 'rgba(255,240,200,0.12)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1500, a, a + 0.14); ctx.fill(); } ctx.restore();
  L25(0.5, () => { cbStreamers(0.6, 620, 6, 'cv'); }, 2, 'cvstr');
  L25(0.85, () => { personAt(190, 1500, 0.78, CLQ(0, { age: 'adult', eyes: 'happy', mouth: 'shout', arms: ['high', 'wave'], look: 0.6, focus: undefined }));
    personAt(890, 1500, 0.78, CLQ(1, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: ['wave', 'high'], look: -0.6, focus: undefined })); }, 2, 'cvpals');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1150, 560, '#ffe6a0', 0.55); ctx.restore();
  const b = personAt(540, 1520, 1.02, LOTTA(24, { top: { type: 'jacket', color: FEB, inner: '#fff3e0' }, eyes: 'happy', mouth: 'shout', arms: ['front', 'high'], noShadow: true }));
  cbPirate(b.head[0], b.head[1], b.r, 0.06);
  cbBerliner(b.head[0] - 10, b.chest + 70, 0.95, { seed: 4 }); cbShape(cbP.rr(b.head[0] - 18, b.chest - 20, 16, 50, 4), '#5bc0ff', { flat: true, shade: 0, lw: 3 }); cbFlame(b.head[0] - 10, b.chest - 22, 1.1, 1, 0, 0);
  sparkRing(b.head[0], b.head[1], b.r * 2.2, 9, 22);
  cbConfettiCannon(80, 1330, 0.7, 0.35, 0.5); cbConfettiCannon(1000, 1330, 0.7, 0.35, -0.5);
  cbConfetti('cvc', 70);
  // a gold badge: 28 TAGE
  ctx.save(); ctx.translate(880, 900); ctx.rotate(0.14); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; cbShape(cbP.ell(0, 0, 110, 110), GOLDF, { flat: true, shade: 0, lw: 7 }); ctx.shadowColor = 'transparent';
  cbText('28', 0, 14, 86, { color: CB.line, stroke: 0 }); cbText('TAGE', 0, 62, 32, { color: CB.line, stroke: 0 }); ctx.restore();
  const tg = ctx.createLinearGradient(0, 0, 0, 330); tg.addColorStop(0, 'rgba(5,40,40,0.85)'); tg.addColorStop(1, 'rgba(5,40,40,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 330);
  const bg = ctx.createLinearGradient(0, 1500, 0, H); bg.addColorStop(0, 'rgba(5,30,30,0)'); bg.addColorStop(0.45, 'rgba(5,30,30,0.8)'); bg.addColorStop(1, 'rgba(5,30,30,0.95)'); ctx.fillStyle = bg; ctx.fillRect(0, 1500, W, H - 1500);
  // the title on a tilted magenta banner: IM FEBRUAR (gold 3D), GEBOREN… (white), GAR NICHT SO SCHLIMM (white on teal strip)
  ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.06); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 14;
  ctx.fillStyle = MAG; ctx.beginPath(); ctx.moveTo(-520, -130); ctx.lineTo(520, -150); ctx.lineTo(500, 120); ctx.lineTo(-500, 140); ctx.closePath(); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(540, 0); ctx.rotate(-0.06); ctx.translate(-540, 0);
  cv3D('IM FEBRUAR', 540, 500, 160, { face: [['0', '#fff8d0'], ['0.5', '#ffd23f'], ['1', '#ff9f43']], side: '#7a1a3a', glow: 'rgba(255,200,120,0.6)', maxW: 930 });
  ctx.restore();
  ctx.save(); ctx.translate(540, 640); ctx.rotate(0.03); cbText('GEBOREN ZU SEIN…', 0, 0, 62, { color: '#ffffff', stroke: 12 }); ctx.restore();
  ctx.save(); ctx.translate(540, 742); ctx.rotate(-0.02); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-390, -52, 780, 100, 50); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('GAR NICHT SO SCHLIMM!', 0, 20, 60, { color: FEB2, stroke: 0 }); ctx.restore();
  vignette25(0.28);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
