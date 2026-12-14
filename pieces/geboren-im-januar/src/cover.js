// ---------------------------------------------------------------- the cover (not part of the timeline)
// A snowy January night, Finn (25) with his glowing birthday cake, two friends behind. The title is
// extruded 3D lettering with a red ribbon. The top 300 px and the bottom ~420 px stay calm for TikTok's UI.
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
function cvHouse(x, y, w, h, c, trim, R) {   // a colonial facade: bottom-left (x, y)
  cbShape(cbP.rr(x, y - h, w, h, 6), c, { bb: [y - h, y], shade: 8, lw: 5 });
  cbShape(cbP.rr(x - 8, y - h - 22, w + 16, 26, 6), trim, { flat: true, shade: 0, lw: 5 });
  const cols = Math.max(2, Math.round(w / 90)), rows = Math.max(2, Math.floor((h - 40) / 120)), cw = w / cols;
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    const wx = x + cw * k + cw * 0.22, wy = y - h + 40 + r * 120, ww = cw * 0.56, wh = 78, lit = R.r(0, 1) < 0.65;
    if (lit) { ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(wx + ww / 2, wy + wh / 2, 70, '#ffc46a', 0.35); ctx.restore(); }
    cbShape(cbP.rr(wx - 6, wy - 6, ww + 12, wh + 12, ww / 2), trim, { flat: true, shade: 0, lw: 4 });
    cbShape(cbP.rr(wx, wy, ww, wh, ww / 2.4), lit ? '#ffd88a' : '#3b2b5e', { flat: true, shade: 0, lw: 3 });
    if (r > 0 && k % 2 === 0) { ctx.fillStyle = CB.line; ctx.fillRect(wx - 14, wy + wh + 4, ww + 28, 6); for (let j = 0; j <= 5; j++) ctx.fillRect(wx - 12 + j * (ww + 24) / 5, wy + wh - 22, 4, 26); }
  }
}
function drawCover(cv) {
  // A snowy January night: Finn (25) holds the only light in the room, his birthday cake; two friends in woolly hats
  // laugh behind him; snow at the big window, fairy lights in soft focus; a "JANUAR 10" calendar badge.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1; CAM25 = { dx: 0, dy: 0, z: 1 };
  const lt = 0.62, HZ = 1180;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1638'); g.addColorStop(0.45, '#24346a'); g.addColorStop(0.8, '#4a3a5e'); g.addColorStop(1, '#1e1426'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  L25(0.2, () => {
    cbWindow(560, 250, 460, 560, (x, y, w, h) => snowView(x, y, w, h, { night: true }), { cross: true, frame: '#e8e2f6' });
    cbShape(cbP.rr(-40, HZ - 10, W + 80, H - HZ + 10, 0), '#4a3632', { flat: true, shade: 0, lw: 0, line: false });
  }, 4, 'cvroom');
  cbSnow(lt, 60, 'cv');
  L25(0.4, () => { cbFairyLights(820, lt); cbFairyLights(300, lt); }, 1.5, 'cvlights');
  // the friends a step behind, laughing
  L25(0.85, () => { personAt(210, 1480, 0.8, PAL(0, { eyes: 'happy', mouth: 'grin', arms: ['wave', 'down'], look: 0.6, focus: undefined }));
    personAt(870, 1480, 0.8, PAL(2, { eyes: 'closed', mouth: 'grin', arms: ['down', 'wave'], look: -0.6, focus: undefined })); }, 1.5, 'cvpals');
  // the warm glow of the cake
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1250, 620, '#ffcf7a', 0.6); ctx.restore();
  ctx.save(); ctx.fillStyle = 'rgba(20,10,30,0.4)'; ctx.beginPath(); ctx.ellipse(540, 1503, 190, 30, 0, 0, TAU); ctx.fill(); ctx.restore();
  const b = finnAt(540, 1500, 0.95, FINN(25, { eyes: 'happy', mouth: 'grin', arms: ['front', 'front'], noShadow: true, hold: (hx, shY) => cbCakeGlow(0, shY + 250, 0.5, lt) }));
  if (b && b.head) sparkRing(b.head[0], b.head[1], b.r * 2.1, 8, 20);
  cbCalJ(915, 900, 0.55, '10', { rot: 0.12 });
  L25(1.4, () => { const R = RNG('fgs'); for (let i = 0; i < 12; i++) cbFlake(i % 2 ? R.r(0, 160) : R.r(920, 1080), R.r(820, 1440), R.r(18, 34)); }, 6, 'cvfg');
  ctx.save(); ctx.beginPath(); ctx.rect(0, 700, W, 800); ctx.clip(); bokeh25('cvs', 14, ['255,210,120', '255,160,110', '150,200,255'], 0.22, 20, 70); ctx.restore();
  const bg = ctx.createLinearGradient(0, 1480, 0, H); bg.addColorStop(0, 'rgba(26,15,30,0)'); bg.addColorStop(0.45, 'rgba(26,15,30,0.78)'); bg.addColorStop(1, 'rgba(26,15,30,0.95)'); ctx.fillStyle = bg; ctx.fillRect(0, 1480, W, H - 1480);
  const tg = ctx.createLinearGradient(0, 0, 0, 320); tg.addColorStop(0, 'rgba(10,15,40,0.85)'); tg.addColorStop(1, 'rgba(10,15,40,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 320);
  // the title: JANUAR in big icy-blue 3D letters, a red ribbon, a yellow punchline
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 500, 520, '#7fb0ff', 0.4); ctx.restore();
  ctx.save(); ctx.translate(540, 0); ctx.rotate(-0.03); ctx.translate(-540, 0);
  cv3D('IM JANUAR', 540, 500, 170, { face: [['0', '#ffffff'], ['0.5', '#a8d0ff'], ['1', '#4f8fff']], side: '#1a2f6a', glow: 'rgba(120,170,255,0.7)', maxW: 960 });
  ctx.restore();
  ctx.save(); ctx.translate(540, 610); ctx.rotate(0.02);
  for (const sx of [-1, 1]) cbShape(cbP.poly([[sx * 300, -30], [sx * 410, -30], [sx * 375, 10], [sx * 410, 50], [sx * 300, 50]]), '#8a1f22', { flat: true, shade: 0, lw: 6 });
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#d8322c'; ctx.beginPath(); ctx.roundRect(-330, -52, 660, 96, 14); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('GEBOREN ZU SEIN…', 0, 18, 58, { color: '#fff', stroke: 10 });
  ctx.restore();
  ctx.save(); ctx.translate(540, 0); ctx.rotate(-0.02); ctx.translate(-540, 0);
  cv3D('GAR NICHT SO SCHLIMM!', 540, 750, 66, { face: [['0', '#fff6c8'], ['0.55', '#ffd23f'], ['1', '#ff9f43']], side: '#7a3a12', maxW: 860 });
  ctx.restore();
  for (const [x, y, r] of [[95, 470, 16], [985, 450, 18], [120, 700, 12], [960, 720, 14]]) cbSparkle(x, y, r);
  vignette25(0.3);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
