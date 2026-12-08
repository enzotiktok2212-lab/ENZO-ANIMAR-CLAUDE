// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Nomes 2» — a new look: a hot sunburst, a bubbly TITAN ONE title (white with a thick ink outline and a hard drop),
// and THREE slanted comic panels side by side, each a name with its character doing the thing:
//   JÉSSICA = LADRA (the ring in hand, the monkey on the shoulder) · MARIA = AMARGA (the bitter coffee face) ·
//   RICARDO = RICO (crown on, gold raining). SAFE ZONES (TikTok): everything between y 280 and 1480, nothing at x > 940.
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
function drawCover(cv) {
  const main = cv.getContext('2d'); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  ctx = main; ctx.setTransform(1, 0, 0, 1, 0, 0);
  // ---- sunburst
  { const g = ctx.createRadialGradient(490, 1000, 60, 490, 1000, 1300); g.addColorStop(0, '#ffe066'); g.addColorStop(0.55, '#ff9a2e'); g.addColorStop(1, '#e8452a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(490, 1000); ctx.fillStyle = 'rgba(255,255,255,0.13)'; for (let i = 0; i < 24; i += 2) { const a = i * Math.PI / 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 2000, a, a + Math.PI / 12); ctx.fill(); } ctx.restore(); }
  // ---- three slanted panels
  const PY0 = 760, PY1 = 1460, SL = 46;
  const PAN = [
    { x0: 40, x1: 330, bg: ['#5a2a7a', '#2a1440'], name: 'JÉSSICA', mean: 'LADRA', pill: '#ff5f8f' },
    { x0: 345, x1: 635, bg: ['#7a4a2a', '#3a1e10'], name: 'MARIA', mean: 'AMARGA', pill: '#9be37a' },
    { x0: 650, x1: 940, bg: ['#1f4a9a', '#0e2250'], name: 'RICARDO', mean: 'RICO', pill: '#ffd23f' },
  ];
  PAN.forEach((p, i) => {
    const path = () => { ctx.beginPath(); ctx.moveTo(p.x0 + SL, PY0); ctx.lineTo(p.x1 + SL, PY0); ctx.lineTo(p.x1 - SL, PY1); ctx.lineTo(p.x0 - SL, PY1); ctx.closePath(); };
    ctx.save(); ctx.fillStyle = '#1a0a1e'; ctx.translate(10, 14); path(); ctx.fill(); ctx.restore();
    ctx.save(); path(); ctx.clip();
    const g = ctx.createLinearGradient(0, PY0, 0, PY1); g.addColorStop(0, p.bg[0]); g.addColorStop(1, p.bg[1]); ctx.fillStyle = g; ctx.fillRect(0, PY0, W, PY1 - PY0);
    const cx = (p.x0 + p.x1) / 2;
    cbGlow(cx, 1000, 260, '#ffffff', 0.25);
    if (i === 0) {        // Jéssica: sly grin, the ring held up, the monkey on her shoulder
      hum(cx - 10, 1690, 0.98, P_(C2.jess, { focus: null, eyes: 'happy', mouth: 'grin', brows: -0.5, arms: ['hip', 'up'], hold: (hx, hy) => n2Ring(hx, hy - 30, 1.3, 1), noShadow: true }));
      n2Monkey(cx - 85, 1160, 0.55, 0.6, { flip: true });
    } else if (i === 1) { // Maria: the bitter coffee face, steam
      hum(cx, 1640, 0.98, P_(C2.maria, { focus: null, eyes: 'closed', mouth: 'wavy', brows: -0.7, red: 0.3, arms: ['hold', 'hold'], hold: (hx, hy) => n2Cup(hx, hy - 10, 1.9, 0.6), noShadow: true }));
      for (let k = 0; k < 3; k++) cbLine([[cx - 40 + k * 40, 1165], [cx - 25 + k * 40, 1130], [cx - 45 + k * 40, 1095]], { w: 7, c: 'rgba(255,255,255,0.7)', curve: true });
    } else {              // Ricardo: crown, arms up, gold raining
      for (let k = 0; k < 14; k++) { const R = RNG('cvc' + k); const x = R.r(p.x0 - 40, p.x1 + 40), y = R.r(PY0 + 20, PY1 - 60); ctx.save(); ctx.translate(x, y); ctx.rotate(R.r(-1, 1)); cbShape(cbP.ell(0, 0, 26, 16), '#ffd23f', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
      hum(cx + 5, 1640, 0.98, P_(C2.ricardo, { focus: null, eyes: 'happy', mouth: 'grin', arms: ['up', 'up'], noShadow: true }));
      for (let k = 0; k < 7; k++) { const R = RNG('cvd' + k); const x = R.r(p.x0, p.x1), y = R.r(PY0 + 140, PY1 - 140); ctx.save(); ctx.translate(x, y); ctx.rotate(R.r(-1, 1)); cbShape(cbP.ell(0, 0, 24, 15), '#ffd23f', { flat: true, shade: 0, lw: 4 }); ctx.restore(); }
    }
    ctx.restore();
    ctx.save(); path(); ctx.lineWidth = 9; ctx.strokeStyle = '#1a0a1e'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
    // name on top of the panel, the meaning on a pill at the bottom
    cvTitle(p.name, cx + SL * 0.6, PY0 + 78, 58, ['#ffffff', '#ffe9b0'], -0.04);
    cvPill('= ' + p.mean, cx - SL * 0.6, PY1 - 70, 46, p.pill, '#1a0a1e', -0.05 + i * 0.03);
  });
  // ---- the title
  cvTitle('O QUE O SEU', 480, 420, 104, ['#ffffff', '#ffe8c0'], -0.03);
  cvTitle('NOME', 480, 590, 190, ['#fff27a', '#ffb000'], -0.03);
  cvTitle('QUERIA DIZER?', 480, 715, 100, ['#ffffff', '#ffe8c0'], -0.03);
  cvPill('PARTE 2', 830, 330, 44, '#1a0a1e', '#ffd23f', 0.12);
  { const v = ctx.createRadialGradient(490, 980, 600, 490, 980, 1250); v.addColorStop(0, 'rgba(30,5,10,0)'); v.addColorStop(1, 'rgba(30,5,10,0.45)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
  STYLE.post();
}
window.renderCover = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
