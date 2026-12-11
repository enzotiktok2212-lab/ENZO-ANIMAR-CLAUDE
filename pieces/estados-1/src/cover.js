// ---------------------------------------------------------------- the cover (not part of the timeline)
// «Times 1» v2 — professional thumbnail look: a night stadium BLURRED behind (depth), floodlight glow, warm rim light
// on the hero (the Palmeiras fan hugging the palm tree, big in front), the Grêmio granny with the baby and the Flamengo
// «Dutchman» smaller at the sides; real crests with one word each; title in Anton, italic, 3D extrusion and gradient.
// SAFE ZONES (TikTok): faces, tags and title between y 280 and 1480; the right column x > 940 holds only scenery.
function cvText(str, x, y, size, fill, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, -0.12, 1, 0, 0);
  ctx.font = `${size}px Anton, ${CB.font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
  const m = ctx.measureText(str).width, k = Math.min(1, (o.maxW || 940) / m); ctx.scale(k, k);
  const d = Math.round(size * 0.07);
  for (let i = d; i > 0; i--) { ctx.fillStyle = o.deep || '#0a1a10'; ctx.fillText(str, i * 0.6, i); }
  ctx.lineWidth = size * 0.11; ctx.strokeStyle = '#06100a'; ctx.strokeText(str, 0, 0);
  const g = ctx.createLinearGradient(0, -size * 0.8, 0, 0); g.addColorStop(0, fill[0]); g.addColorStop(1, fill[1]); ctx.fillStyle = g; ctx.fillText(str, 0, 0);
  ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff'; ctx.save(); ctx.beginPath(); ctx.rect(-m, -size * 0.78, 2 * m, size * 0.2); ctx.clip(); ctx.fillText(str, 0, 0); ctx.restore();
  ctx.restore();
}
function cvTag(x, y, k, word, c) {
  ctx.save(); ctx.translate(x, y);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  cbShape(cbP.ell(0, 0, 70, 70), '#ffffff', { flat: true, shade: 0, lw: 6 }); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 6; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.stroke();
  t1LogoImg(k, 0, 0, 104);
  ctx.restore();
  cvText(word, x, y + 135, 66, ['#ffffff', '#dfe6ee'], { maxW: 300 });
}
function cvWord(x, y, word, c) { cvText(word, x, y, 72, ['#ffffff', '#dfe6ee'], { maxW: 330, deep: c }); }
function drawCover(cv) {
  ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); TT = 0.6; F = 18; B = 5; DEFER = null; E0 = -1; PLX = PLX0; PH_HIST = null; PH_MODE = 0;
  const lt = 0.6, main = ctx;
  // ---- background: Rio at sunset, blurred behind everything
  const bg = document.createElement('canvas'); bg.width = W; bg.height = H; ctx = bg.getContext('2d');
  s5Grad(['#ff7a5a', '#ffb07a', '#ffe0b0']); cbRioMountains({}); svSea(1180); s5Ground(1300, '#f2dca8', '#e0c890', {}); cbFlagBR(540, 900, 1.6);
  ctx = main; ctx.save(); ctx.filter = 'blur(9px) saturate(1.2)'; ctx.drawImage(bg, -30, -30, W + 60, H + 60); ctx.restore();
  { const g = ctx.createRadialGradient(540, 1250, 80, 540, 1250, 800); g.addColorStop(0, 'rgba(255,220,120,0.55)'); g.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  // ---- left: the Minas guy with the sock of money; right: the Wi-Fi thief with his mask and the sack
  const m = hum(190, 1720, 0.78, P_(E1.mg, { focus: null, eyes: 'open', mouth: 'smirk', brows: -0.5, arms: ['hold', 'hold'], noShadow: true }));
  if (m && m.head) { const x = m.head[0] + 10, y = m.head[1] + m.r * 3.4; e1Sock(x, y, 0.9, 0.15); }
  const e = hum(880, 1720, 0.78, P_(E1.es, { focus: null, eyes: 'open', mouth: 'smirk', arms: [[0.8, -1.6], [1.4, -0.6]], lean: 0.1, noShadow: true }));
  if (e && e.head) { e1Mask(e); e1Sack(e.hand(1)[0] + 30, e.hand(1)[1] + 120, 0.8); }
  // ---- the hero: the carioca with the Pinocchio nose, big in front
  const r = hum(520, 2050, 1.3, P_(E1.rj, { focus: null, eyes: 'wide', mouth: 'o', arms: ['up', 'up'], noShadow: true }));
  if (r && r.head) e1Nose(r, 0.62);
  // ---- dark bands top / bottom
  { let g2 = ctx.createLinearGradient(0, 0, 0, 760); g2.addColorStop(0, 'rgba(10,6,16,0.85)'); g2.addColorStop(1, 'rgba(10,6,16,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 760);
    g2 = ctx.createLinearGradient(0, 1560, 0, H); g2.addColorStop(0, 'rgba(10,6,16,0)'); g2.addColorStop(1, 'rgba(10,6,16,0.75)'); ctx.fillStyle = g2; ctx.fillRect(0, 1560, W, H - 1560); }
  // ---- the labels
  cvWord(200, 900, 'MÃO DE VACA', '#3a1a0a');
  cvWord(540, 830, 'MENTIROSO', '#5a0a0a');
  cvWord(880, 900, 'LADRÃO', '#0a0a2a');
  // ---- title
  cvText('O QUE O SEU', 530, 420, 132, ['#ffffff', '#d8e0ea']);
  cvText('ESTADO DIZ', 530, 548, 132, ['#fff6b0', '#ffb800'], { deep: '#3a2400' });
  cvText('SOBRE VOCÊ?', 530, 676, 132, ['#ffffff', '#d8e0ea']);
  const v = ctx.createRadialGradient(540, 1000, 560, 540, 1000, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.45)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  STYLE.post();
}
window.renderCover = async () => { await window.TITAN_READY; await window.FONT_READY; const c = document.createElement('canvas'); c.width = W; c.height = H; drawCover(c); return c.toDataURL('image/png'); };
