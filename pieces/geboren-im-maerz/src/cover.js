// ---------------------------------------------------------------- the cover (not part of the timeline)
// Spring at sunrise: Ida (25) in a crocus meadow with a crocus cake. The title is
// extruded 3D lettering on a tilted green banner. The top 300 px and the bottom ~420 px stay calm for TikTok's UI.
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
  // Spring at sunrise: Ida (25) bursts out of a purple crocus meadow with a crocus birthday cake, her friends cheer
  // behind, petals and butterflies in the air, the sun rising; a round "21. MÄRZ" badge.
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.55; F = 16; B = 8; DEFER = null; E0 = -1; CAM25 = { dx: 0, dy: 0, z: 1 };
  const lt = 0.55;
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a2fa8'); g.addColorStop(0.45, '#c98ae8'); g.addColorStop(0.62, '#ffd0a8'); g.addColorStop(1, '#ffe8c0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  L25(0.2, () => { cbSun(540, 1080, 170, 0.3); for (let i = 0; i < 3; i++) cbJacaranda(90 + i * 450, 1180, 1.0, { key: 'cv' + i, c: ['#ffc0d8', '#d9c2ff', '#ffe0a8'][i] }); }, 6, 'cvsky');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(540, 1080); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; ctx.fillStyle = 'rgba(255,240,200,0.13)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1500, a, a + 0.14); ctx.fill(); } ctx.restore();
  floorG('#86d070', '#4a9a44', 1180); cbCrocusField(1200, 1900, 1, 'cvf', 40, 1.0);
  L25(0.85, () => { personAt(190, 1500, 0.78, TEEN(1, { age: 'adult', eyes: 'happy', mouth: 'shout', arms: ['high', 'wave'], look: 0.6, focus: undefined }));
    personAt(890, 1500, 0.78, TEEN(0, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: ['wave', 'high'], look: -0.6, focus: undefined })); }, 2, 'cvpals');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1150, 560, '#ffe6a0', 0.5); ctx.restore();
  const b = personAt(540, 1530, 1.02, IDA(25, { top: { type: 'jacket', color: MZ, inner: '#fff8e8' }, eyes: 'happy', mouth: 'shout', arms: ['front', 'high'], noShadow: true }));
  cbCrocusCake(b.head[0] - 10, b.chest + 200, 0.42, lt, 1);
  sparkRing(b.head[0], b.head[1], b.r * 2.2, 9, 22);
  cbPetals(1.3, 60, 'cvp', { a: 1, s: 1.3 });
  [[110, 1660], [980, 1640], [170, 870]].forEach(([bx, by], i) => cbButterfly(bx, by, 1.2, 0.4 + i, i * 2, [SUNY, '#ff9fc8', '#5bc0ff'][i]));
  // the round badge: 21. MÄRZ
  ctx.save(); ctx.translate(880, 930); ctx.rotate(0.14); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; cbShape(cbP.ell(0, 0, 112, 112), SUNY, { flat: true, shade: 0, lw: 7 }); ctx.shadowColor = 'transparent';
  cbText('21.', 0, 10, 84, { color: CB.line, stroke: 0 }); cbText('MÄRZ', 0, 62, 34, { color: CB.line, stroke: 0 }); ctx.restore();
  const tg = ctx.createLinearGradient(0, 0, 0, 330); tg.addColorStop(0, 'rgba(40,10,70,0.8)'); tg.addColorStop(1, 'rgba(40,10,70,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 330);
  const bg = ctx.createLinearGradient(0, 1500, 0, H); bg.addColorStop(0, 'rgba(20,40,20,0)'); bg.addColorStop(0.45, 'rgba(20,40,20,0.75)'); bg.addColorStop(1, 'rgba(20,40,20,0.92)'); ctx.fillStyle = bg; ctx.fillRect(0, 1500, W, H - 1500);
  // the title on a tilted green banner: IM MÄRZ (lilac 3D), GEBOREN… (white), GAR NICHT SO SCHLIMM (on a white strip)
  ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.06); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 14;
  ctx.fillStyle = MZ; ctx.beginPath(); ctx.moveTo(-520, -130); ctx.lineTo(520, -150); ctx.lineTo(500, 120); ctx.lineTo(-500, 140); ctx.closePath(); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 8; ctx.strokeStyle = CB.line; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(540, 0); ctx.rotate(-0.06); ctx.translate(-540, 0);
  cv3D('IM MÄRZ', 540, 510, 190, { face: [['0', '#ffffff'], ['0.5', '#e2ccff'], ['1', '#b48cf0']], side: '#3a1a6e', glow: 'rgba(220,190,255,0.6)', maxW: 900 });
  ctx.restore();
  ctx.save(); ctx.translate(540, 640); ctx.rotate(0.03); cbText('GEBOREN ZU SEIN…', 0, 0, 62, { color: '#ffffff', stroke: 12 }); ctx.restore();
  ctx.save(); ctx.translate(540, 742); ctx.rotate(-0.02); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 8; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(-390, -52, 780, 100, 50); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  cbText('GAR NICHT SO SCHLIMM!', 0, 20, 60, { color: CROC, stroke: 0 }); ctx.restore();
  vignette25(0.25);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
