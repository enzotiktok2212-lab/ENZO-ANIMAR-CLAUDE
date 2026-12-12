// ---------------------------------------------------------------- the cover (not part of the timeline)
// Carnival night in a colourful colonial street (Pelourinho feel): fireworks, fairy lights and a crowd in soft focus,
// Duda (20) in front with a rim light, two sale bags and a party hat; the friends a step behind. The title is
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
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1; CAM25 = { dx: 0, dy: 0, z: 1 };
  const lt = 0.62, HZ = 1180;
  // sky: calm deep purple at the top, warm carnival glow at the horizon
  const g = ctx.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, '#1a0f3a'); g.addColorStop(0.3, '#3a1f6e'); g.addColorStop(0.65, '#a0458f'); g.addColorStop(1, '#ff9a6a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HZ + 40);
  for (let i = 0; i < 40; i++) { ctx.save(); ctx.globalAlpha = 0.25 + 0.35 * ((i * 37) % 10) / 10; cbSparkle((i * 211) % W, 40 + (i * 97) % 260, 3 + (i % 3)); ctx.restore(); }
  // far: fireworks behind the title (soft), a glow on the horizon
  L25(0.1, () => cbFireworks(lt, 'cvfw', { n: 7, x0: 120, x1: 960, y0: 380, y1: 760 }), 3, 'cvfw');
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, HZ - 40, 620, '#ffb36a', 0.55); ctx.restore();
  // the street: two rows of colonial houses receding to the horizon (soft focus)
  L25(0.3, () => {
    const R = RNG('cvh'), pal = [['#ffcf5a', '#fff2d6'], ['#4fb3e8', '#ffffff'], ['#ff6f91', '#fff2d6'], ['#7ad18a', '#ffffff'], ['#b98cff', '#fff2d6'], ['#ff9f43', '#ffffff']];
    for (const [x, w, h, i] of [[380, 70, 330, 0], [300, 90, 400, 1], [200, 110, 500, 2], [60, 150, 600, 3], [-110, 190, 700, 4]]) cvHouse(x, HZ + (380 - x) * 0.25, w, h, pal[i][0], pal[i][1], R);
    for (const [x, w, h, i] of [[630, 70, 330, 5], [690, 90, 410, 0], [770, 110, 510, 1], [870, 150, 610, 2], [1000, 190, 710, 3]]) cvHouse(x, HZ + (x + w - 700) * 0.25, w, h, pal[i][0], pal[i][1], R);
    // a church at the end of the street
    cbShape(cbP.rr(470, HZ - 300, 140, 300, 4), '#f6e7c8', { bb: [HZ - 300, HZ], shade: 6, lw: 5 }); cbShape(cbP.poly([[470, HZ - 300], [540, HZ - 380], [610, HZ - 300]]), '#e0403a', { flat: true, shade: 0, lw: 5 });
    cbShape(cbP.rr(515, HZ - 230, 50, 80, 25), '#ffd88a', { flat: true, shade: 0, lw: 4 });
  }, 2.5, 'cvhouses');
  // cobblestones
  const sg = ctx.createLinearGradient(0, HZ, 0, H); sg.addColorStop(0, '#9a6f8a'); sg.addColorStop(0.35, '#5a3a6a'); sg.addColorStop(1, '#24163e'); ctx.fillStyle = sg; ctx.fillRect(0, HZ, W, H - HZ);
  ctx.save(); ctx.globalAlpha = 0.22; ctx.strokeStyle = '#1a0f2e'; ctx.lineWidth = 3;
  for (let r = 0; r < 14; r++) { const y = HZ + 12 + r * r * 3.2 + r * 10; if (y > 1560) break; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); const n = 10 + r * 2; for (let k = 0; k <= n; k++) { const x = 540 + (k / n - 0.5) * (300 + r * 140); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (x - 540) * 0.08, y + 10 + r * 3); ctx.stroke(); } }
  ctx.restore();
  // fairy lights + bunting across the street
  L25(0.5, () => { cbFairyLights(760, lt); cbBunting(-40, 860, 560, 'party'); cbBunting(560, 860, 560, 'party'); }, 1.2, 'cvlights');
  // the crowd in soft focus
  L25(0.5, () => { const R = RNG('crowd'); for (let i = 0; i < 16; i++) { const x = 40 + i * 66 + R.r(-10, 10), y = HZ + 60 + R.r(0, 30), s = R.r(0.9, 1.15), c = ['#4a2f78', '#5b3a8a', '#3e2766'][i % 3];
    cbShape(cbP.ell(x, y - 70 * s, 26 * s, 28 * s), c, { flat: true, shade: 0, lw: 0 }); cbShape(cbP.rr(x - 34 * s, y - 42 * s, 68 * s, 90 * s, 26 * s), c, { flat: true, shade: 0, lw: 0 });
    if (i % 3 === 0) cbShape(cbP.rr(x + 10, y - 170 * s, 12, 70, 6), c, { flat: true, shade: 0, lw: 0 }); } }, 4, 'cvcrowd');
  { const R = RNG('cvconf'); for (let i = 0; i < 60; i++) { const x = R.r(0, W), y = R.r(760, 1440), c = ['#ff5f8f', '#ffd23f', '#5bc0ff', '#9be37a', '#ffffff'][i % 5];
    ctx.save(); ctx.translate(x, y); ctx.rotate(R.r(0, TAU)); ctx.fillStyle = c; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } }
  haze25(HZ - 200, HZ + 120, 0.25, '255,190,150');
  // friends a step behind
  L25(0.85, () => { [[205, 1410, 1, 0.6], [875, 1405, 3, -0.6]].forEach(([x, y, i, lk]) => personAt(x, y, 0.8, FRIEND(i, { age: 'adult', eyes: 'happy', mouth: 'grin', arms: [lk > 0 ? 'wave' : 'down', lk > 0 ? 'down' : 'wave'], look: lk, key: 'cv' + i }))); }, 1.5, 'cvfriends');
  // the hero with a rim light
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 1100, 420, '#ff8fd0', 0.5); ctx.restore();
  ctx.save(); ctx.fillStyle = 'rgba(20,10,40,0.35)'; ctx.beginPath(); ctx.ellipse(540, 1478, 190, 30, 0, 0, TAU); ctx.fill(); ctx.restore();
  const b = personAt(540, 1475, 1.02, FV(20, { eyes: 'happy', mouth: 'shout', arms: ['front', 'high'], blush: 1, noShadow: true,
    hold: (x, shY) => { cbShopBag(-95, shY + 250, 0.72, '#e0403a', '-50%', -0.12); cbShopBag(40, shY + 265, 0.72, CB.yellow, '-50%', 0.1); } }));
  cbPartyHat(b.head[0] + 18, b.head[1] - b.r * 1.05, 0.62, 0.22, '#ff5f8f');
  sparkRing(b.head[0], b.head[1], b.r * 2.1, 8, 20);
  // foreground: big blurred confetti and serpentines, bokeh
  L25(1.4, () => { const R = RNG('fgc'); for (let i = 0; i < 18; i++) { const x = i % 2 ? R.r(-20, 200) : R.r(880, 1100), y = R.r(780, 1460), c = ['#ff5f8f', '#ffd23f', '#5bc0ff', '#9be37a', FEV][i % 5];
    ctx.save(); ctx.translate(x, y); ctx.rotate(R.r(0, TAU)); ctx.fillStyle = c; ctx.fillRect(-22, -12, 44, 24); ctx.restore(); }
    for (const [x0, c] of [[-60, '#ffd23f'], [930, '#5bc0ff']]) { const P = []; for (let k = 0; k <= 12; k++) P.push([x0 + Math.sin(k * 0.8) * 60 + k * 8, 820 + k * 50]); cbLine(P, { w: 16, c, curve: true }); } }, 7, 'cvfg');
  ctx.save(); ctx.beginPath(); ctx.rect(0, 700, W, 800); ctx.clip(); bokeh25('cv', 14, ['255,210,120', '255,140,200', '150,200,255'], 0.22, 20, 70); ctx.restore();
  // calm bottom: the street fades into the night (TikTok caption + buttons live here)
  const bg = ctx.createLinearGradient(0, 1480, 0, H); bg.addColorStop(0, 'rgba(26,15,58,0)'); bg.addColorStop(0.45, 'rgba(26,15,58,0.75)'); bg.addColorStop(1, 'rgba(26,15,58,0.95)'); ctx.fillStyle = bg; ctx.fillRect(0, 1480, W, H - 1480);
  // the title: 3D lettering, FEV badges, a red ribbon
  ctx.save(); ctx.globalCompositeOperation = 'screen'; cbGlow(540, 520, 520, '#b98cff', 0.45); ctx.restore();
  for (const [x, day, r] of [[165, '29', -0.18], [915, '★', 0.16]]) { ctx.save(); ctx.translate(x, 395); ctx.rotate(r); cbFevBadge(0, 0, 0.85, { day }); ctx.restore(); }
  ctx.save(); ctx.translate(540, 0); ctx.rotate(-0.03); ctx.translate(-540, 0);
  cv3D('NASCER EM', 540, 430, 96, { face: [['0', '#ffffff'], ['1', '#e6dcff']], side: '#5a2fa0', maxW: 560 });
  cv3D('FEVEREIRO', 540, 610, 176, { side: '#5a2fa0', glow: 'rgba(255,200,80,0.7)', maxW: 980 });
  ctx.restore();
  ctx.save(); ctx.translate(540, 700); ctx.rotate(0.02);
  for (const sx of [-1, 1]) { cbShape(cbP.poly([[sx * 330, -30], [sx * 440, -30], [sx * 405, 10], [sx * 440, 50], [sx * 330, 50]]), '#a8262a', { flat: true, shade: 0, lw: 6 }); }
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#e0403a'; ctx.beginPath(); ctx.roundRect(-360, -52, 720, 96, 14); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = CB.line; ctx.stroke();
  ctx.save(); ctx.setLineDash([12, 10]); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.roundRect(-345, -40, 690, 72, 10); ctx.stroke(); ctx.restore();
  cbText('NÃO É TÃO RUIM ASSIM', 0, 18, 54, { color: '#fff', stroke: 10 });
  ctx.restore();
  for (const [x, y, r] of [[95, 560, 16], [985, 540, 18], [250, 300, 10], [830, 305, 12], [140, 760, 12], [950, 770, 14]]) cbSparkle(x, y, r);
  vignette25(0.3);
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
