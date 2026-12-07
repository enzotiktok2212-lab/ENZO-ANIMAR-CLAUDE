// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Sobrenomes 4» — a NEW cover, unlike the wooden-plaque covers of 1–3: a new font (Inter Display Black, extruded 3D
// lettering on a tilted yellow ribbon), a new palette (magenta → orange sunset, teal accents), a new place (a village
// square at sunset: coloured facades, bunting, cobbles, a sunburst), and the cast DOING their parts in new places:
// Soares lifts a squealing pig over his head (OINC!), Batista crunches a locust (CROC!), Marques's crown flies off his
// head. A vignette and dark bands at the top and bottom. SAFE ZONES (TikTok): what matters in y 280..1480, nothing at x>940.
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.4; F = 10; B = 5; DEFER = null; E0 = -1;
  // sky: magenta → orange, a sunburst from the sun behind the square
  { const g = ctx.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#5a1a6a'); g.addColorStop(0.35, '#d8327a'); g.addColorStop(0.7, '#ff8a3a'); g.addColorStop(1, '#ffcf5a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.save(); ctx.translate(540, 1080); for (let i = 0; i < 24; i++) { ctx.rotate(TAU / 24); ctx.fillStyle = i % 2 ? 'rgba(255,240,180,0.20)' : 'rgba(255,200,120,0.05)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-150, -1700); ctx.lineTo(150, -1700); ctx.fill(); } ctx.restore();
  cbGlow(540, 1080, 520, '#fff2b0', 0.55); cbShape(cbP.ell(540, 1080, 170, 170), '#ffe58a', { flat: true, shade: 0, line: false });
  // the square: two rows of coloured facades (teal, yellow, coral, lilac) with lit windows
  const fac = [['#18a8a0', 300], ['#ffd23f', 380], ['#ff6f61', 260], ['#9b7ad8', 340], ['#18a8a0', 290], ['#ffb03a', 360]];
  let x = -80; fac.forEach(([c, h], i) => { const w = 230; cbShape(cbP.rr(x, 1420 - h - 260, w, h + 400, 6), c, { bb: [1420 - h - 260, 1560], shade: 14, lw: 7 });
    cbShape(cbP.poly([[x - 14, 1420 - h - 250], [x + w / 2, 1420 - h - 360], [x + w + 14, 1420 - h - 250]]), '#b8483a', { flat: true, shade: 0, lw: 6 });
    for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) cbShape(cbP.rr(x + 40 + k * 95, 1420 - h - 200 + r * 160, 60, 90, [30, 30, 4, 4]), (i + r + k) % 3 ? '#ffe9a8' : '#2a3a5a', { flat: true, shade: 0, lw: 5 });
    x += w - 20; });
  cbBunting(540, 700, 1300, 'party'); cbBunting(540, 900, 1300, 'party');
  // cobbles
  { const g = ctx.createLinearGradient(0, 1560, 0, H); g.addColorStop(0, '#c88a5a'); g.addColorStop(1, '#8a5232'); ctx.fillStyle = g; ctx.fillRect(0, 1560, W, H - 1560); cbLine([[0, 1560], [W, 1560]], { w: 6 });
    ctx.save(); ctx.globalAlpha = 0.35; for (let r = 0; r < 7; r++) for (let c = -1; c < 12; c++) cbShape(cbP.rr(c * 110 + (r % 2) * 55, 1580 + r * 52, 100, 42, 14), '#6a3a1e', { flat: true, shade: 0, lw: 2 }); ctx.restore(); }
  // left: BATISTA crunches a locust — CROC!
  const bt = svHuman(215, 1700, 1.0, P_(C4.batista, { eyes: 'happy', mouth: 'grin', lean: -0.06, arms: ['hip', [2.75, -2.0]], hold: (hx, hy) => s4Locust(hx + 6, hy - 26, 0.75, -0.6, 0.4) }));
  // right: MARQUES — his crown flies off his head, arms up in panic
  const mq = svHuman(860, 1700, 1.0, P_(C4.marques, { eyes: 'wide', mouth: 'o', flip: true, lean: 0.05, arms: ['up', 'up'] }));
  s4Crown(mq.head[0] - 30, mq.head[1] - mq.r * 2.1, 0.8, -0.5); for (let i = 0; i < 3; i++) cbLine([[mq.head[0] - 100 + i * 50, mq.head[1] - mq.r * 1.25], [mq.head[0] - 85 + i * 50, mq.head[1] - mq.r * 1.55]], { w: 6, c: '#ffffff' });
  // centre, in front: SOARES lifts a squealing pig over his head — OINC!
  const so = svHuman(540, 1790, 1.18, P_(C4.soares, { eyes: 'happy', mouth: 'grin', blush: 0.5, arms: [[2.95, -0.25], [2.95, 0.25]] }));
  { const [l, r] = [so.hand(-1), so.hand(1)]; ctx.save(); ctx.translate((l[0] + r[0]) / 2, (l[1] + r[1]) / 2 + 10); ctx.rotate(-0.12); s4Pig(0, 0, 0.75, 0.4, { mouth: true }); ctx.restore(); }
  sparkRing(so.head[0], so.head[1], so.r * 2.0, 7, 18);
  // the sound words
  const pop = (str, x, y, size, c, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px "Inter Display Black", "Inter Display", ${CB.font}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
    ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#2a0f2e'; ctx.strokeText(str, 0, 0); ctx.fillStyle = c; ctx.fillText(str, 0, 0); ctx.restore(); };
  pop('OINC!', 175, 770, 80, '#ff9fc0', -0.1); pop('CROC!', 200, 905, 70, '#9be37a', -0.12); pop('PLONC!', 790, 650, 60, '#5be0d8', 0.12);
  // small name tags over each owner (teal pills, white text)
  const tag = (str, sub, x, y, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `48px "Inter Display Black", ${CB.font}`; const w = Math.max(ctx.measureText(str).width, ctx.measureText(sub).width * 0.62) + 70;
    ctx.shadowColor = 'rgba(30,0,40,0.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; ctx.fillStyle = '#0f8c86'; ctx.beginPath(); ctx.roundRect(-w / 2, -48, w, 112, 28); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = '#2a0f2e'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.fillText(str, 0, 6); ctx.font = `30px "Inter Display", ${CB.font}`; ctx.fillStyle = '#ffe58a'; ctx.fillText(sub, 0, 46); ctx.restore(); };
  tag('SOARES', '= PORQUEIRO', 540, 1420, -0.03); tag('BATISTA', '= COMIA GAFANHOTO', 235, 1270, 0.04); tag('MARQUES', '= FILHO DO MARCOS', 765, 1260, -0.05);
  // title: two lines of extruded 3D lettering on a tilted yellow ribbon
  ctx.save(); ctx.translate(520, 450); ctx.rotate(-0.05);
  ctx.shadowColor = 'rgba(30,0,40,0.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 16; ctx.fillStyle = '#ffd23f';
  ctx.beginPath(); ctx.moveTo(-520, -150); ctx.lineTo(470, -170); ctx.lineTo(430, -10); ctx.lineTo(470, 150); ctx.lineTo(-520, 165); ctx.lineTo(-480, 0); ctx.closePath(); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 9; ctx.strokeStyle = '#2a0f2e'; ctx.stroke();
  ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  for (const [str, y, size] of [['O QUE O SEU', -40, 96], ['SOBRENOME ESCONDE?', 92, 104]]) {
    ctx.font = `${size}px "Inter Display Black", "Inter Display", ${CB.font}`; const m = ctx.measureText(str).width, k = Math.min(1, 880 / m);
    ctx.save(); ctx.scale(k, k); const yy = y / k;
    for (let d = 12; d > 0; d -= 2) { ctx.fillStyle = '#7a1a5a'; ctx.fillText(str, -25 + d, yy + d); }   // the extrusion
    ctx.lineWidth = 10; ctx.strokeStyle = '#2a0f2e'; ctx.strokeText(str, -25, yy); ctx.fillStyle = y < 0 ? '#ffffff' : '#ff3f8a'; ctx.fillText(str, -25, yy);
    ctx.restore(); }
  ctx.restore();
  // «#4» sticker
  ctx.save(); ctx.translate(820, 300); ctx.rotate(0.18); cbShape(cbP.ell(0, 0, 70, 70), '#18a8a0', { flat: true, shade: 0, lw: 7 }); ctx.font = `64px "Inter Display Black", ${CB.font}`; ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.fillText('#4', 0, 22); ctx.restore();
  // vignette + the dark bands top and bottom
  { const v = ctx.createRadialGradient(540, 1000, 520, 540, 1000, 1250); v.addColorStop(0, 'rgba(30,0,40,0)'); v.addColorStop(1, 'rgba(30,0,40,0.5)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
  { const g = ctx.createLinearGradient(0, 0, 0, 260); g.addColorStop(0, 'rgba(20,0,30,0.85)'); g.addColorStop(1, 'rgba(20,0,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 260);
    const g2 = ctx.createLinearGradient(0, H - 420, 0, H); g2.addColorStop(0, 'rgba(20,0,30,0)'); g2.addColorStop(1, 'rgba(20,0,30,0.85)'); ctx.fillStyle = g2; ctx.fillRect(0, H - 420, W, 420); }
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
