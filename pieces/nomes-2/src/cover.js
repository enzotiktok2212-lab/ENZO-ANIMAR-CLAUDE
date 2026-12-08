// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Nomes 2» — the WHOLE frame is scenery: three slanted slices, each the real set of its name (Jéssica on a Venice quay
// at night, Maria in the bakery, Ricardo in the treasure hall), backgrounds softly blurred for depth, the three heroes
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
  if (i === 0) { n1Sky('#141a3a', '#2a2a5a', '#5a3a6a'); s5Stars(70, 0.9); s5Moon(250, 560, 70); n2Palazzi(1300, 8, 'cv', 1, 1.0); n2Water(1380, 0.6); n2Gondola(120, 1440, 0.8, 0.6); s5Ground(1560, '#8a8090', '#5a5060', { stones: '#9a90a0' }); }
  else if (i === 1) { s5Grad(['#f2d8b0', '#e8c49a', '#d8a87a']); for (let k = 0; k < 5; k++) cbShape(cbP.rr(-200 + k * 300, 760, 240, 200, 10), '#fff6e0', { flat: true, shade: 0, lw: 5 });
    for (const y of [1150, 1380]) s4Shelf(540, y, 520, 2, (x, yy) => { for (let k = 0; k < 4; k++) cbShape(cbP.ell(-150 + k * 100, yy - 40, 44, 34), '#e0a46a', { bb: [yy - 74, yy - 6], shade: 5, lw: 4 }); });
    s5Ground(1560, '#e8d8c0', '#c8b898', { tiles: '#b8a888' }); }
  else { s5Grad(['#3a2414', '#5a3a20', '#7a5430']); for (let k = 0; k < 3; k++) s3Banner(700 + k * 200, 1120, 0.8, k, k % 2 ? '#1f3a8a' : '#c4302a'); cbGlow(900, 1200, 600, '#ffcf3a', 0.4);
    s5Ground(1560, '#7a5430', '#5a3a20', { planks: true }); for (let r = 0; r < 6; r++) for (let k = 0; k < 8; k++) n1Coin(690 + k * 60 + (r % 2) * 30, 1560 - r * 24, 0.8, k + r); }
}
function drawCover(cv) {
  const main = cv.getContext('2d'); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  // ---- the three sets, each on its own canvas, softly blurred, clipped into its slice
  for (let i = 0; i < 3; i++) {
    const bg = document.createElement('canvas'); bg.width = W; bg.height = H; ctx = bg.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); cvBack(i);
    ctx = main; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); cvSlice(i); ctx.clip(); ctx.filter = 'blur(5px) saturate(1.1)'; ctx.drawImage(bg, -20, -20, W + 40, H + 40); ctx.filter = 'none';
    const cx = [200, 545, 870][i];
    { const g = ctx.createRadialGradient(cx, 1050, 40, cx, 1050, 420); g.addColorStop(0, 'rgba(255,240,180,0.35)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 500, W, 1100); }
    if (i === 0) {        // Jéssica: sly grin, the stolen ring held up, the monkey on her shoulder
      hum(cx, 1640, 0.98, P_(C2.jess, { focus: null, eyes: 'happy', mouth: 'grin', brows: -0.5, arms: ['hip', 'up'], hold: (hx, hy) => n2Ring(hx, hy - 30, 1.3, 1), noShadow: true }));
      n2Monkey(cx - 85, 1110, 0.55, 0.6, { flip: true });
    } else if (i === 1) { // Maria: the bitter coffee face
      hum(cx, 1640, 0.98, P_(C2.maria, { focus: null, eyes: 'closed', mouth: 'wavy', brows: -0.7, red: 0.3, arms: ['hold', 'hold'], hold: (hx, hy) => n2Cup(hx, hy - 10, 1.9, 0.6), noShadow: true }));
      for (let k = 0; k < 3; k++) cbLine([[cx - 40 + k * 40, 1185], [cx - 28 + k * 40, 1165], [cx - 42 + k * 40, 1145]], { w: 7, c: 'rgba(255,255,255,0.75)', curve: true });
    } else {              // Ricardo: crown, arms up, gold raining
      hum(cx, 1640, 0.98, P_(C2.ricardo, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['up', 'up'], noShadow: true }));
      for (let k = 0; k < 9; k++) { const R = RNG('cvd' + k); n1Coin(R.r(720, 1040), R.r(1180, 1420), 0.8, k * 1.7); }
    }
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
  [['JÉSSICA = LADRA', 200, '#ff5f8f'], ['MARIA = AMARGA', 545, '#9be37a'], ['RICARDO = RICO', 850, '#ffd23f']].forEach(([str, x, c], i) => cvPill(str, x, 1440 - (i % 2) * 40, 34, c, '#1a0a1e', -0.05 + i * 0.03));
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
