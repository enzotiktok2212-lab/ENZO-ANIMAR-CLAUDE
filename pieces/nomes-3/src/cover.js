// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Nomes 3» — the WHOLE frame is scenery: three slanted slices, each the real set of its name (Maria in the desert
// camp, Juliana with a beard in the bathroom, Jorge the farmer-knight before the dragon), backgrounds softly blurred for depth, the three heroes
// sharp in front doing their thing; a dark band on top carries the TITAN ONE title (white + one gold word).
// SAFE ZONES (TikTok): title, faces and labels between y 280 and 1480, nothing important at x > 940.
const CV_FONT = '"Titan One", "Inter Display Black", sans-serif';
function cvTitle(str, x, y, size, fill, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px ${CV_FONT}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  const m = ctx.measureText(str).width, k = Math.min(1, 860 / m); ctx.scale(k, k);
  ctx.fillStyle = '#1a0a1e'; ctx.lineWidth = size * 0.22; ctx.strokeStyle = '#1a0a1e';
  ctx.strokeText(str, 10, 14); ctx.fillText(str, 10, 14);                     // hard drop
  ctx.strokeText(str, 0, 0);
  const g = ctx.createLinearGradient(0, -size * 0.8, 0, 0); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
  ctx.restore();
}
function cvPill(str, x, y, size, bg, fg, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px ${CV_FONT}`; ctx.textAlign = 'center';
  const w = ctx.measureText(str).width + size * 0.9, h = size * 1.45;
  ctx.fillStyle = '#1a0a1e'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 8, w, h, h / 2); ctx.fill();
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#1a0a1e'; ctx.stroke();
  ctx.fillStyle = fg; ctx.fillText(str, 0, size * 0.36); ctx.restore();
}
const CV_SL = [[0, 0, 410, 330], [410, 330, 770, 690], [770, 690, 1080, 1080]];   // [x top-left, x bottom-left, x top-right, x bottom-right]
function cvSlice(i) { const [a, b, c, d] = CV_SL[i]; ctx.beginPath(); ctx.moveTo(a - (i ? 0 : 40), -20); ctx.lineTo(c + (i === 2 ? 40 : 0), -20); ctx.lineTo(d + (i === 2 ? 40 : 0), H + 20); ctx.lineTo(b - (i ? 0 : 40), H + 20); ctx.closePath(); }
function cvBack(i) {
  if (i === 0) { s5Grad(['#7fc8f8', '#b8e2ff', '#fff2d0']); s5Sun(220, 620, 90, 0.6); n3Dunes(1250, 0.6); n3Tent(120, 1400, 0.9, '#c8a46a'); n3Tent(400, 1380, 0.7, '#c4553a', '#f2c27a'); s5Ground(1560, '#e8b06a', '#d89448', {}); }
  else if (i === 1) { s4Wall('#bfe6f0', '#9fd0e0'); ctx.save(); ctx.globalAlpha = 0.35; for (let r = 0; r < 22; r++) for (let c = -2; c < 14; c++) cbShape(cbP.rr(c * 100 + 4, r * 100 - 400, 92, 92, 8), '#ffffff', { flat: true, shade: 0, lw: 2 }); ctx.restore();
    s4Mirror(560, 1180, 300, 380, 1); cbShape(cbP.ell(560, 990, 120, 160), '#e8f6fa', { flat: true, shade: 0, line: false }); s3Floor(1560, '#f2ead8', '#d8ccb8', { tiles: true }); }
  else { s5Grad(['#5a3a5a', '#a8545a', '#f2a46a']); s5Sun(900, 900, 160, 0.6, '#ffb46a'); n3Dragon(1020, 1560, 0.8, 0.6, { flip: true, fire: 0 }); s5Ground(1560, '#6a5a4a', '#4a3a2a', { stones: '#7a6a5a' }); }
}
function drawCover(cv) {
  const main = cv.getContext('2d'); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  for (let i = 0; i < 3; i++) {
    const bg = document.createElement('canvas'); bg.width = W; bg.height = H; ctx = bg.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); cvBack(i);
    ctx = main; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); cvSlice(i); ctx.clip(); ctx.filter = 'blur(5px) saturate(1.1)'; ctx.drawImage(bg, -20, -20, W + 40, H + 40); ctx.filter = 'none';
    const cx = [200, 545, 870][i];
    { const g = ctx.createRadialGradient(cx, 1050, 40, cx, 1050, 420); g.addColorStop(0, 'rgba(255,240,180,0.35)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1100); }
    if (i === 0) hum(cx, 1640, 0.98, P_(N3.maria, { focus: null, eyes: 'happy', mouth: 'smirk', brows: -0.6, arms: ['cross', 'cross'], noShadow: true }));
    else if (i === 1) hum(cx, 1640, 0.98, P_(N3.juliana, { focus: null, eyes: 'wide', mouth: 'shout', beard: HR.brown, brows: 0.5, arms: ['up', 'up'], noShadow: true }));
    else hum(cx, 1640, 0.98, P_(N3.jorgeK, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['point', 'hold'], hold: (hx, hy) => s4Hoe(hx, hy, 0.6, 1.1), noShadow: true }));
    ctx.restore();
  }
  // ---- the seams between the slices
  for (let i = 1; i < 3; i++) { const [a, b] = CV_SL[i]; cbLine([[a, -20], [b, H + 20]], { w: 22, c: '#1a0a1e' }); cbLine([[a, -20], [b, H + 20]], { w: 8, c: '#ffffff' }); }
  // ---- vignette, the dark band on top (title) and at the bottom
  { const v = ctx.createRadialGradient(540, 1000, 560, 540, 1000, 1250); v.addColorStop(0, 'rgba(10,4,14,0)'); v.addColorStop(1, 'rgba(10,4,14,0.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
  { const g = ctx.createLinearGradient(0, 0, 0, 860); g.addColorStop(0, 'rgba(10,4,14,0.92)'); g.addColorStop(0.7, 'rgba(10,4,14,0.6)'); g.addColorStop(1, 'rgba(10,4,14,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 860);
    const g2 = ctx.createLinearGradient(0, H - 420, 0, H); g2.addColorStop(0, 'rgba(10,4,14,0)'); g2.addColorStop(1, 'rgba(10,4,14,0.85)'); ctx.fillStyle = g2; ctx.fillRect(0, H - 420, W, 420); }
  // ---- the title
  cvTitle('O QUE O SEU', 480, 420, 104, ['#ffffff', '#e8e8f0'], -0.03);
  cvTitle('NOME', 480, 590, 190, ['#fff27a', '#ffb000'], -0.03);
  cvTitle('QUERIA DIZER?', 480, 715, 100, ['#ffffff', '#e8e8f0'], -0.03);
  // ---- one label per hero
  [['MARIA = REBELDE', 200, '#ff5f8f'], ['JULIANA = BARBUDA', 545, '#9be37a'], ['JORGE = LAVRADOR', 850, '#ffd23f']].forEach(([str, x, c], i) => cvPill(str, x, 1440 - (i % 2) * 40, 34, c, '#1a0a1e', -0.05 + i * 0.03));
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
